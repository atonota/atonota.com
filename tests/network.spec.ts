import { expect, test } from '@playwright/test';
import { gzipSync } from 'node:zlib';
import { BASE_URL } from '../playwright.config';
import { live } from './helpers';

// First-view budget, gzip at the zlib default level. Fonts are already compressed and count as sent.
// A cold visit is a first visit, so the consent banner and its script are part of the first view.
const BUDGET = { js: 10 * 1024, css: 30 * 1024, font: 90 * 1024, html: 40 * 1024 };
const origin = new URL(BASE_URL).origin;

for (const width of [320, 1366]) {
  for (const path of live(['de', 'de/portfolio/corecore', 'en-gb/contact', 'tr/haberler', 'de/investor-relations/berichte', 'tr/hakkimizda', 'tr/ekosistem', 'tr/kullanim-ornekleri', 'de/branchen', 'de/portfolio/crm', 'tr/portfoy/idpass', 'tr/guven-merkezi', 'tr/acik-kaynak', 'tr/marka', 'de/presseraum', 'tr/girisim-basvurusu'])) {
    test(`network /${path} at ${width}: local only, no failures, within budget`, async ({ browser }, testInfo) => {
      // A cold, isolated context: no cache and no service worker.
      const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' });
      const page = await context.newPage();
      const requested: string[] = [];
      const failed: string[] = [];
      const bodies: Promise<{ type: string; url: string; size: number }>[] = [];
      page.on('request', (r) => requested.push(r.url()));
      page.on('requestfailed', (r) => failed.push(`${r.url()} ${r.failure()?.errorText}`));
      page.on('response', (res) => {
        if (res.status() >= 400) failed.push(`${res.url()} HTTP ${res.status()}`);
        const type = res.request().resourceType();
        bodies.push(
          res
            .body()
            .then((b) => ({ type, url: res.url(), size: type === 'font' ? b.length : gzipSync(b).length }))
            .catch(() => ({ type, url: res.url(), size: 0 })),
        );
      });
      await page.goto(path);
      await page.waitForLoadState('load');
      await page.evaluate(() => document.fonts.ready.then(() => undefined));

      const rows = await Promise.all(bodies);
      const sum = (type: string) => rows.filter((r) => r.type === type).reduce((s, r) => s + r.size, 0);
      // Inline scripts and styles travel inside the HTML; count them toward JS and CSS as well.
      // Structured data (application/ld+json) is data, not code: it counts toward the HTML only.
      const inline = await page.evaluate(() => ({
        js: Array.from(document.querySelectorAll('script:not([src]):not([type="application/ld+json"])')).map((s) => s.textContent || '').join('\n'),
        css: Array.from(document.querySelectorAll('style')).map((s) => s.textContent || '').join('\n'),
      }));
      const used = {
        html: sum('document'),
        js: sum('script') + (inline.js ? gzipSync(Buffer.from(inline.js)).length : 0),
        css: sum('stylesheet') + (inline.css ? gzipSync(Buffer.from(inline.css)).length : 0),
        // WebKit reports a preloaded font twice: each file counts once.
        font: [...new Map(rows.filter((r) => r.type === 'font').map((r) => [r.url, r.size])).values()].reduce((s, size) => s + size, 0),
      };
      const note = `html ${(used.html / 1024).toFixed(1)} KB, js ${(used.js / 1024).toFixed(1)} KB, css ${(used.css / 1024).toFixed(1)} KB, fonts ${(used.font / 1024).toFixed(1)} KB, requests ${requested.length}`;
      testInfo.annotations.push({ type: 'budget', description: note });
      console.log(`[${testInfo.project.name}] /${path} @${width}: ${note}`);

      expect(failed).toEqual([]);
      expect(requested.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'))).toEqual([]);
      expect(rows.filter((r) => r.type === 'script').map((r) => r.url), 'no external script files').toEqual([]);
      expect(used.js).toBeLessThanOrEqual(BUDGET.js);
      expect(used.css).toBeLessThanOrEqual(BUDGET.css);
      expect(used.font).toBeLessThanOrEqual(BUDGET.font);
      expect(used.html).toBeLessThanOrEqual(BUDGET.html);
      await context.close();
    });
  }
}

// Photographs (owner's rule, DEMO-ICERIK.md section 6): transferred image bytes in the first view.
// "First view" means everything the browser fetched by the time the network is idle after load,
// which includes lazy images inside the browser's look-ahead margin. Device pixel ratio 1.
// The same budget also holds on high-density screens: a phone at 3x and a laptop at 2x.
const IMAGE_BUDGET: Record<number, number> = { 390: 200 * 1024, 1366: 400 * 1024 };
const IMAGE_FILE_MAX = 250 * 1024;
// The pages that show a photo at the top; company and portfolio pages have none in the present layout.
for (const [width, dpr] of [[390, 1], [1366, 1], [390, 3], [1366, 2]] as const) {
  for (const path of live(['de', 'tr/gelismeler', 'en-gb/updates', 'de/gruenderleitfaeden', 'en-gb/founder-guides/pilot-project', 'tr/kurucu-rehberleri/bilgi-dosyasi'])) {
    test(`images /${path} at ${width} (${dpr}x): first view within the image budget`, async ({ browser }, testInfo) => {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 900 }, deviceScaleFactor: dpr, serviceWorkers: 'block' });
      const page = await context.newPage();
      const images: Promise<{ url: string; size: number; host: string }>[] = [];
      page.on('response', (res) => {
        if (res.request().resourceType() !== 'image') return;
        images.push(res.body().then((b) => ({ url: res.url(), size: b.length, host: new URL(res.url()).origin })).catch(() => ({ url: res.url(), size: 0, host: '' })));
      });
      await page.goto(path);
      await page.waitForLoadState('load');
      await page.waitForLoadState('networkidle');
      const rows = await Promise.all(images);
      const total = rows.reduce((s, r) => s + r.size, 0);
      const note = `images ${(total / 1024).toFixed(1)} KB in ${rows.length} files, largest ${(Math.max(0, ...rows.map((r) => r.size)) / 1024).toFixed(1)} KB`;
      testInfo.annotations.push({ type: 'image-budget', description: note });
      console.log(`[${testInfo.project.name}] /${path} @${width} ${dpr}x: ${note}`);
      expect(rows.length, 'the first view shows photos').toBeGreaterThan(0);
      expect(rows.filter((r) => r.host !== origin).map((r) => r.url), 'images only from this site').toEqual([]);
      expect(rows.filter((r) => r.size > IMAGE_FILE_MAX).map((r) => `${r.url} ${r.size}`), 'no image file above 250 KB').toEqual([]);
      expect(total).toBeLessThanOrEqual(IMAGE_BUDGET[width]);
      await context.close();
    });
  }
}

test('one font face is preloaded and the home page loads no code font', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', (r) => {
    if (r.resourceType() === 'font') fonts.push(new URL(r.url()).pathname.split('/').pop() ?? '');
  });
  await page.goto('de');
  await page.waitForLoadState('load');
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  const preloads = await page.locator('link[rel="preload"][as="font"]').count();
  expect(preloads).toBe(1);
  // The home page has no code text, so the code font is not downloaded.
  expect(fonts.filter((f) => f.includes('jetbrains'))).toEqual([]);
  expect(fonts.every((f) => /latin(-ext)?-/.test(f))).toBe(true);
});
