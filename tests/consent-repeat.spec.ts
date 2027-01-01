// One press is one decision. Enter held down, a quick second Enter and a burst of clicks belong to the
// decision that came first: they never change it, reopen the banner or follow a link that comes to lie
// under the pointer while the banner leaves. A new press after a pause works as usual.
import { expect, test, type Page } from '@playwright/test';
import { CONSENT_KEY, blockTrackers, openFresh } from './helpers';

const CHOICE = {
  accept: { v: 2, analytics: true, marketing: true },
  reject: { v: 2, analytics: false, marketing: false },
  save: { v: 2, analytics: true, marketing: false },
} as const;
type Way = keyof typeof CHOICE;
const banner = (page: Page) => page.locator('#consent');
const opener = (page: Page) => page.locator('footer button[data-consent-open]');
const action = (page: Page, name: string) => banner(page).locator(`[data-consent-action="${name}"]`);
const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), CONSENT_KEY);

test.use({ contextOptions: { reducedMotion: 'no-preference' } });
test.beforeEach(async ({ context }) => blockTrackers(context));

async function arrived(page: Page) {
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await banner(page).evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
}

/** The banner is open and at rest; the decisions announced from now on are counted. */
async function start(page: Page, from: 'first visit' | 'footer', settings: boolean, way: Way) {
  await openFresh(page, 'de');
  await arrived(page);
  if (from === 'footer') {
    // An earlier decision that differs from the one under test.
    await action(page, way === 'accept' ? 'reject' : 'accept').click();
    await expect(banner(page)).toBeHidden();
    await page.waitForTimeout(600);
    await opener(page).click();
    await arrived(page);
    await page.waitForTimeout(600);
  }
  if (settings) await action(page, 'settings').click();
  if (way === 'save') {
    const box = banner(page).locator('[data-category="analytics"]');
    if (!(await box.isChecked())) await banner(page).locator('.switch:has([data-category="analytics"])').click();
    const other = banner(page).locator('[data-category="marketing"]');
    if (await other.isChecked()) await banner(page).locator('.switch:has([data-category="marketing"])').click();
  }
  await page.evaluate(() => {
    (window as any).count = 0;
    document.addEventListener('consentchange', () => (window as any).count++);
  });
}

async function expectOneDecision(page: Page, way: Way, url: string) {
  await expect(banner(page)).toBeHidden();
  await page.waitForTimeout(300);
  await expect(banner(page), 'the banner stays closed').toBeHidden();
  expect(page.url()).toBe(url);
  expect(await stored(page)).toMatchObject(CHOICE[way]);
  expect(await page.evaluate(() => (window as any).count), 'announced once').toBe(1);
}

/** Below the half second after which a click counts as a new one (PAUSE in ConsentBanner.astro). */
const BURST_GAP = 450;

const PRESSES: Record<string, (page: Page, way: Way) => Promise<number | void>> = {
  'Enter held down': async (page: Page, way: Way) => {
    await action(page, way).focus();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.down('Enter');
      await page.waitForTimeout(35);
    }
    // Held on until the banner has gone.
    await page.waitForTimeout(400);
    for (let i = 0; i < 4; i++) await page.keyboard.down('Enter');
    await page.keyboard.up('Enter');
  },
  'two quick Enters': async (page: Page, way: Way) => {
    await action(page, way).focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    await page.keyboard.press('Enter');
  },
  'a burst of clicks': async (page: Page, way: Way) => {
    await action(page, way).scrollIntoViewIfNeeded();
    const box = (await action(page, way).boundingBox())!;
    let longest = 0;
    let before = Date.now();
    for (let i = 0; i < 14; i++) {
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      if (i) longest = Math.max(longest, Date.now() - before);
      before = Date.now();
      await page.waitForTimeout(25);
    }
    return longest;
  },
  'clicks on the leaving banner': async (page: Page, way: Way) => {
    await page.evaluate(() => document.documentElement.style.setProperty('--dur-slow', '4s'));
    await action(page, way).click();
    for (const target of ['[data-consent-action="accept"]', '.consent-text a']) {
      const spot = await banner(page).locator(target).evaluate((el) => {
        el.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        const r = el.getClientRects()[0];
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      });
      expect(await page.evaluate(([x, y]) => !!document.elementFromPoint(x, y)?.closest('#consent'), [spot.x, spot.y]), `${target} under the pointer`).toBe(true);
      await page.mouse.click(spot.x, spot.y);
    }
    // Focus is not taken either.
    await action(page, 'accept').evaluate((b: HTMLElement) => b.focus());
    expect(await page.evaluate(() => !!document.activeElement!.closest('#consent')), 'no focus in the leaving banner').toBe(false);
  },
};

