import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test, expect, type Locator, type Page } from '@playwright/test';
import { open, pathOf } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { pick } from '../src/i18n/pick.mjs';
import { cases } from '../src/data/product-cases/index.mjs';

/** Visible words forced onto two lines. Allowed: a word wider than its whole line, and a
 * word of eleven letters or more at a syllable where hyphens are on (the rule in src/styles/global.css). */
async function brokenWords(page: Page, selector: string) {
  return page.locator(selector).first().evaluate((root) => {
    const out: string[] = [];
    const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (n.parentElement!.closest('script, style, noscript, .sr-only') || getComputedStyle(n.parentElement!).visibility === 'hidden') continue;
      const syllables = getComputedStyle(n.parentElement!).hyphens === 'auto';
      for (const m of n.textContent!.matchAll(/[^\s-]+/g)) {
        if (syllables && m[0].replace(/\P{L}/gu, '').length > 10) continue;
        const range = document.createRange();
        range.setStart(n, m.index);
        range.setEnd(n, m.index + m[0].length);
        const rects = [...range.getClientRects()];
        if (new Set(rects.map((r) => Math.round(r.top))).size < 2) continue;
        let box = n.parentElement!;
        while (getComputedStyle(box).display === 'inline') box = box.parentElement!;
        const style = getComputedStyle(box);
        const line = box.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
        if (rects.reduce((sum, r) => sum + r.width, 0) <= line) out.push(m[0]);
      }
    }
    return out;
  });
}

/** The section heading names the options. */
const TITLE = /^(Etkileşimli örnek|Interactive example|Interaktives Beispiel)$/;

for (const locale of LOCALE_CODES) {
  const path = pathOf('products', 'product-billing', locale);
  const text = pick(cases.billing, locale);

  test('the product example puts cause and result together without headings or questions in ' + locale, async ({ page }) => {
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, path);
      const lab = page.locator('product-lab');
      await expect(lab.getByRole('heading')).toHaveCount(0);
      expect(await lab.innerText()).not.toContain('?');
      const result = lab.getByRole('status');
      const box = async (part: Locator) => {
        await expect(part).toBeVisible();
        return (await part.boundingBox())!;
      };
      const cause = [await box(lab.getByText(text.story)), await box(lab.locator('[data-choice]').first()), await box(lab.locator('[data-reset-example]'))];
      const effect = [await box(result), await box(lab.getByText(text.why)), await box(lab.locator('[data-frame]:visible'))];
      const inOrder = (boxes: typeof cause) => boxes.every((part, i) => !i || part.y >= boxes[i - 1].y + boxes[i - 1].height);
      if (width === 320) expect(inOrder([...cause, ...effect])).toBe(true);
      else {
        expect(inOrder(cause) && inOrder(effect)).toBe(true);
        // Side by side: the result starts beside the situation and no lower than the options.
        expect(effect[0].x).toBeGreaterThan(cause[1].x + cause[1].width);
        expect(effect[0].y).toBeLessThan(cause[1].y);
      }
      // The result is the largest text of the example.
      const size = (part: Locator) => part.evaluateAll(all => Math.max(...all.map(el => parseFloat(getComputedStyle(el).fontSize))));
      expect(await size(result)).toBeGreaterThan(await size(lab.locator('p:not([role=status], [data-result]), button, dt, dd, strong')));
      expect((await page.locator('[data-comparison]').boundingBox())!.y).toBeGreaterThan(effect[2].y + effect[2].height);
    }
  });

  test('each option changes the announced result in ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, path);
    const lab = page.locator('product-lab');
    const group = lab.getByRole('group', { name: TITLE });
    await expect(group).toHaveAccessibleDescription(text.story);
    await expect(group.getByRole('button')).toHaveText(text.options);
    const result = lab.getByRole('status');
    await expect(result).toHaveCount(1);
    await expect(result).toHaveText(text.results[0]);
    const height = () => lab.evaluate(el => el.getBoundingClientRect().height);
    const before = await height();
    for (const i of [1, 2]) {
      const button = group.getByRole('button').nth(i);
      await button.focus();
      await page.keyboard.press(i === 1 ? 'Enter' : 'Space');
      await expect(button).toHaveAttribute('aria-pressed', 'true');
      await expect(group.locator('[aria-pressed=true]')).toHaveCount(1);
      await expect(result).toHaveText(text.results[i]);
      expect(await height(), 'a choice never moves the page').toBe(before);
    }
    // A screen reader meets the sentence once: the copies that keep the height are hidden from it.
    expect(await lab.ariaSnapshot()).toContain(text.results[2]);
    expect((await lab.ariaSnapshot()).split(text.results[2])).toHaveLength(2);
    await lab.locator('[data-reset-example]').click();
    await expect(result).toHaveText(text.results[0]);
    await expect(group.getByRole('button').first()).toHaveAttribute('aria-pressed', 'true');
  });

  test('200 % text at 320 px: the product example keeps its words whole and inside the box in ' + locale, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 800 });
    await open(page, path);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    for (const option of await page.locator('product-lab [data-choice]').all()) {
      await option.click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
      expect(await page.locator('[data-product-lab] :is(div, p, button, dl, dd, h2, h3, h4):not(.sr-only)').evaluateAll(all =>
        all.filter(el => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).display !== 'inline').map(el => el.outerHTML.slice(0, 80)))).toEqual([]);
      expect(await brokenWords(page, '[data-product-lab]')).toEqual([]);
    }
  });

  test('without JavaScript the product example reads as a whole and offers no dead control in ' + locale, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    const lab = page.locator('product-lab');
    for (const part of [text.story, text.results[0], text.why]) await expect(lab.getByText(part).filter({ visible: true })).toHaveCount(1);
    await expect(lab.locator('button:visible, input:visible')).toHaveCount(0);
    // The note says which option the result belongs to.
    await expect(lab.locator('noscript p')).toContainText(text.options[0]);
    await expect(lab.locator('noscript p')).toBeVisible();
    await context.close();
  });
}

