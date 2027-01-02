import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { SAMPLE_PAGES, focusIndicatorProblem, label, open, openFresh, pageOverflow, ready, smallText, standaloneControls, tabKeys } from './helpers';
// The rules themselves are tested in tests/access.test.mjs. Here: what they do on the page.
// @ts-ignore plain JavaScript file
import { LEVELS, SETTINGS, record, tokens } from '../src/scripts/access.js';

const KEY = 'atonota-access';
const PAUSED = 'atonota-still';
/** One page of every kind that differs in its head, its surfaces or its controls. */
const KINDS = ['tr', 'de/branchen', 'tr/erisilebilirlik', 'tr/iletisim', 'tr/portfoy/crm', 'tr/portfoy/idpass', 'tr/ekosistem', 'de/portfolio', 'tr/is-ortaklari', 'tr/urun-vizyonu', 'en-gb/contact', 'tr/ar-ge', 'tr/grup-yapisi', 'tr/kullanim-ornekleri', 'tr/guven-merkezi', 'tr/site-haritasi', 'tr/acik-kaynak', 'tr/yatirim-alanlari', 'tr/kurucu-rehberleri', 'tr/sozluk', 'tr/yasal/gizlilik', 'de/rechtliches/cookies', 'en-gb/legal/terms', '404.html'];
const tab = (page: Page) => page.locator('.access-tab > button');
const panel = (page: Page) => page.locator('.access-panel');
const dialog = (page: Page) => page.locator('.access-dialog');
const level = (page: Page, value: string) => panel(page).locator(`input[value="${value}"]`);
const words = (page: Page) => page.evaluate(() => document.documentElement.getAttribute('data-access') ?? '');
const stored = (page: Page) => page.evaluate((key) => localStorage.getItem(key), KEY);

/** The choice is already stored, as at a later visit. */
async function choose(page: Page, choice: { level: string; own?: Record<string, string> }) {
  await page.addInitScript(([key, value]) => { if (sessionStorage.getItem('chosen') === null) { sessionStorage.setItem('chosen', '1'); localStorage.setItem(key, value); } }, [KEY, record({ own: {}, ...choice })] as [string, string]);
}

async function openPanel(page: Page) {
  await tab(page).click();
  await expect(panel(page)).toBeVisible();
}

/** Waits for the transitions of the page. One in a part that is not rendered never ends, so the wait has a limit. */
const settle = (page: Page) => page.evaluate(() => Promise.race([
  Promise.all(document.getAnimations().filter((a) => a.timeline === document.timeline).map((a) => a.finished.catch(() => undefined))),
  new Promise((done) => setTimeout(done, 1500)),
]));

// ---------- Choosing ----------

test('a level applies at once, stays after a reload and can be reset', async ({ page }) => {
  await open(page, 'tr/erisilebilirlik');
  await expect(page.locator('main [data-access-open]')).toBeVisible();
  await openPanel(page);
  await expect(level(page, 'auto')).toBeChecked();
  await expect(level(page, 'auto')).toBeFocused();
  for (const value of ['aa', 'aaa'] as const) {
    await level(page, value).check();
    expect(await words(page)).toBe(tokens({ level: value, own: {} }));
    const on = await words(page);
    await page.reload();
    expect(await words(page), 'after the reload').toBe(on);
    await openPanel(page);
    await expect(level(page, value)).toBeChecked();
  }
  await expect(page.locator('html')).toHaveAttribute('data-still', '');
  await panel(page).locator('[data-access-reset]').click();
  expect(await words(page)).toBe('');
  expect(await stored(page)).toBeNull();
  await expect(level(page, 'auto')).toBeChecked();
  await expect(page.locator('html')).not.toHaveAttribute('data-still');
});

test('every single setting can be chosen in the window and goes back to the level', async ({ page }) => {
  await open(page, 'tr');
  await openPanel(page);
  await level(page, 'aa').check();
  await panel(page).locator('[data-access-details]').click();
  await expect(dialog(page)).toBeVisible();
  for (const [key, values] of Object.entries(SETTINGS) as [string, string[]][]) {
    const set = dialog(page).locator(`[data-access-setting="${key}"]`);
    for (const value of values) {
      await set.locator(`input[value="${value}"]`).check();
      expect((await words(page)).split(' ')).toContain(`${key}-${value}`);
    }
    await set.locator('input[value=""]').check();
    expect(await words(page), `${key} follows the level again`).toBe(tokens({ level: 'aa', own: {} }));
  }
  await dialog(page).locator('[data-access-setting="contrast"] input[value="high"]').check();
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).locator('.access-now')).toContainText('Kontrast (Yüksek)');
});

test('the stored choice is there before the first paint', async ({ page }) => {
  await choose(page, { level: 'aaa' });
  await page.addInitScript(() => {
    new MutationObserver((_, me) => { if (document.body) { me.disconnect(); (window as any).atBody = [document.documentElement.getAttribute('data-access'), document.documentElement.hasAttribute('data-still')]; } }).observe(document, { childList: true, subtree: true });
  });
  await open(page, 'tr');
  expect(await page.evaluate(() => (window as any).atBody)).toEqual([tokens({ level: 'aaa', own: {} }), true]);
});

