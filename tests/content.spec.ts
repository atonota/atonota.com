import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { company } from '../src/site.config.mjs';
import { PAGES, RECORDS, ROUTES, label, open, rel } from './helpers';

const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));

test('home pages present both products with links to their own sites', async ({ page }) => {
  for (const path of ['de', 'en-gb', 'tr']) {
    await open(page, path);
    const text = await page.locator('main').innerText();
    for (const p of RECORDS.portfolio) {
      const locale = path === 'de' ? 'de-DE' : path === 'en-gb' ? 'en-GB' : 'tr-TR';
      expect(text, `${path}: ${p.id}`).toContain(p.translations[locale].title);
      // A sister site opens in the language the visitor reads here.
      const href = `${p.website.replace(/\/$/, '')}/${path}`;
      expect(await page.locator(`main a[href="${href}"]`).count(), `${path} links to ${href}`).toBeGreaterThan(0);
    }
  }
});

// The owner reported the lawyer's approval of the privacy and cookie texts on 27 December 2026. The other legal texts are still drafts.
// The revised privacy text now describes the founder draft and awaits review.
const REVIEWED = ['cookies'];
const DRAFT_WORDS = /Entwurf|rechtliche Prüfung|juristische Prüfung|\bdraft\b|legal review|lawyers?\b|taslak|hukukçu|hukuki inceleme|hukuken incelen|rechtlich geprüft|legally reviewed/i;

test('legal texts show their review status, with company details first on the legal notice', async ({ page }) => {
  const notice: Record<string, string> = { 'de-DE': 'Entwurf: rechtliche Prüfung ausstehend', 'en-GB': 'Draft: awaiting legal review', 'tr-TR': 'Taslak: hukukçu onayı bekliyor' };
  const dated: Record<string, string> = { 'de-DE': 'Stand dieses Textes', 'en-GB': 'Date of this text', 'tr-TR': 'Metnin tarihi' };
  const legal = ROUTES.filter((x) => x.kind === 'page' && x.record.legal);
  expect(legal.length, 'legal pages in three languages').toBeGreaterThanOrEqual(15);
  for (const r of legal) {
    await open(page, rel(r.path));
    const first = page.locator('main .notice').first();
    const reviewed = REVIEWED.includes(r.id);
    expect(r.record.legal_draft === false, `${r.path} is marked as reviewed`).toBe(reviewed);
    await expect(first).toContainText((reviewed ? dated : notice)[r.locale]);
    if (reviewed) expect((await page.locator('main').textContent())!.replace(/[\u00ad\u2060\u200b]/g, ''), r.path).not.toMatch(DRAFT_WORDS);
    const order = await page.evaluate(() => {
      const n = document.querySelector('main .notice');
      const h2 = Array.from(document.querySelectorAll('main h2')).find((h) => !h.closest('.sr-only'));
      return !!n && (!h2 || !!(n.compareDocumentPosition(h2) & Node.DOCUMENT_POSITION_FOLLOWING));
    });
    expect(order, `notice placement on ${r.path}`).toBe(r.id !== 'impressum');
  }
});

test('the site sets no cookies and loads no third-party script', async ({ page, context }) => {
  for (const path of PAGES.filter((_, i) => i % 5 === 0)) await open(page, path);
  expect(await context.cookies()).toEqual([]);
  const external = await page.evaluate(() => Array.from(document.scripts).filter((s) => s.src).map((s) => s.src));
  expect(external).toEqual([]);
});

// The company's own address is real and stands only in the settings (tests/email-contact.spec.ts).
test('demo contact data uses only example domains and placeholder names', async () => {
  const offenders: string[] = [];
  for (const file of [...walk('src/content'), 'src/site.config.mjs']) {
    const text = readFileSync(file, 'utf8');
    for (const m of text.matchAll(/[\w.+-]+@([\w-]+\.)+[a-z]{2,}/gi)) {
      if (file === 'src/site.config.mjs' && m[0] === company.contact_channels.email) continue;
      if (!/@example\.(com|org|net)$/i.test(m[0]) && !/@users\.noreply\.github\.com$/.test(m[0])) offenders.push(`${file}: ${m[0]}`);
    }
  }
  expect(offenders).toEqual([]);
});

