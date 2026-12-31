import {test,expect} from '@playwright/test';
import {focusIndicatorProblem,open,pathOf,tabKeys} from './helpers';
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
      // A label can extend into the page gutter even when the document still fits.
      const clipped=await page.locator('.paper .topics a').evaluateAll(links=>
        links.filter(link=>link.scrollWidth>link.clientWidth+1).map(link=>link.textContent?.trim())
      );
      expect(clipped,id).toEqual([]);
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

test('keyboard focus on the institutional band uses its contrasting ink in both themes',async({page,browserName})=>{
  const {next,prev}=tabKeys(browserName);
  for (const colorScheme of ['light','dark'] as const) {
    await page.emulateMedia({colorScheme});
    await open(page,'tr');
    const links=page.locator('.horizon article a');
    await links.first().focus();
    for(const [key,target] of [[next,links.nth(1)],[prev,links.first()]] as const){
      await page.keyboard.press(key);
      await expect(target).toBeFocused();
      await expect(target).toBeInViewport();
      expect(await focusIndicatorProblem(page)).toBe('');
      const result=await target.evaluate(el=>{
        const style=getComputedStyle(el);
        const luminance=(rgb:string)=>{
          const [r,g,b]=rgb.match(/\d+/g)!.slice(0,3).map(n=>Number(n)/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4);
          return r*.2126+g*.7152+b*.0722;
        };
        const bg=luminance(getComputedStyle(el.closest('.horizon')!).backgroundColor);
        const fg=luminance(style.boxShadow);
        return (Math.max(bg,fg)+.05)/(Math.min(bg,fg)+.05);
      });
      expect(result).toBeGreaterThanOrEqual(3);
    }
  }
});
