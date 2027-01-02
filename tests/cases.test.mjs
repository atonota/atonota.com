// The use case page starts from a company goal. These checks keep every product plan reachable from it,
// keep the three languages complete and equal in their figures, and keep the suggestion explainable.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { goals, examples, sectors, roles, sizes, stages } from '../src/data/cases.mjs';
import { recommend } from '../src/lib/case-match.mjs';
import { products } from '../src/lib/products.mjs';
import { readRawRecords } from '../src/lib/raw-records.mjs';

const SOURCES = ['tr-TR', 'en-GB', 'de-DE'];
const known = new Set(products.map((p) => p.topic && p.id.replace(/^product-/, '')));
const area = new Map(products.map((p) => [p.id.replace(/^product-/, ''), p.topic.group]));
const ids = (list) => list.map((item) => item.id);
const used = (example) => example.steps.map((s) => s.product).filter(Boolean);

/** Every { tr-TR, en-GB, de-DE } text inside a value, with the path that leads to it. */
const texts = (value, path = '') => {
  if (!value || typeof value !== 'object') return [];
  if ('tr-TR' in value || 'en-GB' in value || 'de-DE' in value) return [[path, value]];
  return Object.entries(value).flatMap(([k, v]) => texts(v, `${path}/${k}`));
};
const page = readRawRecords().pages.find((p) => p.id === 'cases').translations;
const pageTexts = Object.keys(page['tr-TR'].texts).flatMap((section) => Object.keys(page['tr-TR'].texts[section]).map((part) =>
  [`/page/${section}/${part}`, Object.fromEntries(SOURCES.map((locale) => [locale, page[locale].texts[section][part]]))]));
const all = [...texts({ goals, examples, sectors, roles, sizes, stages }), ...pageTexts];

test('the page offers eight goals, at least twelve examples and three stages', () => {
  assert.equal(goals.length, 8);
  assert.ok(examples.length >= 12, String(examples.length));
  assert.equal(stages.length, 3);
  for (const list of [goals, examples, sectors, roles, sizes, stages]) assert.equal(new Set(ids(list)).size, list.length);
});

test('every goal has each of its seven parts', () => {
  for (const goal of goals) {
    for (const part of ['title', 'today', 'target', 'measure', 'method', 'first', 'risk']) assert.ok(goal[part]?.['tr-TR'], `${goal.id} ${part}`);
    assert.ok(goal.chain.length >= 5, `${goal.id} chain`);
    assert.ok(goal.roles.length >= 2, `${goal.id} roles`);
    assert.equal(new Set([...goal.chain, ...goal.support]).size, goal.chain.length + goal.support.length, `${goal.id} repeats a product`);
  }
});

test('all 73 product plans belong to a goal or an example, and no name is invented', () => {
  const linked = new Set([...goals.flatMap((g) => [...g.chain, ...g.support]), ...examples.flatMap(used)]);
  assert.equal(known.size, 73);
  assert.deepEqual([...known].filter((slug) => !linked.has(slug)), []);
  assert.deepEqual([...linked].filter((slug) => !known.has(slug)), []);
});

test('the examples touch all eight business areas, all eight industries, every goal and every role', () => {
  assert.equal(new Set(examples.flatMap((e) => used(e).map((slug) => area.get(slug)))).size, 8);
  assert.deepEqual([...new Set(examples.map((e) => e.sector))].sort(), ids(sectors).sort());
  assert.deepEqual([...new Set(examples.flatMap((e) => e.goals))].sort(), ids(goals).sort());
  assert.deepEqual([...new Set(examples.flatMap((e) => e.roles))].sort(), ids(roles).sort());
  const pages = new Set(readRawRecords().pages.map((p) => p.id));
  for (const sector of sectors) assert.ok(pages.has(`industry_${sector.id}`), sector.id);
});

test('each example joins several products and says who acts, what is passed on, what changes and what is measured', () => {
  for (const example of examples) {
    assert.ok(new Set(used(example)).size >= 3, `${example.id} products`);
    for (const step of example.steps) for (const part of ['who', 'does', 'passes']) assert.ok(step[part]?.['tr-TR'], `${example.id} ${part}`);
    for (const part of ['title', 'event', 'result', 'measure', 'method']) assert.ok(example[part]?.['tr-TR'], `${example.id} ${part}`);
    for (const list of ['goals', 'roles', 'sizes']) assert.ok(example[list].length, `${example.id} ${list}`);
  }
  const decided = examples.filter((e) => e.decision);
  assert.ok(decided.length >= 3);
  for (const { id, decision } of decided) {
    assert.ok(decision.options.length >= 2, id);
    assert.ok(decision.after < examples.find((e) => e.id === id).steps.length, `${id}: work goes on after the decision`);
  }
});

