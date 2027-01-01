// Reads the brand kit the way a visitor's programs do: ZIP entries, the text of PDF pages and the text
// of Word and PowerPoint files. Used by tests/brand.test.mjs; it needs nothing but Node.
import { createHash } from 'node:crypto';
import { inflateRawSync, inflateSync } from 'node:zlib';

/** Entries of a ZIP buffer: Map(name -> Buffer). */
export function unzip(buf) {
  let end = buf.length - 22;
  while (end >= 0 && buf.readUInt32LE(end) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a ZIP file');
  const out = new Map();
  let at = buf.readUInt32LE(end + 16);
  for (let n = buf.readUInt16LE(end + 10); n > 0; n--) {
    const [method, size, nameLength, extra, comment, local] = [buf.readUInt16LE(at + 10), buf.readUInt32LE(at + 20), buf.readUInt16LE(at + 28), buf.readUInt16LE(at + 30), buf.readUInt16LE(at + 32), buf.readUInt32LE(at + 42)];
    const name = buf.toString('utf8', at + 46, at + 46 + nameLength);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    out.set(name, method === 8 ? inflateRawSync(data) : data);
    at += 46 + nameLength + extra + comment;
  }
  return out;
}

const utf16 = (hex) => Buffer.from(hex, 'hex').swap16().toString('utf16le');

/** Glyph number -> character, from a ToUnicode map. */
function unicodeMap(cmap) {
  const map = new Map();
  for (const [, block] of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) for (const [, from, to] of block.matchAll(/<(\w+)>\s*<(\w+)>/g)) map.set(parseInt(from, 16), utf16(to));
  for (const [, block] of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const [, a, b, to] of block.matchAll(/<(\w+)>\s*<(\w+)>\s*<(\w+)>/g)) for (let i = parseInt(a, 16); i <= parseInt(b, 16); i++) map.set(i, String.fromCharCode(parseInt(to, 16) + i - parseInt(a, 16)));
    for (const [, a, , list] of block.matchAll(/<(\w+)>\s*<(\w+)>\s*\[([^\]]*)\]/g)) [...list.matchAll(/<(\w+)>/g)].forEach(([, to], i) => map.set(parseInt(a, 16) + i, utf16(to)));
  }
  return map;
}

/** The text of a PDF written by Chromium, in drawing order. `pages` counts its pages. */
export function pdf(buf) {
  const raw = buf.toString('latin1');
  const objects = new Map();
  for (const m of raw.matchAll(/(?:^|\n)(\d+) 0 obj\s([\s\S]*?)endobj/g)) objects.set(m[1], m[2]);
  const stream = (body) => {
    const at = body.indexOf('stream');
    if (at < 0) return '';
    const data = Buffer.from(body.slice(at + 6).replace(/^\r?\n/, ''), 'latin1');
    return (body.slice(0, at).includes('FlateDecode') ? inflateSync(data, { finishFlush: 2 }) : data).toString('latin1');
  };
  const fonts = new Map();
  const unicode = (ref) => {
    if (!fonts.has(ref)) {
      const to = /\/ToUnicode (\d+) 0 R/.exec(objects.get(ref) ?? '');
      fonts.set(ref, to ? unicodeMap(stream(objects.get(to[1]))) : new Map());
    }
    return fonts.get(ref);
  };
  const names = new Map();
  for (const body of objects.values()) for (const [, list] of body.matchAll(/\/Font\s*<<([\s\S]*?)>>/g)) for (const [, name, ref] of list.matchAll(/\/(\w+) (\d+) 0 R/g)) names.set(name, ref);
  const pages = [...objects.values()].filter((b) => /\/Type\s*\/Page\b/.test(b));
  let text = '';
  for (const page of pages) {
    for (const [, ref] of (/\/Contents (\[[^\]]*\]|\d+ 0 R)/.exec(page)?.[1] ?? '').matchAll(/(\d+) 0 R/g)) {
      let map = new Map();
      for (const m of stream(objects.get(ref)).matchAll(/\/(\w+) [\d.-]+ Tf|<([0-9A-Fa-f]+)>|\bET\b/g)) {
        if (m[1]) map = unicode(names.get(m[1]));
        else if (m[2]) for (let i = 0; i < m[2].length; i += 4) text += map.get(parseInt(m[2].slice(i, i + 4), 16)) ?? '';
        else text += ' ';
      }
    }
    text += '\n';
  }
  return { pages: pages.length, text: text.replace(/[ \u00a0]+/g, ' '), fonts: [...raw.matchAll(/\/BaseFont \/([\w+-]+)/g)].map((m) => m[1]) };
}

const entity = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
/** Words of an XML or HTML text without its tags. */
export const plain = (xml) => xml.replace(/<\/(?:w:p|a:p|p|tr|td|div|h\d)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|apos);/g, (_, e) => entity[e]);

/** Readable text of any kit file, or '' for a picture. Office files are opened as the ZIP files they are. */
export function textOf(name, data) {
  if (/\.(docx|pptx)$/.test(name)) return [...unzip(data)].filter(([n]) => /\.(xml|rels)$/.test(n)).map(([n, d]) => `${n}\n${plain(d.toString('utf8'))}`).join('\n');
  if (/\.pdf$/.test(name)) return pdf(data).text;
  if (/\.(svg|txt|csv|css|json|html|eml)$/.test(name)) return data.toString('utf8');
  return '';
}

const sha = (word) => createHash('sha256').update(word).digest('hex');
/**
 * The name of the office provider must not appear anywhere (owner, 2 January 2027). Only hashes of the
 * name are kept here: its first word and its first two words without the space.
 */
const OFFICE = new Set(['bdde2e5e8d3818f2d1a6212cb25497354b063ed4168cd30d01471bc531c16260', '605b54b707861aee5387648094676cac35e8c49c154c96bb28e7f6bf67f76a9e']);
/** True when the text names the office provider; `torn` also finds the name in text split by a PDF. */
export function namesOffice(text, { torn = false, banned = OFFICE, length = 9 } = {}) {
  const words = text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const seen = new Set();
  words.forEach((w, i) => { seen.add(w); seen.add(w + (words[i + 1] ?? '')); });
  if (torn) {
    const all = words.join('');
    for (let i = 0; i + length <= all.length; i++) seen.add(all.slice(i, i + length));
  }
  for (const w of seen) if (banned.has(sha(w))) return true;
  return false;
}
