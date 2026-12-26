// Crawler policy (owner's decision, 26 December 2026, replaces the decision of 1 December 2026):
// every crawler may read the site. Search engines, AI search assistants and AI model training and
// dataset crawlers may read, quote and learn from every page. Do not add a Disallow group for any
// AI bot. Used by robots.txt and tests.
import { CONTACT_CONTEXT_FIELDS } from './registry.mjs';
export const SEARCH_BOTS = ['Googlebot', 'Bingbot', 'YandexBot', 'DuckDuckBot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
export const AI_MODEL_BOTS = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'meta-externalagent', 'Bytespider', 'cohere-training-data-crawler', 'Amazonbot', 'img2dataset'];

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
    '# AI model training and dataset crawlers may read every page and learn from it. See also /ai.txt.',
    ...AI_MODEL_BOTS.map((b) => `User-agent: ${b}`),
    'Allow: /',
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
