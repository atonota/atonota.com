// The brand guide and the press fact sheet as HTML; scripts/brand-kit/build.mjs prints them to PDF.
// The static Outfit files are used on purpose: Chromium tears words apart in the text of a PDF when the
// typeface is variable, and then nobody can search or copy the document.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { company } from '../../src/site.config.mjs';
import { COLOURS, EDITION, FONTS, FONT_NOTE, LOGO, LONG, NAMES, PAIRS, PAIR_USE, PERMISSION, PRODUCTS, SENTENCE, SPACE, USAGE, VOICE, hexOf, rgbOf } from '../../src/data/brand.mjs';
import { shapes, svg } from './art.mjs';
import { factRows } from './office.mjs';
import { W } from './words.mjs';

const require = createRequire(import.meta.url);
const face = (family, file, weight, range) => `@font-face{font-family:${family};font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(require.resolve(file)).toString('base64')}) format('woff2');unicode-range:${range}}`;
const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212';
const EXTRA = 'U+0100-0130,U+0132-0151,U+0154-02BA,U+1E00-1E9F';
export const FACES = [400, 500, 600].flatMap((w) => [face('Outfit', `@fontsource/outfit/files/outfit-latin-${w}-normal.woff2`, w, LATIN), face('Outfit', `@fontsource/outfit/files/outfit-latin-ext-${w}-normal.woff2`, w, EXTRA)]).join('')
  + face('"JetBrains Mono"', '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2', 400, LATIN);

const c = Object.fromEntries(COLOURS.map((x) => [x.id, x.hex]));
const BASE = `${FACES}*{box-sizing:border-box;margin:0}html{font:400 15px/1.5 Outfit,Arial,sans-serif;font-kerning:none;font-variant-ligatures:none;color:${c.ink};-webkit-print-color-adjust:exact}
code{font-family:"JetBrains Mono",monospace;font-size:14px}a{color:${c.link};text-decoration:none}ul,ol{padding:0}table{border-collapse:collapse;width:100%}th,td{text-align:left;vertical-align:top;font-weight:400}th{font-weight:600}svg{display:block}`;
export const longDate = (locale, iso = EDITION) => new Intl.DateTimeFormat(locale, { dateStyle: 'full', timeZone: 'UTC' }).format(new Date(iso));
const html = (locale, title, css, body) => `<!doctype html><html lang="${locale}"><head><meta charset="utf-8"><title>${title}</title><style>${BASE}${css}</style></head><body>${body}</body></html>`;

