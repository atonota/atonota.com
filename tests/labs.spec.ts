import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';
import { open } from './helpers';

for (const path of ['tr/portfoy/crm','tr/portfoy/accounts-payable','en-gb/portfolio/construction','de/portfolio/erp']) {
  test('interactive product example '+path, async ({page})=>{
    await open(page,path);
    const lab = page.locator('[data-product-lab]');
    await expect(lab).toBeVisible();
    await expect(lab.getByRole('button').first()).toBeEnabled();
    await expect(lab.getByRole('status')).toHaveCount(1);
    const before = await lab.locator('[data-frame]:visible').innerText();
    await lab.locator('button[data-choice="1"]').click();
    await expect.poll(()=>lab.locator('[data-frame]:visible').innerText()).not.toEqual(before);
    await lab.locator('[data-reset-example]').click();
    await expect.poll(()=>lab.locator('[data-frame]:visible').innerText()).toEqual(before);
  });
}
for (const path of ['tr/sektorler/lojistik','tr/kurucu-rehberleri/pilot-proje']) {
  test('interactive guide '+path, async ({page})=>{
    await open(page,path);
    const lab=page.locator('[data-guide-lab]');
    await expect(lab).toBeVisible();
    await expect(lab.locator('[data-reset]')).toHaveCount(1);
  });
}
test('homepage paths',async ({page})=>{
  await open(page,'tr');
  await expect(page.locator('[data-company-lab]')).toBeVisible();
});
test('public design plan and downloadable edition',async ({page})=>{
  await page.goto('plan/index.html');
  await expect(page.locator('#list a')).toHaveCount(118);
  await page.locator('#query').fill('CRM');
  await expect(page.locator('#list a').filter({hasText:/CRM/i}).first()).toContainText(/CRM/i);
  const pdf=await page.request.get('plan/atonota.pdf');
  expect(pdf.ok()).toBeTruthy();
  const file=(await pdf.body()).toString('latin1');
  expect(file.slice(0,4)).toBe('%PDF');
  // Built by scripts/plan-pdf.mjs, which refuses joining marks in the texts. One page for each plan.
  expect(file.match(/\/Type\s*\/Page\b/g)).toHaveLength(118);
  // The page has changed since? Build the PDF again: node scripts/plan-pdf.mjs
  expect(file.match(/% plan ([0-9a-f]{64})/)?.[1]).toBe(createHash('sha256').update(readFileSync('public/plan/index.html')).digest('hex'));
  const title=file.match(/\/Title\s*<FEFF([0-9A-F]+)>/)?.[1]??'';
  expect(String.fromCharCode(...(title.match(/.{4}/g)??[]).map(code=>parseInt(code,16)))).toBe('AtonotA sayfa bileşenleri planı');
});

import { productExample } from '../src/components/ProductLabExamples';
import { groups } from '../src/lib/products.mjs';
for (const lang of ['tr','de','en']) {
  test('all products have complete alternative example states in '+lang,()=>{
    const items = groups.flatMap(area=>area.items);
    expect(items.length).toBe(73);
    for(const {slug} of items) {
      const example = productExample(slug,lang)!;
      expect(example,slug).toBeDefined();
      expect(example.frames.length,slug).toBeGreaterThan(1);
      expect(new Set(example.frames.map(f=>JSON.stringify(f.cells))).size,slug).toBeGreaterThan(1);
      for(const {action,cells} of example.frames) {
        expect(cells,slug).toHaveLength(example.labels.length);
        for(const value of [action,...example.labels]) expect(value.trim(),slug).not.toBe('');
        // The second editorial sample intentionally omits the link and image description.
        const missing = cells.flatMap((v,i)=>v.trim()?[]:[i]);
        const second = action === example.frames[1].action;
        expect(missing,slug).toEqual(second && slug==='email-marketing' ? [3] :
          second && slug==='web-content' ? [3,4] : []);
      }
    }
  });
}
