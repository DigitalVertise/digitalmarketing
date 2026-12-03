# Digital Vertise AI-native headless CMS

## Decision
This project uses a **Git-backed, agent-first headless CMS**. The Git repository is the canonical content store; existing JSON exports remain the content collections; `build.mjs` publishes them as static HTML.

This architecture avoids a CMS subscription, database server, paid AI API, and always-on application host. It is the only option here that avoids adding mandatory paid infrastructure.

## Architecture
- **Content store:** versioned JSON records in `data/`.
- **Content model:** `cms/collections.json`.
- **AI authoring:** authorized AI agents use GitHub MCP / repository tools to read, validate, edit and commit content.
- **Validation:** `node scripts/validate-content.mjs`.
- **Publishing:** `node build.mjs` generates static HTML, sitemap and robots.txt in `dist/`.
- **Delivery:** static hosting is configured separately; the source/build architecture does not require paid hosting.

## Collections
| Collection | Source |
|---|---|
| Services | `data/services.json` |
| Sectors | `data/sectors.json` |
| Industries | `data/industries.json` |
| Countries | `data/countries.json` |

The existing Airtable exports are preserved. Do not replace, truncate, normalize or bulk-rewrite them during ordinary content edits.

## AI-native workflow
1. Read the collection definition and target record.
2. Identify the record by stable Airtable record ID or exact page URL.
3. Draft changes only for the requested fields.
4. Preserve all unrelated fields and records.
5. Run `node scripts/validate-content.mjs`.
6. Run `node build.mjs` and inspect the generated route.
7. Commit with a descriptive message. Prefer a feature branch and pull request for broad or high-impact edits.

See [ai-agent-contract.md](./ai-agent-contract.md).

## Important constraints
- No runtime CMS server is required to serve the website.
- No database is required for publishing.
- No AI API is bundled or called by the site.
- AI authoring uses tools already available to the operator; do not introduce separately purchased model/API dependencies.
- GitHub, Cloudflare or any other provider can change its free-tier terms. No third-party provider's future pricing can be guaranteed. Content and build remain portable as plain files and standard Node.js.
- A visual editing dashboard is intentionally not added yet: a secure write-enabled dashboard needs an authentication and authorization design. Never expose a GitHub write token in browser code or commit secrets.

## Local build
Requires Node.js 18+ and no npm dependencies.
```sh
node scripts/validate-content.mjs
node build.mjs
```
