// Languages, GILT and information architecture checks against the built site (DIL-VE-GILT.md).
import { expect, test, type APIRequestContext } from '@playwright/test';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { BASE_URL } from '../playwright.config';
import { SITE_URL, SITE_BASE, SEARCH_INDEXING, company } from '../src/site.config.mjs';
import { robotsContent } from '../src/lib/seo.mjs';
import { MESSAGES } from '../src/i18n/index.mjs';
import { DEFAULT_LOCALE, LOCALES, LOCALE_CODES, localPath, registryPath, DETAIL_TEMPLATES } from '../src/lib/registry.mjs';
import { DATE_OPTIONS } from '../src/i18n/format.mjs';
import { RECORDS, ROUTES, open, rel, published, HIDDEN } from './helpers';

const origin = new URL(BASE_URL).origin;
const abs = (sitePath: string) => `${SITE_URL}${sitePath}`;
const INDEXABLE = ROUTES.filter((r) => r.indexable);
const html = new Map<string, string>();

async function get(request: APIRequestContext, path: string) {
  if (!html.has(path)) {
    const res = await request.get(`${origin}${path}`);
    expect(res.status(), `HTTP status of ${path}`).toBe(200);
    html.set(path, await res.text());
  }
  return html.get(path)!;
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1] ?? null;
const alternateTags = (doc: string) => Array.from(doc.matchAll(/<link[^>]*rel="alternate"[^>]*>/g)).map((m) => m[0]);
// The Markdown twin of the page is an alternate format, not a language version: it carries no hreflang
// and has its own test below. Any other alternate stays in the language checks.
const isMarkdownTwin = (tag: string) => attr(tag, 'type') === 'text/markdown' && attr(tag, 'hreflang') === null;
const alternates = (doc: string) =>
  alternateTags(doc)
    .filter((tag) => !isMarkdownTwin(tag))
    .map((tag) => ({ hreflang: attr(tag, 'hreflang')!, href: attr(tag, 'href')! }));
const hrefsIn = (doc: string, from: string, to: string) => {
  const start = doc.indexOf(from);
  const end = doc.indexOf(to, start);
  return Array.from(doc.slice(start, end).matchAll(/href="([^"]+)"/g)).map((m) => m[1].replace(/&amp;/g, '&'));
};

test('message files have the same keys and no empty value', () => {
  const keys = (node: any, prefix = ''): string[] =>
    Object.entries(node).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));
  const files = Object.fromEntries(LOCALE_CODES.map((l) => [l, MESSAGES[l]]));
  const reference = keys(files['de-DE']).sort();
  for (const locale of LOCALE_CODES) {
    expect(keys(files[locale]).sort(), `keys of ${locale}`).toEqual(reference);
    const empty = keys(files[locale]).filter((k) => !String(k.split('.').reduce((n: any, p) => n[p], files[locale])).trim());
    expect(empty, `empty messages in ${locale}`).toEqual([]);
  }
  const glossary = JSON.parse(readFileSync('src/i18n/glossary.json', 'utf8'));
  // American English is derived from the British text and has no glossary column of its own.
  for (const term of glossary.terms) for (const l of LOCALE_CODES.filter((c) => c !== 'en-US')) expect(term[l], `glossary ${term.id} ${l}`).toBeTruthy();
});

test('canonical is self-referencing and hreflang is absolute, reciprocal, with x-default to en-GB', async ({ request }) => {
  const problems: string[] = [];
  for (const r of INDEXABLE) {
    const doc = await get(request, r.path);
    const canonical = doc.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical !== abs(r.path)) problems.push(`${r.path}: canonical ${canonical}`);
    if (!doc.includes(`<html lang="${r.locale}"`)) problems.push(`${r.path}: html lang`);
    const alts = alternates(doc);
    const expected = ROUTES.filter((x) => x.collection === r.collection && x.id === r.id && x.indexable).map((x) => ({ hreflang: x.locale, href: abs(x.path) }));
    const own = alts.filter((a) => a.hreflang !== 'x-default');
    if (JSON.stringify(own) !== JSON.stringify(expected)) problems.push(`${r.path}: hreflang ${JSON.stringify(own)}`);
    if (!own.some((a) => a.hreflang === r.locale && a.href === abs(r.path))) problems.push(`${r.path}: no self alternate`);
    const de = expected.find((a) => a.hreflang === DEFAULT_LOCALE);
    const xd = alts.find((a) => a.hreflang === 'x-default');
    if (de ? xd?.href !== de.href : xd) problems.push(`${r.path}: x-default ${xd?.href}`);
    for (const a of alts) if (!a.href.startsWith('https://')) problems.push(`${r.path}: relative alternate ${a.href}`);
  }
  // Reciprocity: every alternate page lists this page back.
  for (const r of INDEXABLE) {
    const doc = await get(request, r.path);
    for (const a of alternates(doc).filter((x) => x.hreflang !== 'x-default')) {
      const other = await get(request, a.href.slice(SITE_URL.length));
      if (!alternates(other).some((b) => b.href === abs(r.path))) problems.push(`${a.href} does not link back to ${r.path}`);
    }
  }
  expect(problems).toEqual([]);
});

