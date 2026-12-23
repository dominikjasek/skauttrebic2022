import crypto from 'crypto';
import { errors } from '@strapi/utils';
import { sendEmailToNewUser } from '../email/use-cases/sendEmailToNewUser';

const { ValidationError } = errors;

const USER_UID = 'plugin::users-permissions.user';

/** Unguessable token for links sent by email (registration confirmation, unsubscribe). */
export const generateToken = () => crypto.randomBytes(32).toString('hex');

export default (plugin) => {
  // Strapi 5 controllers can be factories ({ strapi }) => ({ ...actions })
  const extendController = (name: string, extend: (controller: any) => any) => {
    const original = plugin.controllers[name]
    plugin.controllers[name] = typeof original === 'function'
      ? (deps) => extend(original(deps))
      : extend(original)
  }

  extendController('contentmanageruser', (controller) => {
    const originalCreate = controller.create
    return {
      ...controller,
      async create(ctx) {
        const body = ctx.request.body
        const troops = body.subscribing_troops
        const hasTroops = Array.isArray(troops)
          ? troops.length > 0
          : (troops?.connect?.length ?? 0) > 0 || (troops?.set?.length ?? 0) > 0
        if (!hasTroops) {
          throw new ValidationError('Uživatel musí mít přirazený nějaký oddíl')
        }

        body.username = body.email // we don't want to work with username, but strapi requires it, therefore we set some value
        // Placeholder password: unusable until the user sets one through the confirmation link
        body.password = generateToken()

        if (body.lastName === undefined) {
          body.lastName = body.nickName ?? ''
        }

        return originalCreate.call(controller, ctx)
      },
    }
  })

  extendController('auth', (controller) => {
    const originalCallback = controller.callback
    return {
      ...controller,
      async callback(ctx) {
        // Execute the standard login logic
        await originalCallback.call(controller, ctx);

        // If login failed or no user returned, do nothing
        if (!ctx.body || !ctx.body.user) return;

        // Attach the role type, the client uses it to decide what to show
        const userWithRole = await strapi.db.query(USER_UID).findOne({
          where: { id: ctx.body.user.id },
          populate: { role: { select: ['type'] } },
        });
        ctx.body.user.role = { type: userWithRole?.role?.type };
      },
    }
  })

  const originalBootstrap = plugin.bootstrap
  plugin.bootstrap = async ({ strapi }) => {
    strapi.db.lifecycles.subscribe({
      models: [USER_UID],
      async afterCreate(event) {
        const confirmRegistrationToken = generateToken();
        const unsubscribeToken = generateToken();

        const user = await strapi.db.query(USER_UID).update({
          where: { id: event.result.id },
          data: {
            resetPasswordToken: confirmRegistrationToken,
            unsubscribeToken,
          },
        })

        const params = new URLSearchParams({
          hash: confirmRegistrationToken,
          id: String(user.id),
          email: user.email ?? '',
          firstName: user.firstName ?? '',
          lastName: user.lastName ?? '',
        })
        const registrationLink = `${process.env.FRONTEND_URL}/potvrzeni-registrace?${params.toString()}`
        await sendEmailToNewUser({ to: user.email, link: registrationLink })
      },
    });

    await originalBootstrap({ strapi })
  }

  return plugin
}
