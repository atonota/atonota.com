import { expect, test, type Page } from '@playwright/test';
import { site } from '../src/site.config.mjs';
import { HEADER_NAV, registryLabel } from '../src/lib/registry.mjs';
import { focusIndicatorProblem, focusShown, HIDDEN, label, live, open, PAGES, SAMPLE_PAGES, tabKeys, published, pagesWithSection } from './helpers';

const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

let KEYS = tabKeys('chromium');
test.beforeEach(({ browserName }) => {
  KEYS = tabKeys(browserName);
});

const html = (page: Page) => page.locator('html');

test.describe('focus mode', () => {
  test('starts off, Tab turns it on, pointerdown turns it off', async ({ page }) => {
    await open(page, 'de');
    await expect(html(page)).not.toHaveAttribute('data-kbd', /.*/);
    await page.keyboard.press(KEYS.next);
    await expect(html(page)).toHaveAttribute('data-kbd', '');
    await page.mouse.move(5, 400);
    await page.mouse.down();
    await page.mouse.up();
    await expect(html(page)).not.toHaveAttribute('data-kbd', /.*/);
  });

  test('Shift+Tab also turns it on; arrows, Escape and typing do not', async ({ page }) => {
    await open(page, 'en-gb');
    for (const key of ['ArrowDown', 'Escape', 'a', 'Enter']) {
      await page.keyboard.press(key);
      await expect(html(page), `after ${key}`).not.toHaveAttribute('data-kbd', /.*/);
    }
    await page.keyboard.press(KEYS.prev);
    await expect(html(page)).toHaveAttribute('data-kbd', '');
  });

  test('a mouse click on a control shows no focus indicator', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'de/portfolio');
    await page.locator('.nav-group-btn').first().click();
    expect(await focusShown(page)).toBe(false);
  });

  for (const width of [1366, 320]) {
    for (const path of SAMPLE_PAGES) {
      test(`every Tab stop on ${label(path)} at ${width} shows one non-enclosing indicator`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 });
        await open(page, path);
        const seen = new Set<string>();
        const problems: string[] = [];
        for (let i = 0; i < 200; i += 1) {
          await page.keyboard.press(KEYS.next);
          const key = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement;
            return el === document.body ? 'body' : `${el.tagName}|${el.id}|${el.getAttribute('href') ?? ''}|${(el.textContent || '').trim().slice(0, 20)}|${Math.round(el.getBoundingClientRect().top + scrollY)}`;
          });
          if (key === 'body' || seen.has(key)) break;
          seen.add(key);
          const problem = await focusIndicatorProblem(page);
          if (problem) problems.push(problem);
        }
        expect(seen.size, 'number of Tab stops').toBeGreaterThan(4);
        expect(problems).toEqual([]);
      });
    }
  }
});

test('the skip link is first and moves focus to the main content', async ({ page }) => {
  await open(page, 'tr/portfoy');
  await page.keyboard.press(KEYS.next);
  const skip = page.locator('.skip-link');
  await expect(skip).toBeFocused();
  await expect(skip).toHaveText('İçeriğe geçin');
  await expect(skip).toBeInViewport();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(page.locator('main#main')).toBeFocused();
});

test.describe('menu disclosure at 320', () => {
  test.use({ viewport: { width: 320, height: 640 } });

  test('Enter and Space open it, Escape closes it and returns focus', async ({ page }) => {
    await open(page, 'de/ueber-uns');
    const toggle = page.locator('.nav-toggle');
    const nav = page.locator('#site-nav');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toHaveAttribute('aria-controls', 'site-nav');
    await expect(nav).toBeHidden();
    // The header is one row: the primary action waits in the menu (tests/phone-header.spec.ts).
    await expect(page.locator('.header-cta')).toBeHidden();

    await toggle.focus();
    await page.keyboard.press('Enter');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    await expect(nav).toBeVisible();
    await expect(page.locator('.header-cta')).toBeVisible();

    // Submenus are expandable lists inside the menu.
    const group = nav.locator('.nav-group-btn').first();
    await page.keyboard.press(KEYS.next);
    await expect(group).toBeFocused();
    await page.keyboard.press('Enter');
    expect(await group.getAttribute('aria-expanded')).toBe('true');
    await expect(nav.getByRole('link', { name: 'Über uns', exact: true })).toHaveAttribute('aria-current', 'page');
    // Escape closes the submenu first, then the menu, and focus goes back each time.
    await page.keyboard.press(KEYS.next);
    await page.keyboard.press('Escape');
    expect(await group.getAttribute('aria-expanded')).toBe('false');
    await expect(group).toBeFocused();
    await page.keyboard.press('Escape');
    expect(await toggle.getAttribute('aria-expanded')).toBe('false');
    await expect(toggle).toBeFocused();
    await expect(nav).toBeHidden();

    await page.keyboard.press('Space');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    await page.keyboard.press('Space');
    expect(await toggle.getAttribute('aria-expanded')).toBe('false');
  });

  test('without JavaScript every navigation link is visible', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 640 } });
    const page = await context.newPage();
    await page.goto('en-gb');
    await expect(page.locator('.nav-toggle')).toBeHidden();
    await expect(page.locator('.theme-toggle')).toBeHidden();
    await expect(page.locator('#site-nav')).toBeVisible();
    // Every page of the header registry, by its English label.
    const names = HEADER_NAV.flatMap((n: any) => (n.type === 'dropdown' ? n.pages : [n.page])).filter((id: string) => published('pages', id, 'en-GB')).map((id: string) => registryLabel(id, 'en-GB'));
    expect(names.length).toBeGreaterThanOrEqual(2);
    for (const name of names) {
      await expect(page.locator('#site-nav').getByRole('link', { name, exact: true }).first()).toBeVisible();
    }
    await context.close();
  });
});