test('every indexable page links its own Markdown twin, and the twin names the page', async ({ request }) => {
  const problems: string[] = [];
  for (const r of INDEXABLE) {
    const twins = alternateTags(await get(request, r.path)).filter(isMarkdownTwin).map((tag) => attr(tag, 'href'));
    if (JSON.stringify(twins) !== JSON.stringify([`${abs(r.path)}.md`])) {
      problems.push(`${r.path}: Markdown twins ${JSON.stringify(twins)}`);
      continue;
    }
    const twin = await get(request, `${r.path}.md`);
    if (!twin.includes(abs(r.path))) problems.push(`${r.path}.md does not name its page`);
  }
  expect(problems).toEqual([]);
});

test('every sitemap URL answers 200 on the preview server', async ({ request }) => {
  const xml = await (await request.get(`${origin}${SITE_BASE}/sitemap.xml`)).text();
  const locs = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  expect(locs.sort()).toEqual(INDEXABLE.map((r) => abs(r.path)).sort());
  for (const loc of locs) expect((await request.get(`${origin}${loc.slice(SITE_URL.length)}`)).status(), loc).toBe(200);
  expect(xml).not.toContain(localPath('de-DE', registryPath('thank_you', 'de-DE')));
});

test('every header and footer link resolves to a published page', async ({ request }) => {
  const published = new Set(ROUTES.map((r) => r.path));
  const problems: string[] = [];
  for (const r of ROUTES) {
    const doc = await get(request, r.path);
    const links = [...hrefsIn(doc, '<header', '</header>'), ...hrefsIn(doc, '<footer', '</footer>')];
    for (const href of links) {
      if (/^(https?|mailto|tel):/.test(href)) continue;
      const path = href.split('?')[0];
      if (!published.has(path)) problems.push(`${r.path} -> ${href}`);
    }
  }
  expect([...new Set(problems)]).toEqual([]);
});

test('the language selector lists Deutsch, English (UK), English (US), Türkçe and goes to the same record', async ({ page }) => {
  const names = LOCALES.map((l) => l.name);
  expect(names).toEqual(['Deutsch', 'English (UK)', 'English (US)', 'Türkçe']);
  test.setTimeout(90_000 + ROUTES.length * 1_000); // Each route requires a browser navigation.
  for (const r of ROUTES.filter((x) => x.kind === 'detail' || ['home', 'portfolio', 'contact', 'impressum', 'thank_you'].includes(x.id))) {
    await open(page, rel(r.path));
    const options = await page.locator('#dd-language > li').evaluateAll((lis) =>
      lis.map((li) => {
        const a = li.querySelector('a');
        const name = li.querySelector('[lang]')?.textContent?.trim() ?? a?.textContent?.trim();
        return { name, href: a?.getAttribute('href') ?? null, current: !!li.querySelector('[aria-current="true"]'), off: !!li.querySelector('[aria-disabled="true"]') };
      }),
    );
    expect(options.map((o) => o.name), r.path).toEqual(names);
    for (const [i, l] of LOCALES.entries()) {
      const target = ROUTES.find((x) => x.collection === r.collection && x.id === r.id && x.locale === l.code);
      if (l.code === r.locale) expect(options[i].current, `${r.path} current ${l.code}`).toBe(true);
      else if (target) expect(options[i].href, `${r.path} -> ${l.code}`).toBe(target.path);
      else expect(options[i].off, `${r.path} disabled ${l.code}`).toBe(true);
    }
  }
});

test('every detail page links back to its listing page', async ({ request }) => {
  for (const r of ROUTES.filter((x) => x.kind === 'detail')) {
    const doc = await get(request, r.path);
    const parent = DETAIL_TEMPLATES[r.template as keyof typeof DETAIL_TEMPLATES].parent;
    const listing = localPath(r.locale, registryPath(parent, r.locale));
    const main = doc.slice(doc.indexOf('<main'), doc.indexOf('</main>'));
    expect(main.includes(`href="${listing}"`), `${r.path} links to ${listing}`).toBe(true);
  }
});

