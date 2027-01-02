// The founder form (src/components/FounderDraft.astro): short steps that follow the sector, the topic and the stage.
// The rules alone are tested in tests/founder-flow.test.mjs; here the page has to show what they say.
import { expect, test, type Page } from '@playwright/test';
import { focusIndicatorProblem, open, overlappingControls, pageOverflow, pathOf, smallText, tabKeys } from './helpers';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { FOCUS_AXES } from '../src/lib/focus-registry.mjs';
import { FIELDS, SECTORS } from '../src/data/founder-questions.mjs';
import { flow } from '../src/lib/founder-flow.mjs';

const PAGE = pathOf('pages', 'founders', 'tr-TR');
const form = (page: Page) => page.locator('#founder-draft');
const step = (page: Page, id: string) => page.locator(`.step[data-step="${id}"]`);
const question = (page: Page, id: string) => page.locator(`#ask-${id}`);
const next = (page: Page) => page.locator('[data-next]').click();
const choose = (page: Page, id: string, value: string) => question(page, id).locator(`.choice:has(input[value="${value}"])`).click();
const write = (page: Page, id: string, text: string) => page.locator(`#q-${id}`).fill(text);
const shown = (page: Page) => page.locator('.step:not([inert]) [id^="ask-"]:visible').evaluateAll((list) => list.map((el) => el.id.slice(4)));
async function arrive(page: Page, id: string) {
  await expect(step(page, id)).toBeVisible();
  await expect(page.locator('.step:visible')).toHaveCount(1);
}

/** From an open page to the summary: an AI processor that is a prototype. */
async function toSummary(page: Page) {
  await choose(page, 'sector', 'compute');
  await choose(page, 'area', 'ai');
  await next(page);
  await choose(page, 'stage', 'prototype');
  await choose(page, 'product', 'device');
  await next(page);
  await write(page, 'problem', 'Kamera şirketleri çok elektrik harcıyor');
  await next(page);
  await write(page, 'tested', 'On gün denedik & ölçtük');
  await choose(page, 'build', 'single');
  await next(page);
  await write(page, 'ai-1', 'Evet, kullanabilir');
  await next(page);
  await write(page, 'name', 'Deneme Girişimi');
  await next(page);
  await arrive(page, 'summary');
}

test.describe('branches', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  for (const [i, areas] of FOCUS_AXES.entries()) for (const area of areas) {
    test(`${area}: each stage shows exactly its own questions`, async ({ page }) => {
      await open(page, PAGE);
      await choose(page, 'sector', SECTORS[i]);
      await choose(page, 'area', area);
      await next(page);
      for (const stage of ['idea', 'prototype', 'trial', 'sales']) {
        await arrive(page, 'stage');
        await choose(page, 'stage', stage);
        const given: Record<string, string> = { sector: SECTORS[i], area, stage };
        if (await question(page, 'product').isVisible()) {
          await choose(page, 'product', 'both');
          given.product = 'both';
        }
        const plan = flow(FIELDS, given).steps;
        for (const [n, item] of plan.entries()) {
          if (n === 0) continue;
          await arrive(page, item.id);
          await expect(step(page, item.id).locator('[data-count]')).toHaveText(`Adım ${n + 1} / ${plan.length}`);
          expect(await shown(page), `${stage}, ${item.id}`).toEqual(item.fields.map((f: any) => f.id));
          if (item.id === 'problem') await write(page, 'problem', 'Sorun');
          if (n < plan.length - 1) await next(page);
        }
        for (let n = plan.length - 1; n > 1; n -= 1) await page.locator('[data-back]').click();
      }
    });
  }
  test('another field: its own question, and no step about an area', async ({ page }) => {
    await open(page, PAGE);
    await choose(page, 'sector', 'other');
    await expect.poll(() => shown(page)).toEqual(['sector', 'otherField']);
    await next(page);
    await expect(page.locator('.form-errors')).toBeFocused();
    await write(page, 'otherField', 'Tarım');
    await next(page);
    await expect(step(page, 'stage').locator('[data-count]')).toHaveText('Adım 2 / 5');
  });
});

