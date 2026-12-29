// Shortens the scripts written straight into the pages (is:inline). Astro leaves them as they are in the source,
// so every visitor would download their comments. The names other scripts may use stay as written.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minifySync } from 'vite';

const SCRIPT = /<script(?![^>]*\s(?:src|type)=)([^>]*)>([\s\S]*?)<\/script>/g;
const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const seen = new Map();

/** Shortens one classic inline script. A script that cannot be read stops the build. */
export function shorten(code) {
  if (!code.trim()) return code;
  if (!seen.has(code)) {
    const result = minifySync('inline.js', code, { sourceType: 'script', compress: true, mangle: { toplevel: false }, codegen: { removeWhitespace: true } });
    if (result.errors?.length) throw new Error(`minify-inline: ${result.errors[0].message}`);
    seen.set(code, result.code.trim().replace(/<\/(script)/gi, '<\\/$1'));
  }
  return seen.get(code);
}

export const shortenPage = (html) => html.replace(SCRIPT, (_, attrs, code) => `<script${attrs}>${shorten(code)}</script>`);

export default function minifyInline() {
  return {
    name: 'minify-inline',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const pages = walk(fileURLToPath(dir)).filter((f) => f.endsWith('.html'));
        for (const file of pages) writeFileSync(file, shortenPage(readFileSync(file, 'utf8')));
        logger.info(`shortened the inline scripts of ${pages.length} page(s)`);
      },
    },
  };
}
