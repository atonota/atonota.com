// Single source for the holding name, domains, portfolio company addresses and the optional
// company settings. Pages, components, astro.config.mjs and the tests read these values from here.
// Another address later only changes SITE_URL and SITE_BASE.

const env = typeof process !== 'undefined' && process.env ? process.env : {};

/** Base path without a trailing slash: "" for a root domain, "/name" for a project site. */
export function normalizeBase(value) {
  const trimmed = String(value ?? '').trim().replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '';
}

/**
 * Search engine indexing switch (owner's decision, 1 December 2026). While it is false, every page
 * carries <meta name="robots"> and <meta name="googlebot"> with "noindex, nofollow"; robots.txt still
 * allows crawling so that crawlers can read those tags. Set it to true when the owner says so.
 * SEARCH_INDEXING=true in the environment turns it on for one build (used by the tests).
 */
const INDEXING_SWITCH = false;
export const SEARCH_INDEXING = env.SEARCH_INDEXING ? env.SEARCH_INDEXING === 'true' : INDEXING_SWITCH;

/**
 * IndexNow key (Bing, Yandex and others): public/<key>.txt holds the same value. It is not a secret;
 * it only proves that pings come from this site. The deploy workflow pings only while
 * SEARCH_INDEXING is true (scripts/indexnow.mjs).
 */
export const INDEXNOW_KEY = 'a64051fc0f346235afde2c68dea725b5';

/**
 * Google Tag Manager container (public, not a secret). The consent banner loads it only after the
 * visitor agrees to analytics or marketing; GA4, Yandex Metrica and Microsoft Clarity run inside it.
 */
export const GTM_ID = 'GTM-KL4KT339';

/** Origin of the deployed site, without a trailing slash. Production: the domain root. */
export const SITE_URL = String(env.SITE_URL || 'https://atonota.com').replace(/\/+$/, '');

/** Base path of the deployed site: "" because the site lives at the root of its domain. */
export const SITE_BASE = normalizeBase(env.SITE_BASE ?? '');

const githubOrg = 'atonota';
const githubOrgUrl = `https://github.com/${githubOrg}`;

export const site = {
  // The holding's name as it is written (two capital A at both ends).
  productName: 'AtonotA',
  holdingName: 'AtonotA',
  siteUrl: `${SITE_URL}${SITE_BASE}`,

  // Portfolio companies and their real public sites.
  corecore: { name: 'corecore', devUrl: 'https://corecore.dev', appUrl: 'https://corecore.app', repoUrl: `${githubOrgUrl}/corecore` },
  idpass: { name: 'idp pass', url: 'https://idpass.dev', repoUrl: `${githubOrgUrl}/idpass` },

  githubOrg,
  githubOrgUrl,
  siteRepoUrl: `${githubOrgUrl}/atonota.com`,
  siteIssuesUrl: `${githubOrgUrl}/atonota.com/issues`,
  githubPrivacyUrl: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement',

  // Browser UI colour per scheme: the same values as --c-bg in tokens.css (a test compares them).
  themeColor: { light: '#f5f7f6', dark: '#0a1613' },

  // Date this site's statements were last checked (ISO date).
  asOf: '2026-12-01',
};

/**
 * Company settings. The footer and the pages show a field only when it has a value.
 * The legal fields hold German placeholder ("Muster") values today: `demo: true` marks them,
 * and the demo report (npm run demo:report) lists them until the owner replaces them.
 * Register, tax and representative fields are left out on purpose (owner's decision, round 4).
 */
export const company = {
  demo: true,
  legal_company_name: 'AtonotA Holding AG',
  registered_address: 'Musterstraße 1, 60311 Frankfurt am Main',
  social_links: [{ platform: 'GitHub', url: githubOrgUrl }],
  contact_channels: {
    // The forms post here once it is set; while it is empty they never send data.
    form_endpoint: '',
    email: 'kontakt@example.com',
    investor_email: 'ir@example.com',
    press_email: 'presse@example.com',
    phone: '+49 69 1234567',
  },
};
