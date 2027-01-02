// The press room and the brand page: two pages with two jobs, their old shared address, the downloads,
// the texts to copy and the logo preview.
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES, OLD_PAGE_PATHS, localeInfo } from '../src/lib/registry.mjs';
import { COLOURS, KIT, LOGO_FILES, LONG, PAIRS, PERMISSION, PRODUCTS, SENTENCE, SHORT, USAGE, documentFile } from '../src/data/brand.mjs';
import { company } from '../src/site.config.mjs';
import { translator } from '../src/i18n/pick.mjs';
import { focusIndicatorProblem, open, overlappingControls, pageOverflow, pathOf, smallText, standaloneControls, tabKeys } from './helpers';

const press = (locale: string) => pathOf('pages', 'media', locale);
const brand = (locale: string) => pathOf('pages', 'brand', locale);
const say = (locale: string, text: string[]): string => translator(locale)(...(text as [string, string, string]));
const TITLES: Record<string, [string, string]> = {
  'de-DE': ['Presseraum', 'Marke'], 'en-GB': ['Press room', 'Brand'], 'en-US': ['Press room', 'Brand'], 'tr-TR': ['Basın odası', 'Marka'],
};
const NO_RELEASE: Record<string, string> = {
  'de-DE': 'Wir haben noch keine Pressemitteilung veröffentlicht.', 'en-GB': 'We have not published a press release yet.',
  'en-US': 'We have not published a press release yet.', 'tr-TR': 'Henüz basın bülteni yayımlamadık.',
};
/** The visible size of a file: whole kilobytes from 10 KB, one decimal for smaller files and megabytes. */
const sizeText = (bytes: number, locale: string) => {
  const big = bytes >= 1e6;
  const value = bytes / (big ? 1e6 : 1e3);
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: !big && value >= 10 ? 0 : 1 }).format(value)} ${big ? 'MB' : 'KB'}`;
};
const plain = (text: string | null) => (text ?? '').replace(/\s+/g, ' ').trim();

/** Keeps what the page writes to the clipboard, or refuses it. */
const clipboard = (page: Page, works = true) => page.addInitScript((ok) => {
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: (text: string) => { if (!ok) return Promise.reject(new Error('blocked')); (window as any).copied = text; return Promise.resolve(); } } });
}, works);
const copied = (page: Page) => page.evaluate(() => (window as any).copied);

for (const locale of LOCALE_CODES) {
  test(`press room and brand are two pages with their own titles in ${locale}`, async ({ page }) => {
    for (const [path, other, title] of [[press(locale), brand(locale), TITLES[locale][0]], [brand(locale), press(locale), TITLES[locale][1]]]) {
      await open(page, path);
      await expect(page.locator('h1')).toHaveText(title);
      await expect(page).toHaveTitle(new RegExp(`^${title}`));
      await expect(page.locator(`main a[href="/${other}"]`).filter({ visible: true }).first()).toBeVisible();
      await expect(page.locator(`link[rel=canonical]`)).toHaveAttribute('href', new RegExp(`/${path}$`));
    }
  });

  test(`the old shared address leads to the press room and names the brand page in ${locale}`, async ({ page, request }) => {
    const old = `${localeInfo(locale).prefix.slice(1)}${OLD_PAGE_PATHS.media[locale]}`;
    const html = await (await request.get(old)).text();
    expect(html).toContain(`content="0; url=/${press(locale)}"`);
    expect(html).not.toMatch(/<meta name="(robots|googlebot)" content="[^"]*noindex/); // noindex would block the old address instead of passing it on
    const body = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
    expect(body).toContain(`href="/${press(locale)}"`);
    expect(body).toContain(`href="/${brand(locale)}"`);
    await page.goto(old);
    await expect(page).toHaveURL(new RegExp(`/${press(locale)}$`));
  });

  test(`every download answers, is a real file and states its size in ${locale}`, async ({ page }) => {
    const found = new Set<string>();
    for (const path of [press(locale), brand(locale)]) {
      await open(page, path);
      const links = await page.locator('main a[href^="/brand/"]').evaluateAll((all) => all.map((a) => ({ href: a.getAttribute('href')!, text: a.textContent! })));
      for (const { href, text } of links) {
        const response = await page.request.get(href);
        expect(response.status(), href).toBe(200);
        const bytes = await response.body();
        const sign = { zip: 'PK', pdf: '%PDF', png: 'PNG', svg: '<svg' }[href.split('.').pop()!]!;
        expect(bytes.subarray(0, 8).toString('latin1'), href).toContain(sign);
        expect(plain(text), href).toContain(sizeText(bytes.length, locale));
        found.add(href);
      }
    }
    for (const file of ['atonota-kit.zip', documentFile('guide', locale), documentFile('profile', locale), ...LOGO_FILES.flatMap(([name]) => [`${name}.svg`, `${name}.png`])]) expect([...found]).toContain(`/brand/${file}`);
  });

  test(`the copy buttons of the press room copy the whole text in ${locale}`, async ({ page }) => {
    await clipboard(page);
    await open(page, press(locale));
    const texts = [say(locale, SENTENCE), say(locale, SHORT), LONG.map((part: string[]) => say(locale, part)).join('\n\n'), say(locale, PERMISSION.credit)];
    const buttons = page.locator('#texts button[data-copy-from]');
    await expect(buttons).toHaveCount(texts.length);
    for (const [i, text] of texts.entries()) {
      await buttons.nth(i).click();
      expect(await copied(page)).toBe(text);
      await expect(page.locator('#texts [data-copy-status]').nth(i)).toHaveText(/\S/);
      await expect(page.locator('#texts [data-copy-status]:not(:empty)')).toHaveCount(1);
    }
    const names = await buttons.evaluateAll((all) => all.map((b) => b.textContent!.trim()));
    expect(new Set(names).size, 'every button has its own name').toBe(names.length);
  });

  test(`the brand page copies the postal address and the credit line in ${locale}`, async ({ page }) => {
    await clipboard(page);
    await open(page, brand(locale));
    await page.locator('#permission button[data-copy-from="postal"]').click();
    expect((await copied(page)).split(/\n+/)).toEqual(PERMISSION.address);
    await page.locator('#permission button[data-copy-from="credit"]').click();
    expect(await copied(page)).toBe(say(locale, PERMISSION.credit));
  });

  test(`the press room states product status, company details and that no press release exists in ${locale}`, async ({ page }) => {
    await open(page, press(locale));
    const main = page.locator('[data-press-room]');
    await expect(main).toContainText(NO_RELEASE[locale]);
    await expect(main.locator(`a[href="/${pathOf('pages', 'developments', locale)}"]`).first()).toBeVisible();
    for (const product of PRODUCTS) await expect(main).toContainText(say(locale, product.state));
    for (const id of ['corecore', 'idp-pass']) await expect(main.locator(`a[href="/${pathOf('portfolio', id, locale)}"]`).first()).toBeVisible();
    for (const detail of [company.legal_company_name, company.registered_address, company.tax_office, company.tax_number]) await expect(main).toContainText(detail);
    await expect(page.locator(`main a[href^="mailto:${company.contact_channels.email}"]`).first()).toBeVisible();
    for (const id of ['impressum', 'portfolio', 'product_status', 'open_source', 'terms']) await expect(main.locator(`a[href="/${pathOf('pages', id, locale)}"]`).first()).toBeVisible();
    await expect(page.locator('main .faq details')).toHaveCount(7);
  });

  test(`the brand page shows rules, measured contrast, kit and permission in ${locale}`, async ({ page }) => {
    await open(page, brand(locale));
    const main = page.locator('[data-brand-centre]');
    for (const colour of COLOURS) await expect(main.locator('#colours')).toContainText(colour.hex);
    const ratios = await main.locator('[data-ratio]').allTextContents();
    expect(ratios.map(plain)).toEqual(PAIRS.map((pair: any) => `${new Intl.NumberFormat(locale, { minimumFractionDigits: 2 }).format(pair.ratio)}:1`));
    const uses = main.locator('[data-usage]');
    await expect(uses).toHaveCount(USAGE.length);
    for (const [i, rule] of USAGE.entries()) {
      await expect(uses.nth(i)).toHaveAttribute('data-usage', rule.ok ? 'right' : 'wrong');
      await expect(uses.nth(i)).toContainText(say(locale, rule.text));
      // The verdict is a word with a sign, not only a colour.
      await expect(uses.nth(i).locator('[data-verdict] svg')).toBeVisible();
      expect(plain(await uses.nth(i).locator('[data-verdict]').textContent())).not.toBe('');
    }
    for (const part of KIT) await expect(main.locator('#kit')).toContainText(part.folder);
    for (const text of PERMISSION.steps) await expect(main.locator('#permission ol')).toContainText(say(locale, text));
    await expect(main.locator('#permission')).toContainText(say(locale, PERMISSION.texts));
    // Permission is requested by post, as the terms of use say.
    for (const line of PERMISSION.address) await expect(main.locator('#postal')).toContainText(line);
    await expect(main.locator('#permission a[href^="mailto:"]')).toHaveCount(0);
  });

  test(`the background choice changes preview and downloads in ${locale}, also without JavaScript`, async ({ browser }) => {
    for (const javaScriptEnabled of [true, false]) {
      const context = await browser.newContext({ javaScriptEnabled, reducedMotion: 'reduce', viewport: { width: 320, height: 800 } });
      const page = await context.newPage();
      // Without JavaScript the language question never opens; with it `open` answers the question first.
      await (javaScriptEnabled ? open(page, brand(locale)) : page.goto(brand(locale)));
      const part = page.locator('#logo');
      const choices = part.getByRole('radio');
      await expect(choices).toHaveCount(2);
      const looks: string[] = [];
      for (const [i, ground] of [[1, 'dark'], [0, 'light']] as const) {
        // With JavaScript off, Playwright's WebKit loses every mouse event in about one run out of ten, also on an
        // empty page. The keyboard always arrives, so that round uses the arrow keys.
        if (javaScriptEnabled) await part.locator('[data-brand] label').nth(i).click();
        else {
          await choices.nth(1 - i).focus();
          await page.keyboard.press(i ? 'ArrowRight' : 'ArrowLeft');
        }
        await expect(choices.nth(i)).toBeChecked();
        const expected = LOGO_FILES.filter((file: string[]) => file[2] === ground).flatMap(([name]: string[]) => [`/brand/${name}.svg`, `/brand/${name}.png`]).sort();
        const shown = await part.locator('a[download]').filter({ visible: true }).evaluateAll((all) => all.map((a) => a.getAttribute('href')!).sort());
        expect(shown).toEqual(expected);
        const figure = part.locator('[data-preview=logo]');
        const wanted = ground === 'dark' ? 'rgb(230, 239, 235)' : 'rgb(15, 38, 32)';
        await expect(figure.locator('svg')).toHaveCSS('color', wanted);
        looks.push(await figure.evaluate((el) => getComputedStyle(el).backgroundColor));
      }
      expect(looks[0]).not.toBe(looks[1]);
      await context.close();
    }
  });
}

test('logo and symbol are drawn in the page: inline SVG, one drawing, no picture file', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => requests.push(new URL(r.url()).pathname));
  await open(page, brand('tr-TR'));
  await expect(page.locator('main img')).toHaveCount(0);
  expect(requests.filter((path) => path.startsWith('/brand/'))).toEqual([]);
  for (const name of ['logo', 'symbol']) {
    await expect(page.locator(`symbol#brand-${name}`)).toHaveCount(1);
    const box = await page.locator(`[data-preview=${name}] svg`).evaluate((el: SVGSVGElement) => { const b = el.getBBox(); return [b.width, b.height]; });
    expect(Math.min(...box)).toBeGreaterThan(20);
  }
  // The smallest sizes are drawn in their real size.
  for (const [name, width] of [['logo', 110], ['symbol', 24]] as const) {
    expect(await page.locator(`[data-smallest=${name}]`).evaluate((el) => el.getBoundingClientRect().width)).toBe(width);
  }
});

