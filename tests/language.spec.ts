// Language choice window. The shared logic lives in the bulunabilirlik package; this file checks the
// real pages: when the window opens, which language it offers, what each answer does, that the cookie
// question waits for it, and that visitors without JavaScript and crawlers see the page as before.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Browser, type BrowserContextOptions, type Page } from '@playwright/test';
import { BASE_URL } from '../playwright.config';
import { LOCALES } from '../src/lib/registry.mjs';
import { CONSENT_KEY, CONSENT_PRESET, LANGUAGE_KEY, ROUTES, blockTrackers, focusIndicatorProblem, open, pageOverflow, pathOf, ready, smallText, tabKeys } from './helpers';

const origin = new URL(BASE_URL).origin;
const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const TEXT = {
  'de-DE': { title: 'Sprache wählen', confirm: 'Weiter', close: 'Schließen', consent: 'Ihre Privatsphäre, Ihre Entscheidung' },
  'en-GB': { title: 'Choose your language', confirm: 'Continue', close: 'Close', consent: 'Your privacy, your decision' },
  'en-US': { title: 'Choose your language', confirm: 'Continue', close: 'Close', consent: 'Your privacy, your decision' },
  'tr-TR': { title: 'Dil seçin', confirm: 'Devam edin', close: 'Kapatın', consent: 'Gizliliğiniz, sizin kararınız' },
} as const;
type Locale = keyof typeof TEXT;
const PORTFOLIO = { de: pathOf('pages', 'portfolio', 'de-DE'), en: pathOf('pages', 'portfolio', 'en-GB'), tr: pathOf('pages', 'portfolio', 'tr-TR') };

type Visitor = BrowserContextOptions & { languages?: string[]; stored?: string; consent?: boolean };

/** A new visitor with a clean device. Turkish browser in Istanbul unless the test says otherwise. */
async function visit(browser: Browser, path: string, { languages, stored, consent, ...options }: Visitor = {}, referer?: string) {
  const context = await browser.newContext({ locale: 'tr-TR', timezoneId: 'Europe/Istanbul', ...options });
  await blockTrackers(context);
  const requests: string[] = [];
  context.on('request', (r) => requests.push(r.url()));
  await context.addInitScript(
    ([list, entries]) => {
      if (list) Object.defineProperty(navigator, 'languages', { get: () => list, configurable: true });
      for (const [key, value] of entries) if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
      // Notes every frame in which the language window and the cookie banner are on screen together.
      (window as any).together = 0;
      const watch = () => {
        const banner = document.querySelector<HTMLElement>('#consent');
        const shown = !!banner && !banner.hidden;
        const dialog = document.querySelector('.language-dialog');
        if (shown && dialog && getComputedStyle(dialog).visibility !== 'hidden') (window as any).together += 1;
        requestAnimationFrame(watch);
      };
      requestAnimationFrame(watch);
    },
    [languages ?? null, [...(stored ? [[LANGUAGE_KEY, stored]] : []), ...(consent ? [[CONSENT_KEY, JSON.stringify(CONSENT_PRESET)]] : [])]] as [string[] | null, string[][]],
  );
  const page = await context.newPage();
  await go(page, path, referer);
  return { context, page, requests };
}

/** The root address replaces itself while it loads, so the first navigation may report an interruption. */
async function go(page: Page, path: string, referer?: string) {
  if (path === '/') {
    await page.goto(BASE_URL, { referer }).catch(() => undefined);
    await page.waitForURL((url) => url.pathname !== '/');
  } else await page.goto(path, { referer });
  await ready(page);
}

const dialog = (page: Page) => page.locator('dialog.language-dialog');
const banner = (page: Page) => page.locator('#consent');
const choice = (page: Page) => page.evaluate((key) => localStorage.getItem(key), LANGUAGE_KEY);
const pathname = (page: Page) => new URL(page.url()).pathname;
const still = (page: Page) => dialog(page).evaluate((el) => Promise.all(el.getAnimations({ subtree: true }).map((a) => a.finished.catch(() => undefined))));

async function expectWindow(page: Page, locale: Locale) {
  await expect(page.getByRole('dialog', { name: TEXT[locale].title })).toBeVisible();
  await expect(dialog(page)).toHaveCount(1);
  await expect(dialog(page)).toHaveAttribute('lang', locale);
  await expect(dialog(page).locator(`input[value="${locale}"]`)).toBeChecked();
  await expect(dialog(page).locator(`input[value="${locale}"]`)).toBeFocused();
  await expect(banner(page)).toBeHidden();
}

async function expectNoWindow(page: Page) {
  // The page's module script has run once the wait mark is gone.
  await expect(page.locator('html')).not.toHaveAttribute('data-language-wait', /.*/);
  await expect(dialog(page)).toHaveCount(0);
}

// ---------- The guess ----------

