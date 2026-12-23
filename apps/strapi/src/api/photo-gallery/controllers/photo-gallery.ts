/**
 * photo-gallery controller
 */

import { factories } from '@strapi/strapi'
import { attrs, withAttrs } from '../../../utils/response-format'

const removeDiacritics = (str: string): string => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
}

const isAuthorized = (user_troops: any, gallery: any, troops: any): boolean => {
  let confidential = false
  for (const troop of troops) {
    if (removeDiacritics(gallery?.label?.toLowerCase() ?? '') === removeDiacritics(troop.name?.toLowerCase() ?? '')) {
      confidential = troop.confidential
      break
    }
  }
  if (!confidential) return true

  for (const user_troop of user_troops) {
    if (removeDiacritics(gallery?.label?.toLowerCase() ?? '') === removeDiacritics(user_troop.name?.toLowerCase() ?? '')) {
      return true
    }
  }
  return false
}

export default factories.createCoreController('api::photo-gallery.photo-gallery', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user
    if (!user) {
      return ctx.unauthorized('You must be logged in to view photo-gallery')
    }

    // Calling the default core action
    const response = await super.find(ctx)
    // No photo gallery content yet: the core controller already set 404
    if (!response?.data) return response
    const { data, meta } = response

    const userWithTroops = await strapi.db.query('plugin::users-permissions.user').findOne({
      where: { id: user.id },
      select: ['id'],
      populate: { subscribing_troops: { select: ['id', 'name'] } },
    })
    const user_troops = userWithTroops?.subscribing_troops ?? []
    const troops = await strapi.db.query('api::troop.troop').findMany({ select: ['id', 'name', 'confidential'] })

    const galleries = attrs(data).troops ?? []
    return {
      data: withAttrs(data, { troops: galleries.filter((gallery: any) => isAuthorized(user_troops, gallery, troops)) }),
      meta,
    }
  }
}));
