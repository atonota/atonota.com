import { expect, test } from '@playwright/test';
import { company } from '../src/site.config.mjs';

// Owner's decision, 28 December 2026: the legal pages name the e-mail address and no longer say that none is published.
const mail = company.contact_channels.email;
const NONE_YET = /E-Mail-Adresse und eine Telefonnummer haben wir noch nicht|published an e-?mail address|E-posta adresimizi ve telefon/;
const PAGES = {
  'legal notice': ['de/impressum', 'en-gb/legal-notice', 'en-us/legal-notice', 'tr/kunye'],
  privacy: ['de/rechtliches/datenschutz', 'en-gb/legal/privacy', 'en-us/legal/privacy', 'tr/yasal/gizlilik'],
  cookies: ['de/rechtliches/cookies', 'en-gb/legal/cookies', 'en-us/legal/cookies', 'tr/yasal/cerezler'],
};

for (const [name, paths] of Object.entries(PAGES)) {
  test(`${name}: the page names the e-mail address in every language`, async ({ page }) => {
    for (const path of paths) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(200);
      const main = page.locator('main');
      await expect(main, path).toContainText(mail);
      await expect(main, path).not.toContainText(NONE_YET);
      await expect(main, path).not.toContainText('{{');
    }
  });
}
