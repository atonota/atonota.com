// Node tests for the publish lock and the demo report (run: npm run test:scripts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { demoItems } from '../scripts/demo-items.mjs';
import { robotsContent } from '../src/lib/seo.mjs';
import { SEARCH_INDEXING } from '../src/site.config.mjs';

test('demo items are found in records and sections', () => {
  const items = demoItems();
  // Invented portfolio figures, news and reports are demo records; sections can be demo on their own.
  assert.ok(items.some((i) => i.collection === 'portfolio' && i.id === 'corecore' && !i.section));
  assert.ok(items.some((i) => i.collection === 'news' && !i.section));
  assert.ok(items.some((i) => i.collection === 'pages' && i.id === 'cookies' && i.section === 'contact'));
  assert.ok(items.some((i) => i.collection === 'pages' && i.id === 'impressum'));
});

test('demo:report writes a Turkish list with file paths and the right count', () => {
  const run = spawnSync(process.execPath, ['scripts/demo-report.mjs'], { encoding: 'utf8' });
  assert.equal(run.status, 0);
  const text = readFileSync('DEMO-ICERIK-LISTESI.md', 'utf8');
  assert.match(text, /# Örnek içerik listesi/);
  assert.match(text, /src\/content\/portfolio\/corecore\.yaml/);
  assert.match(text, /src\/content\/pages\/cookies\.yaml/);
  assert.match(text, /## Almanca \(de-DE\)/);
  const reported = Number(text.match(/Listede (\d+) örnek içerik var/)[1]);
  assert.equal(reported, demoItems().length);
});

test('invented company settings are demo items and appear in the report', () => {
  const items = demoItems();
  assert.ok(items.some((i) => i.collection === 'settings' && i.id === 'company'));
  const text = readFileSync('DEMO-ICERIK-LISTESI.md', 'utf8');
  assert.match(text, /src\/site\.config\.mjs/);
});

// The publish lock was removed on the owner's decision (YAYIN.md, 1 December 2026).
test('there is no publish lock any more; the demo list stays as the owner\'s checklist', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(pkg.scripts['check:publish'], undefined);
  assert.ok(pkg.scripts['demo:report']);
  assert.throws(() => readFileSync('scripts/check-publish.mjs'));
});

// One switch decides indexing: both states are checked here, the built pages in indexing.spec.ts.
test('robots meta: noindex, nofollow everywhere while indexing is off; once on, system pages noindex and large image previews elsewhere', () => {
  assert.equal(SEARCH_INDEXING, false, 'the owner has not switched indexing on yet');
  assert.equal(robotsContent({ indexing: false, noindex: false }), 'noindex, nofollow');
  assert.equal(robotsContent({ indexing: false, noindex: true }), 'noindex, nofollow');
  assert.equal(robotsContent({ indexing: true, noindex: false }), 'max-image-preview:large');
  assert.equal(robotsContent({ indexing: true, noindex: true }), 'noindex');
});

test('the IndexNow key file comes from the bulunabilirlik package, and the ping does nothing while indexing is off', async () => {
  const { existsSync } = await import('node:fs');
  const { default: findability } = await import('../bulunabilirlik.config.mjs');
  const { submitIndexNow } = await import('bulunabilirlik');
  const INDEXNOW_KEY = readFileSync('src/site.config.mjs', 'utf8').match(/INDEXNOW_KEY = '([0-9a-f]{32})'/)[1];
  assert.equal(findability.indexnow.key, INDEXNOW_KEY);
  assert.ok(!existsSync(`public/${INDEXNOW_KEY}.txt`), 'the package writes dist/<key>.txt; a copy in public/ would stop the build');
  const calls = [];
  const result = await submitIndexNow(findability, { fetch: async (u) => calls.push(u), log: () => {} });
  assert.equal(result.skipped, 'indexing is off');
  assert.equal(calls.length, 0);
});
