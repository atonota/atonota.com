// Cookie banner on small screens and with large text: the text part keeps a readable height
// (8rem, or all of it when it is shorter), one area scrolls at a time, and every button can be reached.
import { expect, test, type Page } from '@playwright/test';
import { focusIndicatorProblem, blockTrackers, openFresh, pageOverflow, tabKeys } from './helpers';

const BOX = '#consent';
const MORE = '[data-consent-action="settings"]';
const ACCEPT = '[data-consent-action="accept"]';
const REJECT = '[data-consent-action="reject"]';
const OPTION_NAME = '.switch:has([data-category="analytics"]) .switch-title';
const OPTION_CONTROL = '.switch:has([data-category="analytics"]) .switch-track';
const arrived = (page: Page) => expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');

test.beforeEach(async ({ context }) => blockTrackers(context));

const SCREENS = [
  [320, 480, 100], [320, 568, 100], [320, 640, 100], [568, 320, 100], [640, 320, 100], [844, 390, 100],
  [320, 640, 200], [390, 844, 200], [640, 320, 200], [1366, 768, 100],
] as const;
const LOCALES = ['de', 'en-gb', 'tr'] as const;

async function start(page: Page, locale: string, width: number, height: number, zoom: number) {
  await page.setViewportSize({ width, height });
  await openFresh(page, locale);
  await arrived(page);
  if (zoom !== 100) await page.evaluate((z) => { document.documentElement.style.fontSize = `${z}%`; }, zoom);
  await rest(page);
}

/** Waits until the slide-in has ended and the banner height no longer changes. */
async function rest(page: Page) {
  await page.evaluate(async (box) => {
    const el = document.querySelector(box)!;
    await Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined)));
    const frame = () => new Promise((done) => requestAnimationFrame(() => done(undefined)));
    for (let same = 0, last = -1, n = 0; same < 3 && n < 60; n++) {
      await frame();
      const now = el.getBoundingClientRect().height;
      same = now === last ? same + 1 : 0;
      last = now;
    }
  }, BOX);
}

/** The part of each element that is really visible inside the window and every clipping ancestor. */
const visible = (page: Page, selectors: string[]) =>
  page.evaluate((list) => list.flatMap((s) => [...document.querySelectorAll<HTMLElement>(s)].filter((e) => e.getClientRects().length).map((e) => {
    const r = e.getBoundingClientRect();
    let top = Math.max(0, r.top), bottom = Math.min(innerHeight, r.bottom);
    for (let x = e.parentElement; x && x !== document.body; x = x.parentElement) {
      if (getComputedStyle(x).overflowY === 'visible') continue;
      const c = x.getBoundingClientRect();
      top = Math.max(top, c.top);
      bottom = Math.min(bottom, c.bottom);
    }
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { name: (e.textContent || s).trim().slice(0, 40), full: bottom - top >= r.height - 1, hit: !!hit && (e === hit || e.contains(hit)), width: r.width, height: r.height };
  })), selectors);

/** What an edge of the text area cuts: a line of text or a switch in half, or a category that shows without its
 *  name. The area is what really shows: the scroll area without the part the banner itself holds back. */
const cutLines = (page: Page) =>
  page.evaluate((selector) => {
    const box = document.querySelector<HTMLElement>(selector)!;
    const body = box.querySelector<HTMLElement>('.consent-body')!;
    const b = body.getBoundingClientRect();
    const v = box.getBoundingClientRect();
    const whole = box.hasAttribute('data-consent-whole');
    const inset = getComputedStyle(body).clipPath.match(/inset\(([^)]*)\)/)?.[1].split(' ').map(parseFloat) ?? [0];
    let top = Math.max(v.top, whole && !inset[0] ? v.top : b.top + inset[0]);
    const bottom = Math.min(v.bottom, b.bottom - (inset[2] ?? inset[0]));
    // At its start nothing is scrolled away; a tight heading's glyph box may still reach over the edge.
    if (box.scrollTop + body.scrollTop === 0) top = -Infinity;
    const cut = (r: DOMRect) => (r.top < top - 1 && r.bottom > top + 1) || (r.top < bottom - 1 && r.bottom > bottom + 1);
    const shows = (r: DOMRect) => r.bottom > top + 1 && r.top < bottom - 1;
    const out: string[] = [];
    const walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(n);
      if ([...range.getClientRects()].some(cut)) out.push(n.textContent!.trim());
    }
    for (const row of body.querySelectorAll('.switch')) {
      if (!row.getClientRects().length) continue;
      const name = row.querySelector('.switch-title')!;
      const track = row.querySelector('.switch-track')!.getBoundingClientRect();
      if (cut(track)) out.push(`switch of ${name.textContent}`);
      const title = name.getBoundingClientRect();
      const named = title.top >= top - 1 && title.bottom <= bottom + 1;
      if (!named && [title, track, row.querySelector('.switch-note')!.getBoundingClientRect()].some(shows)) out.push(`${name.textContent} without its name`);
    }
    return out;
  }, BOX);

