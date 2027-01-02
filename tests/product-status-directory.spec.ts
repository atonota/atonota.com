// The product directory on the status page: find a product by name or business area and add it to the comparison.
import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { groups } from '../src/lib/products.mjs';

const status = (locale: string) => pathOf('pages', 'product_status', locale);
const shown = '#planned [data-match]:visible';

for (const locale of LOCALE_CODES) {
  test(`every area and every product says what it is for, ${locale}`, async ({ page }) => {
    await open(page, status(locale));
    const areas = page.locator('#planned .area');
    await expect(areas).toHaveCount(groups.length);
    for (const [i, group] of groups.entries()) {
      await expect(areas.nth(i).locator('h3')).toContainText(String(group.items.length));
      await expect(areas.nth(i).locator('[data-area-note]')).toHaveText(/\S{3,}.*\.$/);
    }
    const notes = await page.locator('#planned [data-match] p').allTextContents();
    expect(notes).toHaveLength(73);
    for (const note of notes) expect(note.trim()).toMatch(/\S.*\.$/);
    // The status is the same for every planned product, so it is said once.
    const access = { tr: 'plan aşamasında', de: 'in der Planung', en: 'planning stage' }[locale.slice(0, 2)]!;
    expect((await page.locator('#planned').innerText()).split(access)).toHaveLength(2);
  });
}

test('each product stands on the page once', async ({ page }) => {
  await open(page, status('tr-TR'));
  const ids = await page.locator('[data-pick]').evaluateAll((list) => list.map((b) => (b as HTMLElement).dataset.pick));
  expect(ids).toHaveLength(75);
  expect(new Set(ids).size).toBe(75);
  for (const id of ['corecore', 'idpass']) await expect(page.locator(`main a[href$="/${id}"]:not([data-facts] a)`), id).toHaveCount(1);
});

test('search, area filter, count and the empty result', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, status('tr-TR'));
  const count = page.locator('[data-count]');
  const search = page.locator('#lab-query');
  await expect(count).toHaveText('75 ürün');
  await search.fill('bordro');
  await expect(page.locator(shown).filter({ hasText: 'Bordro' })).toHaveCount(1);
  await expect(page.locator('#planned .area:visible')).toHaveCount(1);
  await expect(page.locator('#planned .area:visible h3 .count')).toHaveText('1');
  await search.fill('qqqq');
  await expect(page.locator(shown)).toHaveCount(0);
  await expect(count).toHaveText('0 ürün');
  await expect(page.locator('[data-empty]')).toBeVisible();
  await page.locator('[data-library] button[type=reset]').click();
  await expect(count).toHaveText('75 ürün');
  await expect(page.locator('[data-empty]')).toBeHidden();
  await page.locator('label').filter({ hasText: 'Finans, Hukuk' }).click();
  await expect(count).toHaveText('11 ürün');
  await expect(page.locator(shown)).toHaveCount(11);
  await expect(page.locator('#development')).toBeHidden();
});

test('a long area opens in place and keeps the keyboard at the first new product', async ({ page }) => {
  await open(page, status('tr-TR'));
  const sales = page.locator('#planned .area').first();
  await expect(sales.locator('[data-match]:visible')).toHaveCount(6);
  const more = sales.locator('[data-more]');
  await expect(more).toHaveAttribute('aria-expanded', 'false');
  await more.click();
  await expect(sales.locator('[data-match]:visible')).toHaveCount(18);
  await expect(sales.locator('[data-match]').nth(6).locator('a')).toBeFocused();
  await more.click();
  await expect(sales.locator('[data-match]:visible')).toHaveCount(6);
  await expect(more).toBeFocused();
});

test('the two chosen products stay in view while the list scrolls, on low screens too', async ({ page }) => {
  for (const [width, height] of [[320, 640], [390, 664], [844, 390], [1366, 768]]) {
    await page.setViewportSize({ width, height });
    await open(page, `${status('tr-TR')}?compare=erp,payroll`);
    // The shared link first brings the reader to the comparison; the scroll below comes after that.
    await expect(page.locator('#lab-comparison')).toBeInViewport();
    await page.locator('#planned .area').nth(5).evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
    for (const slot of await page.locator('[data-slot] [data-name]').all()) await expect(slot, `${width}x${height}`).toBeInViewport();
    const share = await page.locator('.tray').evaluate((el) => el.getBoundingClientRect().height / innerHeight);
    expect(share, `${width}x${height}`).toBeLessThan(0.34);
  }
});

test('on a wide screen the products use the full width', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, status('tr-TR'));
  const list = page.locator('#planned .area ul').first();
  const columns = await list.evaluate((el) => new Set([...el.children].filter((c) => c.getClientRects().length).map((c) => Math.round(c.getBoundingClientRect().left))).size);
  expect(columns).toBe(3);
});

// A real click on "Clear" brings the full list back. The site map has its own search, see site-map.spec.ts.
for (const id of ['product_vision']) {
  test(`clearing the search brings the full list back on ${id}`, async ({ page }) => {
    await open(page, pathOf('pages', id, 'tr-TR'));
    const count = page.locator('[data-library] [data-count]');
    const full = await count.innerText();
    await page.locator('#lab-query').fill('crm');
    await expect(count).not.toHaveText(full);
    await page.locator('[data-library] button[type=reset]').click();
    await expect(count).toHaveText(full);
  });
}

test('the business area stands in one frame, the ground follows the choice, and clearing appears only when needed', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('pages', 'product_status', 'tr-TR'));
  const frame = page.locator('#area-filter [data-segments]');
  const clear = page.locator('[data-library] button[type=reset]');
  await expect(clear).toBeHidden();
  await frame.locator('label').nth(3).click();
  await expect(frame.getByRole('radio').nth(3)).toBeChecked();
  const off = () => frame.evaluate((el) => {
    const [top, , , left] = getComputedStyle(el).getPropertyValue('--segment-inset').split(' ').map(parseFloat);
    const box = el.getBoundingClientRect(), option = el.querySelector('label:has(input:checked)')!.getBoundingClientRect();
    return Math.max(Math.abs(box.top + el.clientLeft + top - option.top), Math.abs(box.left + el.clientLeft + left - option.left));
  });
  await expect.poll(off).toBeLessThan(1.5);
  await expect(page.locator('#planned .area:visible')).toHaveCount(1);
  await clear.click();
  await expect(clear).toBeHidden();
  await expect(page.locator('#lab-query')).toBeFocused();
  await expect(frame.getByRole('radio').first()).toBeChecked();
});
