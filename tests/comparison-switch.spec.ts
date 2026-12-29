import {test, expect} from '@playwright/test';
import {open,pathOf} from './helpers';
import {LOCALE_CODES} from '../src/lib/registry.mjs';

for (const locale of LOCALE_CODES) {
  for (const id of ['approach','cases']) {
    test('comparison help, switch and reset on '+id+' '+locale,async({page})=>{
      await page.setViewportSize({width:393,height:860});
      await open(page,pathOf('pages',id,locale));
      const lab=page.locator('[data-company-lab]');
      const sw=lab.getByRole('switch');
      const info=lab.locator('[data-difference-info]');
      await expect(sw).toHaveAttribute('aria-checked','false');
      await expect(sw).toHaveAccessibleName(/.+/);
      await expect(info).toHaveAccessibleName(/.+/);
      await info.click();
      await expect(info).toHaveAttribute('aria-expanded','true');
      const help=page.locator('#'+await info.getAttribute('aria-controls'));
      await expect(help).toBeVisible();
      await expect(help).toHaveText(/.{20,}/);
      await page.keyboard.press('Escape');
      await expect(help).toBeHidden();
      await expect(sw).toHaveAttribute('aria-checked','false');
      const active=lab.locator('[data-pane]:not([inert]) [data-body]');
      await expect(active).toBeVisible();
      await sw.focus();
      await page.keyboard.press('Space');
      await expect(sw).toHaveAttribute('aria-checked','true');
      await expect(active).toBeHidden();
      await lab.locator('[data-choice]').nth(1).click();
      await expect(active).toBeHidden();
      await lab.locator('[data-reset]').click();
      await expect(sw).toHaveAttribute('aria-checked','false');
      await expect(active).toBeVisible();
      await page.setViewportSize({width:320,height:780});
      await page.evaluate(()=>document.documentElement.style.fontSize='200%');
      await info.click();
      await expect(help).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  }
}
