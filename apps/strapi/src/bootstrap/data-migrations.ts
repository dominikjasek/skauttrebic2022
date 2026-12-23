import crypto from 'crypto';

const USER_UID = 'plugin::users-permissions.user';
const COMMENT_UID = 'plugin::comments.comment';

const sha256 = (value: string) => crypto.createHash('sha256').update(value).digest('hex');
const randomToken = () => crypto.randomBytes(32).toString('hex');

/**
 * Before this fix, resetPasswordToken (used for registration confirmation and
 * /auth/reset-password) and unsubscribeToken were sha256(user id), which anyone
 * can compute. Replace any such token with a random one.
 * Pending invitation links become invalid; those users can use "forgot password".
 */
const rotatePredictableUserTokens = async (strapi) => {
  const users = await strapi.db.query(USER_UID).findMany({
    select: ['id', 'resetPasswordToken', 'unsubscribeToken'],
  });

  let rotated = 0;
  for (const user of users) {
    const predictable = sha256(String(user.id));
    const data: Record<string, string> = {};
    if (user.resetPasswordToken === predictable) data.resetPasswordToken = randomToken();
    if (!user.unsubscribeToken || user.unsubscribeToken === predictable) data.unsubscribeToken = randomToken();
    if (Object.keys(data).length > 0) {
      await strapi.db.query(USER_UID).update({ where: { id: user.id }, data });
      rotated++;
    }
  }
  if (rotated > 0) {
    strapi.log.warn(`Replaced predictable registration/unsubscribe tokens for ${rotated} user(s)`);
  }
};

/**
 * strapi-plugin-comments v3 (Strapi 5) links comments to entries by documentId
 * ("api::post.post:<documentId>"), v2 stored the numeric id ("api::post.post:12").
 */
const migrateCommentRelations = async (strapi) => {
  if (!strapi.contentTypes[COMMENT_UID]) return;

  const comments = await strapi.db.query(COMMENT_UID).findMany({
    select: ['id', 'related'],
    where: { related: { $notNull: true } },
  });

  const legacy = comments
    .map((comment) => ({ comment, match: /^(api::[\w-]+\.[\w-]+):(\d+)$/.exec(comment.related ?? '') }))
    .filter(({ match }) => match);
  if (legacy.length === 0) return;

  const idsByUid = new Map<string, Set<number>>();
  for (const { match } of legacy) {
    const [, uid, id] = match;
    if (!idsByUid.has(uid)) idsByUid.set(uid, new Set());
    idsByUid.get(uid).add(Number(id));
  }

  const documentIds = new Map<string, string>();
  for (const [uid, ids] of idsByUid) {
    if (!strapi.contentTypes[uid]) continue;
    const rows = await strapi.db.query(uid).findMany({
      select: ['id', 'documentId'],
      where: { id: { $in: [...ids] } },
    });
    for (const row of rows) documentIds.set(`${uid}:${row.id}`, row.documentId);
  }

  let migrated = 0;
  for (const { comment, match } of legacy) {
    const documentId = documentIds.get(match[0]);
    if (!documentId) {
      strapi.log.warn(`Comment ${comment.id}: related entry ${match[0]} not found, leaving as is`);
      continue;
    }
    await strapi.db.query(COMMENT_UID).update({
      where: { id: comment.id },
      data: { related: `${match[1]}:${documentId}` },
    });
    migrated++;
  }
  strapi.log.info(`Migrated ${migrated} comment relation(s) to documentId`);
};

export const runDataMigrations = async (strapi) => {
  await rotatePredictableUserTokens(strapi);
  await migrateCommentRelations(strapi);
};
