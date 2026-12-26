// The contact intent choice (TUR4.md section 2): a branded select-only combobox after the WAI-ARIA
// APG pattern replaces the radio group when JavaScript runs; the radios stay in the form (hidden)
// and keep the name and value. Without JavaScript the radio group itself works.
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { CONTACT_INTENTS } from '../src/lib/registry.mjs';
import { FORM_SHOWN, PAGES, open } from './helpers';

// No page shows a form while the endpoint is empty (src/components/Sections.astro).
test.skip(!FORM_SHOWN, 'no page shows a form: the form endpoint is not set yet');

const COMBO = '#form-contact fieldset[data-field-box="intent"] [role="combobox"]';
const DE: Record<string, string> = JSON.parse(readFileSync('src/i18n/de-DE.json', 'utf8')).contact.intent;

const activeOption = (page: Page) =>
  page.locator(COMBO).evaluate((el) => {
    const id = el.getAttribute('aria-activedescendant');
    return id ? document.getElementById(id)?.textContent?.trim() ?? null : null;
  });
const checkedIntent = (page: Page) => page.locator('input[data-field="intent"]:checked').evaluate((el: HTMLInputElement) => el.value);

test('the radio group is hidden and replaced by a combobox with a listbox of options', async ({ page }) => {
  await open(page, 'de/kontakt');
  const combo = page.locator(COMBO);
  await expect(combo).toHaveCount(1);
  await expect(combo).toBeVisible();
  await expect(page.locator('fieldset[data-field-box="intent"] .choices')).toBeHidden();
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect(combo).toHaveAttribute('aria-haspopup', 'listbox');
  await expect(combo).toHaveAttribute('tabindex', '0');
  const listId = (await combo.getAttribute('aria-controls'))!;
  const list = page.locator(`#${listId}`);
  await expect(list).toHaveAttribute('role', 'listbox');
  await expect(list).toBeHidden();
  const options = list.locator('[role="option"]');
  await expect(options).toHaveCount(CONTACT_INTENTS.length);
  expect(await options.allTextContents()).toEqual(CONTACT_INTENTS.map((k) => DE[k]));
  // The accessible name comes from the legend and the current value.
  await expect(combo).toHaveAccessibleName(/Allgemeine Anfrage/);
  // No native select anywhere on the site's forms.
  expect(await page.locator('select').count()).toBe(0);
});

test('keyboard: ArrowDown opens; arrows, Home and End move; Enter selects and closes', async ({ page }) => {
  await open(page, 'de/kontakt');
  const combo = page.locator(COMBO);
  await combo.focus();
  await page.keyboard.press('ArrowDown');
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator(`#${await combo.getAttribute('aria-controls')}`)).toBeVisible();
  // It opens on the current value (general, the last one).
  expect(await activeOption(page)).toBe(DE.general);
  await page.keyboard.press('Home');
  expect(await activeOption(page)).toBe(DE[CONTACT_INTENTS[0]]);
  await page.keyboard.press('ArrowDown');
  expect(await activeOption(page)).toBe(DE[CONTACT_INTENTS[1]]);
  await page.keyboard.press('ArrowUp');
  expect(await activeOption(page)).toBe(DE[CONTACT_INTENTS[0]]);
  await page.keyboard.press('End');
  expect(await activeOption(page)).toBe(DE[CONTACT_INTENTS.at(-1)!]);
  await page.keyboard.press('Home');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect(combo).not.toHaveAttribute('aria-activedescendant', /.*/);
  await expect(combo).toBeFocused();
  await expect(combo).toContainText(DE[CONTACT_INTENTS[1]]);
  expect(await checkedIntent(page)).toBe(CONTACT_INTENTS[1]);
  // The selected option is marked for assistive technology.
  await page.keyboard.press('ArrowDown');
  await expect(page.locator(`#${await combo.getAttribute('aria-controls')} [role="option"][aria-selected="true"]`)).toHaveText(DE[CONTACT_INTENTS[1]]);
});

