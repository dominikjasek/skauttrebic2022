# 🚀 Strapi CMS

## Development

Start developing app with:
```
yarn build
yarn dev
```

## Config sync

K synchronizaci konfigurace mezi local a production prostředím se používá plugin [Strapi Config Sync](https://market.strapi.io/plugins/strapi-plugin-config-sync). 

Postup:
- Na localhostu proveď nějakou změnu v konfiguraci (např. přidej nový content-type)
- Přejdi na stránku Config syncu - http://localhost:1337/admin/settings/config-sync
- Klikni na tlačítko `Export`
- Změny se zaverzují do gitu
- Vytvoř PR, po approvu mergni a po deploy do produkce běž na https://api.rikitantrebic.cz/admin/settings/config-sync
- Klikni na tlačítko `Import` a změny se aplikují

Mimochodem, tento plugin je trochu hacky, protože umožní vytvořit [více rolí](http://localhost:1337/admin/settings/roles) strapi uživatelů. Výchozí hodnota jsou [3](https://docs.strapi.io/user-docs/users-roles-permissions/configuring-administrator-roles#:~:text=a%20role).-,By%20default%2C%203%20administrator%20roles%20are%20defined%20for%20any%20Strapi%20application,-%3A)

## Vytvoření Super Admina v produkci

Background: We don't want to allow each strapi user to create new user with arbitrary role. Otherwise he would be able to create super admin user. I wanted to achieve this using lifecycle hooks on `admin::user` model but this is not possible, since strapi supports lifecycles only for content-types models.

Therefore I hardcoded that:

To temporarilly enable creating Super Admin user, set `ALLOW_CREATE_SUPER_ADMIN_STRAPI_USER` to `1` in coolify. Then redeploy

## Deployment

Po pushi nového commitu (nebo merge PR) se aplikace automaticky deployne na [Coolify](https://coolify.dominikjasek.cz/project/yg88gog0ogk00gs0cswkws00). Přístup má pouze Dominik.

## Upgrade to Strapi 5 (one-time, production)

Follows the official guide <https://docs.strapi.io/cms/migration/v4-to-v5/step-by-step>. Strapi 5 migrates the database on first start, but only from the **latest Strapi 4**, so there are two releases.

**Release A – latest Strapi 4** (branch `strapi-4-latest`, made with `npx @strapi/upgrade minor`)

1. **Backup** the production database (`pg_dump`).
2. Deploy release A and let it start. Check the site and admin. It can stay in production as long as needed and is the rollback point for release B.

**Release B – Strapi 5** (this version, Node 22)

1. **Email templates:** in the production admin (release A), export the templates from Email designer and replace `src/extensions/email/templates/email-designer-templates.json` if they differ. After the upgrade they are read from this file.
2. **Backup** the production database again.
3. **New env variables** in Coolify: `TRANSFER_TOKEN_SALT`, `ENCRYPTION_KEY` (random strings, e.g. `node -e "console.log(require('crypto').randomBytes(16).toString('base64'))"`).
4. **Deploy** the API. On the first start Strapi migrates the data (documentId, draft/publish), and our bootstrap:
   - replaces the old predictable registration/unsubscribe tokens (`sha256(user id)`) with random ones. **Pending registration links from before the upgrade stop working**; those members can use "Zapomenuté heslo", or delete and re-create them;
   - renames the comment tables to the comments plugin v3 names (`database/migrations/…comments-plugin-v3-tables.js`; without it Strapi 5 would drop all comments);
   - converts comment relations from `api::post.post:<id>` to `api::post.post:<documentId>`.
5. **Deploy the client** together with the API (it sends `Strapi-Response-Format: v4` and uses the new comment mutations).
6. **Config sync:** open Config Sync, **Export** and commit. The files in `config/sync` are Strapi 4 exports; do not import them into Strapi 5 (especially `core-store.strapi_content_types_schema`).
7. Check: homepage, posts (public and confidential troop as a member), post detail + comments, totem comments, contacts (phones only when logged in), photo gallery, scheduled publishing, admin login and editing a post in CKEditor.

Rollback: restore the backup taken in step 2 and redeploy release A.

### What changed with Strapi 5
- **Email templates**: the email-designer plugin has no Strapi 5 version. Templates are sent from `src/extensions/email/templates/email-designer-templates.json` (the last export) via `src/extensions/email/sendTemplatedEmail.ts`. They can no longer be edited in the admin; edit the JSON (placeholders `{{= name }}`).
- **Rich text** fields use the CKEditor 5 custom field (`plugin::ckeditor5.CKEditor`, preset `defaultHtml`), content is unchanged HTML.
- **Posts**: links use `documentId` (`/aktuality/<documentId>`); old numeric links still work. A post can be published only with at least one troop. Subscribers are emailed when a post becomes published (first publish or re-publish after unpublish), not on every re-publish of an edit.
- **GraphQL** runs in `v4CompatibilityMode`. Collection queries use `<name>_connection` (the client aliases them). Queries for posts, troop contacts and photo gallery are disabled in GraphQL because their access rules live in the REST controllers.
- **Filtering on sensitive fields** (createdBy/updatedBy, user relations, password, tokens, email) is rejected by `src/middlewares/block-sensitive-filters.ts` (CVE-2023-22894, CVE-2026-27886 class).
