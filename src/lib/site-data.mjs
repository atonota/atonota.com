// Routes, publication state, relations and alternates, computed from the content records.
// Pure functions: the Astro build and the Node tests pass in the same plain record shape:
// { pages: Record[], portfolio: Record[], news: Record[], reports: Record[], jobs: Record[] }
// where a record is { id, type, translations: { [locale]: { status, title, summary, slug?, ... } }, ... }.
import {
  DETAIL_TEMPLATES,
  LOCALE_CODES,
  PAGE_REGISTRY,
  SYSTEM_PAGES,
  absolute,
  detailPath,
  localPath,
  registryPath,
} from './registry.mjs';

export const DETAIL_COLLECTIONS = ['portfolio', 'news', 'reports', 'jobs', 'products'];
// Products are built from the multilingual catalogue, not YAML files.
export const COLLECTIONS = ['pages', ...DETAIL_COLLECTIONS.filter(c => c !== 'products')];

export function isPublished(record, locale) {
  return record?.translations?.[locale]?.status === 'published';
}

/** The detail template of a record (one template per collection). */
export function templateOf(collection) {
  return collection;
}

export function pageRecord(records, id) {
  return records.pages.find((p) => p.id === id);
}

export function pagePublished(records, id, locale) {
  return isPublished(pageRecord(records, id), locale);
}

/** Site-relative path of a registry page, or null when it is not published in that locale. */
export function pageHref(records, id, locale) {
  return pagePublished(records, id, locale) ? localPath(locale, registryPath(id, locale)) : null;
}

/** Site-relative path of a detail record, or null when it is not published in that locale. */
export function recordHref(records, collection, id, locale) {
  const record = records[collection].find((r) => r.id === id);
  if (!record || !isPublished(record, locale)) return null;
  const template = templateOf(collection, record);
  if (!pagePublished(records, DETAIL_TEMPLATES[template].parent, locale)) return null;
  return localPath(locale, detailPath(template, record.translations[locale].slug, locale));
}

/** Every published route: registry pages and detail records, in every locale. */
export function allRoutes(records) {
  const routes = [];
  for (const id of Object.keys(PAGE_REGISTRY)) {
    const record = pageRecord(records, id);
    if (!record) throw new Error(`The page registry names "${id}" but src/content/pages has no record for it.`);
    for (const locale of LOCALE_CODES) {
      if (!isPublished(record, locale)) continue;
      routes.push({
        kind: 'page',
        collection: 'pages',
        id,
        locale,
        record,
        path: localPath(locale, registryPath(id, locale)),
        indexable: !SYSTEM_PAGES.has(id),
      });
    }
  }
  for (const collection of DETAIL_COLLECTIONS) {
    for (const record of records[collection]) {
      for (const locale of LOCALE_CODES) {
        if (!isPublished(record, locale)) continue;
        const template = templateOf(collection, record);
        const parent = DETAIL_TEMPLATES[template].parent;
        if (!pagePublished(records, parent, locale)) {
          throw new Error(`${collection}/${record.id} is published in ${locale}, but its listing page "${parent}" is not.`);
        }
        routes.push({
          kind: 'detail',
          collection,
          template,
          id: record.id,
          locale,
          record,
          path: localPath(locale, detailPath(template, record.translations[locale].slug, locale)),
          indexable: true,
        });
      }
    }
  }
  const seen = new Map();
  for (const r of routes) {
    if (seen.has(r.path)) throw new Error(`Two records share the address ${r.path}: ${seen.get(r.path)} and ${r.collection}/${r.id}`);
    seen.set(r.path, `${r.collection}/${r.id}`);
  }
  return routes;
}

/** Published language versions of one record: [{ locale, path, url }] in locale order. */
export function alternatesOf(routes, collection, id) {
  return LOCALE_CODES.map((locale) => routes.find((r) => r.collection === collection && r.id === id && r.locale === locale))
    .filter(Boolean)
    .filter((r) => r.indexable)
    .map((r) => ({ locale: r.locale, path: r.path, url: absolute(r.path) }));
}

