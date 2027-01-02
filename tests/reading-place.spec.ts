// The focus rests on the main content after a cookie decision and after the skip link. A visitor who has
// scrolled meanwhile goes on with Tab where they read; the page never jumps back to its start.
import { expect, test, type Page } from '@playwright/test';
import { blockTrackers, CONSENT_KEY, CONSENT_PRESET, openFresh, pathOf, tabKeys } from './helpers';

// WebKit under test, on a busy machine, sends some presses after a scroll to another place than the one under the
// pointer. Such a press says nothing about the page, so it is made again until it lands in the main content where the pointer stands.
async function pressAt(page: Page, x: number, y: number) {
  await expect.poll(async () => {
    await page.evaluate(() => addEventListener('mousedown', (e) => { document.documentElement.dataset.hit = String(e.target === document.elementFromPoint(e.clientX, e.clientY) && !!(e.target as Element).closest('main')); }, { once: true, capture: true }));
    await page.mouse.click(x, y);
    return page.evaluate(() => document.documentElement.dataset.hit);
  }, { message: 'the press lands in the main content where the pointer stands' }).toBe('true');
}

const BANNER = '#consent';
const PLACES = [['home', 'tr'], ['policy', pathOf('pages', 'cookies', 'de-DE')], ['contact', pathOf('pages', 'contact', 'en-GB')]] as const;
const LONG = [['cookie policy', pathOf('pages', 'cookies', 'tr-TR')], ['privacy policy', pathOf('pages', 'privacy', 'en-GB')]] as const;
const key = (browserName: string, back: boolean) => tabKeys(browserName)[back ? 'prev' : 'next'];

test.beforeEach(async ({ context }) => blockTrackers(context));

/** Opens the page; "asked" says whether the cookie banner waits for an answer. */
async function start(page: Page, path: string, asked: boolean) {
  await openFresh(page, path);
  await page.evaluate(([k, v]) => (v ? localStorage.setItem(k, v) : localStorage.removeItem(k)), [CONSENT_KEY, asked ? '' : JSON.stringify(CONSENT_PRESET)] as const);
  await openFresh(page, path);
  if (asked) await expect(page.locator('html')).toHaveAttribute('data-consent-shown', '');
}

/** A sentence with a link in the middle, between two other links, in the middle of the screen. */
const SENTENCE = () => {
  document.getElementById('sentence')?.remove();
  const box = document.createElement('div');
  box.id = 'sentence';
  box.style.cssText = 'padding:400px 16px 900px';
  box.innerHTML = '<p><a id="one" href="#a">one</a></p><p id="words">Words before <a id="mid" href="#b"><b>mid</b></a> words after</p><p id="picture" style="width:40px;height:40px;background:gray"></p><p><a id="two" href="#c">two</a></p>';
  document.getElementById('main')!.append(box);
};
/** Presses the mouse in the middle of the words before or after the link, right of the last word, or on something without text. */
async function pressSentence(page: Page, side: 'before' | 'after' | 'blank' | 'picture') {
  const at = await page.evaluate((where) => {
    const words = document.getElementById('words')!;
    scrollTo({ top: words.getBoundingClientRect().top + scrollY - 300, behavior: 'instant' });
    if (where === 'picture') {
      const box = document.getElementById('picture')!.getBoundingClientRect();
      return { x: box.x + 20, y: box.y + 20 };
    }
    const range = document.createRange();
    range.selectNodeContents(words.childNodes[where === 'before' ? 0 : 2]);
    const box = Array.from(range.getClientRects()).pop()!;
    return { x: where === 'blank' ? box.right + 12 : box.x + box.width / 2, y: box.y + box.height / 2 };
  }, side);
  await pressAt(page, at.x, at.y);
}

type Way = 'accept' | 'reject' | 'skip';

