// The files in public/brand as the pages link them: address, type and real size. A missing file stops the build.
import { statSync } from 'node:fs';

/** "93 KB", "2,4 KB" or "3,7 MB" in the reader's language. */
export function sizeText(bytes, locale) {
  const big = bytes >= 1e6;
  const value = bytes / (big ? 1e6 : 1e3);
  return `${new Intl.NumberFormat(locale, { maximumFractionDigits: !big && value >= 10 ? 0 : 1 }).format(value)} ${big ? 'MB' : 'KB'}`;
}

export function brandFile(name, locale) {
  const entry = statSync(`public/brand/${name}`, { throwIfNoEntry: false });
  if (!entry?.isFile() || !entry.size) throw new Error(`public/brand/${name} is missing. Run: npm run brand:kit`);
  return { href: `/brand/${name}`, type: name.split('.').pop().toUpperCase(), size: sizeText(entry.size, locale) };
}
