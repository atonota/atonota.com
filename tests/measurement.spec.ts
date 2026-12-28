// Measurement after consent (owner's decision, 26 December 2026): Google Tag Manager loads GA4,
// Yandex Metrica and Microsoft Clarity. Before consent, or after a rejection, nothing leaves the
// site and no cookie is set. Every measurement host is stubbed or aborted: no test reaches it.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { BASE_URL } from '../playwright.config';
import { GTM_ID } from '../src/site.config.mjs';
import { CONSENT_KEY, PAGES, answerLanguage, blockTrackers, open, openFresh } from './helpers';

const origin = new URL(BASE_URL).origin;
const GTM_URL = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
const POLICY = { de: 'de/rechtliches/cookies', 'en-gb': 'en-gb/legal/cookies', tr: 'tr/yasal/cerezler' } as const;

const offSite = (requests: string[]) => requests.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'));
const track = (page: Page) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(r.url()));
  return requests;
};
// The dataLayer as plain arrays and objects: gtag() pushes an Arguments object.
const dataLayer = (page: Page) =>
  page.evaluate(() => ((window as any).dataLayer ?? null)?.map((e: any) => (Object.prototype.toString.call(e) === '[object Arguments]' ? Array.from(e) : e)) ?? null);
const consentCalls = (layer: any[]) => layer.filter((e) => Array.isArray(e) && e[0] === 'consent');
const gtmScripts = (page: Page) => page.locator('script[src*="googletagmanager.com"]').count();

test.beforeEach(async ({ context }) => blockTrackers(context));

test('the container ID is set in one place and has the GTM form', () => {
  expect(GTM_ID).toBe('GTM-KL4KT339');
});

