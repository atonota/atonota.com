// The product workflow (src/data/product-flows): what the product does, today and with the product, one job
// the visitor walks through step by step with one decision, and what the product will and will not do.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { corecoreFlow } from '../src/data/corecore-flow.mjs';
import { flows } from '../src/data/product-flows/index.mjs';
import { pick } from '../src/i18n/pick.mjs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { ROUTES, focusIndicatorProblem, open, pageOverflow, pathOf, rel, smallText, tabKeys } from './helpers';

type Row = [label: string, value: string, state: string];
type Step = { who: string; does: string; screen: { title: string; rows: Row[] } };
type Copy = {
  what: string; who: { role: string; gain: string }[]; before: string[]; after: string[];
  flow: { title: string; story: string; steps: Step[]; choice: { title: string; options: { label: string; steps: Step[] }[] } };
  features: { title: string; text: string }[]; limits: string[];
};

const DATA = flows as unknown as Record<string, Record<string, Copy>>;
const products = (locale: string) => ROUTES.filter((r) => r.collection === 'products' && r.locale === locale).map((r) => ({ path: rel(r.path), slug: r.record.translations[locale].slug as string }));
const written = (locale: string) => products(locale).filter((p) => DATA[p.slug]);
const copyOf = (slug: string, locale: string) => pick(DATA[slug], locale) as Copy;
// Both options have two steps here, so the tests reach every kind of step.
const sample = (locale: string) => {
  const all = written(locale);
  const found = all.find((p) => DATA[p.slug]['tr-TR'].flow.choice.options.every((o) => o.steps.length === 2)) ?? all[0];
  return { ...found, copy: copyOf(found.slug, locale) };
};

const SECTIONS = ['flow-who', 'flow-compare', 'flow-title', 'flow-features', 'flow-limits'];
const flowOf = (page: Page) => page.locator('[data-flow]');
const shown = (flow: Locator) => flow.locator('[data-step]:not([inert]):not([inert] *)');
const settled = (page: Page) => page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.timeline instanceof DocumentTimeline && a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined))).then(() => undefined));
/** The place of the moving ground against the cell of the chosen option, in CSS px. */
const thumbOff = (flow: Locator) => flow.evaluate((el) => {
  const a = el.querySelector('[data-thumb]')!.getBoundingClientRect();
  const b = el.querySelector('input:checked')!.closest('label')!.getBoundingClientRect();
  return Math.max(...(['x', 'y', 'width', 'height'] as const).map((k) => Math.abs(a[k] - b[k])));
});

for (const locale of LOCALE_CODES) {
  test(`the sections follow the page head in order, ${locale}`, async ({ page }) => {
    const { path, copy } = sample(locale);
    await open(page, path);
    const ids = await page.locator('.product-detail > section, .product-detail > header').evaluateAll((els) => els.map((el) => el.getAttribute('aria-labelledby') ?? el.tagName));
    expect(ids.slice(0, 6)).toEqual(['HEADER', ...SECTIONS]);
    for (const id of SECTIONS) await expect(page.locator(`h2#${id}`)).toHaveText(/^[^?;:·–—→]+$/);
    const main = page.locator('.product-detail');
    for (const text of [copy.what, ...copy.who.flatMap((w) => [w.role, w.gain]), ...copy.features.flatMap((f) => [f.title, f.text]), ...copy.limits, copy.flow.title, copy.flow.story]) {
      await expect(main.getByText(text, { exact: true }).first()).toBeVisible();
    }
    // Today and with the product: the same moment stands in one pair, in that order.
    const pairs = page.locator('[aria-labelledby="flow-compare"] li');
    await expect(pairs).toHaveCount(copy.before.length);
    for (const [i, line] of copy.before.entries()) await expect(pairs.nth(i)).toContainText(new RegExp(`${escape(line)}[\\s\\S]*${escape(copy.after[i])}`));
  });
}
function escape(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('next and back show one step at a time and keep the buttons in place', async ({ page }) => {
  for (const width of [320, 1366]) {
    await page.setViewportSize({ width, height: 900 });
    const { path, copy } = sample('tr-TR');
    await open(page, path);
    const flow = flowOf(page);
    const [back, next] = [flow.locator('[data-back]'), flow.locator('[data-next]')];
    const total = copy.flow.steps.length + 2;
    const place = () => flow.locator('button').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return [r.x, r.y + scrollY, r.width, r.height].map(Math.round); }));
    const height = () => flow.evaluate((el) => Math.round(el.getBoundingClientRect().height));
    const [spot, size] = [await place(), await height()];
    await expect(back).toHaveAttribute('aria-disabled', 'true');
    await expect(back).toBeVisible();
    for (const [i, step] of copy.flow.steps.entries()) {
      await expect(shown(flow)).toHaveCount(1);
      await expect(shown(flow)).toContainText(step.who);
      await expect(shown(flow)).toContainText(step.does);
      await expect(shown(flow)).toContainText(step.screen.title);
      await expect(flow.locator('[data-count]')).toHaveText(`Adım ${i + 1}, toplam ${total}`);
      await next.click();
    }
    await expect(shown(flow)).toHaveCount(0);
    await expect(flow.getByRole('radio')).toHaveCount(2);
    expect(await place()).toEqual(spot);
    expect(await height()).toBe(size);
    await back.click();
    await expect(shown(flow)).toContainText(copy.flow.steps.at(-1)!.does);
    expect(await place()).toEqual(spot);
  }
});