async function check(page: Page, what: string, { height, pinned, phoneSettings = false }: { height: number; pinned: boolean; phoneSettings?: boolean }) {
  const m = await page.evaluate((selector) => {
    const box = document.querySelector<HTMLElement>(selector)!;
    const body = box.querySelector<HTMLElement>('.consent-body')!;
    const r = box.getBoundingClientRect();
    const scrollers = [box, ...box.querySelectorAll<HTMLElement>('*')].filter((e) => e.scrollHeight > e.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(e).overflowY));
    const kids = [...body.children].filter((e) => e.getClientRects().length).map((e) => e.getBoundingClientRect());
    return {
      top: r.top, bottom: r.bottom, height: r.height,
      scrollers: scrollers.map((e) => e.className), whole: scrollers[0] === box,
      body: body.clientHeight, content: Math.max(...kids.map((k) => k.bottom)) - Math.min(...kids.map((k) => k.top)),
      rest: box.querySelector<HTMLElement>('.consent-inner')!.offsetHeight - body.offsetHeight,
      rem: parseFloat(getComputedStyle(document.documentElement).fontSize),
    };
  }, BOX);
  const text = Math.min(m.content, 8 * m.rem);
  expect(m.scrollers.length, `${what}: scroll areas ${m.scrollers.join(' + ')}`).toBeLessThanOrEqual(1);
  expect(m.top, `${what}: top edge`).toBeGreaterThanOrEqual(-0.5);
  expect(Math.round(m.bottom), `${what}: bottom edge`).toBe(height);
  expect(await pageOverflow(page), `${what}: page overflow`).toBeLessThanOrEqual(0);
  if (pinned) expect(m.whole, `${what}: the buttons need no scrolling`).toBe(false);
  if (!m.whole) {
    expect(m.body, `${what}: visible text height`).toBeGreaterThanOrEqual(text - 1);
    for (const b of await visible(page, [`${BOX} button`])) expect(b, `${what}: ${b.name}`).toMatchObject({ full: true, hit: true });
    // Where the text already has its room below 45 % of the screen, that limit stays.
    // Settings opened on an upright phone may take more, so that every category shows with its name; a strip of the
    // page stays (audit of 28 December 2026).
    if (phoneSettings) expect(m.top, `${what}: strip of the page`).toBeGreaterThanOrEqual(63);
    else if (0.45 * height - m.rest >= text) expect(m.height / height, `${what}: 45 % limit`).toBeLessThanOrEqual(0.455);
  } else {
    // Only a screen that cannot hold the text height and the buttons together scrolls as a whole.
    expect(m.rest + text, `${what}: scrolls as a whole only when it must`).toBeGreaterThan(height - 1);
  }
  const buttons = page.locator(`${BOX} button:visible`);
  for (let i = 0; i < await buttons.count(); i++) {
    await buttons.nth(i).evaluate((b) => b.scrollIntoView({ block: 'nearest' }));
    const [b] = (await visible(page, [`${BOX} button`])).slice(i, i + 1);
    expect(b, `${what}: ${b.name} after scrolling`).toMatchObject({ full: true, hit: true });
  }
  // Accept and reject: same size, on the screen together.
  await page.locator(`${BOX} ${ACCEPT}`).evaluate((b) => b.scrollIntoView({ block: 'nearest' }));
  await page.locator(`${BOX} ${REJECT}`).evaluate((b) => b.scrollIntoView({ block: 'nearest' }));
  const [a, r] = await visible(page, [`${BOX} ${ACCEPT}`, `${BOX} ${REJECT}`]);
  expect([a.full, r.full], `${what}: accept and reject together`).toEqual([true, true]);
  expect(Math.abs(a.height - r.height), `${what}: equal height`).toBeLessThanOrEqual(1);
  expect(Math.abs(a.width - r.width), `${what}: equal width`).toBeLessThanOrEqual(1);
  // The start of the text can be reached again.
  await page.locator(`${BOX} h2`).evaluate((h) => h.scrollIntoView({ block: 'nearest' }));
  expect((await visible(page, [`${BOX} h2`]))[0], `${what}: heading`).toMatchObject({ full: true });
}

