'use strict';

/**
 * This database was created on Strapi 4.4.x. Component join tables (`*_cmps`) and
 * relation join tables (`*_lnk`) got their unique indexes only in later 4.x versions,
 * so they are missing here. core::5.0.0-discard-drafts runs before schema sync and does
 *   insert into "totems_cmps" ... on conflict ("entity_id", "cmp_id", "field", "component_type")
 * which Postgres rejects without a matching unique index.
 *
 * For every `*_cmps` / `*_lnk` table, create the unique indexes Strapi 5 defines in its
 * model metadata (same names, so schema sync keeps them). Exact duplicate rows that
 * would block the index are removed first (keeping the lowest id).
 * Only join tables are touched, never content tables.
 */
const isJoinTable = (name) => /_(cmps|lnk)$/.test(name);

module.exports = {
  async up(knex, db) {
    const client = knex.client.config.client;
    if (client !== 'postgres' && client !== 'pg') return;

    const done = new Set();

    for (const meta of db.metadata.values()) {
      const tableName = meta.tableName;
      if (!tableName || !isJoinTable(tableName)) continue;
      if (!(await knex.schema.hasTable(tableName))) continue;

      for (const index of meta.indexes || []) {
        if (index.type !== 'unique' || !index.name || !index.columns?.length) continue;
        if (done.has(index.name)) continue;
        done.add(index.name);

        const exists = await knex.raw('select 1 from pg_indexes where indexname = ?', [index.name]);
        if (exists.rows.length > 0) continue;

        let missingColumn = false;
        for (const column of index.columns) {
          if (!(await knex.schema.hasColumn(tableName, column))) missingColumn = true;
        }
        if (missingColumn) continue;

        const sameRow = index.columns.map((c) => `a.?? is not distinct from b.??`).join(' and ');
        const sameRowBindings = index.columns.flatMap((c) => [c, c]);
        const deleted = await knex.raw(
          `delete from ?? a using ?? b where a.id > b.id and ${sameRow}`,
          [tableName, tableName, ...sameRowBindings]
        );
        if (deleted.rowCount > 0) {
          db.logger.info(`[add-missing-join-unique-indexes] removed ${deleted.rowCount} duplicate row(s) from ${tableName}`);
        }

        // Strapi creates these as unique constraints (not bare indexes), so do the same:
        // schema sync later drops/compares them with ALTER TABLE ... CONSTRAINT.
        await knex.raw(
          `alter table ?? add constraint ?? unique (${index.columns.map(() => '??').join(', ')})`,
          [tableName, index.name, ...index.columns]
        );
        db.logger.info(`[add-missing-join-unique-indexes] created ${index.name} on ${tableName}`);
      }
    }
  },
};