test('the logo preview keeps its own clear space', async ({ page }) => {
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, brand('tr-TR'));
    const [room, needed] = await page.locator('[data-preview="logo"]').evaluate((box) => {
      const [outer, logo] = [box.getBoundingClientRect(), box.querySelector('svg')!.getBoundingClientRect()];
      return [Math.min(logo.left - outer.left, outer.right - logo.right, logo.top - outer.top, outer.bottom - logo.bottom), (logo.width * 16) / 138];
    });
    expect(room, `${width}px`).toBeGreaterThanOrEqual(needed - 1);
  }
});

test('a colour value is copied; a refused copy leaves a message and the selected text', async ({ page, context }) => {
  await clipboard(page);
  await open(page, brand('tr-TR'));
  const first = page.locator('#colours li').first();
  await first.getByRole('button').click();
  expect(await copied(page)).toBe(COLOURS[0].hex);
  await expect(first.locator('[data-copy-status]')).toHaveText('Kopyalandı.');

  const blocked = await context.newPage();
  await clipboard(blocked, false);
  await open(blocked, press('tr-TR'));
  await blocked.locator('#texts button').first().click();
  await expect(blocked.locator('#texts [data-copy-status]').first()).toHaveText('Kopyalanamadı. Metni seçip kopyalayın.');
  expect(await blocked.evaluate(() => getSelection()!.toString().trim())).toBe(SENTENCE[0]);
  expect(await blocked.locator('#texts p').first().evaluate((el) => getComputedStyle(el).userSelect)).not.toBe('none');
});

