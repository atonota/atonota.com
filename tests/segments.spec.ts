// One choice in one frame (src/components/Segments.astro): the chosen ground slides to the new option,
// the options stand in one row or in one column, and nothing else on the page moves.
import { expect, test, type Locator, type Page } from '@playwright/test';
import { PAGES, focusIndicatorProblem, localeOfPath, open, pageOverflow, pathOf, tabKeys } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';

const product = (locale: string, id = 'product-billing') => pathOf('products', id, locale);
const media = (locale: string) => pathOf('pages', 'media', locale);
const buttons = (page: Page) => page.locator('product-lab [data-segments]');
const radios = (page: Page) => page.locator('[data-brand] [data-segments]');

/** Where the ground is, where the chosen option is, and how the options stand. */
function measure(group: Locator) {
  return group.evaluate((el) => {
    const frame = el.getBoundingClientRect();
    const options = [...el.children] as HTMLElement[];
    const box = (o: Element) => {
      const r = o.getBoundingClientRect();
      return [r.left - frame.left, r.top - frame.top, r.right - frame.left, r.bottom - frame.top].map((v) => Math.round(v));
    };
    // Words of at most ten letters that stand on two lines although a whole line has room for them.
    const broken = options.flatMap((o) => {
      const style = getComputedStyle(o);
      const line = o.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const out: string[] = [];
      const walk = document.createTreeWalker(o, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        for (const word of n.textContent!.matchAll(/[^\s-]+/g)) {
          if (word[0].length > 10) continue;
          const range = document.createRange();
          range.setStart(n, word.index);
          range.setEnd(n, word.index + word[0].length);
          const rects = [...range.getClientRects()];
          const whole = o.clientWidth - 2 * parseFloat(getComputedStyle(document.documentElement).fontSize) / 4;
          if (new Set(rects.map((r) => Math.round(r.top))).size > 1 && rects.reduce((sum, r) => sum + r.width, 0) <= Math.max(line, whole)) out.push(word[0]);
        }
      }
      return out;
    });
    const clip = getComputedStyle(el, '::before').clipPath.match(/^inset\(([^r)]*)/)?.[1].trim().split(/\s+/).map(parseFloat) ?? [];
    const [top, right = top, bottom = top, left = right] = clip;
    const line = el.clientLeft;
    const chosen = options.filter((o) => o.matches('[aria-pressed="true"]') || o.querySelector(':scope > input:checked'));
    return {
      ground: clip.length ? [left + line, top + line, frame.width - line - right, frame.height - line - bottom].map((v) => Math.round(v)) : null,
      broken,
      chosen: chosen.map(box),
      index: options.indexOf(chosen[0]),
      count: options.length,
      rows: new Set(options.map((o) => box(o)[1])).size,
      boxes: options.map(box),
      cut: options.filter((o) => o.scrollWidth > o.clientWidth + 1 || o.scrollHeight > o.clientHeight + 1).length,
      inside: options.every((o) => { const [l, t, r, b] = box(o); return l >= 0 && t >= 0 && r <= frame.width + 1 && b <= frame.height + 1; }),
      sliding: document.getAnimations().filter((a) => (a.effect as KeyframeEffect).target === el).length,
    };
  });
}

async function settled(group: Locator, index: number) {
  await expect.poll(async () => {
    const m = await measure(group);
    return m.sliding === 0 && m.index === index && !!m.ground && m.ground.every((v, i) => Math.abs(v - m.chosen[0][i]) <= 1);
  }, 'the ground lies on the chosen option').toBe(true);
}

/** Chooses an option and stops the slide half way. */
function halfway(group: Locator, index: number) {
  return group.evaluate(async (el, i) => {
    const option = el.children[i] as HTMLElement;
    (option.querySelector('input') ?? option).click();
    const now = option.matches('[aria-pressed="true"]') || !!option.querySelector('input:checked');
    await new Promise(requestAnimationFrame);
    const slide = document.getAnimations().find((a) => (a.effect as KeyframeEffect).target === el) as CSSTransition | undefined;
    if (!slide) return null;
    slide.pause();
    const timing = slide.effect!.getComputedTiming();
    slide.currentTime = Number(timing.duration) / 2;
    const half = getComputedStyle(el, '::before').clipPath;
    slide.play();
    return { now, half, property: slide.transitionProperty, duration: timing.duration, easing: timing.easing };
  }, index);
}

