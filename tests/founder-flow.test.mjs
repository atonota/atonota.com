// The founder form: which questions a founder sees, and which answers reach the summary.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FIELDS, LIMIT, OTHER, SECTORS, STEPS } from '../src/data/founder-questions.mjs';
import { flow, problemOf } from '../src/lib/founder-flow.mjs';
import { FOCUS_AXES, FOCUS_PAGES } from '../src/lib/focus-registry.mjs';

const STAGES = ['idea', 'prototype', 'trial', 'sales'];
const run = (answers) => flow(FIELDS, answers);
const asked = (answers) => run(answers).steps.flatMap((step) => step.fields.map((field) => field.id));
const sectorOf = (area) => SECTORS[FOCUS_AXES.findIndex((ids) => ids.includes(area))];

test('The choices are the 15 published areas in their five sectors', () => {
  assert.equal(SECTORS.length, FOCUS_AXES.length);
  const areas = [];
  for (const [i, sector] of SECTORS.entries()) {
    const { options } = run({ sector }).steps[0].fields.find((field) => field.id === 'area');
    assert.deepEqual(options, [...FOCUS_AXES[i], OTHER], sector);
    areas.push(...options.filter((id) => id !== OTHER));
  }
  assert.deepEqual(areas.map((id) => 'focus_' + id).sort(), Object.keys(FOCUS_PAGES).sort());
});

test('At the start only the sector is asked', () => {
  assert.deepEqual(run({}).steps[0].fields.map((field) => field.id), ['sector']);
});

for (const area of FOCUS_AXES.flat()) for (const stage of STAGES) {
  test(`${area}, ${stage}: only fitting questions, three at most in a step`, () => {
    const answers = { sector: sectorOf(area), area, stage, product: 'device' };
    const ids = asked(answers);
    for (const field of FIELDS.filter((f) => f.area)) {
      const fits = field.area === area && (stage !== 'idea' || field.id.endsWith('-1'));
      assert.equal(ids.includes(field.id), fits, field.id);
    }
    assert.equal(ids.includes('sales'), stage === 'sales');
    assert.equal(ids.includes('users'), stage === 'trial');
    assert.equal(ids.includes('plan'), stage === 'idea');
    assert.equal(ids.includes('tested'), stage !== 'idea');
    assert.equal(ids.includes('permit'), area === 'biotech');
    assert.equal(ids.includes('build'), stage !== 'idea' && ids.includes('product'));
    assert.ok(stage !== 'idea' || !ids.includes('product'));
    const { steps } = run(answers);
    assert.deepEqual(steps.map((step) => step.id), STEPS.map((step) => step.id));
    for (const step of steps) assert.ok(step.fields.length <= 3, step.id);
    assert.ok(steps.flatMap((step) => step.fields).filter((f) => f.required).length <= 4);
  });
}

test('The announced number of steps never grows while the founder goes on', () => {
  assert.equal(run({}).total, 6);
  assert.equal(run({ sector: 'compute' }).total, 6);
  assert.equal(run({ sector: 'compute', area: 'ai' }).total, 6);
  assert.equal(run({ sector: 'compute', area: 'ai', stage: 'idea' }).total, 6);
  assert.equal(run({ sector: 'compute', area: OTHER }).total, 5);
  assert.equal(run({ sector: OTHER }).total, 5);
  assert.equal(run({ sector: OTHER, stage: 'sales' }).total, 5);
});

test('Production is asked of devices, not of software', () => {
  const base = { sector: 'industry', area: 'robotics', stage: 'prototype' };
  assert.ok(asked({ ...base, product: 'both' }).includes('build'));
  assert.ok(!asked({ ...base, product: 'software' }).includes('build'));
  assert.ok(!asked({ sector: 'digital', area: 'software', stage: 'sales' }).includes('product'));
});

test('Another field has its own path, without the questions of an area', () => {
  for (const answers of [{ sector: OTHER }, { sector: 'energy', area: OTHER }]) {
    const { steps } = run({ ...answers, stage: 'prototype' });
    assert.ok(steps[0].fields.some((field) => field.id === 'otherField' && field.required));
    assert.ok(!steps.some((step) => step.id === 'focus'));
    assert.ok(steps[1].fields.some((field) => field.id === 'product'));
  }
});

test('Every life science topic is asked about approval', () => {
  const { steps, total } = run({ sector: 'life', area: OTHER, stage: 'prototype' });
  assert.deepEqual(steps.find((step) => step.id === 'focus').fields.map((field) => field.id), ['permit']);
  assert.equal(total, 6);
});

test('Answers of a left branch are set aside and come back with the branch', () => {
  const answers = { sector: 'compute', area: 'ai', stage: 'sales', 'ai-1': 'evet', sales: '4', problem: ' sorun ' };
  assert.deepEqual(run(answers).aside, []);
  assert.equal(run(answers).answers.problem, 'sorun');
  const other = run({ ...answers, sector: 'life' });
  assert.deepEqual(other.aside, ['area', 'ai-1']);
  assert.equal(other.answers.area, undefined);
  const idea = run({ ...answers, stage: 'idea' });
  assert.deepEqual(idea.aside, ['sales']);
  assert.equal(idea.answers.sales, undefined);
  assert.equal(run(answers).answers.sales, '4');
});

test('A condition never rests on an answer that is itself set aside', () => {
  const ids = asked({ sector: 'digital', area: 'robotics', product: 'device', stage: 'prototype' });
  assert.ok(!ids.includes('build') && !ids.includes('robotics-1') && !ids.includes('product'));
});

test('Only a missing required answer or a too long one is a problem', () => {
  assert.equal(problemOf({ required: true }, ''), 'missing');
  assert.equal(problemOf({}, ''), '');
  assert.equal(problemOf({ required: true }, 'x'), '');
  assert.equal(problemOf({}, 'x'.repeat(LIMIT + 1), LIMIT), 'long');
  assert.equal(problemOf({}, 'x'.repeat(LIMIT), LIMIT), '');
});

test('Every text exists in three languages and every rule names real answers', () => {
  const ids = new Set();
  const check = (text, where) => { assert.equal(text.length, 3, where); for (const part of text) assert.ok(part.trim(), where); };
  for (const step of STEPS) { check(step.title, step.id); if (step.note) check(step.note, step.id); }
  for (const field of FIELDS) {
    check(field.label, field.id); check(field.hint, field.id);
    assert.ok(STEPS.some((step) => step.id === field.step), field.id);
    for (const rule of [field, ...(field.options ?? [])].flatMap((item) => item.when ?? [])) for (const [id, values] of Object.entries(rule)) {
      assert.ok(ids.has(id), `${field.id} rests on ${id}, which comes later`);
      const known = FIELDS.find((f) => f.id === id).options.map((o) => o.value);
      for (const value of values) assert.ok(known.includes(value), `${field.id}: ${id}=${value}`);
    }
    assert.ok(!ids.has(field.id), field.id);
    ids.add(field.id);
  }
});
