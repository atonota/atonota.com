// Photographs in the built site: markup rules over every built page, delivery rules over every
// built image file, and a look at how the photos sit in the layout. Network budgets: network.spec.ts.
import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { SITE_BASE } from '../src/site.config.mjs';
import { HIDDEN, ROUTES, live, open, pagesWithSection, rel } from './helpers';

const DIST = 'dist';
const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const HTML = walk(DIST).filter((f) => f.endsWith('.html'));
const attrs = (tag: string) => Object.fromEntries([...tag.matchAll(/\s([a-z-]+)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2] ?? '']));
const tags = (html: string, name: string) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'g'))].map((m) => attrs(m[0]));

test('every img has width, height and alt; pictures offer AVIF and WebP; nothing comes from another host', () => {
  const problems: string[] = [];
  let count = 0;
  for (const file of HTML) {
    const html = readFileSync(file, 'utf8');
    const where = relative(DIST, file);
    for (const img of tags(html, 'img')) {
      count += 1;
      for (const a of ['width', 'height', 'alt']) if (!(a in img)) problems.push(`${where}: img without ${a} (${img.src})`);
      if (img.width && !(Number(img.width) > 0)) problems.push(`${where}: img width ${img.width}`);
    }
    for (const picture of [...html.matchAll(/<picture\b[\s\S]*?<\/picture>/g)].map((m) => m[0])) {
      const sources = tags(picture, 'source');
      const types = sources.map((s) => s.type);
      if (!types.includes('image/avif') || !types.includes('image/webp')) problems.push(`${where}: picture without AVIF and WebP sources`);
      const img = tags(picture, 'img')[0] ?? {};
      // JPEG fallback, several widths with w descriptors, and sizes on every candidate list.
      if (!/\.jpe?g$/.test(img.src ?? '')) problems.push(`${where}: fallback is not a JPEG (${img.src})`);
      for (const t of [...sources, img]) {
        const widths = (t.srcset ?? '').split(',').filter((c) => /\s\d+w$/.test(c.trim()));
        if (widths.length < 2) problems.push(`${where}: fewer than two widths in ${t.type ?? 'img'} srcset`);
        if (!t.sizes) problems.push(`${where}: no sizes on ${t.type ?? 'img'}`);
      }
    }
    const urls = [...tags(html, 'img'), ...tags(html, 'source')].flatMap((t) => [t.src, ...(t.srcset ?? '').split(',').map((s) => s.trim().split(/\s+/)[0])]).filter(Boolean);
    for (const u of urls) if (!u.startsWith(`${SITE_BASE}/`) && !u.startsWith('data:')) problems.push(`${where}: image from elsewhere ${u}`);
  }
  expect(problems).toEqual([]);
  const expected = ROUTES.filter(route => route.record.image);
  expect(expected.length).toBeGreaterThan(0);
  expect(count, 'at least one photo per published page with a head image').toBeGreaterThanOrEqual(expected.length);
});

test('one priority hero image per page at most; every other image is lazy and decodes async', () => {
  const problems: string[] = [];
  let heroes = 0;
  for (const file of HTML) {
    const html = readFileSync(file, 'utf8');
    const where = relative(DIST, file);
    const imgs = tags(html, 'img');
    const high = imgs.filter((i) => i.fetchpriority === 'high');
    if (high.length > 1) problems.push(`${where}: ${high.length} images with fetchpriority=high`);
    for (const i of high) if (i.loading === 'lazy') problems.push(`${where}: the priority image is lazy`);
    for (const i of imgs.filter((x) => x.fetchpriority !== 'high')) {
      if (i.loading !== 'lazy' || i.decoding !== 'async') problems.push(`${where}: ${i.src} loading=${i.loading} decoding=${i.decoding}`);
    }
    // The head image (home hero or page head) is the one priority image.
    const head = html.match(/<(?:div|figure) class="(?:[^"]*\s)?(?:hero-media|page-head-media)(?:\s[^"]*)?"[\s\S]*?<img\b[^>]*>/)?.[0];
    if (head) {
      heroes += 1;
      if (!/fetchpriority="high"/.test(head)) problems.push(`${where}: head image without fetchpriority=high`);
    }
  }
  expect(problems).toEqual([]);
  // Every published page whose record has a photo shows it as the head image.
  expect(heroes, 'pages with a head photo').toBeGreaterThanOrEqual(ROUTES.filter((r) => r.record.image).length);
});