test('plain-language rules: no semicolons, long dashes or "-mektedir" forms in visible text', async ({ page }) => {
  const problems: string[] = [];
  test.setTimeout(90_000 + PAGES.length * 1_000); // Each route requires a browser navigation.
  for (const path of PAGES) {
    await open(page, path);
    const text = await page.evaluate(() => {
      const clone = document.body.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('script, style, pre, code, svg').forEach((n) => n.remove());
      return clone.textContent || '';
    });
    if (text.includes(';')) problems.push(`${label(path)}: semicolon`);
    if (/[—–]/.test(text)) problems.push(`${label(path)}: long dash`);
    if (/(mekte|makta)d[ıi]r/i.test(text)) problems.push(`${label(path)}: -mektedir form`);
    if (/\s(→|->)\s/.test(text)) problems.push(`${label(path)}: arrow joining ideas`);
  }
  expect(problems).toEqual([]);
});

// Addresses come from src/site.config.mjs (content uses tokens such as {{corecore_dev}}), so a new
// domain changes one file. Plain mentions of a domain name in running text are fine.
test('site and portfolio addresses live only in the config file', async () => {
  const offenders: string[] = [];
  for (const file of walk('src')) {
    if (file.endsWith('site.config.mjs')) continue;
    const body = readFileSync(file, 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/(^|\s)\/\/.*$/gm, '$1')
      .replace(/^\s*#.*$/gm, '');
    for (const m of body.matchAll(/https?:\/\/(atonota\.com|(www\.)?github\.com\/atonota|corecore\.dev|corecore\.app|idpass\.dev|atonota\.github\.io)\b[^\s"'`)]*/g)) offenders.push(`${file}: ${m[0]}`);
  }
  expect(offenders).toEqual([]);
});

test('the Turkish theme button names change with each state', async ({ page }) => {
  const messages = JSON.parse(readFileSync('src/i18n/tr-TR.json', 'utf8'));
  // On a light system the first press goes to dark, then light, then back to the system.
  const names = [messages.meta.themeToDark, messages.meta.themeToLight, messages.meta.themeToAuto];
  expect(new Set(names).size).toBe(3);
  await page.emulateMedia({ colorScheme: 'light' });
  await open(page, 'tr');
  const button = page.locator('.theme-toggle');
  await expect(button).toHaveAccessibleName(names[0]);
  await button.click();
  await expect(button).toHaveAccessibleName(names[1]);
  await button.click();
  await expect(button).toHaveAccessibleName(names[2]);
});

// Plain Turkish never joins ideas with "·", "/" or "→". Code, links and standard names such as
// "ISO/IEC" are exempt.
test('Turkish main text joins no ideas with a middle dot, slash or arrow', async ({ page }) => {
  const problems: string[] = [];
  for (const path of PAGES.filter((p) => p === 'tr' || p.startsWith('tr/'))) {
    await open(page, path);
    const text = await page.evaluate(() => {
      const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
      // With scripting on, a noscript element holds its markup as text. Read it as the elements a visitor without scripts gets.
      main.querySelectorAll('noscript').forEach((n) => {
        const box = document.createElement('div');
        box.innerHTML = n.textContent || '';
        n.replaceWith(box);
      });
      main.querySelectorAll('code, pre, a, script, style, [lang]:not([lang="tr-TR"])').forEach((n) => n.remove());
      return main.textContent || '';
    });
    const cleaned = text.replace(/\b[A-Z]{2,}\/[A-Z]{2,}\b/g, '');
    if (cleaned.includes('·')) problems.push(`/${path}: middle dot`);
    if (cleaned.includes('→')) problems.push(`/${path}: arrow`);
    const slash = cleaned.match(/\p{L}\s*\/\s*\p{L}/u);
    if (slash) problems.push(`/${path}: slash "${slash[0]}"`);
  }
  expect(problems).toEqual([]);
});

// No telephone number is given yet; tests/email-contact.spec.ts covers the e-mail address. The contact page shows the postal address, leads
// security reports to the trust centre, and never shows a public GitHub channel or an empty mail or phone link (owner's decision, 29 December 2026).
test('the contact page shows the postal address and the way to the trust centre, and no GitHub channel or empty mail or phone link', async ({ page }) => {
  for (const path of ['de/kontakt', 'en-gb/contact', 'tr/iletisim']) {
    await open(page, path);
    const text = (await page.locator('main').innerText()).replace(/\s+/g, ' ');
    expect(text, path).toContain(company.legal_company_name);
    expect(text, path).toContain(company.registered_address.split(',')[0]);
    await expect(page.locator('main a[href*="github.com"]'), path).toHaveCount(0);
    const trust = ROUTES.find((r) => r.kind === 'page' && r.id === 'trust' && rel(r.path).split('/')[0] === path.split('/')[0])!;
    await expect(page.locator(`main a[href="/${rel(trust.path)}"]`).filter({ visible: true }).first(), path).toBeVisible();
    if (!company.contact_channels.email) await expect(page.locator('a[href^="mailto:"]')).toHaveCount(0);
    if (!company.contact_channels.phone) await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  }
});
