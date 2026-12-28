// A decision taken while the cookie settings are open closes the banner and the shared scrim with it:
// the page is bright, scrolls and takes the first click again, and the reopened banner starts folded.
import { expect, test, type Page } from '@playwright/test';
import { CONSENT_KEY, blockTrackers, openFresh } from './helpers';

const WAYS = [
  ['accept', { analytics: true, marketing: true }],
  ['reject', { analytics: false, marketing: false }],
  ['save', { analytics: true, marketing: false }],
] as const;
const action = (page: Page, name: string) => page.locator(`#consent [data-consent-action="${name}"]`);
const scrim = (page: Page) => page.locator('.scrim').evaluate((el) => {
  const s = getComputedStyle(el);
  return { opacity: Number(s.opacity), events: s.pointerEvents };
});
const OFF = { opacity: 0, events: 'none' };

test.beforeEach(async ({ context }) => blockTrackers(context));

async function openSettings(page: Page) {
  await openFresh(page, 'de');
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await action(page, 'settings').click();
  await expect.poll(() => scrim(page)).toEqual({ opacity: 1, events: 'auto' });
}

async function expectFolded(page: Page) {
  await expect(action(page, 'settings')).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#consent-settings')).toBeHidden();
  await expect(action(page, 'save')).toBeHidden();
}

for (const [width, height] of [[320, 568], [1366, 768]] as const) {
  for (const [way, choice] of WAYS) {
    test(`${width} x ${height}, ${way} with the settings open: the page is free again`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await openSettings(page);
      if (way === 'save') await page.locator('#consent .switch:has([data-category="analytics"])').click();
      // The size of the banner and its button row in every frame until the banner is gone.
      await page.evaluate(() => {
        const box = document.querySelector<HTMLElement>('#consent')!;
        const row = box.querySelector<HTMLElement>('.consent-actions')!;
        const sizes: string[] = ((window as any).sizes = []);
        const look = () => {
          if (box.hidden) return;
          sizes.push(`${box.offsetHeight}/${row.offsetTop}/${row.offsetHeight}`);
          requestAnimationFrame(look);
        };
        look();
      });
      await action(page, way).click();
      await expect(page.locator('#consent')).toBeHidden();
      const sizes: string[] = await page.evaluate(() => (window as any).sizes);
      expect(sizes.length).toBeGreaterThan(2);
      expect([...new Set(sizes)], 'the button row does not jump while the banner leaves').toHaveLength(1);
      await expect.poll(() => scrim(page)).toEqual(OFF);
      expect(await page.evaluate((key) => JSON.parse(localStorage.getItem(key)!), CONSENT_KEY)).toMatchObject({ v: 2, ...choice });

      // The page scrolls under the pointer. This comes before the script scrolls the page: WebKit drops a
      // wheel event that follows a scripted scroll at once. After a decision Chromium stands at the footer.
      const from = await page.evaluate(() => scrollY);
      await page.mouse.move(width / 2, height / 2);
      await page.mouse.wheel(0, from > 0 ? -300 : 300);
      await expect.poll(() => page.evaluate(() => scrollY)).not.toBe(from);

      // The first click reaches a page link.
      const spot = await page.evaluate(() => {
        const a = document.querySelector<HTMLAnchorElement>('main a[href]')!;
        a.scrollIntoView({ block: 'center', behavior: 'instant' });
        document.addEventListener('click', (e) => {
          e.preventDefault();
          (window as any).clicked = (e.target as Element).closest('a')?.href ?? 'no link';
        }, { capture: true, once: true });
        const r = a.getClientRects()[0];
        return { href: a.href, x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
      await page.mouse.click(spot.x, spot.y);
      expect(await page.evaluate(() => (window as any).clicked)).toBe(spot.href);

      // Reopened from the footer: folded settings, the stored choice, no scrim.
      await page.locator('footer button[data-consent-open]').click();
      await expect(page.locator('#consent')).toBeVisible();
      await expectFolded(page);
      expect(await scrim(page)).toEqual(OFF);
      await expect(page.locator('#consent [data-category="analytics"]')).toBeChecked({ checked: choice.analytics });
      await expect(page.locator('#consent [data-category="marketing"]')).toBeChecked({ checked: choice.marketing });
      await action(page, 'settings').click();
      await expect(page.locator('#consent-settings')).toBeVisible();
      await expect(action(page, 'save')).toBeVisible();
      await expect.poll(() => scrim(page)).toEqual({ opacity: 1, events: 'auto' });
    });

    test(`${width} x ${height}, ${way} by keyboard: the focus goes to the main content, or back to the footer button, and stays there`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await openSettings(page);
      const opener = page.locator('footer button[data-consent-open]');
      for (const goal of [page.locator('main#main'), opener]) {
        if (goal === opener) {
          await page.waitForTimeout(600);
          await opener.focus();
          await page.keyboard.press('Enter');
          await expect(action(page, 'accept')).toBeFocused();
          await page.waitForTimeout(600);
          await action(page, 'settings').click();
        }
        await action(page, way).focus();
        await page.keyboard.press('Enter');
        await expect(goal).toBeFocused();
        // Escape while the banner leaves must not pull the focus back into it.
        await page.keyboard.press('Escape');
        await expect(goal).toBeFocused();
        await expect(page.locator('#consent')).toBeHidden();
        await expect(goal).toBeFocused();
        await expect.poll(() => scrim(page)).toEqual(OFF);
      }
    });
  }
}

test('reopened while the banner is still leaving: it stays open, with folded settings and no scrim', async ({ page }) => {
  await openSettings(page);
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('[data-consent-action="reject"]')!.click();
    document.querySelector<HTMLElement>('footer button[data-consent-open]')!.click();
  });
  await expectFolded(page);
  await expect.poll(() => scrim(page)).toEqual(OFF);
  // Longer than the closing timer of the first decision.
  await page.waitForTimeout(1000);
  await expect(page.locator('#consent')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
});
