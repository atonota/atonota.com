// Tells IndexNow search engines (Bing, Yandex and others) about the published addresses after a
// deploy. The deploy job has no build folder, so the script reads the live sitemap
// (https://atonota.com/sitemap.xml) once the Pages deploy has finished. It runs only while
// SEARCH_INDEXING is true in src/site.config.mjs: noindex pages are never announced.
// Usage (deploy workflow, after the Pages deploy): node scripts/indexnow.mjs
// Importing the file sends nothing; only running it as a command does.
import { fileURLToPath } from 'node:url';
import { INDEXNOW_KEY, SEARCH_INDEXING, SITE_BASE, SITE_URL } from '../src/site.config.mjs';

export const ENDPOINT = 'https://api.indexnow.org/indexnow';
export const SITEMAP_URL = `${SITE_URL}${SITE_BASE}/sitemap.xml`;

/** Addresses in a sitemap that belong to this site (IndexNow accepts one host per request). */
export function urlsFromSitemap(xml, origin = `${SITE_URL}${SITE_BASE}/`) {
  return [...String(xml).matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((m) => m[1].trim())
    .filter((url) => url.startsWith(origin))
    .slice(0, 10000);
}

/** Reads the live sitemap. GitHub Pages may need a moment after a deploy, so it tries a few times. */
export async function readLiveSitemap({ fetchImpl = fetch, url = SITEMAP_URL, tries = 5, wait = 10_000 } = {}) {
  let last = '';
  for (let i = 1; i <= tries; i++) {
    try {
      const res = await fetchImpl(url, { headers: { Accept: 'application/xml' } });
      if (res.ok) {
        const xml = await res.text();
        if (urlsFromSitemap(xml).length) return xml;
        last = 'the sitemap lists no address of this site';
      } else {
        last = `HTTP ${res.status}`;
      }
    } catch (e) {
      last = e.message;
    }
    if (i < tries) await new Promise((r) => setTimeout(r, wait));
  }
  throw new Error(`IndexNow: could not read ${url} (${last})`);
}

/** Sends the addresses to IndexNow and returns the HTTP status. */
export async function ping(urlList, { fetchImpl = fetch } = {}) {
  const body = { host: new URL(SITE_URL).host, key: INDEXNOW_KEY, keyLocation: `${SITE_URL}${SITE_BASE}/${INDEXNOW_KEY}.txt`, urlList };
  const res = await fetchImpl(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  return res.status;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!SEARCH_INDEXING) {
    console.log('IndexNow skipped: SEARCH_INDEXING is false, the pages say noindex.');
    process.exit(0);
  }
  const urlList = urlsFromSitemap(await readLiveSitemap());
  const status = await ping(urlList);
  console.log(`IndexNow: ${urlList.length} addresses from ${SITEMAP_URL}, HTTP ${status}`);
  if (status >= 400) process.exit(1);
}