for (const [name, visitor, expected] of [
  ['Turkish browser', { locale: 'tr-TR' }, 'tr-TR'],
  ['Austrian German, although the clock is in Istanbul', { locale: 'de-AT' }, 'de-DE'],
  ['Swiss German', { locale: 'de-CH', timezoneId: 'Europe/London' }, 'de-DE'],
  ['American English, although the clock is in Berlin', { locale: 'en-US', timezoneId: 'Europe/Berlin' }, 'en-US'],
  ['British English', { locale: 'en-GB', timezoneId: 'Europe/London' }, 'en-GB'],
  ['Australian English gets the first English', { locale: 'en-AU', timezoneId: 'Australia/Sydney' }, 'en-GB'],
  ['the first supported entry of the list wins', { languages: ['fr-FR', 'en-US', 'tr-TR'] }, 'en-US'],
  ['no supported language: the time zone decides', { languages: ['fr-FR'], timezoneId: 'Europe/London' }, 'en-GB'],
  ['no supported language and an unknown market: British English', { languages: ['ja-JP'], timezoneId: 'Asia/Tokyo' }, 'en-GB'],
] as [string, Visitor, Locale][]) {
  test(`root address, ${name}: the window opens on /en-gb and offers ${expected}`, async ({ browser }) => {
    const { context, page } = await visit(browser, '/', visitor);
    await expectWindow(page, expected);
    expect(page.url()).toBe(`${origin}/en-gb`);
    expect(await dialog(page).locator('.choice').allInnerTexts()).toEqual(['English (UK)', 'English (US)', 'Deutsch', 'Türkçe']);
    await context.close();
  });
}

test('an earlier choice comes before the browser language: the root address leads there without a window', async ({ browser }) => {
  for (const { code, prefix } of LOCALES) {
    const { context, page } = await visit(browser, '/', { stored: code });
    await expectNoWindow(page);
    expect(page.url()).toBe(`${origin}${prefix}`);
    await context.close();
  }
});

test('the root address after closing the window leads to /en-gb without a window', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { stored: 'closed' });
  await expectNoWindow(page);
  expect(page.url()).toBe(`${origin}/en-gb`);
  await context.close();
});

test('a stored value that names no published language is asked again', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { stored: 'ru-RU' });
  await expectWindow(page, 'tr-TR');
  await context.close();
});

test('a visitor from a sister site keeps the language of the link; another site does not count', async ({ browser }) => {
  const sister = await visit(browser, PORTFOLIO.en, {}, 'https://corecore.dev/');
  await expectNoWindow(sister.page);
  await expect(banner(sister.page)).toBeVisible();
  await sister.context.close();
  const other = await visit(browser, PORTFOLIO.en, {}, 'https://example.org/');
  await expectWindow(other.page, 'tr-TR');
  await other.context.close();
});

test('a direct inner page asks only when its language differs from the guess; internal links never ask', async ({ browser }) => {
  const same = await visit(browser, PORTFOLIO.tr);
  await expectNoWindow(same.page);
  expect(await choice(same.page), 'nothing was asked, so nothing is stored').toBeNull();
  // Nothing is stored, but the next page comes from this site.
  await same.page.evaluate((href) => { location.href = href; }, `/${PORTFOLIO.de}`);
  await same.page.waitForURL(`**/${PORTFOLIO.de}`);
  await ready(same.page);
  await expectNoWindow(same.page);
  await same.context.close();

  const different = await visit(browser, PORTFOLIO.de);
  await expectWindow(different.page, 'tr-TR');
  await different.context.close();
});

// ---------- The answers ----------

test('confirming leads to the same page in the other language; the cookie question follows there in that language', async ({ browser }) => {
  const { context, page, requests } = await visit(browser, PORTFOLIO.de);
  await expectWindow(page, 'tr-TR');
  await dialog(page).getByText('English (UK)', { exact: true }).click();
  await dialog(page).getByRole('button', { name: 'Devam edin' }).click();
  await page.waitForURL(`**/${PORTFOLIO.en}`);
  await ready(page);
  expect(await choice(page)).toBe('en-GB');
  await expectNoWindow(page);
  await expect(page.getByRole('region', { name: TEXT['en-GB'].consent })).toBeVisible();

  // Back: the first page works, does not ask again and shows the cookie question.
  await page.goBack();
  await page.waitForURL(`**/${PORTFOLIO.de}`);
  await expect(dialog(page)).toBeHidden();
  await expect(page.getByRole('region', { name: TEXT['de-DE'].consent })).toBeVisible();
  await banner(page).getByRole('button', { name: 'Alle ablehnen' }).click();
  await expect(banner(page)).toBeHidden();
  await page.reload();
  await expectNoWindow(page);
  expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'))).toEqual([]);
  await context.close();
});

