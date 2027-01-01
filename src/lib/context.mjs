// A small per-page context passed to components: locale, translation and formatting helpers,
// and link builders that only return published targets.
import { t, tPlural, formatDate, formatNumber, formatList } from '../i18n/index.mjs';
import { familyLink } from 'bulunabilirlik/language';
import { LOCALES } from './registry.mjs';
import { pageHref, recordHref, resolveLinks } from './site-data.mjs';

// The sister sites have one English edition, so American readers arrive there.
const PREFIXES = Object.fromEntries(LOCALES.map((l) => [l.code, l.code === 'en-US' ? '/en-gb' : l.prefix]));

export function makeContext({ locale, records, routes, route }) {
  // Sister sites open in the language of this page; every other address stays as it is.
  const external = (href) => familyLink(href, locale, PREFIXES);
  const ctx = {
    locale,
    records,
    routes,
    route,
    t: (key, params) => t(locale, key, params),
    tp: (key, count, params) => tPlural(locale, key, count, params),
    date: (iso) => formatDate(locale, iso),
    number: (value, options) => formatNumber(locale, value, options),
    list: (items) => formatList(locale, items),
    money: (amount) =>
      new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', maximumFractionDigits: amount % 1 ? 2 : 0 }).format(amount),
    /** Translation block of a record in this locale. */
    tr: (record) => record.translations[locale],
    /** Published page link, optionally with query parameters (never indexable). */
    page: (id, query) => {
      const href = pageHref(records, id, locale);
      if (!href) return null;
      const qs = query ? new URLSearchParams(Object.entries(query).filter(([, v]) => v)).toString() : '';
      return qs ? `${href}?${qs}` : href;
    },
    external,
    record: (collection, id) => recordHref(records, collection, id, locale),
    // A paragraph that holds only a link is a standalone control: it gets the full hit area.
    html: (html, where) =>
      resolveLinks(html ?? '', records, locale, where).replace(/<a (href="[^"]+")>((?:[\w-]+\.)+[a-z]{2,})<\/a>/g, '<a translate="no" $1>$2</a>').replace(/href="(https:[^"]+)"/g, (m, href) => `href="${external(href)}"`).replace(/<p>\s*<a href="([^"]+)">([^<]+)<\/a>\s*<\/p>/g, '<p><a class="more" href="$1">$2</a></p>'),
    /** Resolves a target written in content: "/~page/id", "/~collection/id" or an absolute URL. */
    target: (value, where) => {
      const m = /^\/~([a-z_]+)\/([a-z0-9_-]+)$/.exec(value);
      if (!m) return external(value);
      const href = m[1] === 'page' ? pageHref(records, m[2], locale) : recordHref(records, m[1], m[2], locale);
      if (!href) throw new Error(`${where}: target ${value} is not published in ${locale}`);
      return href;
    },
  };
  return ctx;
}
