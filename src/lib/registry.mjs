// Page registry, locales, header and footer structure of the AtonotA holding site.
// The owner's information architecture (BILGI-MIMARISI.yaml, DIL-VE-GILT.md) adapted to a holding:
// pages, portfolio, investor relations, press, careers and legal pages.
// Pure data and URL helpers: Astro pages and the Node tests both import this file.
import { withAmerican } from '../i18n/american.mjs';
import { JOURNAL } from './journal.mjs';
import { FOCUS_PAGES } from './focus-registry.mjs';
import { SITE_URL, SITE_BASE } from '../site.config.mjs';

/** Locales in the owner's order (British English first, 2 January 2027). The first one is the default. */
export const LOCALES = [
  { code: 'en-GB', prefix: '/en-gb', name: 'English (UK)', short: 'EN', og: 'en_GB' },
  { code: 'en-US', prefix: '/en-us', name: 'English (US)', short: 'EN', og: 'en_US' },
  { code: 'de-DE', prefix: '/de', name: 'Deutsch', short: 'DE', og: 'de_DE' },
  { code: 'tr-TR', prefix: '/tr', name: 'Türkçe', short: 'TR', og: 'tr_TR' },
];
export const DEFAULT_LOCALE = 'en-GB';
export const LOCALE_CODES = LOCALES.map((l) => l.code);
export const localeInfo = (code) => LOCALES.find((l) => l.code === code);

