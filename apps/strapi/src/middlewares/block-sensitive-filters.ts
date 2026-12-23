/**
 * Mitigation for Strapi filter-based data leaks (CVE-2023-22894 and similar,
 * e.g. createdBy/updatedBy filter oracles).
 *
 * Content API callers (REST /api/* and /graphql) can filter or sort on
 * relations, which lets an anonymous user brute-force private fields of
 * related users (admin password hash, reset token, email...) one character
 * at a time via $startsWith etc.
 *
 * This middleware rejects any `filters` / `where` / `sort` that references
 * user relations or secret fields. Populating relations (e.g. createdBy for
 * the author label) is still allowed.
 */
import { parse, visit, ValueNode, ArgumentNode } from 'graphql';
// eslint-disable-next-line @typescript-eslint/no-var-requires
const bodyParser = require('koa-bodyparser');

// Strapi's body middleware skips /graphql; the GraphQL plugin parses the body later
// with koa-bodyparser, which leaves an already parsed body alone. Parse it here so the
// GraphQL query can be inspected before it runs.
const parseGraphqlBody = bodyParser();

const BLOCKED_KEYS = new Set(
  [
    // admin / author relations
    'createdBy',
    'updatedBy',
    'created_by',
    'updated_by',
    'created_by_id',
    'updated_by_id',
    // relations to users-permissions users
    'subscribed_users',
    'user_likes',
    // secret / personal fields of user models
    'password',
    'resetPasswordToken',
    'reset_password_token',
    'confirmationToken',
    'confirmation_token',
    'registrationToken',
    'registration_token',
    'email',
  ].map((k) => k.toLowerCase())
);

const FILTER_ARGS = new Set(['filters', 'where', 'sort', '_where', '_sort']);

const isBlockedName = (name: string) =>
  name
    .split(/[.:,\s[\]]+/)
    .some((part) => part && BLOCKED_KEYS.has(part.toLowerCase()));

/** Does a filter/sort value (plain JS) reference a blocked field? */
const jsValueIsBlocked = (value: unknown, depth = 0): boolean => {
  if (depth > 30) return true; // absurdly deep -> refuse
  if (value == null) return false;
  if (typeof value === 'string') return isBlockedName(value);
  if (Array.isArray(value)) return value.some((v) => jsValueIsBlocked(v, depth + 1));
  if (typeof value === 'object') {
    return Object.entries(value as Record<string, unknown>).some(
      ([k, v]) => isBlockedName(k) || jsValueIsBlocked(v, depth + 1)
    );
  }
  return false;
};

/** Walk any object and check every nested filter/sort argument. */
const queryObjectIsBlocked = (value: unknown, depth = 0): boolean => {
  if (depth > 30 || value == null || typeof value !== 'object') return false;
  return Object.entries(value as Record<string, unknown>).some(([k, v]) =>
    FILTER_ARGS.has(k) ? jsValueIsBlocked(v) : queryObjectIsBlocked(v, depth + 1)
  );
};

const gqlValueIsBlocked = (node: ValueNode, variables: Record<string, unknown>): boolean => {
  switch (node.kind) {
    case 'Variable':
      return jsValueIsBlocked(variables?.[node.name.value]);
    case 'ObjectValue':
      return node.fields.some(
        (f) => isBlockedName(f.name.value) || gqlValueIsBlocked(f.value, variables)
      );
    case 'ListValue':
      return node.values.some((v) => gqlValueIsBlocked(v, variables));
    case 'StringValue':
    case 'EnumValue':
      return isBlockedName(node.value);
    default:
      return false;
  }
};

const graphqlIsBlocked = (query: unknown, variables: unknown): boolean => {
  if (typeof query !== 'string') return false;
  let doc;
  try {
    doc = parse(query);
  } catch {
    return false; // invalid query, GraphQL will reject it anyway
  }
  const vars = (variables && typeof variables === 'object' ? variables : {}) as Record<string, unknown>;
  let blocked = false;
  visit(doc, {
    Argument(node: ArgumentNode) {
      if (FILTER_ARGS.has(node.name.value) && gqlValueIsBlocked(node.value, vars)) {
        blocked = true;
      }
    },
  });
  return blocked;
};

const parseVariables = (v: unknown) => {
  if (typeof v !== 'string') return v;
  try {
    return JSON.parse(v);
  } catch {
    return {};
  }
};

export default () => {
  return async (ctx, next) => {
    const path: string = ctx.path || '';
    const isContentApi = path === '/api' || path.startsWith('/api/');
    const isGraphql = path === '/graphql' || path.startsWith('/graphql/');

    if (isContentApi || isGraphql) {
      let blocked = queryObjectIsBlocked(ctx.query);

      if (!blocked && isGraphql) {
        if (ctx.request.body === undefined && ctx.method === 'POST') {
          await parseGraphqlBody(ctx, async () => {});
        }
        const body = ctx.request.body;
        const ops = Array.isArray(body) ? body : [body];
        blocked =
          ops.some((op) => op && graphqlIsBlocked(op.query, parseVariables(op.variables))) ||
          graphqlIsBlocked(ctx.query?.query, parseVariables(ctx.query?.variables));
      }

      if (blocked) {
        ctx.status = 400;
        ctx.body = {
          data: null,
          error: {
            status: 400,
            name: 'ValidationError',
            message: 'Filtering or sorting on this field is not allowed',
          },
        };
        return;
      }
    }

    await next();
  };
};
