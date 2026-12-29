// HAREKET.md sections 6 and 6a: full-width photo bands. The photo is a fixed "window" while the
// band scrolls over it (clip-path keeps it inside the band), absolute with reduced motion, and
// the home page ends with such a band. Listing and detail pages end with a plain band and one next step.
import { expect, test } from '@playwright/test';
import { ROUTES, open, rel } from './helpers';

const media = (page: import('@playwright/test').Page) =>
  page.locator('.band-photo').first().evaluate((band) => {
    const m = band.querySelector('.band-media') as HTMLElement;
    const img = m.querySelector('img') as HTMLImageElement;
    const b = band.getBoundingClientRect();
    return { position: getComputedStyle(m).position, clip: getComputedStyle(band).clipPath, near: band.hasAttribute('data-near'), img: img.getBoundingClientRect().height, vh: innerHeight, bandTop: b.top, bandHeight: b.height, complete: img.complete };
  });

for (const [width, height] of [[390, 844], [1366, 900]] as const) {
  test(`the band photo is a fixed window at ${width} px and stays inside the band`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width, height });
    await open(page, 'en-gb');
    const band = page.locator('.band-photo').first();
    await band.scrollIntoViewIfNeeded();
    await expect.poll(async () => (await media(page)).position).toBe('fixed');
    const m = await media(page);
    expect(m.clip).toBe('inset(0px)');
    expect(Math.round(m.img)).toBe(m.vh);
    // Scrolling moves the band, not the photo: the photo's top stays at the viewport top.
    const top1 = await page.locator('.band-photo .band-media img').first().evaluate((i) => i.getBoundingClientRect().top);
    await page.mouse.wheel(0, 120);
    await page.waitForTimeout(100);
    const top2 = await page.locator('.band-photo .band-media img').first().evaluate((i) => i.getBoundingClientRect().top);
    expect(top2).toBe(top1);
    // White text sits on the strong scrim token.
    const overlay = await page.locator('.band-photo .band-media').first().evaluate((el) => getComputedStyle(el, '::after').backgroundColor);
    expect(overlay).toBe('rgba(6, 22, 18, 0.82)');
  });
}

test('with reduced motion the band photo simply covers the band', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'en-gb');
  await page.locator('.band-photo').first().scrollIntoViewIfNeeded();
  expect((await media(page)).position).toBe('absolute');
});

test('band photos below the fold load late', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, 'en-gb');
  const m = await media(page);
  expect(m.near).toBe(false);
  expect(await page.locator('.band-photo img').first().getAttribute('loading')).toBe('lazy');
});

// The home page closes with a photo band. The portfolio and its products close with a plain band: one photo repeated on
// every product page would say nothing new (owner's decision, 29 December 2026).
const cta = (r: any) => (r.record.sections ?? []).find((s: any) => s.type === 'cta');
const WITH_BAND = ROUTES.filter((r) => r.locale === 'en-GB' && r.kind === 'page' && cta(r)?.photo).map((r) => rel(r.path));
const PLAIN = ROUTES.filter((r) => r.locale === 'en-GB' && (r.kind === 'detail' || (cta(r) && !cta(r).photo))).map((r) => rel(r.path));

test('a page with a photo for its closing band shows it, and no photo repeats on the page', async ({ page }) => {
  expect(WITH_BAND).toContain('en-gb');
  for (const path of WITH_BAND) {
    await open(page, path);
    const base = (src: string) => src.split('/').pop()!.split('.')[0];
    const bands = (await page.locator('.band-photo img').evaluateAll((els) => els.map((i) => (i as HTMLImageElement).src))).map(base);
    expect(bands.length, path).toBeGreaterThan(0);
    const others = (await page.locator('main img').evaluateAll((els) => els.filter((i) => !i.closest('.band-media')).map((i) => (i as HTMLImageElement).src))).map(base);
    for (const b of bands) expect(others, path).not.toContain(b);
  }
});

test('the portfolio and every product page close with one plain band, one heading and one next step', async ({ page }) => {
  expect(PLAIN.length).toBeGreaterThanOrEqual(5);
  test.setTimeout(90_000 + PLAIN.length * 1_000); // Each route requires a browser navigation.
  for (const path of PLAIN) {
    await open(page, path);
    const band = page.locator('main .section-cta');
    await expect(band, path).toHaveCount(1);
    await expect(band.locator('img'), path).toHaveCount(0);
    await expect(band.locator('h2'), path).toHaveCount(1);
    await expect(band.locator('a.btn[href]'), path).toHaveCount(1);
    await expect(band.locator('a.btn[href]'), path).toBeVisible();
  }
});
