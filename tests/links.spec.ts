import { expect, test } from '@playwright/test';
import { BASE_URL } from '../playwright.config';
import { company, site, SITE_BASE } from '../src/site.config.mjs';
import { PAGES, ROUTES, label, open, rel } from './helpers';

const base = new URL(BASE_URL);
const origin = base.origin;

// External hosts the site may link to. Anything else is a mistake.
// The portfolio companies' own sites and the source code host.
const ALLOWED_HOSTS = new Set(['github.com', 'docs.github.com', ...[site.corecore.devUrl, site.corecore.appUrl, site.idpass.url].map((u) => new URL(u).host)]);
// Legal pages may also cite supervisory authorities and the vendors' own privacy and opt-out pages.
const LEGAL_HOSTS = new Set([
  'datenschutz.hessen.de',
  'www.kvkk.gov.tr',
  'yandex.com',
  'policies.google.com',
  'tools.google.com',
  'www.microsoft.com',
  'learn.microsoft.com',
]);
const LEGAL_PAGES = new Set(ROUTES.filter((r) => r.record.legal).map((r) => rel(r.path)));
// The one e-mail address and the one number the site may link to (src/site.config.mjs).
const MAIL = `mailto:${company.contact_channels.email}`;
const PHONE = `tel:${company.contact_channels.phone.replace(/\s+/g, '')}`;

// The company's own profile pages, by exact address: no other page on those hosts is allowed.
const PROFILES = new Set<string>(company.social_links.map((l: any) => l.url));

test('internal links and in-page anchors resolve on every page; addresses have no trailing slash', async ({ page, request }) => {
  const status = new Map<string, number>();
  const ids = new Map<string, Set<string>>();
  const problems: string[] = [];
  const collected: { from: string; href: string }[] = [];
  test.setTimeout(90_000 + PAGES.length * 1_000); // Each route requires a browser navigation.
  for (const path of PAGES) {
    await open(page, path);
    for (const href of await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).map((a) => (a as HTMLAnchorElement).href))) collected.push({ from: path, href });
  }
  for (const { from, href } of collected) {
    const target = new URL(href);
    if (target.protocol === 'mailto:') {
      if (href !== MAIL) problems.push(`${label(from)} mails an unexpected address: ${href}`);
      continue;
    }
    if (target.protocol === 'tel:') {
      if (href !== PHONE) problems.push(`${label(from)} calls an unexpected number: ${href}`);
      continue;
    }
    if (target.origin !== origin) {
      if (!PROFILES.has(href) && !ALLOWED_HOSTS.has(target.host) && !(LEGAL_PAGES.has(from) && LEGAL_HOSTS.has(target.host))) problems.push(`${label(from)} links to an unexpected host: ${href}`);
      if (target.protocol !== 'https:') problems.push(`${label(from)} uses a non-https link: ${href}`);
      continue;
    }
    if (!target.pathname.startsWith(`${SITE_BASE}/`)) {
      problems.push(`${label(from)} links outside the base path: ${href}`);
      continue;
    }
    const key = target.pathname;
    if (key.endsWith('/') && key !== `${SITE_BASE}/`) problems.push(`${label(from)} -> ${key}: trailing slash`);
    if (!status.has(key)) status.set(key, (await request.get(`${origin}${key}`)).status());
    if (status.get(key) !== 200) problems.push(`${label(from)} -> ${key}: HTTP ${status.get(key)}`);
    if (target.hash && status.get(key) === 200) {
      if (!ids.has(key)) {
        const doc = await (await request.get(`${origin}${key}`)).text();
        ids.set(key, new Set(Array.from(doc.matchAll(/\sid="([^"]+)"/g)).map((m) => m[1])));
      }
      if (!ids.get(key)!.has(decodeURIComponent(target.hash.slice(1)))) problems.push(`${label(from)} -> ${key}${target.hash}: anchor missing`);
    }
  }
  expect([...new Set(problems)]).toEqual([]);
});

test('each page has a description and a title', async ({ page }) => {
  test.setTimeout(90_000 + PAGES.length * 1_000); // Each route requires a browser navigation.
  for (const path of PAGES) {
    await open(page, path);
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description?.length ?? 0, `description on ${label(path)}`).toBeGreaterThan(20);
    expect((await page.title()).length).toBeGreaterThan(3);
  }
});

// External links change outside this repository. Run on demand: EXTERNAL_LINKS=1.
// GitHub pages for empty repositories and sites before launch may answer 404, so the answers are
// recorded for the report and do not fail.
test('external links are recorded @external', async ({ page, request }, testInfo) => {
  test.skip(!process.env.EXTERNAL_LINKS, 'set EXTERNAL_LINKS=1 to check external links');
  const urls = new Set<string>();
  for (const path of PAGES.filter((p) => p.startsWith('de'))) {
    await open(page, path);
    for (const href of await page.evaluate(() => Array.from(document.querySelectorAll('a[href]')).map((a) => (a as HTMLAnchorElement).href))) {
      const u = new URL(href);
      if (u.protocol.startsWith('http') && u.origin !== origin) urls.add(`${u.origin}${u.pathname}`);
    }
  }
  for (const url of [...urls].sort()) {
    const res = await request.get(url, { maxRedirects: 5, failOnStatusCode: false });
    testInfo.annotations.push({ type: 'external', description: `${res.status()} ${url}` });
    console.log(`external ${res.status()} ${url}`);
  }
});

test('business applications link to the corresponding language of the product site', async ({ page }) => {
  for (const [portfolio, products] of [['de/portfolio', 'de/produkte'], ['en-gb/portfolio', 'en-gb/products'], ['tr/portfoy', 'tr/urunler']]) {
    await page.goto(portfolio);
    for (const slug of ['hrms-tr', 'crm', 'webshop']) {
      await expect(page.locator(`main a[href="https://corecore.app/${products}/${slug}"]`)).toHaveCount(1);
    }
  }
});
