// Owner's approved finding, 27 December 2026: the contact page starts with an e-mail address that can be
// clicked. The address lives in one place, company.contact_channels.email in src/site.config.mjs.
import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { company } from '../src/site.config.mjs';
import { PAGES, blockTrackers, open, openFresh, pageOverflow, pathOf } from './helpers';

const MAIL = 'support@atonota.com';
const PATHS = LOCALE_CODES.map((l: string) => pathOf('pages', 'contact', l));

test.beforeEach(async ({ context }) => blockTrackers(context));

test('the address is set once, in the company settings', () => {
  expect(company.contact_channels.email).toBe(MAIL);
});

for (const [width, height] of [[320, 640], [360, 640], [390, 844], [414, 896], [640, 320], [768, 1024], [1280, 800], [1920, 1080]] as const) {
  test(`contact ${width} x ${height}: the whole address is an e-mail link in the first view`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    for (const path of PATHS) {
      await open(page, path);
      const link = page.locator('main .page-head a[href^="mailto:"]');
      await expect(link).toHaveCount(1);
      await expect(link).toHaveText(MAIL);
      await expect(link).toHaveAttribute('href', `mailto:${MAIL}`);
      const box = (await link.boundingBox())!;
      expect(box.height, `${path}: hit area`).toBeGreaterThanOrEqual(44);
      expect(box.y + box.height, `${path}: bottom edge`).toBeLessThanOrEqual(height);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  });
}

test('contact 320 x 640 before the cookie decision: the address stands above the banner', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const path of PATHS) {
    await openFresh(page, path);
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    await page.locator('#consent').evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
    const top = (await page.locator('#consent').boundingBox())!.y;
    const box = (await page.locator('main .page-head a[href^="mailto:"]').boundingBox())!;
    expect(box.y + box.height, path).toBeLessThanOrEqual(top);
  }
});

test('every subject on the contact page leads to the same address', async ({ page }) => {
  for (const path of PATHS) {
    await open(page, path);
    const links = page.locator('main [data-company-lab] a[href^="mailto:"]');
    expect(await links.count(), path).toBeGreaterThan(1);
    for (const link of await links.all()) {
      await expect(link, path).toContainText(MAIL);
      expect((await link.getAttribute('href'))!.split('?')[0], path).toBe(`mailto:${MAIL}`);
    }
  }
});

test('the contact page names e-mail as a way to reach the company and no longer says that there is none', async ({ page }) => {
  const words: Record<string, [RegExp, RegExp]> = {
    'de-DE': [/per E-Mail/, /E-Mail-Adresse und eine Telefonnummer haben wir noch nicht/],
    'en-GB': [/by e-mail/, /not published an e-mail address/],
    'en-US': [/by e-?mail/, /not published an e-?mail address/],
    'tr-TR': [/e-posta/, /E-posta adresimizi ve telefon numaramızı henüz/],
  };
  for (const locale of LOCALE_CODES as string[]) {
    await open(page, pathOf('pages', 'contact', locale));
    await expect(page.locator('.page-head .lead')).toContainText(words[locale][0]);
    await expect(page.locator('main')).not.toContainText(words[locale][1]);
    // Still no form while its endpoint is empty.
    if (!company.contact_channels.form_endpoint) await expect(page.locator('main form')).toHaveCount(0);
  }
});

for (const fallback of [false, true]) {
  test(`200 % text${fallback ? ' in the fallback font' : ''}: the address wraps only after the @ sign or before a dot, on the contact page and in the footer`, async ({ page }) => {
    if (fallback) await page.route(/\.woff2/, (route) => route.abort());
    for (const width of [320, 360, 390, 640]) {
      await page.setViewportSize({ width, height: 640 });
      for (const path of PATHS) {
        await open(page, path);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        await page.waitForTimeout(50);
        expect(await pageOverflow(page), `${path} ${width}`).toBeLessThanOrEqual(0);
        const split = await page.locator('a[href^="mailto:"]').evaluateAll((links) => links.flatMap((link) => {
          const out: string[] = [];
          const walk = document.createTreeWalker(link, NodeFilter.SHOW_TEXT);
          for (let n = walk.nextNode(); n; n = walk.nextNode()) {
            if (!n.textContent!.trim()) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(n.textContent!);
          }
          return out;
        }));
        expect(split, `${path} ${width}`).toEqual([]);
      }
    }
  });
}

test('every page shows the address in its footer; security.txt names it too', async ({ request }) => {
  for (const path of PAGES.filter((p) => p !== '404.html')) {
    const html = await (await request.get(path)).text();
    // The legal notice gives the company details in its text, so its footer does not repeat them.
    const notice = LOCALE_CODES.some((l: string) => path === pathOf('pages', 'impressum', l));
    const [from, to] = notice ? [html.indexOf('<main'), html.indexOf('</main>')] : [html.indexOf('<footer'), html.length];
    expect(html.slice(from, to), path).toContain(`href="mailto:${MAIL}"`);
  }
  expect(readFileSync('dist/.well-known/security.txt', 'utf8')).toContain(`Contact: mailto:${MAIL}`);
});
