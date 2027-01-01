// Every product workflow has the same shape and the same figures in every language, in short whole sentences.
// Check one area while writing it: FLOW_AREA=sales node --test tests/product-flows.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { groups } from '../src/lib/products.mjs';
import { flows } from '../src/data/product-flows/index.mjs';

const LANGUAGES = ['tr-TR', 'en-GB', 'de-DE'];
const only = process.env.FLOW_AREA;
if (only) assert.ok(groups.some((g) => g.id === only), `unknown area ${only}`);
const areas = groups.filter((g) => !only || g.id === only);
const between = (list, min, max, where) => assert.ok(Array.isArray(list) && list.length >= min && list.length <= max, `${where}: ${min} to ${max} entries`);
const allSteps = (flow) => [...flow.steps, ...flow.choice.options.flatMap((o) => o.steps)];
const sentences = (c) => [c.what, ...c.who.map((w) => w.gain), ...c.before, ...c.after, c.flow.story, ...allSteps(c.flow).map((s) => s.does), ...c.features.map((f) => f.text), ...c.limits];
const names = (c) => [...c.who.map((w) => w.role), c.flow.title, c.flow.choice.title, ...c.flow.choice.options.map((o) => o.label), ...allSteps(c.flow).flatMap((s) => [s.who, s.screen.title, ...s.screen.rows.flatMap(([a, b]) => [a, b])]), ...c.features.map((f) => f.title)];
// "1.200", "1,200" and "09.30", "9:30" are the same figure in different languages.
const figures = (text) => (text.match(/\d+(?:[.,:]\d+)*/g) ?? []).map((n) => n.replace(/[.,:]/g, '').replace(/^0+(?=\d)/, ''));
const shape = (c) => JSON.stringify([c.who.length, c.before.length, c.after.length, c.features.length, c.limits.length, c.flow.steps.length, c.flow.choice.options.map((o) => o.steps.length), allSteps(c.flow).map((s) => s.screen.rows.map((r) => r[2]))]);

test('every workflow belongs to a product', () => {
  const known = new Set(groups.flatMap((g) => g.items.map((i) => i.slug)));
  assert.deepEqual(Object.keys(flows).filter((slug) => !known.has(slug)), []);
});

for (const { id, items } of areas) {
  // Without FLOW_AREA an area that is still empty is left out; a started area has to be complete.
  const written = items.filter((i) => flows[i.slug]);
  if (only) test(`${id}: every product has a workflow`, () => assert.deepEqual(items.filter((i) => !flows[i.slug]).map((i) => i.slug), []));
  for (const { slug } of written) test(`${id}: ${slug}`, () => {
    const all = flows[slug];
    assert.deepEqual(Object.keys(all).sort(), [...LANGUAGES].sort());
    for (const locale of LANGUAGES) {
      const c = all[locale];
      const where = `${slug} ${locale}`;
      between(c.who, 2, 3, `${where} who`);
      between(c.before, 3, 3, `${where} before`);
      between(c.after, 3, 3, `${where} after`);
      between(c.features, 3, 4, `${where} features`);
      between(c.limits, 2, 2, `${where} limits`);
      between(c.flow.steps, 2, 3, `${where} steps`);
      between(c.flow.choice.options, 2, 2, `${where} options`);
      for (const o of c.flow.choice.options) between(o.steps, 1, 2, `${where} ${o.label}`);
      for (const s of allSteps(c.flow)) {
        between(s.screen.rows, 2, 4, `${where} screen`);
        for (const row of s.screen.rows) {
          assert.equal(row.length, 3, `${where}: ${row}`);
          assert.match(row[2], /^(ok|wait|stop|plain)$/, `${where}: ${row}`);
        }
      }
      for (const text of [...sentences(c), ...names(c)]) {
        assert.ok(typeof text === 'string' && text.trim() === text && text.length > 0, `${where}: empty text`);
        assert.doesNotMatch(text, /[;?–—·→]|\s\/\s|'/, `${where}: ${text}`);
      }
      for (const text of names(c)) assert.doesNotMatch(text, /\.$/, `${where}: no full stop in ${text}`);
      for (const text of sentences(c)) {
        assert.match(text, /\.$/, `${where}: ${text}`);
        for (const s of text.split(/(?<=\.)\s+(?=\p{Lu}|corecore)/u)) assert.ok(s.split(/\s+/).length <= 15, `${where}, more than 15 words: ${s}`);
      }
      assert.equal(shape(c), shape(all['tr-TR']), `${where}: same shape as Turkish`);
      assert.deepEqual(figures([...sentences(c), ...names(c)].join(' ')).sort(), figures([...sentences(all['tr-TR']), ...names(all['tr-TR'])].join(' ')).sort(), `${where}: same figures as Turkish`);
    }
  });
}