for (const [width, height, zoom] of SCREENS) {
  test(`banner at ${width} x ${height}, ${zoom} % text: readable text, one scroll area, whole buttons`, async ({ page }) => {
    for (const locale of LOCALES) {
      await start(page, locale, width, height, zoom);
      await check(page, `${locale} first view`, { height, pinned: zoom === 100 });
      const more = page.locator(`${BOX} ${MORE}`);
      await more.focus();
      // WebKit scrolls to the focused button after focus() has returned; a visitor presses Enter later than that.
      await expect.poll(async () => (await visible(page, [`${BOX} ${MORE}`]))[0]?.full).toBe(true);
      await page.keyboard.press('Enter');
      await rest(page);
      await expect(more).toBeFocused();
      const option = await visible(page, [OPTION_NAME, OPTION_CONTROL].map((s) => `${BOX} ${s}`));
      expect(option.map((o) => o.full), `${locale}: name and switch of the first optional category`).toEqual([true, true]);
      expect(await cutLines(page), `${locale}: no text line or switch cut, no category without its name`).toEqual([]);
      await check(page, `${locale} settings`, { height, pinned: false });
      // Escape folds the settings; the button that holds the focus is on the screen.
      await page.keyboard.press('Escape');
      await rest(page);
      await expect(more).toBeFocused();
      expect((await visible(page, [`${BOX} ${MORE}`]))[0], `${locale}: settings button after Escape`).toMatchObject({ full: true });
    }
  });
}

for (const [width, height, zoom] of [[320, 480, 100], [568, 320, 100], [320, 640, 200], [640, 320, 200]] as const) {
  test(`banner at ${width} x ${height}, ${zoom} % text: Tab brings every control into view`, async ({ page, browserName }) => {
    const keys = tabKeys(browserName);
    await start(page, 'de', width, height, zoom);
    await page.locator(`${BOX} ${MORE}`).click();
    await rest(page);
    await page.locator(`${BOX} h2`).focus();
    // Policy link, two optional categories, four buttons; then the same way back.
    for (const [key, steps] of [[keys.next, 7], [keys.prev, 6]] as const) {
      for (let i = 0; i < steps; i++) {
        await page.keyboard.press(key);
        await page.waitForTimeout(50);
        const seen = await page.evaluate((selector) => {
          const el = document.activeElement as HTMLElement;
          const r = el.getBoundingClientRect();
          let top = 0, bottom = innerHeight;
          for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) {
            if (getComputedStyle(x).overflowY === 'visible') continue;
            top = Math.max(top, x.getBoundingClientRect().top);
            bottom = Math.min(bottom, x.getBoundingClientRect().bottom);
          }
          return { inside: !!el.closest(selector), full: r.top >= top - 1 && r.bottom <= bottom + 1, name: el.textContent || el.dataset.category };
        }, BOX);
        expect(seen, `${key} ${i + 1}: ${seen.name}`).toMatchObject({ inside: true, full: true });
      }
    }
  });
}

test('the banner follows a turned screen and a text size changed while it is open', async ({ page }) => {
  await start(page, 'de', 320, 640, 100);
  await page.locator(`${BOX} ${MORE}`).click();
  for (const [width, height, zoom] of [[640, 320, 100], [640, 320, 200], [390, 844, 200], [390, 844, 100], [320, 480, 100]] as const) {
    await page.setViewportSize({ width, height });
    await page.evaluate((z) => { document.documentElement.style.fontSize = `${z}%`; }, zoom);
    await rest(page);
    await check(page, `${width} x ${height} at ${zoom} %`, { height, pinned: false, phoneSettings: width === 390 && zoom === 100 });
  }
});

for (const [width, height] of [[390, 844], [768, 700], [768, 1024], [1024, 600], [1024, 768], [1280, 720], [1440, 650], [1440, 820], [1920, 700], [1920, 900]] as const) {
  test(`settings opened at ${width} x ${height}: the first optional category shows, no text line is cut`, async ({ page }) => {
    for (const locale of LOCALES) {
      await start(page, locale, width, height, 100);
      await page.locator(`${BOX} ${MORE}`).click();
      await rest(page);
      expect((await visible(page, [OPTION_NAME, OPTION_CONTROL].map((s) => `${BOX} ${s}`))).map((o) => o.full), locale).toEqual([true, true]);
      expect(await cutLines(page), locale).toEqual([]);
    }
  });
}

