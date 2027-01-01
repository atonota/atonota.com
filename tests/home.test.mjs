import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { withAmerican } from '../src/i18n/american.mjs';
import { parse } from 'yaml';
import { HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS, LOCALE_CODES, PAGE_REGISTRY, registryPath } from '../src/lib/registry.mjs';

const home = withAmerican(parse(readFileSync(new URL('../src/content/pages/home.yaml', import.meta.url), 'utf8')));
const links = groups => groups.flatMap(group => group.pages ?? [group.page]);

test('Product directory has eight distinct destinations covering 73 areas', () => {
  const groups = withAmerican(JSON.parse(readFileSync(new URL('../src/data/product-vision.json', import.meta.url), 'utf8')));
  assert.equal(groups.length, 8);
  assert.equal(new Set(groups.map(group => group.id)).size, groups.length);
  assert.equal(groups.flatMap(group => group.items).length, 73);
  for (const group of groups) {
    assert.match(group.id, /^[a-z][a-z0-9-]*$/);
    for (const locale of LOCALE_CODES) assert.ok(group.title[locale].trim());
  }
});

for (const locale of LOCALE_CODES) {
  test(`Technology, capital and founders open the home page in ${locale}`, () => {
    const [hero] = home.sections;
    assert.equal(hero.primary, '/~page/founders');
    assert.equal(hero.secondary, '/~page/investment_focus');
    const {title, summary, texts} = home.translations[locale];
    assert.doesNotMatch(title, /yatırım|invest/i);
    assert.match(title, /teknoloji|technology|technologie/i);
    assert.match(title, /sermaye|capital|kapital/i);
    const [approach, focus] = {
      'tr-TR': ['Yaklaşımımız', 'Alanlarımız'],
      'en-GB': ['Our approach', 'Our focus'],
      'en-US': ['Our approach', 'Our focus'],
      'de-DE': ['Unser Ansatz', 'Unsere Bereiche'],
    }[locale];
    assert.equal(texts.hero.secondary, focus);
    assert.ok(texts.approach.md.includes('[' + approach + '](/~page/approach)'));
    for (const [id, label] of [['approach', approach], ['investment_focus', focus]]) {
      const page = withAmerican(parse(readFileSync(new URL('../src/content/pages/' + id + '.yaml', import.meta.url), 'utf8')));
      assert.equal(PAGE_REGISTRY[id][locale][0], label);
      assert.equal(page.translations[locale].title, label);
    }
    assert.doesNotMatch([title, summary, ...Object.values(texts).flatMap(Object.values)].join(' '), /[?!]/);
    assert.doesNotMatch(summary, /{{corecore}}|{{idpass}}|73/);
    assert.match(texts.approach.md, /~page\/approach/);
    assert.match(texts.founders.md, /~page\/founders/);
  });

  test(`Company, technology and investment paths in ${locale}`, () => {
    for (const id of ['vision', 'trust', 'research', 'open_source', 'approach', 'partners', 'portfolio', 'investment_focus']) {
      assert.ok(registryPath(id, locale));
      for (const group of [HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS]) {
        assert.equal(links(group).filter(page => page === id).length, 1, id);
      }
    }
    assert.ok(!home.sections.some(section => section.type === 'portfolio' || section.variant === 'product-index'));
  });
}

test('Investment focus is a first-class multilingual directory with 15 distinct children', async () => {
  const { PAGE_PARENT, PAGE_REGISTRY } = await import('../src/lib/registry.mjs');
  const ids = Object.keys(PAGE_PARENT).filter(id => PAGE_PARENT[id] === 'investment_focus');
  assert.equal(ids.length, 15);
  for (const locale of LOCALE_CODES) {
    const base = registryPath('investment_focus', locale);
    const paths = ids.map(id => PAGE_REGISTRY[id][locale][1]);
    assert.equal(new Set(paths).size, 15);
    assert.ok(paths.every(path => path.startsWith(base + '/')));
    for (const id of ids) {
      const entry = withAmerican(parse(readFileSync(new URL('../src/content/pages/' + id + '.yaml', import.meta.url), 'utf8')));
      assert.equal(entry.translations[locale].status, 'published');
      assert.ok(entry.translations[locale].summary);
    }
  }
});

test('The 15 investment notes each have a named source, evidence, uncertainty and an editable handoff', async () => {
  const { focusSources } = await import('../src/lib/focus-sources.mjs');
  const { FOCUS_PAGES } = await import('../src/lib/focus-registry.mjs');
  assert.deepEqual(Object.keys(focusSources).sort(), Object.keys(FOCUS_PAGES).sort());
  for (const [id, [publisher, name, url]] of Object.entries(focusSources)) {
    assert.ok(publisher && name && new URL(url).protocol === 'https:');
    const page = withAmerican(parse(readFileSync(new URL('../src/content/pages/' + id + '.yaml', import.meta.url), 'utf8')));
    for (const locale of LOCALE_CODES) {
      const {thesis, evidence, example} = page.translations[locale].texts;
      assert.ok(thesis.md && evidence.lead && example.lead);
      assert.ok(example.md.includes('/~page/founders?focus=' + id.slice(6) + ')'));
    }
  }
});

test('Investment criteria speak for the investor, while application instructions stay on the founder path', async () => {
  const { FOCUS_PAGES } = await import('../src/lib/focus-registry.mjs');
  for (const id of Object.keys(FOCUS_PAGES)) {
    const { translations } = withAmerican(parse(readFileSync(new URL('../src/content/pages/' + id + '.yaml', import.meta.url), 'utf8')));
    for (const locale of LOCALE_CODES) {
      const criteria = translations[locale].texts.evidence.lead;
      assert.doesNotMatch(criteria, /^(?:Compare|Show|List|Describe|Provide)\b|\b(?:gösterin|karşılaştırın|belirtin|açıklayın|paylaşın)\b|\bSie\b/u, id + ' ' + locale);
    }
  }
});