/** Everything Tab can reach in and after the main content, with its place on the screen, read before the key press. */
async function survey(page: Page) {
  return page.evaluate(() => {
    const main = document.getElementById('main')!;
    const header = document.querySelector('.site-header, header')!.getBoundingClientRect();
    const line = Math.max(0, header.bottom);
    const all = Array.from(document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, [tabindex]')).filter((e) =>
      e.tabIndex >= 0 && !(e as HTMLButtonElement).disabled && !e.closest('[inert]') && e.checkVisibility({ visibilityProperty: true })
      && main.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING);
    (window as any).stops = all;
    const stops = all.map((e) => {
      const r = e.getBoundingClientRect();
      let stuck = false;
      for (let up = e.parentElement; up && up !== main; up = up.parentElement) stuck ||= getComputedStyle(up).position === 'sticky' && main.contains(e);
      return { name: (e.textContent || e.getAttribute('name') || e.tagName).trim().slice(0, 40), group: (e as HTMLInputElement).type === 'radio' ? (e as HTMLInputElement).name : '', top: r.top, bottom: r.bottom, stuck };
    });
    return { stops, line, height: innerHeight, y: scrollY, attributes: document.querySelectorAll('[tabindex]').length };
  });
}

const focused = (page: Page) => page.evaluate(() => ({
  index: (window as any).stops.indexOf(document.activeElement),
  y: scrollY,
  rect: (({ top, bottom }) => ({ top, bottom }))(document.activeElement!.getBoundingClientRect()),
  attributes: document.querySelectorAll('[tabindex]').length,
}));

/** Puts the page at a share of its height with the focus on the main content, the way a visitor gets there. */
async function arrive(page: Page, path: string, share: number, way: Way) {
  if (way === 'skip') {
    await start(page, path, false);
    await page.locator('.skip-link').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  } else await start(page, path, true);
  const button = page.locator(`${BANNER} [data-consent-action="${way}"]`);
  if (way !== 'skip') await button.focus();
  await page.evaluate((s) => scrollTo({ top: Math.round((document.documentElement.scrollHeight - innerHeight) * s), behavior: 'instant' }), share);
  await page.waitForTimeout(150);
  if (way !== 'skip') {
    const y = await page.evaluate(() => scrollY);
    await page.keyboard.press('Enter');
    await expect(page.locator(BANNER)).toBeHidden();
    if (share < 1) expect(await page.evaluate(() => scrollY), 'the decision leaves the page where it is').toBe(y);
  }
  await page.waitForTimeout(400);
}

for (const [width, height] of [[320, 640], [640, 320], [1280, 800]] as const) {
  for (const [name, path] of PLACES) {
    test(`${name} ${width} x ${height}: Tab goes on where the visitor reads, Shift+Tab one stop back`, async ({ page, browserName }) => {
      await page.setViewportSize({ width, height });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const way of ['accept', 'reject', 'skip'] as const) {
        for (const share of way === 'accept' ? [0.5] : [0.25, 0.5, 0.75]) {
          for (const back of [false, true]) {
            const where = `${way} at ${share}, ${back ? 'Shift+Tab' : 'Tab'}`;
            await arrive(page, path, share, way);
            await expect(page.locator('main'), where).toBeFocused();
            const { stops, line, height: view, y, attributes } = await survey(page);
            await page.keyboard.press(key(browserName, back));
            await page.waitForTimeout(100);
            const now = await focused(page);
            // The first stop that shows half of itself, or fills half of the screen, below the header; without one, the next stop.
            const first = stops.findIndex((s) => !s.stuck && s.bottom - line >= Math.min(s.bottom - s.top, view - line) / 2);
            expect(first, where).toBeGreaterThan(0);
            const want = back ? first - 1 : first;
            const group = stops[want].group;
            if (!group) expect(`${now.index} ${stops[now.index]?.name}`, where).toBe(`${want} ${stops[want].name}`);
            else expect(stops[now.index]?.group, where).toBe(group);
            const { top, bottom } = stops[now.index];
            if (!back && top >= line && bottom <= view) expect(Math.abs(now.y - y), `${where}: the page stays`).toBeLessThanOrEqual(40);
            if (!back) expect(now.y, `${where}: never back up`).toBeGreaterThanOrEqual(y - view / 2);
            expect(now.rect.bottom, `${where}: on the screen`).toBeGreaterThan(0);
            expect(now.rect.top, `${where}: on the screen`).toBeLessThan(view);
            // Nothing stays behind in the page.
            expect(now.attributes, `${where}: tabindex attributes`).toBe(attributes);
          }
        }
      }
    });
  }

  test(`${width} x ${height}: at the start of the page the order is the usual one`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const way of ['reject', 'skip'] as const) {
      await arrive(page, PLACES[0][1], 0, way);
      await expect(page.locator('main')).toBeFocused();
      await survey(page);
      await page.keyboard.press(key(browserName, false));
      expect((await focused(page)).index, way).toBe(0);
      await arrive(page, PLACES[0][1], 0, way);
      await page.keyboard.press(key(browserName, true));
      // The accessibility tab stands between the header and the main content.
      await expect(page.locator('.access-tab > button'), `${way}: back to the accessibility tab`).toBeFocused();
      await page.keyboard.press(key(browserName, true));
      expect(await page.evaluate(() => !!document.activeElement?.closest('header, .skip-link, [data-consent-skip]')), `${way}: back to the header`).toBe(true);
    }
  });

  test(`${width} x ${height}: at the end of the page Tab stays there`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const way of ['reject', 'skip'] as const) {
      for (const back of [false, true]) {
        await arrive(page, PLACES[0][1], 1, way);
        const y = await page.evaluate(() => scrollY);
        const { stops, line } = await survey(page);
        const more = stops.some((s) => (s.top + s.bottom) / 2 > line);
        await page.keyboard.press(key(browserName, back));
        await page.waitForTimeout(100);
        const now = await focused(page);
        // After the last stop of the page the browser takes the focus out of it, as from any last link.
        if (!back && !more) continue;
        expect(now.index, `${way}, ${back}`).toBeGreaterThan(0);
        expect(now.y, `${way}, ${back}`).toBeGreaterThan(y - height * 1.5);
      }
    }
  });
}