test('confirming the language of the page stays on the page; the cookie question follows after the window', async ({ browser }) => {
  const { context, page } = await visit(browser, '/');
  await expectWindow(page, 'tr-TR');
  await dialog(page).getByText('English (UK)', { exact: true }).click();
  await dialog(page).getByRole('button', { name: 'Devam edin' }).click();
  await expect(page.getByRole('region', { name: TEXT['en-GB'].consent })).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
  expect(pathname(page)).toBe('/en-gb');
  expect(await choice(page)).toBe('en-GB');
  expect(await page.evaluate(() => (window as any).together), 'frames with both on screen').toBe(0);
  await context.close();
});

for (const way of ['button', 'Escape'] as const) {
  test(`closing with ${way} keeps the language; the window stays closed after a reload, on other pages and at the root`, async ({ browser }) => {
    const { context, page, requests } = await visit(browser, PORTFOLIO.de);
    await expectWindow(page, 'tr-TR');
    // Another radio does not matter: only the confirm button answers.
    await dialog(page).getByText('English (UK)', { exact: true }).click();
    if (way === 'button') await dialog(page).getByRole('button', { name: 'Kapatın' }).click();
    else await page.keyboard.press('Escape');
    await expect(page.getByRole('region', { name: TEXT['de-DE'].consent })).toBeVisible();
    await expect(dialog(page)).toHaveCount(0);
    expect(await page.evaluate(() => (window as any).together), 'frames with both on screen').toBe(0);
    expect(pathname(page)).toBe(`/${PORTFOLIO.de}`);
    expect(await choice(page)).toBe('closed');
    await page.reload();
    await expectNoWindow(page);
    await go(page, pathOf('pages', 'contact', 'en-GB'));
    await expectNoWindow(page);
    await go(page, '/');
    await expectNoWindow(page);
    expect(pathname(page)).toBe('/en-gb');
    expect(requests.filter((u) => !u.startsWith(origin) && !u.startsWith('data:'))).toEqual([]);
    await context.close();
  });
}

test('coming back to the page from the browser memory: no window, no scrim, menu and cookie settings work', async ({ browser }) => {
  // Test browsers do not keep pages in memory. An answer without content (204) leaves the page as it is, and
  // the event that a restored page receives follows by hand.
  const { context, page } = await visit(browser, PORTFOLIO.de, { viewport: { width: 1366, height: 900 } });
  await expectWindow(page, 'tr-TR');
  await context.route(`**/${PORTFOLIO.tr}`, (route) => route.fulfill({ status: 204 }));
  const asked = page.waitForRequest(`**/${PORTFOLIO.tr}`);
  await dialog(page).getByRole('button', { name: 'Devam edin' }).click();
  await asked;
  expect(pathname(page)).toBe(`/${PORTFOLIO.de}`);
  await page.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expect(page.locator('.language-dialog')).toHaveCount(0);
  await banner(page).getByRole('button', { name: 'Alle ablehnen' }).click();
  await expect(banner(page)).toBeHidden();
  await page.locator('.lang-btn').click();
  await expect(page.locator('#dd-language')).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('footer button[data-consent-open]').click();
  await expect(banner(page)).toBeVisible();
  await context.close();
});

test('the query and the section mark of the address go along to the other language', async ({ browser }) => {
  const { context, page } = await visit(browser, `${PORTFOLIO.de}?utm_source=test&intent=sales#main`);
  await expectWindow(page, 'tr-TR');
  // The browser goes to the section while the page loads; the focus still ends up in the window.
  await page.waitForTimeout(300);
  await expect(dialog(page).locator('input[value="tr-TR"]')).toBeFocused();
  await dialog(page).getByRole('button', { name: 'Devam edin' }).click();
  await page.waitForURL(`**/${PORTFOLIO.tr}?utm_source=test&intent=sales#main`);
  await context.close();
});

test('a cookie decision made elsewhere while the window is open counts on this page', async ({ browser }) => {
  const { context, page } = await visit(browser, PORTFOLIO.de);
  await expectWindow(page, 'tr-TR');
  await page.evaluate(([key, value]) => localStorage.setItem(key, value), [CONSENT_KEY, JSON.stringify(CONSENT_PRESET)]);
  await dialog(page).getByRole('button', { name: 'Kapatın' }).click();
  await expectNoWindow(page);
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => (window as any).consent.decided)).toBe(true);
  await context.close();
});

