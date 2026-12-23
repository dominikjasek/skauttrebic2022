import { publishScheduledPosts } from '../../src/bootstrap/post-publishing';

export default {
  // each minute
  '*/1 * * * *': async ({ strapi }) => {
    await publishScheduledPosts(strapi);
  },
};
