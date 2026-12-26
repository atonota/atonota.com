// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { SITE_URL, SITE_BASE, site } from './src/site.config.mjs';
import folderIndex from './src/integrations/folder-index.mjs';
import llmsFull from './src/integrations/llms-full.mjs';
import sitemap from './src/integrations/sitemap.ts';
import denyGuard from './src/integrations/deny-guard.mjs';
import demoGuard from './src/integrations/demo-guard.mjs';
import pruneImages from './src/integrations/prune-images.mjs';
import { assetFileNames } from './src/lib/asset-names.mjs';

// Production: the custom domain https://atonota.com at the root (SITE_BASE ""), served by GitHub Pages.
// Another address only changes SITE_URL and SITE_BASE (no code change).
// Addresses have no trailing slash: "/de/produkte" is built as "de/produkte.html".
// OUT_DIR lets the pseudo-localisation build (PSEUDO=1) write to its own folder.
// folderIndex() copies "de.html" to "de/index.html" (and so on) so both address forms work.
export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE || '/',
  trailingSlash: 'never',
  outDir: process.env.OUT_DIR || './dist',
  build: {
    format: 'file',
    inlineStylesheets: 'auto',
  },
  // Order matters: the sitemap is written from the built pages, and llms-full.txt reads the sitemap.
  // The demo guard runs after both, so it also checks the sitemap and the llms files.
  // Unused photo files are removed first, so no later step and no visitor sees them.
  integrations: [pruneImages(), folderIndex(), sitemap({ siteUrl: SITE_URL, base: SITE_BASE }), llmsFull({ siteUrl: SITE_URL, base: SITE_BASE, name: site.productName }), denyGuard(), demoGuard()],
  // Photographs: AVIF and WebP with a JPEG fallback (src/components/Photo.astro picks the widths).
  // Qualities are set per format, because the same number means different things in each encoder.
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
      config: {
        avif: { quality: 50, effort: 4 },
        webp: { quality: 70 },
        jpeg: { quality: 70, mozjpeg: true },
      },
    },
  },
  vite: {
    build: {
      // Built asset names never contain "..": see src/lib/asset-names.mjs.
      rollupOptions: { output: { assetFileNames } },
    },
    resolve: {
      alias: {
        // Font files are referenced from CSS with these aliases; Vite fingerprints them.
        '@font-outfit': fileURLToPath(new URL('./node_modules/@fontsource-variable/outfit/files', import.meta.url)),
        '@font-mono': fileURLToPath(new URL('./node_modules/@fontsource/jetbrains-mono/files', import.meta.url)),
      },
    },
  },
});