test('the focus mark on the confirm button has 3:1 contrast in both themes', async ({ browser, browserName }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const { context, page } = await visit(browser, PORTFOLIO.de, { colorScheme });
    await expectWindow(page, 'tr-TR');
    const button = dialog(page).getByRole('button', { name: 'Devam edin' });
    await page.keyboard.press(tabKeys(browserName).next);
    await expect(button).toBeFocused();
    await still(page);
    const read = () => button.evaluate((el) => {
      const lum = (rgb: string) => {
        const [r, g, b] = rgb.match(/[\d.]+/g)!.slice(0, 3).map((v) => { const c = Number(v) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const s = getComputedStyle(el);
      const [a, b] = [lum(s.boxShadow.match(/rgba?\([^)]*\)/)![0]), lum(s.backgroundColor)].sort((x, y) => y - x);
      return (a + 0.05) / (b + 0.05);
    });
    await expect.poll(read, colorScheme).toBeGreaterThanOrEqual(3);
    await context.close();
  }
});

test('two tabs: closing the window in one keeps the language chosen in the other', async ({ browser }) => {
  const { context, page } = await visit(browser, PORTFOLIO.de);
  await expectWindow(page, 'tr-TR');
  const second = await context.newPage();
  await go(second, PORTFOLIO.de);
  await expectWindow(second, 'tr-TR');
  await dialog(second).getByRole('button', { name: 'Devam edin' }).click();
  await second.waitForURL(`**/${PORTFOLIO.tr}`);
  await dialog(page).getByRole('button', { name: 'Kapatın' }).click();
  await expect(dialog(page)).toHaveCount(0);
  expect(await choice(page)).toBe('tr-TR');
  await context.close();
});

test('a language link on the error page counts as a choice', async ({ browser }) => {
  // A stored consent choice: the cookie banner would slide over the footer link while the test clicks it.
  const { context, page } = await visit(browser, '404.html', { consent: true });
  await expect(dialog(page)).toHaveCount(0);
  await page.locator('.min-langs a[hreflang="en-GB"]').click();
  await page.waitForURL('**/en-gb');
  expect(await choice(page)).toBe('en-GB');
  await expectNoWindow(page);
  await go(page, '404.html');
  await page.locator('footer a[hreflang="tr-TR"]').click();
  await page.waitForURL('**/tr');
  expect(await choice(page)).toBe('tr-TR');
  await context.close();
});

test('the text of the window stays out of search results: data-nosnippet sits on an element that supports it', async ({ page }) => {
  const html = await (await page.request.get('/de')).text();
  const template = html.match(/<template data-language-choice[\s\S]*?<\/template>/)![0];
  expect(template.match(/<dialog[^>]*>\s*<div data-nosnippet[^>]*>/g)).toHaveLength(LOCALES.length);
});

test('a click outside does not close the window', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { viewport: { width: 1366, height: 900 } });
  await expectWindow(page, 'tr-TR');
  await page.mouse.click(20, 700);
  await expect(dialog(page)).toBeVisible();
  expect(await choice(page)).toBeNull();
  await context.close();
});

test('an earlier cookie decision still counts: no banner after the window, and the footer button works', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { consent: true });
  await expectWindow(page, 'tr-TR');
  await dialog(page).getByRole('button', { name: 'Kapatın' }).click();
  await expect(dialog(page)).toHaveCount(0);
  await expectNoWindow(page);
  await expect(banner(page)).toBeHidden();
  await page.locator('footer button[data-consent-open]').click();
  await expect(banner(page)).toBeVisible();
  await context.close();
});

test('blocked storage: the window works, closes and lets the cookie question through', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'tr-TR' });
  await blockTrackers(context);
  await context.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new Error('blocked'); }, configurable: true });
  });
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await go(page, '/');
  await expectWindow(page, 'tr-TR');
  await dialog(page).getByRole('button', { name: 'Kapatın' }).click();
  await expect(banner(page)).toBeVisible();
  expect(errors).toEqual([]);
  await context.close();
});

test('the language menu counts as a choice', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'de');
  await page.locator('.lang-btn').click();
  await page.locator('#dd-language a[hreflang="tr-TR"]').click();
  await page.waitForURL('**/tr');
  // The init script of open() stores "closed" only when nothing is stored.
  expect(await choice(page)).toBe('tr-TR');
});

// ---------- Keyboard, touch, size ----------

test('keyboard: focus starts on the selected language, arrows change it, Tab stays inside, Enter confirms', async ({ browser, browserName }) => {
  const keys = tabKeys(browserName);
  const { context, page } = await visit(browser, PORTFOLIO.de);
  await expectWindow(page, 'tr-TR');
  const stops = new Set<string>();
  for (let i = 0; i < 8; i += 1) {
    await page.keyboard.press(keys.next);
    const at = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      if (el === document.body) return 'browser';
      // WebKit stops on the window itself before it starts again at the first control.
      if (el.matches('.language-dialog')) return 'window';
      return el.closest('.language-dialog') ? (el as HTMLInputElement).name || el.textContent!.trim() : `outside: ${el.outerHTML.slice(0, 80)}`;
    });
    if (at === 'browser') continue;
    if (at !== 'window') stops.add(at);
    expect(await focusIndicatorProblem(page), at).toBe('');
  }
  expect([...stops].sort()).toEqual(['Devam edin', 'Kapatın', 'language']);
  await dialog(page).locator('input[value="tr-TR"]').focus();
  await page.keyboard.press('ArrowUp');
  await expect(dialog(page).locator('input[value="de-DE"]')).toBeChecked();
  await page.keyboard.press('ArrowUp');
  await expect(dialog(page).locator('input[value="en-US"]')).toBeChecked();
  await page.keyboard.press('ArrowUp');
  await expect(dialog(page).locator('input[value="en-GB"]')).toBeChecked();
  await expect(dialog(page).locator('input[value="en-GB"]')).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await page.waitForURL(`**/${PORTFOLIO.en}`);
  expect(await choice(page)).toBe('en-GB');
  await context.close();
});

