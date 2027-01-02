// Every page loads only the component styles it can use (src/integrations/page-styles.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { rulesOf, stylesFor } from '../src/integrations/page-styles.mjs';

const css = '@charset "utf-8";.a{color:red}.b[data-astro-cid-one]{content:"}"}@media (width>1px){.c[data-astro-cid-two]{x:y}.d[data-astro-cid-one]{x:y}}.e[data-astro-cid-two]{x:y}@keyframes f{to{x:y}}';

test('the rules of a stylesheet are split without losing a character', () => {
  assert.equal(rulesOf(css).map(({ text }) => text).join(''), css);
  assert.equal(rulesOf(css).length, 6);
});

test('a page keeps shared rules and the rules of its own components, in the same order', () => {
  assert.equal(stylesFor(rulesOf(css), '<p data-astro-cid-one>'), css.replace('.e[data-astro-cid-two]{x:y}', ''));
  assert.equal(stylesFor(rulesOf(css), '<p>'), '@charset "utf-8";.a{color:red}@keyframes f{to{x:y}}');
});

test('a longer mark does not count as a shorter one', () => {
  assert.equal(stylesFor(rulesOf('.a[data-astro-cid-on]{x:y}'), '<p data-astro-cid-one>'), '');
});