for (const locale of LOCALE_CODES) {
  test(`the draft is complete, addressed and never sent by the page in ${locale}`, async ({ page }) => {
    const sent: string[] = [];
    await open(page, pathOf('pages', 'founders', locale));
    page.on('request', (r) => { if (r.method() !== 'GET' || !r.url().startsWith(new URL(page.url()).origin)) sent.push(r.url()); });
    const address = page.url();
    await toSummary(page);
    const mail = page.locator('#founder-preview [data-mail]');
    const href = (await mail.getAttribute('href'))!;
    expect(href).toMatch(/^mailto:[^?]+@[^?]+\?subject=/);
    const query = new URLSearchParams(href.split('?')[1].replaceAll('+', '%2B'));
    expect(query.get('subject')).toContain('Deneme Girişimi');
    expect(query.get('body')).toContain('On gün denedik & ölçtük');
    await expect(page.locator('#founder-preview')).toContainText('On gün denedik & ölçtük');
    expect(page.url()).toBe(address);
    expect(sent).toEqual([]);
    expect(await page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }))).not.toContain('Deneme');
  });
}

test('a missing answer is marked, listed and reached by its link', async ({ page }) => {
  await open(page, PAGE);
  await next(page);
  const errors = page.locator('.form-errors');
  await expect(errors).toBeFocused();
  await expect(question(page, 'sector')).toHaveAttribute('aria-invalid', 'true');
  await expect(question(page, 'sector').locator('.field-error')).toBeVisible();
  await errors.getByRole('link').click();
  await expect(question(page, 'sector').locator('input').first()).toBeFocused();
  await choose(page, 'sector', 'life');
  await expect(question(page, 'sector')).not.toHaveAttribute('aria-invalid', 'true');
  // The question that has just opened is new, not wrong.
  await expect(question(page, 'area')).toBeVisible();
  await expect(question(page, 'area')).not.toHaveAttribute('aria-invalid', 'true');
  await expect(errors).toBeHidden();
  await next(page);
  await expect(question(page, 'area')).toHaveAttribute('aria-invalid', 'true');
});

test('a link inside the page leaves the form where it is', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  await page.locator('#founder-preview a[href="#sec-stages"]').click();
  await expect(page).toHaveURL(/#sec-stages$/);
  await expect(page.locator('#sec-stages')).toBeInViewport();
  await arrive(page, 'summary');
  await expect(step(page, 'summary').locator('h3')).not.toBeFocused();
  await page.goBack();
  await arrive(page, 'summary');
  await page.goBack();
  await arrive(page, 'next');
});

test('after a change of sector the keyboard still reaches the topics, and the old topic returns with its sector', async ({ page, browserName }) => {
  await open(page, PAGE + '?focus=ai');
  await expect(question(page, 'area').locator('input[value="ai"]')).toBeChecked();
  await choose(page, 'sector', 'energy');
  await page.keyboard.press((tabKeys(browserName) as any).next ?? 'Tab');
  await expect(question(page, 'area').locator('input[value="power"]')).toBeFocused();
  await choose(page, 'area', 'cloud');
  await choose(page, 'sector', 'compute');
  await expect(question(page, 'area').locator('input[value="ai"]')).toBeChecked();
  await choose(page, 'sector', 'energy');
  await expect(question(page, 'area').locator('input[value="cloud"]')).toBeChecked();
});

test('one press on the back button of the form is enough, whatever the history holds', async ({ page }) => {
  await open(page, PAGE + '?focus=ai');
  await expect(question(page, 'area')).toBeVisible();
  await page.evaluate(() => { location.hash = 'main'; });
  await next(page);
  await arrive(page, 'stage');
  await page.locator('[data-back]').click();
  await arrive(page, 'field');
  // An open step is not called wrong because the browser leads to it again.
  await page.goBack();
  await arrive(page, 'stage');
  await expect(page.locator('.form-errors')).toBeHidden();
  await expect(step(page, 'stage').locator('h3')).toBeFocused();
});

