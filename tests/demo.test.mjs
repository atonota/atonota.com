// Demo content never ships (owner's decision, 26 December 2026): a record marked `demo: true` is not
// published in any language, and a section marked `demo: true` is left out. The built site is
// searched for the address of every demo record; the addresses come from the records themselves.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { demoAddresses, leaksIn, withoutDemo } from '../src/lib/demo.mjs';
import { scanDemo } from '../scripts/check-demo.mjs';

const RAW = readRawRecords();

test('a demo record is published in no language, and demo sections are left out', () => {
  const record = {
    id: 'x',
    demo: true,
    sections: [{ id: 'a' }, { id: 'b', demo: true }],
    translations: { 'de-DE': { status: 'published' }, 'en-GB': { status: 'published' }, 'tr-TR': { status: 'draft' } },
  };
  const out = withoutDemo(record);
  assert.deepEqual(Object.values(out.translations).map((t) => t.status), ['draft', 'draft', 'draft']);
  assert.deepEqual(out.sections.map((s) => s.id), ['a']);
  // A real record keeps its state; only its demo sections go.
  const real = withoutDemo({ ...record, demo: undefined });
  assert.deepEqual(Object.values(real.translations).map((t) => t.status), ['published', 'published', 'draft']);
  assert.deepEqual(real.sections.map((s) => s.id), ['a']);
});

test('the addresses of demo records come from their slugs and from the page registry', () => {
  const addresses = demoAddresses(RAW);
  const demoSlugs = Object.values(RAW)
    .flat()
    .filter((r) => r.demo)
    .flatMap((r) => Object.values(r.translations).map((t) => t.slug).filter(Boolean));
  assert.ok(demoSlugs.length > 0, 'there are demo records with slugs');
  for (const slug of demoSlugs) assert.ok(addresses.some((a) => a.path.endsWith(`/${slug}`)), `${slug} has an address`);
  // A demo listing page is covered in every language.
  assert.ok(addresses.some((a) => a.where === 'pages/investors' && a.path === '/en-gb/investor-relations'));
  assert.ok(addresses.some((a) => a.where === 'pages/investors' && a.path === '/de/investor-relations'));
});

test('an address matches only as a whole path, also as the start of a longer path', () => {
  const addresses = [{ where: 'news/x', path: '/en-gb/news' }];
  assert.equal(leaksIn('<a href="/en-gb/news">', addresses).length, 1);
  assert.equal(leaksIn('<loc>https://atonota.com/en-gb/news/item</loc>', addresses).length, 1);
  assert.equal(leaksIn('- [News](https://atonota.com/en-gb/news): text', addresses).length, 1);
  assert.equal(leaksIn('<a href="/en-gb/newsletter">', addresses).length, 0);
  assert.equal(leaksIn('see /en-gb/news-and-press', addresses).length, 0);
});

test('the scan reads HTML, XML and text files and names the demo record', () => {
  const dir = mkdtempSync(join(tmpdir(), 'demo-scan-'));
  try {
    mkdirSync(join(dir, 'de'));
    writeFileSync(join(dir, 'de', 'index.html'), '<a href="/de/presse">Presse</a>');
    writeFileSync(join(dir, 'sitemap.xml'), '<loc>https://atonota.com/de/kontakt</loc>');
    writeFileSync(join(dir, 'llms.txt'), '- [Presse](https://atonota.com/de/presse)');
    writeFileSync(join(dir, 'app.js'), '"/de/presse"');
    const problems = scanDemo(dir, [{ where: 'pages/news', path: '/de/presse' }]);
    assert.deepEqual(problems, ['de/index.html: pages/news (/de/presse)', 'llms.txt: pages/news (/de/presse)']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('the built site carries no address of a demo record (when a build exists)', { skip: !existsSync('dist') }, () => {
  assert.deepEqual(scanDemo('dist', demoAddresses(RAW)), []);
});
