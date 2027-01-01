// Round 4 components (TUR4.md sections 3, 4 and 6): listing grids, filter chips without
// JavaScript, page characters, the human sitemap, tabs and the legal page rules.
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { HIDDEN, RECORDS, focusIndicatorProblem, open, pagesWithSection, pathOf, published } from './helpers';

/** Number of columns of the first visible card grid with at least `min` items in a section. */
const gridColumns = (page: Page, scope: string, min = 3) =>
  page.evaluate(
    ([sel, least]) => {
      const grid = Array.from(document.querySelectorAll<HTMLElement>(`${sel} ul.grid`)).find((g) => g.children.length >= least && g.getBoundingClientRect().width > 0);
      if (!grid) return -1;
      return new Set(Array.from(grid.children).map((li) => Math.round(li.getBoundingClientRect().left))).size;
    },
    [scope, min] as const,
  );

test.describe('listing pages', () => {
  // Card grids with at least three cards on published pages (demo listings never ship).
  const LISTINGS = [
    ...LOCALE_CODES.map(locale => ['partners', pathOf('pages', 'partners', locale)] as const),
  ] as const;
  for (const [width, columns] of [[1366, 3], [768, 2], [390, 1]] as const) {
    test(`card grids show ${columns} column(s) at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const [name, path] of LISTINGS) {
        await open(page, path);
        expect(await gridColumns(page, 'main'), `${name} (${path})`).toBe(columns);
      }
    });
  }

  test('the portfolio contains no product showcase and status lists the two developing products', async ({ page }) => {
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'portfolio', locale));
      const products = RECORDS.portfolio.filter((r: any) => r.translations[locale].status === 'published');
      expect(products.length).toBe(2);
      await expect(page.locator('main .showcase')).toHaveCount(0);
      await open(page, pathOf('pages','product_status',locale));
      await expect(page.locator('#development article')).toHaveCount(products.length);
      await expect(page.locator('main .showcase > .venture-next')).toHaveCount(0);
    }
  });

  test('each listing has its own character: featured story and timeline, open-roles table, portfolio showcase', async ({ page }) => {
    test.skip(!published('pages', 'news') || !published('pages', 'careers') || !published('pages', 'reports'), HIDDEN);
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'news', locale));
      await expect(page.locator('main .feature-story')).toHaveCount(1);
      expect(await page.locator('main .news-timeline .news-items > li').count()).toBe(RECORDS.news.length - 1);

      await open(page, pathOf('pages', 'careers', locale));
      const roles = page.locator('main table.roles');
      await expect(roles).toHaveCount(1);
      expect(await roles.locator('tbody tr').count()).toBe(RECORDS.jobs.length);
      expect(await roles.locator('tbody th[scope="row"] a').count()).toBe(RECORDS.jobs.length);

      await open(page, pathOf('pages', 'portfolio', locale));
      expect(await page.locator('main .showcase > .venture:not(.venture-next)').count()).toBe(RECORDS.portfolio.length);
      await expect(page.locator('main .showcase > .venture-next')).toHaveCount(1);

      await open(page, pathOf('pages', 'reports', locale));
      // Cards carry a chip, a date and a call to action.
      const card = page.locator('main ul.grid .card').first();
      await expect(card.locator('.chip')).toHaveCount(1);
      await expect(card.locator('time[datetime]')).toHaveCount(1);
      await expect(card.locator('.card-more')).toHaveCount(1);
    }
  });
});

test.describe('filter chips without JavaScript', () => {
  for (const [path, kind] of [['de/investor-relations/berichte', 'annual'], ['de/presse', 'press']] as const) {
    test(`chips narrow the list on /${path}`, async ({ browser }) => {
      test.skip(!published('pages', 'reports') || !published('pages', 'news'), HIDDEN);
      const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      await page.goto(path);
      const chips = page.locator('main fieldset.chips');
      await expect(chips).toHaveCount(1);
      await expect(chips.locator('legend')).toBeAttached();
      const items = page.locator('main [data-filterable] [data-kind]');
      const total = await items.count();
      expect(total).toBeGreaterThan(1);
      const visible = () => items.evaluateAll((els) => els.filter((e) => (e as HTMLElement).offsetParent !== null).map((e) => e.getAttribute('data-kind')));
      expect((await visible()).length, 'all items at first').toBe(total);
      await chips.locator('label.chip-option', { has: page.locator(`input[value="${kind}"]`) }).click();
      const shown = await visible();
      expect(shown.length).toBeGreaterThan(0);
      expect(shown.length).toBeLessThan(total);
      expect(new Set(shown)).toEqual(new Set([kind]));
      await chips.locator('label.chip-option', { has: page.locator('input[value="all"]') }).click();
      expect((await visible()).length).toBe(total);
      await context.close();
    });
  }

  test('chips are keyboard operable and show the focus bar under the whole chip', async ({ page, browserName }) => {
    test.skip(!published('pages', 'reports'), HIDDEN);
    await open(page, 'en-gb/investor-relations/reports');
    const first = page.locator('main fieldset.chips input').first();
    await first.focus();
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab');
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(first).toBeFocused();
    await page.keyboard.press('ArrowRight');
    const checked = page.locator('main fieldset.chips input:checked');
    await expect(checked).not.toHaveValue('all');
    expect(await focusIndicatorProblem(page)).toBe('');
  });
});

test.describe('sitemap page', () => {
  test('groups have headings, descriptions and counts that match their links, in every language', async ({ page }) => {
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'site_map', locale));
      const groups = page.locator('main .sitemap-group');
      // Groups without a published page disappear (the investor group holds only demo pages today).
      expect(await groups.count(), locale).toBeGreaterThanOrEqual(4);
      let sum = 0;
      for (const g of await groups.all()) {
        await expect(g.locator('h2')).toHaveCount(1);
        await expect(g.locator('.sitemap-text')).not.toBeEmpty();
        const links = await g.locator('a.map-link').count();
        const count = Number(((await g.locator('.sitemap-count').innerText()).match(/\d+/) ?? ['-1'])[0]);
        expect(count, `${locale}: count of ${await g.locator('h2').innerText()}`).toBe(links);
        sum += links;
      }
      const total = Number(((await page.locator('main .sitemap-total').innerText()).match(/\d+/) ?? ['-1'])[0]);
      expect(total, `${locale}: total`).toBe(sum);
    }
  });

  for (const [width, many] of [[1366, true], [320, false]] as const) {
    test(`the sitemap shows ${many ? 'several columns' : 'one column'} at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'de/sitemap');
      const columns = await page.locator('main .sitemap-grid > .sitemap-group').evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().left))).size);
      if (many) expect(columns).toBeGreaterThanOrEqual(2);
      else expect(columns).toBe(1);
    });
  }
});

