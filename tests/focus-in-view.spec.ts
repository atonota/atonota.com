import { expect, test } from '@playwright/test';
import { record } from '../src/scripts/access.js';
import { label, open, openFresh, tabKeys } from './helpers';

// WCAG 2.2, 2.4.12: the place reached by keyboard is never covered, not even in part, by the edge of the screen, the
// sticky header or the cookie notice. A region taller than the room for it is read by scrolling and is left out.
const PAGES = ['tr/yatirim-yaklasimi', 'tr/portfoy', 'de/kontakt', 'en-gb/glossary', 'tr/yasal/cerezler'];

for (const path of PAGES) {
  for (const [notice, width, height] of [[false, 320, 720], [true, 320, 720], [false, 1366, 768]] as const) for (const aaa of [false, true]) {
    test(`the focus is fully visible on ${label(path)} at ${width}${notice ? ' beside the cookie notice' : ''}${aaa ? ' with the AAA option' : ''}`, async ({ page, browserName }) => {
      test.slow();
      await page.setViewportSize({ width, height });
      if (aaa) await page.addInitScript((value) => localStorage.setItem('atonota-access', value), record({ level: 'aaa', own: {} }));
      await (notice ? openFresh : open)(page, path);
      const key = tabKeys(browserName).next;
      const covered: string[] = [];
      for (let i = 0; i < 60; i += 1) {
        await page.keyboard.press(key);
        const found = await page.evaluate(() => new Promise<string>((done) => requestAnimationFrame(() => requestAnimationFrame(() => {
          const el = document.activeElement!;
          const notice = document.querySelector('.consent');
          const to = notice && document.documentElement.hasAttribute('data-consent-shown') ? notice.getBoundingClientRect().top : innerHeight;
          const header = document.querySelector('.site-header')!;
          const from = getComputedStyle(header).position === 'sticky' ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
          const { top, bottom } = el.getBoundingClientRect();
          if (el === document.body || el.closest('.consent, .site-header, .skip-link, .skip-link-consent') ) return done('');
          // Only a scrolled region may be taller than the room; a link, button or field may not.
          if (bottom - top > to - from) return done(el.matches('a, button, summary, input, textarea') ? `${el.localName} taller than the screen` : '');
          done(top < from - 1 || bottom > to + 1 ? `${el.localName} "${(el.textContent ?? '').trim().slice(0, 40)}" ${Math.round(top)}..${Math.round(bottom)} of ${Math.round(from)}..${Math.round(to)}` : '');
        }))));
        if (found) covered.push(found);
      }
      expect(covered).toEqual([]);
    });
  }
}
