/**
 * unsubscribe service
 */

const USER_UID = 'plugin::users-permissions.user';

export default {
  unsubscribeFromPosts: async (token: string) => {
    const user = await strapi.db.query(USER_UID).findOne({ where: { unsubscribeToken: token }, select: ['id'] })
    if (!user) {
      throw new Error('Invalid unsubscribe token')
    }

    await strapi.db.query(USER_UID).update({
      where: { id: user.id },
      data: { subscribing_troops: [] },
    });
  }
};
