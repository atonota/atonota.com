// Removes image files from dist/_astro that no built file names. Every photo is imported for the
// registry (src/lib/images.ts), so the bundler copies each original even when no published page
// uses it. Those unused files carry the names of sample people and stories (demo content never
// ships, src/lib/demo.mjs), so they are deleted after the build.
import { readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { basename, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const IMAGES = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const TEXT = new Set(['.html', '.css', '.js', '.mjs', '.xml', '.txt', '.json', '.webmanifest', '.svg']);

function walk(dir) {
  return readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
}

/** Deletes unreferenced images under <dist>/_astro and returns their paths relative to dist. */
export function pruneUnusedImages(dist) {
  const files = walk(dist);
  const text = files.filter((f) => TEXT.has(extname(f).toLowerCase())).map((f) => readFileSync(f, 'utf8')).join('\n');
  const removed = [];
  for (const file of files) {
    const rel = relative(dist, file).split('\\').join('/');
    if (!rel.startsWith('_astro/') || !IMAGES.has(extname(file).toLowerCase())) continue;
    if (text.includes(basename(file))) continue;
    rmSync(file);
    removed.push(rel);
  }
  return removed;
}

export default function pruneImages() {
  return {
    name: 'prune-images',
    hooks: {
      'astro:build:done': ({ dir, logger }) => {
        const removed = pruneUnusedImages(fileURLToPath(dir));
        logger.info(`removed ${removed.length} image file(s) that no page uses`);
      },
    },
  };
}
