import { expect, test } from '@playwright/test';
import { label, live, localeOfPath, open, overlappingControls, pageOverflow, PAGES, SAMPLE_PAGES, smallText, VIEWPORTS } from './helpers';

// Mobile first: every page is accepted at 320 CSS px first; the sample pages then at every width in order.
for (const path of PAGES) {
  test(`layout ${label(path)} at 320: no page overflow, no text below 14px, one h1, right lang`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    expect(await pageOverflow(page), 'horizontal overflow at 320').toBeLessThanOrEqual(0);
    expect(await smallText(page), 'text below 14px at 320').toEqual([]);
    expect(await page.locator('h1').count(), 'h1 count').toBe(1);
    const lang = path === '404.html' ? 'en-GB' : localeOfPath(path);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
  });
}

for (const path of SAMPLE_PAGES) {
  test(`layout ${label(path)} at every width: no page overflow, no text below 14px, one h1`, async ({ page }) => {
    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await open(page, path);
      expect(await pageOverflow(page), `horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(0);
      expect(await smallText(page), `text below 14px at ${vp.name}`).toEqual([]);
      expect(await page.locator('h1').count(), `h1 count at ${vp.name}`).toBe(1);
    }
  });
}

// German is the longest language: at 320 px no element may be wider than its box
// (scroll containers for tables, code and diagrams are the only exception) and no heading is cut.
for (const path of PAGES.filter((p) => localeOfPath(p) === 'de-DE')) {
  test(`german worst case ${label(path)} at 320`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await open(page, path);
    const problems = await page.evaluate(() => {
      const out: string[] = [];
      for (const el of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
        if (el.closest('svg, .table-wrap, pre, .sr-only, script, style')) continue;
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden' || style.display === 'contents') continue;
        if (['auto', 'scroll'].includes(style.overflowX)) continue;
        // A clipping box (image masks, scaled for the scroll parallax) only counts when text in it
        // reaches past its edges.
        if (['hidden', 'clip'].includes(style.overflowX)) {
          const box = el.getBoundingClientRect();
          // Visually hidden headings (clipped to one pixel on purpose) are read by screen readers only.
          if (el.clientWidth <= 1) continue;
          const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
          for (let n = walker.nextNode(); n; n = walker.nextNode()) {
            if (!n.textContent?.trim() || n.parentElement?.closest('.sr-only')) continue;
            const range = document.createRange();
            range.selectNodeContents(n);
            if (Array.from(range.getClientRects()).some((r) => r.width > 0 && (r.right > box.right + 1 || r.left < box.left - 1))) {
              out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} clips text "${(n.textContent || '').trim().slice(0, 30)}"`);
              break;
            }
          }
          continue;
        }
        // Visually hidden headings (clipped to one pixel on purpose) are read by screen readers only.
        if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 1) {
          out.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${el.scrollWidth}>${el.clientWidth} "${(el.textContent || '').trim().slice(0, 30)}"`);
        }
      }
      for (const h of Array.from(document.querySelectorAll<HTMLElement>('h1, h2, h3, h4'))) {
        const r = h.getBoundingClientRect();
        if (r.width > 0 && (r.right > document.documentElement.clientWidth + 1 || r.left < -1)) out.push(`heading outside the viewport: ${h.textContent}`);
      }
      return out;
    });
    expect(problems).toEqual([]);
  });
}

// Every published page in every language at 320 px with a 200% root font size: first as it
// loads, then with the menu and every submenu open. Nothing may push the page sideways.
for (const path of PAGES) {
  test(`200% root text at 320 px on ${label(path)}, menu closed and open`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
    });
    await page.waitForTimeout(50);
    const problems: string[] = [];
    const closed = await pageOverflow(page);
    if (closed > 0) problems.push(`menu closed: ${closed}px`);
    const toggle = page.locator('.nav-toggle');
    if (await toggle.isVisible()) {
      await toggle.click();
      // Opening one submenu closes the others, so each one is measured on its own.
      const buttons = await page.locator('#site-nav .nav-group-btn').all();
      for (const [i, button] of buttons.entries()) {
        if ((await button.getAttribute('aria-expanded')) !== 'true') await button.click();
        await page.waitForTimeout(30);
        const wide = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          return Array.from(document.querySelectorAll<HTMLElement>('#site-nav *'))
            .filter((el) => el.getBoundingClientRect().right > vw + 1)
            .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} "${(el.textContent || '').trim().slice(0, 24)}"`);
        });
        for (const w of wide) problems.push(`submenu ${i + 1}: ${w}`);
        const open = await pageOverflow(page);
        if (open > 0) problems.push(`submenu ${i + 1} open: ${open}px`);
      }
    }
    expect(problems).toEqual([]);
  });
}

