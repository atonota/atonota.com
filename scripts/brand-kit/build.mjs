// Writes the whole brand kit: public/brand/atonota-kit.zip, the guide and the fact sheet in four languages
// and the single logo files. Texts come from src/data/brand.mjs, company data from src/site.config.mjs,
// the logo from public/brand/atonota.svg. Run after a change there: npm run brand:kit
// "node scripts/brand-kit/build.mjs <folder>" also unpacks the kit into that folder to look at it.
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { chromium } from '@playwright/test';
import { translator } from '../../src/i18n/pick.mjs';
import { company, site } from '../../src/site.config.mjs';
import { CHANGES, COLOURS, EDITION, FONTS, FONT_NOTE, KIT, KIT_LANGUAGES, LOGO_FILES, LONG, PERMISSION, PRODUCTS, SENTENCE, SHORT, documentFile, hexOf } from '../../src/data/brand.mjs';
import { INKS, motion, place, shapes, size, svg } from './art.mjs';
import { FACES, guide, longDate, sheet } from './documents.mjs';
import { docx, factRows, letter, pptx, pressTexts, release } from './office.mjs';
import { W } from './words.mjs';
import { zip } from './zip.mjs';

const publicDir = fileURLToPath(new URL('../../public/brand/', import.meta.url));
const files = new Map();
const add = (name, data) => files.set(name, Buffer.isBuffer(data) ? data : Buffer.from(data));
/** Text files carry a byte order mark, so that simple editors show the letters of every language. */
const note = (name, lines) => add(name, `\uFEFF${lines.flat(Infinity).join('\n')}\n`);

const browser = await chromium.launch();
/** Prints HTML to PDF. The file carries the edition as its date, so the same input gives the same file. */
async function print(html, options = {}) {
  const page = await browser.newPage();
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const spill = await page.evaluate(() => [...document.querySelectorAll('section')].findIndex((s) => s.scrollHeight > s.clientHeight + 1 || [...s.querySelectorAll('table,ol,dl,.grid,.space')].some((x) => x.getBoundingClientRect().bottom > (s.querySelector('footer')?.getBoundingClientRect().top ?? Infinity))));
  if (spill >= 0) throw new Error(`page ${spill + 1} of "${await page.title()}" is too full`);
  const pdf = await page.pdf({ printBackground: true, preferCSSPageSize: true, tagged: true, ...options });
  await page.close();
  return Buffer.from(pdf.toString('latin1').replace(/\(D:\d{14}/g, `(D:${EDITION.replaceAll('-', '')}000000`), 'latin1');
}
async function shoot(art, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(`<style>${FACES}html,body{margin:0}svg{display:block}</style>${art}`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ type: 'png', omitBackground: true });
  await page.close();
  return sharp(png).png({ compressionLevel: 9 }).toBuffer();
}
const raster = (art, width) => sharp(Buffer.from(art), { density: 1200 }).resize({ width }).png({ compressionLevel: 9 }).toBuffer();

