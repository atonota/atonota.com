// Only long words may hyphenate: with hyphenate-limit-chars 12 5 5 a word needs twelve
// characters, so no word of ten letters or fewer (with or without punctuation) breaks.
import { expect, test } from '@playwright/test';
import { PAGES, live, open } from './helpers';

const GERMAN = PAGES.filter((p) => p === 'de' || p.startsWith('de/'));

async function shortWordBreaks(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!el || el.closest('script, style, svg, .sr-only, pre')) continue;
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const text = node.textContent || '';
      const re = /[^\s\-–]+/g;
      for (let m = re.exec(text); m; m = re.exec(text)) {
        const letters = m[0].replace(/[^\p{L}]/gu, '').length;
        if (letters === 0 || letters > 10) continue;
        const range = document.createRange();
        range.setStart(node, m.index);
        range.setEnd(node, m.index + m[0].length);
        const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
        if (rects.length > 1 && new Set(rects.map((r) => Math.round(r.top))).size > 1) out.push(`${el.tagName.toLowerCase()} "${m[0]}"`);
      }
    }
    return out;
  });
}

test('no German word of ten letters or fewer is hyphenated at 320 px', async ({ page, browserName }, testInfo) => {
  await page.setViewportSize({ width: 320, height: 640 });
  const problems: string[] = [];
  for (const path of GERMAN) {
    await open(page, path);
    for (const hit of await shortWordBreaks(page)) problems.push(`/${path}: ${hit}`);
  }
  const support = await page.evaluate(() => ({
    limitChars: CSS.supports('hyphenate-limit-chars', '12 5 5'),
    webkitBefore: CSS.supports('-webkit-hyphenate-limit-before', '5'),
  }));
  testInfo.annotations.push({ type: 'hyphenation', description: `${browserName}: ${JSON.stringify(support)}, ${problems.length} short-word breaks` });
  console.log(`[${browserName}] hyphenation support ${JSON.stringify(support)}; short-word breaks: ${problems.length}`);
  expect(problems).toEqual([]);
});

// Linux WebKit (GitHub Actions) has no German hyphenation dictionary, and WebKit ignores
// overflow-wrap while hyphens is auto, so long German words pushed pages sideways at 200 % text.
// Simulated here by giving the page a language without a dictionary: the head script must notice
// that hyphenation does not work and switch to the last-resort word break (never break-all).
// The longest German pages: shareholder information, cookie policy, leadership, sitemap, contact.
const LONG_GERMAN = live([
  // The investor relations page has a featured title with one long word ("Unternehmenspräsentation").
  'de/investor-relations',
  'de/investor-relations/aktionaersinformationen',
  'de/rechtliches/cookies',
  'de/ueber-uns/fuehrung',
  'de/sitemap',
  'de/kontakt',
  'de/rechtliches/datenschutz',
  'de/ueber-uns/corporate-governance',
  'de/wertschoepfung',
  // The field review compares options with compounds such as "Datenübertragungskosten".
  'de/investitionsschwerpunkte/cloud-computing',
  'de/investitionsschwerpunkte/verteidigungstechnologien',
  // The legal notice carries the long registered address.
  'de/impressum',
]);
for (const [path, lang] of LONG_GERMAN.flatMap((p) => [[p, 'zz-ZZ'], [p, 'zxx']] as const)) {
  test(`without a hyphenation dictionary (lang ${lang}) /${path} still fits 320 px at 200 % text`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    await page.evaluate((code) => {
      document.documentElement.lang = code;
      document.documentElement.style.fontSize = '200%';
      (window as any).checkHyphenation?.();
    }, lang);
    await page.waitForTimeout(50);
    expect(await page.evaluate(() => document.documentElement.classList.contains('no-hyphenation')), 'fallback switched on').toBe(true);
    const overflow = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    const forced = await page.evaluate(() =>
      Array.from(document.querySelectorAll('body *')).some((el) => {
        const s = getComputedStyle(el);
        return s.wordBreak === 'break-all' || s.overflowWrap === 'anywhere';
      }),
    );
    expect(forced, 'no forced break rules').toBe(false);
  });
}

