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
 * Search engine indexing switch. The owner turned indexing on on 26 December 2026: every company site
 * must be found by search engines and AI models. While it is true, only system pages (thank-you,
 * redirects, 404) say "noindex"; every other page may be indexed. Demo content never ships
 * (src/lib/demo.mjs), so only real content is indexed. The owner's earlier decision of
 * 1 December 2026 kept the switch off. SEARCH_INDEXING=false in the environment turns it off for one
 * build (used by the tests).
 */
const INDEXING_SWITCH = true;
export const SEARCH_INDEXING = env.SEARCH_INDEXING ? env.SEARCH_INDEXING === 'true' : INDEXING_SWITCH;

/**
 * IndexNow key (Bing, Yandex and others): the build writes <key>.txt with the same value. It is not a secret;
 * it only proves that pings come from this site. The deploy workflow pings only while
 * SEARCH_INDEXING is true (bulunabilirlik.config.mjs).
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
  asOf: '2026-12-28',
};

/** The registered address as the owner gave it (26 December 2026), without the name of the office provider (owner, 2 January 2027). `country` is the ISO 3166-1 code. */
const POSTAL_ADDRESS = {
  street:
    'Deposite Şubesi, İkitelli OSB Mah., Giyim Sanatkarları 1A Blok Sk., Giyim Sanatkarları Tic. Merkezi 1A Blok No:1 A-Blok 1B023',
  postal_code: '34490',
  locality: 'Başakşehir',
  region: 'İstanbul',
  country: 'TR',
};

/**
 * Company settings. The footer and the pages show a field only when it has a value.
 * Real data from the owner (26 December 2026): legal name, address, tax office and tax number.
 * "Başakşehir/İstanbul" is written with a comma, as on corecore.dev. Telephone, trade register, MERSİS
 * number and representatives are not given yet: they stay empty and are not shown.
 */
export const company = {
  legal_company_name: 'AtonotA Arge Teknolojileri A.Ş.',
  registered_address: `${POSTAL_ADDRESS.street}, ${POSTAL_ADDRESS.postal_code} ${POSTAL_ADDRESS.locality}, ${POSTAL_ADDRESS.region}, Türkiye`,
  // The same address in parts, for the structured data.
  postal_address: POSTAL_ADDRESS,
  tax_office: 'Halkalı Vergi Dairesi',
  tax_number: '5050332467',
  social_links: [
    { platform: 'GitHub', url: githubOrgUrl },
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/atonota/' },
    { platform: 'YouTube', url: 'https://www.youtube.com/@atonota' },
  ],
  contact_channels: {
    // The contact form is shown only once this endpoint is set; until then no page carries a form.
    form_endpoint: '',
    // Shown at the top of the contact page, in the footer, in /.well-known/security.txt and wherever a
    // text uses {{email}}. Owner's decision, 27 December 2026.
    email: 'support@atonota.com',
    investor_email: '',
    press_email: '',
    phone: '',
  },
};