// The list "On this page" sticks beside the text and comes first in the source: it is always on the screen.
for (const [name, path] of LONG) for (const height of [800, 640]) {
  test(`${name} 1280 x ${height}: with a sticky list beside the text, Tab goes on in the text and never back up`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1280, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await arrive(page, path, 0.5, 'reject');
    const stuck = () => page.evaluate(() => {
      for (let e = document.activeElement; e && e.id !== 'main'; e = e.parentElement) if (getComputedStyle(e).position === 'sticky') return true;
      return false;
    });
    const { stops } = await survey(page);
    expect(stops.some((s) => s.stuck && s.top > 0 && s.bottom < height), 'the page has such a list on the screen').toBe(true);
    const padding = await page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
    let y = await page.evaluate(() => scrollY);
    for (let i = 1; i <= 12; i += 1) {
      await page.keyboard.press(key(browserName, false));
      await page.waitForTimeout(60);
      const now = await focused(page);
      if (i === 1) expect(await stuck(), 'the first stop is in the text').toBe(false);
      // The footer has columns: from the end of one to the top of the next the browser may take a small step up.
      const footer = await page.evaluate(() => !!document.activeElement?.closest('footer'));
      // A first stop that is half under the header: the browser brings it out, by exactly the part inside the scroll padding.
      const reveal = i === 1 ? Math.max(0, padding - stops[now.index].top) : 0;
      expect(now.y, `press ${i}: ${stops[now.index]?.name}`).toBeGreaterThanOrEqual(y - reveal - (footer ? 40 : 1));
      y = now.y;
    }
    // Backwards the list is still there, and its last link is on the screen even when the list is long.
    let reached = false;
    for (let i = 0; i < 60 && !reached; i += 1) {
      await page.keyboard.press(key(browserName, true));
      reached = await stuck();
    }
    expect(reached, 'Shift+Tab reaches the list').toBe(true);
    await page.waitForTimeout(100);
    await expect(page.locator(':focus')).toBeInViewport({ ratio: 1 });
  });
}