/* 01 Logo and symbol */
for (const kind of ['logo', 'symbol']) {
  const [w, h] = size(kind);
  for (const ink of Object.keys(INKS)) {
    const base = `01-logo/${kind}/atonota-${kind}-${ink}`;
    add(`${base}.svg`, svg(kind, ink));
    add(`${base}.pdf`, await print(`<title>AtonotA</title><style>@page{size:${w * 4}px ${h * 4}px;margin:0}body{margin:0}svg{display:block;width:${w * 4}px;height:${h * 4 - 1}px}</style>${svg(kind, ink)}`, { tagged: false }));
    for (const width of kind === 'logo' ? [512, 1024, 2048] : [256, 512, 1024]) add(`${base}-${width}.png`, await raster(svg(kind, ink), width));
  }
}
const icon = (ink, ground, share) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="${ground}"/>${place('symbol', ink, 50 - share / 2, 50 - share / 2, share)}</svg>`;
for (const [ink, ground] of [['on-light', hexOf('paper')], ['on-dark', hexOf('night')]]) for (const width of [180, 512, 1024]) add(`01-logo/app-icon/atonota-app-icon-${ink}-${width}.png`, await raster(icon(ink, ground, 62), width));
// The two logo files in public/brand are the source and stay as they are; the symbol is written from them.
for (const [name, , ground] of LOGO_FILES.filter(([, kind]) => kind === 'symbol')) {
  const art = svg('symbol', ground === 'light' ? 'on-light' : 'on-dark');
  writeFileSync(join(publicDir, `${name}.svg`), art);
  writeFileSync(join(publicDir, `${name}.png`), await raster(art, 1024));
}

/* 02 Guide and 04 press */
for (const [locale, code] of KIT_LANGUAGES) {
  const t = translator(locale);
  for (const [kind, folder, make] of [['guide', '02-guide', guide], ['profile', '04-press', sheet]]) {
    const pdf = await print(make(locale, t));
    writeFileSync(join(publicDir, documentFile(kind, locale)), pdf);
    add(`${folder}/atonota-${kind}-${code}.pdf`, pdf);
  }
}

/* 03 Colour and type */
const tokens = {
  $description: `AtonotA design tokens, ${EDITION}`,
  color: Object.fromEntries(COLOURS.map((c) => [c.id, { $type: 'color', $value: c.hex, $description: c.name[1] }])),
  font: { text: { $type: 'fontFamily', $value: ['Outfit', 'Arial', 'sans-serif'] }, code: { $type: 'fontFamily', $value: ['JetBrains Mono', 'monospace'] } },
  weight: { regular: { $type: 'fontWeight', $value: 400 }, medium: { $type: 'fontWeight', $value: 500 }, strong: { $type: 'fontWeight', $value: 600 } },
  space: Object.fromEntries([4, 8, 16, 24, 32, 48, 64].map((n) => [n, { $type: 'dimension', $value: { value: n, unit: 'px' } }])),
};
add('03-colour-and-type/tokens.json', `${JSON.stringify(tokens, null, 2)}\n`);
add('03-colour-and-type/tokens.css', `/* ${tokens.$description} */\n:root {\n${[
  ...COLOURS.map((c) => `--atonota-${c.id}: ${c.hex};`),
  '--atonota-font-text: Outfit, Arial, sans-serif;', "--atonota-font-code: 'JetBrains Mono', monospace;",
  ...Object.entries(tokens.weight).map(([k, v]) => `--atonota-weight-${k}: ${v.$value};`),
  ...Object.keys(tokens.space).map((n) => `--atonota-space-${n}: ${n / 16}rem;`),
].map((l) => `  ${l}`).join('\n')}\n}\n`);
note('03-colour-and-type/typefaces.txt', KIT_LANGUAGES.map(([locale]) => {
  const t = translator(locale);
  return [`${t(...W.type)} (${locale})`, t(...FONT_NOTE), '', FONTS.map((f) => [`${f.name}: ${t(...f.text)}`, `${t(...W.weights)}: ${f.weights}`, `${t(...W.licence)}: ${f.licence}`, f.url, '']), ''];
}));

/* 05 Social media. The PNG files carry only the logo and the address, so they fit every language. */
const rings = (cx, cy, r, line) => `<g fill="none" stroke="${line}" stroke-width="2">${[1, 0.82, 0.64, 0.46].map((k) => `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * k)}"/>`).join('')}</g>`;
const GROUND = { light: { fill: hexOf('paper'), ink: 'on-light', text: hexOf('ink'), small: hexOf('link'), line: '#d9e4de' }, dark: { fill: hexOf('night'), ink: 'on-dark', text: hexOf('reverse'), small: hexOf('night-link'), line: '#17352f' } };
function post(w, h, ground, words) {
  const g = GROUND[ground];
  const edge = Math.round(Math.min(w, h) * 0.09);
  const logo = Math.round(Math.min(w * 0.5, h * 0.62));
  const big = Math.round(Math.min(w, h) * 0.058);
  const logoHeight = (logo * 32) / 138;
  const low = h - edge;
  const head = words ? `<text x="${edge}" y="${Math.round(h * 0.5)}" font-size="${big}" font-weight="600" fill="${g.text}"><tspan x="${edge}">${words[0]}</tspan><tspan x="${edge}" dy="${Math.round(big * 1.18)}">${words[1]}</tspan></text><text x="${edge}" y="${Math.round(h * 0.5 + big * 2.2)}" font-size="${Math.round(big * 0.55)}" fill="${g.text}">${words[2]}</text>` : '';
  const art = words ? place('logo', g.ink, edge, edge, Math.round(logo * 0.62)) : place('logo', g.ink, edge, Math.round((h - logoHeight) / 2), logo);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Outfit, Arial, sans-serif"><title>AtonotA</title><rect width="${w}" height="${h}" fill="${g.fill}"/>${rings(w, Math.round(h * 0.5), Math.round(Math.min(w * 0.42, h * 0.62)), g.line)}${art}${head}<text x="${edge}" y="${low}" font-size="${Math.round(Math.min(w, h) * 0.036)}" font-weight="500" fill="${g.small}">atonota.com</text></svg>\n`;
}
const SIZES = { square: [1080, 1080], portrait: [1080, 1350], story: [1080, 1920], landscape: [1200, 630] };
for (const [name, [w, h]] of Object.entries(SIZES)) for (const ground of ['light', 'dark']) {
  add(`05-social/ready/atonota-${name}-${ground}-${w}x${h}.png`, await shoot(post(w, h, ground), w, h));
  for (const [locale, code] of KIT_LANGUAGES) add(`05-social/editable/${code}/atonota-${name}-${ground}-${w}x${h}-${code}.svg`, post(w, h, ground, [W.headline, W.headline2, W.subline].map((x) => translator(locale)(...x))));
}
/** Cover images keep the logo in the middle: programs cut or cover their edges. */
for (const [w, h, share] of [[1128, 191, 0.3], [1584, 396, 0.3], [2560, 1440, 0.3]]) {
  const g = GROUND.dark;
  const logo = Math.round(w * share);
  add(`05-social/cover/atonota-cover-${w}x${h}.png`, await shoot(`<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${g.fill}"/>${rings(w, h / 2, Math.round(w * 0.26), g.line)}${rings(0, h / 2, Math.round(w * 0.26), g.line)}${place('logo', g.ink, (w - logo) / 2, (h - (logo * 32) / 138) / 2, logo)}</svg>`, w, h));
}
for (const ground of ['light', 'dark']) add(`05-social/profile/atonota-profile-${ground}-800x800.png`, await raster(icon(GROUND[ground].ink, GROUND[ground].fill, 50), 800));