test.describe('dropdowns at 1366', () => {
  test.use({ viewport: { width: 1366, height: 900 } });

  test('buttons open real links, Escape closes and returns focus, one at a time', async ({ page }) => {
    await open(page, 'en-gb');
    await expect(page.locator('.nav-toggle')).toBeHidden();
    const buttons = page.locator('.nav-main .nav-group-btn');
    // Every dropdown with a published page is a button (the investor dropdown holds only demo pages today).
    const dropdowns = HEADER_NAV.filter((n: any) => n.type === 'dropdown' && n.pages.some((id: string) => published('pages', id, 'en-GB')));
    test.skip(dropdowns.length < 2, HIDDEN);
    expect(await buttons.count()).toBe(dropdowns.length);
    expect(await buttons.count()).toBeGreaterThanOrEqual(2);
    const first = buttons.nth(0);
    const second = buttons.nth(1);
    await first.focus();
    await page.keyboard.press('Enter');
    expect(await first.getAttribute('aria-expanded')).toBe('true');
    const panel = page.locator(`#${await first.getAttribute('aria-controls')}`);
    await expect(panel).toBeVisible();
    await expect(panel.getByRole('link').first()).toHaveAttribute('href', /\/en-gb\//);
    await page.keyboard.press(KEYS.next);
    await page.keyboard.press('Escape');
    expect(await first.getAttribute('aria-expanded')).toBe('false');
    await expect(first).toBeFocused();
    // Opening one dropdown closes the other; a click outside closes it too.
    await first.click();
    await second.click();
    expect(await first.getAttribute('aria-expanded')).toBe('false');
    expect(await second.getAttribute('aria-expanded')).toBe('true');
    await page.mouse.click(10, 600);
    expect(await second.getAttribute('aria-expanded')).toBe('false');
    // Hover alone never opens a dropdown.
    await second.hover();
    expect(await second.getAttribute('aria-expanded')).toBe('false');
  });

  test('the German header fits or falls back to the menu, never overflows', async ({ page }) => {
    for (const width of [1024, 1280, 1366, 1600]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, 'de/ueber-uns');
      const fits = await page.evaluate(() => {
        const row = document.querySelector('.header-main') as HTMLElement;
        return row.scrollWidth <= row.clientWidth + 1;
      });
      expect(fits, `header row at ${width}`).toBe(true);
    }
  });
});

