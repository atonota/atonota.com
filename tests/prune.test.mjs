// Photos that no published page uses must not ship: their files carry the names of sample
// people and stories (src/integrations/prune-images.mjs).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pruneUnusedImages } from '../src/integrations/prune-images.mjs';

test('image files in _astro that no built file names are removed; used ones stay', () => {
  const dir = mkdtempSync(join(tmpdir(), 'prune-'));
  try {
    mkdirSync(join(dir, '_astro'));
    for (const f of ['used.A1.avif', 'css-bg.B2.webp', 'og.C3.jpg', 'unused-portrait.D4.jpg', 'unused.E5.webp', 'app.F6.js', 'font.G7.woff2']) writeFileSync(join(dir, '_astro', f), 'x');
    writeFileSync(join(dir, 'de.html'), '<img src="/_astro/used.A1.avif"><meta property="og:image" content="https://atonota.com/_astro/og.C3.jpg">');
    writeFileSync(join(dir, '_astro', 'site.H8.css'), '.x{background:url(/_astro/css-bg.B2.webp)}');
    const removed = pruneUnusedImages(dir);
    assert.deepEqual(removed.sort(), ['_astro/unused-portrait.D4.jpg', '_astro/unused.E5.webp']);
    assert.deepEqual(readdirSync(join(dir, '_astro')).sort(), ['app.F6.js', 'css-bg.B2.webp', 'font.G7.woff2', 'og.C3.jpg', 'site.H8.css', 'used.A1.avif']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the built site ships no photo of a demo person or story (when a build exists)', { skip: !existsSync('dist/_astro') }, () => {
  const files = readdirSync('dist/_astro');
  // The Istanbul skyline is an editorial cityscape on About, not a purported office photo.
  const skyline = /^office-istanbul\.[a-zA-Z0-9_-]+\.(avif|webp|jpg)$/;
  assert.deepEqual(files.filter((f) => /^(portrait|news|report|office)-/.test(f) && !skyline.test(f)), []);
  assert.ok(files.some(f => skyline.test(f)));
});