test.describe('tabs', () => {
  test('arrow keys, Home and End move between tabs; only the selected panel shows', async ({ page }) => {
    const withTabs = pagesWithSection('tabs');
    test.skip(!withTabs.length, HIDDEN);
    await open(page, withTabs[0]);
    const tabs = page.locator('main [role="tablist"]').first().locator('[role="tab"]');
    const count = await tabs.count();
    expect(count).toBeGreaterThan(1);
    const shown = () => page.locator('main [data-tabs]').first().locator('[role="tabpanel"]').evaluateAll((els) => els.filter((e) => !(e as HTMLElement).hidden).map((e) => e.id));
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    expect(await shown()).toEqual([await tabs.nth(0).getAttribute('aria-controls')]);
    await tabs.nth(0).focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'false');
    await expect(tabs.nth(0)).toHaveAttribute('tabindex', '-1');
    expect(await shown()).toEqual([await tabs.nth(1).getAttribute('aria-controls')]);
    await page.keyboard.press('End');
    await expect(tabs.nth(count - 1)).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(0)).toBeFocused();
    await page.keyboard.press('ArrowLeft');
    await expect(tabs.nth(count - 1)).toHaveAttribute('aria-selected', 'true');
    await page.keyboard.press('Home');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    // The panel is labelled by its tab.
    const panel = page.locator(`#${await tabs.nth(0).getAttribute('aria-controls')}`);
    await expect(panel).toHaveAttribute('aria-labelledby', (await tabs.nth(0).getAttribute('id'))!);
  });

  test('without JavaScript every panel is shown under its heading', async ({ browser }) => {
    const withTabs = pagesWithSection('tabs');
    test.skip(!withTabs.length, HIDDEN);
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    for (const path of withTabs.slice(0, 3)) {
      await page.goto(path);
      await expect(page.locator('main [role="tablist"]').first()).toBeHidden();
      const panels = page.locator('main [data-tabs]').first().locator('[data-tab-panel]');
      expect(await panels.count(), path).toBeGreaterThan(1);
      for (const p of await panels.all()) {
        await expect(p).toBeVisible();
        await expect(p.locator('h3')).toBeVisible();
      }
    }
    await context.close();
  });
});

test.describe('legal pages', () => {
  // Owner's decision (round 4): no register or representative sections. The owner gave the tax office and the
  // tax number on 26 December 2026, so the legal notice shows them, as on corecore.dev.
  const FORBIDDEN: Record<string, RegExp[]> = {
    'de-DE': [/Registergericht/i, /Handelsregister/i, /\bUSt\b/, /Umsatzsteuer/i, /vertreten durch/i, /Vertretungsberechtigt/i],
    'en-GB': [/\bregister\b/i, /\bVAT\b/, /represented by/i, /\bcompany number\b/i],
    'en-US': [/\bregister\b/i, /\bVAT\b/, /represented by/i, /\bcompany number\b/i],
    'tr-TR': [/ticaret sicil/i, /\btemsil/i, /\bMERSİS\b/i],
  };
  test('the Impressum shows the real provider and tax details, and no register or representative details', async ({ page }) => {
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'impressum', locale));
      const text = await page.locator('main').innerText();
      const hits = FORBIDDEN[locale].filter((re) => re.test(text)).map((re) => `${re}: "${text.match(re)![0]}"`);
      expect(hits, locale).toEqual([]);
      for (const fact of ['AtonotA Arge Teknolojileri A.Ş.', 'Başakşehir', 'Halkalı Vergi Dairesi', '5050332467']) expect(text, `${locale}: ${fact}`).toContain(fact);
    }
  });

  test('the privacy notice links the cookie policy in every language', async ({ page }) => {
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'privacy', locale));
      const cookies = `/${pathOf('pages', 'cookies', locale)}`;
      expect(await page.locator(`main a[href="${cookies}"]`).count(), `${locale} links ${cookies}`).toBeGreaterThan(0);
    }
  });

  test('the cookie policy covers every service in use in all three languages', async ({ page }) => {
    for (const locale of LOCALE_CODES) {
      await open(page, pathOf('pages', 'cookies', locale));
      const text = await page.locator('main').innerText();
      for (const vendor of ['Google Tag Manager', 'Google Analytics', 'Yandex Metrica', 'Microsoft Clarity']) expect(text, `${locale}: ${vendor}`).toContain(vendor);
      // Each measurement service has its cookie table (names and lifetimes).
      expect(await page.locator('main .table-wrap table').count(), locale).toBeGreaterThanOrEqual(3);
    }
  });
});
