// The idpass product page: its name, its old addresses, the worked example and the detailed sections.
import { expect, test, type Page } from '@playwright/test';
import { open, pageOverflow, smallText } from './helpers';

const PAGES = { 'de/portfolio': 'de', 'en-gb/portfolio': 'en-GB', 'en-us/portfolio': 'en-US', 'tr/portfoy': 'tr' } as const;
const SECTIONS = ['people', 'sign-in', 'recovery', 'second-step', 'devices', 'organisation', 'roles', 'deletion', 'records', 'backup', 'developers', 'licence', 'status', 'limits'];
const TR = 'tr/portfoy/idpass';
const flow = (page: Page) => page.locator('[data-idpass-flow]');
const next = (page: Page) => flow(page).getByRole('button', { name: 'Sonraki adım', exact: true });

for (const folder of Object.keys(PAGES)) {
  test(`${folder}/idp-pass leads to the new address and stays out of the index`, async ({ request }) => {
    const old = await request.get(`${folder}/idp-pass`);
    expect(old.status()).toBe(200);
    const html = await old.text();
    expect(html).toMatch(new RegExp(`<meta http-equiv="refresh" content="0; url=/${folder}/idpass"`));
    expect(html).toContain(`<link rel="canonical" href="https://atonota.com/${folder}/idpass"`);
    // No noindex: it would block the old address instead of passing it on.
    expect(html).not.toMatch(/<meta name="(robots|googlebot)" content="[^"]*noindex/);
    expect(html).toContain(`href="/${folder}/idpass"`);
    // The text speaks about a page, not about a job advert.
    expect(html).not.toMatch(/Stellenanzeige|job advert|iş ilanı/i);
    const sitemap = await (await request.get('sitemap.xml')).text();
    expect(sitemap).toContain(`https://atonota.com/${folder}/idpass<`);
    expect(sitemap).not.toContain('idp-pass');
  });

  test(`${folder}/idpass is detailed, names the product idpass and asks nothing`, async ({ page }) => {
    await open(page, `${folder}/idpass`);
    await expect(page).toHaveTitle(/idpass/);
    await expect(page.locator('h1')).toHaveText('idpass');
    const text = (await page.locator('body').innerText()) + (await page.title());
    expect(text).not.toMatch(/idp[ -]pass/i);
    for (const id of SECTIONS) await expect(page.locator(`main h2#${id}`), id).toBeVisible();
    // Headings, labels and sentences of the whole page are statements.
    expect(await page.locator('main').innerText()).not.toContain('?');
    expect(await page.locator('main a[href*="idp-pass"]').count()).toBe(0);
  });
}

test('without JavaScript every step, both outcomes and every section can be read', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(TR);
  await expect(flow(page).locator('[data-stop]')).toHaveCount(3);
  for (const part of await flow(page).locator('[data-stop], [data-outcome]').all()) await expect(part).toBeVisible();
  // Controls that need a script are not shown.
  for (const control of await flow(page).locator('button, input').all()) await expect(control).toBeHidden();
  for (const id of SECTIONS) await expect(page.locator(`main h2#${id}`)).toBeVisible();
  await context.close();
});

test('the visitor walks through the example, decides and sees what follows', async ({ page }) => {
  await open(page, TR);
  const stops = flow(page).locator('[data-stop]');
  await expect(stops.nth(0)).toBeVisible();
  await expect(stops.nth(1)).toBeHidden();
  await expect(flow(page).getByRole('button', { name: 'Önceki adım', exact: true })).toBeHidden();
  await next(page).click();
  await expect(stops.nth(0)).toBeHidden();
  await expect(stops.nth(1)).toBeVisible();
  await expect(flow(page).locator('[aria-current="step"]')).toHaveText(/İkinci adım/);
  await next(page).click();
  await expect(stops.nth(2)).toBeVisible();
  await expect(next(page)).toBeHidden();
  // Nothing is chosen for the visitor.
  const radios = flow(page).getByRole('radio');
  await expect(radios).toHaveCount(2);
  for (const radio of await radios.all()) await expect(radio).not.toBeChecked();
  const outcomes = flow(page).locator('[data-outcome]');
  for (const o of await outcomes.all()) await expect(o).toBeHidden();
  await flow(page).getByText('Rastgele kod dener', { exact: true }).first().click();
  await expect(outcomes.nth(1)).toBeVisible();
  await expect(outcomes.nth(1)).toContainText('5 dakika');
  await expect(outcomes.nth(0)).toBeHidden();
  await flow(page).getByText('Kurtarma kodu yazar', { exact: true }).first().click();
  await expect(outcomes.nth(0)).toBeVisible();
  await expect(outcomes.nth(0)).toContainText('11');
  await expect(outcomes.nth(1)).toBeHidden();
  await flow(page).getByRole('button', { name: 'Baştan başlayın', exact: true }).click();
  await expect(stops.nth(0)).toBeVisible();
  for (const radio of await radios.all()) await expect(radio).not.toBeChecked();
});