test('a scroll box taller than the screen counts while it fills the screen', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await arrive(page, PLACES[0][1], 0, 'skip');
  await page.evaluate(() => {
    const box = document.createElement('div');
    box.innerHTML = '<a href="#a">before</a><div id="tall" tabindex="0" style="height:4000px;overflow-x:auto"><div style="width:2000px;height:10px"></div></div><a href="#b">after</a>';
    document.getElementById('main')!.append(box);
    scrollTo({ top: document.getElementById('tall')!.getBoundingClientRect().top + scrollY + 3000, behavior: 'instant' });
  });
  await expect(page.locator('main')).toBeFocused();
  const y = await page.evaluate(() => scrollY);
  await page.keyboard.press(key(browserName, false));
  await expect(page.locator('#tall')).toBeFocused();
  expect(Math.abs((await page.evaluate(() => scrollY)) - y), 'the page stays').toBeLessThanOrEqual(40);
});

// A press on plain text gives the focus to the main content as well. The reading then goes on from that text.
for (const [width, height] of [[320, 640], [1280, 800]] as const) {
  test(`${width} x ${height}: after a press on the text Tab goes on from there, Shift+Tab goes back from there`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    /** Six short stops and paragraphs, all on one screen, at the end or at the start of the main content. */
    const prepare = async (at: 'end' | 'start') => {
      await start(page, PLACES[0][1], false);
      await page.evaluate((where) => {
        const main = document.getElementById('main')!;
        const box = document.createElement('div');
        box.innerHTML = `<p><a id="one" href="#a">one</a></p><p><a id="two" href="#b">two</a></p><p id="text">plain text</p>
          <p><a id="three" href="#c">three</a></p><p id="mixed">text first <a id="inside" href="#d">inside</a></p>
          <p><button type="button" id="last">last</button></p><div style="height:3000px"></div><p><a id="low" href="#e">low</a></p><div style="height:900px"></div>`;
        box.style.cssText = 'position:relative;z-index:1;padding:16px';
        // Keeps the page's own last button off the screen: "one" is then the first stop on it.
        if (where === 'end') box.style.paddingTop = '400px';
        if (where === 'end') main.append(box);
        else main.prepend(box);
        const top = document.getElementById('one')!.getBoundingClientRect().top + scrollY;
        scrollTo({ top: where === 'end' ? top - 200 : 0, behavior: 'instant' });
      }, at);
      await page.waitForTimeout(200);
    };
    const press = (id: string) => page.locator(`#${id}`).click({ position: { x: 4, y: 8 } });
    const tab = (back = false) => page.keyboard.press(key(browserName, back));
    // The very first press of the visit counts too, also with the start of the main content in view.
    for (const at of ['end', 'start'] as const) {
      for (const [id, forward, back] of [['text', 'three', 'two'], ['mixed', 'inside', 'three']] as const) {
        await prepare(at);
        await press(id);
        await expect(page.locator('main'), at).toBeFocused();
        await page.waitForTimeout(300);
        // Its place on the screen: the browser may correct the scroll position when the height above changes.
        const place = () => page.locator(`#${id}`).evaluate((e) => Math.round(e.getBoundingClientRect().top));
        const y = await place();
        await tab();
        await expect(page.locator(`#${forward}`), `${at}, ${id}, Tab`).toBeFocused();
        expect(await place(), 'the page stays').toBe(y);
        await press(id);
        await tab(true);
        await expect(page.locator(`#${back}`), `${at}, ${id}, Shift+Tab`).toBeFocused();
      }
    }
    // Scrolled away from the text: the first stop on the screen counts.
    await prepare('end');
    await press('text');
    await page.evaluate(() => scrollTo({ top: document.getElementById('low')!.getBoundingClientRect().top + scrollY - 300, behavior: 'instant' }));
    await page.waitForTimeout(300);
    await tab();
    await expect(page.locator('#low'), 'scrolled away').toBeFocused();
    // The skip link gives the focus anew: the press before it is forgotten.
    await prepare('end');
    await press('text');
    await page.locator('.skip-link').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    // Back to the same place, measured now: the height above it can have changed meanwhile.
    const again = () => page.evaluate(() => scrollTo({ top: document.getElementById('one')!.getBoundingClientRect().top + scrollY - 200, behavior: 'instant' }));
    await again();
    await page.waitForTimeout(200);
    await tab();
    await expect(page.locator('#one'), 'forgotten after the skip link').toBeFocused();
    // So does a cookie decision, by keyboard and by mouse.
    for (const by of ['keyboard', 'mouse'] as const) {
      await prepare('end');
      await press('text');
      await page.evaluate(() => (document.querySelector('footer [data-consent-open], button[data-consent-open]') as HTMLElement).click());
      const reject = page.locator(`${BANNER} [data-consent-action="reject"]`);
      await expect(reject).toBeInViewport();
      await page.waitForTimeout(500);
      if (by === 'keyboard') {
        await reject.focus();
        await page.keyboard.press('Enter');
      } else await reject.click();
      await expect(page.locator(BANNER)).toBeHidden();
      await page.evaluate(() => document.getElementById('main')!.focus({ preventScroll: true }));
      await again();
      await page.waitForTimeout(200);
      await tab();
      await expect(page.locator('#one'), `forgotten after a decision by ${by}`).toBeFocused();
    }
  });
}