test('a changed row is marked in words, with the value it had before', async ({ page }) => {
  const { path, copy } = sample('tr-TR');
  await open(page, path);
  const flow = flowOf(page);
  const check = async (before: Step | null, now: Step) => {
    const old = new Map((before?.screen.rows ?? []).map((r) => [r[0], r]));
    for (const [i, [label, value, state]] of now.screen.rows.entries()) {
      const row = shown(flow).locator('[data-row]').nth(i);
      await expect(row.locator('dt')).toHaveText(label);
      await expect(row).toContainText(value);
      // The state is told by a sign and a word as well as by colour.
      await expect(row.locator('[data-state]')).toHaveCount(state === 'plain' ? 0 : 1);
      if (state !== 'plain') {
        await expect(row.locator('[data-state]')).toHaveText({ ok: 'Tamam', wait: 'Bekliyor', stop: 'Sorun var' }[state]!);
        await expect(row.locator('[data-state] svg')).toBeVisible();
      }
      const was = old.get(label);
      const changed = !!was && (was[1] !== value || (was[2] !== state && state !== 'plain'));
      await expect(row.getByText('Değişti', { exact: true })).toHaveCount(changed ? 1 : 0);
      await expect(row.getByText(/^Önce: /)).toHaveCount(changed && was![1] !== value ? 1 : 0);
      if (changed && was![1] !== value) await expect(row.getByText(/^Önce: /)).toHaveText(`Önce: ${was![1]}`);
    }
  };
  let last: Step | null = null;
  for (const step of copy.flow.steps) {
    await check(last, step);
    last = step;
    await flow.locator('[data-next]').click();
  }
  for (const [i, option] of copy.flow.choice.options.entries()) {
    await flow.locator('label').nth(i).click();
    await check(last, option.steps[0]);
    if (!option.steps[1]) continue;
    await flow.locator('[data-next]').click();
    await check(option.steps[0], option.steps[1]);
  }
});

test('the decision waits for a choice, the other option can be tried, and the example starts again', async ({ page }) => {
  const { path, copy } = sample('en-GB');
  await open(page, path);
  const flow = flowOf(page);
  const next = flow.locator('[data-next]');
  const { title, options } = copy.flow.choice;
  for (const _ of copy.flow.steps) await next.click();
  await expect(flow.getByRole('radiogroup', { name: title })).toBeVisible();
  await expect(flow.locator('[data-empty]')).toHaveText('Choose one option. The result appears here.');
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(flow.locator('input:checked')).toHaveCount(0);
  await next.click({ force: true });
  await expect(shown(flow)).toHaveCount(0);

  await flow.locator('label').nth(1).click();
  await expect(shown(flow)).toContainText(options[1].steps[0].does);
  await expect(flow.locator('[data-empty]')).toBeHidden();
  await next.click();
  await expect(shown(flow)).toContainText(options[1].steps[1].does);
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await expect(shown(flow)).toContainText('You can try the other option as well.');
  // Straight from the end of one option to the start of the other.
  await flow.locator('label').nth(0).click();
  await expect(shown(flow)).toContainText(options[0].steps[0].does);
  await expect(next).toHaveAttribute('aria-disabled', 'false');

  await flow.getByRole('button', { name: 'Start again' }).click();
  await expect(shown(flow)).toContainText(copy.flow.steps[0].does);
  for (const _ of copy.flow.steps) await next.click();
  await expect(flow.locator('input:checked')).toHaveCount(0);
});

