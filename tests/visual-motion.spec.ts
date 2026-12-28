import {test, expect} from '@playwright/test';
import {open} from './helpers';

test('peaks, live branch selection and reduced motion',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await open(page,'tr');
  await expect(page.locator('.peak a')).toHaveCount(3);
  const map=page.locator('.holding-overview .map');
  const buttons=map.locator('button[data-branch]');
  await expect(buttons).toHaveCount(8);
  const count=map.locator('strong').first();
  await expect(count).toHaveText('73');
  await buttons.first().focus();
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('18');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('73');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('main [data-depth]').first()).toHaveCSS('translate','none');
});
test('product orbit scrolls with the page and stops on request',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await open(page,'tr/portfoy/crm');
  const ring=page.locator('.orbits [data-depth]').first();
  await expect.poll(()=>ring.evaluate(e=>e.style.getPropertyValue('--depth-y'))).not.toBe('');
  const before=await ring.evaluate(e=>getComputedStyle(e).translate);
  await page.evaluate(()=>window.scrollBy({top:200,behavior:'instant'}));
  await expect.poll(()=>ring.evaluate(e=>getComputedStyle(e).translate)).not.toBe(before);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(ring).toHaveCSS('translate','none');
});
test('graphic title persists across aspect ratios until reset',async({page})=>{
  await page.setViewportSize({width:320,height:740});
  await open(page,'tr/portfoy/graphic-design');
  const input=page.locator('product-lab input[data-cell]').first();
  const original=await input.inputValue();
  const title='Kurumsal teknoloji ve yatırımlar';
  await input.fill(title);
  for(const n of [1,0]){
    const choice=page.locator('product-lab [data-choice="'+n+'"]');
    await choice.focus();
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue(title);
    await expect(page.locator('product-lab [data-frame]:visible')).toContainText(title);
  }
  await page.locator('[data-reset-example]').click();
  await expect(input).toHaveValue(original);
});
test('subject preview indicates truncation',async({page})=>{
  await open(page,'tr/portfoy/email-marketing');
  const input=page.locator('product-lab input[data-cell="1"]');
  await input.fill('Yeni eğitim takvimi ve ayrıntılı kayıt bilgileri');
  await expect(page.locator('[data-frame]:visible [data-cut]')).toBeVisible();
  await input.fill('Yeni takvim');
  await expect(page.locator('[data-frame]:visible [data-cut]')).toBeHidden();
});
