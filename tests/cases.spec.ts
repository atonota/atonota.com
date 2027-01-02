// The use case page: every text is readable without a script; with one, four choices lead to an explained start.
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { examples, goals } from '../src/data/cases.mjs';
import { products } from '../src/lib/products.mjs';
import { open, pageOverflow, pathOf, smallText } from './helpers';

const TR = pathOf('pages', 'cases', 'tr-TR')!;
const DE = pathOf('pages', 'cases', 'de-DE')!;

for (const locale of LOCALE_CODES) {
  test(`without a script every example and all 73 product links are readable, ${locale}`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(pathOf('pages', 'cases', locale)!);
    const slugs = await page.locator('main a[href]').evaluateAll((links) => links.map((a) => a.getAttribute('href')!.split('/').pop()!));
    const missing = products.map((p) => p.translations[locale].slug).filter((slug) => !slugs.includes(slug));
    expect(missing).toEqual([]);
    await expect(page.locator('.finder')).toBeHidden();
    await expect(page.locator('.plain dd')).toHaveCount(9);
    await expect(page.locator('.plain dd').last()).toBeVisible();
    for (const example of examples) {
      const box = page.locator(`#case-${example.id}`);
      if (!(await box.evaluate((el) => (el as HTMLDetailsElement).open))) {
        // WebKit without a script can lose a click that Playwright sends while it is still scrolling.
        await box.locator('summary').scrollIntoViewIfNeeded();
        await box.locator('summary').click();
      }
      await expect(box.locator('.end')).toBeVisible();
      if (example.decision) await expect(box.locator('.prompt')).toBeVisible();
      for (const outcome of await box.locator('[data-outcome]').all()) await expect(outcome).toBeVisible();
      await expect(box.locator('.steps-of-case li')).toHaveCount(example.steps.length);
    }
    await context.close();
  });
}

test('each choice changes the result and the reasons', async ({ page }) => {
  await open(page, TR);
  const finder = page.locator('.finder');
  const pick = (group: string, value: string) => finder.locator(`input[name="case-${group}"][value="${value}"]`).check({ force: true });
  await expect(finder.locator('[data-result-chain] li')).toHaveCount(4);
  await expect(finder.locator('[data-result-later] li')).toHaveCount(goals[0].chain.length - 4);
  await pick('goal', 'cash');
  await expect(finder.locator('h3')).toHaveText(goals.find((g) => g.id === 'cash')!.title['tr-TR']);
  await expect(finder.locator('[data-status]')).toContainText(goals.find((g) => g.id === 'cash')!.title['tr-TR']);
  await pick('size', 'group');
  await expect(finder.locator('[data-result-chain] li')).toHaveCount(5);
  await expect(finder.locator('[data-later]')).toBeHidden();
  await pick('goal', 'decision');
  await pick('sector', 'nonprofit');
  await expect(finder.locator('[data-sector-product]')).toHaveAttribute('href', `/${pathOf('products', 'product-non-profits', 'tr-TR')}`);
  const first = finder.locator('[data-matches] li').first();
  await expect(finder.locator('[data-status]')).toContainText(examples.find((e) => e.id === 'donation')!.title['tr-TR']);
  await expect(first.locator('a')).toHaveAttribute('href', '#case-donation');
  await expect(first).toContainText('Hedefiniz aynı.');
  await expect(first).toContainText('Sektörünüz aynı.');
  const before = await finder.locator('[data-order] li').first().textContent();
  await pick('role', 'it');
  await expect(finder.locator('[data-order] li').first()).not.toHaveText(before!);
  await first.locator('a').click();
  await expect(page.locator('#case-donation .end')).toBeVisible();
});

test('an example with a decision goes on after the choice, by keyboard too', async ({ page }) => {
  await open(page, TR);
  const box = page.locator('#case-chairs');
  await expect(box.locator('.later')).toBeHidden();
  await box.locator('input').first().focus();
  await page.keyboard.press('Space');
  await expect(box.locator('.later')).toBeVisible();
  await expect(box.locator('[data-outcome="two"]')).toBeVisible();
  await expect(box.locator('[data-outcome="one"]')).toBeHidden();
  await page.keyboard.press('ArrowRight');
  await expect(box.locator('[data-outcome="one"]')).toBeVisible();
  await expect(box.locator('[data-outcome="two"]')).toBeHidden();
});

test('an address with the name of an example opens that example', async ({ page }) => {
  await open(page, `${TR}#case-drawing`);
  await expect(page.locator('#case-drawing .end')).toBeVisible();
});

for (const width of [320, 1366]) {
  test(`the selected surface covers exactly the chosen option at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, DE);
    const problems = await page.evaluate(() => {
      const out: string[] = [];
      document.querySelectorAll('details').forEach((d) => { d.open = true; });
      for (const seg of document.querySelectorAll('.seg')) {
        for (const option of seg.querySelectorAll('.seg-option')) {
          option.querySelector('input')!.click();
          const a = option.getBoundingClientRect();
          const b = seg.querySelector('.seg-mark')!.getBoundingClientRect();
          if (Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y), Math.abs(a.width - b.width), Math.abs(a.height - b.height)) > 1.5) out.push(option.textContent!.trim());
        }
      }
      return out;
    });
    expect(problems).toEqual([]);
  });
}

test('the page follows the motion contract', async ({ page }) => {
  await open(page, TR);
  const mark = page.locator('.finder .seg-mark').first();
  const read = () => mark.evaluate((el) => { const s = getComputedStyle(el); return [s.transitionProperty, s.transitionDuration, s.transitionTimingFunction].join(' '); });
  expect(await read()).toBe('transform 0.26s cubic-bezier(0.65, 0, 0.35, 1)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  expect(parseFloat((await read()).split(' ')[1])).toBeLessThanOrEqual(0.001);
});

test('320 px with everything open: no sideways scroll, no small text, also at 200 % text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const locale of LOCALE_CODES) {
    await open(page, pathOf('pages', 'cases', locale)!);
    await page.evaluate(() => {
      document.querySelectorAll<HTMLDetailsElement>('main details').forEach((d) => { d.open = true; });
      document.querySelectorAll<HTMLInputElement>('.decision input').forEach((input) => input.click());
    });
    expect(await pageOverflow(page), locale).toBe(0);
    expect(await smallText(page), locale).toEqual([]);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    await expect.poll(() => pageOverflow(page), `${locale} at 200 %`).toBe(0);
    const cut = await page.locator('.seg-option').evaluateAll((options) => options.filter((o) => o.scrollWidth > o.clientWidth + 1 || o.scrollHeight > o.clientHeight + 1).map((o) => o.textContent!.trim()));
    expect(cut, `${locale}: cut option text`).toEqual([]);
  }
});

for (const scheme of ['light', 'dark'] as const) {
  test(`axe with everything open, ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: scheme === 'light' ? 320 : 1366, height: 900 });
    await open(page, TR);
    await page.evaluate(() => {
      document.querySelectorAll<HTMLDetailsElement>('main details').forEach((d) => { d.open = true; });
      document.querySelectorAll<HTMLInputElement>('.decision input').forEach((input) => input.click());
    });
    const { violations } = await new AxeBuilder({ page }).include('main').analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
  });
}