test('after a correction that the browser interrupts, the back button still leads one step back', async ({ page }) => {
  await open(page, PAGE + '?focus=software');
  await next(page);
  await choose(page, 'stage', 'prototype');
  await next(page);
  await write(page, 'problem', 'Sorun');
  for (const id of ['proof', 'focus', 'next', 'summary']) { await next(page); await arrive(page, id); }
  await page.locator('[data-part="field"] [data-edit]').click();
  await arrive(page, 'field');
  await choose(page, 'sector', 'compute');
  await page.goBack();
  await expect(page.locator('.form-errors')).toBeFocused();
  await choose(page, 'area', 'ai');
  await next(page);
  await arrive(page, 'stage');
  await page.locator('[data-back]').click();
  await arrive(page, 'field');
});

test('every e-mail link of the last step carries the summary', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  const links = await page.locator('#founder-preview a[href^="mailto:"]').evaluateAll((list) => list.map((el) => (el as HTMLAnchorElement).href));
  expect(links.length).toBe(2);
  for (const href of links) expect(href).toContain('body=');
});

test('an error leaves with the answer, also after going back and forth', async ({ page }) => {
  await open(page, PAGE + '?focus=software');
  await next(page);
  await choose(page, 'stage', 'idea');
  await next(page);
  await next(page);
  await expect(question(page, 'problem').locator('.field-error')).toBeVisible();
  await page.locator('[data-back]').click();
  await arrive(page, 'stage');
  await next(page);
  await arrive(page, 'problem');
  await expect(question(page, 'problem').locator('.field-error')).toBeHidden();
  await expect(page.locator('#q-problem')).not.toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('#q-problem-error')).toBeEmpty();
});

test('the back button of the browser follows the steps and leaves the page after a reload', async ({ page }) => {
  await open(page, pathOf('pages', 'founder_library', 'tr-TR'));
  const before = page.url();
  await open(page, PAGE + '?focus=software');
  await next(page);
  await choose(page, 'stage', 'idea');
  await next(page);
  await arrive(page, 'problem');
  // The button of the form and the button of the browser walk the same way.
  await page.locator('[data-back]').click();
  await arrive(page, 'stage');
  await page.goBack();
  await arrive(page, 'field');
  await page.goForward();
  await arrive(page, 'stage');
  await page.reload();
  await arrive(page, 'field');
  await expect(question(page, 'area')).toBeVisible();
  await page.evaluate(() => history.back());
  await expect(page).toHaveURL(before);
});

test('the browser cannot lead past a required question', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  await page.locator('[data-part="field"] [data-edit]').click();
  await arrive(page, 'field');
  await choose(page, 'sector', 'energy');
  await page.goBack();
  await arrive(page, 'field');
  await expect(question(page, 'area')).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('.form-errors')).toBeFocused();
});

test('a long answer is kept and explained, not cut', async ({ page }) => {
  await open(page, PAGE + '?focus=software');
  await next(page);
  await choose(page, 'stage', 'idea');
  await next(page);
  await write(page, 'problem', 'a'.repeat(520));
  await next(page);
  await expect(page.locator('#q-problem-error')).toContainText('520');
  await expect(page.locator('#q-problem')).toHaveValue('a'.repeat(520));
});

test('going back keeps the answers, with the button and with the browser', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  await page.goBack();
  await arrive(page, 'next');
  await expect(page.locator('#q-name')).toHaveValue('Deneme Girişimi');
  await page.locator('[data-back]').click();
  await arrive(page, 'focus');
  await expect(page.locator('#q-ai-1')).toHaveValue('Evet, kullanabilir');
  await expect(step(page, 'focus').locator('h3')).toBeFocused();
});