test('undecided: no request off the site, no cookie, no tag manager, no dataLayer', async ({ page, context }) => {
  const requests = track(page);
  for (const path of ['de', 'en-gb/portfolio', 'tr/hakkimizda']) {
    await openFresh(page, path);
    await expect(page.locator('#consent')).toBeVisible();
    expect(await gtmScripts(page), path).toBe(0);
    expect(await dataLayer(page), path).toBeNull();
  }
  await page.waitForTimeout(600);
  expect(offSite(requests)).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('a choice stored before measurement existed counts as undecided: the banner asks again and nothing loads', async ({ page, context }) => {
  const requests = track(page);
  // Version 1 was stored while the site had no measurement, so it cannot cover these services.
  await page.addInitScript((key) => {
    if (!localStorage.getItem(key)) localStorage.setItem(key, JSON.stringify({ v: 1, analytics: true, marketing: true, date: '2026-12-01' }));
  }, CONSENT_KEY);
  await answerLanguage(page);
  await page.goto('de');
  await expect(page.locator('#consent')).toBeVisible();
  expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ analytics: false, marketing: false, decided: false });
  await page.waitForTimeout(600);
  expect(await gtmScripts(page)).toBe(0);
  expect(await dataLayer(page)).toBeNull();
  expect(offSite(requests)).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('rejected: no request off the site, no cookie and no tag manager on any page', async ({ page, context }) => {
  const requests = track(page);
  for (const path of PAGES.filter((_, i) => i % 9 === 0)) {
    await open(page, path);
    expect(await gtmScripts(page), path).toBe(0);
  }
  await page.waitForTimeout(600);
  expect(offSite(requests)).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('accept analytics only: consent default comes first, then the update; the tag manager loads once', async ({ page }) => {
  const requests = track(page);
  await openFresh(page, 'de');
  const banner = page.locator('#consent');
  await banner.getByRole('button', { name: 'Einstellungen', exact: true }).click();
  await banner.locator('label.switch', { has: page.locator('input[data-category="analytics"]') }).click();
  await banner.getByRole('button', { name: 'Auswahl speichern' }).click();
  await expect.poll(() => offSite(requests)).toEqual([GTM_URL]);
  expect(await gtmScripts(page)).toBe(1);
  expect(await page.locator('script[src*="googletagmanager.com"]').getAttribute('async')).not.toBeNull();

  const layer = await dataLayer(page);
  const calls = consentCalls(layer);
  expect(calls[0]).toEqual([
    'consent',
    'default',
    { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 },
  ]);
  expect(calls[1]).toEqual(['consent', 'update', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }]);
  const defaultAt = layer.findIndex((e: any) => Array.isArray(e) && e[1] === 'default');
  const updateAt = layer.findIndex((e: any) => Array.isArray(e) && e[1] === 'update');
  const eventAt = layer.findIndex((e: any) => e && e.event === 'consent_update');
  const startAt = layer.findIndex((e: any) => e && e.event === 'gtm.js');
  expect(defaultAt).toBeLessThan(updateAt);
  expect(updateAt).toBeLessThan(eventAt);
  expect(eventAt).toBeLessThan(startAt);
  expect(layer[eventAt]).toEqual({ event: 'consent_update', consent_analytics: true, consent_marketing: false });

  // A later page of a returning visitor loads the tag manager from the stored choice.
  await page.goto('de/portfolio');
  await expect.poll(() => offSite(requests).filter((u) => u === GTM_URL).length).toBe(2);
  expect(consentCalls(await dataLayer(page))[1][2]).toMatchObject({ analytics_storage: 'granted', ad_storage: 'denied' });
});

test('accept then reject: a denied update, no second load and the measurement cookies are removed', async ({ page, context }) => {
  const requests = track(page);
  await openFresh(page, 'en-gb');
  await page.locator('#consent').getByRole('button', { name: 'Accept all' }).click();
  await expect.poll(() => offSite(requests)).toEqual([GTM_URL]);
  expect(consentCalls(await dataLayer(page))[1][2]).toEqual({ analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });

  // Stand-ins for cookies the services would set on this site.
  await page.evaluate(() => {
    for (const name of ['_ga', '_ga_TEST123', '_gid', '_ym_uid', '_ym_d', '_clck', '_clsk']) document.cookie = `${name}=1; path=/; max-age=3600`;
    document.cookie = 'keep_me=1; path=/; max-age=3600';
  });
  await expect.poll(async () => (await context.cookies()).length).toBe(8);

  await page.locator('footer').getByRole('button', { name: 'Cookie settings' }).click();
  await page.locator('#consent').getByRole('button', { name: 'Reject all' }).click();
  await expect(page.locator('#consent')).toBeHidden();
  const layer = await dataLayer(page);
  const calls = consentCalls(layer);
  expect(calls.filter((c) => c[1] === 'default')).toHaveLength(1);
  expect(calls.at(-1)).toEqual(['consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }]);
  expect(layer.at(-1)).toEqual({ event: 'consent_update', consent_analytics: false, consent_marketing: false });
  expect(await gtmScripts(page)).toBe(1);
  await page.waitForTimeout(300);
  expect(offSite(requests)).toEqual([GTM_URL]);
  expect((await context.cookies()).map((c) => c.name)).toEqual(['keep_me']);

  // The next page loads nothing.
  await page.goto('en-gb/portfolio');
  await page.waitForTimeout(300);
  expect(offSite(requests)).toEqual([GTM_URL]);
  expect(await page.evaluate((key) => JSON.parse(localStorage.getItem(key) ?? 'null'), CONSENT_KEY)).toMatchObject({ analytics: false, marketing: false });
});

test('the cookie policy lists GA4, Yandex Metrica and Microsoft Clarity in every language and no unused service', async ({ page }) => {
  for (const path of Object.values(POLICY)) {
    await open(page, path);
    const tables = await page.locator('main table').allInnerTexts();
    const cells = tables.join('\n');
    for (const name of ['_ga', '_ym_uid', '_ym_d', '_ym_isad', '_ym_visorc', '_clck', '_clsk']) expect(cells, `${path}: ${name}`).toContain(name);
    const text = await page.locator('main').innerText();
    for (const name of ['Google Analytics 4', 'Yandex Metrica', 'Microsoft Clarity', 'Google Tag Manager']) expect(text, `${path}: ${name}`).toContain(name);
    for (const name of [/Criteo/, /AdRoll/, /Taboola/, /\bMeta\b/, /_fbp/]) expect(text, `${path}: ${name}`).not.toMatch(name);
  }
  // GA4 keeps event data for 14 months (the property's setting); both legal pages say so.
  const RETENTION = { de: [/14 Monate/, /\b2 Monate/], 'en-gb': [/14 months/, /\b2 months/], tr: [/14 ay/, /\b2 ay/] } as const;
  const PRIVACY = { de: 'de/rechtliches/datenschutz', 'en-gb': 'en-gb/legal/privacy', tr: 'tr/yasal/gizlilik' } as const;
  for (const [key, [now, old]] of Object.entries(RETENTION)) {
    for (const path of [POLICY[key as keyof typeof POLICY], PRIVACY[key as keyof typeof PRIVACY]]) {
      await open(page, path);
      const text = await page.locator('main').innerText();
      expect(text, `${path}: 14 months`).toMatch(now);
      expect(text, `${path}: no 2 months`).not.toMatch(old);
    }
  }
  const record = parse(readFileSync('src/content/pages/cookies.yaml', 'utf8'));
  const ids = record.sections.map((s: any) => s.id);
  for (const id of ['google', 'google-cookies', 'yandex', 'yandex-cookies', 'clarity', 'clarity-cookies']) {
    expect(ids, id).toContain(id);
    expect(record.sections.find((s: any) => s.id === id).demo, `${id} is real, not demo`).toBeFalsy();
  }
  for (const id of ['meta', 'criteo', 'adroll', 'taboola']) expect(ids).not.toContain(id);
});
