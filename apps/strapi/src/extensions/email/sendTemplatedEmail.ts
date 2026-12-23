/**
 * Sends one of the email templates exported from the old email-designer plugin
 * (./templates/email-designer-templates.json) through Strapi's email plugin.
 *
 * Templates use `{{= variable }}` placeholders. Values are HTML-escaped, except
 * the ones listed in `rawHtmlVariables` (e.g. post content, which is already HTML).
 */
import templates from './templates/email-designer-templates.json';

interface ExportedTemplate {
  templateReferenceId: number
  subject: string
  bodyHtml: string
  bodyText: string
  enabled: boolean
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const render = (
  template: string,
  data: Record<string, unknown>,
  rawHtmlVariables: string[],
  escape: boolean
) =>
  template.replace(/\{\{=\s*([\w.]+)\s*\}\}/g, (_, name: string) => {
    const value = data[name] == null ? '' : String(data[name]);
    return escape && !rawHtmlVariables.includes(name) ? escapeHtml(value) : value;
  });

export const sendTemplatedEmail = async (
  to: string,
  templateReferenceId: number,
  data: Record<string, unknown>,
  rawHtmlVariables: string[] = []
) => {
  const template = (templates as ExportedTemplate[]).find(
    (t) => t.templateReferenceId === templateReferenceId
  );
  if (!template) {
    throw new Error(`Email template ${templateReferenceId} not found`);
  }
  if (!template.enabled) {
    strapi.log.warn(`Email template ${templateReferenceId} is disabled, not sending`);
    return;
  }

  await strapi.plugin('email').service('email').send({
    to,
    subject: render(template.subject, data, [], false),
    html: render(template.bodyHtml, data, rawHtmlVariables, true),
    text: template.bodyText ? render(template.bodyText, data, [], false) : undefined,
  });
};
