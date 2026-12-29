// The keyboard focus on the main content is visible on the screen: one straight bar, no ring.
// Measured in real screenshots, because a style on the element says nothing about what covers it.
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { blockTrackers, focusIndicatorProblem, open, openFresh, pathOf, tabKeys } from './helpers';

const HOME = 'tr';
const CONTACT = pathOf('pages', 'contact', 'tr-TR');
const SIZES = [[320, 640], [1280, 800]] as const;

test.beforeEach(async ({ context }) => blockTrackers(context));

const channel = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const light = ([r, g, b]: number[]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const contrast = (a: number[], b: number[]) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);

/** Bands of the focus colour that run across the whole screen, and how much of the side edges has that colour. */
async function bars(page: Page) {
  const colour = await page.evaluate(() => {
    const probe = document.createElement('i');
    probe.style.color = 'var(--c-focus)';
    document.body.append(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c.match(/\d+/g)!.slice(0, 3).map(Number);
  });
  const { data, info } = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (x: number, y: number) => [0, 1, 2].map((i) => data[(y * info.width + x) * 3 + i]);
  const same = (p: number[]) => p.every((v, i) => Math.abs(v - colour[i]) <= 6);
  const found: { top: number; height: number; contrast: number }[] = [];
  for (let y = 0, from = -1; y <= info.height; y++) {
    let hits = 0;
    if (y < info.height) for (let x = 0; x < info.width; x++) if (same(at(x, y))) hits++;
    const full = hits >= info.width * 0.97;
    if (full && from < 0) from = y;
    if (!full && from >= 0) {
      // The side with the weaker neighbour does not matter: one clear edge along the whole width is enough.
      const edge = (row: number) => row < 0 || row >= info.height ? 0 : Math.min(...Array.from({ length: Math.floor(info.width / 4) }, (_, i) => contrast(at(i * 4, row), colour)));
      found.push({ top: from, height: y - from, contrast: Math.max(edge(from - 1), edge(y)) });
      from = -1;
    }
  }
  const side = (x: number) => { let n = 0; for (let y = 0; y < info.height; y++) if (same(at(x, y))) n++; return n / info.height; };
  return { found, sides: Math.max(side(0), side(info.width - 1)) };
}

async function decide(page: Page, path: string, y: number, by: 'keyboard' | 'pointer', way: string) {
  await page.evaluate(() => localStorage.removeItem('atonota-consent')).catch(() => undefined);
  await openFresh(page, path);
  await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
  await page.locator('#consent').evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
  await page.keyboard.press('Tab');
  const button = page.locator(`#consent [data-consent-action="${way}"]`);
  if (by === 'keyboard') await button.focus();
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  if (by === 'keyboard') await page.keyboard.press('Enter');
  else await button.click();
  await expect(page.locator('#consent')).toBeHidden();
  await expect(page.locator('main')).toBeFocused();
  expect(await page.evaluate(() => scrollY), 'the page stays').toBe(y);
  await page.mouse.move(0, 0);
  // Items that rise into view and the header settle.
  await page.waitForTimeout(700);
}

for (const [width, height] of SIZES) {
  for (const [name, path] of [['home', HOME], ['contact', CONTACT]] as const) {
    for (const scheme of ['light', 'dark'] as const) {
      test(`${name} ${width} x ${height}, ${scheme}: a decision by keyboard shows one bar on the screen, by pointer none`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        // One of the two with motion: the sticky header is a little lower there once the page has scrolled.
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: scheme === 'light' ? 'reduce' : 'no-preference' });
        for (const y of [0, 700]) {
          for (const way of ['accept', 'reject']) {
            await decide(page, path, y, 'keyboard', way);
            const { found, sides } = await bars(page);
            expect(found.length, `${way} at ${y}: bars ${JSON.stringify(found)}`).toBe(1);
            expect(found[0].height, `${way} at ${y}`).toBeGreaterThanOrEqual(3);
            expect(found[0].height, `${way} at ${y}`).toBeLessThanOrEqual(6);
            expect(found[0].contrast, `${way} at ${y}: contrast along one edge`).toBeGreaterThanOrEqual(3);
            expect(sides, `${way} at ${y}: no ring`).toBeLessThan(0.1);
          }
          await decide(page, path, y, 'pointer', 'reject');
          expect((await bars(page)).found, `pointer at ${y}`).toEqual([]);
        }
      });
    }

    test(`${name} ${width} x ${height}: the link to the content shows the bar`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await open(page, path);
      await page.keyboard.press('Tab');
      await page.locator('.skip-link').focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
      await page.waitForTimeout(300);
      const { found, sides } = await bars(page);
      expect(found.length, JSON.stringify(found)).toBe(1);
      expect(found[0].contrast).toBeGreaterThanOrEqual(3);
      expect(sides).toBeLessThan(0.1);
      // The bar takes no room: nothing moves when it comes and goes.
      const top = () => page.locator('main > :first-child').evaluate((e) => e.getBoundingClientRect().top + scrollY);
      const on = await top();
      await page.evaluate(() => (document.activeElement as HTMLElement).blur());
      expect(await top()).toBe(on);
    });
  }
}

