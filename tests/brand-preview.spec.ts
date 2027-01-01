import {test,expect} from '@playwright/test';
import {focusIndicatorProblem,open,pageOverflow,pathOf,tabKeys} from './helpers';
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

for(const locale of LOCALE_CODES){
  test('light and dark are two joined halves of one control in '+locale,async({page,browserName})=>{
    for(const colorScheme of ['light','dark'] as const) for(const width of [320,1366]){
      await page.emulateMedia({colorScheme});
      await page.setViewportSize({width,height:900});
      await open(page,pathOf('pages','media',locale));
      const group=page.locator('[data-brand] .segments');
      const radios=page.getByRole('radio').and(page.locator('[name=lab-bg]'));
      await expect(radios).toHaveCount(2);
      const measure=()=>group.evaluate(el=>{
        const box=(e:Element)=>{const r=e.getBoundingClientRect();/* page position: clicking may scroll */return [r.left+scrollX,r.top+scrollY,r.right+scrollX,r.bottom+scrollY].map(v=>Math.round(v*10)/10);};
        return {group:box(el),halves:[...el.children].map(box),wide:[...el.children].filter(e=>e.scrollWidth>e.clientWidth+1).length};
      });
      const before=await measure();
      const [a,b]=before.halves;
      expect(before.halves).toHaveLength(2);
      expect(Math.abs(a[2]-b[0]),'no gap').toBeLessThanOrEqual(.2);
      expect(a[1]).toBe(b[1]);
      expect(Math.abs((a[2]-a[0])-(b[2]-b[0])),'equal halves').toBeLessThanOrEqual(.2);
      // The shared frame keeps the same small distance to the halves on every side.
      const around=[a[0]-before.group[0],a[1]-before.group[1],before.group[2]-b[2],before.group[3]-b[3]];
      for(const gap of around) expect(Math.abs(gap-around[0])).toBeLessThanOrEqual(.2);
      expect(around[0]).toBeGreaterThan(0);
      expect(before.wide).toBe(0);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);

      const logo=page.locator('details[name=lab-asset][open] img');
      await group.locator('label').nth(1).click();
      await expect(radios.nth(1)).toBeChecked();
      await expect(logo).toHaveAttribute('src',/-on-dark\./);
      expect(await measure(),'nothing moves').toEqual(before);

      // Keyboard: leave the group and come back with Tab, then change the choice with an arrow key.
      const keys=tabKeys(browserName);
      await page.keyboard.press(keys.next);
      await page.keyboard.press(keys.prev);
      await expect(radios.nth(1)).toBeFocused();
      expect(await focusIndicatorProblem(page)).toBe('');
      await page.keyboard.press('ArrowLeft');
      await expect(radios.nth(0)).toBeChecked();
      await expect(radios.nth(0)).toBeFocused();
      await expect(logo).toHaveAttribute('src',/\/atonota\.(svg|png)$/);
      expect(await focusIndicatorProblem(page)).toBe('');
      expect(await measure(),'nothing moves').toEqual(before);
    }
  });
}