for (const width of [320, 1366]) {
  test(`the chosen ground appears in place, then slides to the other cell at ${width} px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize({ width, height: 900 });
    const { path, copy } = sample('de-DE');
    await open(page, path);
    const flow = flowOf(page);
    for (const _ of copy.flow.steps) await flow.locator('[data-next]').click();
    await settled(page);
    expect(await pageOverflow(page), 'steps waiting beside the cell').toBeLessThanOrEqual(0);
    const cells = await flow.locator('label').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round); }));
    expect(cells[0].slice(2)).toEqual(cells[1].slice(2));
    expect(cells[0][width === 320 ? 0 : 1], 'stacked on a phone, side by side on a wide screen').toBe(cells[1][width === 320 ? 0 : 1]);
    // The first choice: no movement from the other cell.
    await flow.locator('label').nth(1).click();
    expect(await thumbOff(flow)).toBeLessThanOrEqual(1);
    await settled(page);
    const moves = await flow.locator('label').nth(0).evaluate(async (label) => {
      (label as HTMLElement).click();
      await new Promise((done) => requestAnimationFrame(done));
      const thumb = label.closest('[data-flow]')!.querySelector('[data-thumb]')!;
      return thumb.getAnimations().map((a) => ({ property: (a as CSSTransition).transitionProperty, ms: a.effect!.getTiming().duration, easing: a.effect!.getTiming().easing }));
    });
    expect(moves).toEqual([{ property: 'transform', ms: 260, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }]);
    await settled(page);
    expect(await thumbOff(flow)).toBeLessThanOrEqual(1);
    await flow.locator('label').nth(1).click();
    await settled(page);
    expect(await thumbOff(flow)).toBeLessThanOrEqual(1);
  });
}

test('reduced motion: steps and the chosen ground change without movement', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const { path, copy } = sample('tr-TR');
  await open(page, path);
  const flow = flowOf(page);
  for (const _ of copy.flow.steps) await flow.locator('[data-next]').click();
  for (const i of [0, 1, 0]) await flow.locator('label').nth(i).click();
  const long = await flow.evaluate((el) => [el, ...el.querySelectorAll('*')].flatMap((n) => {
    const s = getComputedStyle(n);
    return `${s.transitionDuration},${s.animationDuration}`.split(',').map((d) => parseFloat(d) * (d.trim().endsWith('ms') ? 1 : 1000));
  }).filter((ms) => ms > 1));
  expect(long).toEqual([]);
  expect(await thumbOff(flow)).toBeLessThanOrEqual(1);
});

test('the whole example works with the keyboard alone and the focus stays on the control', async ({ page, browserName }) => {
  const keys = tabKeys(browserName);
  const { path, copy } = sample('tr-TR');
  await open(page, path);
  const flow = flowOf(page);
  const next = flow.locator('[data-next]');
  const fine = async () => expect(await focusIndicatorProblem(page)).toBe('');
  await flow.locator('[data-back]').focus();
  await page.keyboard.press(keys.next);
  await expect(next).toBeFocused();
  await fine();
  for (const _ of copy.flow.steps) {
    await page.keyboard.press('Enter');
    await expect(next).toBeFocused();
  }
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await fine();
  await page.keyboard.press(keys.next);
  await expect(flow.locator('[data-restart]')).toBeFocused();
  await page.keyboard.press(keys.next);
  const radios = flow.getByRole('radio');
  await expect(radios.first()).toBeFocused();
  await fine();
  await page.keyboard.press('Space');
  await expect(radios.first()).toBeChecked();
  await expect(shown(flow)).toContainText(copy.flow.choice.options[0].steps[0].does);
  await fine();
  // At the edge of the cell the light bar would run into the light frame: a strip of the ground keeps it apart.
  await settled(page);
  const [bar, ground, surface] = await flow.evaluate((el) => [getComputedStyle(el.querySelector('label:has(input:checked)')!).boxShadow, getComputedStyle(el.querySelector('[data-thumb]')!).backgroundColor, getComputedStyle(el.querySelector('label:has(input:checked)')!).color]);
  expect(bar).toBe(`${ground} 0px -3px 0px 0px inset, ${surface} 0px -6px 0px 0px inset`);
  await page.keyboard.press('ArrowDown');
  await expect(radios.nth(1)).toBeFocused();
  await expect(radios.nth(1)).toBeChecked();
  await expect(shown(flow)).toContainText(copy.flow.choice.options[1].steps[0].does);
  await fine();
  await page.keyboard.press(keys.prev);
  await page.keyboard.press(keys.prev);
  await expect(next).toBeFocused();
  await page.keyboard.press('Space');
  await expect(shown(flow)).toContainText(copy.flow.choice.options[1].steps.at(-1)!.does);
  await page.keyboard.press(keys.next);
  await page.keyboard.press('Enter');
  await expect(flow.locator('[data-restart]')).toBeFocused();
  await expect(shown(flow)).toContainText(copy.flow.steps[0].does);
});

test('one status line tells each step once', async ({ page }) => {
  const { path, copy } = sample('tr-TR');
  await open(page, path);
  const flow = flowOf(page);
  const status = flow.getByRole('status');
  await expect(status).toHaveCount(1);
  await expect(status).toHaveText('');
  const total = copy.flow.steps.length + 2;
  for (const [i, step] of copy.flow.steps.entries()) {
    if (i > 0) await expect(status).toHaveText(new RegExp(`^Adım ${i + 1}, toplam ${total}\\. ${escape(step.who)}\\. ${escape(step.does)}`));
    await flow.locator('[data-next]').click();
  }
  await expect(status).toHaveText(`Adım ${total - 1}, toplam ${total}. ${copy.flow.choice.title}. Bir seçenek seçin. Sonuç burada görünür.`);
  await flow.locator('label').nth(0).click();
  await expect(status).toContainText(copy.flow.choice.options[0].steps[0].does);
  const ending = 'Örnek burada bitti. Öbür seçeneği de deneyebilirsiniz.';
  for (const step of copy.flow.choice.options[0].steps.slice(1)) {
    await expect(status).not.toContainText(ending);
    await flow.locator('[data-next]').click();
    await expect(status).toContainText(step.does);
  }
  await expect(status).toContainText(ending);
});

test('without JavaScript every step and both results are plain text and no dead button shows', async ({ browser }) => {
  for (const locale of LOCALE_CODES) {
    const { path, copy } = sample(locale);
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto(path);
    const flow = flowOf(page);
    await expect(flow.locator('button:visible, input:visible')).toHaveCount(0);
    const text = await flow.innerText();
    let at = -1;
    const { steps, choice } = copy.flow;
    for (const part of [...steps.map((s) => s.does), choice.title, ...choice.options.flatMap((o) => [o.label, ...o.steps.map((s) => s.does)])]) {
      const found = text.indexOf(part, at + 1);
      expect(found, `${locale}: "${part}" in order`).toBeGreaterThan(at);
      at = found;
    }
    for (const step of [...steps, ...choice.options.flatMap((o) => o.steps)]) for (const [label, value] of step.screen.rows) expect(text).toContain(`${label}\n`.trim()), expect(text).toContain(value);
    await context.close();
  }
});

test('a product without a workflow keeps its page as it was', async ({ page }) => {
  const without = products('tr-TR').filter((p) => !DATA[p.slug]);
  test.skip(without.length === 0, 'every product has a workflow');
  await open(page, without[0].path);
  await expect(flowOf(page)).toHaveCount(0);
  for (const id of SECTIONS) await expect(page.locator(`#${id}`)).toHaveCount(0);
  await expect(page.locator('.product-detail > header + section')).toHaveAttribute('aria-labelledby', 'example');
});