/* 06 Templates and the press texts of 04 */
const logoLight = files.get('01-logo/logo/atonota-logo-on-light-1024.png');
const logoDark = files.get('01-logo/logo/atonota-logo-on-dark-1024.png');
// E-mail: white rounded ground and free space inside the picture, drawn at twice the shown size.
const MAIL = { width: 170, height: 56 };
const mailLogo = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MAIL.width} ${MAIL.height}"><rect width="${MAIL.width}" height="${MAIL.height}" rx="8" fill="#ffffff"/><g transform="translate(16 12)">${shapes('logo', 'on-light')}</g></svg>`), { density: 1200 }).resize({ width: MAIL.width * 2, height: MAIL.height * 2 }).png({ compressionLevel: 9 }).toBuffer();
add('06-templates/signature-logo.png', mailLogo);

const email = company.contact_channels.email;
function signature(t, src) {
  const text = `font-family:Outfit,Arial,sans-serif;color:${hexOf('ink')};background-color:#ffffff`;
  const link = `color:${hexOf('link')};text-decoration:underline`;
  const line = (words, css = 'font-size:14px;line-height:20px') => `<tr><td style="padding:0 16px 4px;${text};${css}">${words}</td></tr>`;
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:480px;background-color:#ffffff">
<tr><td style="padding:0;background-color:#ffffff"><img src="${src}" alt="${site.holdingName}" width="${MAIL.width}" height="${MAIL.height}" style="display:block;border:0;width:${MAIL.width}px;height:${MAIL.height}px;font-family:Arial,sans-serif;font-size:18px;color:${hexOf('ink')}"></td></tr>
${line(t(...W.signName), 'font-size:16px;line-height:24px;font-weight:bold')}
${line(t(...W.signRole))}
${line(company.legal_company_name, 'font-size:14px;line-height:20px;padding-top:8px')}
${line(company.registered_address)}
${line(`<a href="${site.siteUrl}" style="${link}">atonota.com</a>`)}
${line(`<a href="mailto:${email}" style="${link}">${email}</a>`, 'font-size:14px;line-height:20px;padding-bottom:12px')}
</table>`;
}
const wrap = (buffer) => buffer.toString('base64').replace(/.{76}/g, '$&\r\n');
function eml(locale, t, plain) {
  const head = (type, more = '') => `Content-Type: ${type}\r\nContent-Transfer-Encoding: base64\r\n${more}\r\n`;
  const html = `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;background-color:#ffffff">${signature(t, 'cid:logo@atonota.com')}</body></html>`;
  return [
    'From: <name@example.com>', 'To: <name@example.com>', `Subject: =?utf-8?B?${Buffer.from(t(...W.signature)).toString('base64')}?=`, 'X-Unsent: 1', 'MIME-Version: 1.0',
    'Content-Type: multipart/alternative; boundary="atonota-a"', '',
    '--atonota-a', `${head('text/plain; charset=utf-8')}${wrap(Buffer.from(plain))}`,
    '--atonota-a', 'Content-Type: multipart/related; boundary="atonota-r"', '',
    '--atonota-r', `${head('text/html; charset=utf-8')}${wrap(Buffer.from(html))}`,
    '--atonota-r', `${head('image/png; name="logo.png"', 'Content-ID: <logo@atonota.com>\r\nContent-Disposition: inline; filename="logo.png"\r\n')}${wrap(mailLogo)}`,
    '--atonota-r--', '--atonota-a--', '',
  ].join('\r\n');
}