for (const [width, height] of [[320, 568], [1366, 768]] as const) {
  for (const from of ['first visit', 'footer'] as const) {
    for (const way of ['accept', 'reject', 'save'] as const) {
      for (const settings of way === 'save' ? [true] : [false, true]) {
        for (const [name, press] of Object.entries(PRESSES)) {
          test(`${width} x ${height}, ${from}, settings ${settings ? 'open' : 'folded'}, ${way}: ${name}`, async ({ page }) => {
            await page.setViewportSize({ width, height });
            // A slow machine can stall between two clicks. After half a second the site rightly takes the next
            // click for a new one, so such a run was no burst: it starts again, at most three times.
            let url = '';
            let longest = 0;
            for (let attempt = 0; attempt < 3; attempt += 1) {
              if (attempt) await page.evaluate((k) => localStorage.removeItem(k), CONSENT_KEY);
              await start(page, from, settings, way);
              url = page.url();
              longest = (await press(page, way)) ?? 0;
              if (longest < BURST_GAP) break;
            }
            expect(longest, 'the clicks came as one burst').toBeLessThan(BURST_GAP);
            await expectOneDecision(page, way, url);
          });
        }
      }
    }
  }
}

test('Enter held down on the footer button opens the banner and decides nothing; so does a quick second Enter', async ({ page }) => {
  await start(page, 'first visit', false, 'reject');
  await action(page, 'reject').click();
  await expect(banner(page)).toBeHidden();
  await page.waitForTimeout(600);
  await opener(page).focus();
  for (let i = 0; i < 6; i++) await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await page.waitForTimeout(100);
  await page.keyboard.press('Enter');
  await arrived(page);
  await expect(action(page, 'accept')).toBeFocused();
  expect(await page.evaluate(() => (window as any).count)).toBe(1);
  expect(await stored(page)).toMatchObject(CHOICE.reject);
  // After a pause Enter decides.
  await page.waitForTimeout(600);
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toMatchObject(CHOICE.accept);
});

test('a new press after a pause opens the banner again, by keyboard and by mouse', async ({ page }) => {
  // Opened from the footer: only then the decision gives the focus back to the footer button.
  await start(page, 'footer', false, 'reject');
  await action(page, 'reject').focus();
  await page.keyboard.press('Enter');
  await expect(opener(page)).toBeFocused();
  await page.waitForTimeout(700);
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeVisible();
  await expect(action(page, 'accept')).toBeFocused();
  await page.waitForTimeout(700);
  await action(page, 'reject').click();
  await expect(banner(page)).toBeHidden();
  await page.waitForTimeout(700);
  await opener(page).click();
  await expect(banner(page)).toBeVisible();
});

test('a click elsewhere right after the decision still reaches the page', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await start(page, 'first visit', false, 'reject');
  await action(page, 'reject').click();
  const theme = await page.evaluate(() => {
    document.addEventListener('click', () => ((window as any).reached = true), { once: true });
    return { x: 300, y: 200 };
  });
  await page.mouse.click(theme.x, theme.y);
  expect(await page.evaluate(() => (window as any).reached)).toBe(true);
});

test('opened from the footer, a decision by mouse returns the focus to the footer button', async ({ page }) => {
  for (const way of ['accept', 'reject'] as const) {
    await start(page, 'footer', false, way);
    await action(page, way).click();
    await expect(banner(page)).toBeHidden();
    await expect(opener(page)).toBeFocused();
    await page.evaluate((k) => localStorage.removeItem(k), CONSENT_KEY);
  }
});

test('right after opening from the footer, Tab and Enter on another button count at once', async ({ page, browserName }) => {
  await start(page, 'footer', false, 'reject');
  // Close first, so that the opening under test happens by keyboard.
  await action(page, 'accept').click();
  await expect(banner(page)).toBeHidden();
  await page.waitForTimeout(600);
  await opener(page).focus();
  await page.keyboard.press('Enter');
  await expect(action(page, 'accept')).toBeFocused();
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(action(page, 'reject')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  expect(await stored(page)).toMatchObject(CHOICE.reject);
});