// A visitor who walks the whole page with Tab meets the banner at the end of the document. The main content is out of
// view there, so its bar could not be seen: the focus goes to the button that reopens the banner.
for (const [width, height] of [[320, 640], [640, 320], [1280, 800]] as const) {
  test(`end of the page, ${width} x ${height}: a decision by keyboard keeps a visible focus on the screen`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openFresh(page, HOME);
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    const reject = page.locator('#consent [data-consent-action="reject"]');
    // One press for each control on the page is enough to reach the banner.
    const stops = await page.locator('a[href], button, input, select, summary, [tabindex="0"]').count();
    for (let i = 0; i < stops && !(await reject.evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press(tabKeys(browserName).next);
    await expect(reject).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('#consent')).toBeHidden();
    await page.waitForTimeout(300);
    const button = page.locator('button[data-consent-open]');
    await expect(button).toBeFocused();
    await expect(button).toBeInViewport({ ratio: 1 });
    expect(await focusIndicatorProblem(page)).toBe('');
    const withFocus = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer();
    await button.evaluate((e: HTMLElement) => e.blur());
    await page.waitForTimeout(200);
    const without = await sharp(await page.screenshot()).removeAlpha().raw().toBuffer();
    let changed = 0;
    for (let i = 0; i < withFocus.length; i += 3) if (Math.abs(withFocus[i] - without[i]) + Math.abs(withFocus[i + 1] - without[i + 1]) + Math.abs(withFocus[i + 2] - without[i + 2]) > 60) changed++;
    expect(changed, 'pixels of the mark').toBeGreaterThan(100);
  });
}

// High contrast (forced colours): the system replaces the bar's colour and shadow. Chromium only: WebKit has no such mode.
for (const [width, height] of [[320, 640], [1280, 800]] as const) {
  test(`forced colours, ${width} x ${height}: a decision by keyboard shows a line across the screen`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'forced colours exist in Chromium only');
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    for (const y of [0, 700]) {
      await decide(page, HOME, y, 'keyboard', 'reject');
      const shot = async () => sharp(await page.screenshot()).removeAlpha().raw().toBuffer();
      const a = await shot();
      await page.evaluate(() => (document.activeElement as HTMLElement).blur());
      await page.waitForTimeout(150);
      const b = await shot();
      let rows = 0;
      for (let r = 0; r < height; r++) {
        // One colour from edge to edge that was not there before; text under the line may have the same colour.
        const start = r * width * 3;
        const fresh = [0, 1, 2].reduce((sum, i) => sum + Math.abs(a[start + i] - b[start + i]), 0) > 60;
        const one = Array.from({ length: width }, (_, x) => x).every((x) => [0, 1, 2].every((i) => Math.abs(a[start + x * 3 + i] - a[start + i]) <= 6));
        if (fresh && one) rows++;
      }
      expect(rows, `${y}: rows of the line`).toBeGreaterThanOrEqual(2);
    }
  });
}
