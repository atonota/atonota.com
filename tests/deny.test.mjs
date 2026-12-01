// White label guard: the deny list holds only hashes, and neither the sources nor the build carry
// a banned stack or vendor name (the clear list is kept outside this public repository).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { AI, CORE, words } from '../src/lib/deny-list.mjs';
import { scan } from '../scripts/check-deny.mjs';

test('the deny list stores SHA-256 hashes only', () => {
  assert.ok(CORE.size >= 15 && AI.size >= 5);
  for (const h of [...CORE, ...AI]) assert.match(h, /^[0-9a-f]{64}$/);
});

test('words are compared whole, also when joined by "-" or "_"', () => {
  const w = words('Alpha-Beta_Gamma, delta’s: EPSILON');
  for (const x of ['alpha', 'beta', 'gamma', 'alpha-beta_gamma', 'delta', 's', 'epsilon']) assert.ok(w.has(x), x);
});

test('sources and public files carry no banned name', () => {
  assert.deepEqual([...scan('src', { root: '.' }), ...scan('public')], []);
});

test('the built site carries no banned name (when a build exists)', { skip: !existsSync('dist') }, () => {
  assert.deepEqual(scan('dist'), []);
});
