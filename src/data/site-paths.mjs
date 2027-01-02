// Texts of the visitor's site map that no page record holds: the paths, page types, visitor roles and
// search words. Titles, summaries and addresses always come from the page records, so they are not here.
// A path step names its page by key ("pages/<id>", "products/<id>", "portfolio/<id>");
// tests/site-paths.test.mjs checks that every key is a published page.
import { withAmerican } from '../i18n/american.mjs';

const text = (tr, en, de) => ({ 'tr-TR': tr, 'en-GB': en, 'de-DE': de });
const step = (to, tr, en, de) => ({ to, ...text(tr, en, de) });

/** What a visitor wants to do, and the pages that lead there in order. */
export const PATHS = withAmerican([
  {
    id: 'product', ...text('Ürün incelemek', 'Explore a product', 'Produkt ansehen'),
    steps: [
      step('pages/product_vision', 'İşinize uyan ürünü listeden seçin.', 'Choose the product that fits your work from the list.', 'Wählen Sie in der Liste das Produkt, das zu Ihrer Arbeit passt.'),
      step('pages/product_status', 'Ürünün hangi aşamada olduğunu öğrenin.', 'Check which stage the product has reached.', 'Prüfen Sie, in welcher Phase sich das Produkt befindet.'),
      step('pages/cases', 'Ürünlerin birlikte nasıl kullanılacağını örneklerden okuyun.', 'Read examples of how the products work together.', 'Lesen Sie Beispiele dafür, wie die Produkte zusammenwirken.'),
      step('pages/contact', 'Ürünle ilgili sorunuzu bize gönderin.', 'Send us your question about the product.', 'Senden Sie uns Ihre Frage zum Produkt.'),
    ],
  },
  {
    id: 'funding', ...text('Yatırım için başvurmak', 'Apply for funding', 'Kapital anfragen'),
    steps: [
      step('pages/approach', 'Başvuruda hangi konulara baktığımızı okuyun.', 'Read what we look at in an application.', 'Lesen Sie, worauf wir bei einer Anfrage achten.'),
      step('pages/pitch', 'Yatırım sunumunuzu hazırlayın.', 'Prepare your pitch deck.', 'Bereiten Sie Ihre Präsentation vor.'),
      step('pages/diligence', 'İlk görüşmede paylaşacağınız bilgileri toplayın.', 'Gather the information for a first meeting.', 'Stellen Sie die Angaben für das erste Gespräch zusammen.'),
      step('pages/founders', 'Başvuru metninizi yazın ve e-postayla gönderin.', 'Write your application and send it by e-mail.', 'Schreiben Sie Ihre Anfrage und senden Sie sie per E-Mail.'),
    ],
  },
  {
    id: 'investor', ...text('Yatırım yaklaşımını değerlendirmek', 'Assess our investment approach', 'Investitionsansatz prüfen'),
    steps: [
      step('pages/approach', 'Yatırım kararını nasıl verdiğimizi okuyun.', 'Read how we reach an investment decision.', 'Lesen Sie, wie wir über eine Investition entscheiden.'),
      step('pages/investment_focus', 'Yatırım alanlarımızı karşılaştırın.', 'Compare our investment areas.', 'Vergleichen Sie unsere Investitionsbereiche.'),
      step('pages/portfolio', 'Hangi yatırım bilgilerini yayımladığımızı öğrenin.', 'See which investment details we publish.', 'Erfahren Sie, welche Angaben zu Investitionen wir veröffentlichen.'),
      step('pages/capital', 'Şirket bilgilerini okuyun ve belge isteyin.', 'Read the company information and request documents.', 'Lesen Sie die Unternehmensangaben und fordern Sie Unterlagen an.'),
    ],
  },
  {
    id: 'source', ...text('Kaynak koda bakmak', 'View the source code', 'Quellcode ansehen'),
    steps: [
      step('pages/open_source', 'Kod depolarını ve lisans bilgisini bulun.', 'Find the code repositories and licence information.', 'Finden Sie die Code-Repositorys und die Lizenzangaben.'),
      step('portfolio/corecore', 'Şirket hesapları için geliştirilen ürünü inceleyin.', 'Explore the product being developed for company accounts.', 'Sehen Sie sich das Produkt für Unternehmenskonten an.'),
      step('portfolio/idp-pass', 'Ortak giriş için geliştirilen ürünü inceleyin.', 'Explore the product being developed for shared sign-in.', 'Sehen Sie sich das Produkt für die gemeinsame Anmeldung an.'),
    ],
  },
  {
    id: 'security', ...text('Güvenlik açığı bildirmek', 'Report a vulnerability', 'Sicherheitslücke melden'),
    steps: [
      step('pages/trust', 'Açığı özel kanaldan bildirin. Herkese açık bir yere yazmayın.', 'Report the issue through the private channel. Do not post it in public.', 'Melden Sie die Lücke über den vertraulichen Weg. Veröffentlichen Sie sie nicht.'),
      step('pages/privacy', 'Bildirimdeki bilgilerinizi nasıl işlediğimizi okuyun.', 'Read how we handle the details in your report.', 'Lesen Sie, wie wir die Angaben in Ihrer Meldung verarbeiten.'),
    ],
  },
  {
    id: 'data', ...text('Kişisel verileriniz için başvurmak', 'Make a personal data request', 'Anfrage zu Ihren Daten stellen'),
    steps: [
      step('pages/privacy', 'Haklarınızı ve başvuru yolunu okuyun.', 'Read about your rights and how to make a request.', 'Lesen Sie, welche Rechte Sie haben und wie Sie anfragen.'),
      step('pages/cookies', 'İsterseniz çerez tercihinizi değiştirin.', 'Change your cookie choice if you wish.', 'Ändern Sie bei Bedarf Ihre Cookie-Auswahl.'),
      step('pages/contact', 'Başvurunuzu e-posta veya posta ile gönderin.', 'Send your request by e-mail or by letter.', 'Senden Sie Ihre Anfrage per E-Mail oder per Brief.'),
    ],
  },
  {
    id: 'career', ...text('İşe başvurmak', 'Apply for a job', 'Sich bewerben'),
    steps: [
      step('pages/about', 'Şirketi ve çalışma alanını tanıyın.', 'Get to know the company and its field.', 'Lernen Sie das Unternehmen und sein Arbeitsfeld kennen.'),
      step('pages/work', 'Açık iş olup olmadığını görün ve bize yazın.', 'Check for open positions and write to us.', 'Prüfen Sie offene Stellen und schreiben Sie uns.'),
      step('pages/privacy', 'Başvurunuzdaki bilgileri nasıl kullandığımızı okuyun.', 'Read how we use the details in your application.', 'Lesen Sie, wie wir die Angaben in Ihrer Bewerbung nutzen.'),
    ],
  },
  {
    id: 'press', ...text('Basın dosyası almak', 'Get press material', 'Pressematerial erhalten'),
    steps: [
      step('pages/media', 'Şirket tanıtımını ve ürünlerin bugünkü durumunu alın.', 'Get the company description and the present state of the products.', 'Holen Sie sich das Unternehmensprofil und den Stand der Produkte.'),
      step('pages/brand', 'Logo gerekiyorsa dosyaları ve izin adımlarını bulun.', 'If you need the logo, find the files and how to ask for permission.', 'Brauchen Sie das Logo, finden Sie hier Dateien und Hinweise zur Freigabe.'),
      step('pages/developments', 'Yayımlanan duyuruyu okuyun.', 'Read the published announcement.', 'Lesen Sie die veröffentlichte Mitteilung.'),
      step('pages/impressum', 'Haberde yazacağınız şirket unvanını kontrol edin.', 'Check the full company name for your story.', 'Prüfen Sie den vollständigen Firmennamen für Ihren Beitrag.'),
      step('pages/contact', 'Haberle ilgili sorunuzu gönderin.', 'Send the question for your story.', 'Senden Sie die Frage zu Ihrem Beitrag.'),
    ],
  },
  {
    id: 'partner', ...text('İş birliği önermek', 'Propose a partnership', 'Zusammenarbeit vorschlagen'),
    steps: [
      step('pages/partners', 'Hangi konularda iş birliği yaptığımızı okuyun.', 'Read which kinds of partnership we consider.', 'Lesen Sie, welche Formen der Zusammenarbeit möglich sind.'),
      step('pages/pilot', 'Küçük bir deneme için kapsam ve süre belirleyin.', 'Set the scope and length of a small trial.', 'Legen Sie Umfang und Dauer eines kleinen Tests fest.'),
      step('pages/contact', 'Önerinizi e-postayla gönderin.', 'Send your proposal by e-mail.', 'Senden Sie Ihren Vorschlag per E-Mail.'),
    ],
  },
]);

