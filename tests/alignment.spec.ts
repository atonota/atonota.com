// Every block on a detail page starts at the site container's start edge, as on listing pages
// and the home page. Readable line length comes from max-inline-size, not from centred columns.
// The complementary side column (aside) on wide screens is not part of the main column.
import { expect, test } from '@playwright/test';
import { ROUTES, open, rel } from './helpers';

const DETAILS = ROUTES.filter((r) => r.kind === 'detail').map((r) => rel(r.path));

for (const path of DETAILS) {
  test(`one start edge on /${path} at 1366 and 1920 px`, async ({ page }) => {
    for (const width of [1366, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      const rows = await page.evaluate(() => {
        // Text inside a boxed component (card, notice, call to action ...) is measured by its box.
        const BOX = '.lab-heading, .card, .quote, .notice, .link-row, .faq details, .cta, .stat, .table-wrap, .form, .timeline > li, .venture, .event, .person, .allocation > li, .feature-story, .split, .fact, .facts > div, .office, .pillars > li, .bento > li, .steps > li, .icon-list > li, .people-group, .tabs, .detail-aside, aside';
        const edge = (el: Element) => (el.closest(BOX) ?? el).getBoundingClientRect().left;
        // The side column (aside) of a detail page is a column of its own and keeps its own start edge.
        const visible = (el: Element) => !el.closest('.sr-only, aside') && el.getBoundingClientRect().width > 0;
        const main = document.querySelector('main')!;
        const out: { what: string; x: number }[] = [];
        const crumb = main.querySelector('.breadcrumbs');
        if (crumb) out.push({ what: 'breadcrumb', x: edge(crumb) });
        out.push({ what: 'h1', x: edge(main.querySelector('h1')!) });
        const headings = Array.from(main.querySelectorAll('h2')).filter(visible);
        const paragraphs = Array.from(main.querySelectorAll('p')).filter(visible);
        for (const [i, h2] of headings.entries()) {
          out.push({ what: `h2 "${h2.textContent!.trim().slice(0, 30)}"`, x: edge(h2) });
          const next = headings[i + 1];
          const p = paragraphs.find(
            (q) =>
              h2.compareDocumentPosition(q) & Node.DOCUMENT_POSITION_FOLLOWING &&
              (!next || q.compareDocumentPosition(next) & Node.DOCUMENT_POSITION_FOLLOWING),
          );
          if (p) out.push({ what: `p after "${h2.textContent!.trim().slice(0, 20)}"`, x: edge(p) });
        }
        return out;
      });
      const start = rows[0].x;
      const off = rows.filter((r) => Math.abs(r.x - start) > 1).map((r) => `${r.what} at ${Math.round(r.x)} (breadcrumb ${Math.round(start)})`);
      expect(off, `edges at ${width}`).toEqual([]);
    }
  });
}
