# Airtable CMS and static publishing

Airtable is the authoritative content CMS. The website is generated as static HTML at build time; there is no runtime CMS server and no Airtable request from visitors' browsers.

## Selected Airtable collections

| Collection | Base ID | Table ID | Expected records |
|---|---|---|---:|
| Services | `appGUDakzuDD04jYu` | `tbliqA9kQvSvUT697` | 54 |
| Sectors | `appR2RWP2CFdcsp2n` | `tblSFKUsPg9CvOhNn` | 23 |
| Industries | `apprn0XIfecaB2odX` | `tblboogWbAptHowib` | 148 |
| Countries | `appmLa6pD8XdyhSTT` | `tbl2aUQ5bfCjzOBry` | 225 |

The Services source is the primary `DV-WEBSITE-SERVICES` base and its `WebsiteServices` table. The duplicate Services base is not used.

## Local build

Requires Node.js 20+ and an Airtable Personal Access Token with read access to the selected bases.

PowerShell:
```powershell
$env:AIRTABLE_TOKEN="pat..."
node scripts/sync-airtable.mjs
node scripts/validate-content.mjs
node build.mjs
```

The sync is read-only. It fetches all pages, checks expected record counts, and refuses to continue if any collection is incomplete. It writes build snapshots to `data/*.json`; those snapshots are generated build input, not a second editing CMS.

## Cloudflare Pages Free target

When hosting is ready, connect this repository's `main` branch to Cloudflare Pages and configure:

- Framework preset: None
- Build command: `node scripts/sync-airtable.mjs && node scripts/validate-content.mjs && node build.mjs`
- Build output directory: `dist`
- Root directory: `/`
- Secret `AIRTABLE_TOKEN`: Airtable read-only Personal Access Token

Store the token in Cloudflare's encrypted build environment. Never put it in source files, client-side code, or `.env.example`.

The free hosting tier is the target, not a guarantee of unlimited future service. Review current Cloudflare Pages and Airtable Free limits before launch.

## Safety and publishing

- Airtable remains the editing source of truth.
- Sync is read-only; it never creates, updates, or deletes Airtable records.
- Ordinary pull-request CI does not sync Airtable and requires no secrets.
- Record-count mismatch or API failure stops the build, preventing publication of an incomplete snapshot.
- Existing JSON exports remain in Git history and current files until an approved Airtable sync succeeds.
- Do not change production DNS until the deployed preview, routes, metadata, forms, mobile layout, and sitemap have been checked.
