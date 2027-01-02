// The visitor's site map (/site-haritasi): paths, search, map and filters in every language.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { PATHS } from '../src/data/site-paths.mjs';
import { ROUTES, focusIndicatorProblem, open, pageOverflow, pathOf, tabKeys } from './helpers';

const TR = pathOf('pages', 'site_map', 'tr-TR');
const at = (locale: string) => pathOf('pages', 'site_map', locale);
const query = (page: Page) => page.locator('#site-query');
const results = (page: Page) => page.locator('[data-results] a');
const count = async (page: Page) => Number(((await page.locator('[data-status]').innerText()).match(/\d+/) ?? ['-1'])[0]);
const rows = (page: Page) => page.locator('[data-page]:not([hidden])');
const pick = (page: Page, name: string, value: string) => page.locator(`input[name="${name}"][value="${value}"]`).check({ force: true });

for (const locale of LOCALE_CODES) {
  test(`without JavaScript every page link and path stands in the HTML under headings (${locale})`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL: test.info().project.use.baseURL });
    const page = await context.newPage();
    await page.goto(at(locale));
    const hrefs = await page.locator('[data-page] > .row a').evaluateAll((els) => els.map((a) => a.getAttribute('href')));
    expect(hrefs.sort()).toEqual(ROUTES.filter((r) => r.locale === locale && r.indexable).map((r) => r.path).sort());
    await expect(page.locator('[data-path]')).toHaveCount(PATHS.length);
    for (const path of await page.locator('[data-path]').all()) await expect(path).toBeVisible();
    await expect(query(page)).toBeHidden();
    const levels = await page.locator('main :is(h1,h2,h3,h4,h5,h6)').evaluateAll((els) => els.map((h) => Number(h.tagName[1])));
    levels.forEach((level, i) => expect(level - (levels[i - 1] ?? 0), `heading ${i}`).toBeLessThanOrEqual(1));
    await context.close();
  });

  test(`a path shows its steps in order and the address keeps it (${locale})`, async ({ page }) => {
    await open(page, at(locale));
    await expect(page.locator('[data-path]:visible')).toHaveCount(1);
    // The first path is the starting state, so the address names it only after another choice.
    await expect(page).toHaveURL((url) => !url.search);
    for (const path of [...PATHS.slice(1), PATHS[0]]) {
      await pick(page, 'task', path.id);
      const shown = page.locator('[data-path]:visible');
      await expect(shown).toHaveCount(1);
      await expect(shown.locator('li')).toHaveCount(path.steps.length);
      await expect(page).toHaveURL(new RegExp(`[?&]task=${path.id}`));
    }
    await page.goBack();
    await expect(page.locator(`[data-path="${PATHS.at(-1)!.id}"]`)).toBeVisible();
    expect(await page.locator('main h2, main h3').evaluateAll((els) => els.filter((h) => h.closest('[data-site-map]') && h.textContent!.includes('?')).length)).toBe(0);
  });
}

test('search: counts while typing, arrow keys and Enter work, the address keeps no text', async ({ page }) => {
  await open(page, TR);
  await query(page).fill('musteri takibi');
  await expect(results(page).first()).toHaveText('CRM');
  expect(await count(page)).toBeGreaterThan(0);
  await expect(page.locator('[data-tree]')).toBeHidden();
  await query(page).press('ArrowDown');
  await expect(results(page).first()).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(query(page)).toBeFocused();
  await query(page).fill('guvenlik');
  const total = await count(page);
  expect(total).toBeGreaterThan(3);
  await query(page).press('Enter');
  await expect(results(page).first()).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(results(page).nth(1)).toBeFocused();
  expect(page.url()).not.toMatch(/guvenlik|musteri/);
  const target = await results(page).nth(1).getAttribute('href');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL((url) => url.pathname === target);
});

test('search: Escape clears, no match offers close pages and the contact page', async ({ page }) => {
  await open(page, TR);
  await query(page).fill('muhasbe');
  const empty = page.locator('[data-empty]');
  await expect(empty).toBeVisible();
  await expect(empty.locator('[data-suggestions] a').first()).toBeVisible();
  await expect(empty.locator(`a[href="/${pathOf('pages', 'contact', 'tr-TR')}"]`)).toBeVisible();
  await query(page).press('Escape');
  await expect(query(page)).toHaveValue('');
  await expect(page.locator('[data-tree]')).toBeVisible();
  await query(page).fill('zzqqxx');
  await expect(empty).toBeVisible();
  await expect(empty.locator('[data-suggestions]')).toBeHidden();
});

