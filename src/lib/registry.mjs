// Page registry, locales, header and footer structure of the AtonotA holding site.
// The owner's information architecture (BILGI-MIMARISI.yaml, DIL-VE-GILT.md) adapted to a holding:
// pages, portfolio, investor relations, press, careers and legal pages.
// Pure data and URL helpers: Astro pages and the Node tests both import this file.
import { SITE_URL, SITE_BASE } from '../site.config.mjs';

/** Locales in the owner's order. The first one is the default and source locale. */
export const LOCALES = [
  { code: 'de-DE', prefix: '/de', name: 'Deutsch', short: 'DE', og: 'de_DE' },
  { code: 'en-GB', prefix: '/en-gb', name: 'English (UK)', short: 'EN', og: 'en_GB' },
  { code: 'tr-TR', prefix: '/tr', name: 'Türkçe', short: 'TR', og: 'tr_TR' },
];
export const DEFAULT_LOCALE = 'de-DE';
export const LOCALE_CODES = LOCALES.map((l) => l.code);
export const localeInfo = (code) => LOCALES.find((l) => l.code === code);

/** id -> menu label and path per locale (paths start with "/" or are empty for the home page). */
export const PAGE_REGISTRY = {
  home: { 'de-DE': ['Startseite', ''], 'en-GB': ['Home', ''], 'tr-TR': ['Ana sayfa', ''] },
  group: { 'de-DE': ['Gruppenstruktur', '/gruppe'], 'en-GB': ['Group structure', '/group'], 'tr-TR': ['Grup yapısı', '/grup-yapisi'] },
  stewardship: { 'de-DE': ['Verantwortung im Konzern', '/verantwortung-im-konzern'], 'en-GB': ['Governance', '/group-governance'], 'tr-TR': ['Yönetim ve sorumluluk', '/yonetim-ve-sorumluluk'] },
  work: { 'de-DE': ['Team und Beruf', '/team-und-beruf'], 'en-GB': ['Team and careers', '/team-and-careers'], 'tr-TR': ['Ekip ve kariyer', '/ekip-ve-kariyer'] },
  capital: { 'de-DE': ['Informationen für Investoren', '/investorenprofil'], 'en-GB': ['Investor information', '/investor-profile'], 'tr-TR': ['Yatırımcılar için', '/yatirimci-profili'] },
  developments: { 'de-DE': ['Aktuelles', '/aktuelles'], 'en-GB': ['Updates', '/updates'], 'tr-TR': ['Gelişmeler', '/gelismeler'] },
  ecosystem: { 'de-DE': ['Ökosystem', '/oekosystem'], 'en-GB': ['Ecosystem', '/ecosystem'], 'tr-TR': ['Ekosistem', '/ekosistem'] },
  cases: { 'de-DE': ['Anwendungsbeispiele', '/anwendungsbeispiele'], 'en-GB': ['Use cases', '/use-cases'], 'tr-TR': ['Kullanım örnekleri', '/kullanim-ornekleri'] },
  sectors: { 'de-DE': ['Branchen', '/branchen'], 'en-GB': ['Industries', '/industries'], 'tr-TR': ['Sektörler', '/sektorler'] },
  media: { 'de-DE': ['Presse und Marke', '/medienzentrum'], 'en-GB': ['Press and brand', '/media-centre'], 'tr-TR': ['Basın ve marka', '/basin-ve-marka'] },
  founders: { 'de-DE': ['Für Gründer', '/gruendung'], 'en-GB': ['For founders', '/founders'], 'tr-TR': ['Girişim başvurusu', '/girisim-basvurusu'] },
  product_status: { 'de-DE': ['Produktstatus', '/produktstatus'], 'en-GB': ['Product status', '/product-status'], 'tr-TR': ['Ürün durumu', '/urun-durumu'] },
  about: { 'de-DE': ['Über uns', '/ueber-uns'], 'en-GB': ['About us', '/about'], 'tr-TR': ['Hakkımızda', '/hakkimizda'] },
  vision: { 'de-DE': ['Unsere Vision', '/vision'], 'en-GB': ['Our vision', '/vision'], 'tr-TR': ['Vizyonumuz', '/vizyonumuz'] },
  research: { 'de-DE': ['Forschung', '/forschung'], 'en-GB': ['R&D', '/research'], 'tr-TR': ['Ar-Ge', '/ar-ge'] },
  open_source: { 'de-DE': ['Open Source', '/open-source'], 'en-GB': ['Open source', '/open-source'], 'tr-TR': ['Açık kaynak', '/acik-kaynak'] },
  trust: { 'de-DE': ['Vertrauenszentrum', '/vertrauen'], 'en-GB': ['Trust centre', '/trust'], 'tr-TR': ['Güven merkezi', '/guven-merkezi'] },
  approach: { 'de-DE': ['Investitionen', '/investmentansatz'], 'en-GB': ['Investment', '/investment-approach'], 'tr-TR': ['Yatırım', '/yatirim-yaklasimi'] },
  portfolio: { 'de-DE': ['Portfolio', '/portfolio'], 'en-GB': ['Portfolio', '/portfolio'], 'tr-TR': ['Portföy', '/portfoy'] },
  product_vision: { 'de-DE': ['Produktvision', '/produktvision'], 'en-GB': ['Product vision', '/product-vision'], 'tr-TR': ['Ürün vizyonu', '/urun-vizyonu'] },
  value_creation: { 'de-DE': ['Wie wir begleiten', '/wertschoepfung'], 'en-GB': ['How we support companies', '/how-we-support'], 'tr-TR': ['Nasıl destekliyoruz', '/nasil-destekliyoruz'] },
  leadership: { 'de-DE': ['Vorstand und Aufsichtsrat', '/ueber-uns/fuehrung'], 'en-GB': ['Leadership and board', '/about/leadership'], 'tr-TR': ['İcra ve denetim kurulu', '/hakkimizda/yonetim'] },
  governance: { 'de-DE': ['Corporate Governance', '/ueber-uns/corporate-governance'], 'en-GB': ['Corporate governance', '/about/governance'], 'tr-TR': ['Kurumsal yönetim', '/hakkimizda/kurumsal-yonetim'] },
  responsibility: { 'de-DE': ['Verantwortung', '/verantwortung'], 'en-GB': ['Responsibility', '/responsibility'], 'tr-TR': ['Sorumluluk', '/sorumluluk'] },
  investors: { 'de-DE': ['Investor Relations', '/investor-relations'], 'en-GB': ['Investor relations', '/investor-relations'], 'tr-TR': ['Yatırımcı ilişkileri', '/yatirimci-iliskileri'] },
  reports: { 'de-DE': ['Berichte und Publikationen', '/investor-relations/berichte'], 'en-GB': ['Reports and publications', '/investor-relations/reports'], 'tr-TR': ['Raporlar ve yayınlar', '/yatirimci-iliskileri/raporlar'] },
  calendar: { 'de-DE': ['Finanzkalender', '/investor-relations/finanzkalender'], 'en-GB': ['Financial calendar', '/investor-relations/financial-calendar'], 'tr-TR': ['Finansal takvim', '/yatirimci-iliskileri/finansal-takvim'] },
  shareholders: { 'de-DE': ['Aktionärsinformationen', '/investor-relations/aktionaersinformationen'], 'en-GB': ['Shareholder information', '/investor-relations/shareholder-information'], 'tr-TR': ['Pay sahibi bilgileri', '/yatirimci-iliskileri/pay-sahibi-bilgileri'] },
  presentations: { 'de-DE': ['Präsentationen', '/investor-relations/praesentationen'], 'en-GB': ['Presentations', '/investor-relations/presentations'], 'tr-TR': ['Sunumlar', '/yatirimci-iliskileri/sunumlar'] },
  news: { 'de-DE': ['Presse und Neuigkeiten', '/presse'], 'en-GB': ['News and press', '/news'], 'tr-TR': ['Haberler ve basın', '/haberler'] },
  careers: { 'de-DE': ['Karriere', '/karriere'], 'en-GB': ['Careers', '/careers'], 'tr-TR': ['Kariyer', '/kariyer'] },
  partners: { 'de-DE': ['Partner', '/partner'], 'en-GB': ['Partners', '/partners'], 'tr-TR': ['İş ortakları', '/is-ortaklari'] },
  contact: { 'de-DE': ['Kontakt', '/kontakt'], 'en-GB': ['Contact', '/contact'], 'tr-TR': ['İletişim', '/iletisim'] },
  impressum: { 'de-DE': ['Impressum', '/impressum'], 'en-GB': ['Legal notice', '/legal-notice'], 'tr-TR': ['Künye', '/kunye'] },
  privacy: { 'de-DE': ['Datenschutzhinweis', '/rechtliches/datenschutz'], 'en-GB': ['Privacy notice', '/legal/privacy'], 'tr-TR': ['Gizlilik bildirimi', '/yasal/gizlilik'] },
  cookies: { 'de-DE': ['Cookie-Richtlinie', '/rechtliches/cookies'], 'en-GB': ['Cookie policy', '/legal/cookies'], 'tr-TR': ['Çerez politikası', '/yasal/cerezler'] },
  terms: { 'de-DE': ['Nutzungsbedingungen', '/rechtliches/nutzungsbedingungen'], 'en-GB': ['Terms of use', '/legal/terms'], 'tr-TR': ['Kullanım koşulları', '/yasal/kullanim-kosullari'] },
  accessibility: { 'de-DE': ['Barrierefreiheit', '/barrierefreiheit'], 'en-GB': ['Accessibility', '/accessibility'], 'tr-TR': ['Erişilebilirlik', '/erisilebilirlik'] },
  site_map: { 'de-DE': ['Sitemap', '/sitemap'], 'en-GB': ['Sitemap', '/sitemap'], 'tr-TR': ['Site haritası', '/site-haritasi'] },
  thank_you: { 'de-DE': ['Danke', '/danke'], 'en-GB': ['Thank you', '/thank-you'], 'tr-TR': ['Teşekkürler', '/tesekkurler'] },
};

