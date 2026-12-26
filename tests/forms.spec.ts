// Forms are complete but, while no endpoint is configured (demo mode), they never send data:
// fields have no name, and a valid submit only opens the thank-you page of the same language.
import { expect, test } from '@playwright/test';
import { company } from '../src/site.config.mjs';
import { FORM_SHOWN, focusIndicatorProblem, open, pathOf, tabKeys } from './helpers';

// No page shows a form while the endpoint is empty (src/components/Sections.astro).
test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');

let KEYS = tabKeys('chromium');
test.beforeEach(({ browserName }) => {
  KEYS = tabKeys(browserName);
});

const DEMO = !company.contact_channels.form_endpoint;
const THANKS = { de: 'de/danke', 'en-gb': 'en-gb/thank-you', tr: 'tr/tesekkurler' } as const;
const COMBO = '#form-contact [role="combobox"]';

test.describe('contact form', () => {
  test.skip(!DEMO, 'these checks describe demo mode');

  test('fields have no name and the form leads to the thank-you page', async ({ page }) => {
    for (const [prefix, path] of [['de', 'de/kontakt'], ['en-gb', 'en-gb/contact'], ['tr', 'tr/iletisim']] as const) {
      await open(page, path);
      const form = page.locator('form#form-contact');
      await expect(form).toHaveAttribute('method', 'get');
      expect(await form.getAttribute('action')).toMatch(new RegExp(`/${THANKS[prefix]}$`));
      const named = await form.evaluate((f: HTMLFormElement) => Array.from(f.elements).filter((e: any) => e.name).map((e: any) => e.name));
      expect(named, `submittable names in ${path}`).toEqual([]);
    }
  });

  test('intent and context come from the query; fields follow the intent', async ({ page }) => {
    await open(page, 'de/kontakt?intent=partnership&company_id=corecore&report_id=nicht-vorhanden');
    await expect(page.locator('input[data-field="intent"][value="partnership"]')).toBeChecked();
    await expect(page.locator(COMBO).first()).toContainText('Partnerschaft');
    const context = page.locator('[data-context]');
    await expect(context).toBeVisible();
    await expect(context).toContainText('Partnerschaft');
    await expect(context).toContainText('corecore');
    // Unknown ids are ignored, never echoed.
    await expect(context).not.toContainText('nicht-vorhanden');
    await expect(page.locator('[data-field-box="partner_type"]')).toBeVisible();
    await expect(page.locator('[data-field-box="publication"]')).toBeHidden();
    await page.locator(COMBO).first().click();
    await page.getByRole('option', { name: 'Presse', exact: true }).click();
    await expect(page.locator('[data-field-box="publication"]')).toBeVisible();
    await expect(page.locator('[data-field-box="partner_type"]')).toBeHidden();
  });

  test('errors are announced, linked and focusable; a valid form sends nothing', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', (r) => requests.push(`${r.method()} ${r.url()}`));
    await open(page, 'en-gb/contact?intent=general');
    requests.length = 0;
    await page.getByRole('button', { name: 'Send message' }).click();
    const summary = page.locator('.form-errors');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(summary.locator('.form-errors-title')).toHaveText(/Please check \d entries:/);
    const name = page.locator('#form-contact-name');
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    const describedBy = (await name.getAttribute('aria-describedby')) ?? '';
    expect(describedBy).toContain('form-contact-name-error');
    await expect(page.locator('#form-contact-name-error')).toHaveText('Please fill in this field.');
    await summary.locator('a').first().click();
    await expect(page.locator('#form-contact-name')).toBeFocused();

    await page.fill('#form-contact-name', 'Erika Mustermann');
    await page.fill('#form-contact-email', 'not-an-address');
    await page.fill('#form-contact-message', 'Hello');
    await page.check('#form-contact-privacy');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.locator('#form-contact-email-error')).toContainText('valid e-mail address');

    await page.fill('#form-contact-email', 'erika@example.com');
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page).toHaveURL(/\/en-gb\/thank-you$/);
    // Only the thank-you page itself was requested: no POST, nothing in the query.
    expect(requests.filter((r) => r.startsWith('POST'))).toEqual([]);
    expect(requests.some((r) => r.includes('erika') || r.includes('Mustermann'))).toBe(false);
  });

  test('a founder enquiry needs the venture name, which appears only for that intent', async ({ page }) => {
    await open(page, 'tr/iletisim?intent=founder');
    const venture = page.locator('[data-field-box="venture"]');
    await expect(venture).toBeVisible();
    await page.fill('#form-contact-name', 'Ayşe Örnek');
    await page.fill('#form-contact-email', 'ayse@example.com');
    await page.fill('#form-contact-message', 'Merhaba');
    await page.check('#form-contact-privacy');
    await page.getByRole('button', { name: 'Mesajı gönder' }).click();
    await expect(page.locator('#form-contact-venture')).toHaveAttribute('aria-invalid', 'true');
    await expect(page).toHaveURL(/\/tr\/iletisim\?intent=founder$/);
  });

  test('keyboard: the intent combobox and the submit button show the focus bar', async ({ page }) => {
    await open(page, 'tr/iletisim');
    const combo = page.locator(COMBO).first();
    await combo.focus();
    await page.keyboard.press(KEYS.next);
    await page.keyboard.press(KEYS.prev);
    await expect(combo).toBeFocused();
    expect(await focusIndicatorProblem(page)).toBe('');
    await page.keyboard.press('ArrowDown');
    await expect(combo).toHaveAttribute('aria-expanded', 'true');
    expect(await focusIndicatorProblem(page), 'focus bar while the list is open').toBe('');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(combo).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('input[data-field="intent"]:checked')).toHaveCount(1);
    await page.locator('#form-contact button[type="submit"]').focus();
    await page.keyboard.press(KEYS.prev);
    await page.keyboard.press(KEYS.next);
    expect(await focusIndicatorProblem(page)).toBe('');
  });
});

