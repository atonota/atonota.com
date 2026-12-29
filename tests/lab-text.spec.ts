import { test, expect } from '@playwright/test';
import { live, open } from './helpers';

// The examples write every value behind its label, one sentence for each. Two values never run together.
for (const path of live(['tr/portfoy/whiteboards', 'tr/portfoy/web-content', 'tr/portfoy/graphic-design', 'en-gb/portfolio/real-estate', 'de/portfolio/payment-gateways'])) {
  test(`/${path}: the summary of the example reads as sentences`, async ({ page }) => {
    await open(page, path);
    for (const text of await page.locator('[data-product-lab] [data-summary]').allTextContents()) {
      expect(text).not.toMatch(/\.,|·|–|(?<!\.)\.\.(?!\.)/);
      expect(text.trim()).toMatch(/[.!?…]$/);
    }
  });
}

// A visitor who types the example of the search box finds a product.
for (const path of live(['tr/urun-durumu', 'en-gb/product-status', 'de/produktstatus'])) {
  test(`/${path}: the example in the search box finds CRM`, async ({ page }) => {
    await open(page, path);
    const box = page.locator('#lab-query');
    await box.fill((await box.getAttribute('placeholder')) ?? '');
    await expect(page.locator('[data-match]:visible').filter({ hasText: 'CRM' }).first()).toBeVisible();
  });
}

test('200 % text at 320 px: the draft notice keeps its words whole and the list marker stays at the first line', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await open(page, 'de/impressum');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const rows = await page.evaluate(() => {
    const word = document.querySelector('.notice-title')!.firstChild as Text;
    const range = document.createRange();
    range.setStart(word, 0);
    range.setEnd(word, 7);
    const link = [...document.querySelectorAll('[aria-labelledby="sec-documents"] .prose li > a')].pop() as HTMLElement;
    const item = link.parentElement!;
    // A mark at the start of the item sits on the line of the marker.
    const mark = document.createElement('span');
    mark.textContent = 'x';
    mark.style.cssText = 'display:inline-block;inline-size:0';
    item.prepend(mark);
    const text = document.createRange();
    text.selectNodeContents(link);
    const top = Math.abs(mark.getBoundingClientRect().top - text.getClientRects()[0].top);
    mark.remove();
    return { lines: new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size, top };
  });
  expect(rows.lines).toBe(1);
  expect(rows.top).toBeLessThan(12);
});
