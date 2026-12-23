/**
 * Show the author's full name (firstName lastName) on comments instead of the
 * username, which on this site is the user's email address.
 *
 * The plugin validates query results and trims `authorUser` to id/username/email
 * before sanitizing (a useful safeguard, so it stays on). We therefore remember
 * which sanitized authors belong to real users and look up their names afterwards.
 */
const USER_UID = 'plugin::users-permissions.user'

// sanitized author object -> users-permissions user id
const userAuthors = new WeakMap<object, number>()

const collectUserAuthors = (value: any, found: Map<object, number>, depth = 0) => {
  if (!value || typeof value !== 'object' || depth > 20) return
  if (userAuthors.has(value)) {
    found.set(value, userAuthors.get(value))
    return
  }
  for (const child of Array.isArray(value) ? value : Object.values(value)) {
    collectUserAuthors(child, found, depth + 1)
  }
}

const applyFullNames = async (strapi: any, result: any) => {
  const authors = new Map<object, number>()
  collectUserAuthors(result, authors)
  if (authors.size === 0) return result

  const users = await strapi.db.query(USER_UID).findMany({
    where: { id: { $in: [...new Set(authors.values())] } },
    select: ['id', 'firstName', 'lastName'],
  })
  const names = new Map<number, string>(
    users
      .map((user: any) => [user.id, [user.firstName, user.lastName].filter(Boolean).join(' ')] as [number, string])
      .filter(([, name]) => name)
  )
  for (const [author, userId] of authors) {
    const name = names.get(userId)
    if (name) (author as any).name = name
  }
  return result
}

export default (plugin) => {
  const original = plugin.services.common
  plugin.services.common = (deps) => {
    const service = typeof original === 'function' ? original(deps) : original

    const originalSanitize = service.sanitizeCommentEntity
    service.sanitizeCommentEntity = function (entity, ...rest) {
      const sanitized = originalSanitize.call(this, entity, ...rest)
      const userId = entity?.authorUser && typeof entity.authorUser === 'object' ? entity.authorUser.id : undefined
      if (userId != null && sanitized?.author && typeof sanitized.author === 'object') {
        userAuthors.set(sanitized.author, userId)
      }
      return sanitized
    }

    for (const method of ['findAllFlat', 'findAllInHierarchy', 'findOneAndThread']) {
      const originalMethod = service[method]
      if (typeof originalMethod !== 'function') continue
      service[method] = async function (...args) {
        const result = await originalMethod.apply(this, args)
        return applyFullNames(deps?.strapi ?? strapi, result)
      }
    }

    return service
  }
  return plugin
}
