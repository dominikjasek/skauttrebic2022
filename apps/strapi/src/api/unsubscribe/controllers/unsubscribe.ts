/**
 * A set of functions called "actions" for `unsubscribe`
 */

import unsubscribeService from './../services/unsubscribe';
import { Context } from 'koa';


export default {
  unsubscribe: async (ctx: Context) => {
    try {
      const token = (ctx.request as { body?: any }).body?.token

      if (typeof token !== 'string' || !token) {
        return ctx.throw(401, 'token is missing');
      }

      await unsubscribeService.unsubscribeFromPosts(token)

      ctx.response.status = 200
      ctx.send({ success: true })
    } catch (err) {
      ctx.status = 400;
      ctx.body = { message: err.message };
    }
  }
};
