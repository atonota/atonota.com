import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { readFileSync } from 'node:fs';
import { withAmerican } from '../src/i18n/american.mjs';

test('each portfolio entry uses the dated product snapshot in all languages', () => {
  const snapshot = withAmerican(JSON.parse(readFileSync('src/product-status.json', 'utf8')));
  assert.equal(new Date(snapshot.checkedAt).toISOString().slice(0, 10), snapshot.checkedAt);
  const { portfolio } = readRawRecords();
  for (const product of portfolio) {
    for (const locale of LOCALE_CODES) {
      const expected = snapshot.products[product.id].labels[locale];
      assert.ok(expected.trim());
      assert.equal(product.translations[locale].stage_label, expected);
    }
  }
});