/** System pages are never indexed and never listed in navigation or sitemaps. */
export const SYSTEM_PAGES = new Set(['thank_you']);

/** Detail templates: collection -> parent listing page id. Paths reuse the parent path. */
export const DETAIL_TEMPLATES = {
  products: { parent: 'portfolio', type: 'product' },
  portfolio: { parent: 'portfolio', type: 'portfolio_company' },
  news: { parent: 'news', type: 'news_item' },
  reports: { parent: 'reports', type: 'report' },
  jobs: { parent: 'careers', type: 'job' },
};

/** Parent page of each registry page (for breadcrumbs); missing means the home page. */
export const PAGE_PARENT = {
  leadership: 'about',
  governance: 'about',
  reports: 'investors',
  calendar: 'investors',
  shareholders: 'investors',
  presentations: 'investors',
};

/** Header navigation (maximum depth two). Labels for dropdowns live in the message files. */
export const HEADER_NAV = [
  { id: 'about_menu', type: 'dropdown', label: 'nav.about', pages: ['group', 'about', 'vision', 'stewardship', 'work', 'leadership', 'governance', 'responsibility', 'careers'] },
  { id: 'products_menu', type: 'dropdown', label: 'nav.products', pages: ['portfolio', 'product_status', 'product_vision', 'ecosystem', 'sectors', 'cases'] },
  { id: 'technology_menu', type: 'dropdown', label: 'footer.technology', pages: ['research', 'open_source', 'trust'] },
  { id: 'investors_menu', type: 'dropdown', label: 'footer.investment', pages: ['approach', 'founders', 'partners', 'capital', 'investors', 'value_creation', 'reports', 'calendar', 'shareholders', 'presentations'] },
  { id: 'media_menu', type: 'dropdown', label: 'nav.media', pages: ['media', 'developments', 'news'] },
];
export const PRIMARY_ACTION = { label: 'nav.primaryAction', page: 'contact', intent: 'general' };