test('filters: type and role narrow the map, live in the address and follow the back button', async ({ page }) => {
  await open(page, TR);
  const all = await rows(page).count();
  await pick(page, 'type', 'guide');
  await expect(page).toHaveURL(/[?&]type=guide/);
  const guides = await rows(page).count();
  expect(guides).toBeLessThan(all);
  expect(await count(page)).toBe(guides);
  for (const row of await rows(page).all()) await expect(row).toBeVisible();
  await pick(page, 'role', 'founder');
  await expect(page).toHaveURL(/type=guide&role=founder/);
  await page.goBack();
  await expect(page.locator('input[name="role"][value=""]')).toBeChecked();
  await expect(page.locator('input[name="type"][value="guide"]')).toBeChecked();
  await page.goBack();
  expect(await rows(page).count()).toBe(all);
  await open(page, `${TR}?type=essay&role=press`);
  await expect(page.locator('input[name="type"][value="essay"]')).toBeChecked();
  await expect(page.locator('input[name="role"][value="press"]')).toBeChecked();
  await page.locator('[data-clear]:visible').first().click();
  expect(await rows(page).count()).toBe(all);
  await expect(page).toHaveURL((url) => !url.searchParams.has('type') && !url.searchParams.has('role'));
  await open(page, `${TR}?type=nonsense&task=nonsense`);
  expect(await rows(page).count()).toBe(all);
  await expect(page.locator('[data-path]:visible')).toHaveCount(1);
});

test('map: open all, close all, and a page shows its summary and related pages', async ({ page }) => {
  await open(page, TR);
  const groups = page.locator('[data-tree] details');
  const opened = () => groups.evaluateAll((els) => els.filter((d) => (d as HTMLDetailsElement).open).length);
  await page.locator('[data-open-all]').click();
  expect(await opened()).toBe(await groups.count());
  await page.locator('[data-close-all]').click();
  expect(await opened()).toBe(0);
  await page.locator('[data-open-all]').click();
  const crm = page.locator('[data-page="products/product-crm"]');
  await crm.locator('.row button').click();
  await expect(crm.locator('.row button')).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('[data-page] .row button[aria-expanded="true"]')).toHaveCount(1);
  const info = crm.locator('.info');
  await expect(info).toBeVisible();
  await expect(info).toBeInViewport();
  expect(await info.locator('.info-related a').count()).toBeGreaterThanOrEqual(2);
  await info.locator('.info-related a').first().click();
  await expect(page).toHaveURL(/\/tr\/urunler\//);
});

test('a choice made before the script has loaded stays', async ({ page }) => {
  let release = () => {};
  const held = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/SiteMap.*\.js/, async (route) => { await held; await route.continue(); });
  await page.goto(TR, { waitUntil: 'commit' });
  await page.locator('input[name="role"][value="press"]').evaluate((el: HTMLInputElement) => { el.checked = true; });
  release();
  await expect(page).toHaveURL(/role=press/);
  await expect(page.locator('input[name="role"][value="press"]')).toBeChecked();
});

test('nothing about the visit is stored', async ({ page }) => {
  await open(page, TR);
  const keys = () => page.evaluate(() => [Object.keys(localStorage).sort(), Object.keys(sessionStorage).sort(), document.cookie]);
  const before = await keys();
  await pick(page, 'role', 'investor');
  await query(page).fill('portföy');
  expect(await keys()).toEqual(before);
});

test('the selected surface slides inside one frame and keeps the options in place', async ({ page }) => {
  await open(page, TR);
  const frame = page.locator('.seg:has(input[name="type"])');
  const boxes = () => frame.locator('label').evaluateAll((els) => els.map((el) => [el.getBoundingClientRect().x, el.getBoundingClientRect().width]));
  const thumb = frame.locator('.thumb');
  const before = await boxes();
  const from = (await thumb.boundingBox())!;
  await pick(page, 'type', 'guide');
  const label = (await frame.locator('label:has(input[value="guide"])').boundingBox())!;
  await expect.poll(async () => Math.round((await thumb.boundingBox())!.x)).toBe(Math.round(label.x));
  expect(Math.round(from.x)).not.toBe(Math.round(label.x));
  expect(await boxes()).toEqual(before);
});

