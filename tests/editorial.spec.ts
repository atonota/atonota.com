import {test, expect} from '@playwright/test';
import {open, pathOf} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  test('company details are immediately available in '+locale, async ({page})=>{
    await page.setViewportSize({width:320,height:780});
    await open(page,pathOf('pages','impressum',locale));
    const main=page.locator('main');
    await expect(main.locator('[data-company-lab], [data-choice]')).toHaveCount(0);
    await expect(main).not.toContainText(/unsplash|humans\.txt|github|ai\.txt|MIT licen|MIT lisans/i);
    await expect(main).toContainText('Başakşehir');
    expect((await main.innerText()).split('5050332467')).toHaveLength(2);
    for (const scale of ['100%', '200%']) {
      await page.evaluate(value=>document.documentElement.style.fontSize=value, scale);
      await page.evaluate(()=>document.fonts.ready);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
    await expect(page.locator('footer a[href="/'+pathOf('pages','terms',locale)+'"]').first()).toBeVisible();
  });
  test('draft is editable and addressed but never submitted by the site in '+locale,async({page})=>{
    await open(page,pathOf('pages','founders',locale));
    const form=page.locator('#founder-draft');
    const requests:string[]=[];
    page.on('request',req=>{if(req.method()==='POST')requests.push(req.url())});
    for(const [i,input] of (await form.locator('input,textarea').all()).entries()){
      await input.fill('Test '+i);
    }
    await form.locator('button[type=submit]').click();
    const preview=page.locator('#founder-preview');
    await expect(preview).toBeVisible();
    await expect(preview.locator('[data-mail]')).toHaveAttribute('href',/^mailto:.+body=.*Test%203/);
    await expect(preview.locator('#draft-check')).toBeVisible();
    await preview.locator('[data-edit]').click();
    await expect(form.locator('input').first()).toHaveValue('Test 0');
    expect(requests).toEqual([]);
  });
}

test('investment area reaches an editable founder draft without supplying a required answer', async ({page}) => {
  await open(page, 'tr/yatirim-alanlari/yapay-zeka-islemcileri');
  await page.locator('main a[href$="?focus=ai"]').first().click();
  const issue = page.locator('#answer-1');
  await expect(issue).toHaveValue(/Yapay zekâ işlemcileri/);
  await page.locator('#answer-0').fill('Deneme');
  await page.locator('#founder-draft button').click();
  await expect(issue).toBeFocused();
  await expect(page.locator('#error-1')).toContainText('Kimin hangi sorununu');
  await issue.fill('Yeni açıklama');
  await expect(issue).toHaveValue('Yeni açıklama');
  expect(page.url()).not.toContain('Deneme');
});