test.describe('theme button', () => {
  // The first press on "system" turns the theme that shows around, so that press always changes something.
  const NAMES = { light: 'Helles Design', dark: 'Dunkles Design' };
  for (const [scheme, first, second] of [['light', 'dark', 'light'], ['dark', 'light', 'dark']] as const) {
    test(`${scheme} system: cycles auto, ${first} and ${second}; its name says the next state; the choice is kept`, async ({ page }) => {
      const ground = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
      await page.emulateMedia({ colorScheme: scheme });
      await open(page, 'de');
      // When the navigation does not fit on one row, the theme button sits in the menu.
      if (await page.locator('.nav-toggle').isVisible()) await page.locator('.nav-toggle').click();
      const button = page.locator('.theme-toggle');
      await expect(button).toBeVisible();
      await expect(button).toHaveAccessibleName(NAMES[first]);
      await button.click();
      await expect(html(page)).toHaveAttribute('data-theme', first);
      await expect(button).toHaveAccessibleName(NAMES[second]);
      await page.waitForTimeout(400);
      expect(await ground(), 'the first press changes what shows').toBe(rgb(site.themeColor[first]));
      await button.click();
      await expect(html(page)).toHaveAttribute('data-theme', second);
      await expect(button).toHaveAccessibleName('Design wie im System');
      await page.waitForTimeout(400);
      expect(await ground()).toBe(rgb(site.themeColor[second]));
      await page.reload();
      await expect(html(page)).toHaveAttribute('data-theme', second);
      if (await page.locator('.nav-toggle').isVisible()) await page.locator('.nav-toggle').click();
      await expect(button).toHaveAccessibleName('Design wie im System');
      await button.click();
      await expect(html(page)).not.toHaveAttribute('data-theme', /.*/);
      await expect(button).toHaveAccessibleName(NAMES[first]);
      expect(await page.evaluate(() => localStorage.getItem('atonota-theme'))).toBeNull();
    });
  }

  test('the name follows the system while the page is open', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await open(page, 'de');
    const text = page.locator('.theme-label');
    await expect(text).toHaveText(NAMES.dark);
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(text).toHaveText(NAMES.light);
  });

  for (const scheme of ['light', 'dark'] as const) {
    test(`${scheme} system: the button never shows a name that changes afterwards`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.addInitScript(() => {
        const seen: string[] = ((window as any).seen = []);
        const look = () => {
          const button = document.querySelector<HTMLElement>('.theme-toggle');
          const name = button && !button.hidden ? button.textContent!.trim() : '';
          if (name && seen[seen.length - 1] !== name) seen.push(name);
          requestAnimationFrame(look);
        };
        look();
      });
      await open(page, 'de');
      // On a busy machine WebKit draws the first frame late: wait for the first name, then watch on.
      await expect.poll(() => page.evaluate(() => (window as any).seen.length)).toBeGreaterThan(0);
      await page.waitForTimeout(200);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      expect(await page.evaluate(() => (window as any).seen)).toEqual([NAMES[scheme === 'light' ? 'dark' : 'light']]);
    });
  }

  test('the page works when storage throws', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get: () => { throw new Error('blocked'); }, configurable: true });
      // Nothing can be stored, so the language window stays away only for a visitor who reads English.
      Object.defineProperty(navigator, 'languages', { get: () => ['en-GB'], configurable: true });
    });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await open(page, 'en-gb');
    await page.locator('.theme-toggle').click();
    await expect(html(page)).toHaveAttribute('data-theme', 'dark');
    expect(errors).toEqual([]);
  });

  test('follows the system scheme while on auto', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await open(page, 'tr');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(rgb(site.themeColor.dark));
    await page.emulateMedia({ colorScheme: 'light' });
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe(rgb(site.themeColor.light));
  });
});

test('details elements open and close by keyboard', async ({ page }) => {
  let checked = 0;
  const paths = pagesWithSection('faq').slice(0, 3);
  test.skip(!paths.length, HIDDEN);
  for (const path of paths) {
    await open(page, path);
    const count = await page.locator('details').count();
    for (let i = 0; i < count; i += 1) {
      const details = page.locator('details').nth(i);
      const summary = details.locator('summary');
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(details).toHaveAttribute('open', '');
      await page.keyboard.press('Space');
      await expect(details).not.toHaveAttribute('open', /.*/);
      checked += 1;
    }
  }
  expect(checked).toBeGreaterThan(3);
});

test('pages render without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of SAMPLE_PAGES) {
    await page.goto(path);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('main')).not.toBeEmpty();
  }
  await page.goto('de');
  await page.keyboard.press(KEYS.next);
  await page.keyboard.press(KEYS.next);
  expect(await focusIndicatorProblem(page)).toBe('');
  await context.close();
});

test('no console errors on any page', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/404 \(Not Found\)/.test(m.text())) errors.push(`${page.url()}: ${m.text()}`);
  });
  test.setTimeout(90_000 + PAGES.length * 1_000); // Each route requires a browser navigation.
  for (const path of PAGES) await open(page, path);
  expect(errors).toEqual([]);
});

test('links of a closed dropdown are not in the Tab order', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, 'en-gb/about');
  await page.waitForTimeout(500);
  for (let i = 0; i < 12; i += 1) {
    await page.keyboard.press(keys.next);
    const inClosed = await page.evaluate(() => !!document.activeElement?.closest('.nav-sub[hidden]'));
    expect(inClosed, `Tab stop ${i}`).toBe(false);
  }
});
