// The ecosystem page: the map, the planner, the examples and the product list work with a mouse, a finger and
// the keyboard, and the whole text is in the HTML for readers and crawlers without JavaScript.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { groups } from '../src/lib/products.mjs';
import { focusIndicatorProblem, open, overlappingControls, pageOverflow, pathOf, smallText, standaloneControls, tabKeys } from './helpers';

const PATH = 'tr/ekosistem';
const choose = (page: Page, name: string, value: string) => page.locator(`input[name="eco-${name}"][value="${value}"]`).evaluate((el) => (el as HTMLInputElement).click());
const steps = (page: Page) => page.locator('[data-plan-steps] > li');

for (const locale of LOCALE_CODES) {
  test(`without JavaScript the whole page is in the HTML (${locale})`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 700 } });
    const page = await context.newPage();
    await page.goto(pathOf('pages', 'ecosystem', locale));
    const main = page.locator('main');
    await expect(main.locator('[data-eco-products] li a')).toHaveCount(73);
    for (const link of [main.locator('[data-eco-products] li a').first(), main.locator('[data-eco-products] li a').last()]) await expect(link).toBeVisible();
    await expect(main.locator('[data-panel]:visible')).toHaveCount(13);
    await expect(main.locator('[data-case]:visible')).toHaveCount(4);
    expect(await main.locator('[data-case] [data-step]:visible').count()).toBe(await main.locator('[data-case] [data-step]').count());
    await expect(main.locator('[data-plan-source] [data-key]')).not.toHaveCount(0);
    // Controls that need a script do not appear.
    await expect(main.locator('[data-eco] button:visible')).toHaveCount(0);
    await expect(main).not.toContainText(/\{\{|undefined|\[object/);
    await context.close();
  });
}

for (const width of [320, 1366]) {
  test(`the map shows one part at a time and lights up its connections at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page, PATH);
    const map = page.locator('[data-eco-map]');
    await expect(map.locator('[data-panel]:visible')).toHaveCount(1);
    for (const id of ['idpass', 'sales', 'tools']) {
      const button = map.locator(`[data-node="${id}"] > button`);
      await button.click();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(button).toBeInViewport();
      await expect(map.locator('button[aria-expanded="true"]')).toHaveCount(1);
      await expect(map.locator('[data-panel]:visible')).toHaveCount(1);
      await expect(page.locator(`#${await button.getAttribute('aria-controls')}`)).toBeVisible();
      expect(await map.locator('[data-linked]').count()).toBeGreaterThan(0);
    }
    // A connection inside the panel opens that part and moves the focus to it.
    await map.locator('[data-node="sales"] > button').click();
    await map.locator('[data-panel]:visible a[href="#eco-finance"]').click();
    await expect(map.locator('[data-node="finance"] > button')).toBeFocused();
    await expect(map.locator('[data-node="finance"] > button')).toHaveAttribute('aria-expanded', 'true');
  });
}

test('an area shows its products, and a product shows what it connects to', async ({ page }) => {
  await open(page, PATH);
  const map = page.locator('[data-eco-map]');
  for (const group of groups) {
    await map.locator(`[data-node="${group.id}"] > button`).click();
    await expect(map.locator('[data-product-buttons] button:visible')).toHaveCount(group.items.length);
  }
  await map.locator('[data-node="sales"] > button').click();
  // The page numbers its products; the link in the list tells which number CRM has.
  const key = await page.locator('[data-eco-products] li:has(a[href$="/crm"])').getAttribute('data-slug');
  const crm = map.locator(`[data-product-buttons] [data-product="${key}"]:visible`);
  await crm.click();
  await expect(crm).toHaveAttribute('aria-pressed', 'true');
  const detail = map.locator('.product-detail:visible');
  // The details open right below the pressed button.
  const below = (await detail.boundingBox())!.y - (await crm.boundingBox())!.y;
  expect(below).toBeLessThan(120);
  await expect(detail.locator('a')).toHaveAttribute('href', /\/crm$/);
  const next = detail.locator('[data-product]').first();
  const slug = await next.getAttribute('data-product');
  await next.click();
  await expect(map.locator(`[data-product-buttons] [data-product="${slug}"]:visible`)).toHaveAttribute('aria-pressed', 'true');
});

test('a second press closes the open part', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await open(page, PATH);
  const button = page.locator('[data-node="people"] > button');
  await button.click();
  await button.click();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('[data-panel]:visible')).toHaveCount(0);
});

test('on a phone the answer is in view beside every choice', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await open(page, PATH);
  const answer = page.locator('[data-plan-outcome]');
  for (const [name, value] of [['role', 'viewer'], ['job', 'hire'], ['sector', 'health'], ['country', 'in']]) {
    const label = page.locator(`label:has(input[name="eco-${name}"][value="${value}"])`);
    const before = await answer.innerText();
    await label.click();
    await expect(answer).toBeInViewport({ ratio: 1 });
    expect(await answer.innerText()).not.toBe(before);
  }
});

