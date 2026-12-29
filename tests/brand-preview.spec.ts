import {test,expect} from '@playwright/test';
import {open,pathOf} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  test('the brand preview and downloads match each background in '+locale,async({page})=>{
    await open(page,pathOf('pages','media',locale));
    for (const value of ['1','0']) {
      await page.locator('label:has(input[name=lab-bg][value="'+value+'"])').click();
      for (const ext of ['svg','png']) {
        const path='/brand/atonota'+(value==='1'?'-on-dark':'')+'.'+ext;
        const panel=page.locator('details[name=lab-asset]').filter({hasText:new RegExp(ext,'i')});
        if(!await panel.evaluate(e=>e.hasAttribute('open')))await panel.locator('summary').click();
        const logo=panel.locator('img:visible');
        await expect(logo).toHaveAttribute('src',path);
        await logo.evaluate((el:HTMLImageElement)=>el.decode());
        await expect(page.locator('main a[download][href="'+path+'"]').first()).toBeVisible();
      }
    }
  });
}
