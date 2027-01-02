// The brand kit, its documents and the shared texts behind them (src/data/brand.mjs).
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import sharp from 'sharp';
import * as brand from '../src/data/brand.mjs';
import { translator } from '../src/i18n/pick.mjs';
import { deniedIn } from '../src/lib/deny-list.mjs';
import { FOCUS_PAGES } from '../src/lib/focus-registry.mjs';
import { company } from '../src/site.config.mjs';
import { namesOffice, pdf, plain, textOf, unzip } from './kit-read.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url));
const kit = unzip(read('public/brand/atonota-kit.zip'));
const files = [...kit.keys()];
const flat = (s) => s.replace(/\s+/g, ' ');
const squash = (s) => s.replace(/\s+/g, '');
const LANGS = brand.KIT_LANGUAGES;
const t = (locale, text) => translator(locale)(...text);

test('the shared numbers match the catalogue, the focus registry and the site', () => {
  const catalogue = JSON.parse(read('src/data/product-vision.json'));
  assert.equal(catalogue.length, brand.PLANS.groups);
  assert.equal(catalogue.flatMap((g) => g.items).length, brand.PLANS.products);
  assert.equal(Object.keys(FOCUS_PAGES).length, brand.FIELDS.fields);
  const developments = read('src/content/pages/developments.yaml').toString();
  assert.ok(developments.includes(new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(brand.ANNOUNCED)).replace(',', '')), 'the announcement has this day');
  const states = JSON.parse(read('src/product-status.json')).products;
  for (const p of brand.PRODUCTS.filter((x) => x.record)) assert.deepEqual(p.state, ['tr-TR', 'en-GB', 'de-DE'].map((l) => states[p.record].labels[l]), p.name);
  const tokens = read('src/styles/tokens.css').toString().toLowerCase();
  for (const id of ['ink', 'paper', 'accent', 'link']) assert.ok(tokens.includes(brand.hexOf(id).toLowerCase()), `${id} is a colour of the site`);
});

test('contrast follows WCAG and every pair says what it is for', () => {
  assert.equal(brand.contrast('#000000', '#FFFFFF'), 21);
  for (const p of brand.PAIRS) assert.ok(brand.PAIR_USE[p.use], p.text);
  assert.equal(brand.PAIRS.find((p) => p.text === 'accent' && p.ground === 'paper').use, 'never');
});

test('the kit has exactly the folders the brand page lists, and the manifest is true', () => {
  const folders = [...new Set(files.filter((f) => f.includes('/')).map((f) => f.split('/')[0]))].sort();
  assert.deepEqual(folders, brand.KIT.map((k) => k.folder));
  for (const k of brand.KIT) {
    const kinds = [...new Set(files.filter((f) => f.startsWith(k.folder)).map((f) => f.split('.').pop().toUpperCase()))].sort();
    assert.deepEqual(kinds, k.formats.split(', ').sort(), `${k.folder}: stated formats`);
  }
  const rows = kit.get('MANIFEST.csv').toString().trim().split('\n').slice(1).map((r) => r.split(','));
  assert.deepEqual(rows.map((r) => r[0]), files.filter((f) => f !== 'MANIFEST.csv'));
  for (const [name, bytes, sha] of rows) {
    assert.equal(kit.get(name).length, Number(bytes), name);
    assert.equal(createHash('sha256').update(kit.get(name)).digest('hex'), sha, name);
  }
});

