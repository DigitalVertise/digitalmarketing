# Digital Vertise website rebuild

Reconstruction source for the Digital Vertise website, using the publicly accessible Duda preview and existing Airtable page content. No Duda subscription or paid infrastructure is required for the source/build workflow.

## What is in this repository

- `index.html` — responsive rebuilt homepage.
- `assets/site.css` — responsive visual system and layout.
- `assets/site.js` — small client-side enhancement.
- `build.mjs` — static page generator.
- `data/services.json` — 54 Airtable WebsiteServices records.
- `data/sectors.json` — 23 Airtable sector records.
- `data/industries.json` — 148 Airtable industry records.
- `data/countries.json` — 225 Airtable country records.
- `migration/duda-preview-pages.json` — extracted preview homepage and migration inventory.
- `cms/` — Git-backed AI-native CMS contract and collection definitions.
- `scripts/validate-content.mjs` — content structure and SEO metadata validator.

## Project ownership and work tracking

Project and task ownership, actual contributors, verification, and evidence are mandatory. See [docs/WORK-ATTRIBUTION.md](docs/WORK-ATTRIBUTION.md). New GitHub tasks should use the task issue form in `.github/ISSUE_TEMPLATE/task.yml`.

## Build

Requires Node.js 18+; no npm dependencies.

```sh
node scripts/validate-content.mjs
node build.mjs
```

The build creates `dist/`, copies the source/data assets and generates static SEO pages from the Airtable records, plus `sitemap.xml` and `robots.txt`.

## AI-native CMS

The CMS is Git-backed and agent-first: JSON files in `data/` are the canonical content store, AI agents edit them through authorized GitHub tools/MCP, and the static generator publishes the site. This avoids a separate CMS subscription, database, always-on CMS server or paid AI API dependency.

See [cms/README.md](cms/README.md), [cms/collections.json](cms/collections.json) and [cms/ai-agent-contract.md](cms/ai-agent-contract.md).

A third-party provider's free-tier terms can change, so no vendor's future pricing can be guaranteed. The source, content and build remain portable as plain files and standard Node.js. Do not add a browser-based write dashboard until its authentication and authorization are designed; never expose GitHub write tokens in frontend code.

## Free hosting target

Use **Cloudflare Pages Free** for the commercial website. Connect this GitHub repository and configure:

- Build command: `node build.mjs`
- Build output directory: `dist`
- Root directory: `/`

GitHub Pages is not the production target because GitHub's terms restrict using its free Pages hosting to run an online business. Cloudflare Pages offers a free static-hosting tier; review current plan limits before deployment.

## Migration status

- Rebuilt homepage and shared page template committed.
- All 450 records from the four identified Airtable website tables exported into the repository.
- 499 preview URL entries were discovered in the site map.
- The homepage was extracted successfully. Other page extraction was intermittent, so full parity with every original Duda page is not yet verified.
- This is a reconstruction, not an original Duda source export. Original Duda editor settings, CMS configuration, forms/integrations and binary assets not publicly exposed by the preview are not included.

## Next verification

Run the content validator and build, inspect generated routes against the original URL inventory, then connect Cloudflare Pages. Confirm custom-domain DNS before switching `digitalvertise.com`.
