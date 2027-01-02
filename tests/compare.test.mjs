// The comparison table: every product fills the rows it shows, in every language.
import test from 'node:test';
import assert from 'node:assert/strict';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { products } from '../src/lib/products.mjs';
import { flows } from '../src/data/product-flows/index.mjs';
import { platformFacts } from '../src/data/platform-facts.mjs';
import { PAIRS, ROWS, compareRows } from '../src/lib/compare.mjs';

const known = { summary: 'a', criterion: 'b', platform: 'c', scenario: 'd', area: 'e', status: 'f' };
const ids = [...products.map((p) => p.id.replace('product-', '')), ...Object.keys(platformFacts)];

test('every product fills its rows in every language', () => {
  for (const id of ids) for (const locale of LOCALE_CODES) {
    const rows = compareRows(id, locale, known);
    const expected = flows[id] || platformFacts[id] ? ROWS : ROWS.filter((r) => !['who', 'before', 'limits'].includes(r));
    assert.deepEqual(ROWS.filter((r) => rows[r]), expected, `${id} ${locale}`);
    for (const row of expected) {
      assert.ok(rows[row].length > 0, `${id} ${locale} ${row}`);
      for (const [, text] of rows[row]) assert.ok(text.trim(), `${id} ${locale} ${row}`);
    }
  }
});

test('the platform rows are short plain sentences with the same shape in every language', () => {
  for (const [id, all] of Object.entries(platformFacts)) {
    const shape = (f) => Object.values(f).map((list) => list.length);
    for (const [locale, f] of Object.entries(all)) {
      assert.deepEqual(shape(f), shape(all['tr-TR']), `${id} ${locale}`);
      for (const text of Object.values(f).flat().map((x) => (Array.isArray(x) ? x[1] : x))) {
        assert.match(text, /\.$/);
        assert.doesNotMatch(text, /[;?–—·→']/, text);
        for (const s of text.split(/(?<=\.)\s+/)) assert.ok(s.split(/\s+/).length <= 15, s);
      }
    }
  }
});

test('the ready pairs name known products', () => {
  for (const pair of PAIRS) for (const id of pair) assert.ok(ids.includes(id), id);
});
