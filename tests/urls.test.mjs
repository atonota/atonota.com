// Addresses follow the SEO checklist: short, readable, in the language of the page, one address per page,
// and every earlier address leads straight to the current one.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';
import { allRoutes } from '../src/lib/site-data.mjs';
import { DEFAULT_LOCALE, LOCALE_CODES, OLD_PAGE_PATHS, absolute, localPath } from '../src/lib/registry.mjs';
import { products } from '../src/lib/products.mjs';
import oldPaths from '../src/data/old-paths.json' with { type: 'json' };

const records = Object.fromEntries(Object.entries(readRawRecords()).map(([c, list]) => [c, list.map(withoutDemo)]));
const routes = allRoutes(records);
const FILLER = { 'de-DE': ['und', 'der', 'die', 'das', 'im', 'mit'], 'en-GB': ['and', 'the', 'a', 'for', 'with'], 'en-US': ['and', 'the', 'a', 'for', 'with'], 'tr-TR': ['ve', 'ile', 'icin', 'bir'] };

test('British English comes first and is the default', () => {
  assert.equal(LOCALE_CODES[0], 'en-GB');
  assert.equal(DEFAULT_LOCALE, 'en-GB');
});

test('every address is short, lowercase, without parameters, underscores or filler words', () => {
  const problems = [];
  for (const { path, locale } of routes) {
    if (!/^(\/[a-z0-9]+(-[a-z0-9]+)*)+$/.test(path)) problems.push(`${path}: characters`);
    if (path.length > 60 || path.split('/').length > 4) problems.push(`${path}: length`);
    for (const part of path.split('/').slice(2)) if (part.split('-').some((word) => FILLER[locale].includes(word))) problems.push(`${path}: filler word`);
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
    assert.equal(readFileSync(`dist${from}.md`, 'utf8'), readFileSync(`dist${to}.md`, 'utf8'), from);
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

test('the press room keeps its earlier Markdown address', { skip: !existsSync('dist') }, () => {
  for (const [locale, path] of Object.entries(OLD_PAGE_PATHS.media)) if (locale !== 'also') assert.ok(existsSync(`dist${localPath(locale, path)}.md`), path);
});

test('the sitemap lists every page, British English first', { skip: !existsSync('dist/sitemap.xml') }, () => {
  const xml = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>https:\/\/atonota\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
  const text = readFileSync('dist/sitemap.txt', 'utf8').trim().split('\n').map((l) => l.replace('https://atonota.com', ''));
  const indexed = routes.filter((r) => r.indexable !== false).length;
  for (const list of [xml, text]) {
    assert.deepEqual([...new Set(list.map((p) => p.split('/')[1]))], ['en-gb', 'en-us', 'de', 'tr']);
    assert.ok(new Set(list).size === list.length && list.length <= indexed && list.length > 500);
  }
  assert.deepEqual([...xml].sort(), [...text].sort());
});

test('robots.txt names every parameter that only keeps a choice', { skip: !existsSync('dist/robots.txt') }, () => {
  const line = readFileSync('dist/robots.txt', 'utf8').match(/^Clean-param: (.*)$/m)[1];
  for (const name of ['intent', 'focus', 'compare', 'task', 'type', 'role']) assert.ok(line.split(/[&\s]/).includes(name), name);
});
