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

for(const locale of LOCALE_CODES){
  test('the complete kit and localised press documents are available in '+locale,async({page})=>{
    await open(page,pathOf('pages','media',locale));
    const lang=locale.slice(0,2);
    for(const file of ['atonota-kit.zip','guide-'+lang+'.pdf','profile-'+lang+'.pdf']){
      const href='/brand/'+file;
      const link=page.locator('main a[href="'+href+'"]').first();
      await expect(link).toBeVisible();
      const response=await page.request.get(href);
      expect(response.status()).toBe(200);
      const bytes=await response.body();
      expect(bytes.subarray(0,2).toString()).toBe(file.endsWith('zip')?'PK':'%P');
      if(file.endsWith('zip')){
        for(const format of ['.pptx','.docx','MANIFEST.csv','colors.json','guide-'+lang+'.pdf']){
          expect(bytes.includes(format)).toBe(true);
        }
      }
    }
  });
}
