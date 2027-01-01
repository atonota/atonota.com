// Interface strings and locale formatting. One message file per locale with the same keys.
// Sentences are whole messages with named placeholders ({name}); plurals use Intl.PluralRules.
// PSEUDO=1 at build time turns on pseudo-localisation: every message grows by about 40 percent
// and uses accented letters, so layout problems with long German text show up early.
import deDE from './de-DE.json' with { type: 'json' };
import enGB from './en-GB.json' with { type: 'json' };
import trTR from './tr-TR.json' with { type: 'json' };
import { site } from '../site.config.mjs';
import { withAmerican } from './american.mjs';
import { DATE_OPTIONS } from './format.mjs';

export { DATE_OPTIONS };

// The language names itself; every other American message is derived from the British one.
const enUS = { language: { name: 'English (US)' } };
export const MESSAGES = withAmerican({ 'de-DE': deDE, 'en-GB': enGB, 'en-US': enUS, 'tr-TR': trTR });
const PSEUDO = typeof process !== 'undefined' && process.env && process.env.PSEUDO === '1';

const ACCENTS = { a: 'á', e: 'é', i: 'í', o: 'ö', u: 'ü', c: 'ç', n: 'ñ', s: 'š', y: 'ý', z: 'ž', A: 'Å', E: 'É', I: 'Î', O: 'Ö', U: 'Ü', C: 'Ç', N: 'Ñ', S: 'Š' };

/** Pseudo-localises a string: accents and words about 40 percent longer; placeholders stay intact. */
export function pseudo(text) {
  return text.replace(/(\{[a-zA-Z]+\})|([\p{L}]+)/gu, (match, placeholder, word) => {
    if (placeholder) return placeholder;
    const accented = [...word].map((ch) => ACCENTS[ch] ?? ch).join('');
    const extra = Math.ceil(word.length * 0.4);
    return accented + accented.slice(0, extra).toLowerCase();
  });
}

function lookup(locale, key) {
  const value = key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), MESSAGES[locale]);
  if (value === undefined || value === null || value === '') {
    throw new Error(`Missing message "${key}" for ${locale}`);
  }
  return value;
}

const BRAND = { holding: site.holdingName };

function fill(text, params) {
  const all = { ...BRAND, ...params };
  return text.replace(/\{([a-zA-Z]+)\}/g, (m, name) => (name in all ? String(all[name]) : m));
}

/** Translates a message key. The holding name is available as {holding}. */
export function t(locale, key, params = {}) {
  const value = lookup(locale, key);
  if (typeof value !== 'string') throw new Error(`Message "${key}" for ${locale} is not a string`);
  return fill(PSEUDO ? pseudo(value) : value, params);
}

/** Plural message: the key holds Intl.PluralRules categories ("one", "other", ...). */
export function tPlural(locale, key, count, params = {}) {
  const forms = lookup(locale, key);
  const category = new Intl.PluralRules(locale).select(count);
  const form = forms[category] ?? forms.other;
  const text = PSEUDO ? pseudo(form) : form;
  return fill(text, { ...params, count: formatNumber(locale, count) });
}

export function formatNumber(locale, value, options = {}) {
  return new Intl.NumberFormat(locale, options).format(value);
}

export function formatDate(locale, iso) {
  return new Intl.DateTimeFormat(locale, DATE_OPTIONS).format(new Date(`${iso}T00:00:00Z`));
}

export function formatList(locale, items) {
  return new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(items);
}

export function sortByText(locale, items, pick) {
  const collator = new Intl.Collator(locale);
  return [...items].sort((a, b) => collator.compare(pick(a), pick(b)));
}

export function messageKeys(locale) {
  const out = [];
  const walk = (node, prefix) => {
    for (const [k, v] of Object.entries(node)) {
      const key = prefix ? `${prefix}.${k}` : k;
      if (v && typeof v === 'object') walk(v, key);
      else out.push(key);
    }
  };
  walk(MESSAGES[locale], '');
  return out;
}

export const isPseudo = PSEUDO;