test('news and portfolio companies link each other in every language', async ({ request }) => {
  test.skip(!published('pages', 'news'), HIDDEN);
  const problems: string[] = [];
  const route = (collection: string, id: string, locale: string) => ROUTES.find((x) => x.collection === collection && x.id === id && x.locale === locale);
  const mainOf = async (path: string) => {
    const doc = await get(request, path);
    return doc.slice(doc.indexOf('<main'), doc.indexOf('</main>'));
  };
  let count = 0;
  for (const news of RECORDS.news) {
    for (const id of news.company_ids ?? []) {
      for (const locale of LOCALE_CODES) {
        const a = route('news', news.id, locale);
        const b = route('portfolio', id, locale);
        if (!a || !b) continue;
        count += 1;
        if (!(await mainOf(a.path)).includes(`href="${b.path}"`)) problems.push(`${a.path} does not link to ${b.path}`);
        if (!(await mainOf(b.path)).includes(`href="${a.path}"`)) problems.push(`${b.path} does not link back to ${a.path}`);
      }
    }
  }
  expect(count, 'news items name portfolio companies').toBeGreaterThan(5);
  expect(problems).toEqual([]);
});

test('main content stays in the page language', async ({ page }) => {
  // Function words that only one of the three languages uses. Names and product terms are not counted.
  const WORDS: Record<string, string[]> = {
    'de-DE': ['und', 'der', 'die', 'das', 'ist', 'nicht', 'für', 'auf', 'wir', 'sie', 'eine', 'werden', 'oder'],
    'en-GB': ['the', 'and', 'is', 'with', 'for', 'your', 'not', 'this', 'that', 'you', 'are', 'our', 'we'],
    'tr-TR': ['ve', 'bir', 'bu', 'için', 'ile', 'değil', 'olarak', 'gibi', 'daha', 'çok', 'olan', 'veya'],
  };
  const problems: string[] = [];
  test.setTimeout(90_000 + ROUTES.length * 1_000); // Each route requires a browser navigation.
  for (const r of ROUTES) {
    await open(page, rel(r.path));
    const words = await page.evaluate((locale) => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      // Text in another language is marked with its own lang attribute and is left out.
      main.querySelectorAll('[lang], script, style, svg, pre, code, .logos, address, .table-wrap').forEach((n) => {
        if (n.getAttribute('lang') !== locale) n.remove();
      });
      return (main.textContent || '').toLowerCase().match(/[\p{L}]+/gu) ?? [];
    }, r.locale);
    for (const [other, list] of Object.entries(WORDS)) {
      if (other.slice(0, 2) === r.locale.slice(0, 2)) continue;
      const hits = words.filter((w) => list.includes(w));
      if (hits.length / Math.max(words.length, 1) > 0.02) problems.push(`${r.path}: ${other} words ${hits.slice(0, 8).join(' ')}`);
    }
  }
  expect(problems).toEqual([]);
});

test('dates and numbers use the page locale', async ({ page }) => {
  const problems: string[] = [];
  let checked = 0;
  // Dated items (news, reports, jobs, calendar) are demo content today.
  test.skip(!['news', 'reports', 'careers', 'calendar'].some((id) => published('pages', id)), HIDDEN);
  for (const r of ROUTES.filter((x) => ['home', 'about', 'investors', 'news', 'reports', 'careers'].includes(x.id) || x.kind === 'detail')) {
    await open(page, rel(r.path));
    const items = await page.evaluate(() => ({
      // Event dates and timeline months have their own short formats and are left out here.
      times: Array.from(document.querySelectorAll('main time[datetime]'))
        .filter((t) => /^\d{4}-\d{2}-\d{2}$/.test(t.getAttribute('datetime')!) && !t.closest('.event-date, .timeline-date'))
        .map((t) => ({ iso: t.getAttribute('datetime')!, text: t.textContent!.trim(), lang: (t.closest('[lang]') as HTMLElement).lang })),
      data: Array.from(document.querySelectorAll('main data[value]')).map((d) => ({ value: Number(d.getAttribute('value')), text: d.textContent!.trim(), lang: (d.closest('[lang]') as HTMLElement).lang })),
    }));
    for (const t of items.times) {
      checked += 1;
      const expected = new Intl.DateTimeFormat(t.lang, DATE_OPTIONS as Intl.DateTimeFormatOptions).format(new Date(`${t.iso}T00:00:00Z`));
      if (!t.text.includes(expected)) problems.push(`${r.path}: date "${t.text}" should contain "${expected}"`);
    }
    for (const d of items.data) {
      const expected = new Intl.NumberFormat(d.lang, { maximumFractionDigits: 2 }).format(d.value);
      if (!d.text.includes(expected)) problems.push(`${r.path}: number "${d.text}" should contain "${expected}"`);
    }
  }
  expect(checked, 'dated items were checked').toBeGreaterThan(30);
  expect(problems).toEqual([]);
});

