import fs from 'node:fs';
import path from 'node:path';

const token = process.env.AIRTABLE_TOKEN;
if (!token) throw new Error('AIRTABLE_TOKEN is required. Set it as a build-time secret; never expose it to browser code.');

const collections = [
  { id: 'services', baseId: process.env.AIRTABLE_SERVICES_BASE_ID, tableId: 'tbliqA9kQvSvUT697', expected: 54 },
  { id: 'sectors', baseId: 'appR2RWP2CFdcsp2n', tableId: 'tblSFKUsPg9CvOhNn', expected: 23 },
  { id: 'industries', baseId: 'apprn0XIfecaB2odX', tableId: 'tblboogWbAptHowib', expected: 148 },
  { id: 'countries', baseId: 'appmLa6pD8XdyhSTT', tableId: 'tbl2aUQ5bfCjzOBry', expected: 225 }
];

const headers = { Authorization: `Bearer ${token}` };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function fetchCollection(collection) {
  if (!collection.baseId) throw new Error(`${collection.id}: missing Airtable base ID configuration`);
  const records = [];
  let offset;
  do {
    const url = new URL(`https://api.airtable.com/v0/${collection.baseId}/${collection.tableId}`);
    url.searchParams.set('pageSize', '100');
    if (offset) url.searchParams.set('offset', offset);
    const response = await fetch(url, { headers });
    if (!response.ok) {
      const body = await response.text();
      throw new Error(`Airtable ${collection.id} request failed (${response.status}): ${body}`);
    }
    const page = await response.json();
    records.push(...(page.records || []));
    offset = page.offset;
    if (offset) await sleep(250);
  } while (offset);

  if (records.length !== collection.expected) {
    throw new Error(`${collection.id}: expected ${collection.expected} records, received ${records.length}; refusing to publish an incomplete snapshot.`);
  }
  return records;
}

const root = process.cwd();
for (const collection of collections) {
  const records = await fetchCollection(collection);
  const target = path.join(root, 'data', `${collection.id}.json`);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, JSON.stringify({ records }, null, 2) + '\n');
  console.log(`Synced ${collection.id}: ${records.length} records`);
}
console.log('Airtable content sync completed without modifying Airtable.');