/** id -> menu label and path per locale (paths start with "/" or are empty for the home page). */
export const PAGE_REGISTRY = withAmerican({
  investment_focus: { 'de-DE': ['Unsere Bereiche', '/investitionen'], 'en-GB': ['Our focus', '/investment-focus'], 'tr-TR': ['Alanlarımız', '/yatirim-alanlari'] },
  ...FOCUS_PAGES,
  ...JOURNAL,
  home: { 'de-DE': ['Startseite', ''], 'en-GB': ['Home', ''], 'tr-TR': ['Ana sayfa', ''] },
  group: { 'de-DE': ['Gruppenstruktur', '/gruppe'], 'en-GB': ['Group structure', '/group'], 'tr-TR': ['Grup yapısı', '/grup-yapisi'] },
  stewardship: { 'de-DE': ['Verantwortung im Konzern', '/unternehmensfuehrung'], 'en-GB': ['Governance', '/governance'], 'tr-TR': ['Yönetim ve sorumluluk', '/yonetim'] },
  work: { 'de-DE': ['Team und Beruf', '/team-karriere'], 'en-GB': ['Team and careers', '/team-careers'], 'tr-TR': ['Ekip ve kariyer', '/ekip-kariyer'] },
  capital: { 'de-DE': ['Informationen für Investoren', '/investoren'], 'en-GB': ['Investor information', '/investors'], 'tr-TR': ['Yatırımcılar için', '/yatirimcilar'] },
  developments: { 'de-DE': ['Aktuelles', '/aktuelles'], 'en-GB': ['Updates', '/updates'], 'tr-TR': ['Gelişmeler', '/gelismeler'] },
  ecosystem: { 'de-DE': ['Ökosystem', '/oekosystem'], 'en-GB': ['Ecosystem', '/ecosystem'], 'tr-TR': ['Ekosistem', '/ekosistem'] },
  cases: { 'de-DE': ['Anwendungsbeispiele', '/anwendungsbeispiele'], 'en-GB': ['Use cases', '/use-cases'], 'tr-TR': ['Kullanım örnekleri', '/kullanim-ornekleri'] },
  sectors: { 'de-DE': ['Anwendungsbereiche', '/branchen'], 'en-GB': ['Industry use cases', '/industries'], 'tr-TR': ['Uygulama sektörleri', '/sektorler'] },
  media: { 'de-DE': ['Presseraum', '/presseraum'], 'en-GB': ['Press room', '/press-room'], 'tr-TR': ['Basın odası', '/basin-odasi'] },
  brand: { 'de-DE': ['Marke', '/marke'], 'en-GB': ['Brand', '/brand'], 'tr-TR': ['Marka', '/marka'] },
  founders: { 'de-DE': ['Für Gründer', '/gruendung'], 'en-GB': ['For founders', '/founders'], 'tr-TR': ['Girişim başvurusu', '/girisim-basvurusu'] },
  product_status: { 'de-DE': ['Produktstatus', '/produktstatus'], 'en-GB': ['Product status', '/product-status'], 'tr-TR': ['Ürün durumu', '/urun-durumu'] },
  founder_library: { 'de-DE': ['Gründerleitfäden', '/gruenderleitfaeden'], 'en-GB': ['Founder guides', '/founder-guides'], 'tr-TR': ['Kurucu rehberleri', '/kurucu-rehberleri'] },
  pitch: { 'de-DE': ['Präsentation', '/gruenderleitfaeden/praesentation'], 'en-GB': ['Pitch deck', '/founder-guides/pitch-deck'], 'tr-TR': ['Yatırım sunumu', '/kurucu-rehberleri/yatirim-sunumu'] },
  pilot: { 'de-DE': ['Pilotprojekt', '/gruenderleitfaeden/pilotprojekt'], 'en-GB': ['Pilot project', '/founder-guides/pilot-project'], 'tr-TR': ['Pilot proje', '/kurucu-rehberleri/pilot-proje'] },
  diligence: { 'de-DE': ['Unterlagen', '/gruenderleitfaeden/unterlagen'], 'en-GB': ['Information pack', '/founder-guides/information-pack'], 'tr-TR': ['Bilgi dosyası', '/kurucu-rehberleri/bilgi-dosyasi'] },
  validation: { 'de-DE': ['Kundengespräche', '/gruenderleitfaeden/kundengespraeche'], 'en-GB': ['Customer interviews', '/founder-guides/customer-interviews'], 'tr-TR': ['Müşteri görüşmeleri', '/kurucu-rehberleri/musteri-gorusmeleri'] },
  metrics: { 'de-DE': ['Kennzahlen', '/gruenderleitfaeden/kennzahlen'], 'en-GB': ['Early metrics', '/founder-guides/early-metrics'], 'tr-TR': ['Erken aşama ölçümleri', '/kurucu-rehberleri/erken-asama-olcumleri'] },
  founder_faq: { 'de-DE': ['Häufige Fragen', '/gruenderleitfaeden/fragen'], 'en-GB': ['Founder FAQ', '/founder-guides/faq'], 'tr-TR': ['Kurucu soruları', '/kurucu-rehberleri/sorular'] },
  industry_health: { 'de-DE': ['Gesundheit', '/branchen/gesundheit'], 'en-GB': ['Health', '/industries/health'], 'tr-TR': ['Sağlık', '/sektorler/saglik'] },
  industry_education: { 'de-DE': ['Bildung', '/branchen/bildung'], 'en-GB': ['Education', '/industries/education'], 'tr-TR': ['Eğitim', '/sektorler/egitim'] },
  industry_property: { 'de-DE': ['Immobilien', '/branchen/immobilien'], 'en-GB': ['Real estate', '/industries/real-estate'], 'tr-TR': ['Gayrimenkul', '/sektorler/gayrimenkul'] },
  industry_construction: { 'de-DE': ['Bauwesen', '/branchen/bauwesen'], 'en-GB': ['Construction', '/industries/construction'], 'tr-TR': ['İnşaat', '/sektorler/insaat'] },
  industry_nonprofit: { 'de-DE': ['Gemeinnützige Organisationen', '/branchen/gemeinnuetzig'], 'en-GB': ['Non-profits', '/industries/non-profits'], 'tr-TR': ['Sivil toplum', '/sektorler/sivil-toplum'] },
  industry_retail: { 'de-DE': ['Einzelhandel', '/branchen/einzelhandel'], 'en-GB': ['Retail', '/industries/retail'], 'tr-TR': ['Perakende', '/sektorler/perakende'] },
  industry_manufacturing: { 'de-DE': ['Fertigung', '/branchen/fertigung'], 'en-GB': ['Manufacturing', '/industries/manufacturing'], 'tr-TR': ['Üretim', '/sektorler/uretim'] },
  industry_logistics: { 'de-DE': ['Logistik', '/branchen/logistik'], 'en-GB': ['Logistics', '/industries/logistics'], 'tr-TR': ['Lojistik', '/sektorler/lojistik'] },
  about: { 'de-DE': ['Über uns', '/ueber-uns'], 'en-GB': ['About us', '/about'], 'tr-TR': ['Hakkımızda', '/hakkimizda'] },
  vision: { 'de-DE': ['Unsere Vision', '/vision'], 'en-GB': ['Our vision', '/vision'], 'tr-TR': ['Vizyonumuz', '/vizyonumuz'] },
  research: { 'de-DE': ['Forschung', '/forschung'], 'en-GB': ['R&D', '/research'], 'tr-TR': ['Ar-Ge', '/ar-ge'] },
  open_source: { 'de-DE': ['Open Source', '/open-source'], 'en-GB': ['Open source', '/open-source'], 'tr-TR': ['Açık kaynak', '/acik-kaynak'] },
  trust: { 'de-DE': ['Vertrauenszentrum', '/vertrauen'], 'en-GB': ['Trust centre', '/trust'], 'tr-TR': ['Güven merkezi', '/guven-merkezi'] },
  approach: { 'de-DE': ['Unser Ansatz', '/investmentansatz'], 'en-GB': ['Our approach', '/investment-approach'], 'tr-TR': ['Yaklaşımımız', '/yatirim-yaklasimi'] },
  portfolio: { 'de-DE': ['Portfolio', '/portfolio'], 'en-GB': ['Portfolio', '/portfolio'], 'tr-TR': ['Portföy', '/portfoy'] },
  product_vision: { 'de-DE': ['Geplante Produkte', '/produkte'], 'en-GB': ['Planned products', '/products'], 'tr-TR': ['Ürün planları', '/urunler'] },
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
  glossary: { 'de-DE': ['Glossar', '/glossar'], 'en-GB': ['Glossary', '/glossary'], 'tr-TR': ['Sözlük', '/sozluk'] },
  site_map: { 'de-DE': ['Sitemap', '/sitemap'], 'en-GB': ['Sitemap', '/sitemap'], 'tr-TR': ['Site haritası', '/site-haritasi'] },
  thank_you: { 'de-DE': ['Danke', '/danke'], 'en-GB': ['Thank you', '/thank-you'], 'tr-TR': ['Teşekkürler', '/tesekkurler'] },
});

