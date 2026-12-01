import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { SAMPLE_PAGES, label, open } from './helpers';

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
// The duration tokens of this site (the first, unreduced declaration of each --dur* in tokens.css).
const TOKENS = (() => {
  const css = readFileSync('src/styles/tokens.css', 'utf8');
  const out = new Map<string, number>();
  for (const m of css.matchAll(/(--dur[\w-]*):\s*(\d+(?:\.\d+)?)ms/g)) if (!out.has(m[1])) out.set(m[1], Number(m[2]));
  return [...out.values()].filter((v) => v > 1);
})();

/** Transition and animation durations of every element and pseudo-element, in milliseconds. */
async function motion(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const ms = (v: string) => v.split(',').map((d) => (d.trim().endsWith('ms') ? parseFloat(d) : parseFloat(d) * 1000));
    const rows: { name: string; durations: number[]; easing: string; property: string; animation: number[]; animEasing: string; timeline: string }[] = [];
    for (const el of Array.from(document.querySelectorAll('*'))) {
      for (const pseudo of [null, '::before', '::after']) {
        const s = getComputedStyle(el, pseudo);
        rows.push({
          name: `${el.tagName.toLowerCase()}${typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : ''}${pseudo ?? ''}`,
          durations: ms(s.transitionDuration),
          easing: s.transitionTimingFunction,
          property: s.transitionProperty,
          animation: s.animationName === 'none' ? [0] : ms(s.animationDuration),
          animEasing: s.animationName === 'none' ? '' : s.animationTimingFunction,
          timeline: s.animationName === 'none' ? '' : String((s as any).animationTimeline ?? 'auto'),
        });
      }
    }
    return rows;
  });
}

for (const path of SAMPLE_PAGES) {
  test(`motion ${label(path)}: only the shared curve, token durations, never "all"`, async ({ page }) => {
    await open(page, path);
    const problems: string[] = [];
    for (const row of await motion(page)) {
      // Time-based animations follow the contract like transitions. The one named exception:
      // scroll-driven animations (a view() or scroll() timeline) map position linearly.
      if (row.animEasing) {
        const scrollDriven = /view|scroll/.test(row.timeline);
        for (const easing of row.animEasing.split(/,(?![^(]*\))/)) {
          if (scrollDriven ? !['linear', EASE].includes(easing.trim()) : easing.trim() !== EASE) problems.push(`${row.name}: animation easing ${easing.trim()}`);
        }
        if (!scrollDriven) for (const d of row.animation) if (d > 0 && !TOKENS.includes(d)) problems.push(`${row.name}: animation ${d}ms is not a token`);
      }
      if (row.durations.every((d) => d === 0)) continue;
      if (row.property.split(',').some((p) => p.trim() === 'all')) problems.push(`${row.name}: transition-property all`);
      if (row.durations.some((d) => d <= 0)) problems.push(`${row.name}: zero duration in ${row.durations}`);
      for (const easing of row.easing.split(/,(?![^(]*\))/)) if (easing.trim() !== EASE) problems.push(`${row.name}: easing ${easing.trim()}`);
      for (const d of row.durations) if (d > 0 && !TOKENS.includes(d)) problems.push(`${row.name}: duration ${d}ms is not a token (${TOKENS.join(', ')})`);
    }
    expect(problems).toEqual([]);
  });

  test(`reduced motion ${label(path)}: no transition or animation longer than 1ms`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, path);
    const long = (await motion(page))
      .filter((r) => r.durations.some((d) => d > 1) || r.animation.some((d) => d > 1))
      .map((r) => `${r.name}: ${r.durations.join('/')}ms ${r.animation.join('/')}ms`);
    expect(long).toEqual([]);
  });
}

test('disclosure state changes at once, before any visual transition ends', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await open(page, 'de');
  const states = await page.locator('.nav-toggle').evaluate((el) => {
    (el as HTMLButtonElement).click();
    const afterOpen = el.getAttribute('aria-expanded');
    (el as HTMLButtonElement).click();
    return [afterOpen, el.getAttribute('aria-expanded')];
  });
  expect(states).toEqual(['true', 'false']);
});
