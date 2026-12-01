// After the build, writes llms-full.txt: the main text of every page listed in sitemap.xml, as
// Markdown, so language models can read the whole site in one file. Runs after the pages exist.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z0-9#]+);/gi, (m, n) => ENTITIES[n] ?? m);

/** The main element's text as short Markdown: headings, paragraphs, list items and table cells. */
export function mainText(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? '';
  const cleaned = main.replace(/<(script|style|svg|template|picture)[\s\S]*?<\/\1>/gi, '').replace(/<span class="sr-only">[\s\S]*?<\/span>/gi, '');
  const lines = [];
  const re = /<(h[1-4]|p|li|dt|dd|th|td|figcaption|summary|blockquote)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (let m = re.exec(cleaned); m; m = re.exec(cleaned)) {
    const tag = m[1].toLowerCase();
    if (/<(p|li|h[1-4]|ul|ol|div|dt|dd)\b/i.test(m[2])) continue;
    const text = decode(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!text) continue;
    if (tag.startsWith('h')) lines.push('', `${'#'.repeat(Number(tag[1]) + 1)} ${text}`, '');
    else if (tag === 'li' || tag === 'td' || tag === 'th' || tag === 'dd') lines.push(`- ${text}`);
    else lines.push('', text, '');
  }
  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function writeLlmsFull(root, { siteUrl, base, name }) {
  const sitemap = readFileSync(join(root, 'sitemap.xml'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const parts = [`# ${name}: full text`, '', `Every published page of ${siteUrl}${base}, one section per page and language.`, ''];
  for (const url of urls) {
    const path = new URL(url).pathname.slice(base.length);
    const file = join(root, `${decodeURIComponent(path)}.html`);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, 'utf8');
    const lang = html.match(/<html lang="([^"]+)"/)?.[1] ?? '';
    parts.push('---', '', `URL: ${url}`, `Language: ${lang}`, '', mainText(html), '');
  }
  writeFileSync(join(root, 'llms-full.txt'), `${parts.join('\n')}\n`);
  return urls.length;
}

export default function llmsFull({ siteUrl, base, name }) {
  return {
    name: 'llms-full',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const count = writeLlmsFull(fileURLToPath(dir), { siteUrl, base, name });
        logger.info(`llms-full.txt: ${count} pages`);
      },
    },
  };
}
