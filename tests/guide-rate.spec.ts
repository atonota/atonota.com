import { test, expect } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const results: Record<string, [string, string]> = {
  'tr-TR': ['İlk haftadaki 12 ekipten 3 tanesi ikinci hafta yine rapor paylaştı.', '3 ÷ 12 = %25'],
  'en-GB': ['3 of the 12 teams from week one shared a report again in week two.', '3 ÷ 12 = 25%'],
  'en-US': ['3 of the 12 teams from week one shared a report again in week two.', '3 ÷ 12 = 25%'],
  'de-DE': ['Von 12 Teams aus Woche eins haben 3 in Woche zwei wieder einen Bericht geteilt.', '3 ÷ 12 = 25 %'],
};
for (const locale of LOCALE_CODES) {
  test('the returning teams are told in one sentence in ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 780 });
    await open(page, pathOf('pages', 'metrics', locale));
    const lab = page.locator('[data-guide-lab]');
    await expect(lab.locator('h2')).not.toContainText('?');
    const height = async () => (await lab.boundingBox())!.height;
    const before = await height();
    const again = lab.locator('[name=count1]');
    await again.fill('3');
    await expect(lab.locator('#rate')).toHaveText(results[locale][0]);
    await expect(lab.locator('.sum')).toContainText(results[locale][1]);
    expect(await height()).toBe(before);
    // More teams than in week one: the message replaces the result and the sum is gone.
    await again.fill('20');
    await expect(lab.locator('#rate')).not.toContainText('20');
    await expect(lab.locator('.sum')).toBeHidden();
    expect(await height()).toBe(before);
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}
