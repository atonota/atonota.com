import { test, expect } from '@playwright/test';
import { blockTrackers } from './helpers';

const LAWS = { 'Europe/Istanbul': 'KVKK', 'Europe/Berlin': 'GDPR', 'Europe/London': 'UK GDPR', 'America/Los_Angeles': 'CCPA', 'Asia/Kolkata': 'DPDP' } as const;
for (const [timezoneId, law] of Object.entries(LAWS)) {
  test(`the privacy notice follows the place: ${timezoneId}`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, timezoneId, viewport: { width: 320, height: 800 }, locale: 'tr-TR' });
    await blockTrackers(context);
    const page = await context.newPage();
    await page.goto('/tr/yasal/gizlilik');
    const shown = page.locator('[data-action^="place-"]:visible');
    await expect(shown).toHaveCount(1);
    await expect(shown).toContainText(law);
    await expect(page.locator('[data-action="measure-off"]')).toBeVisible();
    await page.locator('input[name="privacy-place"][value="india"]').check({ force: true });
    await expect(shown).toContainText('DPDP');
    // The place is neither stored nor sent.
    expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toMatch(/india|place/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await context.close();
  });
}

test('an opt-out signal: no question, nothing loads; the visitor can still decide', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, timezoneId: 'America/Los_Angeles', locale: 'en-US' });
  await blockTrackers(context);
  await context.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }));
  const page = await context.newPage();
  await page.goto('/en-us/legal/privacy');
  await expect(page.locator('[data-action="signal-california"]')).toBeVisible();
  await expect(page.locator('#consent')).toBeHidden();
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
  await page.locator('button[data-consent-open]').click();
  await page.locator('#consent [data-consent-action="accept"]').click();
  await expect(page.locator('[data-action="signal-overruled"]')).toBeVisible();
  await expect(page.locator('[data-action="signal-california"]')).toBeHidden();
  await page.reload();
  await expect(page.locator('[data-action="signal-overruled"]')).toBeVisible();
  await context.close();
});

test('without JavaScript every place can be read', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/tr/yasal/gizlilik');
  await expect(page.locator('[data-action^="place-"]:visible')).toHaveCount(6);
  await page.close();
});

test('the product facts stand in the page and feed the comparison', async ({ browser, baseURL, request }) => {
  const html = await (await request.get('/tr/urun-durumu')).text();
  expect((html.match(/data-facts="/g) ?? []).length).toBeGreaterThanOrEqual(75);
  const page = await browser.newPage({ baseURL, viewport: { width: 320, height: 800 }, locale: 'tr-TR' });
  await page.goto('/tr/urun-durumu?compare=crm,erp');
  const who = page.locator('[data-compare-table] [data-row="who"]');
  const fact = page.locator('[data-facts="crm"] [data-fact="who"] dd').first();
  await expect(who).toContainText((await fact.locator('span').textContent())!);
  await page.close();
});

test('consent from before the signal no longer counts; a withdrawal is said in plain words', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: 'tr-TR', timezoneId: 'Europe/Istanbul' });
  await blockTrackers(context);
  const page = await context.newPage();
  await page.goto('/tr/yasal/gizlilik');
  await page.locator('#consent [data-consent-action="accept"]').click();
  await expect(page.locator('[data-action="measure-on"]')).toBeVisible();
  await context.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }));
  await page.reload();
  await expect(page.locator('[data-action="signal-kept"]')).toBeVisible();
  // The old consent is gone for good, also when the signal is switched off later.
  expect(await page.evaluate(() => localStorage.getItem('atonota-consent'))).toBeNull();
  expect(await page.evaluate(() => 'dataLayer' in window)).toBe(false);
  await page.locator('button[data-consent-open]').click();
  await page.locator('#consent [data-consent-action="accept"]').click();
  await page.locator('button[data-consent-open]').click();
  await page.locator('#consent [data-consent-action="reject"]').click();
  await expect(page.locator('[data-action="withdrawn"]')).toBeVisible();
  await expect(page.locator('[data-action="measure-off"]')).toBeHidden();
  await context.close();
});