test('after a change of branch the old answers stay out of the summary and return with the branch', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  await page.locator('[data-part="field"] [data-edit]').click();
  await arrive(page, 'field');
  await choose(page, 'sector', 'energy');
  await expect(page.locator('[data-note]')).toContainText('özete girmez');
  await choose(page, 'area', 'cloud');
  // Only the step with new questions is shown again, then the summary.
  await next(page);
  await arrive(page, 'focus');
  await expect.poll(() => shown(page)).toEqual(['cloud-1', 'cloud-2']);
  await next(page);
  await arrive(page, 'summary');
  const summary = page.locator('#founder-preview');
  await expect(summary.locator('dl', { hasText: 'Evet, kullanabilir' })).toHaveCount(0);
  await expect(summary).toContainText('Bulut bilişim');
  await expect(page.locator('[data-note]')).toContainText('özete girmez');
  expect(decodeURIComponent((await page.locator('[data-mail]').getAttribute('href'))!)).not.toMatch(/Evet, kullanabilir|Yalnız tek örnek/);
  await page.locator('[data-part="field"] [data-edit]').click();
  await choose(page, 'sector', 'compute');
  await choose(page, 'area', 'ai');
  await expect(page.locator('[data-note]')).toBeEmpty();
  await next(page);
  await arrive(page, 'summary');
  await expect(summary).toContainText('Evet, kullanabilir');
});

test('each edit button opens its own step and the way back leads to the summary', async ({ page }) => {
  await open(page, PAGE);
  await toSummary(page);
  for (const id of ['field', 'stage', 'problem', 'proof', 'focus', 'next']) {
    await page.locator(`[data-part="${id}"] [data-edit]`).click();
    await arrive(page, id);
    await expect(page.locator('[data-next]')).toHaveText('Özeti görün');
    await next(page);
    await arrive(page, 'summary');
  }
});

test('the summary can be copied, also without access to the clipboard', async ({ page }) => {
  await page.addInitScript(() => {
    (window as any).copied = [];
    Object.defineProperty(navigator, 'clipboard', { value: { writeText: async (text: string) => { if ((window as any).deny) throw new Error('denied'); (window as any).copied.push(text); } } });
    document.execCommand = () => false;
  });
  await open(page, PAGE);
  await toSummary(page);
  await page.locator('[data-copy]').click();
  await expect(page.locator('[data-status]')).toContainText('kopyalandı');
  expect((await page.evaluate(() => (window as any).copied))[0]).toContain('On gün denedik & ölçtük');
  await page.evaluate(() => { (window as any).deny = true; });
  await page.locator('[data-copy]').click();
  await expect(page.locator('[data-status]')).toContainText('kopyalanamadı');
  const text = page.locator('#draft-body');
  await expect(text).toBeFocused();
  expect(await text.evaluate((el: HTMLTextAreaElement) => el.value.slice(el.selectionStart, el.selectionEnd) === el.value && el.value.length > 0)).toBe(true);
});

test('an investment area page opens the form with its sector and topic chosen', async ({ page }) => {
  await open(page, 'tr/yatirim-alanlari/yapay-zeka-islemcileri');
  await page.locator('main a[href$="?focus=ai"]').first().click();
  await expect(question(page, 'sector').locator('input[value="compute"]')).toBeChecked();
  await expect(question(page, 'area').locator('input[value="ai"]')).toBeChecked();
  await next(page);
  await arrive(page, 'stage');
  for (const bad of ['?focus=yok', '?focus=other', '?focus=%22%5D']) {
    await open(page, PAGE + bad);
    await expect(form(page)).toBeVisible();
    await expect(form(page).locator('input:checked')).toHaveCount(0);
  }
});

test('without JavaScript the questions and the address are readable', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(PAGE);
  await expect(form(page)).toBeHidden();
  const plain = page.locator('.plain');
  await expect(plain).toContainText('Kimin hangi sorununu çözüyorsunuz?');
  await expect(plain).toContainText('Hangi konuda çalışıyorsunuz?');
  await expect(plain).toContainText('Ürününüzün izin durumu nedir?');
  await expect(plain).toContainText('Bir vardiyada kaç sağlam parça çıkıyor?');
  await expect(page.locator('.founder a[href^="mailto:"]:visible').first()).toBeVisible();
  await context.close();
});

test('if the rest of the form does not load, the founder is told and can try again', async ({ page }) => {
  await page.route(/founder-form/, (route) => route.abort());
  await open(page, PAGE);
  await next(page);
  await expect(page.locator('[data-trouble]')).toContainText('yüklenemedi');
  await page.unroute(/founder-form/);
  await choose(page, 'sector', 'life');
  await expect(question(page, 'area')).toBeVisible();
  await expect(page.locator('[data-trouble]')).toBeEmpty();
});