test('a broken record leaves the page as it is', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript((key) => localStorage.setItem(key, '{"level":['), KEY);
  await open(page, 'tr');
  await openPanel(page);
  await expect(level(page, 'auto')).toBeChecked();
  await level(page, 'aa').check();
  expect(JSON.parse((await stored(page))!)).toMatchObject({ level: 'aa' });
  expect(errors).toEqual([]);
});

for (const [what, block] of [
  ['blocked', () => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } })],
  ['full', () => { Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); }; }],
] as const) test(`with storage ${what} the choice holds for the visit, and no other site can read it`, async ({ page, browserName }) => {
  const errors: string[] = [];
  // Chromium reports its own page transition (motion.css) as aborted when the next page comes quickly.
  page.on('pageerror', (e) => { if (!/^Transition was aborted/.test(e.message)) errors.push(e.message); });
  await page.addInitScript(block);
  const clear = () => page.evaluate(() => { document.querySelectorAll('dialog').forEach((d) => d.close()); document.querySelector<HTMLElement>('.consent')?.setAttribute('hidden', ''); });
  const name = () => page.evaluate(() => window.name);
  await page.goto('tr/erisilebilirlik');
  await ready(page);
  await clear();
  await openPanel(page);
  await level(page, 'aaa').check();
  expect(await words(page)).toContain('contrast-high');
  // The panel no longer promises that the browser keeps the choice.
  await expect(panel(page)).toContainText('bu ziyaret boyunca');
  await panel(page).getByRole('button', { name: 'Kapatın' }).click();
  await openPanel(page);
  await expect(level(page, 'aaa')).toBeChecked();
  // Links that stay on the page, open mail or lead to another site put nothing into the name of the tab.
  const aside = await page.evaluate(() => ['#main', 'mailto:a@example.org', 'https://example.org/', '/files/a.pdf', 'download'].map((href) => {
    const link = document.createElement('a');
    link.href = href;
    if (href === 'download') link.download = 'logo';
    link.addEventListener('click', (event) => event.preventDefault());
    document.body.append(link);
    link.click();
    return window.name;
  }));
  expect(aside).toEqual(['', '', '', '', '']);
  // A link inside the site hands the choice on, and the next page empties the name at once.
  await page.evaluate(() => document.querySelector<HTMLAnchorElement>('.breadcrumbs a')!.click());
  await page.waitForURL((url) => !url.pathname.includes('erisilebilirlik'));
  await ready(page);
  expect(await words(page)).toBe(tokens({ level: 'aaa', own: {} }));
  expect(await name()).toBe('');
  await clear();
  const carried = page.waitForURL((url) => url.pathname.includes('erisilebilirlik'));
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.querySelector<HTMLAnchorElement>('.site-footer a[href$="erisilebilirlik"]')!.click());
  await carried;
  await ready(page);
  expect(await words(page)).toBe(tokens({ level: 'aaa', own: {} }));
  expect(await name()).toBe('');
  await clear();
  await openPanel(page);
  await expect(level(page, 'aaa')).toBeChecked();
  await panel(page).locator('[data-access-reset]').click();
  await expect(level(page, 'auto')).toBeChecked();
  expect(await words(page)).toBe('');
  expect(errors, browserName).toEqual([]);
});

test('the panel claims nothing about wishes the browser does not pass on', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await open(page, 'tr');
  await openPanel(page);
  await expect(panel(page).locator('.access-now')).toContainText('bir istek bildirmedi');
  await expect(panel(page).locator('.access-now')).not.toContainText('istemiyor');
});

test('another open tab follows', async ({ page, context }) => {
  await open(page, 'tr');
  const second = await context.newPage();
  await open(second, 'tr/iletisim');
  await openPanel(second);
  await openPanel(page);
  await level(page, 'aaa').check();
  await expect(second.locator('html')).toHaveAttribute('data-access', tokens({ level: 'aaa', own: {} }));
  await expect(level(second, 'aaa')).toBeChecked();
});

test('the pause button of the moving graphics and the settings agree', async ({ page }) => {
  await open(page, 'tr');
  const pause = page.locator('.field-toggle').first();
  await pause.click();
  await openPanel(page);
  await expect(panel(page).locator('.access-now')).toContainText('Hareket (Durur)');
  // The visitor plays the graphics again although AAA has stopped them: the own choice wins and stays.
  await level(page, 'aaa').check();
  await panel(page).locator('[data-access-reset]').click();
  await level(page, 'aaa').check();
  await page.keyboard.press('Escape');
  await pause.click();
  await expect(page.locator('html')).not.toHaveAttribute('data-still');
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-still');
  await openPanel(page);
  await expect(panel(page).locator('.access-now')).toContainText('Hareket (Normal)');
  // Any change here takes the pause button's record over; leaving AAA leaves no stopped page behind.
  await level(page, 'auto').check();
  expect(await page.evaluate((key) => localStorage.getItem(key), PAUSED)).toBeNull();
  await panel(page).locator('[data-access-reset]').click();
  await page.reload();
  await expect(page.locator('html')).not.toHaveAttribute('data-still');
});

// ---------- Wishes of the device ----------

