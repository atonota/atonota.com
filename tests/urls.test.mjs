// Addresses follow the SEO checklist: short, readable, in the language of the page, one address per page,
// and every earlier address leads straight to the current one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';
import { allRoutes } from '../src/lib/site-data.mjs';
import { DEFAULT_LOCALE, LOCALE_CODES, absolute, localPath } from '../src/lib/registry.mjs';
import { products } from '../src/lib/products.mjs';
import oldPaths from '../src/data/old-paths.json' with { type: 'json' };

const records = Object.fromEntries(Object.entries(readRawRecords()).map(([c, list]) => [c, list.map(withoutDemo)]));
const routes = allRoutes(records);
const FILLER = { 'de-DE': ['und', 'der', 'die', 'das', 'im', 'mit'], 'en-GB': ['and', 'the', 'a', 'for', 'with'], 'en-US': ['and', 'the', 'a', 'for', 'with'], 'tr-TR': ['ve', 'ile', 'icin', 'bir'] };
// The title of an essay, and words in which the short word belongs to the name.
const KEPT = ['de/open-source'];

test('British English comes first and is the default', () => {
  assert.equal(LOCALE_CODES[0], 'en-GB');
  assert.equal(DEFAULT_LOCALE, 'en-GB');
});

test('every address is short, lowercase, without parameters, underscores or filler words', () => {
  const problems = [];
  for (const { path, locale } of routes) {
    if (!/^(\/[a-z0-9]+(-[a-z0-9]+)*)+$/.test(path)) problems.push(`${path}: characters`);
    if (path.length > 60 || path.split('/').length > 4) problems.push(`${path}: length`);
    for (const part of path.split('/').slice(2)) if (!KEPT.includes(part) && part.split('-').some((word) => FILLER[locale].includes(word))) problems.push(`${path}: filler word`);
  }
  assert.deepEqual(problems, []);
});

test('a product has an address in the words of its language', () => {
  // Names that are the same word in every language.
  const shared = new Set(['crm', 'erp', 'edi', 'seo', 'mlops']);
  for (const { translations: tr } of products) {
    assert.ok(tr['tr-TR'].slug !== tr['en-GB'].slug || shared.has(tr['tr-TR'].slug), tr['tr-TR'].slug);
    assert.ok(tr['tr-TR'].slug.split('-').length <= 4, tr['tr-TR'].slug);
  }
});

test('every earlier address leads to the current page in one step', () => {
  const current = new Map(routes.map((r) => [`${r.collection}/${r.id} ${r.locale}`, r.path]));
  const taken = new Set(current.values());
  let count = 0;
  for (const [id, byLocale] of Object.entries(oldPaths)) for (const [locale, list] of Object.entries(byLocale)) for (const inside of list) {
    const from = localPath(locale, inside);
    const to = current.get(`${id} ${locale}`);
    assert.ok(to, `${id} ${locale}`);
    assert.ok(!taken.has(from), `${from} is a current address`);
    count += 1;
    if (!existsSync('dist')) continue;
    const html = readFileSync(`dist${from}.html`, 'utf8');
    assert.ok(html.includes(`content="0; url=${to}"`), from);
    assert.ok(html.includes(`<link rel="canonical" href="${absolute(to)}">`), from);
  }
  assert.ok(count >= 337);
});

test('no page links to an earlier address, and the sitemap names none', { skip: !existsSync('dist/sitemap.xml') }, () => {
  const old = new Set(Object.values(oldPaths).flatMap((v) => Object.entries(v).flatMap(([locale, list]) => list.map((p) => localPath(locale, p)))));
  const problems = [];
  for (const { path } of routes) for (const [, href] of readFileSync(`dist${path}.html`, 'utf8').matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/g)) if (old.has(href)) problems.push(`${path} -> ${href}`);
  for (const [, loc] of readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/atonota\.com([^<]*)<\/loc>/g)) if (old.has(loc)) problems.push(`sitemap ${loc}`);
  assert.deepEqual(problems, []);
});
