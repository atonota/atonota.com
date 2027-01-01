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
      review.question, review.capital, review.risk, model.idea,
      model.now, model.next, model.withNext, model.one, model.many, model.period,
      model.yields, model.story, model.counted, model.drop,
      ...review.stages.flatMap(stage => [stage.titles, stage.texts]),
      ...review.applications.map(application => application.scenario),
    ];
    expect(localized.every(row => row.length === 3 && row.every(entry => entry.trim())), id).toBe(true);
    for (const row of [model.story, model.counted, model.drop]) {
      expect(row.every(entry => /^\p{Lu}.*[.]$/u.test(entry)), id).toBe(true);
    }
    // The component puts the count in place of this mark once.
    expect(model.yields.every(entry => entry.split('{n}').length === 2), id).toBe(true);
    const prose = [model.story, model.counted, model.drop, model.idea, review.question, review.capital, review.risk,
      ...review.stages.map(stage => stage.texts), ...review.applications.map(application => application.scenario)];
    for (const sentence of prose.flatMap(row => row[0].split(/(?<=[.?])\s/))) {
      expect(sentence.split(/\s+/).length, sentence).toBeLessThanOrEqual(15);
    }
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

// Written out by hand, so a wrong division or a broken sentence in the component cannot pass.
const answers = [
  { id: 'focus_ai', locale: 'tr-TR', title: 'Bir yanıt için ödenen para', option: ['400 €', '8.000 yanıt'],
    planned: ['Yeni sunucu düzeniyle bir yanıt daha ucuza geliyor.', 'Bir yanıt 0,05 € yerine 0,04 € tutuyor. Fark 0,01 €, yani %20.'],
    limited: ['Yeni sunucu düzeniyle bir yanıt daha pahalıya geliyor.', 'Bir yanıt 0,05 € yerine 0,06 € tutuyor. Fark 0,01 €, yani %20.'],
    minimum: 'Yeni sunucu düzeniyle en az 10.800 yanıt gerekir. Sayı bunun altında kalırsa bir yanıt daha pahalıya gelir.' },
  { id: 'industry_logistics', locale: 'tr-TR', title: 'Bir teslimat için ödenen para', option: ['1.200 €', '240 sipariş'],
    planned: ['Yeni dağıtım planıyla bir teslimat daha ucuza geliyor.', 'Bir teslimat 5 € yerine 4,25 € tutuyor. Fark 0,75 €, yani %15.'],
    limited: ['Yeni dağıtım planıyla bir teslimat daha pahalıya geliyor.', 'Bir teslimat 5 € yerine 6 € tutuyor. Fark 1 €, yani %20.'],
    minimum: 'Yeni dağıtım planıyla en az 306 teslimat gerekir. Sayı bunun altında kalırsa bir teslimat daha pahalıya gelir.' },
  { id: 'industry_logistics', locale: 'en-GB', title: 'What one delivery costs', option: ['€1,200', '240 orders'],
    planned: ['With the new delivery plan, one delivery costs less.', 'The cost is €4.25 instead of €5. That is €0.75 less, or 15%.'],
    limited: ['With the new delivery plan, one delivery costs more.', 'The cost is €6 instead of €5. That is €1 more, or 20%.'],
    minimum: 'With the new delivery plan, at least 306 deliveries are needed. With fewer, one delivery costs more.' },
  { id: 'focus_centres', locale: 'en-US', title: 'What one occupied rack costs', option: ['€90,000', '60 racks'],
    planned: ['With the new hall layout, one occupied rack costs less.', 'The cost is €1,120 instead of €1,500. That is €380 less, or about 25%.'],
    limited: ['With the new hall layout, one occupied rack costs more.', 'The cost is €1,600 instead of €1,500. That is €100 more, or about 7%.'],
    minimum: 'With the new hall layout, at least 75 occupied racks are needed. With fewer, one occupied rack costs more.' },
  { id: 'focus_chips', locale: 'de-DE', title: 'Was ein Chip kostet', option: ['12.000 €', '600 Chips'],
    planned: ['Mit dem neuen Prüfdienst kostet ein Chip weniger.', 'Die Kosten betragen 16 € statt 20 €. Das sind 4 € weniger, also 20 %.'],
    limited: ['Mit dem neuen Prüfdienst kostet ein Chip mehr.', 'Die Kosten betragen 22,50 € statt 20 €. Das sind 2,50 € mehr, also etwa 13 %.'],
    minimum: 'Mit dem neuen Prüfdienst sind mindestens 720 Chips nötig. Bei weniger kostet ein Chip mehr.' },
];
for (const { id, locale, title, option, planned, limited, minimum } of answers) {
  test(`The cost example says which option costs less: ${id} in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 780 });
    await open(page, pathOf('pages', id, locale));
    const model = page.locator('[data-cost-model]');
    const shown = model.locator('[data-cost-result]:visible');
    for (const part of option) await expect(model.locator('[data-cost-option="now"]')).toContainText(part);
    // The owner's rule of 1 January 2027: a box shows its result and asks nothing.
    expect(await model.evaluate(el => el.textContent)).not.toContain('?');
    await expect(model.locator('h3')).toHaveText(title);
    // Only the two options keep a small heading of their own.
    await expect(model.locator('h4')).toHaveCount(2);
    await expect(shown).toHaveCount(1);
    for (const part of planned) await expect(shown).toContainText(part);
    await expect(model.locator('.minimum')).toContainText(minimum);
    const box = model.locator('.experiment');
    const before = (await box.boundingBox())!.height;
    await model.getByRole('radio').last().check();
    await expect(shown).toHaveCount(1);
    for (const part of limited) await expect(shown).toContainText(part);
    await expect(model.locator('.minimum')).toContainText(minimum);
    expect((await box.boundingBox())!.height).toBe(before);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

test('The result stands beside the choice on a wide screen and below it on a narrow one', async ({ page }) => {
  await open(page, pathOf('pages', 'focus_ai', 'tr-TR'));
  const choice = page.locator('[data-cost-model] fieldset');
  const result = page.locator('[data-cost-model] .result');
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    const [a, b] = [(await choice.boundingBox())!, (await result.boundingBox())!];
    if (width > 1000) expect(b.x).toBeGreaterThanOrEqual(a.x + a.width);
    else expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
  }
});

test('The smallest sufficient number holds for every cost example', () => {
  for (const [id, { base, count, cost, planned, limited }] of Object.entries(costs)) {
    const threshold = Math.ceil(cost * count / base);
    expect(cost / threshold, id).toBeLessThanOrEqual(base / count);
    expect(cost / (threshold - 1), id).toBeGreaterThan(base / count);
    expect(limited, id).toBeLessThan(threshold);
    expect(planned, id).toBeGreaterThanOrEqual(threshold);
  }
});
