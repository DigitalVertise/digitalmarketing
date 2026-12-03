# AI content-agent contract

These rules apply to every AI agent editing Digital Vertise website content.

## Non-negotiable rules
1. **No invented claims.** Do not invent client names, testimonials, awards, certifications, statistics, guarantees, locations, prices, case studies or service capabilities.
2. **Preserve source data.** Never delete records, remove fields, rename Airtable field keys, or replace an entire collection for a one-record edit.
3. **Target precisely.** Identify a record by stable Airtable record ID where available; otherwise use its exact canonical page URL and confirm uniqueness.
4. **Minimal diffs.** Change only fields required by the task. Preserve all other JSON values and field types.
5. **SEO quality.** Keep one clear page intent, unique title and description, descriptive H1, useful original copy, and natural internal links. Avoid keyword stuffing and boilerplate duplication.
6. **No fabricated links.** Only link to routes present in the repository or explicitly approved.
7. **No secret exposure.** Never add API keys, tokens, credentials or private customer information to content files or frontend code.
8. **No paid dependencies.** Do not add paid CMS services, AI APIs, plugins, databases or hosting dependencies. Ask before introducing any external service.
9. **Validate before commit.** Run the content validator and static build. Report warnings; do not conceal failures.
10. **Verify the result.** Inspect the diff and generated route. Report exact files changed and commit/PR URL.

## Standard editing sequence
- Read `cms/collections.json` and this contract.
- Read the target collection and exact target record.
- Make the smallest possible field-level edit.
- Run `node scripts/validate-content.mjs`.
- Run `node build.mjs`.
- Inspect the generated page under `dist/`.
- Commit to a feature branch and open a pull request for bulk edits, template changes or changes affecting multiple pages.

## Content approval
For factual claims not supported by repository content or user-provided source material, leave a clear TODO or ask for evidence. Do not publish unsupported claims.
