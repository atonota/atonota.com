// The product comparison on the status page: choose two products, read them side by side, share the address.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { groups } from '../src/lib/products.mjs';

const status = (locale: string) => pathOf('pages', 'product_status', locale);
const ROWS = ['what', 'who', 'before', 'after', 'features', 'limits', 'example', 'area', 'status', 'page'];
const pair = (a: string, b: string) => `${status('tr-TR')}?compare=${a},${b}`;
const table = '[data-compare-table]';

for (const locale of LOCALE_CODES) {
  test(`two products stand side by side with every row filled, ${locale}`, async ({ page }) => {
    await open(page, `${status(locale)}?compare=identity-management,idpass`);
    const rows = page.locator(`${table} tbody tr`);
    expect(await rows.evaluateAll((list) => list.map((r) => (r as HTMLElement).dataset.row))).toEqual(ROWS);
    for (const row of await rows.all()) {
      await expect(row.getByRole('rowheader')).toHaveText(/\S/);
      await expect(row.getByRole('cell')).toHaveCount(2);
      for (const text of await row.locator('[data-value]').allInnerTexts()) expect(text.trim().length).toBeGreaterThan(2);
    }
    await expect(page.locator('[data-compare-summary]')).toContainText('idpass');
    await expect(page.locator('.site-header a[hreflang*="-"][href*="compare="]').first()).toHaveAttribute('href', /compare=identity-management,idpass$/);
    await expect(page.locator('[data-compare]')).not.toContainText(/undefined|null|\[object|\{/);
  });
}

test('any two products fill every row that is shown', async ({ page }) => {
  const slugs = [...groups.flatMap((g) => g.items.map((i) => i.slug)), 'corecore', 'idp-pass'];
  await open(page, pair('crm', 'erp'));
  const problems = await page.evaluate((ids) => {
    const out: string[] = [];
    const click = (id: string) => document.querySelector<HTMLButtonElement>(`[data-pick="${id}"]`)!.click();
    for (const id of ids) {
      document.querySelectorAll<HTMLButtonElement>('[data-remove]:not([hidden])').forEach((b) => b.click());
      click(id);
      click(id === 'crm' ? 'erp' : 'crm');
      const rows = [...document.querySelectorAll('[data-compare-table] tbody tr')];
      // A row stands while one product has a text; the sentence below the table names what both lack.
      const missing = (document.querySelector('[data-missing]')!.textContent!.match(/“/g) ?? []).length;
      if (rows.length + missing !== 10) out.push(`${id}: ${rows.length} rows, ${missing} named as missing`);
      for (const cell of document.querySelectorAll('[data-compare-table] [data-value]')) if (!cell.textContent!.trim()) out.push(`${id}: empty cell`);
    }
    return out;
  }, slugs);
  expect(problems).toEqual([]);
});

test('choosing from the list: the tray names both products, a third one replaces the second', async ({ page }) => {
  await open(page, status('tr-TR'));
  const slot = (i: number) => page.locator('[data-slot]').nth(i);
  const pick = async (word: string, id: string) => {
    await page.locator('#lab-query').fill(word);
    await page.locator(`[data-pick="${id}"]`).click();
  };
  await expect(page.locator(table)).toBeHidden();
  await pick('crm', 'crm');
  await expect(slot(0).getByText('CRM', { exact: true })).toBeVisible();
  await expect(page.locator(table)).toBeHidden();
  await pick('erp', 'erp');
  await expect(slot(1)).toContainText('ERP');
  await expect(page.locator(table)).toBeVisible();
  await expect(page).toHaveURL(/\?compare=crm,erp$/);
  await pick('bordro', 'payroll');
  await expect(slot(0)).toContainText('CRM');
  await expect(slot(1)).toContainText('Bordro');
  await expect(page.locator('[data-pick="erp"]')).toHaveAttribute('aria-pressed', 'false');
  await expect(page).toHaveURL(/\?compare=crm,payroll$/);
  // Clearing the search keeps the chosen products.
  await page.locator('[data-library] button[type=reset]').click();
  await expect(slot(0)).toContainText('CRM');
  // The keyboard place stays in the tray after a product is removed.
  await slot(0).getByRole('button').click();
  await expect(page.locator(table)).toBeHidden();
  await expect(page).toHaveURL(/\?compare=payroll$/);
  expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
  await expect(page.locator('.site-header a[hreflang="de-DE"]')).toHaveAttribute('href', /\?compare=payroll$/);
  await slot(1).getByRole('button').click();
  await expect(page).not.toHaveURL(/compare/);
});

test('a ready pair opens its comparison, and the address brings it back', async ({ page }) => {
  await open(page, status('tr-TR'));
  await page.locator('[data-pair]').first().click();
  await expect(page.locator(table)).toBeVisible();
  await expect(page.locator(table)).toBeInViewport();
  await expect(page.locator('#lab-comparison')).toBeFocused();
  const names = await page.locator(`${table} thead th`).allInnerTexts();
  await page.reload();
  await expect(page.locator(`${table} thead th`)).toHaveCount(3);
  expect(await page.locator(`${table} thead th`).allInnerTexts()).toEqual(names);
});

test('unknown or repeated products in the address are left out', async ({ page }) => {
  await open(page, `${status('tr-TR')}?compare=crm,crm,%3Cb%3E,nothing`);
  await expect(page.locator('[data-slot]').first()).toContainText('CRM');
  await expect(page.locator(table)).toBeHidden();
});

test('every product page is linked in the HTML itself', async ({ request }) => {
  const html = await (await request.get(status('tr-TR'))).text();
  const outside = html.replace(/<template[\s\S]*?<\/template>|<script[\s\S]*?<\/script>/g, '');
  for (const { slug } of groups.flatMap((g) => g.items)) expect(outside, slug).toMatch(new RegExp(`<a [^>]*href="[^"]*/portfoy/${slug}"`));
});

for (const locale of LOCALE_CODES) {
  test(`no sideways page scroll and no broken header word, ${locale}`, async ({ page }) => {
    await open(page, `${status(locale)}?compare=ai-chatbots,social-media`);
    for (const [width, zoom] of [[320, 100], [320, 200], [390, 100], [703, 100], [768, 100], [1366, 100]]) {
      await page.setViewportSize({ width, height: 800 });
      await page.evaluate((z) => { document.documentElement.style.fontSize = z + '%'; }, zoom);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width} at ${zoom} %`).toBeLessThanOrEqual(width);
      if (zoom > 100) continue;
      const broken = await page.evaluate(() => {
        const out: string[] = [];
        for (const head of document.querySelectorAll('[data-compare-table] th')) {
          const walk = document.createTreeWalker(head, NodeFilter.SHOW_TEXT);
          for (let n = walk.nextNode(); n; n = walk.nextNode()) for (const m of n.textContent!.matchAll(/[^\s-]+/g)) {
            const range = document.createRange();
            range.setStart(n, m.index!);
            range.setEnd(n, m.index! + m[0].length);
            if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(m[0]);
          }
        }
        return out;
      });
      expect(broken, String(width)).toEqual([]);
    }
  });
}

for (const [scheme, width] of [['light', 320], ['dark', 320], ['light', 1366], ['dark', 1366]] as const) {
  test(`axe with an open comparison, ${scheme} at ${width}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    await open(page, `${status('de-DE')}?compare=erp,identity-management`);
    await expect(page.locator(table)).toBeVisible();
    const result = await new AxeBuilder({ page }).include('[data-compare]').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
  });
}

test('going back with the keyboard, no control hides under the tray', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, pair('crm', 'erp'));
  await page.locator('#planned [data-more]').first().focus();
  for (let i = 0; i < 8; i += 1) {
    await page.keyboard.press('Shift+Tab');
    const gap = await page.evaluate(async () => {
      await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const tray = document.querySelector('.tray')!;
      const now = document.activeElement!;
      // Controls above or inside the tray cannot hide under it.
      if (!(tray.compareDocumentPosition(now) & Node.DOCUMENT_POSITION_FOLLOWING) || tray.contains(now)) return 0;
      return now.getBoundingClientRect().top - tray.getBoundingClientRect().bottom;
    });
    expect(gap).toBeGreaterThanOrEqual(-1);
  }
});

