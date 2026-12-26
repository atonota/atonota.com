// Node tests for the demo report, the indexing switch and the IndexNow ping (run: npm run test:scripts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { demoItems } from '../scripts/demo-items.mjs';
import { robotsContent } from '../src/lib/seo.mjs';
import { SEARCH_INDEXING, company } from '../src/site.config.mjs';

test('demo items are found in records and sections', () => {
  const items = demoItems();
  // Invented portfolio figures, news and reports are demo records; sections can be demo on their own.
  assert.ok(items.some((i) => i.collection === 'news' && !i.section));
  assert.ok(items.some((i) => i.collection === 'pages' && i.id === 'investors' && !i.section));
  // Real records are no longer demo items.
  assert.ok(!items.some((i) => i.collection === 'portfolio'));
  assert.ok(!items.some((i) => i.collection === 'pages' && ['impressum', 'cookies'].includes(i.id)));
});

test('demo:report writes a Turkish list with file paths and the right count', () => {
  const run = spawnSync(process.execPath, ['scripts/demo-report.mjs'], { encoding: 'utf8' });
  assert.equal(run.status, 0);
  const text = readFileSync('DEMO-ICERIK-LISTESI.md', 'utf8');
  assert.match(text, /# Örnek içerik listesi/);
  assert.match(text, /src\/content\/news\/half-year-2026\.yaml/);
  assert.match(text, /src\/content\/pages\/investors\.yaml/);
  assert.match(text, /## Almanca \(de-DE\)/);
  const reported = Number(text.match(/Listede (\d+) örnek içerik var/)[1]);
  assert.equal(reported, demoItems().length);
});

test('the company settings hold the real company data, not demo values', () => {
  assert.ok(!demoItems().some((i) => i.collection === 'settings'));
  assert.equal(company.demo, undefined);
  assert.equal(company.legal_company_name, 'AtonotA Arge Teknolojileri A.Ş.');
  assert.equal(company.tax_number, '5050332467');
  // No invented address or contact: unknown channels stay empty.
  assert.doesNotMatch(JSON.stringify(company), /example\.com|Muster|\+49/);
});

// The publish lock was removed on the owner's decision (YAYIN.md, 1 December 2026).
test('there is no publish lock any more; the demo list stays as the owner\'s checklist', () => {
  const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(pkg.scripts['check:publish'], undefined);
  assert.ok(pkg.scripts['demo:report']);
  assert.throws(() => readFileSync('scripts/check-publish.mjs'));
});

// One switch decides indexing: both states are checked here, the built pages in indexing.spec.ts.
test('robots meta: the owner switched indexing on (26 December 2026); system pages stay noindex', () => {
  assert.equal(SEARCH_INDEXING, true, 'the owner switched indexing on on 26 December 2026');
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
  const result = await submitIndexNow({ ...findability, indexing: false }, { fetch: async (u) => calls.push(u), log: () => {} });
  assert.equal(result.skipped, 'indexing is off');
  assert.equal(calls.length, 0);
});

test('the deploy workflow runs IndexNow after the Pages deploy without a build folder', () => {
  const workflow = readFileSync('.github/workflows/deploy.yml', 'utf8');
  const step = workflow.match(/- name: IndexNow\n\s+run: (.+)/);
  assert.ok(step, 'the deploy job has an IndexNow step');
  assert.equal(step[1].trim(), 'npx bulunabilirlik indexnow');
  assert.ok(workflow.indexOf('actions/deploy-pages@') < workflow.indexOf('- name: IndexNow'), 'the ping runs after the deploy');
});