test('the application form on a job ad follows the same demo rule', async ({ page }) => {
  test.skip(!DEMO, 'demo mode only');
  for (const [locale, thanks] of [['de-DE', THANKS.de], ['en-GB', THANKS['en-gb']], ['tr-TR', THANKS.tr]] as const) {
    const path = pathOf('jobs', 'investment-manager', locale);
    await open(page, path);
    const form = page.locator('form#form-application');
    await expect(form).toHaveCount(1);
    expect(await form.getAttribute('action')).toMatch(new RegExp(`/${thanks}$`));
    const named = await form.evaluate((f: HTMLFormElement) => Array.from(f.elements).filter((e: any) => e.name).map((e: any) => e.name));
    expect(named, path).toEqual([]);
    // The start date choice is a combobox too.
    await expect(form.locator('[role="combobox"]')).toHaveCount(1);
  }
});

// TUR4 section 9: a field never has the page or card colour (it would look like a hole), its border
// reaches 3:1 against field, page and card, and each state has its own surface.
test('form fields have their own surface in light and dark, with a 3:1 border', async ({ page }) => {
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme });
    await open(page, 'de/kontakt');
    // Surfaces change with a short transition; read them settled (scroll-driven ones never finish).
    await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => !('ScrollTimeline' in window && a.timeline instanceof (window as any).ScrollTimeline)).map((a) => a.finished.catch(() => undefined))));
    const c = await page.evaluate(() => {
      const probe = (css: string) => {
        const el = document.createElement('div');
        el.style.background = css;
        document.body.appendChild(el);
        const v = getComputedStyle(el).backgroundColor;
        el.remove();
        return v;
      };
      const bg = (q: string) => getComputedStyle(document.querySelector(q)!).backgroundColor;
      const border = (q: string) => getComputedStyle(document.querySelector(q)!).borderTopColor;
      return {
        page: getComputedStyle(document.body).backgroundColor,
        card: probe('var(--c-surface)'),
        field: probe('var(--c-field)'),
        states: ['--c-field-hover', '--c-field-focus', '--c-field-filled', '--c-field-disabled', '--c-field-invalid'].map((t) => probe(`var(${t})`)),
        input: bg('#form-contact-name'),
        textarea: bg('#form-contact form textarea, #form-contact textarea'),
        check: bg('#form-contact input[type="checkbox"]'),
        combo: bg('#form-contact [role="combobox"]'),
        comboFilled: document.querySelector('#form-contact [role="combobox"]')!.parentElement!.hasAttribute('data-filled'),
        filled: probe('var(--c-field-filled)'),
        border: border('#form-contact-name'),
        checkBorder: border('#form-contact input[type="checkbox"]'),
      };
    });
    for (const key of ['input', 'textarea', 'check'] as const) {
      expect(c[key], `${scheme} ${key}`).toBe(c.field);
      expect(c[key], `${scheme} ${key}`).not.toBe(c.page);
      expect(c[key], `${scheme} ${key}`).not.toBe(c.card);
    }
    // The dropdown shows the filled surface once a choice is made, the empty one before.
    expect(c.combo, `${scheme} combobox`).toBe(c.comboFilled ? c.filled : c.field);
    expect(new Set([c.field, ...c.states]).size, `${scheme}: every state has its own surface`).toBe(6);
    for (const s of c.states) expect([c.page, c.card]).not.toContain(s);
    const lum = (rgb: string) => {
      const [r, g, b] = rgb.match(/\d+/g)!.slice(0, 3).map((n) => Number(n) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
    for (const ground of [c.field, c.page, c.card]) {
      expect(ratio(c.border, ground), `${scheme} border against ${ground}`).toBeGreaterThanOrEqual(3);
      expect(ratio(c.checkBorder, ground), `${scheme} check box border against ${ground}`).toBeGreaterThanOrEqual(3);
    }
  }
});

test('the branded check box shows the brand fill when ticked and keeps working by keyboard', async ({ page }) => {
  await open(page, 'de/kontakt');
  const box = page.locator('#form-contact input[type="checkbox"]');
  expect(await box.evaluate((el) => getComputedStyle(el).appearance)).toBe('none');
  const before = await box.evaluate((el) => getComputedStyle(el).backgroundColor);
  await box.focus();
  await page.keyboard.press('Space');
  await expect(box).toBeChecked();
  // The fill changes with a short transition both ways.
  await page.waitForTimeout(400);
  const after = await box.evaluate((el) => getComputedStyle(el).backgroundColor);
  const primary = await page.evaluate(() => {
    const el = document.createElement('div');
    el.style.background = 'var(--c-primary)';
    document.body.appendChild(el);
    const v = getComputedStyle(el).backgroundColor;
    el.remove();
    return v;
  });
  expect(after).not.toBe(before);
  expect(after).toBe(primary);
  expect(await box.evaluate((el) => getComputedStyle(el).backgroundImage)).toContain('svg');
  await page.locator('#form-contact label.choice').filter({ has: page.locator('input[type="checkbox"]') }).click();
  await expect(box).not.toBeChecked();
});