for (const width of [320, 1366]) {
  for (const [name, path, find] of [['buttons', product('tr-TR'), buttons], ['radio buttons', media('tr-TR'), radios]] as const) {
    test(`the ground slides between ${name} at ${width} and ends on the option`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      const group = find(page);
      await settled(group, 0);
      const before = await measure(group);
      const scroll = await page.evaluate(() => [document.documentElement.scrollHeight, scrollY]);
      const slide = await halfway(group, 1);
      expect(slide).toMatchObject({ now: true, property: 'clip-path', duration: 260, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' });
      const [top, right = top, , left = right] = slide!.half.split('round')[0].match(/-?[\d.]+px/g)!.map(parseFloat);
      const axis = before.rows === 1 ? 0 : 1;
      const [from, to] = [before.boxes[0][axis], before.boxes[1][axis]];
      const at = axis ? top : left;
      expect(at).toBeGreaterThan(from + 2);
      expect(at).toBeLessThan(to - 2);
      await settled(group, 1);
      const after = await measure(group);
      expect(after.boxes, 'no option moves or changes its size').toEqual(before.boxes);
      expect(await page.evaluate(() => [document.documentElement.scrollHeight, scrollY]), 'the page does not jump').toEqual(scroll);
    });
  }
}

test('options of different height: the ground takes the size of each', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await open(page, product('de-DE'));
  const group = buttons(page);
  await group.evaluate((el) => { el.children[1].textContent = 'Kurz'; el.children[2].textContent = 'Ein sehr langer Text, der auf einem schmalen Bildschirm sicher mehrere Zeilen braucht'; });
  for (const i of [2, 1, 0]) {
    await group.locator('button').nth(i).click();
    await settled(group, i);
  }
  const heights = (await measure(group)).boxes.map(([, top, , bottom]) => bottom - top);
  expect(heights[2]).toBeGreaterThan(heights[1]);
});

test('quick clicks one after another end on the last option', async ({ page }) => {
  await open(page, product('tr-TR'));
  const group = buttons(page);
  await settled(group, 0);
  const states = await group.evaluate(async (el) => {
    const out: string[] = [];
    for (const i of [1, 2, 0, 2, 1]) {
      (el.children[i] as HTMLElement).click();
      out.push([...el.children].map((o) => o.getAttribute('aria-pressed')).join());
      await new Promise((done) => setTimeout(done, 40));
    }
    return out;
  });
  expect(states).toEqual([1, 2, 0, 2, 1].map((i) => [0, 1, 2].map((j) => String(i === j)).join()));
  await settled(group, 1);
});

test('a button outside the frame brings the ground back', async ({ page }) => {
  await open(page, product('tr-TR'));
  const group = buttons(page);
  await expect(group.locator('[data-reset-example]')).toHaveCount(0);
  await group.locator('button').nth(2).click();
  await settled(group, 2);
  await page.locator('[data-reset-example]').click();
  await settled(group, 0);
});

test('a radio button that a script changes takes the ground with it', async ({ page }) => {
  await open(page, media('tr-TR'));
  const group = radios(page);
  await settled(group, 0);
  await group.locator('input').nth(1).evaluate((el: HTMLInputElement) => { el.checked = true; });
  await settled(group, 1);
});

test('keyboard: Tab, Enter and Space choose a button; the focus bar stays', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await open(page, product('tr-TR'));
  const group = buttons(page);
  await group.locator('button').first().focus();
  for (const [i, key] of [[1, 'Enter'], [2, 'Space']] as const) {
    await page.keyboard.press(keys.next);
    await expect(group.locator('button').nth(i)).toBeFocused();
    await expect(group.locator('button').nth(i)).toHaveAttribute('aria-pressed', 'false');
    expect(await focusIndicatorProblem(page)).toBe('');
    await page.keyboard.press(key);
    await expect(group.locator('button').nth(i)).toHaveAttribute('aria-pressed', 'true');
    await settled(group, i);
    expect(await focusIndicatorProblem(page)).toBe('');
  }
  await expect(group.locator('[role=tab]')).toHaveCount(0);
});

test('keyboard: arrow keys move choice, focus and ground of radio buttons', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  await open(page, media('tr-TR'));
  const group = radios(page);
  await group.locator('label').first().click();
  await page.keyboard.press(keys.next);
  await page.keyboard.press(keys.prev);
  await expect(group.getByRole('radio').first(), 'the keyboard goes on from the pressed option').toBeFocused();
  for (const [key, i] of [['ArrowRight', 1], ['ArrowLeft', 0], ['ArrowDown', 1], ['ArrowUp', 0]] as const) {
    await page.keyboard.press(key);
    await expect(group.getByRole('radio').nth(i)).toBeFocused();
    await expect(group.getByRole('radio').nth(i)).toBeChecked();
    expect(await focusIndicatorProblem(page)).toBe('');
    await settled(group, i);
  }
});

test('reduced motion: the ground is on the new option at once', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [path, find] of [[product('tr-TR'), buttons], [media('tr-TR'), radios]] as const) {
    await open(page, path);
    const group = find(page);
    await settled(group, 0);
    expect(await halfway(group, 1), 'no slide').toBeNull();
    await settled(group, 1);
  }
});