/** What the page looks like: one measurable sign for every setting a device can ask for. */
const signs = (page: Page) => page.evaluate(() => {
  const root = getComputedStyle(document.documentElement);
  const probe = document.body.appendChild(document.createElement('i'));
  probe.style.color = 'var(--c-primary-ink)';
  const ink = getComputedStyle(probe).color;
  probe.remove();
  const scrim = getComputedStyle(document.querySelector('.scrim')!);
  return {
    contrast: ink === 'rgb(5, 74, 57)' ? 'high' : 'normal',
    links: getComputedStyle(document.querySelector('main a.more')!).textDecorationLine === 'underline' ? 'underlined' : 'normal',
    targets: root.getPropertyValue('--hit').trim() === '48px' ? 'large' : 'normal',
    surfaces: scrim.backgroundColor === 'rgba(0, 0, 0, 0)' ? 'solid' : 'normal',
  };
});

for (const javaScriptEnabled of [true, false]) {
  test.describe(`device wishes, JavaScript ${javaScriptEnabled ? 'on' : 'off'}`, () => {
    test.use({ javaScriptEnabled });
    test('more contrast, and nothing else, changes the palette', async ({ page }) => {
      await page.emulateMedia({ colorScheme: 'light' });
      await page.goto('tr/iletisim');
      const before = javaScriptEnabled ? await signs(page) : await signs(page);
      await page.emulateMedia({ colorScheme: 'light', contrast: 'more' });
      expect(await signs(page)).toEqual({ ...before, contrast: 'high' });
    });
    test('touch without hover: larger targets and underlined links', async ({ browser }) => {
      const context = await browser.newContext({ hasTouch: true, isMobile: true, javaScriptEnabled, viewport: { width: 390, height: 844 } });
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:' + (process.env.PW_PORT ?? 4467) + '/tr/iletisim');
      const touch = await page.evaluate(() => [matchMedia('(any-pointer: coarse)').matches, matchMedia('(hover: none)').matches]);
      test.skip(!touch[0] || !touch[1], 'this engine does not report touch on the desktop build');
      expect(await signs(page)).toMatchObject({ links: 'underlined', targets: 'large' });
      await context.close();
    });
    test('less transparency: plain surfaces', async ({ page, browserName }) => {
      test.skip(browserName !== 'chromium', 'only Chromium can imitate this wish');
      await page.goto('tr');
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }] });
      expect(await signs(page)).toMatchObject({ surfaces: 'solid', contrast: 'normal' });
      await expect(page.locator('.hero-media .photo')).toHaveCSS('visibility', 'hidden');
    });
  });
}

test('the own choice comes before the device, except for less motion', async ({ page, browserName }) => {
  await page.emulateMedia({ contrast: 'more', reducedMotion: 'reduce', colorScheme: 'light' });
  await choose(page, { level: 'auto', own: { contrast: 'normal', motion: 'normal', surfaces: 'normal', targets: 'normal', links: 'normal' } });
  await open(page, 'tr/iletisim');
  if (browserName === 'chromium') {
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setEmulatedMedia', { features: ['prefers-reduced-transparency:reduce', 'prefers-contrast:more', 'prefers-reduced-motion:reduce', 'hover:none', 'any-pointer:coarse', 'prefers-color-scheme:light'].map((f) => ({ name: f.split(':')[0], value: f.split(':')[1] })) });
  }
  expect(await signs(page)).toEqual({ contrast: 'normal', links: 'normal', targets: 'normal', surfaces: 'normal' });
  await openPanel(page);
  await panel(page).locator('[data-access-details]').click();
  const motion = dialog(page).locator('[data-access-setting="motion"]');
  await expect(motion).toHaveAttribute('disabled', '');
  await expect(motion).toContainText('Cihazınız daha az hareket istiyor.');
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--dur').trim())).toBe('1ms');
});

test('colours forced by the system cannot be changed here', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium imitates forced colours');
  await page.emulateMedia({ forcedColors: 'active' });
  await open(page, 'tr/iletisim');
  await openPanel(page);
  await expect(panel(page).locator('.access-now')).toContainText('Kontrast (Cihazınızın renkleri)');
  await panel(page).locator('[data-access-details]').click();
  await expect(dialog(page).locator('[data-access-setting="contrast"]')).toHaveAttribute('disabled', '');
  await expect(dialog(page).locator('[data-access-setting="focus"]')).toHaveAttribute('disabled', '');
});

test('both contrast blocks and both surface blocks are the same', () => {
  const css = readFileSync('src/styles/access.css', 'utf8');
  for (const [word, media, off] of [['contrast-high', 'prefers-contrast: more', 'contrast-normal'], ['surfaces-solid', 'prefers-reduced-transparency: reduce', 'surfaces-normal']]) {
    const body = (from: number) => css.slice(css.indexOf('{', from) + 1, css.indexOf('}', from)).split('\n').map((l) => l.trim()).filter(Boolean);
    const chosen = body(css.indexOf(`[data-access~="${word}"]`, css.indexOf(':root[data-theme="dark"]')));
    const device = body(css.indexOf(`:root:not([data-access~="${off}"])`, css.indexOf(media)));
    expect(chosen.length, word).toBeGreaterThan(3);
    expect(device, word).toEqual(chosen);
  }
});

// ---------- The tab, the panel and the window ----------

test('without JavaScript there is no tab', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('tr');
  await expect(tab(page)).toBeHidden();
  await expect(page.locator('.site-footer [data-access-open]')).toBeHidden();
  await context.close();
});