// The reader may enlarge the root font; the layout reflows instead of scrolling sideways.
for (const path of SAMPLE_PAGES) {
  test(`layout ${label(path)}: 200% root font size and short viewports`, async ({ page }) => {
    for (const vp of [
      { name: '320x568', width: 320, height: 568 },
      { name: '812x375', width: 812, height: 375 },
      { name: '1366x500', width: 1366, height: 500 },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await open(page, path);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      await page.waitForTimeout(50);
      expect(await pageOverflow(page), `horizontal overflow at 200% ${vp.name}`).toBeLessThanOrEqual(0);
      expect(await overlappingControls(page), `overlapping controls at 200% ${vp.name}`).toEqual([]);
      // A sticky header must leave most of a short viewport to the content.
      const headerShare = await page.evaluate(() => {
        const header = document.querySelector('.site-header') as HTMLElement;
        const style = getComputedStyle(header);
        if (style.position !== 'sticky' && style.position !== 'fixed') return 0;
        return header.getBoundingClientRect().height / window.innerHeight;
      });
      expect(headerShare, `sticky header share of the viewport at 200% ${vp.name}`).toBeLessThanOrEqual(0.4);
    }
  });
}

test('tables scroll inside their own container at 320', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  let overflowing = 0;
  // Tables on published pages: the privacy notice and the accessibility statement.
  for (const path of live(['de/investor-relations/aktionaersinformationen', 'en-gb/careers', 'de/rechtliches/datenschutz', 'en-gb/accessibility', 'tr/yasal/gizlilik'])) {
    await open(page, path);
    const wraps = page.locator('main .table-wrap');
    expect(await wraps.count(), `a table on ${path}`).toBeGreaterThan(0);
    expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    for (const wrap of await wraps.all()) {
      await expect(wrap).toHaveAttribute('role', 'region');
      const box = await wrap.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth, tab: el.getAttribute('tabindex'), name: el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') }));
      expect(box.name, `${path}: the scroll region has a name`).toBeTruthy();
      // A scroll box joins the Tab order only while it really overflows.
      if (box.scroll > box.client + 1) {
        overflowing += 1;
        expect(box.tab, `${path}: overflowing table box is focusable`).toBe('0');
        const hint = wrap.locator('xpath=preceding-sibling::*[1][@data-scroll-hint]');
        if (await hint.count()) await expect(hint, `${path}: a hint says that the table goes on`).toBeVisible();
      } else expect(box.tab, `${path}: a table that fits is not a Tab stop`).toBeNull();
    }
    // The caption reads without sideways scrolling, and stays in view while the table scrolls.
    for (const wrap of await wraps.all()) {
      const outside = await wrap.evaluate((el) => {
        const label = el.querySelector('caption > span');
        if (!label) return 0;
        const over = () => {
          const a = label.getBoundingClientRect(), b = el.getBoundingClientRect();
          return Math.max(b.left - a.left, a.right - b.right);
        };
        const first = over();
        el.scrollLeft = el.scrollWidth;
        const last = over();
        el.scrollLeft = 0;
        return Math.max(first, last);
      });
      expect(outside, `${path}: the caption fits the visible width`).toBeLessThanOrEqual(1);
    }
    const breaks = await page.evaluate(() =>
      Array.from(document.querySelectorAll('th, td')).map((c) => {
        const s = getComputedStyle(c);
        return `${s.wordBreak} ${s.overflowWrap}`;
      }),
    );
    for (const b of breaks) {
      expect(b).not.toContain('break-all');
      expect(b).not.toContain('anywhere');
    }
  }
  expect(overflowing, 'at least one table is wider than 320 px and scrolls').toBeGreaterThan(0);
});

// Words only break at spaces and hyphens, or by hyphenation of long words (see hyphenation.spec.ts).
// A word that fits on a line never breaks without hyphenation; forced break rules are never used.
for (const path of SAMPLE_PAGES) {
  test(`no word is split by force at 320 on ${label(path)}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, path);
    const split = await page.evaluate(() => {
      const out: string[] = [];
      for (const el of Array.from(document.querySelectorAll<HTMLElement>('body *'))) {
        const s = getComputedStyle(el);
        if (s.wordBreak === 'break-all' || s.overflowWrap === 'anywhere') out.push(`forced rule on ${el.tagName}`);
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const el = node.parentElement;
        if (!el || el.closest('script, style, svg, .sr-only, pre')) continue;
        const style = getComputedStyle(el);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        let block: Element | null = el;
        while (block && getComputedStyle(block).display.startsWith('inline')) block = block.parentElement;
        // The line box is the block's content box (list items and cards have padding). When the text is
        // an anonymous item of a flex or grid row (a check mark and its text), its siblings take room too.
        const bs = block ? getComputedStyle(block) : null;
        let width = block ? (block as HTMLElement).clientWidth - parseFloat(bs!.paddingLeft) - parseFloat(bs!.paddingRight) : document.documentElement.clientWidth;
        if (block && block === el && /flex|grid/.test(bs!.display)) {
          const kids = Array.from(block.children);
          width -= kids.reduce((sum, k) => sum + k.getBoundingClientRect().width, 0) + kids.length * (parseFloat(bs!.columnGap) || 0);
        }
        const text = node.textContent || '';
        const re = /[^\s\-–]+/g;
        for (let m = re.exec(text); m; m = re.exec(text)) {
          const range = document.createRange();
          range.setStart(node, m.index);
          range.setEnd(node, m.index + m[0].length);
          const rects = Array.from(range.getClientRects()).filter((r) => r.width > 0);
          if (rects.length < 2 || new Set(rects.map((r) => Math.round(r.top))).size < 2) continue;
          // hyphenate-limit-chars is 12 5 5 because browsers count punctuation: a word of ten
          // letters or fewer must never break; a part of a longer compound may hyphenate.
          const letters = m[0].replace(/[^\p{L}]/gu, '').length;
          const hyphenated = style.hyphens === 'auto' || (style as any).webkitHyphens === 'auto';
          const full = rects.reduce((sum, r) => sum + r.width, 0);
          if (letters <= 10 && full <= width) out.push(`short word split: ${el.tagName.toLowerCase()} "${m[0]}"`);
          else if (!hyphenated && full <= width) out.push(`word split without hyphenation: ${el.tagName.toLowerCase()} "${m[0]}"`);
        }
      }
      return out;
    });
    expect(split).toEqual([]);
  });
}
