import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { withAmerican } from '../src/i18n/american.mjs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

test('the eight fields cover all 73 distinct product areas in every locale', () => {
  const groups = withAmerican(JSON.parse(readFileSync('src/data/product-vision.json', 'utf8')));
  assert.deepEqual(groups.map(g => g.items.length), [18, 11, 8, 10, 5, 9, 7, 5]);
  assert.equal(new Set(groups.map(g => g.id)).size, 8);
  for (const locale of LOCALE_CODES) {
    const labels = groups.flatMap(g => g.items.map(i => i[locale]?.trim()));
    assert.ok(groups.every(g => g.title[locale]?.trim() && /^[a-z]+$/.test(g.id)));
    assert.ok(labels.every(Boolean));
    assert.equal(new Set(labels).size, 73);
  }
});

test('abbreviated topic titles retain their labels and include plain-language explanations', () => {
  const groups = withAmerican(JSON.parse(readFileSync('src/data/product-vision.json', 'utf8')));
  const items = groups.flatMap(group => group.items);
  for (const term of ['CRM', 'ERP', 'HCM', 'MLOps', 'VoIP', 'SEO', 'PaaS', 'SaaS', 'CAD']) {
    const item = items.find(row => row['tr-TR'].includes(term));
    for (const locale of LOCALE_CODES) assert.ok(item.description?.[locale]?.trim(), term + ' ' + locale);
  }
});