test('Escape closes without a change and keeps the focus on the combobox', async ({ page }) => {
  await open(page, 'de/kontakt');
  const combo = page.locator(COMBO);
  await combo.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Home');
  await page.keyboard.press('Escape');
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect(combo).toBeFocused();
  expect(await checkedIntent(page)).toBe('general');
  await expect(combo).toContainText(DE.general);
});

test('type-ahead jumps to the first option that starts with the typed letters', async ({ page }) => {
  await open(page, 'de/kontakt');
  const combo = page.locator(COMBO);
  await combo.focus();
  await page.keyboard.press('ArrowDown');
  // "P" goes to "Presse" first, then on to "Partnerschaft"; "K" goes to "Karriere".
  const firstP = CONTACT_INTENTS.find((k) => DE[k].startsWith('P'))!;
  await page.keyboard.press('Home');
  await page.keyboard.type('P');
  expect(await activeOption(page)).toBe(DE[firstP]);
  await page.waitForTimeout(700);
  await page.keyboard.type('K');
  expect(await activeOption(page)).toBe(DE.careers);
  await page.keyboard.press('Enter');
  expect(await checkedIntent(page)).toBe('careers');
});

test('picking the founder intent checks the hidden radio and shows the venture field', async ({ page }) => {
  await open(page, 'de/kontakt');
  await expect(page.locator('[data-field-box="venture"]')).toBeHidden();
  await page.locator(COMBO).click();
  await page.getByRole('option', { name: DE.founder }).click();
  await expect(page.locator(COMBO)).toBeFocused();
  await expect(page.locator('input[data-field="intent"][value="founder"]')).toBeChecked();
  await expect(page.locator('input[data-field="intent"]:checked')).toHaveCount(1);
  await expect(page.locator('[data-field-box="venture"]')).toBeVisible();
  await expect(page.locator('#form-contact-venture')).toBeEnabled();
  // The founder's stage is a combobox as well.
  await expect(page.locator('fieldset[data-field-box="stage"] [role="combobox"]')).toBeVisible();
});

test('?intent=press preselects the press intent and its fields', async ({ page }) => {
  await open(page, 'de/kontakt?intent=press');
  await expect(page.locator(COMBO)).toContainText(DE.press);
  expect(await checkedIntent(page)).toBe('press');
  await expect(page.locator('[data-field-box="publication"]')).toBeVisible();
  await expect(page.locator('[data-field-box="venture"]')).toBeHidden();
});

test('a click outside closes the list without a change', async ({ page }) => {
  await open(page, 'de/kontakt');
  await page.locator(COMBO).click();
  await expect(page.locator(COMBO)).toHaveAttribute('aria-expanded', 'true');
  // Outside the list lies the scrim (HAREKET.md section 8): a click there closes the list.
  const h1 = await page.locator('h1').boundingBox();
  await page.mouse.click(h1!.x + 5, h1!.y + 5);
  await expect(page.locator(COMBO)).toHaveAttribute('aria-expanded', 'false');
  expect(await checkedIntent(page)).toBe('general');
});

test('without JavaScript the radio group is visible, works, and no combobox exists', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('de/kontakt');
  await expect(page.locator('[role="combobox"]')).toHaveCount(0);
  const radios = page.locator('fieldset[data-field-box="intent"] input[type="radio"]');
  await expect(radios).toHaveCount(CONTACT_INTENTS.length);
  await expect(radios.first()).toBeVisible();
  await page.locator('fieldset[data-field-box="intent"] label.choice', { hasText: DE.press }).click();
  await expect(page.locator('fieldset[data-field-box="intent"] input[value="press"]')).toBeChecked();
  await context.close();
});

test('no page uses a native select', async ({ page }) => {
  for (const path of PAGES.filter((p) => !p.startsWith('tr/') && !p.startsWith('en-gb/'))) {
    await open(page, path);
    expect(await page.locator('select').count(), path).toBe(0);
  }
});
