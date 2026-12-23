'use strict';

/**
 * strapi-plugin-comments v3 (Strapi 5) stores comments in new tables.
 * Without this rename Strapi 5 drops the old v2 tables and all comments are lost.
 *
 * User migrations run before Strapi's internal v5 migrations, so the tables are
 * renamed to the names the new models had in Strapi 4 (`*_links`), and Strapi's
 * own migrations then add document ids and rename them to `*_lnk`.
 * Skips any table that does not exist (fresh database, or already migrated).
 */
const RENAMES = [
  ['comments_comment', 'plugin_comments_comments'],
  ['comments_comment-report', 'plugin_comments_reports'],
  ['comments_comment_author_user_links', 'plugin_comments_comments_author_user_links'],
  ['comments_comment_thread_of_links', 'plugin_comments_comments_thread_of_links'],
  ['comments_comment_report_related_links', 'plugin_comments_reports_related_links'],
];

module.exports = {
  async up(knex) {
    for (const [from, to] of RENAMES) {
      if ((await knex.schema.hasTable(from)) && !(await knex.schema.hasTable(to))) {
        await knex.schema.renameTable(from, to);
      }
    }
  },
};
