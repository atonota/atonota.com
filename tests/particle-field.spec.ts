import { expect, test } from '@playwright/test';
import { open } from './helpers';

test('the graphic keeps its destinations when scripts are disabled', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
  try {
    await page.goto('tr');
    await expect(page.locator('[data-motion-toggle]')).toBeHidden();
    await expect(page.locator('.peak a:visible')).toHaveCount(3);
    await page.locator('.hero-about').click();
    await expect(page.locator('.page-head h1')).toBeVisible();
    await expect(page.locator('.head-layout .field-stage')).toBeHidden();
  } finally {
    await page.close();
  }
});

test('motion can be stopped with the keyboard and stays off between pages', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'tr');
  const control = page.locator('[data-motion-toggle]');
  const field = page.locator('[data-field]');
  await expect(field).toHaveAttribute('data-field', 'ridge');
  const snapshot = () => field.evaluate((canvas: HTMLCanvasElement) => canvas.toDataURL());
  const frame = await snapshot();
  await expect.poll(async () => (await snapshot()) !== frame).toBe(true);
  await control.focus();
  await page.keyboard.press('Space');
  await expect(control).toBeFocused();
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  const stopped = await snapshot();
  await page.mouse.move(900, 325);
  await page.evaluate(() => new Promise(resolve => setTimeout(resolve, 180)));
  expect((await snapshot()) === stopped).toBe(true);
  await open(page, 'tr/hakkimizda');
  await expect(field).not.toHaveAttribute('data-field', 'ridge');
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  await control.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-still', '');
});

test('system motion preference stops animation even after page load', async ({ page }) => {
  await open(page, 'tr');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(page.locator('[data-motion-toggle]')).toBeHidden();
  await expect(page.locator('.peak a')).toHaveCount(3);
  const field = page.locator('[data-field]');
  await expect(field).toBeVisible();
  await field.scrollIntoViewIfNeeded();
  const changed = await field.evaluate(async (canvas: HTMLCanvasElement) => {
    const frame = canvas.toDataURL();
    await new Promise(resolve => setTimeout(resolve, 170));
    return canvas.toDataURL() !== frame;
  });
  expect(changed).toBe(false);
});

test('scrolling changes only the graphic plane and navigation keeps the motion choice', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, 'tr');
  const field = page.locator('canvas[data-field]');
  const position = () => field.evaluate(el => getComputedStyle(el).translate);
  const pin = page.locator('.peak .pin').first();
  const pinTop = () => pin.evaluate(el => el.getBoundingClientRect().top + scrollY);
  await expect.poll(position).not.toBe('none');
  const before = await position();
  const top = await pinTop();
  await page.evaluate(() => scrollBy({ top: 160, behavior: 'instant' }));
  await expect.poll(position).not.toBe(before);
  expect(await pinTop()).toBeCloseTo(top);
  await page.locator('[data-motion-toggle]').click();
  await expect(field).toHaveCSS('translate', 'none');
  await page.locator('.hero-about').click();
  await expect(page.locator('.page-head h1')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  await expect(field).toHaveCSS('translate', 'none');
  await page.goBack();
  await expect(page.locator('.peak')).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
});
