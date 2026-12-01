// Extracts the visible main text of the built Turkish pages into .audit-text/<page>.md
// so the plain-Turkish audit script can read it. Run after `npm run build`.
// Usage: node scripts/extract-text.mjs [distDir] [outDir] [localePrefix]
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = process.argv[2] ?? 'dist';
const out = process.argv[3] ?? '.audit-text';
const prefix = process.argv[4] ?? 'tr';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', '#39': "'" };
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z0-9#]+);/gi, (m, n) => ENTITIES[n] ?? m);

/** Turns the main element's HTML into short Markdown: headings, paragraphs and list items. */
function toMarkdown(html) {
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? '';
  const cleaned = main
    .replace(/<(script|style|svg|pre|template)[\s\S]*?<\/\1>/gi, '')
    .replace(/<span class="sr-only">[\s\S]*?<\/span>/gi, '');
  const lines = [];
  const re = /<(h[1-4]|p|li|dt|dd|th|td|figcaption|strong)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (let m = re.exec(cleaned); m; m = re.exec(cleaned)) {
    const tag = m[1].toLowerCase();
    // Nested blocks (a paragraph inside a list item) are read on their own.
    if (/<(p|li|h[1-4]|ul|ol|div)\b/i.test(m[2])) continue;
    const text = decode(m[2].replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
    if (!text) continue;
    if (tag.startsWith('h')) lines.push('', `${'#'.repeat(Number(tag[1]))} ${text}`, '');
    else if (tag === 'li') lines.push(`- ${text}`);
    else lines.push('', text, '');
  }
  return `${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith('.html')) files.push(full);
  }
};
walk(dist);
for (const file of files.sort().filter((f) => {
  const r = relative(dist, f);
  return r === `${prefix}.html` || r.startsWith(`${prefix}/`);
})) {
  const rel = relative(dist, file).replace(/\.html$/, '');
  const target = join(out, `${rel.replace(/\//g, '-')}.md`);
  writeFileSync(target, toMarkdown(readFileSync(file, 'utf8')));
  console.log(target);
}