for (const trouble of ['blocked', 'two seconds late'] as const) {
  test(`the reading place file is ${trouble}: no error, and it works once it is there`, async ({ page, browserName }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    let asked = 0;
    await page.route(/reading-place/, async (route) => {
      asked += 1;
      if (trouble === 'blocked') return asked === 1 ? route.abort() : route.continue();
      await new Promise((r) => setTimeout(r, 2000));
      await route.continue();
    });
    await page.setViewportSize({ width: 1280, height: 800 });
    await start(page, PLACES[0][1], false);
    await page.evaluate(SENTENCE);
    expect(asked, 'not part of the first view').toBe(0);
    await pressSentence(page, 'after');
    await page.waitForTimeout(100);
    // Too early: the browser's own order holds.
    await page.keyboard.press(key(browserName, false));
    expect(await page.evaluate(() => document.activeElement !== document.body)).toBe(true);
    await page.waitForTimeout(trouble === 'blocked' ? 500 : 2500);
    // The same sentence is pressed again. Built anew right before the press, Safari's engine sometimes (1 in 100) still
    // reports the press on the page itself, as if the new sentence were not there yet.
    await pressSentence(page, 'after');
    await page.waitForTimeout(500);
    await page.keyboard.press(key(browserName, false));
    await expect(page.locator('#two')).toBeFocused();
    expect(asked).toBe(trouble === 'blocked' ? 2 : 1);
    expect(errors).toEqual([]);
  });
}

// The reading goes on from the pressed point, not from the start of its paragraph.
for (const [width, height] of [[320, 640], [1280, 800]] as const) {
  test(`${width} x ${height}: a press before or after a link in the same sentence`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await start(page, PLACES[0][1], false);
    await page.evaluate(SENTENCE);
    const cases = [['before', false, 'mid'], ['before', true, 'one'], ['after', false, 'two'], ['after', true, 'mid'], ['blank', false, 'two'], ['picture', false, 'two'], ['picture', true, 'mid']] as const;
    for (const [side, back, want] of cases) {
      await pressSentence(page, side);
      await expect(page.locator('main')).toBeFocused();
      await page.waitForTimeout(300);
      const y = await page.evaluate(() => scrollY);
      await page.keyboard.press(key(browserName, back));
      await expect(page.locator(`#${want}`), `${side}, ${back ? 'Shift+Tab' : 'Tab'}`).toBeFocused();
      expect(await page.evaluate(() => scrollY), 'the page stays').toBe(y);
    }
    // The pressed point has left the screen, its long paragraph has not: the first stop on the screen counts.
    await page.evaluate(() => {
      document.getElementById('words')!.append(...Array.from({ length: 400 }, () => 'many more words '), Object.assign(document.createElement('a'), { id: 'late', href: '#l', textContent: 'late' }));
    });
    await pressSentence(page, 'before');
    await page.waitForTimeout(300);
    await page.evaluate(() => scrollTo({ top: document.getElementById('late')!.getBoundingClientRect().top + scrollY - 300, behavior: 'instant' }));
    await page.waitForTimeout(200);
    await page.keyboard.press(key(browserName, false));
    await expect(page.locator('#late')).toBeFocused();
  });
}

