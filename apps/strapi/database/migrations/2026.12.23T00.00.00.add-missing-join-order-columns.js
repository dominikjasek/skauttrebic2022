'use strict';

/**
 * This database was created on Strapi 4.4.x, before relation ordering existed (4.6),
 * so its join tables have no order columns (e.g. posts_user_likes_lnk.post_ord).
 * Strapi 5 adds them during schema sync, but the internal migration
 * core::5.0.0-discard-drafts runs before the sync and already orders/copies by them:
 *   column "post_ord" does not exist
 *
 * User migrations run before the internal ones, so add every missing order column
 * here. Handles both the v5 table names (`*_lnk`, `*_ord`) and, for a database that
 * has not been renamed yet, the v4 names (`*_links`, `*_order`).
 * Schema sync later adjusts types and indexes as usual.
 */
module.exports = {
  async up(knex, db) {
    const seen = new Set();

    for (const meta of db.metadata.values()) {
      for (const attribute of Object.values(meta.attributes)) {
        const joinTable = attribute && attribute.joinTable;
        if (!joinTable || !joinTable.name) continue;

        const columns = [joinTable.orderColumnName, joinTable.inverseOrderColumnName].filter(Boolean);
        if (columns.length === 0) continue;

        let tableName = joinTable.name;
        let toColumnName = (c) => c;
        if (!(await knex.schema.hasTable(tableName))) {
          const legacy = tableName.replace(/_lnk$/, '_links');
          if (legacy === tableName || !(await knex.schema.hasTable(legacy))) continue;
          tableName = legacy;
          toColumnName = (c) => c.replace(/_ord$/, '_order');
        }

        for (const column of columns.map(toColumnName)) {
          const key = `${tableName}.${column}`;
          if (seen.has(key)) continue;
          seen.add(key);

          if (!(await knex.schema.hasColumn(tableName, column))) {
            await knex.schema.alterTable(tableName, (t) => {
              t.double(column).unsigned();
            });
            db.logger.info(`[add-missing-join-order-columns] added ${key}`);
          }
        }
      }
    }
  },
};