for (const consent of [true, false]) test(`after closing, Tab starts at the top of the page again (cookie question ${consent ? 'answered' : 'open'})`, async ({ browser, browserName }) => {
  const keys = tabKeys(browserName);
  const { context, page } = await visit(browser, '/', { consent });
  await expectWindow(page, 'tr-TR');
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toHaveCount(0);
  if (!consent) await expect(banner(page)).toBeVisible();
  await page.keyboard.press(keys.next);
  // Chromium leaves the end of the document first; the stop after that is the skip link.
  if (await page.evaluate(() => document.activeElement === document.body)) await page.keyboard.press(keys.next);
  await expect(page.locator('.skip-link')).toBeFocused();
  await context.close();
});

test('touch: tap a language and confirm; every target has the full hit size @touch', async ({ browser }) => {
  const { context, page } = await visit(browser, '/');
  await expectWindow(page, 'tr-TR');
  await still(page);
  for (const box of await dialog(page).locator('.choice, button').evaluateAll((els) => els.map((e) => ({ name: e.textContent!.trim(), w: e.getBoundingClientRect().width, h: e.getBoundingClientRect().height })))) {
    expect(box.h, box.name).toBeGreaterThanOrEqual(48 - 0.5);
    expect(box.w, box.name).toBeGreaterThanOrEqual(48 - 0.5);
  }
  await dialog(page).getByText('English (UK)', { exact: true }).tap();
  await expect(dialog(page).locator('input[value="en-GB"]')).toBeChecked();
  await dialog(page).getByRole('button', { name: 'Devam edin' }).tap();
  await page.waitForURL('**/en-gb');
  await expect(page.getByRole('region', { name: TEXT['en-GB'].consent })).toBeVisible();
  await context.close();
});

// 479 to 481 px: both sides of the 30rem limit of the low-screen layout.
for (const [width, height, scale] of [[320, 568, 100], [320, 568, 200], [360, 640, 100], [375, 667, 100], [390, 844, 100], [479, 320, 100], [480, 320, 100], [481, 320, 100], [568, 320, 100], [568, 320, 200], [768, 1024, 100], [1366, 900, 100]] as const) {
  // One test per language: four visits in one test are too long for a slow CI machine.
  for (const locale of ['de-DE', 'en-GB', 'en-US', 'tr-TR'] as const) {
    test(`${width} x ${height} at ${scale} % text, ${locale}: everything can be reached, nothing overflows, no small text`, async ({ browser }) => {
      const { context, page } = await visit(browser, '/', { locale, viewport: { width, height } });
      await expectWindow(page, locale);
      await page.evaluate((s) => { document.documentElement.style.fontSize = `${s}%`; }, scale);
      await still(page);
      expect(await pageOverflow(page), 'page overflow').toBeLessThanOrEqual(0);
      const box = await dialog(page).evaluate((el) => {
        const r = el.getBoundingClientRect();
        return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, sideways: el.scrollWidth - el.clientWidth, overflowY: getComputedStyle(el).overflowY, inner: el.scrollHeight - el.clientHeight };
      });
      expect(box.left).toBeGreaterThanOrEqual(0);
      expect(box.top).toBeGreaterThanOrEqual(0);
      expect(box.right).toBeLessThanOrEqual(width);
      expect(box.bottom).toBeLessThanOrEqual(height);
      expect(box.sideways, 'no sideways scrolling inside').toBeLessThanOrEqual(0);
      expect(box.overflowY).toBe('auto');
      // Narrow and low at once (479 x 320): the window scrolls inside itself; the loop below reaches every part.
      if (scale === 100 && !(width < 480 && height < 480)) expect(box.inner, 'fits without scrolling').toBeLessThanOrEqual(1);
      expect(await smallText(page)).toEqual([]);
      const broken = await dialog(page).locator('.choice span, .btn').evaluateAll((els) => els.filter((e) => {
        const range = document.createRange();
        return (e.textContent!.match(/\S+/g) ?? []).some((word) => {
          range.setStart(e.firstChild!, e.textContent!.indexOf(word));
          range.setEnd(e.firstChild!, e.textContent!.indexOf(word) + word.length);
          return range.getClientRects().length > 1;
        });
      }).map((e) => e.textContent));
      expect(broken, 'words broken over two lines').toEqual([]);
      for (const part of await dialog(page).locator('h2, p, .choice, button').all()) {
        await part.scrollIntoViewIfNeeded();
        await expect(part).toBeInViewport();
        expect(await part.evaluate((el) => el.scrollWidth - el.clientWidth), await part.innerText()).toBeLessThanOrEqual(1);
      }
      const small = await dialog(page).locator('.choice, button').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 43.5 || e.getBoundingClientRect().width < 43.5).length);
      expect(small).toBe(0);
      await context.close();
    });
  }
}