test('the first view asks for no file of the panel; the first press asks once', async ({ page }) => {
  const asked: string[] = [];
  page.on('request', (r) => { if (/access/.test(r.url()) && !/erisilebilirlik/.test(r.url())) asked.push(new URL(r.url()).pathname); });
  await open(page, 'tr');
  expect(asked).toEqual([]);
  await page.evaluate(() => { const b = document.querySelector<HTMLElement>('[data-access-open]')!; b.click(); b.click(); });
  await expect(panel(page)).toBeVisible();
  await expect(panel(page)).toHaveCount(1);
  expect(asked).toHaveLength(3);
  await expect(tab(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(tab(page)).not.toHaveAttribute('aria-busy');
});

for (const [what, pattern] of [['script', /access\.[^/]*\.js/], ['words', /access\/tr-TR\.json/], ['styles', /access-panel[^/]*\.css/]] as const) {
  test(`when the ${what} cannot be loaded the button says so and the next press tries again`, async ({ page }) => {
    await page.route(pattern, (route) => route.abort());
    await open(page, 'tr');
    await tab(page).click();
    await expect(page.locator('.access-note')).toHaveText('Ayarlar yüklenemedi. Düğmeye yeniden basın.');
    await expect(tab(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(tab(page)).not.toHaveAttribute('aria-busy');
    await page.unroute(pattern);
    await openPanel(page);
    await expect(page.locator('.access-note')).toHaveText('');
    await expect(panel(page)).toHaveCount(1);
  });
}

test('keyboard: open, choose, details, Escape, focus back, and on with Tab', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await open(page, 'tr/iletisim');
  await page.keyboard.press(keys.next);
  await expect(page.locator('.skip-link')).toBeFocused();
  for (let i = 0; i < 40 && !(await tab(page).evaluate((el) => el === document.activeElement)); i += 1) await page.keyboard.press(keys.next);
  await expect(tab(page)).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(level(page, 'auto')).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('ArrowDown');
  await expect(level(page, 'aa')).toBeChecked();
  expect(await words(page)).toBe('links-underlined');
  await page.keyboard.press(keys.next);
  await expect(panel(page).locator('[data-access-details]')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog(page)).toBeVisible();
  // Every stop in the window has a mark and stays inside.
  for (let i = 0; i < 12; i += 1) {
    expect(await page.evaluate(() => document.activeElement === document.body || !!document.activeElement?.closest('.access-dialog'))).toBe(true);
    if (await page.evaluate(() => document.activeElement !== document.body)) expect(await focusIndicatorProblem(page)).toBe('');
    await page.keyboard.press(keys.next);
  }
  await page.keyboard.press('Escape');
  await expect(dialog(page)).toHaveCount(0);
  await expect(panel(page).locator('[data-access-details]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(panel(page)).toBeHidden();
  await expect(tab(page)).toBeFocused();
  await expect(tab(page)).toHaveAttribute('aria-expanded', 'false');
  // Past the last stop the panel closes and the page goes on.
  await page.keyboard.press('Enter');
  await expect(panel(page).locator('input:checked')).toBeFocused();
  await panel(page).locator('[data-access-reset]').focus();
  await page.keyboard.press(keys.next);
  await expect(panel(page)).toBeHidden();
  expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(true);
});

test('a press outside closes the panel; the footer button opens the same one and gets the focus back', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'tr');
  await openPanel(page);
  await page.mouse.click(300, 500);
  await expect(panel(page)).toBeHidden();
  const footer = page.locator('.site-footer [data-access-open]');
  await footer.click();
  await expect(panel(page)).toBeVisible();
  await expect(footer).toHaveAttribute('aria-expanded', 'true');
  await expect(tab(page)).toHaveAttribute('aria-expanded', 'false');
  await panel(page).getByRole('button', { name: 'Kapatın' }).click();
  await expect(footer).toBeFocused();
});

test('a menu that opens closes the panel', async ({ page }) => {
  for (const [width, button] of [[1366, '.lang-btn'], [320, '.nav-toggle']] as const) {
    await page.setViewportSize({ width, height: 800 });
    await open(page, 'tr');
    await openPanel(page);
    await page.locator(button).click();
    await expect(panel(page)).toBeHidden();
    await expect(page.locator(button)).toHaveAttribute('aria-expanded', 'true');
  }
});

test('the window darkens the page in both directions and a press beside it closes it', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'tr');
  await openPanel(page);
  const scrim = page.locator('.scrim');
  await expect(scrim).toHaveCSS('opacity', '0');
  await panel(page).locator('[data-access-details]').click();
  await expect(scrim).toHaveCSS('opacity', '1');
  await expect(scrim).toHaveCSS('z-index', '35');
  await page.mouse.click(8, 400);
  await expect(dialog(page)).toHaveCount(0);
  await expect(scrim).toHaveCSS('opacity', '0');
  await expect(panel(page)).toBeVisible();
});

test('the cookie banner, the language window and the panel work together', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await openFresh(page, 'tr');
  await expect(page.locator('.consent')).toBeVisible();
  await openPanel(page);
  // The panel is on top of the banner, and Escape closes only the panel.
  await level(page, 'aa').check();
  await page.keyboard.press('Escape');
  await expect(panel(page)).toBeHidden();
  await expect(page.locator('.consent')).toBeVisible();
});

test('the language window covers the tab, so both are never open at once', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, locale: 'de-DE' });
  const page = await context.newPage();
  await page.addInitScript((key) => localStorage.setItem(key, JSON.stringify({ v: 2, analytics: false, marketing: false, date: '2026-12-01' })), 'atonota-consent');
  await page.goto('tr');
  const window_ = page.locator('.language-dialog');
  if (await window_.isVisible().catch(() => false)) {
    await page.keyboard.press('Escape');
    await expect(window_).toBeHidden();
  }
  await openPanel(page);
  await expect(level(page, 'auto')).toBeFocused();
  await context.close();
});

