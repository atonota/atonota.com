// A box with a border is closed: no element shows three sides, or two sides that meet in a corner, and a
// list with a line on one side does not hold items with lines on top. A single straight line, two parallel
// lines and a full frame are fine.
import { expect, test } from '@playwright/test';
import { PAGES, label, open } from './helpers';

// The components are the same in every language, so one language covers every layout.
const TURKISH = PAGES.filter((path) => /^(tr(\/|$)|404)/.test(path));
const PARTS = 6;

for (let part = 0; part < PARTS; part += 1) {
  test(`no box has an open side, part ${part + 1} of ${PARTS}`, async ({ page }) => {
    test.setTimeout(240_000);
    const paths = TURKISH.filter((_, i) => i % PARTS === part);
    expect(paths.length).toBeGreaterThan(0);
    const problems: string[] = [];
    for (const path of paths) {
      await open(page, path);
      for (const width of [320, 1366]) {
        await page.setViewportSize({ width, height: 900 });
        const found = await page.evaluate(() => {
          const sides = ['Top', 'Right', 'Bottom', 'Left'] as const;
          const lines = (el: Element) => {
            const style = getComputedStyle(el) as unknown as Record<string, string>;
            return sides.map((s) => parseFloat(style[`border${s}Width`]) > 0 && !/^(none|hidden)$/.test(style[`border${s}Style`]) && !/^rgba\(.*, 0\)$|^transparent$/.test(style[`border${s}Color`]));
          };
          const name = (el: Element) => `${el.tagName.toLowerCase()}.${el.classList[0] ?? ''} "${(el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`;
          const out: string[] = [];
          for (const el of Array.from(document.querySelectorAll('body *'))) {
            if (el.closest('svg')) continue;
            const [top, right, bottom, left] = lines(el);
            const count = [top, right, bottom, left].filter(Boolean).length;
            if (count === 3 || (count === 2 && !(top && bottom) && !(left && right))) out.push(`open box: ${name(el)}`);
            if (count === 1 && (left || right) && Array.from(el.children).some((child) => lines(child)[0])) out.push(`half frame: ${name(el)}`);
          }
          // These boxes stand apart from each other, so two parallel lines are not enough for them.
          for (const el of Array.from(document.querySelectorAll('.brief__steps[data-group="data"] > li'))) if (lines(el).includes(false)) out.push(`open box: ${name(el)}`);
          return out;
        });
        problems.push(...found.map((f) => `${label(path)} at ${width}: ${f}`));
      }
    }
    expect(problems).toEqual([]);
  });
}
