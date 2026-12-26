// Writes the brand images that live in public/: app icons (from favicon.svg) and the default social
// image (1200 x 630) with the mark, the wordmark and the site summary in Outfit.
// Run after a brand change: npm run brand:images (Chromium draws the social image with the real font).
import { readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { chromium } from '@playwright/test';
import { site } from '../src/site.config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const favicon = readFileSync(`${root}public/favicon.svg`);
mkdirSync(`${root}public/icons`, { recursive: true });
mkdirSync(`${root}public/og`, { recursive: true });

// Icons: the light variant of the mark on the paper colour, with a safe margin for round masks.
const PAPER = site.themeColor.light;
for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
  const mark = await sharp(favicon, { density: 600 }).resize(Math.round(size * 0.72)).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background: PAPER } })
    .composite([{ input: mark, gravity: 'centre' }])
    .png()
    .toFile(`${root}public/icons/${name}`);
}

// Social image: drawn by Chromium so the wordmark uses Outfit like the site.
const font = readFileSync(`${root}node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2`).toString('base64');
const messages = JSON.parse(readFileSync(`${root}src/i18n/en-GB.json`, 'utf8'));
const tagline = messages.footer.summary;
const mark = readFileSync(`${root}public/favicon.svg`, 'utf8');
const html = `<!doctype html><html><head><style>
@font-face { font-family: Outfit; src: url(data:font/woff2;base64,${font}) format('woff2'); font-weight: 100 900; }
html, body { margin: 0; }
body { width: 1200px; height: 630px; background: #0f2620; color: #eaf3ef; font-family: Outfit, sans-serif;
  display: grid; align-content: center; padding: 0 96px; box-sizing: border-box; gap: 40px; }
.brand { display: flex; align-items: center; gap: 36px; }
.brand svg { width: 132px; height: 132px; }
.word { font-size: 120px; font-weight: 400; letter-spacing: 0.01em; }
p { margin: 0; font-size: 40px; font-weight: 300; line-height: 1.3; color: #b4c9c0; max-width: 1000px; }
hr { border: 0; height: 4px; width: 100%; background: #1db992; margin: 0; }
</style></head><body><div class="brand">${mark.replace('.p{fill:#0f2620}', '.p{fill:#eaf3ef}')}
<div class="word">${site.holdingName}</div></div><hr><p>${tagline}</p></body></html>`;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
// The drawn sentence is also stored in the file, so a test can tell when the image is out of date.
await sharp(await page.screenshot({ type: 'png' }))
  .withExif({ IFD0: { ImageDescription: tagline } })
  .png()
  .toFile(`${root}public/og/default.png`);
await browser.close();
console.log('public/icons and public/og/default.png written');
