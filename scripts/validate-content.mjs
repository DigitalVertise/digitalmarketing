import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const config = JSON.parse(fs.readFileSync(path.join(root, 'cms/collections.json'), 'utf8'));
let errors = 0;
let warnings = 0;
let totalRecords = 0;
const seenRoutes = new Map();

const fail = (message) => { console.error('ERROR:', message); errors++; };
const warn = (message) => { console.warn('WARN:', message); warnings++; };
const first = (obj, keys) => {
  for (const key of keys) {
    const value = obj?.[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
};
const routeFor = (record, collection) => {
  let url = first(record, collection.routeSource || []);
  if (!url) return '';
  url = url.replace(/^https?:\/\/[^/]+/i, '').split('?')[0].split('#')[0];
  if (!url.startsWith('/')) url = '/' + url;
  if (!url.endsWith('/')) url += '/';
  return url;
};

for (const collection of config.collections || []) {
  const file = path.join(root, collection.file);
  if (!fs.existsSync(file)) {
    fail(`${collection.id}: missing file ${collection.file}`);
    continue;
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    fail(`${collection.id}: invalid JSON — ${error.message}`);
    continue;
  }

  if (!Array.isArray(data.records)) {
    fail(`${collection.id}: expected a top-level records array`);
    continue;
  }

  for (let index = 0; index < data.records.length; index++) {
    const record = data.records[index];
    const fields = record?.fields ?? record;
    if (!fields || typeof fields !== 'object' || Array.isArray(fields)) {
      fail(`${collection.id}[${index}]: record fields must be an object`);
      continue;
    }

    const recordId = record?.id || `row ${index + 1}`;
    totalRecords++;

    const route = routeFor(fields, collection);
    if (route) {
      if (route.includes('/../') || route.includes('\\')) {
        fail(`${collection.id} ${recordId}: unsafe route ${route}`);
      }
      const previous = seenRoutes.get(route);
      if (previous) warn(`duplicate route ${route} in ${previous} and ${collection.id} ${recordId}`);
      else seenRoutes.set(route, `${collection.id} ${recordId}`);
    } else {
      warn(`${collection.id} ${recordId}: no explicit page URL; build will derive a slug`);
    }

    const title = first(fields, collection.titleSource || []);
    const description = first(fields, collection.descriptionSource || []);
    if (!title) warn(`${collection.id} ${recordId}: missing SEO title / heading source`);
    else if (title.length > 70) warn(`${collection.id} ${recordId}: title is ${title.length} characters`);
    if (!description) warn(`${collection.id} ${recordId}: missing meta description source`);
    else if (description.length > 170) warn(`${collection.id} ${recordId}: description is ${description.length} characters`);
  }

  console.log(`OK ${collection.id}: ${data.records.length} records`);
}

console.log(`Validated ${totalRecords} records; ${warnings} warning(s), ${errors} error(s).`);
if (errors) process.exitCode = 1;