test('no slide on load and on a new window size', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).slides = [];
    document.addEventListener('transitionrun', (e) => { if (e.propertyName === 'clip-path') (window as any).slides.push(1); }, true);
  });
  await open(page, product('tr-TR'));
  const group = buttons(page);
  await settled(group, 0);
  expect(await page.evaluate(() => (window as any).slides.length)).toBe(0);
  await group.locator('button').nth(2).click();
  await settled(group, 2);
  expect(await page.evaluate(() => (window as any).slides.length)).toBe(1);
  for (const width of [320, 700, 1366, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await settled(group, 2);
  }
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await settled(group, 2);
  expect(await page.evaluate(() => (window as any).slides.length)).toBe(1);
});

for (const locale of LOCALE_CODES) {
  test('one row or one column, whole words and no overflow in ' + locale, async ({ page }) => {
    test.setTimeout(180_000);
    const seen = new Set<number>();
    for (const [path, find] of [[product(locale), buttons], [product(locale, 'product-erp'), buttons], [product(locale, 'product-crm'), buttons], [media(locale), radios]] as const) {
      await page.setViewportSize({ width: 320, height: 800 });
      await open(page, path);
      const group = find(page);
      await expect(group).toBeVisible();
      for (const size of ['100%', '200%']) {
        await page.evaluate((value) => { document.documentElement.style.fontSize = value; }, size);
        for (const width of [320, 390, 560, 768, 895, 896, 1366]) {
          await page.setViewportSize({ width, height: 800 });
          const at = `${path} ${size} at ${width}`;
          const m = await measure(group);
          expect([1, m.count], `${at}: one row or one column`).toContain(m.rows);
          expect(m.cut, `${at}: no text is cut`).toBe(0);
          expect(m.broken, `${at}: whole words`).toEqual([]);
          expect(m.inside, `${at}: every option is inside the frame`).toBe(true);
          await expect.poll(() => pageOverflow(page), at).toBeLessThanOrEqual(0);
          const text = await group.evaluate((el) => [...el.children].map((o) => {
            const range = document.createRange();
            // The text only: the hidden radio button has a box of its own.
            const first = o.querySelector('input')?.nextSibling;
            if (first) { range.setStartBefore(first); range.setEnd(o, o.childNodes.length); } else range.selectNodeContents(o);
            const style = getComputedStyle(o);
            return { lines: new Set([...range.getClientRects()].filter((r) => r.height < parseFloat(style.fontSize) * 2).map((r) => Math.round(r.top))).size, size: parseFloat(style.fontSize), height: o.getBoundingClientRect().height };
          }));
          if (m.rows === 1) expect(text.every((t) => t.lines === 1), `${at}: a row holds whole texts`).toBe(true);
          for (const t of text) {
            expect(t.size).toBeGreaterThanOrEqual(size === '200%' ? 32 : 16);
            expect(t.height).toBeGreaterThanOrEqual(44);
          }
          seen.add(m.rows);
        }
      }
    }
    expect(seen.size, 'rows and columns both occur').toBeGreaterThan(1);
  });

  test('without JavaScript radio buttons work and show the choice in ' + locale, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
    const page = await context.newPage();
    // The brand preview itself needs a script, so its frame is hidden; here only the frame is under test.
    await page.route('**/*', async (route) => {
      if (route.request().resourceType() !== 'document') return route.continue();
      const response = await route.fetch();
      await route.fulfill({ response, body: (await response.text()).replace(/(<fieldset[^>]*data-brand[^>]*?) hidden/, '$1') });
    });
    await page.goto(media(locale));
    const group = radios(page);
    const look = () => group.locator('label').evaluateAll((all) => all.map((el) => [getComputedStyle(el).backgroundColor, getComputedStyle(el, '::before').opacity].join(' ')));
    const [chosen, other] = await look();
    expect(chosen).not.toBe(other);
    await group.locator('label').nth(1).click();
    await expect(group.getByRole('radio').nth(1)).toBeChecked();
    await expect.poll(look).toEqual([other, chosen]);
    await context.close();
  });
}

test('the chosen option is clear without colour and with enough contrast in both themes', async ({ page }) => {
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    await open(page, product('tr-TR'));
    const group = buttons(page);
    await settled(group, 0);
    const seen = await group.evaluate((el) => {
      const ctx = document.createElement('canvas').getContext('2d')!;
      const light = (colour: string) => {
        ctx.fillStyle = colour;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const ratio = (a: string, b: string) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
      const ground = getComputedStyle(el, '::before').backgroundColor;
      const frame = getComputedStyle(el);
      const [a, b] = [...el.children].map((o) => getComputedStyle(o));
      return {
        chosen: ratio(a.color, ground), other: ratio(b.color, frame.backgroundColor), ground: ratio(ground, frame.backgroundColor), line: ratio(frame.borderTopColor, getComputedStyle(document.body).backgroundColor),
        ticks: [...el.children].map((o) => getComputedStyle(o, '::before').opacity),
      };
    });
    expect(seen.chosen).toBeGreaterThanOrEqual(4.5);
    expect(seen.other).toBeGreaterThanOrEqual(4.5);
    expect(seen.ground).toBeGreaterThanOrEqual(3);
    expect(seen.line).toBeGreaterThanOrEqual(3);
    expect(seen.ticks).toEqual(['1', '0', '0']);
  }
});