/** Footer structure. Empty columns are removed. */
export const FOOTER_COLUMNS = [
  { label: 'footer.holding', pages: ['group', 'about', 'vision', 'stewardship', 'work', 'media', 'developments', 'leadership', 'governance', 'responsibility', 'news', 'careers', 'contact'] },
  { label: 'footer.technology', pages: ['portfolio', 'product_status', 'product_vision', 'ecosystem', 'sectors', 'cases', 'research', 'open_source', 'trust'] },
  { label: 'footer.investment', pages: ['approach', 'founders', 'partners', 'capital', 'value_creation', 'investors', 'reports', 'calendar', 'shareholders', 'presentations'] },
];
export const FOOTER_BOTTOM = ['impressum', 'privacy', 'cookies', 'terms', 'accessibility', 'site_map'];

/** Sitemap page groups (human sitemap): heading key -> page ids. Detail records follow their parent. */
export const SITEMAP_GROUPS = [
  { id: 'holding', pages: ['home', 'group', 'about', 'vision', 'stewardship', 'work', 'leadership', 'governance', 'responsibility'] },
  { id: 'portfolio', pages: ['portfolio', 'product_status', 'product_vision', 'ecosystem', 'sectors', 'cases', 'research', 'open_source', 'trust'] },
  { id: 'investors', pages: ['approach', 'founders', 'partners', 'capital', 'value_creation', 'investors', 'reports', 'calendar', 'shareholders', 'presentations'] },
  { id: 'press', pages: ['media', 'developments', 'news', 'careers', 'contact'] },
  { id: 'legal', pages: ['impressum', 'privacy', 'cookies', 'terms', 'accessibility', 'site_map'] },
];

/** Contact intents and the query parameters the contact page reads. */
export const CONTACT_INTENTS = ['investor', 'founder', 'press', 'partnership', 'careers', 'general'];
export const CONTACT_CONTEXT_FIELDS = ['intent', 'company_id', 'report_id'];

/** Site-relative path (with the base path) for a locale and a path inside it. */
export function localPath(locale, path = '') {
  return `${SITE_BASE}${localeInfo(locale).prefix}${path}`;
}

/** Absolute address on the configured site for a site-relative path. */
export function absolute(sitePath) {
  return `${SITE_URL}${sitePath}`;
}

/** Path of a registry page inside a locale (no base, no prefix). */
export function registryPath(id, locale) {
  const entry = PAGE_REGISTRY[id];
  if (!entry) throw new Error(`Unknown page id: ${id}`);
  return entry[locale][1];
}

export function registryLabel(id, locale) {
  return PAGE_REGISTRY[id][locale][0];
}

/** Path of a detail record inside a locale (no base, no prefix). */
export function detailPath(collection, slug, locale) {
  const tpl = DETAIL_TEMPLATES[collection];
  if (!tpl) throw new Error(`Unknown detail collection: ${collection}`);
  return `${registryPath(tpl.parent, locale)}/${slug}`;
}
