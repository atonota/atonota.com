// The rules of the accessibility settings (src/scripts/access.js): who decides, and in which order.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LEVELS, SETTINGS, SITE, clean, fromDevice, record, resolve, tokens } from '../src/scripts/access.js';

const quiet = { moreContrast: false, forcedColors: false, lessMotion: false, lessTransparency: false, coarse: false, noHover: false };
const device = (over = {}) => fromDevice({ ...quiet, ...over });
const values = (result) => Object.fromEntries(Object.entries(result).map(([k, r]) => [k, r.value]));
const ALL_SIGNALS = Object.fromEntries(Object.keys(quiet).map((k) => [k, true]));

test('without a choice and without a device wish the site default holds', () => {
  const r = resolve({}, device());
  assert.deepEqual(values(r), SITE);
  assert.ok(Object.values(r).every((x) => x.from === 'site'));
});

test('each device wish changes its own setting only', () => {
  const cases = [
    ['moreContrast', { contrast: 'high' }],
    ['lessMotion', { motion: 'still' }],
    ['lessTransparency', { surfaces: 'solid' }],
    ['coarse', { targets: 'large' }],
    ['noHover', { links: 'underlined' }],
  ];
  for (const [signal, changed] of cases) {
    const r = resolve({}, device({ [signal]: true }));
    assert.deepEqual(values(r), { ...SITE, ...changed }, signal);
    for (const key of Object.keys(changed)) assert.equal(r[key].from, 'device');
  }
});

test('own choice, then level, then device, then site', () => {
  const d = device({ moreContrast: true });
  assert.deepEqual(resolve({ level: 'aaa', own: { contrast: 'normal' } }, d).contrast, { value: 'normal', from: 'own' });
  assert.deepEqual(resolve({ level: 'aaa' }, d).contrast, { value: 'high', from: 'level' });
  assert.deepEqual(resolve({ level: 'aa' }, d).contrast, { value: 'high', from: 'device' });
  assert.deepEqual(resolve({ level: 'aa' }, device()).contrast, { value: 'normal', from: 'site' });
});

test('no ready-made level switches a device wish off', () => {
  const wanted = device(ALL_SIGNALS);
  for (const level of Object.keys(LEVELS)) {
    const r = resolve({ level }, wanted);
    for (const [key, value] of Object.entries(wanted)) assert.equal(r[key].value, value, `${level} ${key}`);
    // A level only adds: it never holds a value that is the site default.
    for (const [key, value] of Object.entries(LEVELS[level])) assert.notEqual(value, SITE[key], `${level} ${key}`);
  }
});

test('less motion and forced colours on the device hold even against an own choice', () => {
  const r = resolve({ own: { motion: 'normal', contrast: 'high' } }, device({ lessMotion: true, forcedColors: true }));
  assert.deepEqual(r.motion, { value: 'still', from: 'device', locked: true });
  assert.deepEqual(r.contrast, { value: 'forced', from: 'device', locked: true });
  // The system draws the keyboard mark as well, so that setting would change nothing.
  assert.deepEqual(r.focus, { value: 'forced', from: 'device', locked: true });
});

test('AAA holds everything AA holds', () => {
  for (const [key, value] of Object.entries(LEVELS.aa)) assert.equal(LEVELS.aaa[key], value);
});

test('the page carries own choices and the level, never what the device says', () => {
  assert.equal(tokens({}), '');
  assert.equal(tokens({ level: 'aa' }), 'links-underlined');
  assert.equal(tokens({ level: 'aa', own: { contrast: 'normal', text: '150' } }), 'text-150 contrast-normal links-underlined');
  assert.ok(tokens({ level: 'aaa' }).split(' ').includes('motion-still'));
});

test('unknown stored values are dropped', () => {
  for (const bad of [null, 3, 'x', [], { level: 'A++' }, { own: 'x' }, { own: { text: '900', nope: '1', constructor: 'x' } }, { level: 'constructor' }]) {
    assert.deepEqual(clean(bad), { level: 'auto', own: {} });
  }
  assert.deepEqual(clean({ level: 'aaa', own: { text: '150', width: 7 } }), { level: 'aaa', own: { text: '150' } });
});

test('nothing is stored when nothing is chosen; a stored record reads back', () => {
  assert.equal(record({ level: 'auto', own: {} }), null);
  const choice = { level: 'aaa', own: { text: '125' } };
  const stored = JSON.parse(record(choice));
  assert.equal(stored.on, tokens(choice));
  assert.deepEqual(clean(stored), choice);
});

test('every setting has at least two values and a default among them', () => {
  for (const [key, list] of Object.entries(SETTINGS)) {
    assert.ok(list.length >= 2, key);
    assert.ok(list.includes(SITE[key]), key);
  }
});
