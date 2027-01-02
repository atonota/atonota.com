// Header on phones and upright tablets (owner's approved findings, 27 December 2026): one row with the
// logo and the menu button. The contact button sits in the menu and in the first section of the home page.
import { expect, test, type Page } from '@playwright/test';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { blockTrackers, focusIndicatorProblem, open, openFresh, pageOverflow, pathOf, tabKeys } from './helpers';

const PHONES = [[320, 640], [360, 740], [375, 667], [390, 844], [414, 896], [640, 320], [768, 1024]] as const;
const home = (locale: string) => pathOf('pages', 'home', locale);
const toggle = (page: Page) => page.locator('.nav-toggle');
const nav = (page: Page) => page.locator('#site-nav');
const cta = (page: Page) => page.locator('.site-header .header-cta');
const seen = (page: Page, selector: string) => page.locator(selector).evaluate((el) => {
  const r = el.getBoundingClientRect();
  const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  return r.top >= -0.5 && r.bottom <= innerHeight + 0.5 && !!hit && el.contains(hit);
});

test.beforeEach(async ({ context }) => blockTrackers(context));

test('the closed header is one row of at most 72 px without the contact button', async ({ page }) => {
  for (const [width, height] of PHONES) {
    await page.setViewportSize({ width, height });
    for (const locale of LOCALE_CODES) {
      await open(page, home(locale));
      const header = (await page.locator('.site-header').boundingBox())!;
      expect(header.height, `${width} ${locale}`).toBeLessThanOrEqual(72);
      const brand = (await page.locator('.site-header .brand').boundingBox())!;
      const button = (await toggle(page).boundingBox())!;
      expect(Math.abs(brand.y + brand.height / 2 - button.y - button.height / 2)).toBeLessThanOrEqual(2);
      await expect(cta(page)).toBeHidden();
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  }
});

test('the open menu shows the contact button at once, and the page does not move', async ({ page }) => {
  for (const [width, height] of PHONES) {
    await page.setViewportSize({ width, height });
    for (const locale of LOCALE_CODES) {
      await open(page, home(locale));
      const top = await page.locator('h1').evaluate((el) => el.getBoundingClientRect().top);
      await toggle(page).click();
      expect(await seen(page, '.site-header .header-cta'), `${width} ${locale}`).toBe(true);
      expect((await cta(page).boundingBox())!.height).toBeGreaterThanOrEqual(44);
      await expect(cta(page)).toHaveAttribute('href', new RegExp(`/${pathOf('pages', 'contact', locale)}(\\?|$)`));
      expect(await page.locator('h1').evaluate((el) => el.getBoundingClientRect().top)).toBe(top);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  }
});

test('a menu opened after scrolling stays on the screen and scrolls inside itself', async ({ page }) => {
  for (const [width, height] of [[320, 640], [320, 400], [640, 320], [768, 1024]] as const) {
    await page.setViewportSize({ width, height });
    for (const y of [12, 40]) {
      await open(page, home('de-DE'));
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
      // A part of the button can still be touched.
      await toggle(page).dispatchEvent('click');
      const what = `${width} x ${height}, scrolled by ${y}`;
      expect(await seen(page, '.nav-toggle'), `${what}: menu button`).toBe(true);
      expect(await seen(page, '.site-header .header-cta'), `${what}: contact button`).toBe(true);
      expect(await page.evaluate(() => scrollY), what).toBe(y);
      for (const button of await nav(page).locator('.nav-group-btn').all()) {
        await button.evaluate((b: HTMLElement) => { b.focus(); b.click(); });
        const box = (await nav(page).boundingBox())!;
        expect(box.y + box.height, `${what}: menu bottom`).toBeLessThanOrEqual(height + 0.5);
        for (const link of await nav(page).locator('.nav-sub:not([hidden]) > li').all()) {
          await link.evaluate((el) => el.scrollIntoView({ block: 'nearest', behavior: 'instant' }));
          await expect(link).toBeInViewport({ ratio: 0.9 });
        }
      }
      expect(await page.evaluate(() => scrollY), `${what}: only the menu scrolled`).toBe(y);
    }
  }
});

test('by keyboard: every entry comes into view above the contact button; leaving the menu closes it', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  for (const [width, height] of [[320, 640], [640, 320]] as const) {
    await page.setViewportSize({ width, height });
    await open(page, home('tr-TR'));
    await toggle(page).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press(keys.next);
    await page.keyboard.press('Enter');
    let reached = false;
    for (let i = 0; i < 15 && !reached; i += 1) {
      await page.keyboard.press(keys.next);
      await page.waitForTimeout(50);
      expect(await focusIndicatorProblem(page)).toBe('');
      const at = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        const r = el.getBoundingClientRect();
        const hit = (y: number) => el.contains(document.elementFromPoint(r.x + r.width / 2, y));
        return { cta: el.matches('.header-cta'), whole: hit(r.top + 3) && hit(r.bottom - 3), name: el.textContent!.trim() };
      });
      expect(at.whole, `${width}: ${at.name}`).toBe(true);
      reached = at.cta;
    }
    expect(reached, 'the contact button is the last stop').toBe(true);
    await page.keyboard.press(keys.next);
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(nav(page)).toBeHidden();
    // The accessibility tab hangs between the header and the main content, so it is the one stop before it.
    await expect(page.locator('.access-tab > button')).toBeFocused();
    await page.keyboard.press(keys.next);
    expect(await page.evaluate(() => !!document.activeElement!.closest('main'))).toBe(true);
  }
});

