import {test,expect} from '@playwright/test';
import {focusIndicatorProblem,open,pathOf,tabKeys} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';
import {JOURNAL} from '../src/lib/journal.mjs';
import {translator} from '../src/i18n/pick.mjs';

// Worked out by hand: [number of things, result per thing] at the start and at both ends of the slider.
const EXPECTED={
  essay_capacity:{start:[1200,100],least:[600,200],most:[2400,50]},
  essay_yield:{start:[600,40],least:[300,80],most:[1200,20]},
  essay_trustchain:{start:[300,100],least:[150,200],most:[600,50]},
  essay_evidence:{start:[120,150],least:[60,300],most:[240,75]},
  essay_demand:{start:[60,1000],least:[30,2000],most:[120,500]},
} as const;
const ESSAYS=Object.keys(JOURNAL).slice(1) as (keyof typeof EXPECTED)[];
const unitOf=(id:string,locale:string)=>id==='essay_capacity'?'Wh':({'tr-TR':'TL','de-DE':'EUR','en-GB':'GBP','en-US':'USD'} as Record<string,string>)[locale];

for (const locale of LOCALE_CODES) {
  const t=translator(locale);
  const fmt=(n:number)=>new Intl.NumberFormat(locale,{maximumFractionDigits:2}).format(n);
  test('read a perspective, change its assumption and reach its field in '+locale,async({page})=>{
    await page.setViewportSize({width:320,height:810});
    await open(page,pathOf('pages','journal',locale));
    await expect(page.locator('.edition .story')).toHaveCount(5);
    for(const id of ESSAYS){
      await open(page,pathOf('pages',id,locale));
      const model=page.locator('.model');
      const range=model.getByRole('slider');
      const chosen=model.locator('.chosen');
      const output=model.locator('output');
      const change=model.locator('.change');
      const unit=unitOf(id,locale);
      const {start,least,most}=EXPECTED[id];
      const shows=async([n,value]:readonly [number,number])=>{
        // The chosen number is read with its noun, not as a bare figure.
        await expect(chosen).toHaveText(new RegExp('^'+fmt(n).replace('.','\\.')+' \\p{L}+$','u'));
        await expect(range).toHaveAttribute('aria-valuetext',await chosen.innerText());
        await expect(output).toContainText(fmt(value)+' '+unit);
        await expect(model.locator('.sum')).toContainText(' = '+fmt(value)+' '+unit);
      };
      const same=t('aynı','same as','derselbe|dasselbe');
      const less=t('daha az','less','weniger');
      const more=t('daha çok','more','mehr');
      // The owner's rule of 1 January 2027: a box shows its result and asks nothing.
      await expect(model.locator('h3,h4')).toHaveCount(0);
      expect(await model.evaluate(el=>el.textContent)).not.toContain('?');
      await shows(start);
      await expect(change).toHaveText(new RegExp(same));
      await range.focus();
      await page.keyboard.press('End');
      await shows(most);
      await expect(change).toContainText(fmt(start[1])+' '+unit);
      await expect(change).toContainText(fmt(start[1]-most[1])+' '+unit+' '+less);
      await page.keyboard.press('Home');
      await shows(least);
      await expect(change).toContainText(fmt(least[1]-start[1])+' '+unit+' '+more);
      // One short sentence for a screen reader, once the slider rests; the visible result is not live.
      await expect(output).toHaveAttribute('aria-live','off');
      await expect(model.getByRole('status').last()).toHaveText(await output.innerText());
      // Back to the first value: nine equal steps, the start is the third one from the left.
      for(let i=0;i<3;i++) await page.keyboard.press('ArrowRight');
      await shows(start);
      await expect(change).toHaveText(new RegExp(same));
      await expect(page.locator('.paper .topics a')).toHaveCount(3);
      const overflow=()=>page.evaluate(()=>document.documentElement.scrollWidth);
      expect(await overflow()).toBeLessThanOrEqual(320);
      await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
      expect(await overflow()).toBeLessThanOrEqual(320);
      // A label can extend into the page gutter even when the document still fits.
      const clipped=await page.locator('.paper .topics a').evaluateAll(links=>
        links.filter(link=>link.scrollWidth>link.clientWidth+1).map(link=>link.textContent?.trim())
      );
      expect(clipped,id).toEqual([]);
    }
  });
}

test('a result that is not a whole number keeps the sum and the comparison in step',async({page})=>{
  await open(page,pathOf('pages','essay_demand','tr-TR'));
  const model=page.locator('.model');
  await model.getByRole('slider').focus();
  await page.keyboard.press('ArrowRight');
  await expect(model.locator('.chosen')).toHaveText('70 müşteri');
  await expect(model.locator('.sum')).toContainText('60.000 TL ÷ 70 müşteri = yaklaşık 857,14 TL');
  await expect(model.locator('.change')).toHaveText('Başlangıçta bu sonuç 1.000 TL idi. Şimdiki sonuç 142,86 TL daha az.');
});

for(const [width,beside] of [[320,false],[1366,true]] as const){
  test('the result stays next to its slider and nothing moves at '+width,async({page})=>{
    await page.setViewportSize({width,height:810});
    for(const locale of LOCALE_CODES) for(const id of ESSAYS){
      await open(page,pathOf('pages',id,locale));
      await page.evaluate(()=>document.fonts.ready);
      const model=page.locator('.model');
      const range=model.getByRole('slider');
      const geometry=()=>model.locator('input,output,.change,.sum,.notes').evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().top+scrollY));
      const [input,output]=[(await model.locator('.control').boundingBox())!,(await model.locator('.outcome').boundingBox())!];
      if(beside) expect(output.x).toBeGreaterThanOrEqual(input.x+input.width);
      else expect(output.y).toBeGreaterThanOrEqual(input.y+input.height);
      await range.focus();
      await page.keyboard.press('Home');
      const before=await geometry();
      const heights=new Set<number>();
      for(let i=0;i<10;i++){
        heights.add((await model.boundingBox())!.height);
        expect(await geometry(),id+' '+locale+' '+i).toEqual(before);
        await page.keyboard.press('ArrowRight');
      }
      expect(heights.size,id+' '+locale).toBe(1);
      // The result is the largest text after the title.
      const size=(selector:string)=>model.locator(selector).first().evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
      expect(await size('output')).toBeGreaterThan(await size('.notes p'));
      expect(await size('output')).toBeGreaterThan(await size('.intro p'));
    }
  });
}

test('the worked examples can be read without scripts',async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false,viewport:{width:320,height:810}});
  for(const id of ESSAYS){
    await page.goto('/'+pathOf('pages',id,'tr-TR'));
    const model=page.locator('.model');
    const [n,value]=EXPECTED[id].start;
    const fmt=(x:number)=>x.toLocaleString('tr-TR');
    await expect(model.getByRole('slider')).toBeDisabled();
    await expect(model.locator('.chosen')).toContainText(fmt(n)+' ');
    await expect(model.locator('output')).toContainText(fmt(value)+' '+unitOf(id,'tr-TR'));
    await expect(model.locator('.hint')).toBeHidden();
    await expect(model.locator('noscript p')).toBeVisible();
    await expect(model.locator('.notes p')).toHaveCount(2);
    await expect(model.locator('.notes')).toBeVisible();
  }
  await page.close();
});

test('the Turkish announcement and press guide use the same weekday',async({page})=>{
  for(const path of ['tr/gelismeler','tr/basin-odasi']){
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
