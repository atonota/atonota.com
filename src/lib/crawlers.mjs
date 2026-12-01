// Crawler policy (owner's decision, 1 December 2026): search engines and AI search assistants may
// read the site; model training and dataset crawlers may not. Used by robots.txt, ai.txt and tests.
import { CONTACT_CONTEXT_FIELDS } from './registry.mjs';
export const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'YandexBot', 'DuckDuckBot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
export const TRAINING_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];

/** robots.txt text: commented groups, absolute sitemap addresses, nothing a strict parser rejects. */
export function robotsTxt({ siteUrl, base }) {
  return [
    `# robots.txt for ${siteUrl}${base}/`,
    '# Search engines and AI search assistants may read every page.',
    '# The pages carry "noindex, nofollow" for now: they are reachable but not listed in results yet.',
    ...SEARCH_BOTS.map((b) => `User-agent: ${b}`),
    'Allow: /',
    "# Yandex: the contact page's query parameters do not make separate pages.",
    `Clean-param: ${CONTACT_CONTEXT_FIELDS.join('&')} ${base}/`,
    '',
    '# Model training and dataset crawlers may not use this site. See also /ai.txt and /.well-known/tdmrep.json.',
    ...TRAINING_BOTS.map((b) => `User-agent: ${b}`),
    'Disallow: /',
    '',
    '# Every other crawler may read the site.',
    'User-agent: *',
    'Allow: /',
    '',
    '# Address lists of every published page.',
    `Sitemap: ${siteUrl}${base}/sitemap.xml`,
    '',
  ].join('\n');
}
