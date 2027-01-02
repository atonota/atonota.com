import { expect, test, type Page } from '@playwright/test';
import { PAGES, SAMPLE_PAGES, label, open, overlappingControls, standaloneControls, FORM_SHOWN } from './helpers';

// Every standalone control meets the hit size: 44 CSS px for fine pointers, 48 on coarse pointers.
// Inline text links inside running text are exempt.
async function smallTargets(page: Page, min: number) {
  const rows = await standaloneControls(page);
  return rows.filter((r) => r.w < min - 0.5 || r.h < min - 0.5).map((r) => `${r.name} ${r.w.toFixed(0)}x${r.h.toFixed(0)}`);
}

/**
 * The open menu lies over the page, so a page control behind it cannot be hit. Such pairs are left out,
 * but only when the menu really is on top at the place where the two boxes meet.
 */
async function overlapsOutsideOpenMenu(page: Page) {
  const covered = await page.evaluate(() => {
    const menu = document.querySelector('#site-nav[data-open]')?.getBoundingClientRect();
    if (!menu) return [];
    return Array.from(document.querySelectorAll<HTMLElement>('.access-tab > button, main a[href], main button, main summary, main label.chip-option, main .segments > label')).filter((el) => {
      const r = el.getBoundingClientRect();
      const [left, right, top, bottom] = [Math.max(r.left, menu.left), Math.min(r.right, menu.right), Math.max(r.top, menu.top), Math.min(r.bottom, menu.bottom)];
      if (right - left <= 1 || bottom - top <= 1) return false;
      return !!document.elementFromPoint((left + right) / 2, (top + bottom) / 2)?.closest('#site-nav');
    }).map((el) => `${el.tagName.toLowerCase()} "${(el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`);
  });
  const inMenu = await page.locator('#site-nav').evaluateAll((navs) => navs.flatMap((nav) => Array.from(nav.querySelectorAll('a[href], button')).map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`)));
  return (await overlappingControls(page)).filter((pair) => !covered.some((c) => inMenu.some((m) => pair === `${m} / ${c}`)));
}

async function openMenuIfPresent(page: Page) {
  const toggle = page.locator('.nav-toggle');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  }
}

for (const path of PAGES) {
  test(`targets ${label(path)}: at least 44px at 320 and 1366, no overlap`, async ({ page }) => {
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      expect(await smallTargets(page, 44), `small targets at ${width}, menu closed`).toEqual([]);
      expect(await overlappingControls(page), `overlapping controls at ${width}, menu closed`).toEqual([]);
      await openMenuIfPresent(page);
      expect(await smallTargets(page, 44), `small targets at ${width}`).toEqual([]);
      expect(await overlapsOutsideOpenMenu(page), `overlapping controls at ${width}`).toEqual([]);
    }
  });
}

test('touch profile: every standalone control is at least 48px @touch', async ({ page }) => {
  const coarse = await page.evaluate(() => matchMedia('(any-pointer: coarse)').matches);
  expect(coarse, 'the touch project reports a coarse pointer').toBe(true);
  const problems: string[] = [];
  for (const path of SAMPLE_PAGES) {
    await open(page, path);
    for (const pair of await overlappingControls(page)) problems.push(`${label(path)} menu closed: overlap ${pair}`);
    await openMenuIfPresent(page);
    for (const row of await smallTargets(page, 48)) problems.push(`${label(path)} ${row}`);
    for (const pair of await overlapsOutsideOpenMenu(page)) problems.push(`${label(path)} overlap ${pair}`);
  }
  expect(problems).toEqual([]);
});

test('touch profile: the intent combobox opens and picks by tap @touch', async ({ page }) => {
  test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');
  await open(page, 'de/kontakt');
  const combo = page.locator('#form-contact [role="combobox"]').first();
  const box = (await combo.boundingBox())!;
  expect(box.height, 'combobox hit height').toBeGreaterThanOrEqual(48 - 0.5);
  await combo.tap();
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  const option = page.getByRole('option', { name: 'Presse', exact: true });
  const o = (await option.boundingBox())!;
  expect(o.height, 'option hit height').toBeGreaterThanOrEqual(48 - 0.5);
  await option.tap();
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('input[data-field="intent"][value="press"]')).toBeChecked();
  await expect(page.locator('html')).not.toHaveAttribute('data-kbd', /.*/);
});

test('touch profile: tapping opens the menu and a submenu, tapping a link navigates @touch', async ({ page }) => {
  await open(page, 'de');
  const toggle = page.locator('.nav-toggle');
  await toggle.tap();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  const group = page.locator('#site-nav .nav-group-btn').first();
  await group.tap();
  await expect(group).toHaveAttribute('aria-expanded', 'true');
  // The submenu holds only published pages, so the test follows its first link, whatever it is.
  const link = page.locator('#site-nav .nav-sub').first().getByRole('link').first();
  const target = (await link.getAttribute('href'))!;
  expect(target).toMatch(/^\/de\/.+/);
  await link.tap();
  await expect(page).toHaveURL((url) => url.pathname === target);
  await expect(page.locator('html')).not.toHaveAttribute('data-kbd', /.*/);
});
