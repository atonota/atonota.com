import {test,expect} from '@playwright/test';
import {open,pathOf} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';
import {JOURNAL} from '../src/lib/journal.mjs';
for (const locale of LOCALE_CODES) {
  test('read a perspective, change its assumption and reach its field in '+locale,async({page})=>{
    await page.setViewportSize({width:320,height:810});
    await open(page,pathOf('pages','journal',locale));
    await expect(page.locator('.edition .story')).toHaveCount(5);
    for(const id of Object.keys(JOURNAL).slice(1)){
      await open(page,pathOf('pages',id,locale));
      const range=page.locator('#units');
      const output=page.locator('.model output');
      const initial=await output.innerText();
      await range.focus();
      await page.keyboard.press('End');
      expect(await output.innerText()).not.toBe(initial);
      await page.keyboard.press('Home');
      const expected=await range.evaluate((el:HTMLInputElement)=>{
        const {locale,total}=document.querySelector<HTMLOutputElement>('.model output')!.dataset;
        return new Intl.NumberFormat(locale,{maximumFractionDigits:2}).format(Number(total)/el.valueAsNumber);
      });
      await expect(output).toContainText('= '+expected+' ');
      await expect(page.locator('.paper .topics a')).toHaveCount(3);
      await page.evaluate(()=>document.documentElement.style.fontSize='200%');
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  });
}
test('the Turkish announcement and press guide use the same weekday',async({page})=>{
  for(const path of ['tr/gelismeler','tr/basin-ve-marka']){
    await open(page,path);
    const copy=await page.locator('main').textContent();
    expect(copy).toContain('28 Aralık 2026 Pazartesi günü');
    expect(copy).not.toMatch(/28 Aralık 2026(?! Pazartesi günü)/);
  }
});
