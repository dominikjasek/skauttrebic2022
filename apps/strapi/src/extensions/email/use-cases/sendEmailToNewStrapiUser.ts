import EMAIL_TEMPLATE from '../templates/emailTemplates';
import { sendTemplatedEmail } from '../sendTemplatedEmail';

export const sendEmailToNewStrapiUser = async (options: { to: string, inviteLink: string }) => {
  strapi.log.info(`sending invitation email for new strapi user with email: ${options.to}`)
  try {
    await sendTemplatedEmail(options.to, EMAIL_TEMPLATE.STRAPI_USER_CREATE, { inviteLink: options.inviteLink })
  } catch (err) {
    strapi.log.error(`Failed to send admin invitation email: ${err}`);
  }
}
