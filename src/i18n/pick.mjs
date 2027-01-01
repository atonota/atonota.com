// Picks the reader's text where a component keeps its languages side by side.
import { american, withAmerican } from './american.mjs';

/** Changes British text for American readers and leaves every other language as it is. */
export const spelling = (locale) => (locale === 'en-US' ? american : (value) => value);

/** t(turkish, english, german) for a locale. */
export function translator(locale) {
  const spell = spelling(locale);
  return (tr, en, de) => (locale.startsWith('tr') ? tr : locale.startsWith('de') ? de : spell(en));
}

/** The entry of a { 'tr-TR', 'en-GB', 'de-DE' } map for a locale. */
export const pick = (map, locale) => withAmerican(map)[locale];