// Every written workflow, in the language with the longest words: 320 px with normal and with 200 % text.
test('no workflow pushes the page sideways or shows small text at 320 px', async ({ page, browserName }) => {
  const list = written('de-DE');
  test.setTimeout(90_000 + list.length * 4_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 320, height: 700 });
  const problems: string[] = [];
  for (const { path, slug } of list) {
    await open(page, path);
    const flow = flowOf(page);
    for (const size of ['', '200%']) {
      await page.evaluate((value) => { document.documentElement.style.fontSize = value; (window as any).checkHyphenation?.(); }, size);
      await flow.locator('[data-restart]').click({ force: true });
      const look = async (where: string) => {
        if ((await pageOverflow(page)) > 0) problems.push(`${path} ${size} ${where}: page overflow`);
        const wide = await flow.evaluate((el) => Array.from(el.querySelectorAll<HTMLElement>('*')).filter((n) => !n.closest('svg, .sr-only, [inert]') && n.clientWidth > 1 && n.scrollWidth > n.clientWidth + 1).map((n) => `${n.tagName}.${n.classList[0]}`));
        // Large text keeps short words whole. Chromium hyphenates from twelve characters on, WebKit from ten (five on each side).
        const split = size && await page.evaluate(([ids, most]) => {
          const out: string[] = [];
          for (const id of ids) {
            const walker = document.createTreeWalker(document.querySelector(`[aria-labelledby="${id}"]`)!, NodeFilter.SHOW_TEXT);
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (node.parentElement!.closest('script, .sr-only, [inert]') || getComputedStyle(node.parentElement!).visibility === 'hidden') continue;
              for (const m of node.textContent!.matchAll(/[^\s-]+/g)) {
                if (m[0].length > most) continue;
                const range = document.createRange();
                range.setStart(node, m.index);
                range.setEnd(node, m.index + m[0].length);
                if (new Set(Array.from(range.getClientRects(), (r) => Math.round(r.top))).size > 1) out.push(m[0]);
              }
            }
          }
          return out;
        }, [where === 'step 1' ? SECTIONS : ['flow-title'], browserName === 'webkit' ? 9 : 11] as const);
        if (split && split.length) problems.push(`${path} ${size} ${where}: split ${split.join(', ')}`);
        if (wide.length) problems.push(`${path} ${size} ${where}: ${wide.join(', ')}`);
      };
      for (const i of DATA[slug]['de-DE'].flow.steps.keys()) {
        await look(`step ${i + 1}`);
        await flow.locator('[data-next]').click();
      }
      for (const i of [0, 1]) {
        await flow.locator('label').nth(i).click();
        await look(`option ${i + 1}`);
        await flow.locator('[data-next]').click({ force: true });
        await look(`end of option ${i + 1}`);
      }
      if (!size) problems.push(...(await smallText(page)).map((t) => `${path}: ${t}`));
    }
  }
  expect(problems).toEqual([]);
});