test('the example works with the keyboard and never loses the focus', async ({ page }) => {
  await open(page, TR);
  await next(page).focus();
  await page.keyboard.press('Enter');
  await expect(next(page)).toBeFocused();
  await expect(flow(page).getByRole('status')).toContainText('İkinci adım');
  await page.keyboard.press('Enter');
  // The button has gone: the focus stands on the decision.
  await expect(flow(page).locator('[data-stop="2"] h3').first()).toBeFocused();
  await flow(page).getByRole('radio').first().focus();
  await page.keyboard.press('Space');
  await expect(flow(page).locator('[data-outcome="0"]')).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await expect(flow(page).getByRole('radio').nth(1)).toBeFocused();
  await expect(flow(page).locator('[data-outcome="1"]')).toBeVisible();
  await flow(page).getByRole('button', { name: 'Baştan başlayın', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(flow(page).locator('[data-stop="0"] h3')).toBeFocused();
});

for (const width of [320, 1366]) {
  test(`the chosen background slides inside one frame and moves nothing else at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, TR);
    await next(page).click();
    await next(page).click();
    const frame = flow(page).locator('[data-decision]');
    const labels = frame.locator('label');
    // The first choice moves neither answer, so a second tap on the same place cannot hit the other one.
    const tops = () => labels.evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top + scrollY)));
    const untouched = await tops();
    const settled = () => frame.evaluate(async (el) => {
      const thumb = el.querySelector('[data-thumb]')!;
      thumb.getBoundingClientRect();
      await Promise.all(thumb.getAnimations().map((move) => move.finished));
    });
    await labels.nth(0).click();
    await settled();
    expect(await tops()).toEqual(untouched);
    const place = () => frame.evaluate((el) => {
      const r = el.querySelector('[data-thumb]')!.getBoundingClientRect(), f = el.getBoundingClientRect();
      return { x: r.x - f.x, y: r.y - f.y, w: r.width, h: r.height };
    });
    const sizes = () => labels.evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return [r.x, r.width, r.height]; }));
    const from = await place();
    const before = await sizes();
    // The movement is stopped halfway, so the check does not depend on how many frames a busy machine draws.
    const halfway = await frame.evaluate((el) => {
      const thumb = el.querySelector('[data-thumb]')!;
      (el.querySelectorAll('input')[1] as HTMLInputElement).click();
      thumb.getBoundingClientRect();
      const moves = thumb.getAnimations();
      for (const move of moves) { move.pause(); move.currentTime = Number(move.effect!.getComputedTiming().duration) / 2; }
      const r = thumb.getBoundingClientRect(), f = el.getBoundingClientRect();
      for (const move of moves) move.play();
      return r.x - f.x + r.y - f.y;
    });
    await settled();
    const to = await place();
    const a = from.x + from.y, b = to.x + to.y;
    expect(Math.abs(b - a)).toBeGreaterThan(30);
    expect(halfway, 'the background is seen between both places').toBeGreaterThan(a + 3);
    expect(halfway, 'the background is seen between both places').toBeLessThan(b - 3);
    expect(await sizes()).toEqual(before);
    // The background lies under the chosen label, and the frame holds both.
    const label = await labels.nth(1).evaluate((el) => { const r = el.getBoundingClientRect(), f = el.closest('[data-decision]')!.getBoundingClientRect(); return { x: r.x - f.x, y: r.y - f.y, w: r.width, h: r.height }; });
    for (const k of ['x', 'y', 'w', 'h'] as const) expect(Math.abs(label[k] - to[k]), k).toBeLessThanOrEqual(1);
  });
}

for (const width of [320, 360, 390, 768, 1366]) {
  test(`nothing overflows and no text is small at ${width}, with the example open at its end`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const path of [TR, 'de/portfolio/idpass']) {
      await open(page, path);
      for (let i = 0; i < 2; i += 1) await flow(page).locator('[data-next]').click();
      await flow(page).locator('[data-decision] label').nth(1).click();
      expect(await pageOverflow(page), path).toBeLessThanOrEqual(0);
      expect(await smallText(page), path).toEqual([]);
    }
  });
}

test('on a phone the list of sections comes before the text, beside it on a wide screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, TR);
  const jump = page.locator('[data-jump]');
  await expect(jump).toBeVisible();
  await expect(page.locator('nav.toc')).toBeHidden();
  await jump.locator('summary').click();
  for (const id of SECTIONS) await expect(jump.locator(`a[href="#${id}"]`)).toBeVisible();
  await jump.locator('a[href="#limits"]').click();
  await expect(page.locator('h2#limits')).toBeInViewport();
  await page.setViewportSize({ width: 1366, height: 900 });
  await expect(jump).toBeHidden();
  await expect(page.locator('nav.toc')).toBeVisible();
});
