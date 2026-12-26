// sitemap.xml and sitemap.txt, written after the build from the real files in dist.
// A page is listed only when it exists, is a full HTML document, carries a self-referencing
// canonical and is not a redirect, 404 or thank-you page. Every indexable page of the registry
// must be in dist; a missing one stops the build. lastmod comes from the page's DCTERMS.modified
// (the record's last commit), alternates from its hreflang links, image:image from its own photo.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';
import type { AstroIntegration } from 'astro';
import { fillTokens } from '../loaders/yaml-records.mjs';
import { allRoutes, COLLECTIONS } from '../lib/site-data.mjs';
import { withoutDemo } from '../lib/demo.mjs';

// The collection list comes from site-data.mjs, so the sitemap check follows the real content folders.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];

export interface SitemapPage {
  url: string;
  lastmod: string;
  alternates: { hreflang: string; href: string }[];
  image?: string;
}

/** Reads one built page; returns null when it must not be listed. */
export function readPage(html: string, url: string): SitemapPage | null {
  if (!/^<!doctype html>/i.test(html.trimStart()) || !/<\/html>\s*$/i.test(html)) return null;
  if (/<meta http-equiv="refresh"/i.test(html)) return null;
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? '', 'href');
  if (canonical !== url) return null;
  const lastmod = attr(html.match(/<meta name="DCTERMS\.modified"[^>]*>/)?.[0] ?? '', 'content') ?? '';
  const alternates = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"[^>]*>/g)].map((m) => ({ hreflang: m[1], href: m[2] }));
  const image = attr(html.match(/<meta property="og:image"[^>]*>/)?.[0] ?? '', 'content');
  return { url, lastmod, alternates, image: image && !image.endsWith('/og/default.png') ? image : undefined };
}

export function sitemapXml(pages: SitemapPage[]) {
  const urls = pages.map((p) =>
    [
      '  <url>',
      `    <loc>${esc(p.url)}</loc>`,
      `    <lastmod>${p.lastmod}</lastmod>`,
      ...p.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}"/>`),
      ...(p.image ? [`    <image:image><image:loc>${esc(p.image)}</image:loc></image:image>`] : []),
      '  </url>',
    ].join('\n'),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

/** Indexable pages the registry and content records expect, as site paths ("/de/produkte"). */
export function expectedPaths(root: string) {
  const records: Record<string, any[]> = {};
  for (const name of COLLECTIONS) {
    const dir = join(root, 'src', 'content', name);
    records[name] = readdirSync(dir).filter((f) => f.endsWith('.yaml')).map((f) => withoutDemo(fillTokens(parse(readFileSync(join(dir, f), 'utf8')), f)));
  }
  return allRoutes(records).filter((r: any) => r.indexable).map((r: any) => r.path as string);
}

export function writeSitemaps(dist: string, root: string, siteUrl: string, base: string) {
  const walk = (dir: string): string[] => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
  const pages: SitemapPage[] = [];
  for (const file of walk(dist).filter((f) => f.endsWith('.html')).sort()) {
    const name = relative(dist, file).split(sep).join('/');
    // Folder copies (X/index.html) repeat X.html; 404 and the root redirect are never listed.
    if (name.endsWith('index.html') || name === '404.html') continue;
    const url = `${siteUrl}${base}/${name.replace(/\.html$/, '')}`;
    const page = readPage(readFileSync(file, 'utf8'), url);
    if (page) pages.push(page);
  }
  const listed = new Set(pages.map((p) => p.url));
  const missing = expectedPaths(root).filter((p) => !listed.has(`${siteUrl}${p}`));
  if (missing.length) throw new Error(`sitemap: these registry pages are missing from the build or have no self-referencing canonical:\n- ${missing.join('\n- ')}`);
  const noDate = pages.filter((p) => !/^\d{4}-\d{2}-\d{2}$/.test(p.lastmod)).map((p) => p.url);
  if (noDate.length) throw new Error(`sitemap: no DCTERMS.modified date on:\n- ${noDate.join('\n- ')}`);
  writeFileSync(join(dist, 'sitemap.xml'), sitemapXml(pages));
  writeFileSync(join(dist, 'sitemap.txt'), `${pages.map((p) => p.url).join('\n')}\n`);
  return pages.length;
}

export default function sitemap({ siteUrl, base }: { siteUrl: string; base: string }): AstroIntegration {
  let root = '';
  return {
    name: 'verified-sitemap',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        if (!existsSync(dist)) throw new Error('sitemap: no build output');
        const count = writeSitemaps(dist, root, siteUrl, base);
        logger.info(`sitemap.xml and sitemap.txt: ${count} pages`);
      },
    },
  };
}
