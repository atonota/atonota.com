import test from 'node:test';
import assert from 'node:assert/strict';
import {readRawRecords} from '../src/lib/raw-records.mjs';
import {allRoutes, alternatesOf} from '../src/lib/site-data.mjs';
import {LOCALE_CODES} from '../src/lib/registry.mjs';
import source from '../src/data/product-vision.json' with {type:'json'};
import {withAmerican} from '../src/i18n/american.mjs';

const vision = withAmerican(source);

test('Each product has a distinct portfolio page, scenario and two related products in all languages', () => {
  const records = readRawRecords();
  const routes = allRoutes(records);
  const items = vision.flatMap(group => group.items);
  assert.equal(records.products?.length, 73);
  for (const locale of LOCALE_CODES) {
    const pages = routes.filter(r => r.collection === 'products' && r.locale === locale);
    assert.deepEqual(pages.map(r => r.record.translations[locale].title), items.map(item => item[locale]));
    for (const field of ['summary', 'scenario', 'platform', 'contactTitle']) {
      const values = pages.map(r => r.record.translations[locale][field]);
      assert.equal(new Set(values).size, items.length, locale + ' duplicate ' + field);
      assert.ok(values.every(value => value && !/[·—;]/u.test(value)), locale + ' invalid ' + field);
    }
    for (const page of pages) {
      const tr = page.record.translations[locale];
      assert.doesNotMatch(tr.platform, /geliştiriyoruz|planlıyoruz|yazılımlarımız|we (?:plan|develop|build)|wir (?:planen|entwickeln)/i);
      assert.match(tr.platform, /\bcorecore\b/);
      assert.ok(tr.scenario.length > 40 && tr.summary.length > 20);
      assert.equal(alternatesOf(routes, 'products', page.id).length, LOCALE_CODES.length);
      assert.equal(new Set(page.record.topic.related).size, 2);
      for (const id of page.record.topic.related) assert.ok(id !== page.id && pages.some(p => p.id === id));
    }
  }
});
