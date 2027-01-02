import {test, expect} from '@playwright/test';
import {open,tabKeys} from './helpers';
import {cases} from '../src/data/product-cases/index.mjs';

test('peaks, live branch selection and reduced motion',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await open(page,'tr');
  await expect(page.locator('.peak a')).toHaveCount(3);
  const map=page.locator('[data-focus-orbit] .orbit');
  const buttons=map.locator('button[data-count]');
  await expect(buttons).toHaveCount(5);
  const count=map.locator('strong').first();
  await expect(count).toHaveText('15');
  await buttons.first().focus();
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('3');
  await page.keyboard.press('Enter');
  await expect(count).toHaveText('15');
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(page.locator('main [data-depth]').first()).toHaveCSS('translate','none');
});
test('product orbit scrolls with the page and stops on request',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await open(page,'tr/urunler/crm');
  const ring=page.locator('.orbits [data-depth]:not([data-depth="0"])').first();
  await expect.poll(()=>ring.evaluate(e=>e.style.getPropertyValue('--depth-y'))).not.toBe('');
  const fixed=page.locator('.orbits [data-depth="0"]').first();
  const initial=await fixed.evaluate(e=>getComputedStyle(e).translate);
  const before=await ring.evaluate(e=>getComputedStyle(e).translate);
  await page.evaluate(()=>window.scrollBy({top:200,behavior:'instant'}));
  await expect.poll(()=>ring.evaluate(e=>getComputedStyle(e).translate)).not.toBe(before);
  await expect(fixed).toHaveCSS("translate",initial);
  await page.emulateMedia({reducedMotion:'reduce'});
  await expect(ring).toHaveCSS('translate','none');
});
test('graphic title persists across aspect ratios until reset',async({page})=>{
  await page.setViewportSize({width:320,height:740});
  await open(page,'tr/urunler/grafik-tasarim');
  const input=page.locator('product-lab input[data-cell]').first();
  const original=await input.inputValue();
  const title='Kurumsal teknoloji ve yatırımlar';
  await input.fill(title);
  await expect(page.locator('product-lab').getByRole('status')).toHaveText('Aşağıdaki örnek şimdi sizin metninizi gösteriyor.');
  for(const n of [1,0]){
    const choice=page.locator('product-lab [data-choice="'+n+'"]');
    await choice.focus();
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue(title);
    await expect(page.locator('product-lab [data-frame]:visible')).toContainText(title);
    // The typed title stays, and the result tells what the chosen shape changes.
    await expect(page.locator('product-lab').getByRole('status')).toHaveText(cases['graphic-design']['tr-TR'].results[n]);
  }
  await page.locator('[data-reset-example]').click();
  await expect(input).toHaveValue(original);
});
test('subject preview indicates truncation',async({page})=>{
  await open(page,'tr/urunler/e-posta-pazarlama');
  const input=page.locator('product-lab input[data-cell="1"]');
  await input.fill('Yeni eğitim takvimi ve ayrıntılı kayıt bilgileri');
  await expect(page.locator('[data-frame]:visible [data-cut]')).toBeVisible();
  await input.fill('Yeni takvim');
  await expect(page.locator('[data-frame]:visible [data-cut]')).toBeHidden();
});
for(const slug of ['web-icerik-yonetimi','e-posta-pazarlama']){
  test('missing editorial fields give visible feedback '+slug,async({page})=>{
    await open(page,'tr/urunler/'+slug);
    const lab=page.locator('product-lab');
    await lab.locator('[data-choice="1"]').click();
    const frame=lab.locator('[data-frame]:visible');
    await expect(frame).toContainText('Görsel açıklaması eksik.');
    if(slug==='web-content')await expect(frame).toContainText('Bağlantı eksik.');
    await lab.locator('[data-cell]').last().fill('Güncel ürün kataloğu');
    await expect(frame).not.toContainText('Görsel açıklaması eksik.');
  });
}
test('scene icons remain within their nodes',async({page})=>{
  await page.setViewportSize({width:393,height:852});
  await open(page,'tr/is-ortaklari');
  const icons=page.locator('.scene .symbol');
  await expect(icons.first()).toBeVisible();
  expect(await icons.evaluateAll(list=>list.every(icon=>icon.getBoundingClientRect().width<32))).toBe(true);
});
test('a press near the edge leaves the control in place',async({page})=>{
  await open(page,'tr/urunler/crm');
  const button=page.locator('product-lab button[data-choice="1"]');
  await button.scrollIntoViewIfNeeded();
  const box=(await button.boundingBox())!;
  await page.mouse.move(box.x+1,box.y+box.height/2);
  await page.mouse.down();
  await page.waitForTimeout(320);
  expect(await button.boundingBox()).toEqual(box);
  await page.mouse.up();
  await expect(button).toHaveAttribute('aria-pressed','true');
});
test('the keyboard focus bar stays visible throughout a Space press',async({page,browserName})=>{
  const keys=tabKeys(browserName);
  await page.setViewportSize({width:320,height:740});
  await open(page,'tr/urunler/crm');
  await page.evaluate(()=>document.documentElement.style.fontSize='200%');
  const controls=page.locator('product-lab button[data-choice]');
  await controls.first().focus();
  await page.keyboard.press(keys.next);
  const next=controls.nth(1);
  await expect(next).toBeFocused();
  const bar=()=>next.evaluate(el=>getComputedStyle(el).boxShadow);
  const marker=await bar();
  await expect(next).toHaveCSS('transition-property', /^(none|color)$/);
  expect(marker).toContain('0px -3px 0px 0px inset');
  const bounds=await next.boundingBox();
  await page.keyboard.down('Space');
  await page.waitForTimeout(210);
  expect(await bar()).toEqual(marker);
  expect(await next.boundingBox()).toEqual(bounds);
  await page.keyboard.up('Space');
  await expect(next).toHaveAttribute('aria-pressed','true');
  expect(await bar()).toContain('0px -3px 0px 0px inset');
  await page.keyboard.press(keys.prev);
  await expect(controls.first()).toBeFocused();
});

test('investment comparison can be cleared without moving the next section', async ({page})=>{
  await page.setViewportSize({width:320,height:780});
  await open(page,'tr/yatirim-alanlari');
  const box=page.locator('[data-focus-pairs]');
  const choices=box.locator('button[aria-controls]');
  const height=()=>box.evaluate(el=>el.getBoundingClientRect().height);
  await expect(choices.first()).toHaveAttribute("aria-pressed","true");
  const initial=await height();
  await choices.first().click();
  await expect(box.locator("[data-clear]")).toBeDisabled();
  expect(await height()).toBe(initial);
  for(const choice of await choices.all()){
    await choice.click();
    await expect(choice).toHaveAttribute("aria-pressed","true");
    expect(await height()).toBe(initial);
    await box.locator('[data-clear]').click();
    await expect(box.locator('[aria-pressed=true]')).toHaveCount(0);
    expect(await height()).toBe(initial);
  }
  await choices.first().click();
  await expect(choices.first()).toHaveAttribute('aria-pressed','true');
});
