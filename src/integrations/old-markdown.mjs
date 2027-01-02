// A page that moved keeps its earlier Markdown address too: "old/address.md" holds the same text as the
// current twin. An HTML page can redirect, a Markdown file cannot, and AI tools may have kept the address.
import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import oldPaths from '../data/old-paths.json' with { type: 'json' };
import { OLD_PAGE_PATHS, localPath } from '../lib/registry.mjs';

/** Copies the current twin of every moved page. `pathOf(id, locale)` gives the current address. */
export function oldMarkdown(root, pathOf) {
  let made = 0;
  const pages = Object.entries(OLD_PAGE_PATHS).map(([id, { also, ...paths }]) => [`pages/${id}`, Object.fromEntries(Object.entries(paths).map(([locale, path]) => [locale, [path]]))]);
  for (const [id, byLocale] of [...Object.entries(oldPaths), ...pages]) for (const [locale, list] of Object.entries(byLocale)) {
    const source = join(root, `${pathOf(id, locale)}.md`);
    if (!existsSync(source)) continue;
    for (const inside of list) {
      const target = join(root, `${localPath(locale, inside)}.md`);
      if (existsSync(target)) continue;
      mkdirSync(dirname(target), { recursive: true });
      copyFileSync(source, target);
      made += 1;
    }
  }
  return made;
}

export default function oldMarkdownFiles() {
  return {
    name: 'old-markdown',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const { readRawRecords } = await import('../lib/raw-records.mjs');
        const { withoutDemo } = await import('../lib/demo.mjs');
        const { allRoutes } = await import('../lib/site-data.mjs');
        const records = Object.fromEntries(Object.entries(readRawRecords()).map(([name, list]) => [name, list.map(withoutDemo)]));
        const paths = new Map(allRoutes(records).map((r) => [`${r.collection}/${r.id} ${r.locale}`, r.path]));
        logger.info(`${oldMarkdown(fileURLToPath(dir), (id, locale) => paths.get(`${id} ${locale}`))} Markdown files kept at earlier addresses`);
      },
    },
  };
}
