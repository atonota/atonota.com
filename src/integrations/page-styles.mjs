// Gives every page only the component styles it can use.
// All addresses come from one route file, so Astro puts the styles of every component into one stylesheet
// and every page would load all of them. This step leaves out the rules of components that are not on the page.
// The order of the remaining rules stays the same. Pages with the same components share one file.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

/** The top-level rules of a minified stylesheet, each with the component marks it names. */
export function rulesOf(css) {
  const rules = [];
  let depth = 0;
  let start = 0;
  let quote = '';
  for (let i = 0; i < css.length; i += 1) {
    const c = css[i];
    if (c === '\\') i += 1;
    else if (quote) { if (c === quote) quote = ''; }
    else if (c === '"' || c === "'") quote = c;
    else if (c === '{') depth += 1;
    else if ((c === '}' && (depth -= 1) === 0) || (c === ';' && depth === 0)) {
      const text = css.slice(start, i + 1);
      rules.push({ text, marks: [...new Set(text.match(/data-astro-cid-[\w-]+/g))] });
      start = i + 1;
    }
  }
  if (css.slice(start).trim()) rules.push({ text: css.slice(start), marks: [] });
  return rules;
}

/** The rules that can match on this page: those without a component mark, and those with a mark the page holds. */
export const stylesFor = (rules, html) => {
  const present = new Set(html.match(/data-astro-cid-[\w-]+/g));
  return rules.filter(({ marks }) => !marks.length || marks.some((mark) => present.has(mark))).map(({ text }) => text).join('');
};

export default function pageStyles() {
  return {
    name: 'page-styles',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const assets = join(root, '_astro');
        const pages = readdirSync(root, { recursive: true }).filter((file) => file.endsWith('.html')).map((file) => join(root, file));
        const html = new Map(pages.map((file) => [file, readFileSync(file, 'utf8')]));
        const made = new Set();
        for (const name of readdirSync(assets).filter((file) => file.endsWith('.css'))) {
          const rules = rulesOf(readFileSync(join(assets, name), 'utf8'));
          if (!rules.some(({ marks }) => marks.length)) continue;
          for (const [file, text] of html) {
            if (!text.includes(name)) continue;
            const css = stylesFor(rules, text);
            const own = `page.${createHash('sha256').update(css).digest('base64url').slice(0, 8)}.css`;
            if (!made.has(own)) writeFileSync(join(assets, own), css);
            made.add(own);
            html.set(file, text.replaceAll(name, own));
          }
          rmSync(join(assets, name));
        }
        for (const [file, text] of html) writeFileSync(file, text);
        logger.info(`${made.size} stylesheets for ${pages.length} pages`);
      },
    },
  };
}
