import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS, LOCALE_CODES, registryPath } from '../src/lib/registry.mjs';

const home = parse(readFileSync(new URL('../src/content/pages/home.yaml', import.meta.url), 'utf8'));
const links = groups => groups.flatMap(group => group.pages ?? [group.page]);

test('Home directory has eight distinct destinations covering 73 areas', () => {
  const groups = JSON.parse(readFileSync(new URL('../src/data/product-vision.json', import.meta.url), 'utf8'));
  assert.equal(groups.length, 8);
  assert.equal(new Set(groups.map(group => group.id)).size, groups.length);
  assert.equal(groups.flatMap(group => group.items).length, 73);
  for (const group of groups) {
    assert.match(group.id, /^[a-z][a-z0-9-]*$/);
    for (const locale of LOCALE_CODES) assert.ok(group.title[locale].trim());
  }
});

for (const locale of LOCALE_CODES) {
  test(`Product vision opens the home page in ${locale}`, () => {
    const [hero, directory] = home.sections;
    assert.equal(hero.primary, '/~page/portfolio');
    assert.equal(hero.secondary, '/~page/approach');
    assert.equal(directory.variant, 'product-index');
    const { summary, texts } = home.translations[locale];
    assert.match(summary, /{{corecore}}/);
    assert.match(texts[directory.id].lead, /plan/i);
    assert.ok(texts[directory.id].groups && texts[directory.id].areas);
  });

  test(`Corecore modules follow the infrastructure products in ${locale}`, () => {
    const portfolio = home.sections.findIndex(section => section.id === 'portfolio');
    assert.equal(home.sections[portfolio + 1].id, 'modules');
    const { lead, md } = home.translations[locale].texts.modules;
    assert.match(lead, /HRMS TR/);
    assert.match(lead, /izin talepleri|leave requests|Urlaubsanträge/i);
    for (const name of ['CRM', 'Webshop']) {
      const line = md.split('\n').find(row => row.includes(name));
      assert.match(line, /planlandı|planned|geplant/i);
    }
    assert.deepEqual([...md.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]), ['/~page/portfolio']);
  });

  test(`Company, technology and investment paths in ${locale}`, () => {
    for (const id of ['vision', 'trust', 'research', 'open_source', 'approach', 'partners', 'portfolio']) {
      assert.ok(registryPath(id, locale));
      for (const group of [HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS]) {
        assert.equal(links(group).filter(page => page === id).length, 1, id);
      }
    }
    const intro = home.sections.find(section => section.id === 'intro');
    assert.deepEqual(intro.items.map(item => item.target), ['/~page/portfolio', '/~page/research', '/~page/approach']);
    assert.match(home.translations[locale].summary, /yatırım|invest/i);
  });
}
