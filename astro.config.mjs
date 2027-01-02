// @ts-check
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import { SITE_URL, SITE_BASE } from './src/site.config.mjs';
import folderIndex from './src/integrations/folder-index.mjs';
import bulunabilirlik from 'bulunabilirlik';
import findability from './bulunabilirlik.config.mjs';
import oldMarkdown from './src/integrations/old-markdown.mjs';
import languageOrder from './src/integrations/language-order.mjs';
import denyGuard from './src/integrations/deny-guard.mjs';
import demoGuard from './src/integrations/demo-guard.mjs';
import minifyInline from './src/integrations/minify-inline.mjs';
import pageStyles from './src/integrations/page-styles.mjs';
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
  // The inline scripts are shortened first, so the folder copies get the short pages.
  // Order matters: the sitemap is written from the built pages, and llms-full.txt reads the sitemap.
  // bulunabilirlik reads the finished pages (after the folder copies) and writes robots.txt, ai.txt,
  // llms.txt, llms-full.txt, the Markdown twins, the sitemap, tdmrep.json and the IndexNow key file
  // (settings: bulunabilirlik.config.mjs). The white label guard and the demo guard then scan those
  // files too. Unused photo files are removed first, so no later step and no visitor sees them.
  integrations: [minifyInline(), pageStyles(), pruneImages(), folderIndex(), bulunabilirlik(findability), oldMarkdown(), languageOrder(), denyGuard(), demoGuard()],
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