test('the root address sends visitors to the British English home page without guessing', async ({ request }) => {
  const res = await request.get(`${origin}${SITE_BASE}/`);
  expect(res.status()).toBe(200);
  const doc = await res.text();
  const home = localPath(DEFAULT_LOCALE, '');
  expect(doc).toContain(`<meta http-equiv="refresh" content="0; url=${home}">`);
  expect(doc).toContain(`<link rel="canonical" href="${abs(home)}">`);
  expect(doc).toContain(`<meta name="robots" content="${robotsContent({ indexing: SEARCH_INDEXING, noindex: false })}">`);
  expect(doc).toContain(`href="${home}"`);
  expect(doc).not.toMatch(/navigator\.language|accept-language/i);
});

for (const [path, lang, title, homeText] of [
  ['de/gibt-es-nicht', 'de-DE', 'Diese Seite gibt es nicht', 'Zur Startseite'],
  ['en-gb/does-not-exist', 'en-GB', 'This page does not exist', 'Go to the home page'],
  ['en-us/does-not-exist', 'en-US', 'This page does not exist', 'Go to the home page'],
  ['tr/yok-boyle-bir-sayfa', 'tr-TR', 'Bu sayfa yok', 'Ana sayfaya gidin'],
] as const) {
  test(`an unknown address under /${path.split('/')[0]} shows the 404 page in its language first`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
    expect(await page.title()).toContain(title);
    await expect(page.locator('.nf-block').first()).toHaveAttribute('lang', lang);
    await expect(page.locator('.nf-block').first().getByRole('link', { name: homeText })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', robotsContent({ indexing: SEARCH_INDEXING, noindex: true })!);
    // A minimal header: the logo and the three locale homes, no German-only navigation.
    await expect(page.locator('.nav-main')).toHaveCount(0);
    for (const l of LOCALES) await expect(page.locator(`header .min-langs a[href="${localPath(l.code, '')}"]`)).toHaveCount(1);
  });
}

test('without JavaScript the 404 page lists Deutsch, English (UK), English (US), Türkçe in this order', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  const response = await page.goto('tr/yok-boyle-bir-sayfa');
  expect(response?.status()).toBe(404);
  expect(await page.locator('.nf-block').evaluateAll((els) => els.map((e) => e.getAttribute('lang')))).toEqual(['de-DE', 'en-GB', 'en-US', 'tr-TR']);
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('html')).toHaveAttribute('lang', 'de-DE');
  await context.close();
});

test('every page whose path is also a folder has an identical folder index copy', () => {
  const dist = join(process.cwd(), 'dist');
  const files: string[] = [];
  const walk = (dir: string) => readdirSync(dir).forEach((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : files.push(join(dir, n))));
  walk(dist);
  let copies = 0;
  for (const file of files.filter((f) => f.endsWith('.html') && !f.endsWith('/index.html'))) {
    const folder = file.slice(0, -'.html'.length);
    if (!existsSync(folder) || !statSync(folder).isDirectory()) continue;
    const copy = join(folder, 'index.html');
    expect(existsSync(copy), `${relative(dist, copy)} exists`).toBe(true);
    expect(readFileSync(copy).equals(readFileSync(file)), `${relative(dist, copy)} equals ${relative(dist, file)}`).toBe(true);
    copies += 1;
  }
  // Every locale home and the portfolio listing in every language (demo listings never ship).
  expect(copies, 'locale homes and listing pages have copies').toBeGreaterThanOrEqual(LOCALES.length * 2);
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  expect(sitemap).not.toContain('index.html');
  expect(sitemap).not.toMatch(/<loc>[^<]+\/<\/loc>/);
});

test('the footer shows company information, the copyright line and the cookie settings button', async ({ request }) => {
  const year = new Date().getUTCFullYear();
  const cookie: Record<string, string> = { 'de-DE': 'Cookie-Einstellungen', 'en-GB': 'Cookie settings', 'en-US': 'Cookie settings', 'tr-TR': 'Çerez ayarları' };
  for (const locale of LOCALE_CODES) {
    const doc = await get(request, localPath(locale, ''));
    const footer = doc.slice(doc.indexOf('<footer'), doc.indexOf('</footer>'));
    expect(footer).toContain(`© ${year} ${company.legal_company_name}`);
    expect(footer).toContain('<address');
    expect(footer).toContain(company.registered_address);
    // The button only works with JavaScript, so it is hidden in the HTML and shown by the script.
    expect(footer).toMatch(new RegExp(`<button[^>]*data-consent-open[^>]*hidden[^>]*>${cookie[locale]}</button>`));
  }
});