test('no file names the office provider, a banned name or an old spelling', () => {
  const clue = createHash('sha256').update('acmecorp1').digest('hex');
  assert.ok(namesOffice('Ac me corp 1', { torn: true, banned: new Set([clue]) }), 'the check finds a torn name');
  assert.ok(namesOffice('Acme Corp1', { banned: new Set([clue]) }), 'the check finds two words');
  const all = [...kit, ...files.length ? ['guide', 'profile'].flatMap((k) => LANGS.map(([l]) => [brand.documentFile(k, l), read(`public/brand/${brand.documentFile(k, l)}`)])) : []];
  for (const [name, data] of all) {
    const text = textOf(name, data);
    assert.equal(namesOffice(`${name} ${text}`, { torn: !/\.(csv|eml|html|svg)$/.test(name) }), false, name);
    assert.doesNotMatch(text, /idp[\s-]?pass/i, name);
    if (!/\.(eml|csv)$/.test(name)) assert.deepEqual(deniedIn(text.replace(/data:[^"')]+/g, '')), [], name);
  }
  const sources = execFileSync('git', ['ls-files', '-co', '--exclude-standard', 'src', 'public', 'tests', 'scripts'], { encoding: 'utf8' }).trim().split('\n');
  for (const file of sources.filter((f) => existsSync(f) && /\.(mjs|ts|tsx|astro|yaml|json|css|svg|txt|md|html)$/.test(f))) assert.equal(namesOffice(readFileSync(file, 'utf8')), false, file);
});

test('guide and fact sheet exist in four languages, match the site and can be read as text', () => {
  for (const [locale, code] of LANGS) {
    for (const [kind, folder] of [['guide', '02-guide'], ['profile', '04-press']]) {
      const file = brand.documentFile(kind, locale);
      assert.ok(read(`public/brand/${file}`).equals(kit.get(`${folder}/atonota-${kind}-${code}.pdf`)), `${file} is the file in the kit`);
    }
    const guide = pdf(read(`public/brand/${brand.documentFile('guide', locale)}`));
    const sheet = pdf(read(`public/brand/${brand.documentFile('profile', locale)}`));
    for (const doc of [guide, sheet]) assert.ok(doc.fonts.every((f) => /Outfit|JetBrains/.test(f)) && doc.fonts.length, `${locale}: brand typefaces (${doc.fonts})`);
    const g = squash(guide.text);
    for (const c of brand.COLOURS) assert.ok(g.includes(c.hex) && g.includes(squash(t(locale, c.name))), `${locale}: ${c.id}`);
    for (const p of brand.PAIRS) assert.ok(g.includes(squash(new Intl.NumberFormat(locale).format(p.ratio))), `${locale}: contrast ${p.ratio}`);
    for (const list of [brand.SPACE, brand.USAGE.map((u) => u.text), brand.NAMES.map((n) => n.text), brand.VOICE.map((v) => v.write), brand.PERMISSION.steps, [brand.PERMISSION.scope, brand.PERMISSION.texts]]) for (const text of list) assert.ok(g.includes(squash(t(locale, text))), `${locale}: ${text[1]}`);
    const s = flat(sheet.text);
    for (const text of [brand.SENTENCE, ...brand.LONG, ...brand.PRODUCTS.map((p) => p.state)]) assert.ok(squash(s).includes(squash(t(locale, text))), `${locale}: ${text[1]}`);
    for (const fact of [company.legal_company_name, company.registered_address, company.tax_office, company.tax_number, company.contact_channels.email]) assert.ok(squash(s).includes(squash(fact)), `${locale}: ${fact}`);
    assert.equal(sheet.pages, 1, `${locale}: the fact sheet stays on one page`);
  }
  assert.match(pdf(read('public/brand/guide-en-us.pdf')).text, /color/i);
  assert.doesNotMatch(pdf(read('public/brand/guide-en-us.pdf')).text, /colour/i);
});

test('logo files are the site logo in all four colourings', async () => {
  const shapes = (svg) => [...svg.toString().matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);
  const source = shapes(read('public/brand/atonota.svg'));
  for (const kind of ['logo', 'symbol']) {
    for (const ground of ['on-light', 'on-dark', 'black', 'white']) {
      const base = `01-logo/${kind}/atonota-${kind}-${ground}`;
      assert.deepEqual(shapes(kit.get(`${base}.svg`)), kind === 'logo' ? source : source.slice(0, 1), base);
      assert.equal(pdf(kit.get(`${base}.pdf`)).pages, 1);
      for (const f of files.filter((n) => n.startsWith(`${base}-`))) {
        const width = Number(/-(\d+)\.png$/.exec(f)[1]);
        const meta = await sharp(kit.get(f)).metadata();
        assert.equal(meta.width, width, f);
        assert.ok(meta.hasAlpha, f);
      }
    }
    const one = kit.get(`01-logo/${kind}/atonota-${kind}-black.svg`).toString();
    assert.deepEqual([...new Set([...one.matchAll(/fill="(#\w+)"/g)].map((m) => m[1].toLowerCase()))], ['#000000']);
  }
  for (const [name] of brand.LOGO_FILES) for (const ext of ['svg', 'png']) assert.ok(statSync(new URL(`../public/brand/${name}.${ext}`, import.meta.url)).size > 200, `${name}.${ext}`);
});

test('social images have the size in their name', async () => {
  const images = files.filter((f) => f.startsWith('05-social/') && f.endsWith('.png'));
  assert.ok(images.length >= 8);
  for (const f of images) {
    const [, w, h] = /(\d+)x(\d+)/.exec(f);
    const meta = await sharp(kit.get(f)).metadata();
    assert.deepEqual([meta.width, meta.height], [Number(w), Number(h)], f);
  }
  for (const f of files.filter((n) => n.startsWith('05-social/editable/'))) {
    const art = kit.get(f).toString();
    const [, size] = /font-size="(\d+)" font-weight="600"/.exec(art);
    assert.equal((art.match(/<tspan/g) ?? []).length, 2, `${f}: a headline of two lines`);
    // A line of 24 letters in the wider German must still end inside the margin; 0.58 is a generous letter width.
    const [, width, , edge] = [...(/viewBox="0 0 (\d+) (\d+)"/.exec(art)), /<tspan x="(\d+)"/.exec(art)[1]];
    assert.ok(24 * 0.58 * size <= width - 2 * edge, `${f}: the headline fits`);
  }
  for (const f of files.filter((n) => n.endsWith('.svg'))) assert.doesNotMatch(kit.get(f).toString().replaceAll('http://www.w3.org/2000/svg', ''), /https?:\/\/|<image|<script/, `${f} loads nothing`);
});

test('templates hold the current texts in every language', () => {
  for (const [locale, code] of LANGS) {
    const dir = `06-templates/${code}/`;
    const release = flat(textOf('x.docx', kit.get(`${dir}press-release-${code}.docx`)));
    const letter = flat(textOf('x.docx', kit.get(`${dir}document-${code}.docx`)));
    const slides = flat(textOf('x.pptx', kit.get(`${dir}presentation-${code}.pptx`)));
    assert.ok(release.includes(flat(t(locale, brand.SHORT))), `${locale}: company text in the press release`);
    for (const text of [release, letter]) assert.ok(text.includes(company.legal_company_name) && text.includes(company.registered_address), `${locale}: company line`);
    assert.ok(slides.includes(flat(t(locale, brand.SENTENCE))) && slides.includes(flat(t(locale, brand.PRODUCTS[0].state))), `${locale}: slides`);
    const parts = unzip(kit.get(`${dir}presentation-${code}.pptx`));
    assert.ok([...parts.keys()].filter((p) => /slideLayouts\/slideLayout\d+\.xml$/.test(p)).length >= 5, 'real layouts');
    const press = flat(textOf('x.docx', kit.get(`04-press/atonota-press-texts-${code}.docx`)));
    const txt = flat(kit.get(`04-press/atonota-press-texts-${code}.txt`).toString());
    for (const text of [brand.SENTENCE, ...brand.LONG]) for (const doc of [press, txt]) assert.ok(doc.includes(flat(t(locale, text))), `${locale}: ${text[1]}`);
  }
});

test('the e-mail signature carries its logo by CID and loads nothing from outside', async () => {
  for (const [, code] of LANGS) {
    const dir = `06-templates/${code}/`;
    const html = kit.get(`${dir}signature-${code}.html`).toString();
    const eml = kit.get(`${dir}signature-${code}.eml`).toString();
    const txt = kit.get(`${dir}signature-${code}.txt`).toString();
    for (const [, src] of html.matchAll(/<img[^>]+src="([^"]+)"/g)) assert.match(src, /^data:image\/png;base64,/, 'the signature to paste carries its picture');
    const part = (type) => Buffer.from(new RegExp(`Content-Type: ${type}[\\s\\S]*?\\r\\n\\r\\n([A-Za-z0-9+/=\\r\\n]+)`).exec(eml)[1], 'base64');
    const sent = part('text/html').toString();
    const img = /<img[^>]+>/.exec(sent)[0];
    assert.match(img, /src="cid:[^"]+"/);
    assert.match(img, /alt="AtonotA"/);
    assert.match(img, /width="\d+"/);
    assert.match(img, /height="\d+"/);
    assert.match(eml, new RegExp(`Content-ID: <${/cid:([^"]+)/.exec(img)[1]}>`));
    for (const text of [html, sent]) {
      assert.doesNotMatch(text, /<svg|<link|url\(|@import|srcset|background=|src="https?:/i);
      for (const [, px] of text.matchAll(/font(?:-size)?:[^;"]*?(\d+)px/g)) assert.ok(Number(px) >= 14, `${code}: ${px}px`);
    }
    for (const text of [txt, part('text/plain').toString()]) {
      assert.doesNotMatch(text, /data:image|cid:|</);
      assert.ok(text.includes(company.registered_address));
    }
    const logo = await sharp(part('image/png')).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const at = (x, y) => [...logo.data.subarray((y * logo.info.width + x) * 4, (y * logo.info.width + x) * 4 + 4)];
    assert.deepEqual(at(logo.info.width / 2, 4), [255, 255, 255, 255], 'white ground inside the picture');
    assert.equal(at(0, 0)[3], 0, 'round corner inside the picture');
    assert.equal(Number(/width="(\d+)"/.exec(img)[1]) * 2, logo.info.width);
  }
});

test('start notes, permission and changes are there in every language; no font file is included', () => {
  for (const [locale, code] of LANGS) {
    const note = (name) => flat(kit.get(`00-start/${name}-${code}.txt`).toString());
    for (const k of brand.KIT) assert.ok(note('read-me').includes(k.folder) && note('read-me').includes(flat(t(locale, k.text))), `${locale}: ${k.folder}`);
    for (const s of [brand.PERMISSION.scope, ...brand.PERMISSION.steps, brand.PERMISSION.partner]) assert.ok(note('usage').includes(flat(t(locale, s))), locale);
    for (const line of brand.PERMISSION.address) assert.ok(note('usage').includes(flat(line)), `${locale}: ${line}`);
    for (const s of [brand.PERMISSION.scope, brand.PERMISSION.texts]) for (const name of ['read-me', 'usage']) assert.ok(note(name).includes(flat(t(locale, s))), `${locale}: ${name}`);
    assert.ok(flat(kit.get(`04-press/atonota-press-texts-${code}.txt`).toString()).includes(flat(t(locale, brand.PERMISSION.texts))), `${locale}: press texts`);
    assert.doesNotMatch(note('read-me'), /doğrudan paylaş|post the PNG files as they are|direkt veröffentlichen/);
    assert.ok(!note('usage').includes(company.contact_channels.email), `${locale}: permission is requested by post`);
    for (const c of brand.CHANGES) for (const item of c.items) assert.ok(note('changes').includes(flat(t(locale, item))), locale);
  }
  assert.deepEqual(files.filter((f) => /\.(ttf|otf|woff2?)$/.test(f)), []);
  const types = kit.get('03-colour-and-type/typefaces.txt').toString();
  for (const f of brand.FONTS) assert.ok(types.includes(f.licence) && types.includes(f.url), f.name);
  const tokens = JSON.parse(kit.get('03-colour-and-type/tokens.json'));
  for (const c of brand.COLOURS) assert.equal(tokens.color[c.id].$value, c.hex);
});

test('the logo needs permission by post; the press texts may be used in full', () => {
  assert.deepEqual(brand.PERMISSION.address, [company.legal_company_name, company.registered_address]);
  for (const text of [brand.PERMISSION.scope, ...brand.PERMISSION.steps].flat()) assert.doesNotMatch(text, /e-?posta|e-?mail/i);
  const post = { 'tr-TR': /postayla izin/, 'en-GB': /permission by post/, 'de-DE': /per Post um Erlaubnis/ };
  const full = { 'tr-TR': /kısa alıntılar[\s\S]*metinlerin tamamını/, 'en-GB': /Short quotations[\s\S]*in full with attribution/, 'de-DE': /Kurze Zitate[\s\S]*diese Texte vollständig/ };
  const read = (id) => readFileSync(new URL(`../src/content/pages/${id}.yaml`, import.meta.url), 'utf8');
  for (const locale of Object.keys(post)) {
    assert.match(t(locale, brand.PERMISSION.scope), post[locale]);
    assert.match(read('media'), post[locale]);
    assert.match(read('terms'), full[locale]);
  }
});
