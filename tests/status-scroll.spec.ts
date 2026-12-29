import {test, expect} from '@playwright/test';
import {open, pathOf} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  test('status cards scroll away before the planned product groups in '+locale,async({page})=>{
    await page.setViewportSize({width:1672,height:774});
    await open(page,pathOf('pages','product_status',locale));
    await page.evaluate(()=>document.fonts.ready);
    for(const width of [1672,1415,1024,393]){
      await page.setViewportSize({width,height:774});
      for (const index of [0,3,7]) {
        const bounds=await page.locator('#planned .area').nth(index).evaluate(el=>{
          window.scrollBy({top:el.getBoundingClientRect().top-90,behavior:'instant'});
          const cards=document.querySelector('#development')!.getBoundingClientRect();
          const planned=document.querySelector('#planned')!.getBoundingClientRect();
          return {bottom:cards.bottom,top:planned.top};
        });
        expect(bounds.bottom,locale+' '+width+' group '+index).toBeLessThanOrEqual(bounds.top);
      }
    }
  });
}
