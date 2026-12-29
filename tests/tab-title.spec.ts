import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));

// The owner's writing rule: ideas are not joined with a middle dot. The tab title and the share title follow it too.
test('no tab title and no share title holds a middle dot', () => {
  const pages = walk('dist').filter((f) => f.endsWith('.html'));
  expect(pages.length).toBeGreaterThan(100);
  const found = pages.flatMap((file) => {
    const html = readFileSync(file, 'utf8');
    const titles = [html.match(/<title>([\s\S]*?)<\/title>/)?.[1], ...[...html.matchAll(/<meta (?:property|name)="(?:og:title|twitter:title|DC\.title)" content="([^"]*)"/g)].map((m) => m[1])];
    return titles.some((t) => t && /·|&middot;|&#183;/.test(t)) ? [`${file}: ${titles[0]}`] : [];
  });
  expect(found.length, found.slice(0, 3).join('\n')).toBe(0);
});