/** Page types of the filter. map.mjs gives every page one of them. */
export const KINDS = withAmerican([
  { id: 'product', ...text('Ürün', 'Product', 'Produkt') },
  { id: 'focus', ...text('Yatırım alanı', 'Investment area', 'Investitionsbereich') },
  { id: 'industry', ...text('Sektör örneği', 'Industry example', 'Branchenbeispiel') },
  { id: 'guide', ...text('Kurucu rehberi', 'Founder guide', 'Leitfaden') },
  { id: 'essay', ...text('İnceleme', 'Perspective', 'Analyse') },
  { id: 'company', ...text('Kurumsal', 'Company', 'Unternehmen') },
  { id: 'legal', ...text('Yasal', 'Legal', 'Rechtliches') },
]);

/**
 * Visitor roles of the filter. `kinds`, `areas` (product areas) and `collections` add whole groups, so a
 * new product or guide needs no entry; `pages` names single pages.
 */
export const ROLES = withAmerican([
  { id: 'customer', ...text('Müşteri', 'Customer', 'Kundschaft'), kinds: ['product', 'industry'], pages: ['ecosystem', 'trust', 'contact', 'privacy', 'terms'] },
  { id: 'founder', ...text('Kurucu', 'Founder', 'Gründungsteam'), kinds: ['guide', 'focus', 'essay'], pages: ['approach', 'portfolio', 'founders', 'partners', 'value_creation', 'group', 'contact', 'privacy'] },
  { id: 'investor', ...text('Yatırımcı', 'Investor', 'Investoren'), kinds: ['focus', 'essay'], collections: ['reports'], pages: ['approach', 'portfolio', 'capital', 'investors', 'reports', 'calendar', 'shareholders', 'presentations', 'group', 'about', 'vision', 'stewardship', 'leadership', 'governance', 'responsibility', 'developments', 'product_status', 'impressum', 'contact'] },
  { id: 'developer', ...text('Geliştirici', 'Developer', 'Entwicklung'), areas: ['data', 'technology'], collections: ['portfolio'], pages: ['open_source', 'research', 'ecosystem', 'trust', 'product_vision', 'product_status', 'partners', 'contact'] },
  { id: 'press', ...text('Basın', 'Press', 'Presse'), kinds: ['essay'], collections: ['news'], pages: ['media', 'brand', 'developments', 'news', 'about', 'group', 'vision', 'stewardship', 'leadership', 'product_vision', 'product_status', 'portfolio', 'impressum', 'terms', 'contact'] },
  { id: 'candidate', ...text('İş arayan', 'Job seeker', 'Bewerbung'), collections: ['jobs'], pages: ['work', 'careers', 'about', 'group', 'vision', 'stewardship', 'research', 'open_source', 'privacy', 'contact'] },
]);

