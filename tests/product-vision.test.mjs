import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { HEADER_NAV, FOOTER_COLUMNS, SITEMAP_GROUPS, registryPath } from '../src/lib/registry.mjs';

const read = file => readFileSync(new URL('../src/' + file, import.meta.url), 'utf8');

test('Product plans are grouped with technology, separate from the investment portfolio', () => {
  assert.ok(HEADER_NAV.some(entry => entry.type === 'dropdown' && !entry.pages.includes('portfolio') && entry.pages.includes('product_vision') && entry.pages.includes('product_status')));
  for (const groups of [FOOTER_COLUMNS, SITEMAP_GROUPS]) {
    assert.equal(groups.filter(group => group.pages.includes('product_vision')).length, 1);
  }
});

for (const [locale, path] of Object.entries({ 'de-DE': '/produktvision', 'tr-TR': '/urun-vizyonu', 'en-GB': '/product-vision' })) {
  test('Eight product areas and 73 titles in ' + locale, () => {
    assert.equal(registryPath('product_vision', locale), path);
    const page = parse(read('content/pages/product_vision.yaml')).translations[locale];
    assert.equal(page.status, 'published');
    const areas = JSON.parse(read('data/product-vision.json'));
    assert.deepEqual(areas.map(area => area.id), ['sales', 'finance', 'people', 'work', 'design', 'data', 'technology', 'industries']);
    assert.equal(areas.flatMap(area => area.items).length, 73);
    for (const area of areas) {
      assert.ok(area.title[locale]?.trim());
      assert.ok(page.texts[area.id].text.trim());
      assert.ok(area.items.length && area.items.every(item => item[locale]?.trim()));
    }
  });
}
