// Loads the content records straight from the YAML files (no Astro) and computes the
// expected published routes with the same pure registry helpers the site uses.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { fillTokens } from '../src/loaders/yaml-records.mjs';
import { COLLECTIONS, allRoutes } from '../src/lib/site-data.mjs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { SITE_BASE } from '../src/site.config.mjs';

export function loadRecords() {
  const records: Record<string, any[]> = {};
  for (const name of COLLECTIONS) {
    const dir = join(process.cwd(), 'src', 'content', name);
    records[name] = readdirSync(dir)
      .filter((f) => f.endsWith('.yaml'))
      .map((f) => fillTokens(parse(readFileSync(join(dir, f), 'utf8')), f));
  }
  return records;
}

export const RECORDS = loadRecords();
export const ROUTES: any[] = allRoutes(RECORDS);

/** Site-relative path without the base, as Playwright's baseURL expects ("de/portfolio"). */
export const rel = (path: string) => path.slice(SITE_BASE.length + 1);

/** Every published HTML page plus the 404 page. The root redirect has its own test. */
export const ALL_PAGES: string[] = [...ROUTES.map((r) => rel(r.path)), '404.html'];

/** One page of each kind in each locale, for the slower checks. */
export const SAMPLE_PAGES: string[] = (() => {
  const out: string[] = [];
  const pick = (pred: (r: any) => boolean) => {
    for (const locale of LOCALE_CODES) {
      const r = ROUTES.find((x) => x.locale === locale && pred(x));
      if (r) out.push(rel(r.path));
    }
  };
  const page = (id: string) => (r: any) => r.kind === 'page' && r.id === id;
  const detail = (collection: string, id?: string) => (r: any) => r.kind === 'detail' && r.collection === collection && (!id || r.id === id);
  for (const id of ['home', 'about', 'approach', 'value_creation', 'leadership', 'governance', 'responsibility', 'portfolio']) pick(page(id));
  pick(detail('portfolio', 'corecore'));
  pick(detail('portfolio', 'idp-pass'));
  for (const id of ['investors', 'reports']) pick(page(id));
  pick(detail('reports'));
  for (const id of ['calendar', 'shareholders', 'presentations', 'news']) pick(page(id));
  pick(detail('news'));
  pick(page('careers'));
  pick(detail('jobs'));
  for (const id of ['partners', 'contact', 'impressum', 'privacy', 'cookies', 'accessibility', 'site_map']) pick(page(id));
  out.push('404.html');
  return out;
})();

/** Path of a published route by collection, id and locale, relative to the base ("de/kontakt"). */
export function pathOf(collection: string, id: string, locale: string) {
  const r = ROUTES.find((x) => x.collection === collection && x.id === id && x.locale === locale);
  if (!r) throw new Error(`No published route for ${collection}/${id} in ${locale}`);
  return rel(r.path);
}

export const localeOfPath = (path: string) =>
  path.startsWith('en-gb') ? 'en-GB' : path.startsWith('tr') ? 'tr-TR' : 'de-DE';
