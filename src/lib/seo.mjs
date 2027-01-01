// Search engine and metadata helpers shared by the layout (src/components/SeoHead.astro), the
// machine-readable endpoints and the tests. Pure functions: every value comes from the same records
// and messages as the visible page. No ratings or reviews are ever produced.
import { breadcrumbList, faqPage, graph as jsonLdGraphOf, jsonLdJson, organization, softwareApplication, webPage, website } from 'bulunabilirlik/jsonld';

/**
 * Robots meta value for a page. While the site-wide switch (SEARCH_INDEXING in site.config.mjs) is
 * false, every page says "noindex, nofollow". Once it is true, only pages that are never indexed
 * (the thank-you page, the root redirect and the 404 page) say "noindex"; the others allow large
 * image previews.
 */
export function robotsContent({ indexing, noindex }) {
  if (!indexing) return 'noindex, nofollow';
  // Large image previews are allowed only once the pages may be indexed.
  return noindex ? 'noindex' : 'max-image-preview:large';
}

/**
 * Meta description from the page summary: at most 160 characters (Bing and Google show about that
 * much). A longer summary is cut after its last whole sentence that fits, else at a word, with "…".
 */
export function metaDescription(text, max = 160) {
  const s = String(text).replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const head = s.slice(0, max);
  const sentence = head.match(/^(.*[.!?])\s/)?.[1];
  if (sentence && sentence.length >= 70) return sentence;
  return `${head.slice(0, head.lastIndexOf(' ', max - 1)).replace(/[,:]$/, '')}…`;
}

