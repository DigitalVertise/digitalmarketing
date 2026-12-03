import fs from 'node:fs';
import path from 'node:path';
import { renderPage } from './templates/page.mjs';

const root = process.cwd(), out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const dir of ['assets', 'data']) if (fs.existsSync(path.join(root, dir))) fs.cpSync(path.join(root, dir), path.join(out, dir), { recursive: true });
for (const f of ['index.html']) if (fs.existsSync(path.join(root, f))) fs.copyFileSync(path.join(root, f), path.join(out, f));

const groups = ['services', 'sectors', 'industries', 'countries'];
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const str = v => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const first = (o, keys) => { for (const k of keys) { const v = str(o?.[k]); if (v) return v; } return ''; };
const slug = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Route: page_item_url from Airtable, else a slug from the H1/name. Blank routes fall back to the record id.
function baseRoute(rec, group, id) {
  let u = first(rec, ['page_item_url']);
  if (u && /[a-z0-9]/i.test(u)) {
    u = u.replace(/^https?:\/\/[^/]+/, '').split('?')[0];
    if (!u.startsWith('/')) u = '/' + u;
    return u.endsWith('/') ? u : u + '/';
  }
  const name = first(rec, ['H1-Hero-Header', 'H1-PageHeader', 'Service', 'Industry', 'Sector', 'Country', 'Name']);
  const s = slug(name) || slug(id);
  return '/' + group + '/' + s + '/';
}

// Pages were overwriting each other when two records shared a route. Make routes unique.
const seen = new Map();
function uniqueRoute(route, id) {
  if (!seen.has(route)) { seen.set(route, id); return route; }
  const alt = route.replace(/\/$/, '') + '-' + slug(id) + '/';
  seen.set(alt, id);
  return alt;
}

const nav = `<div class="topbar"><div class="wrap">Digital Marketing &amp; AI Automation · <a href="mailto:info@digitalvertise.com">info@digitalvertise.com</a></div></div>
<header class="site"><div class="wrap"><a href="/"><img class="logo" src="/assets/logo.svg" alt="Digital Vertise"></a>
<nav class="main"><a href="/#services">Services</a><a href="/#sectors">Industries</a><a href="/#locations">Locations</a><a href="/#contact">Contact</a><a class="btn" href="/#contact">Get Your Free Quote Now</a></nav></div></header>`;
const footer = `<footer class="site"><div class="wrap"><span>© ${new Date().getFullYear()} Digital Vertise</span><span><a href="/">Home</a> · <a href="mailto:info@digitalvertise.com">info@digitalvertise.com</a></span></div></footer>`;

let total = 0;
const sitemap = ['https://digitalvertise.com/'];
const warnings = [];
for (const group of groups) {
  const file = path.join(root, 'data', group + '.json');
  if (!fs.existsSync(file)) continue;
  const records = JSON.parse(fs.readFileSync(file, 'utf8')).records || [];
  for (const item of records) {
    const rec = item.fields || item;
    const id = item.id || first(rec, ['PageID']) || String(total);
    const route = uniqueRoute(baseRoute(rec, group, id), id);
    if (route !== baseRoute(rec, group, id)) warnings.push(`route collision: ${route} (${id})`);
    const h1 = first(rec, ['H1-Hero-Header', 'H1-PageHeader', 'Service', 'Industry', 'Sector', 'Country', 'Name']) || 'Digital Marketing Services';
    const title = first(rec, ['Meta_Title', 'M-Meta-Title', 'Meta-Title-PageType', 'M-Meta-Title1']) || h1 + ' | Digital Vertise';
    const desc = first(rec, ['Meta_Description', 'M-Meta-Description', 'M-Meta_Description', 'Meta_Desc_partial', 'H2-Hero-Intro-P']) || 'Digital marketing and AI automation solutions from Digital Vertise.';
    const html = renderPage(rec, { title, desc, h1, canonical: route, nav, footer, route });
    const dest = path.join(out, route.replace(/^\//, ''), 'index.html');
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, html);
    sitemap.push('https://digitalvertise.com' + route);
    total++;
  }
}
fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + [...new Set(sitemap)].map(u => '<url><loc>' + esc(u) + '</loc></url>').join('') + '</urlset>');
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://digitalvertise.com/sitemap.xml\n');
console.log('Generated ' + total + ' Airtable pages.');
if (warnings.length) console.log(warnings.length + ' route collision(s) resolved.');
