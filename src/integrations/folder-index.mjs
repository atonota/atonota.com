// After the build, every page "X.html" whose path "X/" is also a folder gets an identical copy at
// "X/index.html". GitHub Pages then answers both "/de" and "/de/" with the same page.
// The copies keep the canonical address without a trailing slash and are not in the sitemap.
import { copyFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

export function folderIndexCopies(root) {
  const made = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        walk(full);
        continue;
      }
      if (!name.endsWith('.html') || name === 'index.html') continue;
      const folder = full.slice(0, -'.html'.length);
      if (existsSync(folder) && statSync(folder).isDirectory()) {
        copyFileSync(full, join(folder, 'index.html'));
        made.push(join(folder, 'index.html'));
      }
    }
  };
  walk(root);
  return made;
}

export default function folderIndex() {
  return {
    name: 'folder-index-copies',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const made = folderIndexCopies(fileURLToPath(dir));
        logger.info(`${made.length} folder index copies written`);
      },
    },
  };
}
