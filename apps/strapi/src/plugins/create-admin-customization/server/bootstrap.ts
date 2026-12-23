import { sendEmailToNewStrapiUser } from '../../../extensions/email/use-cases/sendEmailToNewStrapiUser';

const SUPER_ADMIN_ROLE_CODE = 'strapi-super-admin'

/** Role ids from an admin user create payload (ids, strings, objects or { connect }). */
const roleIds = (roles: any): number[] => {
  const list = Array.isArray(roles) ? roles : [...(roles?.connect ?? []), ...(roles?.set ?? [])]
  return list
    .map((role: any) => (typeof role === 'object' && role !== null ? role.id : role))
    .map(Number)
    .filter((id: number) => !Number.isNaN(id))
}

export default async ({ strapi }) => {
  strapi.db.lifecycles.subscribe({
    models: ['admin::user'],

    async beforeCreate(event) {
      // Do not allow to create super admin user
      const superAdminRole = await strapi.db.query('admin::role').findOne({
        where: { code: SUPER_ADMIN_ROLE_CODE },
        select: ['id'],
      })
      const ids = roleIds(event.params.data.roles)
      if (superAdminRole && ids.includes(superAdminRole.id)) {
        const isAllowedToCreateSuperAdmin = process.env.ALLOW_CREATE_SUPER_ADMIN_STRAPI_USER === '1' || process.env.ALLOW_CREATE_SUPER_ADMIN_STRAPI_USER === 'true'
        if (!isAllowedToCreateSuperAdmin) {
          throw new Error('Uživatele s rolí Super Admin může vytvořit jenom programátor webu - Šíša.')
        }
      }

      // Set default language to czech
      event.params.data.preferedLanguage = 'cs'
    },

    async afterCreate({ result }) {
      // Send email to new strapi user
      const { registrationToken, email } = result;
      if (!registrationToken) return;

      const inviteLink = `https://api.rikitantrebic.cz/admin/auth/register?registrationToken=${registrationToken}`;

      await sendEmailToNewStrapiUser({ to: email, inviteLink })
    },
  });
};
