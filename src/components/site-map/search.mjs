// Search inside the visitor's site map. Runs in the browser and in the Node tests; sends nothing anywhere.

/** Lower case without accents: ı and İ become i, ş becomes s, ß becomes ss. */
export const fold = (text) => text.replace(/[İIı]/g, 'i').toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/\p{M}/gu, '');
/** German keyboards without umlauts: "Gründung" is also found as "gruendung". */
const digraphs = (text) => text.replace(/[äöü]/gi, (c) => ({ ä: 'ae', ö: 'oe', ü: 'ue' })[c.toLowerCase()]);
const parts = (text) => fold(text).match(/[\p{L}\p{N}]+/gu) ?? [];
const joined = (text) => parts(text).join('');

/** Words of a text; "E-İmza" gives e, imza and eimza. */
function words(text) {
  return [...new Set([text, digraphs(text)].flatMap((t) => t.split(/\s+/).flatMap((chunk) => [...parts(chunk), joined(chunk)])))].filter(Boolean);
}

/** Search entry of a page: { title, terms, summary, place } as text, plus any other fields. */
export const makeEntry = (page) => ({
  ...page,
  index: { full: fold(page.title), title: words(page.title), terms: words(page.terms ?? ''), summary: words(page.summary ?? ''), place: words(page.place ?? '') },
});

function scoreWord({ title, terms, summary, place }, word) {
  const starts = (w) => w.startsWith(word);
  const inside = (w) => word.length > 2 && w.includes(word);
  if (title.includes(word)) return 12;
  if (title.some(starts)) return 9;
  if (terms.includes(word)) return 8;
  if (terms.some(starts)) return 6;
  if (title.some(inside)) return 5;
  if (terms.some(inside)) return 3;
  if (place.some(starts)) return 2;
  return word.length > 2 && summary.some(starts) ? 1 : 0;
}

const chunks = (query) => query.trim().split(/\s+/).filter((chunk) => joined(chunk));

/** Entries that hold every word of the query, best first. */
export function search(entries, query) {
  const wanted = chunks(query);
  if (!wanted.length) return [];
  const phrase = fold(query.trim());
  const hits = [];
  entries.forEach((entry, order) => {
    let total = 0;
    for (const chunk of wanted) {
      const whole = scoreWord(entry.index, joined(chunk));
      const each = parts(chunk).map((w) => scoreWord(entry.index, w));
      const score = Math.max(whole, Math.min(...each));
      if (!score) return;
      total += score;
    }
    if (entry.index.full === phrase) total += 20;
    else if (entry.index.full.startsWith(phrase)) total += 5;
    hits.push({ entry, total, order });
  });
  return hits.sort((a, b) => b.total - a.total || a.order - b.order).map((h) => h.entry);
}

function distance(a, b) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i += 1) {
    const next = [i];
    for (let j = 1; j <= b.length; j += 1) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

/** 0 (different) to 1 (equal): forgives one typing mistake in a short word, two in a long one, and endings. */
function closeness(word, other) {
  if (word.length < 3 || other.length < 3) return 0;
  const typos = Math.min(distance(word, other), distance(word, other.slice(0, word.length)) + 0.5);
  const near = typos <= (word.length > 4 ? 2 : 1) ? 1 - typos / word.length : 0;
  let same = 0;
  while (same < Math.min(word.length, other.length) && word[same] === other[same]) same += 1;
  return Math.max(near, same >= 5 ? same / Math.max(word.length, other.length) : 0);
}

/** Close pages for a query without a match, best first. */
export function suggest(entries, query, limit = 4) {
  const wanted = chunks(query).map(joined);
  return entries
    .map((entry, order) => {
      const all = [...entry.index.title, ...entry.index.terms];
      return { entry, order, total: wanted.reduce((sum, w) => sum + Math.max(0, ...all.map((o) => closeness(w, o))), 0) };
    })
    .filter((h) => h.total >= 0.5)
    .sort((a, b) => b.total - a.total || a.order - b.order)
    .slice(0, limit)
    .map((h) => h.entry);
}
