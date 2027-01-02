import type { APIRoute } from 'astro';
import { site, SITE_BASE } from '../site.config.mjs';
import { DEFAULT_LOCALE, localPath } from '../lib/registry.mjs';
import messages from '../i18n/de-DE.json';

// Web app manifest: name, colours and icons for "add to home screen" (British English, the default locale).
export const GET: APIRoute = () => {
  const manifest = {
    name: site.productName,
    short_name: site.productName,
    description: messages.footer.summary.replaceAll('{product}', site.productName),
    lang: DEFAULT_LOCALE,
    start_url: localPath(DEFAULT_LOCALE, ''),
    scope: `${SITE_BASE}/`,
    display: 'browser',
    background_color: site.themeColor.light,
    theme_color: site.themeColor.light,
    icons: [
      { src: `${SITE_BASE}/icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
      { src: `${SITE_BASE}/icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
      { src: `${SITE_BASE}/favicon.svg`, sizes: 'any', type: 'image/svg+xml' },
    ],
  };
  return new Response(JSON.stringify(manifest, null, 2), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
};
