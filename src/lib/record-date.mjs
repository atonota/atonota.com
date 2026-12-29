// Last change date of a content record: the date of the last commit that touched its file
// (the deploy workflow fetches the full history), else the date the site's statements were checked.
import { execFileSync } from 'node:child_process';
import { site } from '../site.config.mjs';

const cache = new Map();

/** "YYYY-MM-DD" for a record of a collection ("pages", "products", ...). */
export function recordDate(collection, id) {
  const file = collection === 'products' ? 'src/data/product-stories.json' : `src/content/${collection}/${id}.yaml`;
  if (!cache.has(file)) {
    let date = '';
    try {
      date = execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    } catch {
      date = '';
    }
    cache.set(file, /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : site.asOf);
  }
  return cache.get(file);
}
