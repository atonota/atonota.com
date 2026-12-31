import { test, expect } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { SITE_BASE } from '../src/site.config.mjs';
import { reviews } from '../src/data/market-reviews';
import { costs } from '../src/data/market-costs';

test('Review content covers the same translated pages as its cost examples', () => {
  expect(Object.keys(costs).sort()).toEqual(Object.keys(reviews).sort());
  const sectors = new Set<string>();
  for (const [id, review] of Object.entries(reviews)) {
    const model = costs[id];
    expect(review.stages).toHaveLength(3);
    for (const locale of LOCALE_CODES) {
      expect(pathOf('pages', id, locale)).toBeTruthy();
    }
    const localized = [
      review.question, review.capital, review.risk, model.unit, model.idea, model.setting, model.delay,
      ...review.stages.flatMap(stage => [stage.titles, stage.texts]),
      ...review.applications.map(application => application.scenario),
    ];
    expect(localized.every(row => row.length === 3 && row.every(entry => entry.trim()))).toBe(true);
    expect(model.cost / model.planned).toBeLessThan(model.base / model.count);
    expect(model.cost / model.limited).toBeGreaterThan(model.base / model.count);
    for (const {sector} of review.applications) sectors.add(sector);
  }
  expect([...sectors].sort()).toEqual(Object.keys(reviews).filter(id => id.startsWith('industry_')).sort());
});

for (const locale of LOCALE_CODES) {
  test('Sector and investment field connect both ways in ' + locale, async ({page}) => {
    await page.setViewportSize({width:320,height:780});
    const focus = pathOf('pages', 'focus_ai', locale);
    const sector = pathOf('pages', 'industry_retail', locale);
    await open(page, focus);
    const item = page.locator('[data-market] details').nth(1);
    await item.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(item).toHaveAttribute('open', '');
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await expect(page.locator('[data-market] a[href="'+SITE_BASE+'/'+sector+'"]')).toHaveCount(1);
    const model = page.locator('[data-cost-model]');
    await model.getByRole('radio').first().focus();
    await page.keyboard.press('ArrowDown');
    await expect(model.getByRole('radio').last()).toBeChecked();
    await expect(model.locator('[data-cost-result]:visible')).toHaveCount(1);
    await expect(model.locator('[data-cost-result]:visible')).toHaveAttribute('data-cost-result','limited');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await open(page, sector);
    await expect(page.locator('[data-market] a[href="'+SITE_BASE+'/'+focus+'"]')).toHaveCount(1);
  });
}
