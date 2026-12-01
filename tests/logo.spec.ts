// HAREKET.md section 7: every logo is an animated SVG. It plays once on load in 5 seconds or less,
// rests on the complete logo, replays on hover and keyboard focus, and stays still with reduced
// motion. The link keeps its name and nothing shifts while it plays.
import { expect, test } from '@playwright/test';
import { open } from './helpers';

const animations = (page: import('@playwright/test').Page) =>
  page.evaluate(() =>
    document
      .querySelector('.site-header .brand-logo')!
      .getAnimations({ subtree: true })
      // The scroll-linked header compaction is not part of the logo's own playback.
      .filter((a) => !('ScrollTimeline' in window && a.timeline instanceof (window as any).ScrollTimeline))
      .map((a) => {
        const t = a.effect!.getComputedTiming();
        return { end: Number(t.endTime), iterations: Number(t.iterations) };
      }),
  );

test('the header logo plays once, ends within 5 seconds and keeps the link name', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'en-gb');
  const brand = page.locator('.site-header a.brand');
  await expect(brand).toHaveAccessibleName('AtonotA, Home');
  await expect(page.locator('.site-header .brand-logo svg')).toHaveAttribute('aria-hidden', 'true');
  const runs = await animations(page);
  expect(runs.length).toBeGreaterThan(2);
  for (const r of runs) {
    expect(r.iterations).toBe(1);
    expect(r.end).toBeLessThanOrEqual(5000);
  }
  const before = await brand.boundingBox();
  await page.waitForTimeout(1500);
  expect(await animations(page)).toEqual([]);
  expect(await brand.boundingBox()).toEqual(before);
  // Hover replays it.
  await brand.hover();
  expect((await animations(page)).length).toBeGreaterThan(2);
});

test('the logo replays on keyboard focus and is still with reduced motion', async ({ page, browserName }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'de');
  await page.waitForTimeout(1500);
  await page.locator('.site-header a.brand').focus();
  expect((await animations(page)).length).toBeGreaterThan(2);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'de');
  expect(await animations(page)).toEqual([]);
  const opacity = await page.locator('.site-header .logo-letter').first().evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe('1');
  test.info().annotations.push({ type: 'engine', description: browserName });
});

test('without JavaScript the logo is complete and still', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('de');
  const state = await page.evaluate(() => ({
    running: document.querySelector('.brand-logo')!.getAnimations({ subtree: true }).filter((a) => !('ScrollTimeline' in window && a.timeline instanceof (window as any).ScrollTimeline)).length,
    letters: Array.from(document.querySelectorAll('.site-header .logo-letter')).map((l) => getComputedStyle(l).opacity),
  }));
  expect(state.running).toBe(0);
  expect(new Set(state.letters)).toEqual(new Set(['1']));
  await context.close();
});
