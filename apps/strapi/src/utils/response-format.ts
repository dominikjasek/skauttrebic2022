/**
 * Helpers for custom controllers that post-process core controller responses.
 *
 * Strapi 5 returns a flat response by default, or the v4 shape
 * ({ id, attributes: {...} }, relations as { data }) when the client sends the
 * `Strapi-Response-Format: v4` header. These helpers work with both.
 */

/** Attributes object of an entity (v4: entity.attributes, v5: entity itself). */
export const attrs = (entity: any): Record<string, any> => entity?.attributes ?? entity ?? {}

/** Content of a relation/media field (v4: { data }, v5: the value itself). */
export const relation = (value: any): any => (value && typeof value === 'object' && 'data' in value ? value.data : value)

export const isV4Format = (entity: any) => !!entity && typeof entity === 'object' && 'attributes' in entity

/** Returns a copy of the entity with the given attributes overridden, keeping its format. */
export const withAttrs = (entity: any, overrides: Record<string, any>) =>
  isV4Format(entity)
    ? { ...entity, attributes: { ...entity.attributes, ...overrides } }
    : { ...entity, ...overrides }
