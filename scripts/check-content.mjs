import { products } from '../src/lib/products.mjs';
// Fast content check without a build: parses every YAML record, fills the brand tokens, runs the
// same validation and routing as the site, and checks each section's fields and texts.
// Usage: node scripts/check-content.mjs   (exit code 1 and a list of problems when something is wrong)
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { withAmerican } from '../src/i18n/american.mjs';
import { fillTokens } from '../src/loaders/yaml-records.mjs';
import { COLLECTIONS, allRoutes, validate } from '../src/lib/site-data.mjs';
import { PAGE_REGISTRY, LOCALE_CODES } from '../src/lib/registry.mjs';
import { loadRegistry } from '../src/lib/image-registry.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';

const root = process.cwd();
const problems = [];
const records = {};
for (const name of COLLECTIONS) {
  const dir = join(root, 'src', 'content', name);
  let files = [];
  try {
    files = readdirSync(dir).filter((f) => f.endsWith('.yaml')).sort();
  } catch {
    files = [];
  }
  records[name] = [];
  for (const f of files) {
    try {
      const source = parse(readFileSync(join(dir, f), 'utf8'));
      if (source?.translations) source.translations = withAmerican(source.translations);
      const raw = fillTokens(source, `${name}/${f}`);
      if (`${raw.id}.yaml` !== f) problems.push(`${name}/${f}: id "${raw.id}" must match the file name`);
      for (const tr of Object.values(raw.translations ?? {})) tr.body_html = tr.body ?? '';
      records[name].push(raw);
    } catch (e) {
      problems.push(`${name}/${f}: ${e.message}`);
    }
  }
}

const photos = new Set(loadRegistry(root).map((e) => e.id));
const pageIds = new Set(Object.keys(PAGE_REGISTRY));
records.products = products;
const ids = (c) => new Set(records[c].map((r) => r.id));
const ICONS = readFileSync(join(root, 'src/components/Icon.astro'), 'utf8').match(/^  '?([a-z-]+)'?: '</gm).map((m) => m.trim().replace(/[':<\s]/g, ''));

/** Required text fields per section type: [section fields, item fields]. */
const TEXTS = {
  hero: [['primary'], ['title']],
  statement: [['title'], []],
  stats: [['title'], ['title']],
  portfolio: [['title'], []],
  pillars: [['title'], ['title', 'text']],
  bento: [['title'], ['title', 'text']],
  icons: [['title'], ['title', 'text']],
  steps: [['title'], ['title', 'text']],
  timeline: [['title'], ['title', 'text']],
  people: [['title'], ['role']],
  quote: [['quote', 'role'], []],
  quotes: [['title'], ['quote', 'role']],
  cards: [['title'], ['title', 'text']],
  paths: [['title'], ['title', 'text']],
  collection: [['title'], []],
  tabs: [['title'], ['title', 'md']],
  faq: [['title'], ['title', 'text']],
  accordion: [['title'], ['title', 'text']],
  table: [['title', 'head', 'rows'], []],
  facts: [['title', 'rows'], []],
  allocation: [['title'], ['title']],
  calendar: [['title'], ['title']],
  logos: [['title'], []],
  offices: [['title'], ['title', 'md']],
  split: [['title', 'md'], []],
  prose: [['md'], []],
  form: [['title'], []],
  cta: [['title', 'button'], []],
};
const ITEMLESS_ITEMS = new Set(['logos']);

