// The logo in its four colourings, drawn from the one source file public/brand/atonota.svg.
// No shape is changed here: only the two fill colours and, for the symbol, the view box.
import { readFileSync } from 'node:fs';
import { COLOURS, LOGO, hexOf } from '../../src/data/brand.mjs';

const source = readFileSync(new URL('../../public/brand/atonota.svg', import.meta.url), 'utf8');
const [symbolPath, wordPath] = [...source.matchAll(/<path d="([^"]+)"\/>/g)].map((m) => m[1]);
const bar = /<rect [^>]*?fill="#1db992"\/>/.exec(source)[0];
if (!symbolPath || !wordPath) throw new Error('public/brand/atonota.svg: the symbol or the wordmark is missing');

/** [letters, bar] of each colouring. */
export const INKS = {
  'on-light': ['#0f2620', hexOf('accent').toLowerCase()],
  'on-dark': [hexOf('reverse').toLowerCase(), hexOf('accent').toLowerCase()],
  black: ['#000000', '#000000'],
  white: ['#ffffff', '#ffffff'],
};
export const size = (kind) => (kind === 'logo' ? [LOGO.width, LOGO.height] : [LOGO.height, LOGO.height]);

/** Shapes only, to place inside another drawing. */
export function shapes(kind, ink) {
  const [letters, line] = INKS[ink];
  return `<g fill="${letters}"><path d="${symbolPath}"/>${bar.replace('#1db992', line)}${kind === 'logo' ? `<path d="${wordPath}"/>` : ''}</g>`;
}
export const svg = (kind, ink, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size(kind).join(' ')}"${extra}><title>AtonotA</title>${shapes(kind, ink)}</svg>\n`;

/** The logo at a place in a larger drawing, `width` units wide. */
export const place = (kind, ink, x, y, width) => `<g transform="translate(${x} ${y}) scale(${+(width / size(kind)[0]).toFixed(5)})">${shapes(kind, ink)}</g>`;

/** Logo animation: it plays once, makes no sound and stays still for people who prefer less motion. */
export const motion = (ink) => svg('logo', ink).replace('</title>', '</title><style>@media (prefers-reduced-motion: no-preference){path{animation:appear 640ms cubic-bezier(.65,0,.35,1) both}rect{transform-origin:16px 20.5px;animation:draw 480ms cubic-bezier(.65,0,.35,1) both}@keyframes appear{from{opacity:0;transform:translateY(2px)}}@keyframes draw{from{transform:scaleX(0)}}}</style>');

export const colour = Object.fromEntries(COLOURS.map((c) => [c.id, c.hex]));
