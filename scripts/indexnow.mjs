// Tells IndexNow search engines (Bing, Yandex and others) about the published addresses after a
// deploy. Runs only while SEARCH_INDEXING is true in src/site.config.mjs: noindex pages are never
// announced. Usage (deploy workflow, after the Pages deploy): node scripts/indexnow.mjs [dist]
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INDEXNOW_KEY, SEARCH_INDEXING, SITE_BASE, SITE_URL } from '../src/site.config.mjs';

const dist = process.argv[2] ?? 'dist';
if (!SEARCH_INDEXING) {
  console.log('IndexNow skipped: SEARCH_INDEXING is false, the pages say noindex.');
  process.exit(0);
}
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).slice(0, 10000);
const body = { host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}${SITE_BASE}/${INDEXNOW_KEY}.txt`, urlList };
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(body),
});
console.log(`IndexNow: ${urlList.length} addresses, HTTP ${res.status}`);
if (res.status >= 400) process.exit(1);
