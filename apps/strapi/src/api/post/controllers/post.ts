/**
 * post controller
 */

import { factories } from '@strapi/strapi'
import { attrs, isV4Format, withAttrs } from '../../../utils/response-format'

interface PostAccessInfo {
  troops: { id: number, confidential: boolean | null }[]
  createdBy: { id: number, firstname: string | null, lastname: string | null } | null
}

const isAuthorized = (userTroopIds: Set<number>, postTroops: PostAccessInfo['troops']): boolean => {
  // One of the post's troops must not be confidential or must be one of the user's troops
  return postTroops.some((troop) => !troop.confidential || userTroopIds.has(troop.id))
}

const anonymizePost = (post: any) => {
  if (attrs(post).public) return post
  return withAttrs(post, { title: null, content: null, files: null })
}

/**
 * Loads troops (with `confidential`) and the author straight from the database,
 * independent of what the request asked to populate.
 */
const loadAccessInfo = async (strapi: any, posts: any[]): Promise<Map<number, PostAccessInfo>> => {
  const ids = posts.map((post) => post?.id).filter((id) => id != null)
  if (ids.length === 0) return new Map()

  const rows = await strapi.db.query('api::post.post').findMany({
    where: { id: { $in: ids } },
    select: ['id'],
    populate: {
      troops: { select: ['id', 'confidential'] },
      createdBy: { select: ['id', 'firstname', 'lastname'] },
    },
  })
  return new Map(rows.map((row: any) => [row.id, { troops: row.troops ?? [], createdBy: row.createdBy ?? null }]))
}

/**
 * Strapi 5 no longer populates createdBy in the content API. The client only needs
 * the author's name, so attach just that (never email, password or tokens).
 */
const withAuthor = (post: any, author: PostAccessInfo['createdBy']) => {
  const v4 = isV4Format(post)
  const value = author
    ? v4
      ? { data: { id: author.id, attributes: { firstname: author.firstname, lastname: author.lastname } } }
      : { id: author.id, firstname: author.firstname, lastname: author.lastname }
    : v4 ? { data: null } : null
  return withAttrs(post, { createdBy: value })
}

const getUserTroopIds = async (strapi: any, userId: number): Promise<Set<number>> => {
  const user = await strapi.db.query('plugin::users-permissions.user').findOne({
    where: { id: userId },
    select: ['id'],
    populate: { subscribing_troops: { select: ['id'] } },
  })
  return new Set((user?.subscribing_troops ?? []).map((troop: { id: number }) => troop.id))
}

const processPosts = async (strapi: any, ctx: any, posts: any[]) => {
  const accessInfo = await loadAccessInfo(strapi, posts)
  const user = ctx.state.user
  const userTroopIds = user ? await getUserTroopIds(strapi, user.id) : new Set<number>()

  return posts.map((post) => {
    const info = accessInfo.get(post.id)
    const allowed = !!user && !!info && isAuthorized(userTroopIds, info.troops)
    return withAuthor(allowed ? post : anonymizePost(post), info?.createdBy ?? null)
  })
}

export default factories.createCoreController('api::post.post', ({ strapi }) => ({
  async find(ctx) {
    const { data, meta } = await super.find(ctx)
    return { data: await processPosts(strapi, ctx, data), meta }
  },

  async findOne(ctx) {
    const response = await super.findOne(ctx)
    // Unknown documentId: the core controller already set 404
    if (!response?.data) return response
    const [post] = await processPosts(strapi, ctx, [response.data])
    return { data: post, meta: response.meta }
  },
}));