test('system colours mark the chosen option and the keyboard focus', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium can emulate forced colours');
  await page.emulateMedia({ forcedColors: 'active' });
  await open(page, media('tr-TR'));
  const group = radios(page);
  await group.locator('label').nth(1).click();
  const colours = await group.locator('label').evaluateAll((all) => all.map((el) => getComputedStyle(el).backgroundColor));
  expect(colours[0]).not.toBe(colours[1]);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await expect(group.locator('label').nth(1)).toHaveCSS('outline-style', 'solid');
});

// The same frame on the other pages: company example, guide example, guide filter and market example.
for (const [name, path, selector] of [
  ['the role in the product overview', 'tr/portfoy/corecore', '.segments:has([name=lab-role])'],
  ['the choices of the group page', 'tr/grup-yapisi', '[data-company-lab] .segments:has([data-choice])'],
  ['a guide', 'tr/kurucu-rehberleri/pilot-proje', '[data-guide-lab] .segments'],
  ['the guide filter', 'tr/kurucu-rehberleri', '.segments:has([name=filter])'],
  ['the market example', 'tr/yatirim-alanlari/bulut-bilisim', '.segments:has([name=market-volume])'],
] as const) {
  test(`the ground slides in ${name}`, async ({ page }) => {
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      const group = page.locator(selector).first();
      await expect(group).toBeVisible();
      const start = (await measure(group)).index;
      await settled(group, start);
      const before = await measure(group);
      const next = (start + 1) % before.count;
      expect(await halfway(group, next)).toMatchObject({ now: true, property: 'clip-path', duration: 260 });
      await settled(group, next);
      expect((await measure(group)).boxes).toEqual(before.boxes);
    }
  });
}

test('the two roles stand side by side on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await open(page, 'tr/portfoy/corecore');
  const m = await measure(page.locator('.segments:has([name=lab-role])'));
  expect(m.rows).toBe(1);
});

test('the reset button brings the ground of a radio group back', async ({ page }) => {
  for (const [path, selector, reset] of [
    ['tr/portfoy/corecore', '.segments:has([name=lab-role])', '[data-pickers] [data-reset]'],
    ['tr/kurucu-rehberleri', '.segments:has([name=filter])', '[data-guide-lab] [data-reset]'],
  ] as const) {
    await open(page, path);
    const group = page.locator(selector);
    await group.locator('label').nth(1).click();
    await settled(group, 1);
    await page.locator(reset).click();
    await settled(group, 0);
  }
});

const GERMAN = PAGES.filter((path) => localeOfPath(path) === 'de-DE');
for (let part = 0; part < 4; part += 1) {
  test(`every frame on the German pages holds its options, part ${part + 1} of 4`, async ({ page }) => {
    test.setTimeout(300_000);
    const problems: string[] = [];
    let frames = 0;
    for (const path of GERMAN.filter((_, i) => i % 4 === part)) {
      if (!(await (await page.request.get(path)).text()).includes('data-segments=')) continue;
      await page.setViewportSize({ width: 320, height: 800 });
      await open(page, path);
      for (const [width, size] of [[320, '100%'], [320, '200%'], [768, '100%'], [1366, '100%']] as const) {
        await page.setViewportSize({ width, height: 800 });
        await page.evaluate((value) => { document.documentElement.style.fontSize = value; }, size);
        // Base.astro marks words that are too long one frame after a new size.
        await expect.poll(() => pageOverflow(page), `${path} ${width} ${size}: the page is too wide`).toBeLessThanOrEqual(0);
        for (const group of await page.locator('[data-segments]:visible').all()) {
          const m = await measure(group);
          frames += 1;
          // A frame with many options may take several rows (`wrap`); its texts are checked like all others.
          const wraps = await group.evaluate((el) => el.hasAttribute('data-wrap'));
          const wrong = [!wraps && m.rows !== 1 && m.rows !== m.count && `${m.rows} rows of ${m.count}`, m.cut && 'cut text', m.broken.length && `broken ${m.broken.join(' ')}`, !m.inside && 'outside the frame'].filter(Boolean);
          if (wrong.length) problems.push(`${path} ${width} ${size}: ${wrong.join(', ')}`);
        }
      }
    }
    expect(frames).toBeGreaterThan(0);
    expect(problems).toEqual([]);
  });
}
