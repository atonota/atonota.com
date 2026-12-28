// A tap outside the open menu closes it, and nothing under the scrim is opened.
import { expect, test, type Page } from '@playwright/test';
import { blockTrackers, open, openFresh } from './helpers';

const toggle = (page: Page) => page.locator('.nav-toggle');
test.beforeEach(async ({ context }) => blockTrackers(context));

for (const [width, height] of [[320, 640], [768, 1024]] as const) {
  for (const input of ['mouse', 'touch'] as const) {
    test.describe(`${width} x ${height}, ${input}`, () => {
      test.use({ viewport: { width, height }, hasTouch: input === 'touch' });
      const press = (page: Page, x: number, y: number) => (input === 'touch' ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));

      test('a tap on the dark area closes the menu; no link below it opens', async ({ page }) => {
        for (const y of [0, 40]) {
          await open(page, 'tr');
          await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
          const url = page.url();
          const links = await page.evaluate(() => [...document.querySelectorAll('main a')].map((a) => a.getBoundingClientRect()).filter((r) => r.height && r.top > 380 && r.bottom < innerHeight - 5).map((r) => [r.left + 10, r.top + r.height / 2]));
          for (const [x, at] of [[width / 2, height - 30], [20, 400], ...links.slice(0, 2)]) {
            await toggle(page).click();
            await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
            await press(page, x, at);
            await expect(toggle(page), `${x}, ${at}`).toHaveAttribute('aria-expanded', 'false');
            await page.waitForTimeout(100);
            expect(page.url()).toBe(url);
          }
        }
      });

      test('before the cookie decision: a tap on the text of the banner closes the menu too', async ({ page }) => {
        await openFresh(page, 'tr');
        await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
        await page.locator('#consent').evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
        await toggle(page).click();
        await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
        const box = (await page.locator('#consent').boundingBox())!;
        const menu = (await page.locator('.site-nav').boundingBox())!;
        await press(page, width - 6, Math.max(box.y, menu.y + menu.height) + 12);
        await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
        await expect(page.locator('#consent')).toBeVisible();
      });
    });
  }
}