test('choosing a part leaves the drawing in place', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PATH);
  const boxes = () => page.locator('[data-node] > button').evaluateAll((list) => list.map((el) => { const r = el.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height].map(Math.round); }));
  const before = await boxes();
  for (const id of ['sales', 'developers', 'industries', 'corecore']) {
    await page.locator(`[data-node="${id}"] > button`).click();
    expect(await boxes()).toEqual(before);
  }
});

test('the planner answers each choice: permission, approval, sector and country', async ({ page }) => {
  await open(page, PATH);
  const plan = page.locator('[data-eco-plan]');
  await choose(page, 'role', 'manager');
  await choose(page, 'job', 'quote');
  await expect(plan).toHaveAttribute('data-outcome', 'done');
  const full = await steps(page).count();
  expect(full).toBe(9);
  await choose(page, 'role', 'member');
  await expect(plan).toHaveAttribute('data-outcome', 'waiting');
  await choose(page, 'role', 'viewer');
  await expect(plan).toHaveAttribute('data-outcome', 'stopped');
  await expect(page.locator('[data-plan-steps] > [data-skipped]')).not.toHaveCount(0);
  // The adviser may prepare an invoice, but may not open a new employee record.
  await choose(page, 'role', 'adviser');
  await choose(page, 'job', 'hire');
  await expect(plan).toHaveAttribute('data-outcome', 'stopped');
  await choose(page, 'job', 'invoice');
  await expect(plan).toHaveAttribute('data-outcome', 'waiting');

  const rules = page.locator('[data-plan-rules]');
  await choose(page, 'country', 'tr');
  await expect(rules).toContainText('KVKK');
  await expect(rules).toContainText('30');
  await choose(page, 'country', 'ca');
  await expect(rules).toContainText('CCPA');
  await expect(rules).not.toContainText('KVKK');
  await choose(page, 'sector', 'construction');
  await expect(page.locator('[data-plan-steps] a[href$="/insaat-yonetimi"]')).toHaveCount(1);
  await expect(plan.getByRole('status')).not.toBeEmpty();
  for (const rule of await rules.locator('> li').all()) await expect(rule.locator('dt')).toHaveCount(3);
});

test('the options stand in one frame and the chosen ground slides to the new choice', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PATH);
  for (const group of await page.locator('[data-slide]').all()) {
    // The decision of an example appears after its last step.
    const id = await group.evaluate((el) => el.closest<HTMLElement>('[data-case]')?.dataset.case);
    if (id) {
      const example = page.locator(`[data-case="${id}"]`);
      await page.locator(`label:has(input[name="eco-case"][value="${id}"])`).click();
      while (await example.locator('[data-next]').isVisible()) await example.locator('[data-next]').click();
    }
    const thumb = group.locator('[data-thumb]');
    
    const last = group.locator('label').last();
    await last.click();
    await expect(last.locator('input')).toBeChecked();
    if (id === undefined) await expect(thumb).toHaveCSS('transition-duration', /0\.26s/);
    await expect.poll(async () => {
      const a = (await thumb.boundingBox())!;
      const b = (await last.boundingBox())!;
      return Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.width - b.width), Math.abs(a.height - b.height));
    }).toBeLessThanOrEqual(1);
    const frame = await group.evaluate((el) => { const s = getComputedStyle(el); return [s.borderTopWidth, s.borderRightWidth, s.borderBottomWidth, s.borderLeftWidth]; });
    expect(new Set(frame).size).toBe(1);
    expect(frame[0]).not.toBe('0px');
  }
});