// Owner's approved finding, 27 December 2026: on a phone "Settings" shows its options at once.
for (const [width, height] of [[320, 568], [320, 640], [360, 640], [360, 740], [375, 667], [390, 844], [414, 896]] as const) {
  test(`settings opened at ${width} x ${height}: both optional categories show at once, a strip of the page stays`, async ({ page }) => {
    for (const locale of LOCALES) {
      await start(page, locale, width, height, 100);
      const before = (await page.locator(BOX).boundingBox())!.height;
      await page.locator(`${BOX} ${MORE}`).click();
      await rest(page);
      const both = ['analytics', 'marketing'].flatMap((c) => ['title', 'track'].map((part) => `${BOX} .switch:has([data-category="${c}"]) .switch-${part}`));
      expect((await visible(page, both)).map((o) => o.full), locale).toEqual([true, true, true, true]);
      expect(await cutLines(page), locale).toEqual([]);
      expect((await page.locator(BOX).boundingBox())!.y, `${locale}: strip of the page`).toBeGreaterThanOrEqual(63);
      // Folding the settings gives the room back.
      await page.locator(`${BOX} ${MORE}`).click();
      await rest(page);
      expect((await page.locator(BOX).boundingBox())!.height, locale).toBe(before);
    }
  });
}

// Where the screen has the room, all three categories show together.
for (const [width, height] of [[360, 740], [375, 667], [390, 844], [414, 896], [768, 1024]] as const) {
  test(`settings opened at ${width} x ${height}: all three categories show together`, async ({ page }) => {
    for (const locale of LOCALES) {
      await start(page, locale, width, height, 100);
      await page.locator(`${BOX} ${MORE}`).click();
      await rest(page);
      const parts = await visible(page, [`${BOX} legend`, `${BOX} .switch-title`, `${BOX} .switch-track`, `${BOX} .switch-note`]);
      expect(parts.filter((o) => !o.full).map((o) => o.name), locale).toEqual([]);
      expect(await cutLines(page), locale).toEqual([]);
    }
  });
}

for (const [width, height] of [[568, 320], [640, 320], [844, 390]] as const) {
  test(`settings opened at ${width} x ${height}: a mark says that more follows, until the end is reached`, async ({ page }) => {
    for (const locale of LOCALES) {
      await start(page, locale, width, height, 100);
      const more = page.locator(`${BOX} .consent-more`);
      await expect(more).toBeHidden();
      await page.locator(`${BOX} ${MORE}`).click();
      await rest(page);
      expect(await cutLines(page), locale).toEqual([]);
      const hidden = (await visible(page, [`${BOX} .switch-note`])).some((o) => !o.full);
      const body = page.locator(`${BOX} .consent-body`);
      const left = await body.evaluate((e) => e.scrollHeight - e.clientHeight - e.scrollTop);
      if (hidden && left > 1) {
        await expect(more).toBeVisible();
        const m = (await more.boundingBox())!;
        const button = (await page.locator(`${BOX} button`).first().boundingBox())!;
        expect(m.y + m.height, `${locale}: the mark does not lie on the buttons`).toBeLessThanOrEqual(button.y + 4);
      }
      await body.evaluate((e) => { e.scrollTop = e.scrollHeight; });
      await expect(more).toBeHidden();
      // Scrolled by the visitor, the area holds nothing back.
      await expect(body).toHaveCSS('clip-path', 'none');
      await page.locator(`${BOX} ${MORE}`).click();
      await expect(more).toBeHidden();
    }
  });
}

test('a switch reached by keyboard is never held back', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  for (const [width, height] of [[568, 320], [640, 320], [320, 480]] as const) {
    await start(page, 'de', width, height, 100);
    await page.locator(`${BOX} ${MORE}`).focus();
    await page.keyboard.press('Enter');
    await rest(page);
    await page.locator(`${BOX} h2`).focus({}).catch(() => undefined);
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press(keys.next);
      await page.waitForTimeout(80);
      const seen = await page.evaluate(() => {
        const e = document.activeElement!.getBoundingClientRect();
        const body = document.querySelector('.consent-body')!;
        const clip = getComputedStyle(body).clipPath;
        const r = body.getBoundingClientRect();
        return clip === 'none' && e.top >= r.top - 1 && e.bottom <= r.bottom + 1;
      });
      expect(seen, `${width}: stop ${i + 1}`).toBe(true);
    }
  }
});

