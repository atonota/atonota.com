import { expect, test } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { focusIndicatorProblem, open, pageOverflow, pathOf, smallText } from './helpers';

const HEADINGS = ['os-view', 'os-world', 'os-compare', 'os-values', 'os-scope', 'os-repos', 'sec-limits', 'sec-contribute'];
const path = (locale = 'tr-TR') => pathOf('pages', 'open_source', locale);
const TEN = ['corecore', 'corecore-web', 'idpass', 'genux', 'bulunabilirlik', 'safeboard', 'atonota.com', 'corecore.dev', 'corecore.app', 'idpass.dev'];

for (const locale of LOCALE_CODES) {
  test(`open source ${locale}: eight sections, ten repositories, one visible situation`, async ({ page }) => {
    await open(page, path(locale));
    const found = await page.locator('main h2[id]').evaluateAll((all) => all.map((h) => h.id));
    expect(found.filter((id) => HEADINGS.includes(id))).toEqual(HEADINGS);
    const links = await page.locator('[aria-labelledby="os-repos"] [data-repos] a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    expect(links).toEqual(TEN.map((name) => `https://github.com/atonota/${name}`));
    await expect(page.locator('[data-case]:visible')).toHaveCount(1);
    expect(await page.locator('main').innerText()).not.toMatch(/\{\{|undefined/);
  });

  test(`open source ${locale}: fits 320 px, also with 200 % text`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path(locale));
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    expect(await smallText(page)).toEqual([]);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    const cut = await page.locator('[data-choices] label, [data-case]:visible, [data-repos] li').evaluateAll((all) => all.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent));
    expect(cut).toEqual([]);
  });
}

for (const width of [320, 620, 1366]) {
  test(`the marked ground slides onto every choice at ${width} px and nothing below moves`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page, path());
    const labels = page.locator('[data-choices] label');
    await expect(labels).toHaveCount(6);
    const top = await page.locator('#os-values').evaluate((el) => el.getBoundingClientRect().top + scrollY);
    for (let i = 0; i < 6; i += 1) {
      await labels.nth(i).click();
      await expect(page.locator('[data-case]:visible')).toHaveCount(1);
      await expect(page.locator('[data-case]:visible')).toHaveAttribute('data-case', String(i));
      await expect.poll(async () => page.evaluate((n) => {
        const a = document.querySelector('[data-thumb]')!.getBoundingClientRect();
        const b = document.querySelectorAll('[data-choices] label')[n].getBoundingClientRect();
        return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.width - b.width), Math.abs(a.height - b.height));
      }, i)).toBeLessThanOrEqual(1);
    }
    expect(Math.abs((await page.locator('#os-values').evaluate((el) => el.getBoundingClientRect().top + scrollY)) - top)).toBeLessThanOrEqual(1);
  });
}

test('arrow keys change the situation and the focus mark is a straight bar', async ({ page }) => {
  await open(page, path());
  await page.locator('[data-choices] input').first().focus();
  await page.keyboard.press('Shift+Tab');
  await page.keyboard.press('Tab');
  await page.locator('[data-choices] input').first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('[data-choices] input').nth(1)).toBeChecked();
  await expect(page.locator('[data-case]:visible')).toHaveCount(1);
  await expect(page.locator('[data-case]:visible')).toHaveAttribute('data-case', '1');
  expect(await focusIndicatorProblem(page)).toBe('');
});

test('very large text on a small phone keeps whole words in every box', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await open(page, path('de-DE'));
  await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
  // A column narrower than six letter heights breaks ordinary words into single letters.
  const columns = await page.locator('.weak p, .options p, .mit dd, .mit > p, .scope li > span').evaluateAll((all) => all.map((e) => ({ text: e.textContent!.slice(0, 30), ems: e.getBoundingClientRect().width / parseFloat(getComputedStyle(e).fontSize) })));
  expect(columns.length).toBeGreaterThan(20);
  expect(columns.filter(({ ems }) => ems < 6 && ems > 0).filter(({ text }) => text.length > 20)).toEqual([]);
});

test('forced colours keep the keyboard focus visible on the marked choice', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium emulates forced colours');
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  await open(page, path());
  const choice = page.locator('[data-choices] label').first();
  const outline = () => choice.evaluate((e) => { const s = getComputedStyle(e); return [s.outlineStyle, s.outlineWidth]; });
  expect((await outline())[0]).toBe('none');
  for (let i = 0; i < 80 && !(await choice.locator('input').evaluate((e) => e === document.activeElement)); i++) await page.keyboard.press('Tab');
  expect(await outline()).toEqual(['solid', '2px']);
  expect(await page.locator('[data-choices]').evaluate((e) => getComputedStyle(e).overflow)).toBe('visible');
});

test('a desktop window with 200 % text fits', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, path('de-DE'));
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  const cut = await page.locator('main [data-open-source] :is(li, label, dl > div, article, h3, h4, p)').evaluateAll((all) => all.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent));
  expect(cut).toEqual([]);
});

test('the old result fades out before the new one fades in', async ({ page }) => {
  await open(page, path());
  const times = () => page.locator('[data-case]').evaluateAll((all) => all.slice(0, 2).map((el) => { const s = getComputedStyle(el); return [parseFloat(s.transitionDuration), parseFloat(s.transitionDelay)]; }));
  const [[shownFor, shownAfter], [hiddenFor, hiddenAfter]] = await times();
  expect(hiddenFor).toBeGreaterThan(0.1);
  expect(shownFor).toBeGreaterThan(0.1);
  expect(hiddenAfter).toBe(0);
  expect(shownAfter).toBeGreaterThanOrEqual(hiddenFor);
});

test('the ground moves with the shared curve and stands still with reduced motion', async ({ page }) => {
  await open(page, path());
  const thumb = page.locator('[data-thumb]');
  const motion = () => thumb.evaluate((el) => { const s = getComputedStyle(el); return [s.transitionProperty, parseFloat(s.transitionDuration), s.transitionTimingFunction]; });
  const [property, seconds, curve] = await motion();
  expect(property).toBe('transform');
  expect(seconds).toBeGreaterThan(0.1);
  expect(curve).toBe('cubic-bezier(0.65, 0, 0.35, 1)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect((await motion())[1]).toBeLessThanOrEqual(0.001);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all situations are in the HTML and the choice still works', async ({ page }) => {
    await page.goto(path());
    expect(await page.locator('[data-case]').count()).toBe(6);
    for (const text of await page.locator('[data-case]').allTextContents()) expect(text.trim().length).toBeGreaterThan(150);
    await page.locator('[data-choices] input').nth(5).check();
    await expect(page.locator('[data-case="5"]')).toBeVisible();
    await expect(page.locator('[data-case="0"]')).toBeHidden();
  });
});