/** Plain text from rendered HTML (for descriptions inside structured data). */
export function plainText(html = '') {
  return String(html)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** WebPage subtype for a registry page id. */
export function pageType(id) {
  if (['about', 'leadership'].includes(id)) return 'AboutPage';
  if (id === 'contact') return 'ContactPage';
  if (['investment_focus', 'product_vision', 'product_status', 'portfolio', 'news', 'careers', 'reports', 'presentations'].includes(id)) return 'CollectionPage';
  return 'WebPage';
}

/**
 * Dublin Core and DCMI Terms meta tags for one page: [[name, content], ...].
 * @param {{ title: string, description: string, creator: string, subject: string[], date: string,
 *   url: string, locale: string, rights: string, modified?: string }} page
 */
export function dublinCore(page) {
  const tags = [
    ['DC.title', page.title],
    ['DC.description', page.description],
    ['DC.creator', page.creator],
    ['DC.publisher', page.creator],
    ['DC.subject', page.subject.filter(Boolean).join(', ')],
    ['DC.date', page.date],
    ['DC.type', 'Text'],
    ['DC.format', 'text/html'],
    ['DC.identifier', page.url],
    ['DC.language', page.locale],
    ['DC.rights', page.rights],
  ];
  if (page.modified) tags.push(['DCTERMS.modified', page.modified]);
  return tags;
}

/**
 * The schema.org graph of one page.
 * @param {object} p
 * @param {string} p.siteUrl     origin and base, no trailing slash ("https://corecore.dev")
 * @param {string} p.url         absolute address of this page
 * @param {string} p.locale      "de-DE" ...
 * @param {string} p.name        page title
 * @param {string} p.description page summary
 * @param {{ name: string, legalName?: string, logo: string, sameAs: string[] }} p.org
 * @param {string} p.siteName
 * @param {string} p.pageType    WebPage, AboutPage, ContactPage or CollectionPage
 * @param {{ name: string, url: string }[]} p.breadcrumbs  home first, this page last
 * @param {string} [p.image]     absolute image address
 * @param {string} [p.modified]  ISO date
 * @param {object} [p.main]      the record this page is about: { type, ... } (see below)
 * @param {{ q: string, a: string }[]} [p.faq]
 */
/** Licence names used in the content and their canonical addresses. */
const LICENCE_URLS = { MIT: 'https://opensource.org/license/mit' };

/** schema.org PostalAddress from the company settings (company.postal_address in src/site.config.mjs). */
const postalAddress = (a) =>
  a ? { '@type': 'PostalAddress', streetAddress: a.street, postalCode: a.postal_code, addressLocality: a.locality, addressRegion: a.region, addressCountry: a.country } : undefined;

export function jsonLdGraph(p) {
  const orgId = `${p.siteUrl}/#organization`;
  const siteId = `${p.siteUrl}/#website`;
  const pageId = `${p.url}#webpage`;
  const crumbs = p.breadcrumbs.length > 1;
  // Shared JSON-LD helpers of the bulunabilirlik package: organisation with sameAs to GitHub,
  // website, page and breadcrumbs. Portfolio companies, articles, events and jobs are written here.
  const graph = [
    organization({ id: orgId, name: p.org.name, legalName: p.org.legalName, address: postalAddress(p.org.address), taxID: p.org.taxID, url: `${p.siteUrl}/`, logo: { url: p.org.logo, width: 512, height: 512 }, github: p.org.github, sameAs: p.org.sameAs }),
    website({ id: siteId, name: p.siteName, url: `${p.siteUrl}/`, publisher: orgId, inLanguage: p.languages ?? ['de-DE', 'en-GB', 'en-US', 'tr-TR'] }),
    webPage({
      type: p.pageType,
      id: pageId,
      url: p.url,
      name: p.name,
      description: p.description,
      inLanguage: p.locale,
      isPartOf: siteId,
      publisher: { '@id': orgId },
      primaryImageOfPage: p.image ? { '@type': 'ImageObject', url: p.image } : undefined,
      dateModified: p.modified,
      breadcrumb: crumbs ? `${p.url}#breadcrumb` : undefined,
    }),
  ];
  if (crumbs) graph.push(breadcrumbList(p.breadcrumbs, { id: `${p.url}#breadcrumb` }));
  const m = p.main;
  if (m) {
    const common = { name: p.name, description: p.description, url: p.url, inLanguage: p.locale, mainEntityOfPage: { '@id': pageId }, ...(p.image ? { image: p.image } : {}) };
    if (m.type === 'Organization') {
      graph.push({ '@type': 'Organization', name: p.name, description: p.description, url: m.url, foundingDate: m.foundingDate, ...(p.image ? { image: p.image } : {}), parentOrganization: { '@id': orgId }, subjectOf: { '@id': pageId } });
    } else if (m.type === 'SoftwareApplication') {
      graph.push(
        softwareApplication({
          ...common,
          ...(m.url ? { url: m.url } : {}),
          applicationCategory: 'DeveloperApplication',
          operatingSystem: 'Web',
          license: m.license ? LICENCE_URLS[m.license] ?? m.license : undefined,
          sameAs: m.codeRepository ? [m.codeRepository] : undefined,
        }),
      );
    } else if (m.type === 'Service') {
      graph.push({ '@type': 'Service', ...common, provider: { '@id': orgId }, ...(m.serviceType ? { serviceType: m.serviceType } : {}) });
    } else if (m.type === 'Article' || m.type === 'NewsArticle' || m.type === 'Report') {
      graph.push({
        '@type': m.type,
        headline: p.name,
        ...common,
        author: { '@id': orgId },
        publisher: { '@id': orgId },
        ...(m.datePublished ? { datePublished: m.datePublished } : {}),
        ...(p.modified ? { dateModified: p.modified } : {}),
      });
    } else if (m.type === 'Event') {
      graph.push({
        '@type': 'Event',
        ...common,
        startDate: m.startDate,
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        location: { '@type': 'VirtualLocation', url: p.url },
        organizer: { '@id': orgId },
      });
    } else if (m.type === 'JobPosting') {
      graph.push({
        '@type': 'JobPosting',
        title: p.name,
        description: m.descriptionHtml || p.description,
        datePosted: m.datePosted,
        url: p.url,
        inLanguage: p.locale,
        hiringOrganization: { '@id': orgId },
        ...(m.location ? { jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: m.location } } } : {}),
        ...(m.employment ? { employmentType: m.employment } : {}),
        directApply: false,
      });
    }
  }
  if (p.faq && p.faq.length) {
    graph.push({ ...faqPage(p.faq.map((f) => ({ question: f.q, answer: f.a })), { id: `${p.url}#faq`, url: p.url }), inLanguage: p.locale });
  }
  return jsonLdGraphOf(graph);
}

/** JSON for a <script type="application/ld+json"> block: "<" is escaped so no tag can close early. */
export const jsonLdScript = jsonLdJson;