test('no built image file is larger than 250 KB', () => {
  const files = walk(join(DIST, '_astro')).filter((f) => /\.(avif|webp|jpe?g|png)$/.test(f));
  // Check every responsive asset referenced by the current pages, independent of catalogue size.
  const paths = new Set(files.map(file => relative(DIST, file)));
  const referenced = new Set<string>();
  for (const file of HTML) {
    const html = readFileSync(file, 'utf8');
    for (const tag of [...tags(html, 'img'), ...tags(html, 'source')]) {
      for (const url of [tag.src, ...(tag.srcset ?? '').split(',').map(s => s.trim().split(/\s+/)[0])]) {
        if (url?.startsWith(SITE_BASE + '/_astro/')) referenced.add(url.slice(SITE_BASE.length + 1));
      }
    }
  }
  expect(referenced.size).toBeGreaterThan(0);
  expect([...referenced].filter(path => !paths.has(path))).toEqual([]);
  const big = files.map((f) => ({ f, size: statSync(f).size })).filter((x) => x.size > 250 * 1024).map((x) => `${relative(DIST, x.f)} ${(x.size / 1024).toFixed(0)} KB`);
  expect(big).toEqual([]);
});

// People shown next to a name or a quote are photos; they are decorative (the name is the text).
test('leadership cards and quotes show portraits; the decorative ones are hidden from screen readers', async ({ page }) => {
  const withPeople = [...new Set(['people', 'quote', 'quotes'].flatMap((t) => pagesWithSection(t)))];
  test.skip(!withPeople.length, HIDDEN);
  for (const path of withPeople.slice(0, 4)) {
    await open(page, path);
    const portraits = page.locator('main :is(.person, .quote figcaption) img');
    // A person without a photo shows initials instead; the full name stands beside them.
    const initials = page.locator('main .person-monogram');
    expect((await portraits.count()) + (await initials.count()), path).toBeGreaterThan(0);
    for (const hidden of await initials.evaluateAll((els) => els.map((e) => e.getAttribute('aria-hidden')))) expect(hidden, path).toBe('true');
    for (const alt of await portraits.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, path).toBe('');
  }
});

// Every meaningful photo (not decorative) has alt text in the page language.
test('meaningful photos carry alt text that differs per language', async ({ page }) => {
  const alts: Record<string, string[]> = {};
  for (const path of ['de', 'en-gb', 'tr']) {
    await open(page, path);
    alts[path] = await page.locator('main img:not([alt=""])').evaluateAll((els) => els.map((e) => e.getAttribute('alt') ?? ''));
    expect(alts[path].length, path).toBeGreaterThan(0);
    for (const alt of alts[path]) expect(alt.trim().length, `${path}: "${alt}"`).toBeGreaterThan(10);
  }
  expect(alts['de'][0]).not.toBe(alts['en-gb'][0]);
  expect(alts['en-gb'][0]).not.toBe(alts['tr'][0]);
});

// The head photo keeps its space before it loads (no layout shift) and fits the column at 320 px.
// The home, updates and founder guide pages keep a head photo; company and portfolio pages have none in the present layout.
const SAMPLE = live(['de', 'en-gb', 'tr', 'tr/gelismeler', 'en-gb/updates', 'de/gruenderleitfaeden', 'en-gb/founder-guides/pilot-project', 'tr/kurucu-rehberleri/bilgi-dosyasi']);
for (const width of [320, 1366]) {
  test(`head photos at ${width}: sized boxes, inside the page, meaningful alt text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of SAMPLE) {
      await open(page, path);
      const head = page.locator('.hero-media img, .page-head-media img').first();
      await expect(head, path).toBeVisible();
      const box = await head.evaluate((el: HTMLImageElement) => {
        // The photo is scaled a little inside its mask for the scroll parallax: the mask is the box.
        const r = (el.closest('.page-head-media, .hero') ?? el).getBoundingClientRect();
        return { left: r.left, right: r.right, w: r.width, h: r.height, alt: el.alt, complete: el.complete && el.naturalWidth > 0, vw: document.documentElement.clientWidth };
      });
      expect(box.complete, `${path}: head photo loaded`).toBe(true);
      expect(box.left, path).toBeGreaterThanOrEqual(0);
      expect(box.right, path).toBeLessThanOrEqual(box.vw + 0.5);
      expect(box.h, path).toBeGreaterThan(box.w * 0.4);
      expect(box.alt.length, `${path}: alt text`).toBeGreaterThan(10);
    }
  });
}

test('photo pages exist in every language', () => {
  const withPhoto = ROUTES.filter((r) => r.record.image).map((r) => rel(r.path));
  // Demo pages never ship, so fewer pages carry a photo; every language still has the same set.
  const count = (prefix: string) => withPhoto.filter((p) => p === prefix || p.startsWith(`${prefix}/`)).length;
  for (const prefix of ['de', 'en-gb', 'en-us', 'tr']) expect(count(prefix), prefix).toBeGreaterThanOrEqual(5);
  expect(new Set(['de', 'en-gb', 'en-us', 'tr'].map(count)).size).toBe(1);
});
