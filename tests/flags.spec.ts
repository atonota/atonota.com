// Flags next to the language names: one small one-colour drawing per language, decoration only.
import { expect, test, type Locator } from '@playwright/test';
import { LOCALES } from '../src/lib/registry.mjs';
import { answerLanguage, blockTrackers, open, pageOverflow, pathOf, ready } from './helpers';

const COUNT = LOCALES.length;
const names = LOCALES.map((l) => l.name);

/** Each option must hold exactly one decorative flag; returns the drawings in order. */
async function drawings(options: Locator, where: string) {
  const rows = await options.evaluateAll((els) =>
    els.map((el) => {
      const flags = Array.from(el.querySelectorAll('svg.flag'));
      const svg = flags[0];
      const paints = flags.flatMap((f) => [f, ...f.querySelectorAll('*')]).flatMap((n) => ['fill', 'stroke'].map((a) => n.getAttribute(a)).filter((v) => v !== null));
      return {
        flags: flags.length,
        hidden: svg?.getAttribute('aria-hidden'),
        focusable: svg?.getAttribute('focusable'),
        paints: [...new Set(paints)].filter((v) => v !== 'currentColor' && v !== 'none'),
        // Every shape names its paint itself or takes it from its group; nothing falls back to black.
        unpainted: Array.from(svg?.querySelectorAll('path') ?? []).filter((p) => !p.closest('[fill]')).length,
        extras: svg ? svg.querySelectorAll('[id], [opacity], [fill-opacity], [stroke-opacity], [style], image, use, text, title').length : -1,
        drawing: svg?.innerHTML ?? '',
      };
    }),
  );
  expect(rows, where).toHaveLength(COUNT);
  for (const { drawing, ...row } of rows) {
    expect(row, where).toEqual({ flags: 1, hidden: 'true', focusable: 'false', paints: [], unpainted: 0, extras: 0 });
    expect(drawing.length, where).toBeGreaterThan(0);
  }
  expect(new Set(rows.map((r) => r.drawing)).size, `${where}: every flag is different`).toBe(COUNT);
  return rows.map((r) => r.drawing);
}

test('every language in the menu has its own flag; the button shows the flag of the current language', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  for (const [i, l] of LOCALES.entries()) {
    await open(page, pathOf('pages', 'home', l.code));
    const flags = await drawings(page.locator('#dd-language > li'), l.code);
    const button = page.locator('.lang-btn');
    await expect(button.locator('svg.flag')).toHaveCount(1);
    expect(await button.locator('svg.flag').evaluate((el) => el.innerHTML)).toBe(flags[i]);
    await expect(button).toContainText(l.name);
    await button.click();
    await expect(page.locator('#dd-language')).toBeVisible();
    // The names stay the only text, and the chosen row keeps its tick.
    for (const other of LOCALES.filter((x) => x.code !== l.code)) {
      await expect(page.locator('#dd-language').getByRole('link', { name: other.name, exact: true })).toBeVisible();
    }
    await expect(page.locator('#dd-language .lang-current svg:not(.flag)')).toBeVisible();
  }
});

test('the error page shows a flag at every language link', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  // The page is opened by its file name, so the status is 200 as for any other page.
  await open(page, '404.html');
  const header = await drawings(page.locator('.min-langs > li'), '404 header');
  const footer = await drawings(page.locator('.site-footer [data-language-links] > li'), '404 footer');
  expect(footer).toEqual(header);
  expect((await page.locator('.min-langs a').allInnerTexts()).map((t) => t.trim())).toEqual(names);
  expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
});

test('the language window shows a flag at every choice and fits small screens', async ({ browser }) => {
  for (const [width, height, size] of [[320, 568, 16], [320, 568, 32], [640, 320, 16], [1366, 900, 16]] as const) {
    const where = `${width} x ${height}, text ${size}px`;
    const context = await browser.newContext({ locale: 'tr-TR', timezoneId: 'Europe/Istanbul', viewport: { width, height } });
    await blockTrackers(context);
    const page = await context.newPage();
    await page.goto(pathOf('pages', 'home', 'de-DE'));
    await ready(page);
    const dialog = page.locator('dialog.language-dialog');
    await expect(dialog).toBeVisible();
    await page.evaluate((px) => { document.documentElement.style.fontSize = `${px}px`; }, size);
    await drawings(dialog.locator('.choice'), where);
    expect(await dialog.evaluate((el) => el.scrollWidth - el.clientWidth), where).toBeLessThanOrEqual(0);
    const wide = await dialog.locator('.choice').evaluateAll((els) => els.filter((el) => el.scrollWidth > el.clientWidth + 1).map((el) => el.textContent!.trim()));
    expect(wide, where).toEqual([]);
    await context.close();
  }
});

test('at 320 the open language menu stays inside the screen, also with enlarged text', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await answerLanguage(page);
  for (const l of LOCALES) {
    for (const size of [16, 32]) {
      // Linux WebKit has no dictionary: the page sets the class itself there, and the test leaves it on.
      for (const noDictionary of [false, true]) {
        const where = `${l.code}, text ${size}px, no dictionary ${noDictionary}`;
        await open(page, pathOf('pages', 'home', l.code));
        await page.evaluate((px) => { document.documentElement.style.fontSize = `${px}px`; }, size);
        await page.evaluate((on) => { if (on) document.documentElement.classList.add('no-hyphenation'); }, noDictionary);
        await page.locator('.nav-toggle').click();
        await page.locator('.lang-btn').click();
        await expect(page.locator('#dd-language')).toBeVisible();
        const outside = await page.locator('.lang-btn, .lang-btn *, #dd-language .lang-option, #dd-language .lang-option > :not(.sr-only)').evaluateAll((els) =>
          els
            .filter((el) => !el.closest('.sr-only'))
            .map((el) => ({ el, r: el.getBoundingClientRect() }))
            .filter(({ r }) => r.left < -0.5 || r.right > document.documentElement.clientWidth + 0.5)
            .map(({ el }) => `${el.tagName.toLowerCase()} ${el.textContent!.trim()}`),
        );
        expect(outside, where).toEqual([]);
        expect(await page.locator('#site-nav').evaluate((el) => el.scrollWidth - el.clientWidth), where).toBeLessThanOrEqual(0);
        expect(await pageOverflow(page), where).toBeLessThanOrEqual(0);
      }
    }
  }
});
