// White label guard: scans files (names and text) for banned stack and vendor names, compared by
// SHA-256 hash (src/lib/deny-list.mjs). Usage: node scripts/check-deny.mjs [folder ...]
// Default folders: src and public. The build also scans dist (src/integrations/deny-guard.mjs).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CRAWLER_FILES, deniedIn } from '../src/lib/deny-list.mjs';

const TEXT = new Set(['.html', '.htm', '.xml', '.txt', '.json', '.js', '.mjs', '.ts', '.css', '.svg', '.astro', '.yaml', '.yml', '.md', '.webmanifest', '.map', '.tsx']);

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
}

/** Problems in one folder: "path: name|line N: hash…". Paths are relative to the folder's parent. */
export function scan(folder, { root = folder } = {}) {
  const out = [];
  for (const file of walk(folder)) {
    const rel = relative(root, file).split('\\').join('/');
    const allowAi = CRAWLER_FILES.has(rel) || CRAWLER_FILES.has(relative(join(root, '..'), file).split('\\').join('/'));
    for (const h of deniedIn(rel, { allowAi })) out.push(`${rel}: file name ${h}`);
    if (!TEXT.has(extname(file).toLowerCase()) || statSync(file).size > 8 * 1024 * 1024) continue;
    const lines = readFileSync(file, 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const h of deniedIn(line, { allowAi })) out.push(`${rel}:${i + 1}: ${h}`);
    });
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const folders = process.argv.slice(2).length ? process.argv.slice(2) : ['src', 'public'];
  const problems = folders.flatMap((f) => scan(f, { root: f === 'src' ? '.' : f }));
  if (problems.length) {
    console.error(`White label guard: ${problems.length} banned name(s) found (hash prefixes; the clear list is not in the repository):`);
    for (const p of problems.slice(0, 50)) console.error(`  ${p}`);
    process.exit(1);
  }
  console.log(`White label guard: ${folders.join(', ')} clean`);
}
