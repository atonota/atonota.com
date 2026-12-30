import { test, expect } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  test('the group is discoverable on the home page in '+locale, async ({page})=>{
    await open(page,pathOf('pages','home',locale));
    await expect(page.locator('#focus-map')).toBeVisible();
    await expect(page.locator('.hero .btn-primary')).toHaveAttribute('href','/'+pathOf('pages','founders',locale));
    const closing = page.locator('main .section-cta .btn-primary');
    await expect(closing).toHaveAttribute('href','/'+pathOf('pages','founders',locale));
    await expect(closing).toHaveText((await page.locator('.hero .btn-primary').innerText()).trim());
    const sequence = await page.locator('#sec-approach,#sec-founders,#focus-map').evaluateAll(nodes=>nodes.map(node=>node.id));
    expect(sequence).toEqual(['sec-approach','sec-founders','focus-map']);
    await expect(page.locator('main')).not.toContainText(/[?!]/);
    for(const id of ['about','approach','investment_focus','founders','portfolio','contact']){
      const href='/'+pathOf('pages',id,locale)+(id==='contact'?'?intent=general':'');
      await expect(page.locator('main a[href="'+href+'"]').filter({visible:true}).first()).toBeVisible();
    }
  });
}
for(const locale of LOCALE_CODES){
  test('status, sectors and founder tools in '+locale,async({page})=>{
    await open(page,pathOf('pages','product_status',locale));
    await expect(page.locator('#planned li a')).toHaveCount(73);
    await page.locator('label:has(input[name=stage][value=development])').click();
    await expect(page.locator('#planned')).toBeHidden();
    await page.locator('label:has(input[name=stage][value=planned])').click();
    await expect(page.locator('#planned')).toBeVisible();
    await open(page,pathOf('pages','sectors',locale));
    expect(await page.locator('main a[href*="/portfo"]').count()).toBeGreaterThanOrEqual(15);
    await open(page,pathOf('pages','founders',locale));
    await expect(page.locator('#founder-draft')).toBeVisible();
    await expect(page.locator('#founder-preview')).toHaveCount(1);
    await open(page,pathOf('pages','media',locale));
    for(const ext of ['svg','png','zip']) await expect(page.locator('main a[href$=".'+ext+'"]').filter({visible:true}).first()).toBeVisible();
  });
}