for (const path of ['tr/portfoy/crm','tr/portfoy/accounts-payable','en-gb/portfolio/construction','de/portfolio/erp']) {
  test('interactive product example '+path, async ({page})=>{
    await open(page,path);
    const lab = page.locator('[data-product-lab]');
    await expect(lab.getByRole('status')).toHaveCount(1);
    const before = await lab.locator('[data-frame]:visible').innerText();
    await lab.locator('button[data-choice="1"]').click();
    await expect.poll(()=>lab.locator('[data-frame]:visible').innerText()).not.toEqual(before);
    await lab.locator('[data-reset-example]').click();
    await expect.poll(()=>lab.locator('[data-frame]:visible').innerText()).toEqual(before);
  });
}
for (const path of ['tr/sektorler/lojistik','tr/kurucu-rehberleri/pilot-proje']) {
  test('interactive guide '+path, async ({page})=>{
    await open(page,path);
    const lab=page.locator('[data-guide-lab]');
    await expect(lab).toBeVisible();
    await expect(lab.locator('[data-reset]')).toHaveCount(1);
  });
}
test('homepage paths',async ({page})=>{
  await open(page,'tr');
  await expect(page.locator('[data-company-lab]')).toBeVisible();
});
test('public design plan and downloadable edition',async ({page})=>{
  await page.goto('plan/index.html');
  await expect(page.locator('#list a')).toHaveCount(118);
  await page.locator('#query').fill('CRM');
  await expect(page.locator('#list a').filter({hasText:/CRM/i}).first()).toContainText(/CRM/i);
  const pdf=await page.request.get('plan/atonota.pdf');
  expect(pdf.ok()).toBeTruthy();
  const file=(await pdf.body()).toString('latin1');
  expect(file.slice(0,4)).toBe('%PDF');
  // Built by scripts/plan-pdf.mjs, which refuses joining marks in the texts. One page for each plan.
  expect(file.match(/\/Type\s*\/Page\b/g)).toHaveLength(118);
  // The page has changed since? Build the PDF again: node scripts/plan-pdf.mjs
  expect(file.match(/% plan ([0-9a-f]{64})/)?.[1]).toBe(createHash('sha256').update(readFileSync('public/plan/index.html')).digest('hex'));
  const title=file.match(/\/Title\s*<FEFF([0-9A-F]+)>/)?.[1]??'';
  expect(String.fromCharCode(...(title.match(/.{4}/g)??[]).map(code=>parseInt(code,16)))).toBe('AtonotA sayfa bileşenleri planı');
});

import { productExample } from '../src/components/ProductLabExamples';
import { groups } from '../src/lib/products.mjs';
for (const lang of ['tr','de','en']) {
  test('all products have complete alternative example states in '+lang,()=>{
    const items = groups.flatMap(area=>area.items);
    expect(items.length).toBe(73);
    for(const {slug} of items) {
      const example = productExample(slug,lang)!;
      expect(example,slug).toBeDefined();
      expect(example.frames.length,slug).toBeGreaterThan(1);
      expect(new Set(example.frames.map(f=>JSON.stringify(f.cells))).size,slug).toBeGreaterThan(1);
      for(const {action,cells} of example.frames) {
        expect(cells,slug).toHaveLength(example.labels.length);
        // Dates name their month, units are words, and no mark stands for a word.
        for(const value of [...cells,...example.labels]) {
          expect(value,slug).not.toMatch(/[—✓↩≤#★→·]|\d\/\d|\d (?:h|s|ms|min|dk)\b|^1 (?:days|Tage)$|\bfps\b/);
          expect(value,slug).not.toMatch(lang==='tr' ? /\d%|\d:\d/ : /%\d|\b\d\d\.\d\d\b(?! ?%)/);
        }
        for(const value of [action,...example.labels]) expect(value.trim(),slug).not.toBe('');
        // The second editorial sample intentionally omits the link and image description.
        const missing = cells.flatMap((v,i)=>v.trim()?[]:[i]);
        const second = action === example.frames[1].action;
        expect(missing,slug).toEqual(second && slug==='email-marketing' ? [3] :
          second && slug==='web-content' ? [3,4] : []);
      }
    }
  });
}
