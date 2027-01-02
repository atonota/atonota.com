import { readFileSync } from 'node:fs';
// The visitor's site map: every published page has exactly one place, every path leads to real pages,
// a new page finds its own place, and the search forgives letters, suffixes and typing mistakes.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';
import { allRoutes } from '../src/lib/site-data.mjs';
import { LOCALE_CODES, PAGE_REGISTRY } from '../src/lib/registry.mjs';
import { FOCUS_PAGES, FOCUS_AXES } from '../src/lib/focus-registry.mjs';
import { ALIASES, KINDS, PATHS, ROLES } from '../src/data/site-paths.mjs';
import { buildMap, pagesOf } from '../src/components/site-map/map.mjs';
import { fold, makeEntry, search, suggest } from '../src/components/site-map/search.mjs';

const records = Object.fromEntries(Object.entries(readRawRecords()).map(([c, list]) => [c, list.map(withoutDemo)]));
const routes = allRoutes(records);
const listed = (locale) => routes.filter((r) => r.locale === locale && r.indexable);

for (const locale of LOCALE_CODES) {
  const map = buildMap(routes, locale);
  const nodes = pagesOf(map);

  test(`every published page has exactly one place on the map in ${locale}`, () => {
    assert.deepEqual(nodes.map((n) => n.href).sort(), listed(locale).map((r) => r.path).sort());
    assert.equal(map.reduce((sum, s) => sum + s.count, 0), nodes.length);
    for (const n of nodes) {
      assert.ok(n.title && n.summary, n.key);
      assert.ok(KINDS.some((k) => k.id === n.kind), `${n.key}: kind ${n.kind}`);
      for (const role of n.roles) assert.ok(ROLES.some((r) => r.id === role), `${n.key}: role ${role}`);
    }
  });

  test(`products, investment areas, industries, guides and essays stand in their own groups in ${locale}`, () => {
    const group = (id) => map.flatMap((s) => s.groups).filter((g) => g.id.startsWith(id));
    assert.equal(group('area-').length, 8);
    assert.equal(group('area-').reduce((n, g) => n + g.pages.length, 0), records.products.length);
    assert.equal(group('axis-').length, FOCUS_AXES.length);
    for (const hub of ['sectors', 'founder_library', 'journal', 'product_status']) {
      assert.equal(group(hub)[0].pages[0].id, hub, `${hub} opens its own group`);
      assert.ok(group(hub)[0].pages.length > 1);
    }
    for (const g of map.flatMap((s) => s.groups)) assert.ok(g.title, g.id);
  });

  test(`related pages are other pages of the map in ${locale}`, () => {
    const keys = new Set(nodes.map((n) => n.key));
    for (const n of nodes) {
      assert.ok(n.related.length >= 2 && n.related.length <= 4, `${n.key}: ${n.related.length} related pages`);
      assert.equal(new Set(n.related).size, n.related.length);
      for (const key of n.related) assert.ok(keys.has(key) && key !== n.key, `${n.key} -> ${key}`);
    }
  });

  test(`every path has two to five steps to published pages and no question in ${locale}`, () => {
    const keys = new Set(nodes.map((n) => n.key));
    assert.ok(PATHS.length >= 8);
    for (const path of PATHS) {
      assert.ok(path.steps.length >= 2 && path.steps.length <= 5, path.id);
      assert.equal(new Set(path.steps.map((s) => s.to)).size, path.steps.length, path.id);
      for (const step of path.steps) {
        assert.ok(keys.has(step.to), `${path.id}: ${step.to} is not published in ${locale}`);
        assert.match(step[locale], /[.]$/, `${path.id}: ${step.to}`);
        assert.ok(step[locale].split(/(?<=\.)\s/).every((s) => s.split(/\s+/).length <= 15), `${path.id}: ${step.to} is long`);
      }
      assert.doesNotMatch(JSON.stringify([path[locale], path.steps.map((s) => s[locale])]), /[?;–—]/, path.id);
    }
  });

  test(`every visitor role and page type finds pages in ${locale}`, () => {
    for (const role of ROLES) {
      assert.ok(role[locale]);
      assert.ok(nodes.filter((n) => n.roles.includes(role.id)).length >= 5, role.id);
    }
    for (const kind of KINDS) {
      assert.ok(kind[locale]);
      assert.ok(nodes.some((n) => n.kind === kind.id), kind.id);
    }
  });
}