/** Records of `collection` whose `field` (a list of ids) contains `id`, published in `locale`. */
export function reverse(records, collection, field, id, locale) {
  return records[collection].filter((r) => (r[field] ?? []).includes(id) && isPublished(r, locale));
}

/** Records named in `ids`, published in `locale`, in the given order. */
export function forward(records, collection, ids, locale) {
  return (ids ?? []).map((id) => records[collection].find((r) => r.id === id)).filter((r) => r && isPublished(r, locale));
}

/** Published records of a collection in a locale, sorted by `order` then id. */
export function publishedList(records, collection, locale, filter = () => true) {
  return records[collection]
    .filter((r) => isPublished(r, locale) && filter(r))
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.id.localeCompare(b.id));
}

/** Records shown by a collection section, optionally of some kinds; dated collections newest first. */
export function collectionRecords(records, collection, locale, { kind, kinds, exclude = [] } = {}) {
  const wanted = kinds ?? (kind ? [kind] : null);
  const list = publishedList(records, collection, locale, (r) => !exclude.includes(r.id) && (!wanted || wanted.includes(r.kind)));
  if (list.some((r) => r.date)) list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return list;
}

/**
 * Replaces internal link placeholders in rendered Markdown:
 * href="/~page/trust", "/~products/sdk", "/~solutions/x", "/~resources/x".
 * A placeholder to an unpublished target stops the build.
 */
export function resolveLinks(html, records, locale, where) {
  return html.replace(/href="\/~([a-z_]+)\/([a-z0-9_-]+)([?#][^"]*)?"/g, (m, kind, id, hash = '') => {
    const href = kind === 'page' ? pageHref(records, id, locale) : recordHref(records, kind, id, locale);
    if (!href) throw new Error(`${where}: link to ${kind}/${id} has no published ${locale} target.`);
    return `href="${href}${hash}"`;
  });
}

/** Checks that every published translation is complete compared with the source locale. */
export function validate(records) {
  const problems = [];
  const all = [['pages', records.pages], ...DETAIL_COLLECTIONS.map((c) => [c, records[c]])];
  for (const [collection, list] of all) {
    for (const record of list) {
      const where = `${collection}/${record.id}`;
      for (const locale of LOCALE_CODES) {
        const tr = record.translations?.[locale];
        if (!tr) {
          problems.push(`${where}: no ${locale} translation block`);
          continue;
        }
        if (tr.status !== 'published') continue;
        for (const field of ['title', 'summary']) if (!tr[field]) problems.push(`${where} ${locale}: ${field} is empty`);
        if (collection !== 'pages' && !tr.slug) problems.push(`${where} ${locale}: slug is empty`);
        if (tr.slug && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(tr.slug)) problems.push(`${where} ${locale}: slug "${tr.slug}" is not lowercase ASCII with hyphens`);
        const source = record.translations['de-DE'];
        if (source && source.status === 'published') {
          for (const key of Object.keys(source.blocks ?? {})) {
            if (!tr.blocks?.[key]) problems.push(`${where} ${locale}: block "${key}" is missing`);
          }
          if ((source.faq ?? []).length !== (tr.faq ?? []).length) problems.push(`${where} ${locale}: FAQ count differs from de-DE`);
        }
        for (const id of textIds(record)) {
          if (!tr.texts?.[id]) problems.push(`${where} ${locale}: text for "${id}" is missing`);
        }
      }
    }
  }
  if (problems.length) throw new Error(`Content problems:\n- ${problems.join('\n- ')}`);
}

/** Section types whose items each need their own entry in `texts`. */
const ITEM_TEXT_TYPES = new Set(['pillars', 'stats', 'people', 'offices', 'timeline', 'steps', 'faq', 'accordion', 'cards', 'tabs', 'calendar', 'allocation', 'icons', 'paths', 'bento', 'quotes', 'compare']);

/** Ids whose title and text live in each translation's `texts` map. */
function textIds(record) {
  const ids = [];
  for (const section of record.sections ?? []) {
    ids.push(section.id);
    if (ITEM_TEXT_TYPES.has(section.type)) for (const item of section.items ?? []) ids.push(item.id);
  }
  return ids;
}
