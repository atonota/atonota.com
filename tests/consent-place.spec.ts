// After the cookie decision the page stays where it is (owner's approved finding, 27 December 2026).
// The keyboard focus moves to the main content without scrolling; a banner opened from the footer
// gives the focus back to the footer button.
import { expect, test, type Page } from '@playwright/test';
import { blockTrackers, openFresh, tabKeys } from './helpers';

const action = (page: Page, name: string) => page.locator(`#consent [data-consent-action="${name}"]`);
const opener = (page: Page) => page.locator('footer button[data-consent-open]');
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);
const place = (page: Page) => page.evaluate(() => (document.activeElement as HTMLElement).id || document.activeElement!.tagName);

test.beforeEach(async ({ context }) => blockTrackers(context));

async function start(page: Page, width: number, height: number, y = 0) {
  await page.setViewportSize({ width, height });
  await page.evaluate(() => localStorage.removeItem('atonota-consent')).catch(() => undefined);
  await openFresh(page, 'tr');
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await page.locator('#consent').evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
}

for (const [width, height] of [[320, 640], [640, 320], [768, 1024], [1280, 800]] as const) {
  for (const way of ['accept', 'reject', 'save'] as const) {
    test(`${width} x ${height}, ${way}: the page stays, the focus goes to the main content`, async ({ page, browserName }) => {
      for (const y of [0, 700]) {
        for (const by of ['pointer', 'keyboard'] as const) {
          await start(page, width, height, y);
          if (way === 'save') await action(page, 'settings').click();
          if (by === 'pointer') await action(page, way).click();
          else {
            await action(page, way).focus();
            // WebKit scrolls to a focused button a moment later. A decision in the same moment would
            // send that scroll to the main content; no visitor presses Tab and Enter that fast.
            await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 60))));
            await page.keyboard.press('Enter');
          }
          await expect(page.locator('#consent')).toBeHidden();
          expect(await scrollY(page), `${by} from ${y}`).toBe(y);
          expect(await place(page), `${by} from ${y}`).toBe('main');
          await page.waitForTimeout(100);
          expect(await scrollY(page)).toBe(y);
        }
      }
      // The next Tab goes on inside the main content.
      await page.keyboard.press(tabKeys(browserName).next);
      expect(await page.evaluate(() => !!document.activeElement!.closest('main') && document.activeElement!.id !== 'main')).toBe(true);
    });
  }
}

test('opened from the footer: each decision returns the focus to the footer button and the page stays', async ({ page }) => {
  for (const [width, height] of [[320, 640], [640, 320], [1280, 800]] as const) {
    for (const way of ['accept', 'reject', 'save'] as const) {
      await start(page, width, height);
      await action(page, 'reject').click();
      await expect(page.locator('#consent')).toBeHidden();
      await page.waitForTimeout(600);
      await opener(page).click();
      await expect(action(page, 'accept')).toBeFocused();
      await page.waitForTimeout(600);
      if (way === 'save') await action(page, 'settings').click();
      const y = await scrollY(page);
      await action(page, way).click();
      await expect(page.locator('#consent')).toBeHidden();
      await expect(opener(page)).toBeFocused();
      await expect(opener(page)).toBeInViewport({ ratio: 1 });
      expect(await scrollY(page), `${width} ${way}`).toBe(y);
    }
  }
});

test('a visitor who is already reading keeps the focus where it is', async ({ page }) => {
  await start(page, 1280, 800);
  // A script decides while the focus stands on a link of the page.
  await page.locator('.hero a.btn').first().focus();
  await action(page, 'reject').evaluate((b: HTMLElement) => b.click());
  await expect(page.locator('#consent')).toBeHidden();
  await expect(page.locator('.hero a.btn').first()).toBeFocused();
});
