import {test, expect} from '@playwright/test';
import {pathOf, RECORDS} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';
import {pick} from '../src/i18n/pick.mjs';
import {flows} from '../src/data/product-flows/index.mjs';

for (const locale of LOCALE_CODES) {
  test('73 direct status and plan links reach the same products without JavaScript in ' + locale, async ({browser, baseURL}) => {
    const page = await browser.newPage({baseURL, javaScriptEnabled:false, viewport:{width:320,height:760}});
    try {
      const expected = RECORDS.products.map(row => '/' + pathOf('products', row.id, locale));
      for (const [id, selector] of [['product_status','#planned li'], ['product_vision','.topics']]) {
        await page.goto('/' + pathOf('pages',id,locale));
        const links = page.locator(selector + ' a');
        expect(await links.evaluateAll(nodes => nodes.map(n => n.getAttribute('href')))).toEqual(expected);
        await links.first().click();
        expect(new URL(page.url()).pathname).toBe(expected[0]);
        await expect(page.locator('h1')).toContainText('CRM');
        // The product page tells its example once, in the workflow.
        await expect(page.locator('main')).toContainText((pick(flows.crm, locale) as any).flow.title);
      }
    } finally { await page.close(); }
  });
}
