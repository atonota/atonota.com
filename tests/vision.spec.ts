import { expect, test } from '@playwright/test';
import { open } from './helpers';
import groups from '../src/data/product-vision.json' with { type: 'json' };

for (const [locale, home, path] of [['tr-TR','tr','urun-vizyonu'], ['en-GB','en-gb','product-vision'], ['de-DE','de','produktvision']] as const) {
  test(`all 73 product areas are visible and deep links work in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await open(page, home);
    const links = page.locator('.product-index-list a');
    await expect(links).toHaveCount(8);
    for (const [i, group] of groups.entries()) {
      await expect(links.nth(i)).toHaveAttribute('href', new RegExp('/' + home + '/' + path + '#' + group.id + '$'));
    }
    await links.nth(5).click();
    await expect(page.locator('h2#data')).toBeInViewport();
    await expect(page.locator('.topics li > span')).toHaveText(groups.flatMap(g => g.items.map(i => i[locale])));
    for (const group of groups) {
      await expect(page.locator('h2#' + group.id)).toContainText(group.title[locale]);
    }
  });
}