for (const scheme of ['light', 'dark'] as const) {
  test(`every state passes axe in ${scheme}`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const { path, copy } = sample('tr-TR');
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, path);
      const flow = flowOf(page);
      const check = async (where: string) => {
        await settled(page);
        const { violations } = await new AxeBuilder({ page }).include('.product-detail').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`), `${where} at ${width}`).toEqual([]);
      };
      await check('start');
      for (const _ of copy.flow.steps) await flow.locator('[data-next]').click();
      await check('decision');
      for (const i of [0, 1]) {
        await flow.locator('label').nth(i).click();
        await check(`option ${i + 1}`);
      }
      await flow.locator('[data-next]').click();
      await check('end');
    }
  });
}

test('with forced colours the chosen option still stands out', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'forced colours are emulated in Chromium only');
  await page.emulateMedia({ forcedColors: 'active' });
  const { path, copy } = sample('tr-TR');
  await open(page, path);
  const flow = flowOf(page);
  for (const _ of copy.flow.steps) await flow.locator('[data-next]').click();
  await flow.locator('label').nth(0).click();
  await settled(page);
  const [thumb, ground] = await flow.evaluate((el) => [getComputedStyle(el.querySelector('[data-thumb]')!).backgroundColor, getComputedStyle(document.body).backgroundColor]);
  expect(thumb).not.toBe(ground);
  // The bar is a shadow, which forced colours remove: the option carries the outline of its hidden radio button.
  await flow.locator('[data-restart]').focus();
  await page.keyboard.press('Tab');
  await expect(flow.locator('input:checked')).toBeFocused();
  expect(await flow.locator('label:has(input:checked)').evaluate((el) => [getComputedStyle(el).outlineStyle, getComputedStyle(el).outlineWidth])).toEqual(['solid', '2px']);
});

for (const locale of LOCALE_CODES) {
  test(`corecore: the same person may approve leave in one company and not in the other, ${locale}`, async ({ page }) => {
    const copy = pick(corecoreFlow, locale);
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 900 });
      await open(page, pathOf('portfolio', 'corecore', locale));
      const flow = flowOf(page);
      for (const _ of copy.steps) await flow.locator('[data-next]').click();
      for (const [i, option] of copy.choice.options.entries()) {
        await flow.locator('label').nth(i).click();
        const [, [label, value]] = option.steps[0].screen.rows;
        const row = shown(flow).locator('[data-row]').nth(1);
        await expect(row.locator('dt')).toHaveText(label);
        await expect(row).toContainText(value);
        // A refusal is the product at work, not a fault: it carries no warning.
        await expect(row.locator('[data-state]')).toHaveCount(i ? 0 : 1);
      }
    }
  });
}