// ---------- Where the tab stands ----------

/** Visible text lines and controls of the page that the tab lies over. */
const covered = (page: Page) => page.evaluate(() => {
  const button = document.querySelector('.access-tab > button')!;
  const box = button.getBoundingClientRect();
  const hits = (r: DOMRect) => Math.min(r.right, box.right) - Math.max(r.left, box.left) > 0.5 && Math.min(r.bottom, box.bottom) - Math.max(r.top, box.top) > 0.5;
  const out: string[] = [];
  const shown = (el: Element) => !el.closest('.access-tab, .sr-only, .skip-link, script, style, [inert]') && el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (!node.textContent!.trim() || !shown(node.parentElement!)) continue;
    range.selectNodeContents(node);
    if ([...range.getClientRects()].some(hits)) out.push(`text "${node.textContent!.trim().slice(0, 40)}"`);
  }
  for (const el of document.querySelectorAll('a[href], button, input, summary, select, textarea')) if (shown(el) && hits(el.getBoundingClientRect())) out.push(`${el.localName}.${el.className} "${(el.getAttribute('aria-label') ?? el.textContent ?? '').trim().slice(0, 30)}"`);
  return out;
});

for (const path of SAMPLE_PAGES) {
  test(`the tab covers no text and no control on ${label(path)}`, async ({ page }) => {
    for (const [width, height, root] of [[320, 568, 16], [375, 667, 16], [768, 1024, 16], [1024, 768, 16], [1280, 800, 16], [1311, 800, 16], [1312, 800, 16], [1366, 768, 16], [1366, 500, 16], [320, 568, 32]] as const) {
      await page.setViewportSize({ width, height });
      await open(page, path);
      if (root !== 16) await page.addStyleTag({ content: 'html { font-size: 200% }' });
      const where = `${width} x ${height}${root !== 16 ? ', text 200 %' : ''}`;
      // Opening the same address again is a reload, and a reload may restore the last scroll position.
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
      await expect(tab(page)).toBeInViewport({ ratio: 0.99 });
      expect(await covered(page), where).toEqual([]);
      expect(await pageOverflow(page), `overflow at ${where}`).toBeLessThanOrEqual(0);
      const fixed = await tab(page).evaluate((el) => getComputedStyle(el).position === 'fixed');
      expect(fixed, `fixed at ${where}`).toBe(width >= 1312 && height >= 544);
      const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
      if (fixed) for (let y = height; y < end; y += height * 2) {
        await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
        expect(await covered(page), `${where}, scrolled to ${y}`).toEqual([]);
      }
    }
  });
}

test('the tab at the edge covers nothing with larger text on wide screens', async ({ page }) => {
  for (const [width, height] of [[1312, 800], [1366, 768], [1920, 1080]]) for (const text of ['125', '150', '200']) for (const at of ['auto', 'aaa']) {
    await page.setViewportSize({ width, height });
    await open(page, 'tr/erisilebilirlik');
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [KEY, record({ level: at, own: { text } })] as [string, string]);
    await page.reload();
    await ready(page);
    const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
    for (let y = 0; y < end; y += height * 2) {
      await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
      expect(await covered(page), `${width} px, text ${text} %, ${at}, scrolled to ${y}`).toEqual([]);
    }
  }
});

test('the window stands apart from the page and the panel behind it', async ({ page }) => {
  await choose(page, { level: 'aaa' });
  await open(page, 'tr');
  await openPanel(page);
  await panel(page).locator('[data-access-details]').click();
  await settle(page);
  expect(await panel(page).evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  const [line, ground] = await dialog(page).evaluate((el) => [getComputedStyle(el).borderTopColor, getComputedStyle(el).backgroundColor]);
  expect(line).not.toBe('rgba(0, 0, 0, 0)');
  expect(line).not.toBe(ground);
  await page.keyboard.press('Escape');
  await settle(page);
  expect(await panel(page).evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  await expect(panel(page).locator('[data-access-details]')).toBeFocused();
});

test('panel and window fit from 320 px, with 200 % text, and keep readable text and large targets', async ({ page }) => {
  for (const [width, height, size] of [[320, 568, '100'], [320, 568, '200'], [812, 375, '100'], [768, 1024, '200'], [1366, 900, '100']] as const) {
    await page.setViewportSize({ width, height });
    await open(page, 'de/portfolio');
    await page.evaluate(([key, value]) => localStorage.setItem(key, value), [KEY, record({ level: 'auto', own: { text: size } })] as [string, string]);
    await page.reload();
    await openPanel(page);
    await settle(page);
    const where = `${width} x ${height}, text ${size} %`;
    const fits = async (selector: string) => page.locator(selector).evaluate((el) => {
      const box = el.getBoundingClientRect();
      const body = el.querySelector('.access-body')!;
      return { left: box.left >= 0, right: box.right <= innerWidth, top: box.top >= 0, bottom: box.bottom <= innerHeight, sideways: body.scrollWidth <= body.clientWidth, room: body.clientHeight >= 90, cut: [...el.querySelectorAll('button, label, legend, p, h2, h3')].filter((n) => n.scrollWidth > n.clientWidth + 1 && n.clientWidth > 0).map((n) => n.textContent!.slice(0, 30)) };
    });
    const good = { left: true, right: true, top: true, bottom: true, sideways: true, room: true, cut: [] };
    expect(await fits('.access-panel'), `panel at ${where}`).toEqual(good);
    expect(await pageOverflow(page), where).toBeLessThanOrEqual(0);
    expect(await smallText(page), where).toEqual([]);
    await panel(page).locator('[data-access-details]').click();
    await settle(page);
    expect(await fits('.access-dialog'), `window at ${where}`).toEqual(good);
    const small = await page.locator('.access-dialog :is(button, label.choice), .access-panel :is(button, label.choice)').evaluateAll((all) => all.filter((el) => el.getBoundingClientRect().height < 43.5 || el.getBoundingClientRect().width < 43.5).map((el) => el.textContent));
    expect(small, where).toEqual([]);
  }
});

// ---------- What the settings do ----------

test('text size is a share of the size set in the browser', async ({ page }) => {
  await open(page, 'tr');
  for (const [size, factor] of [['125', 1.25], ['150', 1.5], ['200', 2]] as const) {
    await page.evaluate((v) => document.documentElement.setAttribute('data-access', `text-${v}`), size);
    expect(await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))).toBe(16 * factor);
  }
});

