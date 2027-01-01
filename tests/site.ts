// Loads the content records straight from the YAML files (no Astro) and computes the
// expected published routes with the same pure registry helpers the site uses.
import { readRawRecords } from '../src/lib/raw-records.mjs';
import { withoutDemo } from '../src/lib/demo.mjs';
import { allRoutes } from '../src/lib/site-data.mjs';
import { LOCALE_CODES } from '../src/lib/registry.mjs';
import { SITE_BASE, company } from '../src/site.config.mjs';

/** The records as the site publishes them: demo records unpublished, demo sections left out. */
export function loadRecords() {
  const raw = readRawRecords();
  return Object.fromEntries(Object.entries(raw).map(([name, list]) => [name, list.map(withoutDemo)])) as Record<string, any[]>;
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
  pick(detail('products', 'product-crm'));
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
  path.startsWith('en-gb') ? 'en-GB' : path.startsWith('en-us') ? 'en-US' : path.startsWith('tr') ? 'tr-TR' : 'de-DE';

/** Reason shown for checks whose subject is demo content, which never ships (src/lib/demo.mjs). */
export const HIDDEN = 'demo content is not published (src/lib/demo.mjs); the check returns once real content exists';

/** True when the record has a published route in the locale. */
export const published = (collection: string, id: string, locale = 'de-DE') => ROUTES.some((r) => r.collection === collection && r.id === id && r.locale === locale);

/** Published page routes (relative paths) that show a section of this type, in locale order. */
export function pagesWithSection(type: string): string[] {
  return ROUTES.filter((r) => r.kind === 'page' && (r.record.sections ?? []).some((s: any) => s.type === type)).map((r) => rel(r.path));
}

/** True when a form is shown anywhere: a form section exists and the form endpoint is set. */
export const FORM_SHOWN = pagesWithSection('form').length > 0 && !!company.contact_channels.form_endpoint;

/** The paths of a list that are published (demo pages are left out, see src/lib/demo.mjs). */
export function live(paths: readonly string[]): string[] {
  const on = new Set(ALL_PAGES.map((p) => p.split('?')[0]));
  return paths.filter((p) => on.has(p.split('?')[0]));
}