for (const [locale, code] of KIT_LANGUAGES) {
  const t = translator(locale);
  const dir = `06-templates/${code}/`;
  const word = (title, body) => docx({ title, locale, t, body, logo: logoLight });
  add(`${dir}presentation-${code}.pptx`, pptx({ title: `AtonotA: ${t(...W.deckTitle)}`, locale, t, logoLight, logoDark }));
  add(`${dir}document-${code}.docx`, word(t(...W.docTitle), letter(t)));
  add(`${dir}press-release-${code}.docx`, word(t(...W.release), release(t)));
  const plain = [t(...W.signName), t(...W.signRole), '', company.legal_company_name, company.registered_address, 'atonota.com', email, ''].join('\n');
  add(`${dir}signature-${code}.html`, `<!doctype html>\n<html lang="${locale}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t(...W.signature)}</title></head><body style="margin:0;background-color:#ffffff">\n${signature(t, `data:image/png;base64,${mailLogo.toString('base64')}`)}\n</body></html>\n`);
  add(`${dir}signature-${code}.eml`, eml(locale, t, plain));
  add(`${dir}signature-${code}.txt`, `\uFEFF${plain}`);

  add(`04-press/atonota-press-texts-${code}.docx`, word(t(...W.sheet), pressTexts(t)));
  const part = (title, body) => [t(...title), '', body, ''];
  note(`04-press/atonota-press-texts-${code}.txt`, [
    t(...W.sheet), longDate(locale), '', t(...PERMISSION.texts), t(...PERMISSION.credit), '', part(W.one, t(...SENTENCE)), part(W.short, t(...SHORT)), part(W.long, LONG.flatMap((x) => [t(...x), '']).slice(0, -1)),
    part(W.products, PRODUCTS.map((x) => [`${Array.isArray(x.name) ? t(...x.name) : x.name}: ${t(...x.text)}`, t(...x.state), ''])),
    part(W.facts, factRows(t).map(([k, v]) => `${k}: ${v}`)),
  ]);

  /* 00 Start */
  note(`00-start/read-me-${code}.txt`, [
    `AtonotA: ${t(...W.readMe)}`, `${t(...W.edition)}: ${longDate(locale)}`, '', t(...W.readMeIntro), '', t(...W.permission), '', t(...PERMISSION.scope), t(...PERMISSION.texts), t(...W.seeUsage), '', t(...W.folders), '',
    KIT.map((k) => [k.folder, t(...k.text), k.formats, '']), t(...W.tips), '', W.tipList.map((x, i) => `${i + 1}. ${t(...x)}`), '',
    t(...W.signature), '', W.mailFiles.map((x) => `- ${t(...x)}`), '', W.mailTip.map((x, i) => `${i + 1}. ${t(...x)}`), '', t(...W.files), t(...W.noFont), `${t(...W.email)}: ${email}`,
  ]);
  note(`00-start/usage-${code}.txt`, [t(...W.permission), '', t(...PERMISSION.scope), t(...PERMISSION.texts), '', PERMISSION.steps.map((x, i) => `${i + 1}. ${t(...x)}`), '', `${t(...W.postal)}:`, PERMISSION.address, '', t(...PERMISSION.partner), '', `${t(...W.credit)}: ${t(...PERMISSION.credit)}`]);
  note(`00-start/changes-${code}.txt`, [t(...W.changes), '', CHANGES.map((c) => [longDate(locale, c.date), c.items.map((x) => `- ${t(...x)}`), ''])]);
}

/* 07 Motion */
for (const ink of ['on-light', 'on-dark']) add(`07-motion/atonota-motion-${ink}.svg`, motion(ink));
await browser.close();

const names = [...files.keys()].sort();
const folders = [...new Set(names.map((n) => n.split('/')[0]))];
if (folders.join() !== KIT.map((k) => k.folder).join()) throw new Error(`folders differ from KIT: ${folders.join(', ')}`);
const manifest = `file,bytes,sha256\n${names.map((n) => `${n},${files.get(n).length},${createHash('sha256').update(files.get(n)).digest('hex')}`).join('\n')}\n`;
const entries = [...names.map((n) => [n, files.get(n)]), ['MANIFEST.csv', Buffer.from(manifest)]];
const packed = zip(entries, EDITION);
writeFileSync(join(publicDir, 'atonota-kit.zip'), packed);
if (process.argv[2]) for (const [name, data] of entries) {
  mkdirSync(dirname(join(process.argv[2], name)), { recursive: true });
  writeFileSync(join(process.argv[2], name), data);
}
console.log(`public/brand: ${entries.length} files in the kit, ${(packed.length / 1e6).toFixed(1)} MB`);