/** Right and wrong examples, drawn on a field of 220 by 124. */
export function example(id) {
  const [w, h, lw] = [220, 124, 138];
  const [x, y] = [(w - lw) / 2, (h - 32) / 2];
  const dark = id === 'dark' || id === 'contrast';
  const ink = { dark: 'on-dark', mono: 'black' }[id] ?? 'on-light';
  const art = id === 'recolour' ? shapes('logo', ink).replace('#0f2620', '#7a3ea8').replace('#1db992', '#f08c00') : shapes('logo', ink);
  const change = { stretch: 'translate(25 46) scale(1.23 .72)', rotate: 'translate(110 62) rotate(-18) translate(-69 -16)' }[id] ?? `translate(${x} ${y})`;
  const extra = id === 'shadow' ? `<rect x="${x - 14}" y="${y - 14}" width="${lw + 28}" height="60" fill="none" stroke="#7a8a84" stroke-width="2"/><g transform="translate(${x + 3} ${y + 4})" opacity=".3">${shapes('logo', 'black')}</g>` : '';
  return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><rect width="${w}" height="${h}" rx="8" fill="${dark ? c.night : id === 'mono' ? '#ffffff' : c.paper}"/>${extra}<g transform="${change}">${art}</g></svg>`;
}
const mark = (ok) => `<svg class="mark" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="${ok ? c.link : '#b3261e'}"/><path d="${ok ? 'M5.5 10.5l3 3 6-7' : 'M6.5 6.5l7 7m0-7l-7 7'}" fill="none" stroke="#fff" stroke-width="2"/></svg>`;

/** Clear space drawing: the logo, the field of 1X around it and the letter X on each side. */
function clearSpace() {
  const [X, w, h] = [LOGO.unit, LOGO.width, LOGO.height];
  const mid = 'text-anchor="middle" dominant-baseline="central"';
  return `<svg viewBox="${-X - 2} ${-X - 2} ${w + 2 * X + 4} ${h + 2 * X + 4}" role="img" aria-label="1X"><rect x="${-X}" y="${-X}" width="${w + 2 * X}" height="${h + 2 * X}" fill="#d5f3ea"/><rect width="${w}" height="${h}" fill="${c.paper}"/>${shapes('logo', 'on-light')}<rect x="${-X}" y="${-X}" width="${w + 2 * X}" height="${h + 2 * X}" fill="none" stroke="${c.link}" stroke-width=".5" stroke-dasharray="2 2"/><g font-size="7" font-weight="600" fill="${c.link}"><text x="${-X / 2}" y="${h / 2}" ${mid}>X</text><text x="${w + X / 2}" y="${h / 2}" ${mid}>X</text><text x="${w / 2}" y="${-X / 2}" ${mid}>X</text><text x="${w / 2}" y="${h + X / 2}" ${mid}>X</text></g></svg>`;
}

const GUIDE = `@page{size:297mm 167mm;margin:0}
section{width:297mm;height:167mm;padding:13mm 18mm 18mm;position:relative;break-after:page;overflow:hidden;background:#fff}section:last-child{break-after:auto}
h1{font-size:52px;line-height:1.1;font-weight:600}h2{font-size:32px;line-height:1.15;font-weight:600;margin-bottom:8px}h3{font-size:18px;line-height:1.3;font-weight:600}.lead{font-size:17px;max-width:200mm;margin-bottom:22px}
footer{position:absolute;left:18mm;right:18mm;bottom:8mm;display:flex;justify-content:space-between;align-items:center;font-size:14px}footer svg{width:110px}
.cover{background:${c.night};color:${c.reverse};display:grid;align-content:space-between}.cover svg{width:310px}.cover p{font-size:20px;max-width:180mm;margin-top:18px}.cover .date{font-size:16px;color:${c['night-link']};margin:0}
.grid{display:grid;gap:18px}.four{grid-template-columns:repeat(4,1fr)}.two{grid-template-columns:1fr 1fr;gap:16px 44px}
.tile{border-radius:8px;height:150px;display:grid;place-items:center;margin-bottom:8px}.tile svg{width:160px}.symbols .tile{height:120px}.symbols .tile svg{width:56px}
.mark{width:20px;height:20px;flex:none}.verdict{display:flex;gap:8px;align-items:center;margin:8px 0 2px;font-weight:600}.examples{gap:16px 18px}.examples p{font-size:14px;line-height:1.4}
.swatches{display:grid;grid-template-columns:repeat(7,1fr);gap:12px;margin:24px 0 0}.swatches i{display:block;height:230px;border-radius:8px;margin-bottom:8px}.swatches b{display:block;font-weight:600;font-size:14px;line-height:1.25;min-height:36px}.swatches code{display:block;font-size:14px;line-height:1.5}
.lines tr{border-top:1px solid #8fa39a}.lines tr:last-child{border-bottom:1px solid #8fa39a}.lines{font-size:16px}.lines th,.lines td{padding:9px 18px 9px 0;line-height:1.35}.chip{display:inline-block;border-radius:5px;padding:2px 12px;min-width:120px}
.names th,.names td,.voice th,.voice td{padding:14px 18px 14px 0}.voice td,.voice th{width:33.3%}
ol{list-style:none;counter-reset:n;display:grid;gap:12px}ol li{counter-increment:n;display:grid;grid-template-columns:36px 1fr;font-size:17px}ol li::before{content:counter(n);font-weight:600;color:${c.link}}
.space{display:grid;grid-template-columns:150mm 1fr;gap:44px;align-items:center}.space li{display:block;margin-bottom:12px;font-size:17px}.min{display:flex;gap:44px;align-items:end;margin-top:26px}
.font{font-size:46px;line-height:1.15}.font.mono{font-family:"JetBrains Mono";font-size:38px}.glyphs{font-size:19px;margin:10px 0}dl{display:grid;grid-template-columns:auto 1fr;gap:3px 18px;margin-top:10px}dt{font-weight:600}dd{margin:0}`;

export function guide(locale, t) {
  const number = (n) => new Intl.NumberFormat(locale).format(n);
  const name = (id) => t(...COLOURS.find((x) => x.id === id).name);
  const grounds = [['on-light', c.paper, W.onLight], ['on-dark', c.night, W.onDark], ['black', '#ffffff;box-shadow:inset 0 0 0 1px #c9d5cf', W.black], ['white', '#0b6d55', W.white]];
  const tiles = (kind) => grounds.map(([ink, ground, label]) => `<div><div class="tile" style="background:${ground}">${svg(kind, ink)}</div>${kind === 'logo' ? `<h3>${t(...label)}</h3>` : ''}</div>`).join('');
  const inner = [
    `<h2>${t(...W.logo)}</h2><p class="lead">${t(...W.logoText)}</p><div class="grid four">${tiles('logo')}</div><div class="grid four symbols" style="margin-top:24px">${tiles('symbol')}</div>`,
    `<h2>${t(...W.space)}</h2><div class="space" style="margin-top:22px"><div>${clearSpace()}</div><ul>${SPACE.map((x) => `<li>${t(...x)}</li>`).join('')}</ul></div><h3 style="margin-top:38px">${t(...W.smallest)}</h3><div class="min" style="margin-top:14px"><div>${svg('logo', 'on-light', ` width="${LOGO.minLogo}"`)}<p style="margin-top:8px">${LOGO.minLogo} px</p></div><div>${svg('symbol', 'on-light', ` width="${LOGO.minSymbol}"`)}<p style="margin-top:8px">${LOGO.minSymbol} px</p></div></div>`,
    `<h2>${t(...W.usage)}</h2><div class="grid four examples" style="margin-top:18px">${USAGE.map((u) => `<div>${example(u.id)}<p class="verdict">${mark(u.ok)}${t(...(u.ok ? W.right : W.wrong))}</p><p>${t(...u.text)}</p></div>`).join('')}</div>`,
    `<h2>${t(...W.colours)}</h2><div class="swatches">${COLOURS.map((x) => `<div><i style="background:${x.hex}${x.id === 'paper' || x.id === 'reverse' ? ';box-shadow:inset 0 0 0 1px #c9d5cf' : ''}"></i><b>${t(...x.name)}</b><code>${x.hex}</code><code>${rgbOf(x.hex).join(' ')}</code></div>`).join('')}</div>`,
    `<h2>${t(...W.contrast)}</h2><p class="lead">${t(...W.contrastText)}</p><table class="lines"><thead><tr><th>${t(...W.sample)}</th><th>${t(...W.pair)}</th><th>${t(...W.ratio)}</th><th>${t(...W.use)}</th></tr></thead><tbody>${PAIRS.map((p) => `<tr><td><span class="chip" style="color:${hexOf(p.text)};background:${hexOf(p.ground)}${p.ground === 'paper' ? ';box-shadow:inset 0 0 0 1px #c9d5cf' : ''}">AtonotA</span></td><td>${name(p.text)}, ${name(p.ground)}</td><td>${number(p.ratio)}</td><td>${t(...PAIR_USE[p.use])}</td></tr>`).join('')}</tbody></table>`,
    `<h2>${t(...W.type)}</h2><p class="lead">${t(...FONT_NOTE)}</p><div class="grid two">${FONTS.map((f, i) => `<div><p class="font${i ? ' mono' : ''}">${f.name}</p><p class="glyphs"${i ? ' style="font-family:\'JetBrains Mono\'"' : ''}>${i ? '#0F2620 0123456789<br>abcdefghijklmnopqrstuvwxyz' : 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ<br>abcçdefgğhıijklmnoöprsştuüvyz<br>ÄÖÜß 0123456789'}</p><p>${t(...f.text)}</p><dl><dt>${t(...W.weights)}</dt><dd>${f.weights}</dd><dt>${t(...W.licence)}</dt><dd>${f.licence}</dd><dt>${t(...W.web)}</dt><dd><a href="${f.url}">${f.url.replace('https://', '').replace('www.', '').replace(/\/$/, '')}</a></dd></dl></div>`).join('')}</div>`,
    `<h2>${t(...W.names)}</h2><table class="lines names" style="margin-top:18px"><thead><tr><th>${t(...W.write)}</th><th>${t(...W.avoid)}</th><th>${t(...W.use)}</th></tr></thead><tbody>${NAMES.map((n) => `<tr><th style="font-size:18px">${n.right}</th><td>${n.wrong.join(', ')}</td><td>${t(...n.text)}</td></tr>`).join('')}</tbody></table>`,
    `<h2>${t(...W.voice)}</h2><table class="lines voice" style="margin-top:18px"><thead><tr><th>${t(...W.rule)}</th><th>${t(...W.avoid)}</th><th>${t(...W.write)}</th></tr></thead><tbody>${VOICE.map((v) => `<tr><th>${t(...v.rule)}</th><td>${t(...v.avoid)}</td><td>${t(...v.write)}</td></tr>`).join('')}</tbody></table>`,
    `<h2>${t(...W.permission)}</h2><p class="lead" style="max-width:245mm">${t(...PERMISSION.scope)}</p><ol>${PERMISSION.steps.map((x) => `<li><span>${t(...x)}</span></li>`).join('')}</ol><p style="margin:20px 0 0;max-width:245mm">${t(...PERMISSION.texts)}</p><p style="margin:4px 0 12px;max-width:245mm">${t(...PERMISSION.partner)}</p><dl><dt>${t(...W.postal)}</dt><dd>${PERMISSION.address.join('<br>')}</dd><dt>${t(...W.credit)}</dt><dd>${t(...PERMISSION.credit)}</dd></dl>`,
  ];
  const cover = `<section class="cover">${svg('logo', 'on-dark')}<div><h1>${t(...W.guide)}</h1><p>${t(...W.guideIntro)}</p></div><p class="date">${t(...W.edition)}: ${longDate(locale)}</p></section>`;
  return html(locale, `AtonotA: ${t(...W.guide)}`, GUIDE, cover + inner.map((x, i) => `<section>${x}<footer>${svg('logo', 'on-light')}<span>${i + 2}</span></footer></section>`).join(''));
}

const SHEET = `@page{size:A4;margin:12mm 18mm}html{font-size:14px}header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}header svg{width:170px}h1{font-size:30px;line-height:1.15;font-weight:600;margin-bottom:8px}
h2{font-size:19px;line-height:1.3;font-weight:600;margin:16px 0 5px;break-after:avoid}h3{font-size:15px;font-weight:600}p+p{margin-top:8px}.one{font-size:20px;line-height:1.4}
table tr{border-top:1px solid #8fa39a}table tr:last-child{border-bottom:1px solid #8fa39a}th,td{padding:7px 16px 7px 0;line-height:1.4}th{width:38mm}tr{break-inside:avoid}`;
export function sheet(locale, t) {
  const product = (x) => (Array.isArray(x.name) ? t(...x.name) : x.name);
  return html(locale, `AtonotA: ${t(...W.sheet)}`, SHEET, `<header>${svg('logo', 'on-light')}<span>${longDate(locale)}</span></header><h1>${t(...W.sheet)}</h1><p class="one">${t(...SENTENCE)}</p><p style="margin-top:8px">${t(...PERMISSION.texts)} ${t(...PERMISSION.credit)}</p>
<h2>${t(...W.long)}</h2>${LONG.map((x) => `<p>${t(...x)}</p>`).join('')}
<h2>${t(...W.products)}</h2><table>${PRODUCTS.map((x) => `<tr><th>${product(x)}</th><td>${t(...x.text)}<br><b style="font-weight:600">${t(...x.state)}</b></td></tr>`).join('')}</table>
<h2>${t(...W.facts)}</h2><table>${factRows(t).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`);
}