// A press beside the text: the list "On this page" is no target there either.
for (const [name, path] of LONG) {
  test(`${name}: after a press on an empty spot Tab goes on in the text, not in the sticky list`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const inList = () => page.evaluate(() => {
      for (let e = document.activeElement; e && e.id !== 'main'; e = e.parentElement) if (getComputedStyle(e).position === 'sticky') return true;
      return false;
    });
    for (const spot of ['between the columns', 'below the list', 'edge of the page', 'in the list']) {
      await start(page, path, false);
      const at = await page.evaluate((where) => {
        scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) / 2, behavior: 'instant' });
        const list = Array.from(document.querySelectorAll('main *')).find((e) => getComputedStyle(e).position === 'sticky' && e.querySelector('a[href^="#"]'))!;
        const box = list.getBoundingClientRect();
        // The title of the list is plain text.
        const title = document.getElementById(list.getAttribute('aria-labelledby') ?? '') ?? list.querySelector('p')!;
        const text = title.getBoundingClientRect();
        if (where === 'in the list') return { x: text.x + 10, y: text.y + text.height / 2 };
        return where === 'below the list' ? { x: box.x + box.width / 2, y: Math.min(795, box.bottom + 8) } : { x: where === 'edge of the page' ? 4 : box.x - 14, y: 400 };
      }, spot);
      await page.waitForTimeout(200);
      await pressAt(page, at.x, at.y);
      await expect(page.locator('main'), spot).toBeFocused();
      await page.waitForTimeout(300);
      let y = await page.evaluate(() => scrollY);
      for (let i = 1; i <= 3; i += 1) {
        await page.keyboard.press(key(browserName, false));
        await page.waitForTimeout(60);
        expect(await inList(), `${spot}, press ${i}`).toBe(spot === 'in the list');
        const now = await page.evaluate(() => scrollY);
        expect(now, `${spot}, press ${i}: never back up`).toBeGreaterThanOrEqual(y - 1);
        y = now;
      }
    }
  });
}

test('a press right behind a link does not lead back to it', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await start(page, PLACES[0][1], false);
  await page.evaluate(SENTENCE);
  await page.evaluate(() => {
    document.getElementById('words')!.outerHTML = '<p id="ends">Words and <a id="tail" href="#t"><b>last words</b></a></p><p id="goes">Words and <a id="tight" href="#u">a link</a>. More words</p>';
  });
  for (const [id, gap, next] of [['tail', 1, 'tight'], ['tail', 60, 'tight'], ['tight', 1, 'two'], ['tight', 3, 'two']] as const) {
    for (const back of [false, true]) {
      const at = await page.evaluate((link) => {
        const e = document.getElementById(link)!;
        scrollTo({ top: e.getBoundingClientRect().top + scrollY - 300, behavior: 'instant' });
        const box = e.getBoundingClientRect();
        return { x: box.right, y: box.y + box.height / 2 };
      }, id);
      await pressAt(page, at.x + gap, at.y);
      await expect(page.locator('main')).toBeFocused();
      await page.waitForTimeout(300);
      await page.keyboard.press(key(browserName, back));
      await expect(page.locator(`#${back ? id : next}`), `${gap} px behind ${id}, ${back ? 'Shift+Tab' : 'Tab'}`).toBeFocused();
    }
  }
});

test('closed answers and hidden parts are no stops, and marks of the page itself stay', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await arrive(page, PLACES[0][1], 0, 'skip');
  await page.evaluate(() => {
    const box = document.createElement('div');
    box.innerHTML = `<div style="height:3000px"><a href="#a">far above</a></div>
      <p id="own" tabindex="-1">own mark</p>
      <p>plain text</p>
      <details><summary id="sum">closed</summary><a href="#b">inside closed</a></details>
      <div hidden><a href="#c">hidden</a></div><div inert><a href="#d">inert</a></div>
      <div style="visibility:hidden"><a href="#e">invisible</a></div>
      <a id="next" href="#f">next</a>`;
    document.getElementById('main')!.append(box);
    scrollTo({ top: document.getElementById('own')!.getBoundingClientRect().top + scrollY - 300, behavior: 'instant' });
  });
  await page.locator('main').focus();
  await page.keyboard.press(key(browserName, false));
  await expect(page.locator('#sum')).toBeFocused();
  await expect(page.locator('#own')).toHaveAttribute('tabindex', '-1');
  await page.keyboard.press(key(browserName, false));
  await expect(page.locator('#next')).toBeFocused();
  await expect(page.locator('#own')).toHaveAttribute('tabindex', '-1');
});

