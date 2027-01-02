import { focusSources } from "../src/lib/focus-sources.mjs";
import { SOURCES } from '../src/data/open-source.mjs';
import { FONTS } from '../src/data/brand.mjs';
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
  'ico.org.uk',
  'cppa.ca.gov',
  'oag.ca.gov',
  'yandex.com',
  'policies.google.com',
  'tools.google.com',
  'www.microsoft.com',
  'learn.microsoft.com',
]);
const LEGAL_PAGES = new Set(ROUTES.filter((r) => r.record.legal).map((r) => rel(r.path)));
// The open source page cites its sources, by exact address.
const CITING_PAGES = new Set(ROUTES.filter((r) => r.kind === 'page' && r.id === 'open_source').map((r) => rel(r.path)));
// The brand page names the home of each typeface, by exact address.
const BRAND_PAGES = new Set(ROUTES.filter((r) => r.kind === 'page' && r.id === 'brand').map((r) => rel(r.path)));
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
      // The contact choices fill in a subject line. The address stays the same, and nothing else may be filled in.
      const extra = [...target.searchParams.keys()].filter((key) => key !== 'subject');
      if (`mailto:${target.pathname}` !== MAIL || extra.length) problems.push(`${label(from)} mails an unexpected address: ${href}`);
      continue;
    }
    if (target.protocol === 'tel:') {
      if (href !== PHONE) problems.push(`${label(from)} calls an unexpected number: ${href}`);
      continue;
    }
    if (target.origin !== origin) {
      if (!Object.values(focusSources).some(([, , url]) => url === href) && !(CITING_PAGES.has(from) && SOURCES.includes(href)) && !(BRAND_PAGES.has(from) && FONTS.some((font: any) => font.url === href)) && !PROFILES.has(href) && !ALLOWED_HOSTS.has(target.host) && !(LEGAL_PAGES.has(from) && LEGAL_HOSTS.has(target.host))) problems.push(`${label(from)} links to an unexpected host: ${href}`);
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

// The status directory leads to the page of each product; the platform page leads to the product site in the same language.
test('the product status directory links to its product pages, and corecore to the product site, in the same language', async ({ page }) => {
  for (const [portfolio, lang] of [['de/portfolio', 'de'], ['en-gb/portfolio', 'en-gb'], ['tr/portfoy', 'tr']]) {
    await page.goto(portfolio);
    await expect(page.locator('main')).toContainText(/Aralık 2025|December 2025|Dezember 2025/);
    for (const slug of ['corecore', 'idpass']) {
      await expect(page.locator(`main a[href="${SITE_BASE}/${portfolio}/${slug}"]`).first()).toHaveText(slug === 'corecore' ? 'corecore' : 'idpass');
    }
    await page.goto(({de:'de/produktstatus','en-gb':'en-gb/product-status',tr:'tr/urun-durumu'} as Record<string,string>)[lang]);
    const products = { de: ['produkte/personalverwaltung', 'produkte/crm', 'produkte/e-commerce'], 'en-gb': ['products/core-hr', 'products/crm', 'products/ecommerce'], tr: ['urunler/insan-kaynaklari', 'urunler/crm', 'urunler/e-ticaret'] }[lang]!;
    for (const path of [...products.map((p) => `${lang}/${p}`), `${portfolio}/corecore`]) {
      expect(await page.locator(`main a[href="${SITE_BASE}/${path}"]`).count(), `${portfolio} to ${path}`).toBeGreaterThan(0);
    }
    await page.goto(`${portfolio}/corecore`);
    await expect(page.locator(`main a[href="https://corecore.app/${lang}"]`), portfolio).toHaveCount(1);
  }
});