/** Title of the last part, which holds a new page until the registry names a part for it. */
export const OTHER = withAmerican(text('Diğer sayfalar', 'Other pages', 'Weitere Seiten'));

/** Search words by page or record id: everyday names, synonyms and abbreviations missing from the title. */
export const ALIASES = withAmerican(Object.fromEntries(Object.entries({
  home: ['başlangıç giriş', 'start main', 'start hauptseite'],
  about: ['şirket tanıtımı biz kimiz firma', 'company profile who we are', 'unternehmensprofil wer wir sind firma'],
  group: ['ortaklık iştirak holding çatı şirket', 'holding ownership subsidiaries', 'holding beteiligung tochter'],
  vision: ['hedef amaç', 'goal purpose mission', 'ziel zweck mission'],
  stewardship: ['yönetim kurulu karar etik', 'board ethics decisions', 'vorstand ethik entscheidungen'],
  work: ['iş ilanı ilan açık pozisyon staj başvuru eleman', 'jobs vacancies hiring internship apply', 'jobs stellen stellenangebote praktikum bewerbung'],
  research: ['arge araştırma geliştirme bilim', 'rd research development science', 'fue forschung entwicklung wissenschaft'],
  open_source: ['github kod deposu lisans yazılım mit', 'github repository code licence mit', 'github repository code lizenz mit'],
  trust: ['güvenlik açığı zafiyet bildirim bug', 'vulnerability security report bug disclosure', 'sicherheitslücke schwachstelle meldung bug'],
  ecosystem: ['platform altyapı mimari', 'platform architecture infrastructure', 'plattform architektur infrastruktur'],
  cases: ['kullanım örnekleri senaryo iş akışı', 'use cases scenarios workflow', 'anwendungsfälle szenarien arbeitsablauf'],
  sectors: ['endüstri iş kolu', 'industry vertical branch', 'industrie branchen'],
  product_vision: ['ürün listesi katalog yazılımlar', 'product list catalogue software', 'produktliste katalog software'],
  product_status: ['ürün aşaması yayın tarihi karşılaştırma', 'product stage release comparison', 'produktphase veröffentlichung vergleich'],
  approach: ['yatırım kriterleri ölçüt', 'investment criteria', 'investitionskriterien auswahl'],
  investment_focus: ['yatırım alanları teknoloji alanları', 'investment areas technology fields', 'investitionsbereiche technologiefelder'],
  portfolio: ['yatırımlar girişimler', 'investments companies start-ups', 'investitionen beteiligungen start-ups'],
  capital: ['yatırımcı ilişkileri ortak hissedar belge', 'investor relations shareholder documents', 'investorenbeziehungen aktionär unterlagen'],
  founders: ['yatırım talebi sermaye fon startup', 'investment request funding capital startup', 'investitionsanfrage finanzierung kapital startup'],
  founder_library: ['girişimci rehber kılavuz', 'entrepreneur handbook', 'gründer handbuch ratgeber'],
  pitch: ['sunum pitch deck slayt', 'slides presentation', 'pitch deck folien'],
  pilot: ['deneme test poc', 'trial test poc', 'test erprobung poc'],
  diligence: ['durum tespiti due diligence', 'due diligence data room', 'due diligence datenraum'],
  validation: ['müşteri mülakatı anket', 'customer discovery research', 'kundeninterview marktforschung'],
  metrics: ['kpi metrik gösterge', 'kpi indicators numbers', 'kpi messwerte zahlen'],
  founder_faq: ['sss soru cevap', 'questions answers', 'faq antworten'],
  partners: ['iş birliği tedarikçi ortaklık', 'partnership supplier cooperation', 'partnerschaft lieferant kooperation'],
  media: ['basın ve marka basın kiti basın bülteni gazeteci haber bilgi notu', 'media centre press kit press release journalist fact sheet', 'medienzentrum pressemappe pressemitteilung journalist faktenblatt'],
  brand: ['logo amblem renk yazı tipi kurumsal kimlik marka paketi kılavuz tasarımcı', 'logo symbol colour font typeface corporate identity brand kit guide designer', 'logo bildzeichen farbe schrift corporate design markenpaket leitfaden gestaltung'],
  developments: ['haber duyuru', 'news announcement', 'nachrichten mitteilung neuigkeiten'],
  journal: ['makale yazı blog', 'articles blog essays', 'artikel blog beiträge'],
  contact: ['adres telefon e-posta destek yardım', 'address phone email support help', 'adresse telefon e-mail hilfe support'],
  impressum: ['şirket bilgileri ticaret sicili vergi numarası mersis unvan', 'imprint company details register tax number', 'firmendaten handelsregister steuernummer anbieter'],
  privacy: ['kvkk gdpr kişisel veri silme aydınlatma metni', 'gdpr personal data deletion request ccpa', 'dsgvo personenbezogene daten löschung auskunft'],
  cookies: ['çerez izin analiz ölçüm', 'tracking consent analytics', 'einwilligung analyse messung'],
  terms: ['şartlar sözleşme telif', 'conditions copyright', 'agb bedingungen urheberrecht'],
  accessibility: ['engelli ekran okuyucu wcag', 'disability screen reader wcag', 'behinderung screenreader wcag bfsg'],
  glossary: ['terim kısaltma anlam kelime tanım', 'terms abbreviations meaning words definitions', 'begriffe abkürzungen bedeutung wörter'],
  site_map: ['harita bütün sayfalar', 'all pages index', 'alle seiten übersicht'],
  'idp-pass': ['idpass sso tek oturum açma giriş', 'idpass sso single sign-on login', 'idpass sso single sign-on anmeldung'],
  corecore: ['core platform çok şirketli', 'core platform multi-tenant', 'core plattform mandantenfähig'],
  focus_ai: ['yz ai gpu çip', 'ai gpu chips accelerator', 'ki ai gpu chips'],
  focus_chips: ['çip yonga', 'chips fab', 'chips mikrochips'],
  focus_centres: ['data center sunucu', 'data center servers', 'datenzentrum server'],
  focus_robotics: ['robot fabrika', 'robots factory', 'roboter fabrik'],
  focus_mobility: ['sürücüsüz araç', 'self-driving cars', 'selbstfahrende autos'],
  focus_finance: ['fintek fintech ödeme', 'fintech payments', 'fintech zahlungen'],
  focus_biotech: ['biyotek sağlık', 'biotech health', 'biotech gesundheit'],
  focus_ads: ['adtech reklam', 'adtech ads', 'adtech werbung'],
  'product-crm': ['müşteri takibi müşteri yönetimi müşteri ilişkileri yönetimi', 'customer tracking customer relationship management', 'kundenverfolgung kundenverwaltung kundenbeziehungsmanagement'],
  'product-erp': ['kurumsal kaynak planlama stok üretim', 'enterprise resource planning stock', 'warenwirtschaft ressourcenplanung lager'],
  'product-accounting': ['defter bilanço mali', 'bookkeeping ledger', 'buchführung bilanz'],
  'product-billing': ['fatura e-fatura tahsilat', 'invoice invoicing', 'rechnung rechnungen'],
  'product-expenses': ['masraf harcama', 'expense claims costs', 'spesen kosten'],
  'product-payment-gateways': ['sanal pos kart ödeme', 'card payments checkout', 'kartenzahlung bezahlung'],
  'product-core-hr': ['insan kaynakları personel hr ik', 'hris employee records', 'hr personalwesen'],
  'product-payroll': ['maaş ücret', 'salary wages', 'gehalt lohn'],
  'product-workforce-management': ['mesai vardiya puantaj', 'shifts attendance', 'schicht arbeitszeit'],
  'product-supply-chain': ['depo kargo sevkiyat scm', 'warehouse shipping scm', 'lager versand scm'],
  'product-ecommerce': ['online mağaza internet satış', 'online shop store', 'onlineshop webshop'],
  'product-project-management': ['görev yönetimi planlama', 'tasks planning', 'aufgaben planung'],
  'product-business-telephony': ['santral çağrı merkezi', 'call centre phone system', 'telefonanlage callcenter'],
  'product-webinars': ['görüntülü toplantı', 'online meetings', 'online-besprechungen'],
  'product-electronic-signatures': ['elektronik imza', 'esign digital signature', 'e-signatur digitale unterschrift'],
  'product-help-desk': ['destek talebi çağrı', 'support tickets', 'support tickets anfragen'],
  'product-web-content': ['cms içerik yönetim sistemi', 'cms content management system', 'cms inhaltsverwaltung'],
  'product-digital-assets': ['dam görsel arşiv', 'dam media library', 'dam mediathek'],
  'product-business-intelligence': ['rapor gösterge paneli', 'reports dashboards', 'berichte dashboards'],
  'product-language-models': ['yapay zekâ yz ai metin', 'ai text models', 'ki ai textmodelle'],
  'product-ai-agents': ['yz ai asistan', 'ai assistants', 'ki assistenten'],
  'product-text-recognition': ['belge tarama metin okuma', 'scan documents text', 'dokumente scannen texterkennung'],
  'product-identity-management': ['kimlik doğrulama giriş parola iam', 'login password iam authentication', 'anmeldung passwort iam authentifizierung'],
  'product-cloud-hosting': ['sunucu bulut', 'server cloud', 'server cloud'],
  'product-cloud-backup': ['yedek kurtarma', 'backup restore', 'backup sicherung'],
  'product-mobile-deployment': ['ci cd devops mobil uygulama', 'ci cd devops apps', 'ci cd devops apps'],
  'product-relational-databases': ['sql veritabanı', 'sql', 'sql'],
  'product-legal': ['avukat dava hukuk', 'lawyer case', 'anwalt kanzlei'],
  'product-clinic-management': ['hastane randevu hasta', 'hospital appointments patients', 'krankenhaus termine patienten'],
  'product-education': ['okul öğrenci lms', 'school students lms', 'schule lernende lms'],
  'product-real-estate': ['emlak kiralama', 'property letting', 'makler vermietung'],
  'product-non-profits': ['dernek vakıf bağış stk', 'charity ngo donations', 'verein stiftung spenden ngo'],
}).map(([id, words]) => [id, text(...words)])));