test('the summary names what both products offer, in every language', async ({ page }) => {
  for (const [locale, name] of [['tr-TR', 'Tek hesapla giriş'], ['en-GB', 'One account for everything'], ['en-US', 'One account for everything'], ['de-DE', 'Ein Konto für alles']]) {
    await open(page, `${status(locale)}?compare=identity-management,idpass`);
    await expect(page.locator('[data-shared]'), locale).toContainText(name);
  }
});

test('a text that is not written yet is not shown as a difference', async ({ page }) => {
  await open(page, pair('idpass', 'corecore'));
  await expect(page.locator('[data-sides]')).not.toContainText('henüz yazılmadı');
  // The directory data grows product by product, so this takes any product that has no text yet.
  const empty = await page.evaluate(() => Object.entries(JSON.parse(document.querySelector('[data-compare-data]')!.textContent!).products as Record<string, any>).find(([, p]) => !p.rows.who)?.[0]);
  test.skip(!empty, 'every product has its full text');
  await open(page, pair('idpass', empty!));
  await expect(page.locator('[data-sides] > div').nth(1)).toContainText('henüz yazılmadı');
});

for (const keyboard of [false, true]) {
  test(`removing the last product keeps the place in the list, ${keyboard ? 'keyboard' : 'mouse'}`, async ({ page }) => {
    for (const width of [390, 1366]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, `${status('tr-TR')}?compare=erp`);
      await page.locator('#planned .area').nth(4).evaluate((el) => window.scrollTo({ top: el.getBoundingClientRect().top + scrollY, behavior: 'instant' }));
      const remove = page.locator('[data-slot]').first().getByRole('button');
      if (keyboard) await remove.focus();
      const target = (await remove.boundingBox())!;
      const before = await page.evaluate(() => scrollY);
      // A press at the point itself: locator.click() scrolls the page a little on its own first.
      if (keyboard) await page.keyboard.press('Enter');
      else await page.mouse.click(target.x + target.width / 2, target.y + target.height / 2);
      await expect(page).not.toHaveURL(/compare/);
      expect(Math.abs(await page.evaluate(() => scrollY) - before), String(width)).toBeLessThan(2);
      const box = await page.evaluate(() => { const r = document.activeElement!.getBoundingClientRect(); return [r.top, innerHeight - r.bottom]; });
      expect(Math.min(...box), 'focus stays in view').toBeGreaterThanOrEqual(0);
    }
  });
}

