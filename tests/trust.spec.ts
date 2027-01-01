// The trust centre: claims, states and sources are in the HTML; the script only helps to choose among them.
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { CLAIMS, GAPS, JOURNEYS, PRINCIPLES } from '../src/data/trust.mjs';
import { focusIndicatorProblem, open, pageOverflow, pathOf, smallText, tabKeys } from './helpers';

const path = (locale: string) => pathOf('pages', 'trust', locale);
const TR = path('tr-TR');
const SECTIONS = ['principles', 'journey', 'evidence', 'roles', 'laws', 'report', 'gaps'];
const count = (test: (c: (typeof CLAIMS)[number]) => boolean) => CLAIMS.filter(test).length;
const pickOption = (page: Page, name: string, value: string) => page.locator(`label:has(input[name="${name}"][value="${value}"])`).click();

for (const locale of LOCALE_CODES) {
  test(`seven sections, every claim with its state and its source in ${locale}`, async ({ page }) => {
    await open(page, path(locale));
    expect(await page.locator('[data-trust] > section').evaluateAll((list) => list.map((s) => s.id))).toEqual(SECTIONS);
    const rows = page.locator('[data-claim]');
    await expect(rows).toHaveCount(CLAIMS.length);
    for (const row of await rows.all()) {
      await expect(row.locator('[data-status]')).toHaveText(/\S/);
      await expect(row.locator('time')).toHaveAttribute('datetime', /^\d{4}-\d{2}-\d{2}$/);
      if ((await row.getAttribute('data-state')) !== 'none') expect(await row.locator('a[href]').count()).toBeGreaterThan(0);
    }
    await expect(page.locator('[data-principle]')).toHaveCount(PRINCIPLES.length);
    await expect(page.locator('#gaps [data-gap]')).toHaveCount(GAPS.length);
    await expect(page.locator('#report a[href^="mailto:"]').first()).toBeVisible();
    await expect(page.locator('#report a[href$="/security/advisories/new"]')).toBeVisible();
    await expect(page.locator('main')).not.toContainText('?');
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every step, claim and source is readable and no dead control shows', async ({ page }) => {
    await page.goto(TR);
    for (const step of await page.locator('[data-step]').all()) await expect(step).toBeVisible();
    expect(await page.locator('[data-step]').count()).toBe(JOURNEYS.flatMap((j) => j.steps).length);
    for (const row of await page.locator('[data-claim]').all()) await expect(row).toBeVisible();
    expect(await page.locator('[data-trust] input:visible, [data-trust] button:visible').count()).toBe(0);
  });
});

test('the visitor follows the journey step by step and changes between site and products', async ({ page }) => {
  await open(page, TR);
  const visible = page.locator('[data-step]:visible');
  // The old step fades out, so first the new one shows and then the old one is gone.
  const shows = async (scope: string, step: string) => {
    await expect(page.locator(`[data-step="${scope}-${step}"]`)).toBeVisible();
    await expect(visible).toHaveCount(1);
  };
  await shows('site', JOURNEYS[0].steps[0].id);
  const next = page.locator('[data-next]');
  const box = () => next.evaluate((el) => el.getBoundingClientRect().top + scrollY);
  const before = await box();
  await next.click();
  await shows('site', JOURNEYS[0].steps[1].id);
  await expect(page.locator('input[name="step-site"]:checked')).toHaveValue(JOURNEYS[0].steps[1].id);
  expect(Math.abs((await box()) - before)).toBeLessThanOrEqual(1);
  await expect(page.locator('[data-journey-note]')).toContainText('2');
  await pickOption(page, 'scope', 'products');
  await shows('products', JOURNEYS[1].steps[0].id);
  await expect(visible.locator('[data-status]')).toHaveText('Geliştiriliyor');
  // The last step has no next one; the button stays in the Tab order and says so.
  for (let i = 1; i < JOURNEYS[1].steps.length; i += 1) await next.click();
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(page.locator('[data-previous]')).toHaveAttribute('aria-disabled', 'false');
});

