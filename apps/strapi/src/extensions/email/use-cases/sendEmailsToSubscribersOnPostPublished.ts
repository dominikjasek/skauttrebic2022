import EMAIL_TEMPLATE from '../templates/emailTemplates';
import { sendTemplatedEmail } from '../sendTemplatedEmail';

/**
 * Prepares notification emails for users subscribed to any of the post's troops.
 * Loads everything from the database right away (so it can run inside the publish
 * transaction) and returns a function that sends the emails, which can run later.
 * @param documentId documentId of the published post
 */
export const prepareEmailsToSubscribersOnPostPublished = async (documentId: string): Promise<() => Promise<void>> => {
  const noop = async () => {}
  const post = await strapi.documents('api::post.post').findOne({
    documentId,
    status: 'published',
    populate: { troops: { fields: ['id'] } },
  })
  if (!post) {
    strapi.log.warn(`Post ${documentId} is not published, skipping notification emails`)
    return noop
  }

  strapi.log.info(`Preparing notification emails for post ${documentId}`)
  const troopIds = ((post as any).troops ?? []).map((troop: { id: number }) => troop.id)
  if (troopIds.length === 0) return noop

  const subscribers = await strapi.db.query('plugin::users-permissions.user').findMany({
    select: ['email', 'unsubscribeToken'],
    where: {
      blocked: false,
      subscribing_troops: { id: { $in: troopIds } },
    },
  })

  return async () => {
    await Promise.all(subscribers.map(async (subscriber) => {
      try {
        strapi.log.info(`sending notification email to ${subscriber.email}`)
        await sendTemplatedEmail(subscriber.email, EMAIL_TEMPLATE.POST_PUBLISH, {
          title: (post as any).title,
          content: (post as any).content,
          link: `${process.env.FRONTEND_URL}/aktuality/${documentId}`,
          unsubscribeLink: `${process.env.FRONTEND_URL}/odhlasit-odber?token=${encodeURIComponent(subscriber.unsubscribeToken ?? '')}`,
        }, ['content'])
      } catch (err) {
        strapi.log.error(`Failed to send notification email to ${subscriber.email}: ${err}`);
      }
    }))
  }
}
