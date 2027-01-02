import { expect, test } from '@playwright/test';
import { openFresh } from './helpers';

// The accessibility statement describes the settings. These tests hold the description and the settings together:
// the names, the list of AAA criteria, and the limits the statement must keep naming.
const PAGES = [
  { path: 'tr/erisilebilirlik', own: 'Bağımsız bir kuruluş henüz denetim yapmadı', draft: 'Bu sürüm bir taslaktır' },
  { path: 'de/barrierefreiheit', own: 'unabhängige Prüfung durch Dritte hat noch nicht', draft: 'Diese Fassung ist ein Entwurf' },
  { path: 'en-gb/accessibility', own: 'No independent third-party audit', draft: 'This version is a draft' },
  { path: 'en-us/accessibility', own: 'No independent third-party audit', draft: 'This version is a draft' },
];
/** The 31 success criteria of level AAA in WCAG 2.2 (w3.org/TR/WCAG22, read on 2 January 2027). */
const AAA = ['1.2.6', '1.2.7', '1.2.8', '1.2.9', '1.3.6', '1.4.6', '1.4.7', '1.4.8', '1.4.9', '2.1.3', '2.2.3', '2.2.4', '2.2.5', '2.2.6', '2.3.2', '2.3.3', '2.4.8', '2.4.9', '2.4.10', '2.4.12', '2.4.13', '2.5.5', '2.5.6', '3.1.3', '3.1.4', '3.1.5', '3.1.6', '3.2.5', '3.3.5', '3.3.6', '3.3.9'];
const criteria = (text: string) => (text.match(/\b\d\.\d\.\d{1,2}\b/g) ?? []).sort();

for (const { path, own, draft } of PAGES) {
  test(`the statement on ${path} names every AAA criterion once and keeps its limits`, async ({ page }) => {
    await openFresh(page, path);
    const first = (section: string) => page.locator(`section[aria-labelledby="sec-${section}"] tbody tr > :first-child`).allInnerTexts();
    const met = criteria((await first('enhanced')).join(' '));
    const rest = criteria((await first('remaining')).join(' '));
    expect(met).toHaveLength(5);
    expect([...met, ...rest].sort()).toEqual([...AAA].sort());
    await expect(page.locator('section[aria-labelledby="sec-status"]')).toContainText(own);
    await expect(page.locator('main')).toContainText(draft);
  });

  test(`the statement on ${path} uses the names the settings show`, async ({ page }) => {
    await openFresh(page, path);
    const button = page.locator('main [data-access-open]');
    await expect(button).toBeVisible();
    await button.click();
    const panel = page.locator('.access-panel');
    await expect(panel).toBeVisible();
    const levels = await panel.locator('.access-name').allInnerTexts();
    const named = await page.locator('section[aria-labelledby="sec-choices"] tbody tr > :first-child').allInnerTexts();
    expect(named.map((name) => name.trim())).toEqual(levels.map((name) => name.trim()));
    const how = page.locator('section[aria-labelledby="sec-settings"]');
    for (const name of await panel.locator('.access-actions button').allInnerTexts()) await expect(how).toContainText(name.trim());
    await expect(how).toContainText((await page.locator('.access-tab > button').textContent())!.trim());
    await panel.locator('[data-access-details]').click();
    const settings = (await page.locator('.access-dialog legend').allInnerTexts()).map((name) => name.trim().toLowerCase());
    const cells = (await page.locator('section[aria-labelledby="sec-enhanced"] tbody tr > :nth-child(3)').allInnerTexts()).join(', ').toLowerCase();
    // The table may shorten a name inside a list, so each cell must hold at least one real name.
    for (const row of cells.split(', ').filter(Boolean)) expect(settings.some((name) => name.includes(row) || row.includes(name)), `${row} in ${settings.join(' | ')}`).toBe(true);
  });
}