test('an example for one team needs only one team, and the first stage shows such an example', () => {
  const outside = new Set(['Öğrenciler']);
  const single = examples.filter((e) => e.sizes.includes('team'));
  assert.ok(single.length);
  for (const e of single) assert.equal(new Set(e.steps.map((s) => s.who['tr-TR']).filter((who) => !outside.has(who))).size, 1, e.id);
  assert.ok(single.some((e) => e.id === stages[0].example));
  for (const sector of sectors) assert.ok(known.has(sector.product), sector.id);
});

test('a role tag is true: someone from that role works in the example', () => {
  // The managing director decides on money, places and trials and seldom does a step, so that tag is not checked here.
  const people = {
    sales: ['Satış ekibi', 'Danışman'],
    finance: ['Muhasebe', 'Finans ekibi'],
    operations: ['Depo ekibi', 'Sevkiyat ekibi', 'Destek ekibi', 'Servis sorumlusu', 'Vardiya sorumlusu', 'Kurs koordinatörü', 'Proje sorumlusu', 'Üretim planlamacısı', 'Atölye'],
    hr: ['İnsan kaynakları'],
    it: ['Bilgi işlem', 'Geliştirici', 'Veri ekibi'],
  };
  for (const e of examples) for (const role of e.roles.filter((r) => r !== 'ceo')) {
    const active = [...e.steps.map((s) => s.who['tr-TR']), e.decision?.prompt['tr-TR'] ?? ''];
    assert.ok(people[role].some((who) => active.some((text) => text.startsWith(who))), `${e.id} ${role}`);
  }
});

test('every text exists in three languages and holds the same figures', () => {
  // Small numbers may be written as words, so only digits are compared.
  const figures = (text) => (text.match(/\d+/g) ?? []).sort().join(' ');
  for (const [path, text] of all) {
    for (const locale of SOURCES) assert.ok(typeof text[locale] === 'string' && text[locale].trim(), `${path} ${locale}`);
    assert.equal(figures(text['en-GB']), figures(text['tr-TR']), `${path} en-GB`);
    assert.equal(figures(text['de-DE']), figures(text['tr-TR']), `${path} de-DE`);
  }
});

test('texts keep the house style: no questions, joined ideas, percentages or promises', () => {
  for (const [path, text] of all) {
    for (const [locale, value] of Object.entries(text)) {
      assert.doesNotMatch(value, /[?;·→—–]|%|\b(mekte|makta)d[ıi]r/, `${path} ${locale}`);
      assert.doesNotMatch(value, /garanti|guarantee|garantier/i, `${path} ${locale}`);
      const sentences = value.split(/(?<=[.!])\s+/);
      for (const s of sentences) assert.ok(s.split(/\s+/).length <= 20, `${path} ${locale}: ${s}`);
    }
  }
});

test('a suggestion exists for every choice and its reasons are true', () => {
  for (const goal of goals) for (const role of roles) for (const sector of sectors) for (const size of sizes) {
    const pick = { goal: goal.id, role: role.id, sector: sector.id, size: size.id };
    const { matches, chain, later } = recommend(pick, examples, goal);
    assert.equal(matches.length, 3);
    assert.equal(new Set(matches.map((m) => m.id)).size, 3);
    for (const match of matches) {
      const example = examples.find((e) => e.id === match.id);
      assert.ok(match.reasons.length, `${match.id} without a reason`);
      assert.deepEqual(match.reasons.includes('goal'), example.goals.includes(goal.id));
      assert.deepEqual(match.reasons.includes('sector'), example.sector === sector.id);
      assert.deepEqual(match.reasons.includes('role'), example.roles.includes(role.id));
    }
    assert.ok(matches[0].reasons.includes('goal'), `${goal.id}: the closest example serves another goal`);
    assert.ok(matches.some((m) => m.reasons.includes('sector')), `${sector.id} has no example`);
    assert.deepEqual([...chain, ...later], goal.chain, 'the whole goal stays visible');
  }
  const lengths = sizes.map((size) => recommend({ goal: goals[0].id, role: roles[0].id, sector: sectors[0].id, size: size.id }, examples, goals[0]).chain.length);
  assert.ok(lengths[0] < lengths[1] && lengths[1] < lengths[2], 'a bigger company sees a longer chain');
});
