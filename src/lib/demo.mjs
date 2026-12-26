// Demo content never ships (owner's decision, 26 December 2026). Sample records and sections keep
// `demo: true` in the content files as the owner's checklist (npm run demo:report), but the site
// leaves them out: a demo record is published in no language, and a demo section is dropped.
// The build guard (src/integrations/demo-guard.mjs) then checks that no address of a demo record
// reached the built pages, the sitemap or the llms files.
import { DETAIL_TEMPLATES, LOCALE_CODES, PAGE_REGISTRY, detailPath, localPath, registryPath } from './registry.mjs';

/** The record as the site uses it: unpublished everywhere when it is demo, without demo sections. */
export function withoutDemo(record) {
  if (!record || typeof record !== 'object') return record;
  const out = { ...record };
  if (Array.isArray(record.sections)) out.sections = record.sections.filter((s) => !s?.demo);
  if (record.demo && record.translations) {
    out.translations = Object.fromEntries(Object.entries(record.translations).map(([locale, tr]) => [locale, { ...tr, status: 'draft' }]));
  }
  return out;
}

/**
 * Site-relative addresses of every demo record in every language, read from the records:
 * registry paths for pages, slugs (and old slugs) for detail records. [{ where, path }]
 */
export function demoAddresses(records) {
  const out = [];
  for (const record of records.pages ?? []) {
    if (!record.demo || !PAGE_REGISTRY[record.id]) continue;
    for (const locale of LOCALE_CODES) {
      const path = registryPath(record.id, locale);
      // The home page has no path of its own; it is never demo.
      if (path) out.push({ where: `pages/${record.id}`, path: localPath(locale, path) });
    }
  }
  for (const collection of Object.keys(DETAIL_TEMPLATES)) {
    for (const record of records[collection] ?? []) {
      if (!record.demo) continue;
      for (const locale of LOCALE_CODES) {
        const slugs = [record.translations?.[locale]?.slug, record.old_slugs?.[locale]].filter(Boolean);
        for (const slug of slugs) out.push({ where: `${collection}/${record.id}`, path: localPath(locale, detailPath(collection, slug, locale)) });
      }
    }
  }
  return out;
}

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Demo addresses found in a text. An address counts as a whole path or as the start of a longer one. */
export function leaksIn(text, addresses) {
  return addresses.filter((a) => new RegExp(`${escape(a.path)}(?![a-z0-9-])`).test(text));
}
