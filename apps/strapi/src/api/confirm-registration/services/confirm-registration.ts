import crypto from 'crypto';

const USER_UID = 'plugin::users-permissions.user';

const tokensMatch = (expected: string | null | undefined, given: string) => {
  if (!expected) return false
  const a = Buffer.from(expected)
  const b = Buffer.from(given)
  return a.length === b.length && crypto.timingSafeEqual(a, b)
}

export default {
  confirm: async (hash: string, id: string, newPassword: string) => {
    const user = await strapi.db.query(USER_UID).findOne({ where: { id }, select: ['id', 'resetPasswordToken'] })
    if (!user || !tokensMatch(user.resetPasswordToken, hash)) {
      throw new Error('Hash is not valid. It was probably already used.')
    }

    const { password } = await strapi
      .plugin('users-permissions')
      .service('user')
      .ensureHashedPasswords({ password: newPassword })

    await strapi.db.query(USER_UID).update({
      where: { id: user.id, resetPasswordToken: hash },
      data: { resetPasswordToken: null, password, confirmed: true },
    })
  },

  validate: async (id: string) => {
    const user = await strapi.db.query(USER_UID).findOne({ where: { id }, select: ['resetPasswordToken'] })
    return { isAllowedToSetPassword: !!user && user.resetPasswordToken !== null }
  }
};