test('axe finds nothing in the open window, light and dark', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const { context, page } = await visit(browser, '/', { colorScheme, viewport: { width: 320, height: 568 } });
    await expectWindow(page, 'tr-TR');
    await still(page);
    const result = await new AxeBuilder({ page }).include('.language-dialog').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
    expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`), colorScheme).toEqual([]);
    await context.close();
  }
});

test('the selected radio button stands out with 3:1 contrast in both themes', async ({ browser }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    const { context, page } = await visit(browser, '/', { colorScheme });
    await expectWindow(page, 'tr-TR');
    await still(page);
    const ratio = await dialog(page).locator('input:checked').evaluate((el) => {
      const lum = (rgb: string) => {
        const [r, g, b] = rgb.match(/[\d.]+/g)!.slice(0, 3).map((v) => { const c = Number(v) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const s = getComputedStyle(el);
      const dot = s.backgroundImage.match(/rgba?\([^)]*\)/)![0];
      const [a, b] = [lum(dot), lum(s.backgroundColor)].sort((x, y) => y - x);
      return (a + 0.05) / (b + 0.05);
    });
    expect(ratio, colorScheme).toBeGreaterThanOrEqual(3);
    await context.close();
  }
});

test('forced colours: the system draws the radio buttons and the window has an edge', async ({ browser, browserName }) => {
  test.skip(browserName === 'webkit', 'WebKit does not emulate forced colours');
  const { context, page } = await visit(browser, '/', { forcedColors: 'active' });
  await expectWindow(page, 'tr-TR');
  expect(await dialog(page).locator('input:checked').evaluate((el) => getComputedStyle(el).appearance)).toBe('auto');
  expect(await dialog(page).evaluate((el) => [getComputedStyle(el).borderTopStyle, parseFloat(getComputedStyle(el).borderTopWidth)])).toEqual(['solid', 1]);
  await context.close();
});

// ---------- Motion ----------

test('the window and the scrim move both ways with the shared curve and a positive duration', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { consent: true });
  await expectWindow(page, 'tr-TR');
  const look = await dialog(page).evaluate((el) => {
    const s = getComputedStyle(el);
    return { property: s.transitionProperty, duration: s.transitionDuration, easing: s.transitionTimingFunction };
  });
  expect(look.property).not.toMatch(/\ball\b/);
  for (const d of look.duration.split(',')) expect(d.trim()).toBe('0.26s');
  for (const e of look.easing.split(/,(?![^(]*\))/)) expect(e.trim()).toBe(EASE);
  await still(page);
  await expect.poll(() => page.locator('.scrim').evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  const closing = await dialog(page).evaluate((el) => {
    el.querySelector<HTMLElement>('[data-language-close]')!.click();
    const moves = el.getAnimations() as CSSTransition[];
    const before = el.getBoundingClientRect();
    return { open: el.hasAttribute('open'), moves: moves.map((a) => [a.transitionProperty, Number(a.effect!.getComputedTiming().duration)]), visibility: getComputedStyle(el).visibility, left: before.left, width: before.width };
  });
  expect(closing.open, 'closed at once for assistive technology').toBe(false);
  expect(closing.visibility, 'still painted while it leaves').toBe('visible');
  expect(closing.moves).toContainEqual(['opacity', 260]);
  // It leaves from where it was (WebKit has no "overlay", so the box must keep its own position).
  expect(Math.abs(closing.left + closing.width / 2 - (await page.evaluate(() => document.documentElement.clientWidth)) / 2)).toBeLessThanOrEqual(1);
  await expect(dialog(page)).toHaveCount(0);
  await expect.poll(() => page.locator('.scrim').evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  await context.close();
});

test('opening runs a transition from the hidden state', async ({ browser }) => {
  const context = await browser.newContext({ locale: 'tr-TR' });
  await context.addInitScript(() => {
    (window as any).ran = [];
    document.addEventListener('transitionrun', (e) => { if ((e.target as Element).matches('.language-dialog')) (window as any).ran.push(e.propertyName); });
  });
  const page = await context.newPage();
  await go(page, '/');
  await expectWindow(page, 'tr-TR');
  await expect.poll(() => page.evaluate(() => (window as any).ran)).toEqual(expect.arrayContaining(['opacity', 'translate']));
  await context.close();
});

test('reduced motion: no travel and nothing longer than 1 ms', async ({ browser }) => {
  const { context, page } = await visit(browser, '/', { reducedMotion: 'reduce', consent: true });
  await expectWindow(page, 'tr-TR');
  const s = await dialog(page).evaluate((el) => ({ duration: getComputedStyle(el).transitionDuration, translate: getComputedStyle(el).translate }));
  for (const d of s.duration.split(',')) expect(parseFloat(d) * (d.trim().endsWith('ms') ? 1 : 1000)).toBeLessThanOrEqual(1);
  const after = await dialog(page).evaluate((el) => {
    el.querySelector<HTMLElement>('[data-language-close]')!.click();
    return getComputedStyle(el).translate;
  });
  expect([s.translate, after]).toEqual(['none', 'none']);
  await expect(dialog(page)).toHaveCount(0);
  await context.close();
});

// ---------- Without JavaScript, crawlers, sister sites ----------

test('without JavaScript the root address leads to /en-gb; the page has no window and keeps hreflang and canonical', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, locale: 'tr-TR' });
  const page = await context.newPage();
  await page.goto(BASE_URL).catch(() => undefined);
  await page.waitForURL('**/en-gb');
  await expect(page.locator('h1')).toBeVisible();
  await expect(dialog(page)).toHaveCount(0);
  await expect(page.getByText('Sprache wählen')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://atonota.com/en-gb');
  for (const code of ['de-DE', 'en-GB', 'en-US', 'tr-TR', 'x-default']) await expect(page.locator(`link[rel="alternate"][hreflang="${code}"]`)).toHaveCount(1);
  await context.close();
});

test('every page carries one inert window per language that points to its own versions', async ({ request }) => {
  const problems: string[] = [];
  for (const r of ROUTES) {
    const html = await (await request.get(`${origin}${r.path}`)).text();
    const block = html.match(/<template[^>]*data-language-choice[\s\S]*?<\/template>/)?.[0] ?? '';
    if (!/<html[^>]* data-language-wait/.test(html)) problems.push(`${r.path}: no wait mark`);
    if (!block.includes(`data-page-locale="${r.locale}"`) || !block.includes('data-default-locale="en-GB"') || !block.includes('data-base="/"')) problems.push(`${r.path}: template data`);
    const langs = [...block.matchAll(/<dialog[^>]* lang="([^"]+)"/g)].map((m) => m[1]);
    if (langs.join() !== 'en-GB,en-US,de-DE,tr-TR') problems.push(`${r.path}: dialogs ${langs}`);
    for (const l of LOCALES) {
      const version = ROUTES.find((x) => x.collection === r.collection && x.id === r.id && x.locale === l.code)?.path ?? l.prefix;
      const hrefs = [...block.matchAll(new RegExp(`value="${l.code}" data-href="([^"]+)"`, 'g'))].map((m) => m[1]);
      if (hrefs.length !== LOCALES.length || hrefs.some((h) => h !== version)) problems.push(`${r.path}: ${l.code} leads to ${hrefs}`);
    }
    if (html.indexOf('data-language-choice') < html.indexOf('</main>') || html.indexOf('data-language-choice') > html.indexOf('data-consent ')) problems.push(`${r.path}: position`);
  }
  expect(problems).toEqual([]);
  const notFound = await (await request.get(`${origin}/404.html`)).text();
  expect(notFound).not.toMatch(/<template[^>]*data-language-choice|<html[^>]* data-language-wait/);
  const root = await (await request.get(`${origin}/`)).text();
  expect(root).toMatch(/<html[^>]* data-language-wait/);
  expect(root).not.toMatch(/<template[^>]*data-language-choice/);
  expect(root.indexOf('location.replace(')).toBeGreaterThan(0);
  expect(root.indexOf('location.replace(')).toBeLessThan(root.indexOf('http-equiv="refresh"'));
});

