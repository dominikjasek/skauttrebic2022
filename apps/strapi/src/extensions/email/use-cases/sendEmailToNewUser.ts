import EMAIL_TEMPLATE from '../templates/emailTemplates';
import { sendTemplatedEmail } from '../sendTemplatedEmail';

export const sendEmailToNewUser = async (options: { to: string, link: string }) => {
  strapi.log.info(`sending invitation email to new user with email: ${options.to}`)
  try {
    await sendTemplatedEmail(options.to, EMAIL_TEMPLATE.USER_CREATE, { link: options.link })
  } catch (err) {
    strapi.log.error(`Failed to send invitation email: ${err}`);
  }
}