// On the portfolio pages the column that sticks comes after the text, so it is the next stop and not one to leave out.
for (const id of ['corecore', 'idp-pass']) {
  test(`${id}: after a press on the last words of the article Tab goes to the column beside it, Shift+Tab back into the text`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    for (const back of [false, true]) {
      await start(page, pathOf('portfolio', id, 'en-GB'), false);
      const at = await page.evaluate(() => {
        const aside = document.querySelector('.article-aside')!;
        // The article may end with links of its own, which would be the next stops. So it gets plain closing words here.
        const text = document.createElement('p');
        text.textContent = 'Closing words without a link.';
        document.querySelector('.article')!.append(text);
        text.scrollIntoView({ block: 'center', behavior: 'instant' });
        text.setAttribute('data-pressed', '');
        const range = document.createRange();
        range.selectNodeContents(text.lastChild!);
        const box = Array.from(range.getClientRects()).pop()!;
        const links = aside.querySelectorAll('a[href]');
        return { x: box.x + box.width / 2, y: box.y + box.height / 2, sticky: getComputedStyle(aside).position, inView: Array.from(links).some((a) => { const r = a.getBoundingClientRect(); return r.top >= 80 && r.bottom <= innerHeight; }) };
      });
      expect(at.sticky).toBe('sticky');
      expect(at.inView, 'a link of the column is on the screen').toBe(true);
      await pressAt(page, at.x, at.y);
      await page.waitForFunction(() => performance.getEntriesByType('resource').some((r) => r.name.includes('reading-place')));
      await page.waitForTimeout(100);
      await page.keyboard.press(key(browserName, back));
      const where = await page.evaluate(() => {
        const el = document.activeElement!;
        return { aside: !!el.closest('.article-aside'), text: !!el.closest('.article'), name: el.textContent!.trim().slice(0, 40) };
      });
      expect(back ? where.text : where.aside, `${back ? 'Shift+Tab' : 'Tab'}: "${where.name}"`).toBe(true);
    }
  });
}

test('high contrast: the outline of every link in the list "On this page" stays inside the list', async ({ browser, browserName, baseURL }) => {
  test.skip(browserName !== 'chromium', 'only Chromium emulates forced colours');
  const context = await browser.newContext({ baseURL, forcedColors: 'active', viewport: { width: 1280, height: 800 } });
  await blockTrackers(context);
  const page = await context.newPage();
  await start(page, pathOf('pages', 'privacy', 'en-GB'), false);
  await page.keyboard.press('Tab');
  const links = page.locator('.toc a[href]');
  for (const i of [0, (await links.count()) - 1]) {
    await links.nth(i).focus();
    const cut = await links.nth(i).evaluate((el) => {
      const box = el.getBoundingClientRect(), list = el.closest('.toc')!.getBoundingClientRect(), s = getComputedStyle(el);
      const out = parseFloat(s.outlineOffset) + parseFloat(s.outlineWidth);
      return { style: s.outlineStyle, left: list.left - (box.left - out), right: box.right + out - list.right, bottom: box.bottom + out - list.bottom };
    });
    expect(cut.style).toBe('solid');
    for (const side of ['left', 'right', 'bottom'] as const) expect(cut[side], `link ${i}, ${side}`).toBeLessThanOrEqual(0.5);
  }
  await context.close();
});

