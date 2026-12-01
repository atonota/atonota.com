// Pseudo-localisation run: every interface message is about 40 percent longer and accented.
// Build and run with: npm run build:pseudo && npm run test:pseudo
import { expect, test } from '@playwright/test';
import { SAMPLE_PAGES, label, open, overlappingControls, pageOverflow } from './helpers';

test.skip(process.env.PSEUDO !== '1', 'runs only against the pseudo-localised build (PSEUDO=1)');

test('the build really is pseudo-localised', async ({ page }) => {
  await open(page, 'de');
  const text = await page.locator('.skip-link').textContent();
  expect(text).not.toBe('Zum Inhalt springen');
  expect(text).toContain('Züm');
});

for (const path of SAMPLE_PAGES) {
  test(`pseudo ${label(path)}: no overflow, no clipped text, no overlap`, async ({ page }) => {
    for (const width of [320, 375, 768, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      expect(await pageOverflow(page), `overflow at ${width}`).toBeLessThanOrEqual(0);
      expect(await overlappingControls(page), `overlap at ${width}`).toEqual([]);
      const clipped = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('body *'))
          .filter((el) => !el.closest('svg, .table-wrap, pre, .sr-only'))
          .filter((el) => {
            const s = getComputedStyle(el);
            // Visually hidden labels (clipped to one pixel on purpose) are read by screen readers only.
            if (s.clipPath !== 'none' || el.getBoundingClientRect().width <= 1) return false;
            if (!(s.overflow === 'hidden' || s.overflowX === 'hidden' || s.textOverflow === 'ellipsis') || el.scrollWidth <= el.clientWidth + 1) return false;
            // Clipped text, not clipped pictures: image masks overflow on purpose (scaled for the
            // scroll parallax). A text line that reaches past the box's edges is what counts.
            const box = el.getBoundingClientRect();
            const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
            for (let n = walker.nextNode(); n; n = walker.nextNode()) {
              if (!n.textContent?.trim()) continue;
              const range = document.createRange();
              range.selectNodeContents(n);
              for (const r of Array.from(range.getClientRects())) if (r.width > 0 && (r.right > box.right + 1 || r.left < box.left - 1)) return true;
            }
            return false;
          })
          .map((el) => `${el.tagName} "${(el.textContent || '').trim().slice(0, 30)}"`),
      );
      expect(clipped, `clipped text at ${width}`).toEqual([]);
    }
  });
}