test('keyboard: the focus mark shows on the search box, options, groups and summary buttons', async ({ page, browserName }) => {
  await open(page, TR);
  const { next, prev } = tabKeys(browserName);
  for (const selector of ['#site-query', 'input[name="type"]:checked', 'input[name="task"]:checked', '[data-tree] summary', '[data-page] .row button']) {
    await page.locator(selector).first().focus();
    await page.keyboard.press(prev);
    await page.keyboard.press(next);
    expect(await focusIndicatorProblem(page), selector).toBe('');
  }
});

for (const scheme of ['light', 'dark'] as const) {
  for (const width of [320, 1366]) {
    test(`axe and overflow with every group open, ${scheme}, ${width} px`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 800 });
      await open(page, at('de-DE'));
      await page.locator('[data-open-all]').click();
      await page.locator('[data-page] .row button').nth(3).click();
      const scan = async () => (await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].target}`);
      expect(await scan()).toEqual([]);
      await query(page).fill('sicherheit');
      expect(await scan()).toEqual([]);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    });
  }
}

test('320 px with 200 % text: paths, filters, results and summaries stay inside the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const locale of LOCALE_CODES) {
    await open(page, at(locale));
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await page.locator('[data-filter-toggle]').click();
    await expect(page.locator('input[name="type"]').first()).toBeVisible();
    await page.locator('[data-open-all]').click();
    await page.locator('[data-page] .row button').first().click();
    expect(await pageOverflow(page), `${locale}: map`).toBeLessThanOrEqual(0);
    await query(page).fill('a');
    expect(await pageOverflow(page), `${locale}: results`).toBeLessThanOrEqual(0);
  }
});

test('a wide page keeps the summary inside its section, however few pages a filter leaves', async ({ page }) => {
  for (const width of [1366, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const search of ['type=product', 'type=focus', 'type=industry', 'type=guide', 'type=essay', 'type=company', 'type=legal', 'role=press', 'role=candidate', 'type=legal&role=customer']) {
      await open(page, `${TR}?${search}`);
      const over = () => page.evaluate(() => {
        const info = document.querySelector('[data-current] > .info');
        return info ? Math.round(info.getBoundingClientRect().bottom - document.querySelector('[data-area]')!.getBoundingClientRect().bottom) : 999;
      });
      await expect.poll(over, `${width} ${search}`).toBeLessThanOrEqual(0);
    }
  }
});

test('the filter button shows only where it folds the filters, with and without hyphenation', async ({ page }) => {
  await open(page, TR);
  for (const [width, shown] of [[1366, false], [320, true]] as const) {
    await page.setViewportSize({ width, height: 800 });
    for (const off of [true, false]) {
      await page.evaluate((value) => document.documentElement.classList.toggle('no-hyphenation', value), off);
      await expect(page.locator('[data-filter-toggle]')).toBeVisible({ visible: shown });
    }
  }
});

test('before the script runs the chosen option already stands on its own surface', async ({ page }) => {
  await page.route(/SiteMap.*\.js/, (route) => route.abort());
  await page.goto(TR);
  const option = page.locator('label:has(input[name="task"]:checked)');
  const paint = await option.evaluate((el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el.parentElement!).backgroundColor]);
  expect(paint[0]).not.toBe('rgba(0, 0, 0, 0)');
  expect(paint[0]).not.toBe(paint[1]);
});

test('arrow keys through one group leave a single step in the history', async ({ page }) => {
  await open(page, TR);
  const before = await page.evaluate(() => history.length);
  await page.locator('input[name="type"][value=""]').focus();
  for (let i = 0; i < 5; i += 1) await page.keyboard.press('ArrowRight');
  await expect(page.locator('input[name="type"]').nth(5)).toBeChecked();
  expect(await page.evaluate(() => history.length)).toBe(before + 1);
  await page.goBack();
  await expect(page.locator('input[name="type"][value=""]')).toBeChecked();
});

test('the summary button opens and closes, and the pressed row stays where it is', async ({ page }) => {
  for (const width of [1366, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, TR);
    await page.locator('[data-open-all]').click();
    const button = (key: string) => page.locator(`[data-page="${key}"] .row button`);
    const keys = await rows(page).evaluateAll((els) => els.slice(1, 4).map((el) => (el as HTMLElement).dataset.page!));
    await button(keys[0]).click();
    const second = button(keys[2]);
    await second.evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 400, behavior: 'instant' }));
    const from = (await second.boundingBox())!.y;
    await second.click();
    expect(Math.abs((await second.boundingBox())!.y - from), `${width}`).toBeLessThanOrEqual(2);
    await expect(second).toHaveAttribute('aria-expanded', 'true');
    await second.click();
    await expect(second).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('.info:visible')).toHaveCount(0);
  }
});

test('a press beside the small clear mark still clears the search', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, TR);
  await query(page).fill('muhasbe');
  await expect(page.locator('[data-none="search"]')).toBeVisible();
  await expect(page.locator('[data-none="filter"]')).toBeHidden();
  await query(page).evaluate((el) => scrollTo({ top: el.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
  const box = (await query(page).boundingBox())!;
  // The mark is 16 px wide and centred 26 px from the edge; this press lands beside the drawn cross.
  await page.mouse.click(box.x + box.width - 38, box.y + box.height / 2);
  await expect(query(page)).toHaveValue('');
});

test('filters: closed groups stay closed while typing, the count names the choice, an unknown value adds no step', async ({ page }) => {
  await open(page, `${TR}?type=legal&role=customer`);
  await expect(page.locator('[data-status]')).toHaveText('2 sayfa (Yasal, Müşteri)');
  await page.locator('[data-close-all]').click();
  await query(page).fill('a');
  await query(page).fill('');
  await expect(page.locator('[data-tree] details[open]')).toHaveCount(0);
  await open(page, TR);
  const before = await page.evaluate(() => history.length);
  await open(page, `${TR}?type=nonsense`);
  expect(await page.evaluate(() => history.length)).toBe(before + 1);
});

test('choosing a page moves neither its name nor its button', async ({ page }) => {
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, TR);
    const row = rows(page).nth(2);
    const text = () => row.locator('.row a').evaluate((el) => { const r = document.createRange(); r.selectNodeContents(el); return Math.round(r.getBoundingClientRect().x); });
    const button = async () => Math.round((await row.locator('.row button').boundingBox())!.x);
    const from = [await text(), await button()];
    await row.locator('.row button').click();
    expect([await text(), await button()]).toEqual(from);
  }
});

test('a search that only the filter keeps empty names the filter and shows the matching pages', async ({ page }) => {
  await open(page, `${TR}?type=legal`);
  const [filtered, search, filter] = ['filtered', 'search', 'filter'].map((name) => page.locator(`[data-none="${name}"]`));
  for (const [words, title] of [['CRM', 'CRM'], ['ik', 'Çekirdek İK']]) {
    await query(page).fill(words);
    expect(await count(page)).toBe(0);
    await expect(filtered).toBeVisible();
    await expect(search).toBeHidden();
    await expect(filter).toBeHidden();
    await expect(page.locator('[data-suggestions-title="close"]')).toBeHidden();
    await expect(page.locator('[data-suggestions-title="outside"]')).toBeVisible();
    await expect(page.locator('[data-suggestions] a').filter({ hasText: title }).first()).toBeVisible();
  }
  // Without a match anywhere the message speaks of the search again.
  await query(page).fill('muhasbe');
  await expect(search).toBeVisible();
  await expect(filtered).toBeHidden();
  await expect(page.locator('[data-suggestions-title="close"]')).toBeVisible();
  // Clearing the filter keeps the words and shows the results.
  await query(page).fill('CRM');
  await page.locator('[data-clear]').click();
  await expect(results(page).first()).toHaveText('CRM');
});

for (const locale of LOCALE_CODES) {
  test(`the filtered-out message is heard, complete and fits the page (${locale})`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page, at(locale));
    await query(page).fill('a');
    const everywhere = await count(page);
    expect(everywhere).toBeGreaterThan(5);
    await open(page, `${at(locale)}?type=industry&role=candidate`);
    await query(page).fill('a');
    const message = page.locator('[data-none="filtered"]');
    await expect(message).toBeVisible();
    await expect(page.locator('[data-status]')).toContainText(await message.innerText());
    await expect(page.locator('[data-clear]:visible')).toHaveCount(1);
    const list = page.getByRole('list', { name: await page.locator('[data-suggestions-title="outside"]').innerText() });
    await expect(list.getByRole('link')).toHaveCount(everywhere);
    await expect(page.locator('[data-status]')).toContainText(`: ${everywhere}.`);
    expect((await page.locator('[data-clear]').boundingBox())!.y).toBeLessThan((await list.boundingBox())!.y);
    await expect(page).toHaveURL((url) => [...url.searchParams.keys()].join() === 'type,role');
    await query(page).press('ArrowDown');
    await expect(list.getByRole('link').first()).toBeFocused();
    const axe = await new AxeBuilder({ page }).include('[data-site-map="pages"]').analyze();
    expect(axe.violations.map((v) => v.id)).toEqual([]);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
  });
}