test('the evidence narrows by topic and by state, says how many remain and comes back', async ({ page }) => {
  await open(page, TR);
  const rows = page.locator('[data-claim]:visible');
  const note = page.locator('[data-evidence-note]');
  await pickOption(page, 'topic', 'privacy');
  await expect(rows).toHaveCount(count((c) => c.topic === 'privacy'));
  await pickOption(page, 'state', 'live');
  const both = count((c) => c.topic === 'privacy' && c.status === 'live');
  await expect(rows).toHaveCount(both);
  await expect(note).toContainText(String(both));
  // A pair without a record explains itself and offers the way back.
  await pickOption(page, 'topic', 'separation');
  expect(count((c) => c.topic === 'separation' && c.status === 'live')).toBe(0);
  await expect(rows).toHaveCount(0);
  const reset = page.locator('[data-evidence-reset]');
  await expect(reset).toBeVisible();
  await reset.click();
  await expect(rows).toHaveCount(CLAIMS.length);
  await expect(page.locator('input[name="topic"]:checked')).toBeFocused();
});

test('the selected ground slides under the chosen option inside one frame', async ({ page }) => {
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    await open(page, TR);
    for (const [name, value] of [['topic', 'backup'], ['state', 'none'], ['scope', 'products'], ['step-products', JOURNEYS[1].steps[3].id]]) {
      await pickOption(page, name, value);
      await expect.poll(() => page.locator(`input[name="${name}"][value="${value}"]`).evaluate((el) => {
        const option = el.closest('label')!.getBoundingClientRect();
        const ground = el.closest('[data-segmented]')!.querySelector('[data-ground]')!.getBoundingClientRect();
        return Math.max(Math.abs(option.x - ground.x), Math.abs(option.y - ground.y), Math.abs(option.width - ground.width), Math.abs(option.height - ground.height));
      }), { message: `${name} at ${width}` }).toBeLessThanOrEqual(1);
    }
  }
});

test('reduced motion: the ground does not travel', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, TR);
  const moves = await page.locator('[data-ground]').evaluateAll((list) => list.map((el) => getComputedStyle(el).transitionDuration));
  for (const duration of moves) expect(duration.split(',').every((d) => parseFloat(d) <= 0.001), duration).toBe(true);
});

test('keyboard: one visible mark, arrows choose, the table box scrolls', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, TR);
  await page.locator('#journey h2').evaluate((el) => { el.tabIndex = -1; (el as HTMLElement).focus(); });
  await page.keyboard.press(tabKeys(browserName).next);
  await expect(page.locator('input[name="scope"]:checked')).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('input[name="scope"][value="products"]')).toBeChecked();
  expect(await focusIndicatorProblem(page)).toBe('');
  const box = page.locator('#evidence [data-scroll-box]');
  await expect(box).toHaveAttribute('tabindex', '0');
  // WebKit scrolls a box with the arrows only after a real press inside it, not after focus().
  await box.click({ position: { x: 12, y: 12 } });
  await expect(box).toBeFocused();
  await expect(async () => {
    await page.keyboard.press('ArrowRight');
    expect(await box.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  }).toPass();
});

test('on a phone the next step starts in view, and a claim stands beside its source', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page, TR);
  await page.locator('[data-next]').click();
  const top = () => page.locator('[data-step].current:visible h4').first().evaluate((el) => el.getBoundingClientRect().top);
  await expect.poll(top).toBeGreaterThanOrEqual(0);
  expect(await top()).toBeLessThan(568);
  // Nothing that sticks to the top of the page may cover it.
  const covered = () => page.locator('[data-step].current:visible h4').first().evaluate((el) => { const r = el.getBoundingClientRect(); return !el.contains(document.elementFromPoint(r.left + 8, r.top + r.height / 2)); });
  await expect.poll(covered).toBe(false);
  await expect(page.locator('#evidence thead th').nth(1)).toHaveText('Kanıt');
});

for (const locale of LOCALE_CODES) {
  test(`320 px and 200 % text in ${locale}: nothing leaves the screen, no word is cut`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, path(locale));
    for (const size of ['', '200%']) {
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      expect(await pageOverflow(page), `page at ${size || '100%'}`).toBeLessThanOrEqual(0);
      const wide = await page.locator('[data-segmented] label, [data-trust] h2, [data-trust] h3, [data-trust] h4, [data-trust] .btn').evaluateAll((list) => list.filter((el) => el.clientWidth > 1 && el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent));
      expect(wide, `cut text at ${size || '100%'}`).toEqual([]);
    }
    expect(await smallText(page)).toEqual([]);
  });
}