// The line begins with a stop and the press lands on the room left of it: that stop is the next one to read.
const PICTURE = '<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path d="M0 0h20v20H0z"/></svg>';
const STARTS = {
  link: '<p><a id="begin" href="#t"><b>first words</b></a> and more words</p>',
  'link with a space first': '<p><a id="begin" href="#t"> first words</a> and more words</p>',
  'link with a space before its label': '<p><a id="begin" href="#t"> <span>first words</span></a> and more words</p>',
  'link with a picture first': `<p><a id="begin" href="#t">${PICTURE}<span>first words</span></a> and more words</p>`,
  'row with a picture first': `<p><a id="begin" href="#t" style="display:inline-flex">${PICTURE} <span>first words</span></a></p>`,
  question: '<details><summary id="begin"><span>first words</span></summary><p>answer</p></details>',
};
for (const [name, html] of Object.entries(STARTS)) {
  test(`a press left of a line that begins with a ${name}: Tab goes to it, unless the visitor has scrolled on`, async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await start(page, PLACES[0][1], false);
    await page.evaluate(SENTENCE);
    await page.evaluate((start) => {
      document.getElementById('words')!.outerHTML = `<div style="padding:1500px 0 1500px 80px">${start}</div>`;
      const place = (id: string, share: number) => {
        const link = Object.assign(document.createElement('a'), { id, href: '#x', textContent: id });
        const begin = document.getElementById('begin')!.closest('p, details')!;
        link.style.cssText = `position:absolute;margin-top:${share}px`;
        begin[share < 0 ? 'before' : 'after'](link);
      };
      place('above', -1000);
      place('below', 1000);
      document.getElementById('begin')!.scrollIntoView({ block: 'center', behavior: 'instant' });
    }, html);
    await page.waitForTimeout(300);
    for (const [scroll, back, next] of [[0, false, 'begin'], [0, true, 'above'], [-1000, false, 'above'], [1000, true, 'begin']] as const) {
      await page.locator('#begin').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const box = (await page.locator('#begin').boundingBox())!;
      await pressAt(page, box.x - 40, box.y + box.height / 2);
      await expect(page.locator('main')).toBeFocused();
      await page.waitForFunction(() => performance.getEntriesByType('resource').some((r) => r.name.includes('reading-place')));
      await page.waitForTimeout(100);
      await page.waitForTimeout(300);
      await page.evaluate((y) => scrollBy({ top: y, behavior: 'instant' }), scroll);
      await page.waitForTimeout(100);
      await page.keyboard.press(key(browserName, back));
      await expect(page.locator(`#${next}`), `scrolled by ${scroll}, ${back ? 'Shift+Tab' : 'Tab'}`).toBeFocused({ timeout: 2000 });
    }
  });
}

// The press lands on the room between two lines that begin with a link, or between two closed questions: the upper one
// is passed.
const ROWS = {
  questions: (id: string) => `<details><summary id="${id}">${id} question</summary><p>answer</p></details>`,
  links: (id: string) => `<p><a id="${id}" href="#x">${id} link</a> and more words</p>`,
};
for (const [width, height] of [[320, 640], [1280, 800]] as const) for (const [name, row] of Object.entries(ROWS)) {
  test(`a press between two ${name} at ${width}: Tab goes to the lower one, Shift+Tab to the upper one`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await start(page, PLACES[0][1], false);
    await page.evaluate((rows) => {
      const box = document.createElement('div');
      box.style.cssText = 'padding:1000px 0 1000px 60px';
      box.innerHTML = rows;
      document.getElementById('main')!.append(box);
      document.getElementById('upper')!.scrollIntoView({ block: 'center', behavior: 'instant' });
    }, `${row('upper')}<div style="height:60px"></div>${row('lower')}`);
    await page.waitForTimeout(300);
    for (const below of [12, 30, 50]) {
      for (const [press, reached] of [[key(browserName, false), 'lower'], [key(browserName, true), 'upper']] as const) {
        const upper = (await page.locator('#upper').boundingBox())!;
        await pressAt(page, upper.x - 20, upper.y + upper.height + below);
        await expect(page.locator('main')).toBeFocused();
      await page.waitForFunction(() => performance.getEntriesByType('resource').some((r) => r.name.includes('reading-place')));
      await page.waitForTimeout(100);
        await page.keyboard.press(press);
        await expect(page.locator(`#${reached}`), `${below} px below, ${press}`).toBeFocused({ timeout: 2000 });
      }
    }
  });
}
