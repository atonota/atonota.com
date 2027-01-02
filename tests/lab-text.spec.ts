import { test, expect } from '@playwright/test';
import { live, open, pathOf } from './helpers';
import { productSlug } from '../src/data/product-slugs.mjs';
import { pick } from '../src/i18n/pick.mjs';
import { cases } from '../src/data/product-cases/index.mjs';

// Every choice answers with its own whole sentence, never with "label: value" pairs.
for (const path of live(['tr/urunler/dijital-beyaz-tahta', 'tr/urunler/web-icerik-yonetimi', 'tr/urunler/grafik-tasarim', 'en-gb/products/real-estate', 'en-us/products/erp', 'de/produkte/zahlungsschnittstellen'])) {
  test(`/${path}: each choice answers with its result sentence`, async ({ page }) => {
    await open(page, path);
    const locale = (await page.locator('html').getAttribute('lang'))!;
    const { options, results } = pick(cases[Object.keys(cases).find((key) => productSlug(key, locale) === path.split('/').pop()) as keyof typeof cases], locale);
    const lab = page.locator('product-lab');
    const group = lab.getByRole('group', { name: /^(Bir örnek daha|One more example|Noch ein Beispiel)$/ });
    await expect(lab.getByRole('heading')).toHaveCount(0);
    await expect(group.getByRole('button')).toHaveText(options);
    for (const [i, result] of results.entries()) {
      await group.getByRole('button').nth(i).click();
      await expect(lab.getByRole('status')).toHaveText(result);
      await expect(lab.getByRole('status')).toHaveText(/[.!?]$/);
      await expect(lab.getByRole('status')).not.toHaveText(/\.,|·|–|→|(?<!\.)\.\.(?!\.)/);
    }
  });
}

// A typed text makes the prepared sentence untrue, so a general one takes its place.
const TYPED: Record<string, string> = {
  tr: 'Aşağıdaki örnek şimdi sizin metninizi gösteriyor.',
  'en-gb': 'The example below now shows your text.',
  'en-us': 'The example below now shows your text.',
  de: 'Das Beispiel unten zeigt jetzt Ihren Text.',
};
const CODE: Record<string, string> = { tr: 'tr-TR', 'en-gb': 'en-GB', 'en-us': 'en-US', de: 'de-DE' };
for (const [lang, typed] of Object.entries(TYPED)) {
  test(`${lang}: a typed text replaces the prepared result until a choice or the way back`, async ({ page }) => {
    await open(page, `${pathOf('pages', 'product_vision', CODE[lang])}/${productSlug('email-marketing', CODE[lang])}`);
    const locale = (await page.locator('html').getAttribute('lang'))!;
    const { results } = pick(cases['email-marketing'], locale);
    const lab = page.locator('product-lab');
    const result = lab.getByRole('status');
    const subject = lab.locator('input[data-cell="1"]');
    const original = await subject.inputValue();
    await subject.fill('Luma');
    await expect(result).toHaveText(typed);
    await subject.fill(original);
    await expect(result).toHaveText(results[0]);
    await subject.fill('Luma');
    await lab.locator('[data-choice="1"]').click();
    await expect(result).toHaveText(results[1]);
    await subject.fill('Luma');
    await lab.locator('[data-reset-example]').click();
    await expect(result).toHaveText(results[0]);
    await expect(subject).toHaveValue(original);
  });
}

test('the result names what is missing or shortened after typing', async ({ page }) => {
  await open(page, 'tr/urunler/e-posta-pazarlama');
  const lab = page.locator('product-lab');
  const result = lab.getByRole('status');
  await lab.locator('input[data-cell="1"]').fill('Yeni eğitim takvimi ve ayrıntılı kayıt bilgileri');
  await expect(result).toHaveText(TYPED.tr + ' Mobil görünümde konu kısalıyor.');
  await lab.locator('input[data-cell="3"]').fill('');
  await expect(result).toContainText('Görsel açıklaması eksik.');
  await open(page, 'tr/urunler/web-icerik-yonetimi');
  await lab.locator('input[data-cell="3"]').fill('');
  await expect(result).toHaveText(TYPED.tr + ' Bağlantı eksik.');
});

// A visitor who types the example of the search box finds a product.
for (const path of live(['tr/urun-durumu', 'en-gb/product-status', 'de/produktstatus'])) {
  test(`/${path}: the example in the search box finds CRM`, async ({ page }) => {
    await open(page, path);
    const box = page.locator('#lab-query');
    await box.fill((await box.getAttribute('placeholder')) ?? '');
    await expect(page.locator('[data-match]:visible').filter({ hasText: 'CRM' }).first()).toBeVisible();
  });
}

test('200 % text at 320 px: the draft notice keeps its words whole and the list marker stays at the first line', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await open(page, 'de/impressum');
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  const rows = await page.evaluate(() => {
    const word = document.querySelector('.notice-title')!.firstChild as Text;
    const range = document.createRange();
    range.setStart(word, 0);
    range.setEnd(word, 7);
    const link = [...document.querySelectorAll('[aria-labelledby="sec-documents"] .prose li > a')].pop() as HTMLElement;
    const item = link.parentElement!;
    // A mark at the start of the item sits on the line of the marker.
    const mark = document.createElement('span');
    mark.textContent = 'x';
    mark.style.cssText = 'display:inline-block;inline-size:0';
    item.prepend(mark);
    const text = document.createRange();
    text.selectNodeContents(link);
    const top = Math.abs(mark.getBoundingClientRect().top - text.getClientRects()[0].top);
    mark.remove();
    return { lines: new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size, top };
  });
  expect(rows.lines).toBe(1);
  expect(rows.top).toBeLessThan(12);
});

test('200 % text at 320 px: no word of a draft notice is broken, in any language', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const path of ['de/impressum', 'en-gb/legal-notice', 'tr/kunye', 'de/barrierefreiheit', 'tr/yasal/gizlilik']) {
    await open(page, path);
    const broken = await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
      const out: string[] = [];
      const walk = document.createTreeWalker(document.querySelector('.notice')!, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        for (const m of n.textContent!.matchAll(/\S+/g)) {
          const range = document.createRange();
          range.setStart(n, m.index);
          range.setEnd(n, m.index + m[0].length);
          if (new Set([...range.getClientRects()].map((r) => Math.round(r.top))).size > 1) out.push(m[0]);
        }
      }
      return out;
    });
    expect(broken, path).toEqual([]);
  }
});
