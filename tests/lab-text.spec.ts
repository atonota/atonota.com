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
