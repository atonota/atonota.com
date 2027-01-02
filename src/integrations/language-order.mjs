// British English comes first in the sitemap too, then the other languages in the order of the registry.
// robots.txt: a page that moved redirects and names its new address; it does not say "noindex".
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { LOCALES } from '../lib/registry.mjs';

const rank = (address) => LOCALES.findIndex((l) => `${new URL(address).pathname}/`.startsWith(`${l.prefix}/`));
const byLanguage = (list, address) => [...list].sort((a, b) => rank(address(a)) - rank(address(b)));

export function orderXml(xml) {
  const blocks = xml.match(/[ \t]*<url>[\s\S]*?<\/url>\n?/g) ?? [];
  const sorted = byLanguage(blocks, (block) => block.match(/<loc>([^<]+)/)[1]);
  let next = 0;
  return xml.replace(/[ \t]*<url>[\s\S]*?<\/url>\n?/g, () => sorted[next++]);
}

export const orderText = (text) => `${byLanguage(text.trim().split('\n'), (line) => line).join('\n')}\n`;

export const fixRobots = (text) => text.replace('(thank-you, redirect and 404 pages) say "noindex" in their HTML head.', '(thank-you and 404 pages) say "noindex" in their HTML head.');

export default function languageOrder() {
  return {
    name: 'language-order',
    hooks: {
      'astro:build:done': ({ dir }) => {
        for (const [name, change] of [['sitemap.xml', orderXml], ['sitemap.txt', orderText], ['robots.txt', fixRobots]]) {
          const file = fileURLToPath(new URL(name, dir));
          writeFileSync(file, change(readFileSync(file, 'utf8')));
        }
      },
    },
  };
}