test('without JavaScript no button is shown that cannot work', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of [press('tr-TR'), brand('tr-TR')]) {
    await page.goto(path);
    await expect(page.locator('[data-press-room] button:visible, [data-brand-centre] button:visible')).toHaveCount(0);
  }
  await context.close();
});

for (const locale of LOCALE_CODES) {
  test(`no overflow, no small text and no crowded control at 320 and 1366 in ${locale}`, async ({ page }) => {
    for (const path of [press(locale), brand(locale)]) {
      for (const width of [320, 1366]) {
        await page.setViewportSize({ width, height: 900 });
        await open(page, path);
        expect(await pageOverflow(page), `${path} ${width}`).toBeLessThanOrEqual(0);
        expect(await smallText(page), `${path} ${width}`).toEqual([]);
        // No text is squeezed into a column of single letters.
        const squeezed = await page.locator('[data-press-room] :is(p, li, dd, h3, h4), [data-brand-centre] :is(p, li, dd, h3, h4)').evaluateAll((all) => all
          .flatMap((el) => [el, ...el.querySelectorAll(':scope > span:not(.sr-only)')])
          .filter((el) => el.textContent!.trim().length > 20 && el.getBoundingClientRect().height > 0 && el.getBoundingClientRect().width < 90)
          .map((el) => el.textContent!.trim().slice(0, 40)));
        expect(squeezed, `${path} ${width}`).toEqual([]);
        expect(await overlappingControls(page), `${path} ${width}`).toEqual([]);
        const low = (await standaloneControls(page)).filter((c) => c.h < 43.9);
        expect(low, `${path} ${width}`).toEqual([]);
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        await expect.poll(() => pageOverflow(page), `${path} ${width} with text at 200 %`).toBeLessThanOrEqual(0);
      }
    }
  });
}

test('the links in the page lead to their part and show the keyboard focus', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await open(page, brand('tr-TR'));
  const links = page.locator('[data-page-nav] a');
  const targets = await links.evaluateAll((all) => all.map((a) => a.getAttribute('href')!));
  expect(targets.length).toBeGreaterThan(5);
  for (const target of targets) await expect(page.locator(target)).toHaveCount(1);
  await links.first().focus();
  await page.keyboard.press(keys.next);
  await expect(links.nth(1)).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${targets[1]}$`));
});