test('links to the sister sites lead to the same language; structured data keeps the plain address', async ({ request }) => {
  const problems: string[] = [];
  let found = 0;
  let plain = 0;
  for (const r of ROUTES) {
    const html = await (await request.get(`${origin}${r.path}`)).text();
    // The sister sites have one English version, so American pages lead to it.
    const prefix = r.locale === 'en-US' ? '/en-gb' : LOCALES.find((l) => l.code === r.locale)!.prefix;
    for (const [tag, href] of html.matchAll(/<a\b[^>]*\bhref="(https:\/\/(?:corecore\.(?:dev|app)|idpass\.dev)[^"]*)"[^>]*>/g)) {
      found += 1;
      // Application cards link directly to the translated product page, not the site root.
      const { pathname, hostname } = new URL(href);
      const catalogue = { '/de': 'produkte', '/en-gb': 'products', '/tr': 'urunler' }[prefix as '/de' | '/en-gb' | '/tr'];
      const product = hostname === 'corecore.app' && ['hrms-tr', 'crm', 'webshop'].some(
        slug => pathname === `${prefix}/${catalogue}/${slug}`,
      );
      if (pathname !== prefix && !product) problems.push(`${r.path}: ${href}`);
      if (tag.includes('noreferrer')) problems.push(`${r.path}: noreferrer on ${href}`);
    }
    const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n');
    if (/https:\/\/(corecore\.(dev|app)|idpass\.dev)\/(de|en-gb|tr)"/.test(data)) problems.push(`${r.path}: structured data`);
    if (/"https:\/\/(corecore|idpass)\.dev"/.test(data)) plain += 1;
  }
  expect(problems).toEqual([]);
  expect(found).toBeGreaterThan(ROUTES.length);
  expect(plain).toBeGreaterThan(0);
});