test('a fast Tab sequence during submenu entry leaves the focused link above the sticky action', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 640, height: 320 });
  await open(page, home('tr-TR'));
  const { next } = tabKeys(browserName);
  await toggle(page).focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press(next);
  const submenu = nav(page).locator('.nav-sub').first();
  // Hold the opening frame while tabbing, then let the panel reach its final position.
  await submenu.evaluate((panel) => {
    const trigger = document.querySelector(`[aria-controls="${panel.id}"]`)!;
    trigger.addEventListener('click', () => {
      for (const animation of panel.getAnimations()) {
        animation.pause();
        animation.currentTime = 0;
      }
    }, { once: true });
  });
  await page.keyboard.press('Enter');
  const links = submenu.getByRole('link');
  for (let i = 0; i < 4; i++) await page.keyboard.press(next);
  const current = links.nth(3);
  await expect(current).toBeFocused();
  await submenu.evaluate((panel) => panel.getAnimations().forEach((animation) => animation.finish()));
  const action = (await page.locator('.header-action').boundingBox())!;
  const link = (await current.boundingBox())!;
  expect(link.y + link.height).toBeLessThanOrEqual(action.y + 0.5);
  expect(await focusIndicatorProblem(page)).toBe('');
});

test('before the cookie decision the open menu lies above the banner', async ({ page }) => {
  for (const [width, height] of [[320, 640], [640, 320], [768, 1024]] as const) {
    await page.setViewportSize({ width, height });
    await openFresh(page, home('tr-TR'));
    await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
    await toggle(page).click();
    expect(await seen(page, '.site-header .header-cta'), `${width} x ${height}`).toBe(true);
    await page.locator('.theme-toggle').scrollIntoViewIfNeeded();
    expect(await seen(page, '.theme-toggle'), `${width} x ${height}: theme button`).toBe(true);
    await page.keyboard.press('Escape');
    await expect(nav(page)).toBeHidden();
    await expect.poll(() => seen(page, '[data-consent-action="reject"]'), { message: 'the banner is back on top' }).toBe(true);
  }
});

test('the language row starts at the left: its name follows the icon, the arrow stays at the end', async ({ page }) => {
  for (const [width, height] of PHONES) {
    await page.setViewportSize({ width, height });
    for (const noDictionary of [false, true]) {
      await open(page, home('tr-TR'));
      await page.evaluate((on) => { document.documentElement.classList.toggle('no-hyphenation', on); }, noDictionary);
      await toggle(page).click();
      const row = await page.evaluate(() => {
        const box = (s: string) => document.querySelector(s)!.getBoundingClientRect();
        const arrow = (s: string) => box(`${s} .chevron`).right;
        const name = document.createRange();
        name.selectNodeContents(document.querySelector('.lang-btn span[lang]')!);
        return { icon: box('.lang-btn .icon').left, gap: name.getBoundingClientRect().left - box('.lang-btn .icon').right, start: name.getBoundingClientRect().left, group: box('.nav-main .nav-group-btn > span').left, arrows: [arrow('.lang-btn'), arrow('.nav-main .nav-group-btn')] };
      });
      expect(Math.abs(row.icon - row.group), `${width}: the icon stands where the other rows start`).toBeLessThanOrEqual(1);
      expect(row.gap, `${width}: gap after the icon`).toBeGreaterThanOrEqual(4);
      expect(row.gap, `${width}: gap after the icon`).toBeLessThanOrEqual(12);
      expect(Math.abs(row.arrows[0] - row.arrows[1]), `${width}: arrows in one line`).toBeLessThanOrEqual(1);
    }
  }
});

