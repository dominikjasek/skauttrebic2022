import { errors } from '@strapi/utils';
import { prepareEmailsToSubscribersOnPostPublished } from '../extensions/email/use-cases/sendEmailsToSubscribersOnPostPublished';

const POST_UID = 'api::post.post';

/**
 * Strapi 5 Draft & Publish: publishing creates a new "published" row, so the v4
 * lifecycle trick (publishedAt ~ updatedAt) no longer detects a publish.
 * Hook into the Document Service `publish` action instead:
 *  - a post can only be published with at least one troop
 *  - subscribers are notified when a post becomes published (first publish,
 *    or re-publish after it was unpublished), not when an already published
 *    post is republished with edits.
 */
export const registerPostPublishingMiddleware = (strapi) => {
  strapi.documents.use(async (context, next) => {
    if (context.uid !== POST_UID || context.action !== 'publish') {
      return next();
    }

    const documentId = context.params?.documentId;
    const draft = await strapi.documents(POST_UID).findOne({
      documentId,
      status: 'draft',
      populate: { troops: { fields: ['id'] } },
    });
    if (draft && !(draft.troops?.length > 0)) {
      throw new errors.ValidationError('Vyberte oddíl(y). Příspěvek musí mít alespoň 1 oddíl.');
    }

    const alreadyPublished = await strapi.documents(POST_UID).findOne({
      documentId,
      status: 'published',
      fields: ['id'],
    });

    const result = await next();

    if (!alreadyPublished && documentId) {
      try {
        // Load post + subscribers now (inside the publish transaction), send emails in the background.
        const send = await prepareEmailsToSubscribersOnPostPublished(documentId);
        send().catch((err) => strapi.log.error(`Failed to notify subscribers about post ${documentId}: ${err}`));
      } catch (err) {
        strapi.log.error(`Failed to prepare notifications for post ${documentId}: ${err}`);
      }
    }

    return result;
  });
};

/** Publishes posts whose schedule_publish_at has passed. Run by cron every minute. */
export const publishScheduledPosts = async (strapi) => {
  const due = await strapi.documents(POST_UID).findMany({
    status: 'draft',
    fields: ['documentId', 'title'],
    filters: { schedule_publish_at: { $lt: new Date() } },
    pagination: { limit: 100 },
  });
  if (due.length === 0) return;

  const published = await strapi.documents(POST_UID).findMany({
    status: 'published',
    fields: ['documentId'],
    filters: { documentId: { $in: due.map((post) => post.documentId) } },
    pagination: { limit: 100 },
  });
  const publishedIds = new Set(published.map((post) => post.documentId));

  for (const post of due) {
    if (publishedIds.has(post.documentId)) continue;
    strapi.log.info(`Publishing scheduled post with title = "${post.title}"`);
    try {
      await strapi.documents(POST_UID).publish({ documentId: post.documentId });
    } catch (err) {
      strapi.log.error(`Failed to publish scheduled post ${post.documentId}: ${err}`);
    }
  }
};