// The language entry is a third stored entry. The approved sentence must stand in both legal texts.
const STORED = {
  'de-DE': 'Ihr Browser speichert außerdem Ihre Sprachwahl oder dass Sie das Sprachfenster geschlossen haben (Eintrag site-language). Dieser Eintrag bleibt auf Ihrem Gerät, bis Sie ihn löschen.',
  'en-GB': 'Your browser also stores your language choice, or that you closed the language window (entry site-language). This entry stays on your device until you delete it.',
  'en-US': 'Your browser also stores your language choice, or that you closed the language window (entry site-language). This entry stays on your device until you delete it.',
  'tr-TR': 'Tarayıcınız dil seçiminizi de saklar. Dil penceresini kapattıysanız bunu saklar. Kaydın adı site-language olur. Siz silene kadar bu kayıt cihazınızda kalır.',
} as const;
const NECESSARY = {
  'de-DE': 'Speichert Ihre Auswahl auf diesem Gerät, etwa Design und Barrierefreiheit. Immer aktiv.',
  'en-GB': 'Keeps choices such as consent, theme, language and accessibility on this device. Always on.',
  'en-US': 'Keeps choices such as consent, theme, language and accessibility on this device. Always on.',
  'tr-TR': 'Onay, tema, dil, erişilebilirlik ve hareket seçiminizi bu cihazda saklar. Her zaman açık.',
} as const;
test('privacy notice and cookie policy describe the language entry in every language', async ({ page }) => {
  for (const [locale, sentence] of Object.entries(STORED)) {
    for (const path of [pathOf('pages', 'privacy', locale), pathOf('pages', 'cookies', locale)]) {
      await page.goto(path);
      const text = (await page.locator('main').innerText()).replace(/[\u00ad\u2060\u200b„“”]/g, '').replace(/\s+/g, ' ');
      expect(text, path).toContain(sentence);
      expect(text, path).not.toMatch(/(zwei|beiden?) (Einträge|Einstellungen)|(two|both) (entries|settings)|\biki (kayıt|kaydı|ayar)/i);
      expect(text, `${path} lists the entries without the language`).not.toMatch(/Designauswahl und Ihre Einwilligungsentscheidung|theme choice and your consent decision|Tema tercihiniz ve onay kararınız/i);
      // The consent banner names the entry as well.
      const banner = (await page.evaluate(() => document.body.textContent ?? '')).replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ');
      expect(banner, path).toContain(NECESSARY[locale as keyof typeof NECESSARY]);
    }
  }
});

test('the notice of a legal page gives the date the text itself gives', async ({ page }) => {
  for (const path of ['de/rechtliches/datenschutz', 'de/rechtliches/cookies', 'de/rechtliches/nutzungsbedingungen']) {
    await page.goto(path);
    const text = (await page.locator('main').textContent())!.replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ');
    const notice = text.match(/(?:Entwurf|Stand) vom\s+\S+ (\d+\. \S+ \d{4})/)?.[1];
    expect(notice, path).toBeTruthy();
    // The notice is the one place that must date the text. A date in the text itself has to be the same one.
    for (const own of text.matchAll(/Stand: (\d+\. \S+ \d{4})/g)) expect(own[1], path).toBe(notice);
    if (path.endsWith('cookies')) expect(text, path).toContain(`Stand: ${notice}`);
  }
});

test('a choice kept in the address stays when the language changes in the header', async ({ page }) => {
  await page.goto('en-gb/founders?focus=ai', { waitUntil: 'load' });
  const link = page.locator('[data-language-links] a[hreflang="tr-TR"]').first();
  await link.evaluate((a: HTMLAnchorElement) => { a.addEventListener('click', (e) => e.preventDefault()); a.click(); history.replaceState(null, '', '?focus=cloud'); a.click(); });
  expect(new URL(await link.evaluate((a: HTMLAnchorElement) => a.href)).search).toBe('?focus=cloud');
});
