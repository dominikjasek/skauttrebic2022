import { registerPostPublishingMiddleware } from './bootstrap/post-publishing';
import { runDataMigrations } from './bootstrap/data-migrations';

export default {
  register({ strapi }) {
    registerPostPublishingMiddleware(strapi);

    // These content types are post-processed by custom REST controllers (hiding
    // confidential posts, phone numbers, galleries). GraphQL resolvers bypass those
    // controllers, so don't expose them through GraphQL at all.
    const extension = strapi.plugin('graphql')?.service('extension');
    if (extension) {
      for (const uid of ['api::post.post', 'api::troop-contact.troop-contact', 'api::photo-gallery.photo-gallery']) {
        extension.shadowCRUD(uid).disableQueries();
      }
    }
  },

  async bootstrap({ strapi }) {
    await runDataMigrations(strapi);
  },
};