for (const path of KINDS) {
  test(`larger and wider text stays inside the page on ${label(path)}`, async ({ page }) => {
    for (const own of [{ text: '200' }, { text: '200', spacing: 'widest' }, { spacing: 'widest', width: 'narrow', targets: 'large' }]) {
      for (const width of [320, 768, 1366]) {
        await page.setViewportSize({ width, height: 800 });
        await open(page, path);
        await page.evaluate((on) => document.documentElement.setAttribute('data-access', on), tokens({ level: 'auto', own }));
        // Moving parts such as the mark of a chosen segment first travel to their new place.
        await expect.poll(() => pageOverflow(page), { message: `${JSON.stringify(own)} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
      }
    }
  });
}

test('spacing holds the values of WCAG 1.4.8 and 1.4.12', async ({ page }) => {
  for (const path of ['tr/erisilebilirlik', 'de/datenschutz', 'tr/hakkimizda']) {
    const response = await page.goto(path);
    if (response?.status() === 404) continue;
    await open(page, path);
    for (const spacing of ['wide', 'widest'] as const) {
      await page.evaluate((on) => document.documentElement.setAttribute('data-access', on), `spacing-${spacing}`);
      const problems = await page.evaluate((widest) => {
        const out: string[] = [];
        for (const p of document.querySelectorAll<HTMLElement>('main p:not(.sr-only)')) {
          if (!p.checkVisibility() || !p.textContent!.trim()) continue;
          const s = getComputedStyle(p);
          const size = parseFloat(s.fontSize);
          const line = parseFloat(s.lineHeight);
          const lines = p.getBoundingClientRect().height / line;
          if (line / size < 1.499 && lines > 1.5) out.push(`line ${line / size} ${p.textContent!.slice(0, 40)}`);
          if (widest && (parseFloat(s.letterSpacing) / size < 0.119 || parseFloat(s.wordSpacing) / size < 0.159)) out.push(`letters ${p.textContent!.slice(0, 40)}`);
          const next = p.nextElementSibling;
          if (next?.localName !== 'p' || p.className || next.className || !next.checkVisibility()) continue;
          const gap = next.getBoundingClientRect().top - p.getBoundingClientRect().bottom;
          if (Math.abs(next.getBoundingClientRect().left - p.getBoundingClientRect().left) > 1) continue;
          if (gap < 1.5 * line - 0.5 || (widest && gap < 2 * size - 0.5)) out.push(`gap ${gap} for line ${line} ${p.textContent!.slice(0, 40)}`);
        }
        return out;
      }, spacing === 'widest');
      expect(problems, `${path} ${spacing}`).toEqual([]);
    }
  }
});

/** The characters in every rendered line of running text. */
const longLines = (page: Page) => page.evaluate(() => {
  const out: string[] = [];
  for (const el of document.querySelectorAll('main :is(p, dd, blockquote, figcaption, li, td)')) {
    if (!el.checkVisibility() || el.closest('.sr-only, pre') || el.querySelector('p, li, dd, div, h2, h3, h4')) continue;
    const range = document.createRange();
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let top = -1; let count = 0; let line = '';
    const end = () => { if (count > 80) out.push(`${count}: <${el.parentElement!.className}> ${line.slice(0, 50)}`); count = 0; line = ''; };
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent!;
      for (let i = 0; i < text.length; i += 1) {
        range.setStart(node, i); range.setEnd(node, i + 1);
        const box = range.getClientRects()[0];
        if (!box || !box.width) continue;
        if (Math.abs(box.top + box.height / 2 - top) > box.height / 2) { end(); top = box.top + box.height / 2; }
        count += 1; line += text[i];
      }
    }
    end();
  }
  return out;
});

for (const path of KINDS) {
  test(`short lines hold at most 80 characters on ${label(path)}`, async ({ page }) => {
    for (const width of [768, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      await page.evaluate(() => document.documentElement.setAttribute('data-access', 'width-narrow'));
      expect(await longLines(page), `at ${width}`).toEqual([]);
      expect(await page.evaluate(() => [...document.querySelectorAll('main *')].filter((el) => getComputedStyle(el).textAlign === 'justify').length)).toBe(0);
    }
  });
}

test('underlined links: every text link in the page has its line', async ({ page }) => {
  for (const path of KINDS) {
    await open(page, path);
    await page.evaluate(() => document.documentElement.setAttribute('data-access', 'links-underlined'));
    const bare = await page.locator('main a[href]:not(.btn)').evaluateAll((all) => all.filter((a) => a.checkVisibility() && a.textContent!.trim() && ![a, ...a.querySelectorAll('*')].some((n) => getComputedStyle(n).textDecorationLine.includes('underline'))).map((a) => `${a.className} ${a.textContent!.trim().slice(0, 40)}`));
    expect(bare, path).toEqual([]);
  }
});

test('large press areas: every control of its own is at least 48 px', async ({ page }) => {
  for (const path of KINDS) {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, path);
    await page.evaluate(() => document.documentElement.setAttribute('data-access', 'targets-large'));
    const small = (await standaloneControls(page)).filter((r) => r.h < 47.5 || r.w < 47.5).map((r) => `${r.name} ${r.w.toFixed(0)}x${r.h.toFixed(0)}`);
    expect(small, path).toEqual([]);
  }
});

test('plain surfaces: no photograph behind text, no blur', async ({ page }) => {
  await open(page, 'tr');
  await page.evaluate(() => document.documentElement.setAttribute('data-access', 'surfaces-solid'));
  await expect(page.locator('.hero-media .photo')).toHaveCSS('visibility', 'hidden');
  await expect(page.locator('.band-media .photo').first()).toHaveCSS('visibility', 'hidden');
  expect(await page.evaluate(() => getComputedStyle(document.querySelector('.scrim')!).backgroundColor)).toBe('rgba(0, 0, 0, 0)');
});

// ---------- Colours ----------

async function violations(page: Page, enhanced: boolean) {
  await settle(page);
  const builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']);
  if (enhanced) builder.options({ rules: { 'color-contrast-enhanced': { enabled: true } }, runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice', 'wcag2aaa'] } });
  const result = await builder.analyze();
  return result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(' ')} ${/contrast/.test(v.id) ? n.any.map((a) => a.message).join(' ').slice(0, 130) : ''}`).slice(0, 5).join(' | ')}`);
}

for (const path of KINDS) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`axe with AA and AAA on ${label(path)} in ${colorScheme}`, async ({ page }) => {
      test.slow();
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      for (const [value, width] of [['aa', 320], ['aaa', 320], ['aaa', 1366]] as const) {
        await page.setViewportSize({ width, height: 900 });
        await open(page, path);
        await page.evaluate((on) => document.documentElement.setAttribute('data-access', on), tokens({ level: value, own: {} }));
        expect(await violations(page, value === 'aaa'), `${value} at ${width}`).toEqual([]);
      }
    });
  }
}

test('the chosen theme and the device wish give the same high contrast', async ({ page }) => {
  for (const [colorScheme, theme] of [['light', 'dark'], ['dark', 'light']] as const) {
    await page.emulateMedia({ colorScheme, contrast: 'more', reducedMotion: 'reduce' });
    await page.addInitScript((value) => localStorage.setItem('atonota-theme', value), theme);
    await open(page, 'tr');
    expect(await violations(page, true), `${theme} chosen on a ${colorScheme} device`).toEqual([]);
  }
});

test('panel, window and cookie banner pass axe in AA and AAA', async ({ page }) => {
  test.slow();
  for (const colorScheme of ['light', 'dark'] as const) for (const value of ['aa', 'aaa'] as const) {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1366, height: 900 });
    await openFresh(page, 'tr');
    await openPanel(page);
    await level(page, value).check();
    expect(await violations(page, value === 'aaa'), `panel, ${value}, ${colorScheme}`).toEqual([]);
    await panel(page).locator('[data-access-details]').click();
    expect(await violations(page, value === 'aaa'), `window, ${value}, ${colorScheme}`).toEqual([]);
  }
});

// ---------- The filled keyboard mark (WCAG 2.4.13) ----------

/** The mark of a large region lies outside its start and top edge, so the picture takes in this much around every control. */
const AROUND = 7;

async function markProblem(page: Page, index: number, selector: string) {
  const handle = page.locator(selector).nth(index);
  const box = await handle.evaluate((el) => {
    (el as HTMLElement).focus({ preventScroll: true });
    el.scrollIntoView({ block: 'center', behavior: 'instant' });
    const shape = (el.matches('input[type="radio"], input[type="checkbox"]') && el.closest('label')) || el;
    const r = shape.getBoundingClientRect();
    return { x: r.left, y: r.top, width: r.width, height: r.height, name: `${shape.localName}.${shape.getAttribute('class') ?? ''} "${(shape.textContent ?? '').trim().slice(0, 30)}"`, focused: document.activeElement === el, over: r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight };
  });
  if (!box.focused || box.over || box.width < 2 || box.height < 2) return '';
  const [x, y] = [Math.max(0, Math.floor(box.x) - AROUND), Math.max(0, Math.floor(box.y) - AROUND)];
  const clip = { x, y, width: Math.ceil(box.x + box.width) - x, height: Math.ceil(box.y + box.height) - y };
  const shot = async () => sharp(await page.screenshot({ clip, scale: 'css', animations: 'disabled', caret: 'hide' })).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const on = await shot();
  await handle.evaluate((el) => (el as HTMLElement).blur());
  const off = await shot();
  const lum = (data: Buffer, i: number) => [0.2126, 0.7152, 0.0722].reduce((sum, w, k) => { const c = data[i + k] / 255; return sum + w * (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4); }, 0);
  let changed = 0;
  for (let i = 0; i < on.data.length; i += 3) {
    const [a, b] = [lum(on.data, i), lum(off.data, i)];
    if ((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 3) changed += 1;
  }
  const needed = 4 * (Math.ceil(box.width) + Math.ceil(box.height)) - 16;
  return changed >= needed ? '' : `${box.name}: ${changed} of ${needed} px change by 3:1`;
}

for (const path of KINDS) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`filled keyboard mark is large enough on ${label(path)} in ${colorScheme}`, async ({ page, browserName }) => {
      test.slow();
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width: 1366, height: 900 });
      await choose(page, { level: 'aaa' });
      await open(page, path);
      await page.keyboard.press(tabKeys(browserName).next);
      const selector = 'body :is(a[href], button, summary, input, textarea, [tabindex="0"]):not([disabled], .skip-link, .skip-link-consent)';
      // One control of every look: the class names of the control and of the boxes around it.
      const picks = await page.locator(selector).evaluateAll((all) => {
        const seen = new Set<string>();
        return all.flatMap((el, i) => {
          if (!el.checkVisibility({ visibilityProperty: true }) || el.id === 'main' || el.closest('[inert]')) return [];
          const look = [el, el.parentElement!, el.parentElement!.parentElement!, el.closest('section, footer, header') ?? el].map((n) => `${n.localName}.${n.getAttribute('class')}`).join(' ') + el.getAttribute('aria-pressed') + el.getAttribute('aria-selected') + (el as HTMLInputElement).checked;
          if (seen.has(look)) return [];
          seen.add(look);
          return [i];
        });
      });
      const problems: string[] = [];
      for (const i of picks) problems.push(await markProblem(page, i, selector));
      expect(problems.filter(Boolean)).toEqual([]);
      expect(picks.length).toBeGreaterThan(4);
    });
  }
}

for (const colors of ['light', 'cream', 'dark', 'yellow']) {
  test(`the filled keyboard mark is large enough with the colours ${colors}`, async ({ page, browserName }) => {
    test.slow();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1366, height: 900 });
    await choose(page, { level: 'aaa', own: { colors } });
    await open(page, 'tr/iletisim');
    await page.keyboard.press(tabKeys(browserName).next);
    const selector = 'body :is(a[href], button, summary, input, textarea):not([disabled], .skip-link, .skip-link-consent)';
    const shown = await page.locator(selector).evaluateAll((all) => all.flatMap((el, i) => (el.checkVisibility({ visibilityProperty: true }) ? [i] : [])));
    const problems: string[] = [];
    for (const i of shown.filter((_, k) => k % 3 === 0)) problems.push(await markProblem(page, i, selector));
    expect(problems.filter(Boolean)).toEqual([]);
  });
}

test('the main content gets two bars, together larger than a line of 2 px around it', async ({ page, browserName }) => {
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    await choose(page, { level: 'aaa' });
    await open(page, 'tr');
    await page.keyboard.press(tabKeys(browserName).next);
    const mark = await page.evaluate(() => {
      const main = document.getElementById('main')!;
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
      const r = main.getBoundingClientRect();
      const side = getComputedStyle(main, '::after');
      return { shown: main.matches(':focus-visible'), area: parseFloat(side.width) * parseFloat(side.height), needed: 4 * (r.width + r.height) };
    });
    expect(mark.shown).toBe(true);
    expect(mark.area, `${width}`).toBeGreaterThanOrEqual(mark.needed);
  }
});

const COLORS = ['light', 'cream', 'dark', 'yellow'];
for (const path of KINDS) {
  test(`every choice of colours reaches 7:1 on ${label(path)}`, async ({ page }) => {
    test.slow();
    for (const [i, colors] of COLORS.entries()) {
      // The other theme than the chosen ground, so nothing of the site's own palette may be left over.
      await page.emulateMedia({ colorScheme: i < 2 ? 'dark' : 'light', reducedMotion: 'reduce' });
      await page.setViewportSize({ width: i % 2 ? 320 : 1366, height: 900 });
      await open(page, path);
      await page.evaluate((on) => document.documentElement.setAttribute('data-access', on), tokens({ level: 'aaa', own: { colors } }));
      expect(await violations(page, true), colors).toEqual([]);
    }
  });
}

test('with AAA the language window does not open by itself, without it it does', async ({ browser }) => {
  for (const level of ['aaa', 'aa']) {
    const context = await browser.newContext({ locale: 'de-DE' });
    const page = await context.newPage();
    await page.addInitScript((value) => localStorage.setItem('atonota-access', value), record({ level, own: {} })!);
    await page.goto('tr');
    if (level === 'aaa') await expect(page.locator('.consent')).toBeInViewport();
    await expect(page.locator('.language-dialog[open]')).toHaveCount(level === 'aaa' ? 0 : 1);
    await context.close();
  }
});

test('levels name only settings that exist', () => {
  for (const set of Object.values(LEVELS) as Record<string, string>[]) for (const [key, value] of Object.entries(set)) expect((SETTINGS as any)[key]).toContain(value);
});