// The banner may cover the whole screen with very large text, so the skip links must lie above it.
for (const [width, height, zoom] of [[320, 480, 100], [568, 320, 100], [1366, 768, 100], [320, 640, 200], [390, 844, 200], [640, 320, 200]] as const) {
  test(`skip links at ${width} x ${height}, ${zoom} % text: each one shows above the banner on a first visit`, async ({ page, browserName }) => {
    const keys = tabKeys(browserName);
    await start(page, 'de', width, height, zoom);
    for (const link of ['.skip-link', '.skip-link-consent']) {
      await page.keyboard.press(keys.next);
      await expect(page.locator(link)).toBeFocused();
      const onTop = await page.locator(link).evaluate((el) => {
        const r = el.getBoundingClientRect();
        return [0.1, 0.5, 0.9].map((x) => el.contains(document.elementFromPoint(r.left + r.width * x, r.top + r.height / 2)));
      });
      expect(onTop, link).toEqual([true, true, true]);
      expect(await page.locator(link).evaluate((el) => el.getBoundingClientRect().top), `${link}: top edge on the screen`).toBeGreaterThanOrEqual(0);
      // On a banner that fills the screen the link has a surface of its own.
      const surface = await page.locator(BOX).evaluate((el) => getComputedStyle(el).backgroundColor);
      if (await page.locator(`${BOX}[data-consent-whole]`).count()) await expect(page.locator(link), `${link}: surface`).not.toHaveCSS('background-color', surface);
      expect(await focusIndicatorProblem(page), `${link}: focus mark`).toBe('');
    }
    await page.keyboard.press('Enter');
    await expect(page.locator(`${BOX} h2`)).toBeFocused();
    expect((await visible(page, [`${BOX} h2`]))[0]).toMatchObject({ full: true, hit: true });
  });
}

for (const [width, height] of [[320, 480], [568, 320]] as const) {
  test(`page end at ${width} x ${height}: the whole footer scrolls above the banner, and the room goes with it`, async ({ page }) => {
    await start(page, 'de', width, height, 100);
    const measure = () => page.evaluate((selector) => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
      const lines = [...document.querySelectorAll('footer a, footer p, footer li, footer button')].map((e) => e.getBoundingClientRect()).filter((r) => r.height);
      return { footer: Math.max(...lines.map((r) => r.bottom)), banner: document.querySelector(selector)!.getBoundingClientRect().top, room: parseFloat(getComputedStyle(document.body).paddingBottom) };
    }, BOX);
    const m = await measure();
    expect(m.footer, 'last footer line').toBeLessThanOrEqual(m.banner + 1);
    // Taller with the settings open: the room follows.
    await page.locator(`${BOX} ${MORE}`).click();
    await rest(page);
    const open = await measure();
    expect(open.footer, 'last footer line, settings open').toBeLessThanOrEqual(open.banner + 1);
    await page.locator(`${BOX} ${REJECT}`).click();
    await expect(page.locator(BOX)).toBeHidden();
    expect((await measure()).room, 'room after the decision').toBe(0);
  });

  test(`page focus at ${width} x ${height}: the banner does not cover the focused link`, async ({ page, browserName }) => {
    const keys = tabKeys(browserName);
    await start(page, 'de', width, height, 100);
    const covered: string[] = [];
    for (let i = 0; i < 30; i++) {
      await page.keyboard.press(keys.next);
      const look = () => page.evaluate((selector) => {
        const el = document.activeElement as HTMLElement;
        const top = document.querySelector(selector)!.getBoundingClientRect().top;
        if (el === document.body || el.closest(selector)) return '';
        const r = el.getBoundingClientRect();
        // A link taller than the free strip only has to start inside it.
        const hidden = r.height <= top ? r.bottom > top + 1 : r.top >= top;
        return hidden ? `${(el.textContent || el.tagName).trim().slice(0, 40)} ${Math.round(r.top)}-${Math.round(r.bottom)}, banner from ${Math.round(top)}` : '';
      }, BOX);
      // WebKit scrolls to the focused element after the key press has returned.
      await expect.poll(look, { timeout: 2000 }).toBe('').catch(() => undefined);
      const problem = await look();
      if (problem) covered.push(problem);
    }
    expect(covered).toEqual([]);
    // Focus inside the banner leaves the page where it is.
    const before = await page.evaluate(() => scrollY);
    await page.locator(`${BOX} ${ACCEPT}`).focus();
    await page.keyboard.press(keys.next);
    await page.waitForTimeout(100);
    expect(await page.evaluate(() => scrollY)).toBe(before);
  });
}