const checkTarget = (t, where) => {
  const m = /^\/~([a-z_]+)\/([a-z0-9_-]+)$/.exec(t);
  if (!m) {
    if (!/^https?:\/\//.test(t)) problems.push(`${where}: target "${t}" is neither /~page/id, /~collection/id nor an absolute URL`);
    return;
  }
  if (m[1] === 'page' ? !pageIds.has(m[2]) : !(records[m[1]] && ids(m[1]).has(m[2]))) problems.push(`${where}: target ${t} does not exist`);
};
const checkLinks = (md, where) => {
  for (const m of String(md ?? '').matchAll(/\]\((\/~[^)\s]+)\)/g)) checkTarget(m[1].replace(/#.*$/, '').replace(/^\/~page\/founders\?focus=[a-z]+$/, '/~page/founders'), where);
};

for (const [collection, list] of Object.entries(records)) {
  for (const r of list) {
    const where = `${collection}/${r.id}`;
    if (r.image && !photos.has(r.image)) problems.push(`${where}: unknown image "${r.image}"`);
    for (const locale of LOCALE_CODES) {
      const tr = r.translations?.[locale];
      if (!tr) continue;
      checkLinks(tr.body, `${where} ${locale} body`);
      for (const [k, v] of Object.entries(tr.texts ?? {})) if (v && typeof v === 'object') checkLinks(v.md, `${where} ${locale} texts.${k}`);
      if (/[·→—]/.test(JSON.stringify(tr))) problems.push(`${where} ${locale}: contains "·", "→" or "—" (owner's punctuation rule)`);
      if (locale === 'tr-TR' && /;/.test(JSON.stringify(tr))) problems.push(`${where} ${locale}: Turkish text contains ";" (owner's punctuation rule)`);
    }
    for (const s of r.sections ?? []) {
      const sw = `${where} section ${s.id}`;
      const spec = TEXTS[s.type];
      if (!spec) {
        problems.push(`${sw}: unknown type "${s.type}"`);
        continue;
      }
      for (const key of ['primary', 'secondary', 'target']) if (s[key] && typeof s[key] === 'string' && s[key].startsWith('/~')) checkTarget(s[key], sw);
      if (s.type === 'cta' && !pageIds.has(s.target)) problems.push(`${sw}: cta target must be a page id`);
      if (s.type === 'collection' && !records[s.source]) problems.push(`${sw}: unknown source "${s.source}"`);
      if (s.photo && !photos.has(s.photo)) problems.push(`${sw}: unknown photo "${s.photo}"`);
      for (const item of ITEMLESS_ITEMS.has(s.type) ? [] : s.items ?? []) {
        if (item.photo && !photos.has(item.photo)) problems.push(`${sw} item ${item.id}: unknown photo "${item.photo}"`);
        if (item.icon && !ICONS.includes(item.icon)) problems.push(`${sw} item ${item.id}: unknown icon "${item.icon}" (known: ${ICONS.join(', ')})`);
        if (item.target) checkTarget(item.target, `${sw} item ${item.id}`);
      }
      for (const locale of LOCALE_CODES) {
        const tr = r.translations?.[locale];
        if (!tr || tr.status !== 'published') continue;
        const head = tr.texts?.[s.id] ?? {};
        for (const f of spec[0]) if (head[f] === undefined || head[f] === '') problems.push(`${sw} ${locale}: texts.${s.id}.${f} is missing`);
        if (s.type === 'table') for (const row of head.rows ?? []) if (row.length !== (head.head ?? []).length) problems.push(`${sw} ${locale}: a table row has ${row.length} cells, the head ${head.head?.length}`);
        for (const item of ITEMLESS_ITEMS.has(s.type) ? [] : s.items ?? []) {
          const t = tr.texts?.[item.id] ?? {};
          for (const f of spec[1]) if (t[f] === undefined || t[f] === '') problems.push(`${sw} ${locale}: texts.${item.id}.${f} is missing`);
        }
      }
    }
  }
}

try {
  // Routes as the site builds them: demo records unpublished, demo sections dropped (src/lib/demo.mjs).
  const shipped = Object.fromEntries(Object.entries(records).map(([c, list]) => [c, list.map(withoutDemo)]));
  validate(shipped);
  const routes = allRoutes(shipped);
  for (const id of Object.keys(PAGE_REGISTRY)) if (!records.pages.find((p) => p.id === id)) problems.push(`pages/${id}.yaml is missing`);
  if (!problems.length) console.log(`OK: ${routes.length} routes, ${Object.values(records).flat().length} records`);
} catch (e) {
  problems.push(e.message);
}
if (problems.length) {
  console.error(`${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
