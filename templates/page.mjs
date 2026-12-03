// Page layout for Airtable-driven pages. Mirrors the structure of the Duda source page:
// hero -> importance -> features -> benefits -> why us -> pricing -> stories -> CTA band -> FAQ.
const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Airtable fields can be strings, numbers or single-select objects. Keep only usable text.
export function text(rec, key) {
  const v = rec[key];
  if (typeof v === 'string') return v.trim();
  if (typeof v === 'number') return String(v);
  return '';
}
// Image fields may be plain URLs or Airtable attachments with .url
export function imageUrl(rec, keys) {
  for (const k of keys) {
    const v = rec[k];
    if (typeof v === 'string' && /^https?:\/\//.test(v)) return v;
    if (Array.isArray(v) && v[0]?.url) return v[0].url;
  }
  return '';
}
// Build an item list from numbered field groups, e.g. H4-1-Feature1 / H4-1-Feature1-P.
function items(rec, pairs) {
  const out = [];
  for (const [t, d] of pairs) {
    const title = text(rec, t), body = text(rec, d);
    if (title || body) out.push({ title, body });
  }
  return out;
}
const numbered = (rec, prefix, n) => [...Array(n)].map((_, i) => [`${prefix}${i + 1}`, `${prefix}${i + 1}-P`]);
const cardsHTML = list => list.map(i => `<div class="card"><h3>${esc(i.title)}</h3><p>${esc(i.body)}</p></div>`).join('');

function prose(rec, keys) {
  const ps = keys.map(k => text(rec, k)).filter(Boolean);
  return ps.length ? `<div class="prose">${ps.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : '';
}
function section(title, intro, inner, cls = '') {
  if (!inner) return '';
  return `<section class="block ${cls}"><div class="wrap"><div class="intro">${title ? `<h2>${esc(title)}</h2>` : ''}${intro ? `<p class="lead">${esc(intro)}</p>` : ''}</div>${inner}</div></section>`;
}

export function renderPage(rec, { title, desc, h1, canonical, nav, footer, route }) {
  const hero = text(rec, 'H1-Hero-Header') || h1;
  const sub = text(rec, 'H2-Hero-Subheader');
  const heroIntro = text(rec, 'H2-Hero-Intro-P') || text(rec, 'h1-p1-Intro') || desc;
  const heroCta = text(rec, 'Hero-CTA-Button') || 'Get Your Free Quote Now';
  const heroImg = imageUrl(rec, ['Banner-Image-URL', 'Image-1', 'Image1-URL', 'List-Image-URL']);
  const crumbs = `<div class="crumbs wrap"><a href="/">Home</a> / ${esc(h1)}</div>`;

  const importance = items(rec, numbered(rec, 'H4-1-Importance', 3));
  const features = items(rec, [1, 2, 3, 4, 5, 6].map(n => [`H4-${n}-Feature${n}`, `H4-${n}-Feature${n}-P`]));
  const benefits = items(rec, [1, 2, 3, 4, 5, 6].map(n => [`H4-${n}-Benefits-${n}`, `H4-${n}-Benefits-${n}-P`]));
  const reasons = items(rec, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => [`H4-Reason-H-${n}`, `H4-Reason-P-${n}`]));
  const plans = ['Basic', 'Standard', 'Premium'].map(p => ({ title: text(rec, `H4-${p}-Plan`), body: text(rec, `P-${p}-Plan-Details`) })).filter(p => p.title);
  const stories = [1, 2, 3, 4, 5].map(n => text(rec, `H4-Story${n}`)).filter(Boolean).map(body => ({ body }));
  const faqs = [1, 2, 3, 4, 5, 6].map(n => [text(rec, `FAQ-Q${n}`), text(rec, `FAQ-A${n}`)]).filter(([q, a]) => q && a);
  const ctaHead = text(rec, 'H2-5-Banner-CTA') || 'Ready to grow your business online?';
  const ctaLine = text(rec, 'H3-5-Banner-Line') || 'Talk to Digital Vertise about a practical growth plan.';
  const ctaBtn = text(rec, 'H3-5-Button-CTA') || 'Request a proposal';

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="https://digitalvertise.com${canonical}">
<link rel="stylesheet" href="/assets/site.css"><link rel="stylesheet" href="/assets/page.css"></head><body>
${nav}
${crumbs}
<section class="hero"><div class="wrap"><div>
<div class="eyebrow">Digital Vertise</div>
<h1>${esc(hero)}</h1>
${sub ? `<p class="lead"><strong>${esc(sub)}</strong></p>` : ''}
<p class="lead">${esc(heroIntro)}</p>
<a class="btn" href="/#contact">${esc(heroCta)}</a>
</div>${heroImg ? `<img class="hero-img" src="${esc(heroImg)}" alt="${esc(h1)}">` : ''}</div></section>
${section(text(rec, 'H2-1-Importance') || text(rec, 'H2-1'), text(rec, 'H3-1-Importance-Line') || text(rec, 'H3-1-Imortance') || text(rec, 'H3-1-Importance-line') || text(rec, 'H3-1-line'), prose(rec, ['H2-1-P1','H2-1-P2','H2-1-P3','H2-1-P4','H2-1-P5','H3-1-P1','H3-1-P2','H3-1-P3','H3-1-P4']) + (importance.length ? `<div class="grid">${cardsHTML(importance)}</div>` : ''), '')}
${section(text(rec, 'H2-2-Features-Why-Need') || text(rec, 'H3-2-Features-Why-Need') || text(rec, 'H2-2'), text(rec, 'H3-2-Features-Line') || text(rec, 'H3-2-Features-line'), features.length ? `<div class="grid">${cardsHTML(features)}</div>` : '', 'alt')}
${section(text(rec, 'H3-3-Benefits') || text(rec, 'H2-3-Benefits') || text(rec, 'H2-3'), '', benefits.length ? `<div class="grid">${cardsHTML(benefits)}</div>` : '')}
${section(text(rec, 'H2-6-Why-Choose-Us') || text(rec, 'H3-6-Why-Choose-Us') || text(rec, 'H2-6'), text(rec, 'H3-6-WhyUs-Line') || text(rec, 'H3-6-P1'), reasons.length ? `<div class="grid">${cardsHTML(reasons)}</div>` : '', 'alt')}
${section(text(rec, 'H2-Pricing-Plans'), '', plans.length ? `<div class="grid">${plans.map(p => `<div class="card purple"><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p></div>`).join('')}</div>` : '')}
${section(text(rec, 'H3-Success-Stories') || text(rec, 'H2-Testimonials'), '', stories.length ? `<div class="grid">${stories.map(s => `<div class="card"><p>${esc(s.body)}</p></div>`).join('')}</div>` : '', 'alt')}
${section(text(rec, 'H2-9-FAQs-Service-FAQ'), '', faqs.length ? `<div class="faq">${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>` : '')}
<section class="cta-band"><div class="wrap"><h2>${esc(ctaHead)}</h2><p>${esc(ctaLine)}</p><a class="btn" href="mailto:info@digitalvertise.com?subject=Project%20Inquiry">${esc(ctaBtn)} ↗</a></div></section>
${footer}
</body></html>`;
}
