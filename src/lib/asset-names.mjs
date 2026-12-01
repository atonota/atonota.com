// Output names for built assets (CSS, fonts, images). Names come from source files and routes:
// a route file such as "[...path].astro" would otherwise give "_..xyz.css", and some proxies and
// CDNs reject ".." in URLs. Runs of dots and unsafe characters are folded into a plain name.
export function safeName(raw) {
  const base = String(raw ?? '')
    .split(/[\\/]/)
    .pop()
    .replace(/\.[^.]*$/, '')
    .replace(/[^A-Za-z0-9_-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '');
  return base || 'asset';
}

/** Vite/Rollup `assetFileNames`: "_astro/<safe name>.[hash][extname]". */
export function assetFileNames(info) {
  return `_astro/${safeName(info.names?.[0] ?? info.name)}.[hash][extname]`;
}