test('long names stand in full in the tray, and large text does not cover the list', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const locale of LOCALE_CODES) for (const zoom of [100, 200]) {
    await open(page, `${status(locale)}?compare=ai-chatbots,ai-agents`);
    await page.evaluate((z) => { document.documentElement.style.fontSize = z + '%'; }, zoom);
    for (const name of await page.locator('[data-slot] [data-name]').all()) expect(await name.evaluate((el) => el.scrollWidth - el.clientWidth), `${locale} ${zoom}`).toBeLessThanOrEqual(0);
    await expect.poll(() => page.locator('.tray').evaluate((el) => getComputedStyle(el).position !== 'sticky' || el.getBoundingClientRect().height < innerHeight * 0.4), { message: `${locale} ${zoom}` }).toBe(true);
  }
});

test('the ready pairs and the way back to the products are one press away', async ({ page }) => {
  await open(page, pair('crm', 'erp'));
  await page.locator('[data-change]').click();
  await expect(page.locator('#directory-title')).toBeInViewport();
  await expect(page).toHaveURL(/compare=crm,erp/);
  await page.locator('a[href="#compare-pairs"]').click();
  await expect(page.locator('[data-pair]').first()).toBeInViewport();
});

test('two products of one area still differ in the summary', async ({ page }) => {
  await open(page, pair('erp', 'accounting'));
  const sides = page.locator('[data-sides] > div');
  const points = [await sides.nth(0).locator('li').allInnerTexts(), await sides.nth(1).locator('li').allInnerTexts()];
  for (const list of points) expect(list.length).toBeGreaterThan(0);
  expect(points[0]).not.toEqual(points[1]);
});

for (const moves of [true, false]) {
  test(`a shared link ${moves ? 'leaves a reader alone who already scrolls' : 'opens at the comparison'}, slow page`, async ({ page }) => {
    await open(page, status('tr-TR'));
    let release = () => {};
    const held = new Promise<void>((done) => { release = done; });
    await page.route('**/slow.png', async (route) => { await held; await route.abort(); });
    await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const img = new Image(); img.src = '/slow.png'; document.body.append(img); }));
    await page.goto('/' + pair('crm', 'erp'), { waitUntil: 'domcontentloaded' });
    await expect(page.locator(table)).toBeVisible();
    if (moves) {
      await page.keyboard.press('Shift');
      await page.evaluate(() => window.scrollTo({ top: 600, behavior: 'instant' }));
    }
    release();
    await page.waitForLoadState('load');
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    if (moves) expect(await page.evaluate(() => scrollY)).toBe(600);
    else await expect(page.locator('#lab-comparison')).toBeInViewport();
  });
}