test('every investment area belongs to one axis', () => {
  assert.deepEqual(FOCUS_AXES.flat().map((id) => `focus_${id}`).sort(), Object.keys(FOCUS_PAGES).sort());
});

test('a new page finds its own place without a change to the map', () => {
  const [base] = listed('tr-TR').filter((r) => r.id === 'about');
  const added = { ...base, id: 'brand_new', path: '/tr/yepyeni', record: { ...base.record, id: 'brand_new' } };
  const product = listed('tr-TR').find((r) => r.collection === 'products');
  const plan = { ...product, id: 'product-new', path: '/tr/portfoy/new', record: { ...product.record, id: 'product-new' } };
  const map = buildMap([...routes, added, plan], 'tr-TR');
  assert.equal(pagesOf(map).filter((n) => n.href === '/tr/yepyeni').length, 1);
  assert.ok(map.flatMap((s) => s.groups).find((g) => g.id === `area-${product.record.topic.group}`).pages.some((n) => n.id === 'product-new'));
});

test('every search alias names an existing page', () => {
  const known = new Set([...Object.keys(PAGE_REGISTRY), ...['portfolio', 'products'].flatMap((c) => records[c].map((r) => r.id))]);
  for (const [id, words] of Object.entries(ALIASES)) {
    assert.ok(known.has(id), id);
    for (const locale of LOCALE_CODES) assert.ok(words[locale]?.trim(), `${id} ${locale}`);
  }
});

const index = (locale) => pagesOf(buildMap(routes, locale)).map((n) => makeEntry(n));
const ids = (locale, query) => search(index(locale), query).map((e) => e.id);

test('search: Turkish letters, abbreviations, synonyms and hyphens', () => {
  assert.equal(fold('IŞIK İşçi ığdır'), 'isik isci igdir');
  for (const q of ['CRM', 'crm', 'müşteri takibi', 'musteri takibi']) assert.equal(ids('tr-TR', q)[0], 'product-crm', q);
  for (const q of ['yatirim alanlari', 'YATIRIM ALANLARI', 'alanlarımız']) assert.ok(ids('tr-TR', q).includes('investment_focus'), q);
  assert.equal(ids('tr-TR', 'kvkk')[0], 'privacy');
  assert.equal(ids('tr-TR', 'eimza')[0], 'product-electronic-signatures');
  assert.equal(ids('tr-TR', 'e-imza')[0], 'product-electronic-signatures');
  assert.equal(ids('tr-TR', 'ar-ge')[0], 'research');
  assert.ok(ids('tr-TR', 'iş ilanı').includes('work'));
  assert.ok(ids('tr-TR', 'güvenlik açığı').includes('trust'));
  assert.equal(ids('de-DE', 'dsgvo')[0], 'privacy');
  assert.ok(ids('de-DE', 'gruendung').length > 0);
  assert.ok(ids('en-GB', 'jobs').includes('work'));
  assert.ok(ids('en-US', 'r&d').includes('research'));
  assert.deepEqual(ids('tr-TR', '   '), []);
});

test('search: no match offers close pages, nonsense offers nothing', () => {
  const entries = index('tr-TR');
  assert.deepEqual(search(entries, 'muhasbe'), []);
  assert.ok(suggest(entries, 'muhasbe').some((e) => e.id === 'product-accounting'));
  assert.ok(suggest(entries, 'başvurmak').length > 0);
  assert.deepEqual(suggest(entries, 'zzqqxx'), []);
});

test('the styles of the site map reach no other page', () => {
  // This file is plain CSS, so a rule without its page would also style, or hide, parts elsewhere.
  const css = readFileSync(new URL('../src/components/site-map/site-map.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const selectors = [...css.matchAll(/([^{};]+)\{/g)].map((m) => m[1].trim()).filter((s) => !s.startsWith('@'));
  assert.ok(selectors.length > 80);
  for (const selector of selectors) for (const part of selector.split(/,\s*\n/)) assert.match(part, /\.site-map/, part);
});
