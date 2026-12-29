import { expect, test } from '@playwright/test';
import { live, open } from './helpers';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));

// The owner's writing rule: ideas are not joined with a middle dot. The tab title and the share title follow it too.
test('no tab title and no share title holds a middle dot or a long dash', () => {
  const pages = walk('dist').filter((f) => f.endsWith('.html'));
  expect(pages.length).toBeGreaterThan(100);
  const found = pages.flatMap((file) => {
    const html = readFileSync(file, 'utf8');
    const titles = [html.match(/<title>([\s\S]*?)<\/title>/)?.[1], ...[...html.matchAll(/<meta (?:property|name)="(?:og:title|twitter:title|DC\.title)" content="([^"]*)"/g)].map((m) => m[1])];
    return titles.some((t) => t && /[·—]|&middot;|&mdash;|&#(?:183|8212);/.test(t)) ? [`${file}: ${titles[0]}`] : [];
  });
  expect(found.length, found.slice(0, 3).join('\n')).toBe(0);
});

// Every page in every language, with the words of the links and buttons. Code and scripts are left out.
test('no page text joins ideas with a middle dot or a long dash', () => {
  const found = walk('dist').filter((f) => f.endsWith('.html')).flatMap((file) => {
    const text = readFileSync(file, 'utf8').replace(/<(script|style|code|pre)\b[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
    const hit = text.match(/.{0,30}(?:[·—]|&middot;|&mdash;|&#(?:183|8212);).{0,30}/);
    return hit ? [`${file}: ${hit[0]}`] : [];
  });
  expect(found).toEqual([]);
});

// The plan page writes its text and its tab title by script.
test('the plan page: no plan and no tab title holds a middle dot, a long dash or an arrow between words', async ({ page }) => {
  await page.goto('plan/index.html');
  const bad = await page.evaluate(async () => {
    const out: string[] = [];
    const links = [...document.querySelectorAll<HTMLAnchorElement>('#list a')].map((a) => a.hash);
    for (const hash of links) {
      const done = new Promise((next) => addEventListener('hashchange', next, { once: true }));
      if (location.hash === hash) continue;
      location.hash = hash;
      await done;
      const text = `${document.title} ${document.querySelector('#content')!.textContent}`;
      const hit = text.match(/.{0,20}(?:[·—]|\S → \S).{0,20}/);
      if (hit) out.push(`${hash}: ${hit[0]}`);
      if (!document.querySelector('#content .diagram')) out.push(`${hash}: no drawing`);
    }
    return { out, count: links.length };
  });
  expect(bad.count).toBe(118);
  expect(bad.out).toEqual([]);
});

// The icon of a link stays with its last word, also when the link takes two lines.
for (const [path, width] of [['de/medienzentrum', 320], ['de/medienzentrum', 768], ['tr/basin-ve-marka', 320]] as const) {
  if (live([path]).length) test(`/${path} at ${width} px: the icon of a brand link follows its text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await open(page, path);
    const gaps = await page.locator('.brand-kit .more:has(svg)').evaluateAll((links) => links.filter((a) => a.getClientRects().length).map((a) => {
      const icon = a.querySelector('svg')!.getBoundingClientRect();
      const range = document.createRange();
      range.selectNodeContents(a);
      range.setEndBefore(a.querySelector('svg')!);
      const lines = [...range.getClientRects()].filter((r) => r.width > 1 && r.bottom > icon.top && r.top < icon.bottom);
      return { text: a.textContent!.trim(), gap: lines.length ? Math.round(icon.left - Math.max(...lines.map((r) => r.right))) : 999 };
    }));
    expect(gaps.length).toBeGreaterThan(2);
    expect(gaps.filter((g) => g.gap > 24)).toEqual([]);
  });
}
