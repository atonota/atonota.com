// Publishing at the custom domain root, with search indexing behind one switch (YAYIN.md, Phase A).
import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { BASE_URL } from '../playwright.config';
import { SEARCH_INDEXING, SITE_BASE, SITE_URL } from '../src/site.config.mjs';
import { CONTACT_CONTEXT_FIELDS } from '../src/lib/registry.mjs';
import { robotsContent } from '../src/lib/seo.mjs';
import { ROUTES } from './helpers';

const DIST = 'dist';
const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));

// The owner's crawler lists (YAYIN.md, 1 December 2026): search and user-fetch bots may read,
// training and dataset bots may not.
const SEARCH = ['Googlebot', 'Bingbot', 'YandexBot', 'DuckDuckBot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
const TRAINING = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];

test('production addresses: the custom domain at its root', () => {
  expect(SITE_URL).toBe(process.env.SITE_URL ? process.env.SITE_URL.replace(/\/+$/, '') : 'https://atonota.com');
  expect(SITE_BASE).toBe('');
  const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.length).toBe(ROUTES.filter((r) => r.indexable).length);
  for (const loc of locs) expect(loc).toMatch(/^https:\/\/atonota\.com\/(de|en-gb|tr)(\/|$)/);
  const home = readFileSync(join(DIST, 'de.html'), 'utf8');
  expect(home).toContain('<link rel="canonical" href="https://atonota.com/de">');
  expect(home).toContain('hreflang="x-default" href="https://atonota.com/de"');
  // No address of a sister site's build leaks in as this site's own address.
  expect(home).not.toMatch(/<link rel="canonical" href="https:\/\/(corecore|idpass)/);
  expect(readFileSync(join(DIST, 'index.html'), 'utf8')).toContain('<meta http-equiv="refresh" content="0; url=/de">');
});

test('every built page carries the robots and googlebot tags the indexing switch asks for', () => {
  const problems: string[] = [];
  const pages = walk(DIST).filter((f) => f.endsWith('.html'));
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    const where = relative(DIST, file);
    const robots = html.match(/<meta name="robots" content="([^"]+)">/)?.[1] ?? null;
    const googlebot = html.match(/<meta name="googlebot" content="([^"]+)">/)?.[1] ?? null;
    if (!SEARCH_INDEXING) {
      if (robots !== 'noindex, nofollow') problems.push(`${where}: robots ${robots}`);
      if (googlebot !== 'noindex, nofollow') problems.push(`${where}: googlebot ${googlebot}`);
    } else if (robots && ![robotsContent({ indexing: true, noindex: true }), robotsContent({ indexing: true, noindex: false })].includes(robots)) problems.push(`${where}: robots ${robots}`);
  }
  expect(pages.length).toBeGreaterThan(ROUTES.length);
  expect(problems).toEqual([]);
});

test('robots.txt allows the 11 search bots and every other crawler, refuses the 11 training bots, lists the sitemap', async ({ request }) => {
  const robots = await (await request.get(`${new URL(BASE_URL).origin}${SITE_BASE}/robots.txt`)).text();
  const groups = robots.split('\n\n').map((g) => g.split('\n').filter((l) => !l.startsWith('#')));
  const groupOf = (bot: string) => groups.find((g) => g.includes(`User-agent: ${bot}`));
  for (const bot of SEARCH) expect(groupOf(bot), bot).toContain('Allow: /');
  for (const bot of SEARCH) expect(groupOf(bot), bot).not.toContain('Disallow: /');
  for (const bot of TRAINING) expect(groupOf(bot), bot).toContain('Disallow: /');
  expect(groupOf('*')).toContain('Allow: /');
  expect(robots).toContain(`Sitemap: ${SITE_URL}${SITE_BASE}/sitemap.xml`);
  // Yandex: the contact page's own query parameters are not separate pages.
  expect(robots).toMatch(new RegExp(`^Clean-param: ${CONTACT_CONTEXT_FIELDS.join('&')} ${SITE_BASE}/$`, 'm'));
});

test('no notice bar: the pages show the finished look', () => {
  const home = readFileSync(join(DIST, 'de.html'), 'utf8');
  expect(home).not.toContain('demo-bar');
});