/**
 * Earlier addresses of pages that moved: page id -> path per locale. Each one stays as a small redirect page.
 * The press room and the brand page shared one page until 2 January 2027; `also` names the second page.
 * Addresses that changed on 2 January 2027 for shorter, translated ones stand in src/data/old-paths.json.
 */
export const OLD_PAGE_PATHS = {
  media: { 'de-DE': '/medienzentrum', 'en-GB': '/media-centre', 'en-US': '/media-center', 'tr-TR': '/basin-ve-marka', also: 'brand' },
};

/** System pages are never indexed and never listed in navigation or sitemaps. */
export const SYSTEM_PAGES = new Set(['thank_you']);

/** Detail templates: collection -> parent listing page id. Paths reuse the parent path. */
export const DETAIL_TEMPLATES = {
  products: { parent: 'product_vision', type: 'product' },
  portfolio: { parent: 'product_status', pathParent: 'portfolio', type: 'portfolio_company' },
  news: { parent: 'news', type: 'news_item' },
  reports: { parent: 'reports', type: 'report' },
  jobs: { parent: 'careers', type: 'job' },
};

/** Parent page of each registry page (for breadcrumbs); missing means the home page. */
export const PAGE_PARENT = {
  ...Object.fromEntries(Object.keys(JOURNAL).filter(id => id.startsWith('essay_')).map(id => [id, 'journal'])),
  ...Object.fromEntries(Object.keys(FOCUS_PAGES).map(id => [id, 'investment_focus'])),
  pitch: 'founder_library',
  pilot: 'founder_library',
  diligence: 'founder_library',
  validation: 'founder_library',
  metrics: 'founder_library',
  founder_faq: 'founder_library',
  industry_health: 'sectors',
  industry_education: 'sectors',
  industry_property: 'sectors',
  industry_construction: 'sectors',
  industry_nonprofit: 'sectors',
  industry_retail: 'sectors',
  industry_manufacturing: 'sectors',
  industry_logistics: 'sectors',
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
  { id: 'investors_menu', type: 'dropdown', label: 'footer.investment', pages: ['approach', 'investment_focus', 'portfolio', 'capital', 'investors', 'value_creation', 'reports', 'calendar', 'shareholders', 'presentations'] },
  { id: 'founders_menu', type: 'dropdown', label: 'nav.founders', pages: ['founders', 'founder_library', 'founder_faq', 'partners'] },
  { id: 'technology_menu', type: 'dropdown', label: 'footer.technology', pages: ['research', 'product_vision', 'product_status', 'ecosystem', 'sectors', 'cases', 'open_source', 'trust'] },
  { id: 'media_menu', type: 'dropdown', label: 'nav.media', pages: ['media', 'brand', 'journal', 'developments', 'news'] },
];
export const PRIMARY_ACTION = { label: 'nav.primaryAction', page: 'contact', intent: 'general' };