test('the hero leads to investment areas and founders, with contact available on the home page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const locale of LOCALE_CODES) {
    await open(page, home(locale));
    for (const id of ['investment_focus','founders']) {
      await expect(page.locator(`.hero a.btn[href="/${pathOf('pages', id, locale)}"]`)).toBeVisible();
    }
    await expect(page.locator(`main a.btn[href^="/${pathOf('pages', 'contact', locale)}"]`).first()).toBeVisible();
    // The page about the company keeps its own link on the home page.
    await expect(page.locator(`main a[href$="/${pathOf('pages', 'about', locale)}"]`).first()).toBeVisible();
  }
});

test('wide screens keep the contact button in the one header row', async ({ page }) => {
  for (const width of [1024, 1280, 1366, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    for (const locale of LOCALE_CODES) {
      await open(page, home(locale));
      await expect(toggle(page), `${width} ${locale}`).toBeHidden();
      const box = (await cta(page).boundingBox())!;
      const header = (await page.locator('.site-header').boundingBox())!;
      expect(header.height).toBeLessThanOrEqual(72);
      expect(box.y + box.height).toBeLessThanOrEqual(header.height);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(box.x, 'last in the row').toBeGreaterThan((await page.locator('.theme-toggle').boundingBox())!.x);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  }
});

test('turning the screen or a wider window: the open menu ends cleanly, no scrim stays', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await open(page, home('tr-TR'));
  await toggle(page).click();
  await page.locator('.nav-main .nav-group-btn').first().focus();
  await page.setViewportSize({ width: 1366, height: 900 });
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle(page)).toBeHidden();
  await expect.poll(() => page.locator('.scrim').evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  await expect(page.locator('.nav-main .nav-group-btn').first()).toBeFocused();
  // Between two compact sizes the menu stays open with its place.
  await page.setViewportSize({ width: 320, height: 400 });
  await toggle(page).click();
  await page.locator('.theme-toggle').focus();
  await page.setViewportSize({ width: 320, height: 390 });
  await page.waitForTimeout(100);
  await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.theme-toggle')).toBeFocused();
});

for (const fallback of [false, true]) {
  test(`200 % text${fallback ? ' in the fallback font' : ''}: no word of the menu breaks inside, nothing leaves the screen`, async ({ page }) => {
    if (fallback) await page.route(/\.woff2/, (route) => route.abort());
    for (const [width, height] of [[320, 640], [390, 844], [640, 320]] as const) {
      await page.setViewportSize({ width, height });
      for (const locale of LOCALE_CODES) {
        await open(page, home(locale));
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        await page.waitForTimeout(100);
        await toggle(page).click();
        await cta(page).scrollIntoViewIfNeeded();
        expect(await seen(page, '.site-header .header-cta'), `${width} ${locale}`).toBe(true);
        expect(await pageOverflow(page), `${width} ${locale}`).toBeLessThanOrEqual(0);
        const broken = await page.locator('.site-header').evaluate((header) => {
          const out: string[] = [];
          const walk = document.createTreeWalker(header, NodeFilter.SHOW_TEXT);
          for (let n = walk.nextNode(); n; n = walk.nextNode()) {
            if (n.parentElement!.closest('.sr-only, [hidden]')) continue;
            for (const m of n.textContent!.matchAll(/\S+/g)) {
              const range = document.createRange();
              range.setStart(n, m.index);
              range.setEnd(n, m.index + m[0].length);
              if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(m[0]);
            }
          }
          return out;
        });
        expect(broken, `${width} ${locale}`).toEqual([]);
      }
    }
  });
}

test('without JavaScript the navigation and the contact button are in the page', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
  const page = await context.newPage();
  await page.goto(home('de-DE'));
  await expect(cta(page)).toBeVisible();
  const header = (await page.locator('.site-header').boundingBox())!;
  const main = (await page.locator('main').boundingBox())!;
  expect(main.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
  await context.close();
});
