// Node tests for the build-verified sitemap (src/integrations/sitemap.ts) and the crawler policy.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readPage, sitemapXml, expectedPaths, writeSitemaps } from '../src/integrations/sitemap.ts';
import { robotsTxt, SEARCH_BOTS, TRAINING_BOTS } from '../src/lib/crawlers.mjs';
import { CONTACT_CONTEXT_FIELDS } from '../src/lib/registry.mjs';
import { allRoutes, COLLECTIONS } from '../src/lib/site-data.mjs';
import { fillTokens } from '../src/loaders/yaml-records.mjs';
import { parse } from 'yaml';
import { readdirSync } from 'node:fs';

const records = Object.fromEntries(COLLECTIONS.map((c) => [c, readdirSync(join('src/content', c)).filter((f) => f.endsWith('.yaml')).map((f) => fillTokens(parse(readFileSync(join('src/content', c, f), 'utf8')), f))]));
const INDEXABLE = allRoutes(records).filter((r) => r.indexable).map((r) => r.path);

const doc = (head) => `<!doctype html><html lang="de-DE"><head>${head}</head><body><main>x</main></body></html>`;
const U = 'https://example.org/de/x';

test('only full documents with a self-referencing canonical are listed', () => {
  const ok = readPage(doc(`<link rel="canonical" href="${U}"><meta name="DCTERMS.modified" content="2026-12-01"><link rel="alternate" hreflang="en-GB" href="https://example.org/en-gb/x"><meta property="og:image" content="https://example.org/_astro/a.jpg">`), U);
  assert.deepEqual(ok, { url: U, lastmod: '2026-12-01', alternates: [{ hreflang: 'en-GB', href: 'https://example.org/en-gb/x' }], image: 'https://example.org/_astro/a.jpg' });
  assert.equal(readPage(doc('<link rel="canonical" href="https://example.org/de/other">'), U), null, 'canonical elsewhere');
  assert.equal(readPage(doc(''), U), null, 'no canonical (thank-you, 404)');
  assert.equal(readPage(doc(`<link rel="canonical" href="${U}"><meta http-equiv="refresh" content="0; url=/de">`), U), null, 'redirect');
  assert.equal(readPage('<html><body>fragment', U), null, 'not a full document');
  assert.equal(readPage(doc(`<link rel="canonical" href="${U}"><meta property="og:image" content="https://example.org/og/default.png">`), U).image, undefined, 'the branded default is not a page photo');
});

test('the XML has lastmod, alternates and images', () => {
  const xml = sitemapXml([{ url: U, lastmod: '2026-12-01', alternates: [{ hreflang: 'x-default', href: U }], image: 'https://example.org/a.jpg' }]);
  assert.match(xml, /<lastmod>2026-12-01<\/lastmod>/);
  assert.match(xml, /hreflang="x-default"/);
  assert.match(xml, /<image:image><image:loc>https:\/\/example\.org\/a\.jpg<\/image:loc><\/image:image>/);
});

test('a registry page missing from the build stops the build with a clear message', () => {
  const dist = mkdtempSync(join(tmpdir(), 'sitemap-'));
  mkdirSync(join(dist, 'de'));
  writeFileSync(join(dist, 'de.html'), doc('<link rel="canonical" href="https://atonota.com/de"><meta name="DCTERMS.modified" content="2026-12-01">'));
  // The integration expects exactly the published, indexable routes of AtonotA's own collections.
  assert.deepEqual([...expectedPaths('.')].sort(), [...INDEXABLE].sort());
  assert.ok(INDEXABLE.some((p) => p.startsWith('/de/portfolio/')) && INDEXABLE.some((p) => p.startsWith('/en-gb/investor-relations/reports/')));
  assert.throws(() => writeSitemaps(dist, '.', 'https://atonota.com', ''), /missing from the build/);
});

test('robots.txt: search bots read, training bots do not, everything parses as groups', () => {
  const txt = robotsTxt({ siteUrl: 'https://atonota.com', base: '' });
  assert.equal(SEARCH_BOTS.length, 11);
  assert.equal(TRAINING_BOTS.length, 11);
  // Yandex Clean-param names the contact page's own query parameters.
  assert.match(txt, new RegExp(`^Clean-param: ${CONTACT_CONTEXT_FIELDS.join('&')} /$`, 'm'));
  for (const line of txt.split('\n')) assert.match(line, /^(|#.*|User-agent: \S+|Allow: \/|Disallow: \/|Clean-param: \S+ \/|Sitemap: https:\/\/\S+)$/, line);
  const groups = txt.split('\n\n').map((g) => g.split('\n').filter((l) => !l.startsWith('#')));
  const groupOf = (bot) => groups.find((g) => g.includes(`User-agent: ${bot}`));
  for (const b of SEARCH_BOTS) assert.ok(groupOf(b).includes('Allow: /'), b);
  for (const b of TRAINING_BOTS) assert.ok(groupOf(b).includes('Disallow: /'), b);
  assert.ok(groupOf('*').includes('Allow: /'));
  assert.match(txt, /^Sitemap: https:\/\/atonota\.com\/sitemap\.xml$/m);
  assert.ok(!/msvalidate|google-site-verification|yandex-verification/.test(readFileSync('src/components/SeoHead.astro', 'utf8')), 'no verification tags');
});
