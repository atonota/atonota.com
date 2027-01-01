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
}