test('a reader who does not touch the form does not download its steps', async ({ page }) => {
  const files: string[] = [];
  page.on('request', (r) => { if (/founder-(form|flow)/.test(r.url())) files.push(r.url()); });
  await open(page, PAGE);
  expect(files).toEqual([]);
  await choose(page, 'sector', 'life');
  await expect(question(page, 'area')).toBeVisible();
  expect(files.length).toBe(2);
});

test('the keyboard alone leads through the form, with a visible mark and no ring', async ({ page, browserName }) => {
  await open(page, PAGE);
  const { next: tab } = tabKeys(browserName) as any;
  await question(page, 'sector').locator('input').first().focus();
  await page.keyboard.press(tab ?? 'Tab');
  await question(page, 'sector').locator('input').first().focus();
  await page.keyboard.press('Space');
  await expect(question(page, 'area')).toBeVisible();
  await question(page, 'area').locator('input[value="ai"]').focus();
  await page.keyboard.press('ArrowDown');
  await expect(question(page, 'area').locator('input[value="chips"]')).toBeChecked();
  await page.keyboard.press('Enter');
  await arrive(page, 'stage');
  await expect(step(page, 'stage').locator('h3')).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBeFalsy();
});

test('steps move forwards and backwards on the contract curve, and not with reduced motion', async ({ page }) => {
  await open(page, PAGE + '?focus=ai');
  await expect(question(page, 'area')).toBeVisible();
  const runs = () => page.evaluate(() => [...document.querySelectorAll('.step')].flatMap((el) => el.getAnimations()).map((a) => {
    const el = (a.effect as KeyframeEffect).target as HTMLElement;
    const style = getComputedStyle(el);
    return [el.dataset.move, style.animationTimingFunction, parseFloat(style.animationDuration) > 0, style.getPropertyValue('--step-shift').includes('-1')];
  }));
  const press = (button: string) => page.evaluate((query) => (document.querySelector(query) as HTMLElement).click(), button);
  const curve = 'cubic-bezier(0.65, 0, 0.35, 1)';
  await press('[data-next]');
  expect(await runs()).toEqual([['out', curve, true, true], ['in', curve, true, false]]);
  await press('[data-back]');
  expect(await runs()).toEqual([['in-back', curve, true, true], ['out-back', curve, true, false]]);
  await arrive(page, 'field');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await press('[data-next]');
  expect(await runs()).toEqual([]);
  await arrive(page, 'stage');
});

for (const locale of LOCALE_CODES) {
  test(`every step fits at 320 px, also with 200 % text, in ${locale}`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, pathOf('pages', 'founders', locale));
    for (const scale of ['100%', '200%']) {
      await page.evaluate((value) => { document.documentElement.style.fontSize = value; }, scale);
      const fits = async (where: string) => {
        expect(await pageOverflow(page), `${where} ${scale}`).toBeLessThanOrEqual(0);
        expect(await overlappingControls(page), `${where} ${scale}`).toEqual([]);
        expect(await smallText(page), `${where} ${scale}`).toEqual([]);
      };
      if (scale === '100%') {
        await next(page);
        await fits('errors');
        await choose(page, 'sector', 'life');
        await choose(page, 'area', 'biotech');
        await fits('field');
        await next(page);
        await choose(page, 'stage', 'sales');
        await next(page);
        await write(page, 'problem', 'Langeswortohneleerzeichen'.repeat(4));
        for (const id of ['proof', 'focus', 'next', 'summary']) {
          await next(page);
          await arrive(page, id);
          await fits(id);
        }
      } else {
        await fits('summary');
        for (const id of ['field', 'stage', 'problem', 'proof', 'focus', 'next']) {
          await page.locator(`[data-part="${id}"] [data-edit]`).click();
          await arrive(page, id);
          await fits(id);
          await next(page);
        }
      }
    }
  });
}
