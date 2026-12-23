import confirmRegistrationService from './../services/confirm-registration';
import { Context } from 'koa';

/**
 * A set of functions called "actions" for `confirm-registration`
 */
export default {
  confirmRegistration: async (ctx: Context) => {
    try {
      const body = (ctx.request as { body?: any }).body ?? {}
      const hash = typeof body.hash === 'string' ? body.hash : null
      const id = typeof body.id === 'string' || typeof body.id === 'number' ? String(body.id) : null
      const password = typeof body.password === 'string' ? body.password : null

      if (!hash) {
        return ctx.throw(401, 'hash is missing');
      }
      if (!id) {
        return ctx.throw(401, 'id is missing');
      }
      if (!password) {
        return ctx.throw(401, 'password is missing');
      }
      if (password.length < 6) {
        return ctx.throw(400, 'password is too short');
      }

      await confirmRegistrationService.confirm(hash, id, password)

      ctx.response.status = 200
      ctx.send({ success:true })
    } catch (err) {
      ctx.status = 400;
      ctx.body = {
        message: err.message
      };
    }
  },
  validate: async (ctx: Context) => {
    try {
      const userId = ctx.params.id as string | null
      if (!userId || !/^\d+$/.test(userId)) {
        return ctx.throw(401, 'id is missing');
      }
      const result = await confirmRegistrationService.validate(userId)
      ctx.send(result)
    }
    catch (err) {
      ctx.status = 400;
      ctx.body = {
        message: err.message
      };
    }
  }
};
