import {test,expect} from '@playwright/test';
import {open} from './helpers';

for(const width of [320,393,1440]){
  test('group selection preserves button and drawing positions at '+width,async({page})=>{
    await page.setViewportSize({width,height:852});
    await open(page,'tr/grup-yapisi');
    await page.evaluate(()=>document.fonts.ready);
    const group=page.locator('[data-company-lab]');
    const buttons=group.locator('[data-choice]');
    await buttons.first().evaluate(el=>window.scrollBy({top:el.getBoundingClientRect().top-190,behavior:'instant'}));
    const geometry=()=>group.locator('[data-choice],[data-reset],[data-lab-scene]').evaluateAll(nodes=>nodes.map(el=>{
      const {x,y,width,height}=el.getBoundingClientRect();
      return [x,y,width,height];
    }));
    const before=await geometry();
    for(const i of [1,2,0]){
      await buttons.nth(i).click();
      await expect(buttons.nth(i)).toHaveAttribute('aria-pressed','true');
      expect(await geometry()).toEqual(before);
    }
  });
}

for(const path of ['tr','tr/urunler/crm','tr/urunler/borc-hesaplari','tr/urunler/web-icerik-yonetimi','tr/sektorler/lojistik','tr/kurucu-rehberleri/sorular','tr/urun-durumu','tr/urunler']){
  test('changing options does not move adjacent controls on '+path, async ({page})=>{
    await page.setViewportSize({width:393,height:852});
    await open(page,path);
    await page.evaluate(()=>document.fonts.ready);
    const positions=await page.evaluate(async()=>{
      const results:string[]=[];
      let checked=0;
      for(const root of document.querySelectorAll('.pickers,.lab-tools,[data-guide-lab] form,[data-library],[data-vision-map]')){
        const options=Array.from(root.querySelectorAll<HTMLElement>('[data-choice],[data-branch],[data-match] button,input[type=radio]'))
          .filter(el=>el.getClientRects().length&&!el.closest('details:not([open])'));
        const measure=()=>options.map(el=>{
          const {x,y,width,height}=(el.closest('label')??el).getBoundingClientRect();
          return [x,y+scrollY,width,height];
        });
        const base=measure();
        for(const target of options){
          target.click();
          await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
          checked++;
          if(measure().some((rect,i)=>rect.some((n,j)=>Math.abs(n-base[i][j])>1))) results.push(target.outerHTML.slice(0,100));
        }
      }
      return {checked,results};
    });
    expect(positions.checked).toBeGreaterThan(0);
    expect(positions.results).toEqual([]);
  });
}
