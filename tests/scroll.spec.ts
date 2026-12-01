// HAREKET.md sections 1, 2, 3 and 5: scroll parallax inside a fixed mask, reveal on entry,
// card micro-interactions, sticky side columns and the reading-progress bar.
import { expect, test } from '@playwright/test';
import { open } from './helpers';

test('card images drift inside their mask with a scroll timeline; reduced motion keeps them still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/portfolio');
  const photo = page.locator('.card-media .photo').first();
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  const s = await photo.evaluate((el) => ({ name: getComputedStyle(el).animationName, scale: getComputedStyle(el).scale, mask: getComputedStyle(el.parentElement!.closest('.card-media')!).overflow }));
  expect(s.mask).toBe('hidden');
  if (supported) {
    expect(s.name).toBe('media-drift');
    expect(s.scale).toBe('1.12');
  } else expect(s.name).toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'en-gb/portfolio');
  expect(await photo.evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
});

test('items below the fold reveal once on entry; nothing is hidden without JavaScript or with reduced motion', async ({ page, browser }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, 'en-gb');
  const item = page.locator('main [data-reveal]').last();
  await expect(item).toHaveCount(1);
  expect(await item.evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  await item.scrollIntoViewIfNeeded();
  await expect(item).toHaveAttribute('data-revealed', '');
  await expect.poll(() => item.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'en-gb');
  expect(await page.locator('main [data-reveal]').last().evaluate((el) => getComputedStyle(el).opacity)).toBe('1');

  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const nojs = await context.newPage();
  await nojs.goto('en-gb');
  expect(await nojs.locator('main [data-reveal]').count()).toBe(0);
  await context.close();
});

test('cards lift on hover and settle back', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/portfolio');
  const card = page.locator('a.card:has(.card-media)').first();
  await card.scrollIntoViewIfNeeded();
  const media = card.locator('.card-media');
  const rest = await media.evaluate((el) => getComputedStyle(el).translate);
  await card.hover();
  await expect.poll(() => media.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe('none');
  expect(await media.evaluate((el) => getComputedStyle(el).translate)).not.toBe(rest);
  await page.mouse.move(5, 5);
  await expect.poll(() => media.evaluate((el) => getComputedStyle(el).translate)).toBe(rest);
});

test('the side photo of a two-column section stays in view at 1366 px and does not stick at 390 px', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/careers');
  const media = page.locator('.split-media').first();
  expect(await media.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  const text = page.locator('.split-text').first();
  await text.scrollIntoViewIfNeeded();
  const box = await media.boundingBox();
  const header = await page.locator('.site-header').boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(Math.floor(header!.height) - 1);
  // It never runs past its own section.
  const section = await page.locator('.split-media').first().evaluate((el) => el.closest('section')!.getBoundingClientRect().bottom);
  expect(box!.y + box!.height).toBeLessThanOrEqual(section + 1);

  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, 'en-gb/careers');
  expect(await media.evaluate((el) => getComputedStyle(el).position)).not.toBe('sticky');
});

test('a focused link is never hidden under the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/news/first-esg-report-published');
  const pad = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  const header = await page.locator('.site-header').boundingBox();
  expect(pad).toBeGreaterThanOrEqual(header!.height);
});

test('long reading pages carry a decorative reading-progress bar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'en-gb/news/first-esg-report-published');
  const bar = page.locator('.reading-progress');
  await expect(bar).toHaveAttribute('aria-hidden', 'true');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: scroll()'));
  expect(await bar.evaluate((el) => getComputedStyle(el).display)).toBe(supported ? 'block' : 'none');
  await open(page, 'en-gb');
  await expect(page.locator('.reading-progress')).toHaveCount(0);
});