/** Footer structure. Empty columns are removed. */
export const FOOTER_COLUMNS = [
  { label: 'footer.holding', pages: ['group', 'about', 'vision', 'stewardship', 'work', 'media', 'brand', 'journal', 'developments', 'leadership', 'governance', 'responsibility', 'news', 'careers', 'contact'] },
  { label: 'footer.technology', pages: ['product_vision', 'product_status', 'ecosystem', 'sectors', 'cases', 'research', 'open_source', 'trust'] },
  { label: 'footer.investment', pages: ['approach', 'investment_focus', 'portfolio', 'founder_library', 'founders', 'partners', 'capital', 'value_creation', 'investors', 'reports', 'calendar', 'shareholders', 'presentations'] },
];
export const FOOTER_BOTTOM = ['impressum', 'privacy', 'cookies', 'terms', 'accessibility', 'glossary', 'site_map'];

/**
 * Parts of the visitor's site map: part id -> page ids. Pages below a listing page and detail records
 * follow their parent, so a new one needs no entry here (src/components/site-map/map.mjs).
 */
export const SITEMAP_GROUPS = [
  { id: 'holding', pages: ['home', 'group', 'about', 'vision', 'stewardship', 'work', 'careers', 'responsibility'] },
  { id: 'products', pages: ['product_vision', 'product_status'] },
  { id: 'technology', pages: ['ecosystem', 'cases', 'research', 'open_source', 'trust', 'sectors'] },
  { id: 'investors', pages: ['approach', 'investment_focus', 'portfolio', 'capital', 'value_creation', 'investors'] },
  { id: 'founders', pages: ['founders', 'partners', 'founder_library'] },
  { id: 'press', pages: ['media', 'brand', 'developments', 'news', 'contact', 'journal'] },
  { id: 'legal', pages: ['impressum', 'privacy', 'cookies', 'terms', 'accessibility', 'glossary', 'site_map'] },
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
  return `${registryPath(tpl.pathParent ?? tpl.parent, locale)}/${slug}`;
}