test('where hyphenation works, the fallback stays off', async ({ page, browserName }) => {
  await open(page, 'de/ueber-uns');
  // Premise first: does this browser hyphenate German at all? (Linux WebKit in CI has no dictionary.)
  const hyphenates = await page.evaluate(() => {
    const t = document.createElement('div');
    t.lang = 'de-DE';
    t.style.cssText = 'position:absolute;visibility:hidden;width:6em;font-size:16px;overflow-wrap:normal;word-break:normal;hyphens:auto;-webkit-hyphens:auto;';
    t.textContent = 'Auftragsverarbeitungsvertrag';
    document.body.appendChild(t);
    const fits = t.scrollWidth <= t.clientWidth + 1;
    t.remove();
    return fits;
  });
  test.skip(!hyphenates, `${browserName} on this system has no German hyphenation dictionary, so the fallback is rightly on`);
  expect(await page.evaluate(() => document.documentElement.classList.contains('no-hyphenation'))).toBe(false);
});

// The same simulation with the menu and every submenu open (the CI failures on Linux WebKit),
// and the forced-split check: without a dictionary only words longer than their line may break.
for (const path of live(['de', 'de/portfolio/corecore', 'de/karriere', 'de/ueber-uns', ...LONG_GERMAN])) {
  test(`without a hyphenation dictionary /${path}: open submenus fit, only over-long words break`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    await page.evaluate(() => {
      document.documentElement.lang = 'zz-ZZ';
      (window as any).checkHyphenation?.();
    });
    const splits = await page.evaluate(() => {
      const out: string[] = [];
      const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement;
        if (!el || el.closest('script, style, svg, .sr-only, pre, .table-wrap')) continue;
        let block: Element | null = el;
        while (block && getComputedStyle(block).display.startsWith('inline')) block = block.parentElement;
        if (!block) continue;
        const bs = getComputedStyle(block);
        let width = (block as HTMLElement).clientWidth - parseFloat(bs.paddingLeft) - parseFloat(bs.paddingRight);
        if (block === el && /flex|grid/.test(bs.display)) {
          const kids = Array.from(block.children);
          width -= kids.reduce((sum, k) => sum + k.getBoundingClientRect().width, 0) + kids.length * (parseFloat(bs.columnGap) || 0);
        }
        const text = node.textContent || '';
        const re = /[^\s\-–]+/g;
        for (let m = re.exec(text); m; m = re.exec(text)) {
          const range = document.createRange();
          range.setStart(node, m.index);
          range.setEnd(node, m.index + m[0].length);
          const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
          if (rects.length < 2 || new Set(rects.map((r) => Math.round(r.top))).size < 2) continue;
          const full = rects.reduce((sum, r) => sum + r.width, 0);
          if (full <= width - 1) out.push(`${el.tagName.toLowerCase()} "${m[0]}" (${Math.round(full)} <= ${Math.round(width)})`);
        }
      }
      return out;
    });
    expect(splits, 'a word that fits its line is never split').toEqual([]);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    await page.waitForTimeout(50);
    const problems: string[] = [];
    const overflow = () => page.evaluate(() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - document.documentElement.clientWidth);
    if ((await overflow()) > 0) problems.push(`menu closed: ${await overflow()}px`);
    const toggle = page.locator('.nav-toggle');
    if (await toggle.isVisible()) {
      await toggle.click();
      for (const [i, button] of (await page.locator('#site-nav .nav-group-btn').all()).entries()) {
        if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click();
        await page.waitForTimeout(30);
        const o = await overflow();
        if (o > 0) problems.push(`submenu ${i + 1} open: ${o}px`);
      }
    }
    expect(problems).toEqual([]);
  });
}
