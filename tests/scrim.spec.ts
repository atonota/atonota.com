// HAREKET.md section 8: one shared scrim (2 px blur, black at 0.2) fades in behind every open
// overlay and out when it closes. A click on it closes the overlay; Escape returns focus.
import { expect, test } from '@playwright/test';
import { open, FORM_SHOWN } from './helpers';

const scrim = (page: import('@playwright/test').Page) =>
  page.locator('.scrim').evaluate((el) => {
    const s = getComputedStyle(el);
    return { opacity: s.opacity, blur: s.backdropFilter || (s as any).webkitBackdropFilter, colour: s.backgroundColor, events: s.pointerEvents, easing: s.transitionTimingFunction };
  });

test('a header dropdown shows the scrim, a click on it closes the dropdown, the header stays sharp', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb');
  const closed = await scrim(page);
  expect(closed.opacity).toBe('0');
  expect(closed.events).toBe('none');
  expect(closed.blur).toContain('blur(2px)');
  expect(closed.colour).toBe('rgba(0, 0, 0, 0.2)');
  expect(closed.easing).toBe('cubic-bezier(0.65, 0, 0.35, 1)');

  const button = page.locator('.nav-main .nav-group-btn').first();
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(async () => (await scrim(page)).opacity).toBe('1');
  // The header sits above the scrim, so it is not blurred.
  const z = await page.evaluate(() => [Number(getComputedStyle(document.querySelector('.site-header')!).zIndex), Number(getComputedStyle(document.querySelector('.scrim')!).zIndex)]);
  expect(z[0]).toBeGreaterThan(z[1]);

  await page.mouse.click(683, 700);
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect.poll(async () => (await scrim(page)).opacity).toBe('0');

  await button.click();
  await page.keyboard.press('Escape');
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(button).toBeFocused();
  await expect.poll(async () => (await scrim(page)).opacity).toBe('0');
});

test('the form dropdown shows the scrim and stays above it', async ({ page }) => {
  test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, 'de/kontakt');
  const combo = page.locator('#form-contact [role="combobox"]').first();
  await combo.click();
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  await expect.poll(async () => (await scrim(page)).opacity).toBe('1');
  const z = await page.evaluate(() => Number(getComputedStyle(document.querySelector('.select:has(> [aria-expanded="true"])')!).zIndex));
  expect(z).toBeGreaterThan(18);
  await page.keyboard.press('Escape');
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect.poll(async () => (await scrim(page)).opacity).toBe('0');
});

test('the scrim adds no scrollbar and no layout shift', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  await page.locator('.nav-main .nav-group-btn').first().click();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
});
