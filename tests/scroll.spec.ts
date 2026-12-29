// HAREKET.md sections 1, 2, 3 and 5: scroll parallax inside a fixed mask, reveal on entry,
// card micro-interactions, sticky side columns and the reading-progress bar.
import { expect, test } from '@playwright/test';
import { existsSync, readFileSync } from 'node:fs';
import { open, pathOf, pagesWithSection, HIDDEN, ROUTES, rel } from './helpers';

// Cards with a picture: no page has one in the present layout. The rules run again as soon as a page gets one.
const PICTURE_CARDS = ROUTES.map((r) => rel(r.path)).find((path) => {
  const file = [`dist/${path}.html`, `dist/${path}/index.html`].find((f) => existsSync(f));
  return !!file && /<a[^>]*class="card[\s\S]{0,400}?class="[^"]*card-media/.test(readFileSync(file, 'utf8'));
});

test('card images drift inside their mask with a scroll timeline; reduced motion keeps them still', async ({ page }) => {
  test.skip(!PICTURE_CARDS, 'no page has a card with a picture');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PICTURE_CARDS!);
  const photo = page.locator('.card-media .photo').first();
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  const s = await photo.evaluate((el) => ({ name: getComputedStyle(el).animationName, scale: getComputedStyle(el).scale, mask: getComputedStyle(el.parentElement!.closest('.card-media')!).overflow }));
  expect(s.mask).toBe('hidden');
  if (supported) {
    expect(s.name).toBe('media-drift');
    expect(s.scale).toBe('1.12');
  } else expect(s.name).toBe('none');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, PICTURE_CARDS!);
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
  test.skip(!PICTURE_CARDS, 'no page has a card with a picture');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PICTURE_CARDS!);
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
  const withSplit = pagesWithSection('split');
  test.skip(!withSplit.length, HIDDEN);
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, withSplit[0]);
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
  await open(page, withSplit[0]);
  expect(await media.evaluate((el) => getComputedStyle(el).position)).not.toBe('sticky');
});

test('a focused link is never hidden under the sticky header', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('portfolio', 'idp-pass', 'en-GB'));
  const pad = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop));
  const header = await page.locator('.site-header').boundingBox();
  expect(pad).toBeGreaterThanOrEqual(header!.height);
});

test('long reading pages carry a decorative reading-progress bar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, pathOf('portfolio', 'idp-pass', 'en-GB'));
  const bar = page.locator('.reading-progress');
  await expect(bar).toHaveAttribute('aria-hidden', 'true');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: scroll()'));
  expect(await bar.evaluate((el) => getComputedStyle(el).display)).toBe(supported ? 'block' : 'none');
  await open(page, 'en-gb');
  await expect(page.locator('.reading-progress')).toHaveCount(0);
});

test('legal and detail pages list their sections and mark the one being read', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/legal/privacy');
  const toc = page.locator('nav.toc');
  await expect(toc).toHaveAccessibleName('On this page');
  const links = toc.locator('a');
  expect(await links.count()).toBeGreaterThan(5);
  // Every entry leads to a heading on the page.
  for (const href of await links.evaluateAll((els) => els.map((a) => a.getAttribute('href')!))) {
    expect(await page.locator(href.replace(/^#/, '#')).count(), href).toBe(1);
  }
  const last = links.last();
  await page.locator((await last.getAttribute('href'))!).scrollIntoViewIfNeeded();
  await expect(toc.locator('a[aria-current="location"]')).toHaveCount(1);
  // At 1366 px it sits beside the text and stays in view.
  await page.setViewportSize({ width: 1440, height: 900 });
  await open(page, 'en-gb/legal/privacy');
  expect(await toc.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  await page.mouse.wheel(0, 2500);
  await page.waitForTimeout(200);
  const box = await toc.boundingBox();
  expect(box!.y).toBeGreaterThanOrEqual(0);
  expect(box!.y).toBeLessThan(300);

  // A product page has several sections, so its side column lists them.
  await open(page, pathOf('portfolio', 'corecore', 'en-GB'));
  await expect(page.locator('aside nav.toc')).toHaveCount(1);
});

test('the photo band can carry a short figure or a quote beside the text', async ({ page }) => {
  // The figure and the quote were demo content; the check returns once a real one exists.
  const ctas = ROUTES.filter((r) => r.kind === 'page').flatMap((r) => (r.record.sections ?? []).filter((s: any) => s.type === 'cta').map((s: any) => r.record.translations[r.locale].texts?.[s.id] ?? {}));
  test.skip(!ctas.some((t: any) => t.stat_value) || !ctas.some((t: any) => t.quote), HIDDEN);
  await open(page, 'en-gb/portfolio');
  await expect(page.locator('.band-photo .band-stat-value')).toHaveText('€21.5 million');
  await open(page, 'en-gb/about');
  await expect(page.locator('.band-photo .band-quote figcaption')).toContainText('Deniz Ertürk');
});

test('the sticky header compacts with transform only once the page scrolls', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/about');
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: scroll()'));
  test.skip(!supported, 'scroll timelines are not supported in this engine');
  const height = await page.locator('.site-header').evaluate((el) => el.getBoundingClientRect().height);
  await page.mouse.wheel(0, 600);
  await page.waitForTimeout(200);
  const after = await page.locator('.site-header').evaluate((el) => ({ h: el.getBoundingClientRect().height, translate: getComputedStyle(el).translate }));
  expect(after.h).toBe(height);
  expect(after.translate).not.toBe('none');
});
