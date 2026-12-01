// Formats a figure from the content (stats bands, hero facts, report highlights) in the page locale.
// unit: "plain" (default), "percent" (value in percent), "eur_m" (millions of euro), "year" (no grouping).
export function formatStat(locale, item) {
  const v = Number(item.value);
  let out;
  if (item.unit === 'percent') out = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: item.decimals ?? 1 }).format(v / 100);
  else if (item.unit === 'eur_m') out = new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', notation: 'compact', compactDisplay: 'short', maximumFractionDigits: item.decimals ?? 1 }).format(v * 1e6);
  else if (item.unit === 'year') out = String(v);
  else out = new Intl.NumberFormat(locale, { maximumFractionDigits: item.decimals ?? 1 }).format(v);
  return `${item.prefix ?? ''}${out}${item.suffix ?? ''}`;
}
