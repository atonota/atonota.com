import assert from 'node:assert/strict';
import { test } from 'node:test';
import { shorten, shortenPage } from '../src/integrations/minify-inline.mjs';

test('comments and spaces go, the result of the script stays', () => {
  const code = '// note\n(function () { var total = 1; total += 2; globalThis.out = total; })();';
  const short = shorten(code);
  assert.ok(short.length < code.length);
  assert.doesNotMatch(short, /note/);
  delete globalThis.out;
  (0, eval)(short);
  assert.equal(globalThis.out, 3);
  delete globalThis.out;
});

test('names on the top level stay, because other scripts may use them', () => {
  assert.match(shorten('var shared = 1; function helper() { return shared; }'), /shared[\s\S]*helper|helper[\s\S]*shared/);
});

test('data, modules and files are left alone', () => {
  const page = '<script type="application/ld+json">{ "a": 1 }</script><script type="module">let a  = 1;</script><script src="/x.js"></script>';
  assert.equal(shortenPage(page), page);
});

test('a script that cannot be read stops the build', () => {
  assert.throws(() => shorten('var = ;'), /minify-inline/);
});