for (const width of [320, 1366]) {
  test(`an example runs step by step to both endings at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await open(page, PATH);
    const root = page.locator('[data-eco-cases]');
    for (const [index, item] of (await root.locator('[data-case]').all()).entries()) {
      await root.locator('input[name="eco-case"]').nth(index).evaluate((el) => (el as HTMLInputElement).click());
      await expect(item).toBeVisible();
      await expect(root.locator('[data-case]:visible')).toHaveCount(1);
      await expect(item.locator('[data-step]:visible')).toHaveCount(1);
      const next = item.locator('[data-next]');
      const back = item.locator('[data-back]');
      await expect(back).toBeHidden();
      await next.click();
      await expect(item.locator('[data-step]:visible')).toHaveCount(2);
      await back.click();
      await expect(item.locator('[data-step]:visible')).toHaveCount(1);
      await expect(back).toBeHidden();
      await expect(next).toBeFocused();
      while (await next.isVisible()) await next.click();
      // One step back from the decision, then on again.
      await back.click();
      await expect(item.locator('[data-choice]')).toBeHidden();
      await next.click();
      const options = item.locator('[data-choice] label');
      await expect(options.first()).toBeVisible();
      await expect(item.locator('[data-result]:visible')).toHaveCount(0);
      const results = new Set<string>();
      for (const option of await options.all()) {
        await option.click();
        await expect(option.locator('input')).toBeChecked();
        await expect(item.locator('[data-result]:visible')).toHaveCount(1);
        results.add(await item.locator('[data-result]:visible').innerText());
      }
      expect(results.size).toBe(await options.count());
      await item.locator('[data-restart]').click();
      await expect(item.locator('[data-step]:visible')).toHaveCount(1);
      await expect(item.locator('[data-result]:visible')).toHaveCount(0);
    }
  });
}

test('the product list filters by area and every link is a product page', async ({ page }) => {
  await open(page, PATH);
  const list = page.locator('[data-eco-products]');
  for (const group of groups) {
    await choose(page, 'area', group.id);
    await expect(list.locator('li a:visible')).toHaveCount(group.items.length);
    await expect(list.getByRole('status')).toContainText(String(group.items.length));
  }
  await choose(page, 'area', 'all');
  await expect(list.locator('li a:visible')).toHaveCount(73);
});

test('every part of the page can be reached and used with the keyboard', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await open(page, PATH);
  await page.locator('[data-node="idpass"] > button').focus();
  await page.keyboard.press(keys.next);
  await page.keyboard.press(keys.prev);
  await expect(page.locator('[data-node="idpass"] > button')).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(page.locator('[data-node="idpass"] > button')).toHaveAttribute('aria-expanded', 'true');
  const role = page.locator('input[name="eco-role"]:checked');
  await role.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('input[name="eco-role"]').nth(1)).toBeChecked();
  expect(await focusIndicatorProblem(page)).toBe('');
});

for (const locale of LOCALE_CODES) {
  test(`320 px, 200 % text and both themes (${locale})`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, pathOf('pages', 'ecosystem', locale));
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    expect(await smallText(page)).toEqual([]);
    expect(await overlappingControls(page)).toEqual([]);
    expect((await standaloneControls(page)).filter((c) => c.h < 43.5).map((c) => c.name)).toEqual([]);
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      for (const width of [320, 1366]) {
        await page.setViewportSize({ width, height: 800 });
        // The observer moves the chosen ground in the frame after the new width.
        await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 50)))));
        const found = await new AxeBuilder({ page }).include('main').analyze();
        expect(found.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3)}`), `${scheme} ${width}`).toEqual([]);
      }
    }
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 800 });
      expect(await pageOverflow(page), `200 % at ${width}`).toBeLessThanOrEqual(0);
      expect(await overlappingControls(page), `200 % at ${width}`).toEqual([]);
    }
  });
}

test('the page shows no question and no joining marks', async ({ page }) => {
  await open(page, PATH);
  const text = await page.locator('[data-eco]').allInnerTexts();
  expect(text.join('\n')).not.toMatch(/[?;–—·]/);
});

test('scenario: the steps behind an open approval say that they come later', async ({ page }) => {
  await open(page, 'tr/ekosistem');
  const later = page.locator('[data-plan-steps] .later');
  await page.locator('input[name="eco-role"][value="member"]').check({ force: true });
  await expect(page.locator('[data-eco-plan]')).toHaveAttribute('data-outcome', 'waiting');
  await expect(later.filter({ visible: true })).toHaveCount(3);
  await page.locator('input[name="eco-role"][value="manager"]').check({ force: true });
  await expect(page.locator('[data-eco-plan]')).toHaveAttribute('data-outcome', 'done');
  await expect(later.filter({ visible: true })).toHaveCount(0);
});

// The answer sticks to the lower edge on a phone. A focused choice must never lie below it (WCAG 2.4.11).
for (const path of ['tr/ekosistem', 'de/oekosystem']) {
  test(`the answer never covers the focused choice, /${path}`, async ({ page, browserName }) => {
    const keys = tabKeys(browserName);
    for (const [width, height] of [[320, 568], [640, 320]]) {
      await page.setViewportSize({ width, height });
      await open(page, path);
      const covered = () => page.evaluate(() => {
        const input = document.activeElement as HTMLInputElement;
        if (!input.closest('.choices-column')) return null;
        const label = input.closest('label')!.getBoundingClientRect();
        const answer = document.querySelector('[data-plan-outcome]')!.getBoundingClientRect();
        return Math.min(label.bottom, answer.bottom) - Math.max(label.top, answer.top) > 2 ? input.value : '';
      });
      await page.locator('input[name="eco-role"]').first().focus();
      await page.keyboard.press(keys.next);
      await page.keyboard.press(keys.prev);
      for (let group = 0; group < 4; group += 1) {
        for (let i = 0; i < 8; i += 1) {
          await page.keyboard.press('ArrowDown');
          expect(await covered()).toBe('');
        }
        await page.keyboard.press(keys.next);
      }
    }
  });
}

test('the chosen ground stands under its text as soon as the page is open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/tr/ekosistem');
  const off = await page.evaluate(() => {
    const frames = [...document.querySelectorAll<HTMLElement>('.slide-choice [data-slide]')].filter((f) => f.offsetWidth && f.querySelector('input:checked'));
    return new Promise<number[]>((done) => {
      const look = () => frames.every((f) => f.hasAttribute('data-ready'))
        ? done(frames.map((f) => Math.abs(f.querySelector('[data-thumb]')!.getBoundingClientRect().left - f.querySelector('input:checked')!.parentElement!.getBoundingClientRect().left)))
        : requestAnimationFrame(look);
      look();
    });
  });
  expect(off.length).toBeGreaterThan(1);
  for (const gap of off) expect(gap).toBeLessThanOrEqual(1);
});
