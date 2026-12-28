import {test, expect} from '@playwright/test';
import {pathOf, RECORDS} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  test('73 direct portfolio and vision links reach the same products without JavaScript in ' + locale, async ({browser, baseURL}) => {
    const page = await browser.newPage({baseURL, javaScriptEnabled:false, viewport:{width:320,height:760}});
    try {
      const expected = RECORDS.products.map(row => '/' + pathOf('products', row.id, locale));
      for (const [id, selector] of [['portfolio','.product-directory'], ['product_vision','.topics']]) {
        await page.goto('/' + pathOf('pages',id,locale));
        const links = page.locator(selector + ' a');
        expect(await links.evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))).toEqual(expected);
        if (id === 'portfolio') {
          const folders = page.locator(selector + ' summary');
          await expect(folders).toHaveCount(8);
          await folders.first().click();
        }
        await links.first().click();
        expect(new URL(page.url()).pathname).toBe(expected[0]);
        await expect(page.locator('h1')).toContainText('CRM');
        await expect(page.locator('main')).toContainText(RECORDS.products[0].translations[locale].scenario);
      }
    } finally { await page.close(); }
  });
}
