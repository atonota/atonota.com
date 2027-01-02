// Facts and texts that the press room, the brand page and the downloadable brand kit share.
// The pages read them through src/i18n/pick.mjs; scripts/brand-kit/build.mjs writes the same words into the
// PDF, Word, PowerPoint and text files. After a change here run: npm run brand:kit
// Every text is [Turkish, British English, German]; American English is derived from the British text.
import { company, site } from '../site.config.mjs';

/** Edition of the brand kit: the day its files were written. Raise it together with an entry in CHANGES. */
export const EDITION = '2027-01-02';
/** The day of the one announcement this site has published (src/content/pages/developments.yaml). */
export const ANNOUNCED = '2026-12-28';
/** Planned products and their groups; tests/brand.test.mjs compares them with the product catalogue. */
export const PLANS = { products: 73, groups: 8 };
/** Technology fields; the same test compares them with the focus registry. */
export const FIELDS = { fields: 15 };

const { holdingName: NAME, corecore, idpass } = site;

/* ---- Press texts ------------------------------------------------------------------------------- */

export const SENTENCE = [
  `İstanbul merkezli ${NAME}, teknoloji girişimlerine yatırım yapar.`,
  `Based in Istanbul, ${NAME} invests in technology ventures.`,
  `${NAME} mit Sitz in Istanbul investiert in Technologieunternehmen.`,
];

/** Two or three sentences for the end of a story or an event programme. */
export const SHORT = [
  `İstanbul merkezli ${NAME}, teknoloji girişimlerine yatırım yapar. Şirket ${FIELDS.fields} teknoloji alanını inceler. Bu alanlar arasında çipler, enerji, yazılım ve yaşam bilimleri var.`,
  `Based in Istanbul, ${NAME} invests in technology ventures. The company studies ${FIELDS.fields} technology fields. They include chips, energy, software and life sciences.`,
  `${NAME} mit Sitz in Istanbul investiert in Technologieunternehmen. Das Unternehmen untersucht ${FIELDS.fields} Technologiefelder. Dazu gehören Chips, Energie, Software und Lebenswissenschaften.`,
];

/** The longer company description, one paragraph per entry. */
export const LONG = [
  SHORT,
  [
    `${NAME} sermaye sağlar ve karşılığında girişimde pay sahibi olur. Ürün, ekip ve müşteri kararlarını girişimin kurucuları verir.`,
    `${NAME} provides capital and receives a stake in the venture in return. The founders decide on product, team and customers.`,
    `${NAME} stellt Kapital bereit und erhält dafür Anteile am Unternehmen. Über Produkt, Team und Kundschaft entscheiden die Gründungsteams.`,
  ],
  [
    `${NAME}, Aralık 2025’ten beri ${corecore.name} ve ${idpass.name} yatırımcısıdır. İki ürün de geliştirme aşamasındadır. Ürünler henüz kullanıma açık değildir.`,
    `${NAME} has been an investor in ${corecore.name} and ${idpass.name} since December 2025. Both products are in development. They are not yet available.`,
    `${NAME} investiert seit Dezember 2025 in ${corecore.name} und ${idpass.name}. Beide Produkte sind in Entwicklung. Sie sind noch nicht verfügbar.`,
  ],
  [
    `Şirket 28 Aralık 2026 Pazartesi günü ${PLANS.products} ürün planı yayımladı. Planlar ${PLANS.groups} grupta toplanır. Bu planlar satışta olan ürünler değildir.`,
    `On Monday 28 December 2026 the company published ${PLANS.products} product plans in ${PLANS.groups} groups. These plans are not products on sale.`,
    `Am Montag, 28. Dezember 2026, veröffentlichte das Unternehmen ${PLANS.products} Produktpläne in ${PLANS.groups} Gruppen. Die Pläne sind keine Produkte im Verkauf.`,
  ],
];

/** What a reporter may write about each product today. `page` is a page id, `record` a portfolio record. */
export const PRODUCTS = [
  {
    name: corecore.name, record: 'corecore', url: corecore.devUrl,
    text: [
      'Birden çok şirket aynı uygulamayı kullanabilsin diye geliştiriliyor. Her şirket kendi verisini ve yetkilerini ayrı yönetecek.',
      'It is being developed so that several companies can use the same application. Each company will manage its own data and permissions.',
      'Es entsteht, damit mehrere Unternehmen dieselbe Anwendung nutzen können. Jedes Unternehmen soll seine Daten und Rechte selbst verwalten.',
    ],
    state: ['Geliştiriliyor. Kayıt ve ödeme henüz açık değil.', 'In development. Registration and payments are not yet available.', 'In Entwicklung. Registrierung und Zahlung sind noch nicht möglich.'],
  },
  {
    name: idpass.name, record: 'idp-pass', url: idpass.url,
    text: [
      'Birden çok uygulamaya tek hesapla giriş için geliştiriliyor. İzinleri her uygulama kendisi belirler.',
      'It is being developed so that people can sign in to several applications with one account. Each application sets its own permissions.',
      'Es entsteht, damit ein Konto für die Anmeldung bei mehreren Anwendungen genügt. Die Rechte legt jede Anwendung selbst fest.',
    ],
    state: ['Geliştiriliyor. Canlı kullanıma henüz açılmadı.', 'In development. Not yet available for production use.', 'In Entwicklung. Noch nicht für den produktiven Einsatz verfügbar.'],
  },
  {
    name: [`${PLANS.products} ürün planı`, `${PLANS.products} product plans`, `${PLANS.products} Produktpläne`], page: 'product_vision',
    text: [
      `Planlar iş yazılımları için ürün fikirleridir. ${PLANS.groups} grupta toplanır.`,
      `The plans are ideas for business software. They stand in ${PLANS.groups} groups.`,
      `Die Pläne sind Ideen für Unternehmenssoftware. Sie sind in ${PLANS.groups} Gruppen geordnet.`,
    ],
    state: ['Plan aşamasında. Kullanım ve kayıt yok.', 'Planned. There is no access and no registration.', 'In Planung. Nutzung und Registrierung sind nicht möglich.'],
  },
];

/* ---- Logo ---------------------------------------------------------------------------------------- */

/** Clear space and smallest size. X is half of the horizontal bar of the symbol: 16 of 138 units. */
export const LOGO = { width: 138, height: 32, unit: 16, minLogo: 110, minSymbol: 24 };

export const SPACE = [
  ['X, amblemdeki yatay çizginin uzunluğunun yarısıdır. Logonun dört yanında en az 1X boşluk bırakın.', 'X is half the length of the horizontal bar in the symbol. Leave at least 1X clear on all four sides of the logo.', 'X ist die halbe Länge des Querstrichs im Bildzeichen. Lassen Sie auf allen vier Seiten mindestens 1X frei.'],
  [`Ekranda logoyu en az ${LOGO.minLogo} piksel genişlikte kullanın.`, `On screens, use the logo at least ${LOGO.minLogo} pixels wide.`, `Verwenden Sie das Logo auf Bildschirmen mindestens ${LOGO.minLogo} Pixel breit.`],
  [`Amblemi en az ${LOGO.minSymbol} piksel genişlikte kullanın.`, `Use the symbol at least ${LOGO.minSymbol} pixels wide.`, `Verwenden Sie das Bildzeichen mindestens ${LOGO.minSymbol} Pixel breit.`],
  ['Baskıdan önce bir deneme basın. Logonun okunduğunu kontrol edin.', 'Print a sample first. Check that the logo is easy to read.', 'Drucken Sie zuerst ein Muster. Prüfen Sie, ob das Logo gut lesbar ist.'],
];

/** Right and wrong use. `id` names the drawing (the page and the guide draw the same examples). */
export const USAGE = [
  { id: 'light', ok: true, text: ['Açık zeminde koyu yazılı logoyu kullanın.', 'Use the logo with dark letters on a light background.', 'Verwenden Sie auf hellem Grund das Logo mit dunkler Schrift.'] },
  { id: 'dark', ok: true, text: ['Koyu zeminde açık yazılı logoyu kullanın.', 'Use the logo with light letters on a dark background.', 'Verwenden Sie auf dunklem Grund das Logo mit heller Schrift.'] },
  { id: 'mono', ok: true, text: ['Tek renk baskıda tek renkli logoyu kullanın.', 'Use the one-colour logo for printing in one colour.', 'Verwenden Sie für einfarbigen Druck das einfarbige Logo.'] },
  { id: 'stretch', ok: false, text: ['Logoyu sıkıştırmayın ve esnetmeyin.', 'Do not squeeze or stretch the logo.', 'Stauchen oder dehnen Sie das Logo nicht.'] },
  { id: 'rotate', ok: false, text: ['Logoyu döndürmeyin.', 'Do not rotate the logo.', 'Drehen Sie das Logo nicht.'] },
  { id: 'recolour', ok: false, text: ['Logonun renklerini değiştirmeyin.', 'Do not change the colours of the logo.', 'Ändern Sie die Farben des Logos nicht.'] },
  { id: 'contrast', ok: false, text: ['Koyu yazılı logoyu koyu zemine koymayın.', 'Do not place the dark logo on a dark background.', 'Setzen Sie das dunkle Logo nicht auf dunklen Grund.'] },
  { id: 'shadow', ok: false, text: ['Logoya gölge ve çerçeve eklemeyin.', 'Do not add a shadow or a frame to the logo.', 'Fügen Sie dem Logo keinen Schatten und keinen Rahmen hinzu.'] },
];

/* ---- Colour and type ----------------------------------------------------------------------------- */

export const COLOURS = [
  { id: 'ink', hex: '#0F2620', name: ['Koyu yazı', 'Dark text', 'Dunkle Schrift'] },
  { id: 'paper', hex: '#F5F7F6', name: ['Açık zemin', 'Light background', 'Heller Grund'] },
  { id: 'accent', hex: '#1DB992', name: ['Vurgu yeşili', 'Accent green', 'Akzentgrün'] },
  { id: 'link', hex: '#0B6D55', name: ['Açık zeminde bağlantı', 'Link on light', 'Link auf hellem Grund'] },
  { id: 'night', hex: '#061C1A', name: ['Koyu zemin', 'Dark background', 'Dunkler Grund'] },
  { id: 'reverse', hex: '#E6EFEB', name: ['Açık yazı', 'Light text', 'Helle Schrift'] },
  { id: 'night-link', hex: '#5FE0BD', name: ['Koyu zeminde bağlantı', 'Link on dark', 'Link auf dunklem Grund'] },
];
export const hexOf = (id) => COLOURS.find((c) => c.id === id).hex;
export const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Contrast ratio of two colours as WCAG 2.2 defines it, rounded down to two places. */
export function contrast(a, b) {
  const light = (hex) => {
    const [r, g, bl] = rgbOf(hex).map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [light(a), light(b)].sort((p, q) => q - p);
  return Math.floor(((x + 0.05) / (y + 0.05)) * 100) / 100;
}

/** Text and background pairs with their measured contrast and what the pair is good for. */
export const PAIRS = [['ink', 'paper'], ['link', 'paper'], ['accent', 'paper'], ['ink', 'accent'], ['reverse', 'night'], ['night-link', 'night'], ['accent', 'night']].map(([text, ground]) => {
  const ratio = contrast(hexOf(text), hexOf(ground));
  return { text, ground, ratio, use: ratio >= 4.5 ? 'text' : ratio >= 3 ? 'large' : 'never' };
});
export const PAIR_USE = {
  text: ['Her boyda yazı için uygundur.', 'Suitable for text of any size.', 'Für Schrift in jeder Größe geeignet.'],
  large: ['Yalnız büyük yazı için uygundur.', 'Suitable for large text only.', 'Nur für große Schrift geeignet.'],
  never: ['Yazı için kullanmayın. Yalnız süs için uygundur.', 'Do not use it for text. Use it for decoration only.', 'Nicht für Schrift verwenden. Nur als Schmuck geeignet.'],
};

/** Typefaces. Both licences were read in the LICENSE files of the installed font packages on 2 January 2027. */
export const FONTS = [
  {
    name: 'Outfit', weights: '400, 500, 600', licence: 'SIL Open Font License 1.1', url: 'https://fonts.google.com/specimen/Outfit',
    text: ['Başlık ve metin için kullanın.', 'Use it for headings and text.', 'Für Überschriften und Text.'],
  },
  {
    name: 'JetBrains Mono', weights: '400', licence: 'SIL Open Font License 1.1', url: 'https://www.jetbrains.com/lp/mono/',
    text: ['Kod ve renk kodu için kullanın.', 'Use it for code and colour values.', 'Für Code und Farbwerte.'],
  },
];
export const FONT_NOTE = [
  'Yazı tipleri pakette yoktur. Onları kendi sitelerinden ücretsiz indirin. Yazı tipi yoksa Arial kullanın.',
  'The typefaces are not in the kit. Download them free of charge from their own websites. If a typeface is missing, use Arial.',
  'Die Schriften sind nicht im Paket. Laden Sie sie kostenlos von ihren eigenen Websites. Fehlt eine Schrift, verwenden Sie Arial.',
];

/* ---- Names and language ---------------------------------------------------------------------------- */

export const NAMES = [
  { right: NAME, wrong: ['Atonota', 'ATONOTA', 'AtonoTa'], text: ['İlk ve son harf büyük yazılır.', 'The first and the last letter are capitals.', 'Der erste und der letzte Buchstabe sind groß.'] },
  { right: corecore.name, wrong: ['CoreCore', 'Corecore', 'core core'], text: ['Bütün harfler küçük yazılır. Cümle başında da küçük kalır.', 'All letters are lower case, also at the start of a sentence.', 'Alle Buchstaben sind klein, auch am Satzanfang.'] },
  { right: idpass.name, wrong: ['IDPass', 'Idpass', 'id pass'], text: ['Bütün harfler küçük ve bitişik yazılır. Cümle başında da küçük kalır.', 'One word in lower case, also at the start of a sentence.', 'Ein Wort in Kleinbuchstaben, auch am Satzanfang.'] },
  { right: company.legal_company_name, wrong: [], text: ['Sözleşmede ve resmî yazıda tam unvanı kullanın.', 'Use the full registered name in contracts and official letters.', 'Verwenden Sie in Verträgen und amtlichen Schreiben den vollständigen Firmennamen.'] },
];

/** How the company writes: a rule, a sentence to avoid and a sentence to write. */
export const VOICE = [
  {
    rule: ['Ürünün bugünkü durumunu yazın.', 'State where the product stands today.', 'Nennen Sie den heutigen Stand des Produkts.'],
    avoid: ['corecore şirketlerin işini kolaylaştırıyor.', 'corecore makes work easier for companies.', 'corecore erleichtert Unternehmen die Arbeit.'],
    write: ['corecore geliştiriliyor. Henüz kullanıma açık değil.', 'corecore is in development. It is not yet available.', 'corecore ist in Entwicklung. Es ist noch nicht verfügbar.'],
  },
  {
    rule: ['Sayının ne anlattığını yazın.', 'Say what a number counts.', 'Schreiben Sie, was eine Zahl zählt.'],
    avoid: [`${NAME}’nın ${PLANS.products} ürünü var.`, `${NAME} has ${PLANS.products} products.`, `${NAME} hat ${PLANS.products} Produkte.`],
    write: [`${NAME} ${PLANS.products} ürün planı yayımladı.`, `${NAME} has published ${PLANS.products} product plans.`, `${NAME} hat ${PLANS.products} Produktpläne veröffentlicht.`],
  },
  {
    rule: ['Büyük söz yerine ölçülebilir bilgi verin.', 'Give facts that can be checked, not big claims.', 'Nennen Sie prüfbare Angaben statt großer Worte.'],
    avoid: [`${NAME} geleceğin teknolojilerine yön veriyor.`, `${NAME} shapes the technologies of the future.`, `${NAME} prägt die Technologien der Zukunft.`],
    write: [`${NAME} ${FIELDS.fields} teknoloji alanını inceliyor.`, `${NAME} studies ${FIELDS.fields} technology fields.`, `${NAME} untersucht ${FIELDS.fields} Technologiefelder.`],
  },
  {
    rule: ['Kısa cümle kurun ve işi yapanı yazın.', 'Write short sentences and name who acts.', 'Schreiben Sie kurze Sätze und nennen Sie, wer handelt.'],
    avoid: ['Başvuruların değerlendirmesi yapılır.', 'The evaluation of applications is carried out.', 'Die Prüfung der Anfragen wird durchgeführt.'],
    write: ['Ekibimiz başvurunuzu okur.', 'Our team reads your application.', 'Unser Team liest Ihre Anfrage.'],
  },
];

/* ---- Permission ------------------------------------------------------------------------------------- */

export const PERMISSION = {
  scope: [
    'Dosyayı indirmek kullanım izni vermez. Logoyu yayımlamadan önce bizden postayla izin isteyin.',
    'Downloading a file does not give you permission to use it. Ask us for permission by post before you publish the logo.',
    'Der Download ist keine Nutzungserlaubnis. Bitten Sie uns per Post um Erlaubnis, bevor Sie das Logo veröffentlichen.',
  ],
  steps: [
    ['Kullanacağınız dosyayı seçin.', 'Choose the file you want to use.', 'Wählen Sie die Datei aus, die Sie verwenden möchten.'],
    ['Bir mektup yazın. Mektuba yayının adını, yerini ve tarihini yazın.', 'Write a letter. State the name, place and date of the publication.', 'Schreiben Sie einen Brief. Nennen Sie Name, Ort und Datum der Veröffentlichung.'],
    ['Mektuba tasarım taslağını ve kendi adresinizi ekleyin.', 'Enclose a draft of the design and your own address.', 'Legen Sie einen Entwurf und Ihre eigene Anschrift bei.'],
    ['Mektubu posta adresimize gönderin.', 'Send the letter to our postal address.', 'Senden Sie den Brief an unsere Postanschrift.'],
    ['Yazılı onayımızı bekleyin.', 'Wait for our written approval.', 'Warten Sie auf unsere schriftliche Freigabe.'],
    ['Onay gelince logoyu onayladığımız biçimde yayımlayın.', 'After approval, publish the logo in the form we approved.', 'Veröffentlichen Sie das Logo nach der Freigabe in der freigegebenen Form.'],
  ],
  /** Where the letter goes: the same address as in the legal notice and the terms of use. */
  address: [company.legal_company_name, company.registered_address],
  /** The press texts are free to use in full (owner, 2 January 2027); only the logo needs a letter. */
  texts: [
    'Basın metinleri için mektup gerekmez. Bu metinlerin tamamını kaynak yazarak kullanabilirsiniz.',
    'You do not need to write to us about the press texts. You may use them in full if you name the source.',
    'Für die Pressetexte ist kein Brief nötig. Mit Quellenangabe dürfen Sie diese Texte vollständig verwenden.',
  ],
  partner: [
    `${corecore.name} ve ${idpass.name} ürün adlarıdır. Basın metinlerinde olmayan bir ortaklık veya yatırım haberini ilgili tarafların onayıyla duyurun.`,
    `${corecore.name} and ${idpass.name} are product names. Announce a partnership or an investment that is not in the press texts only with the approval of everyone involved.`,
    `${corecore.name} und ${idpass.name} sind Produktnamen. Partnerschaften oder Investitionen, die nicht in den Pressetexten stehen, geben Sie nur mit Zustimmung aller Beteiligten bekannt.`,
  ],
  credit: [`Kaynak: ${company.legal_company_name}, atonota.com`, `Source: ${company.legal_company_name}, atonota.com`, `Quelle: ${company.legal_company_name}, atonota.com`],
};

/* ---- The kit ------------------------------------------------------------------------------------------ */

/** The folders of the ZIP file in order. The build stops when a folder is missing or an extra one appears. */
export const KIT = [
  { folder: '00-start', formats: 'TXT', text: ['Başlangıç notu, kullanım izni ve değişiklikler', 'Start note, permission to use and changes', 'Einstieg, Nutzungserlaubnis und Änderungen'] },
  { folder: '01-logo', formats: 'SVG, PNG, PDF', text: ['Açık zemin, koyu zemin ve tek renk için logo, amblem ve uygulama simgeleri', 'Logo and symbol: for light and dark backgrounds, black and white. App icons', 'Logo und Bildzeichen: für hellen und dunklen Grund, schwarz und weiß. App-Symbole'] },
  { folder: '02-guide', formats: 'PDF', text: ['Marka kılavuzu', 'Brand guide', 'Markenleitfaden'] },
  { folder: '03-colour-and-type', formats: 'CSS, JSON, TXT', text: ['Renk, yazı ve boşluk değerleri', 'Colour, type and spacing values', 'Werte für Farbe, Schrift und Abstand'] },
  { folder: '04-press', formats: 'PDF, DOCX, TXT', text: ['Basın bilgi notu ve şirket tanıtımı', 'Press fact sheet and company description', 'Faktenblatt und Unternehmensprofil'] },
  { folder: '05-social', formats: 'PNG, SVG', text: ['Sosyal medya için kare, dikey, yatay, kapak ve profil görselleri', 'Social media images: square, portrait, landscape, cover and profile', 'Bilder für soziale Medien: Quadrat, Hochformat, Querformat, Titelbild und Profil'] },
  { folder: '06-templates', formats: 'PPTX, DOCX, HTML, EML, PNG, TXT', text: ['Sunum, belge, basın bülteni ve e-posta imzası şablonları', 'Templates for slides, documents, press releases and e-mail signatures', 'Vorlagen für Präsentation, Dokument, Pressemitteilung und E-Mail-Signatur'] },
  { folder: '07-motion', formats: 'SVG', text: ['Sessiz logo animasyonu', 'Silent logo animation', 'Stumme Logoanimation'] },
];

/** What changed in each edition, newest first. */
export const CHANGES = [
  {
    date: EDITION,
    items: [
      ['Şirket tanıtımını ve ürünlerin bugünkü durumunu güncelledik.', 'We updated the company description and the present state of the products.', 'Unternehmensprofil und Stand der Produkte sind aktualisiert.'],
      [`${PLANS.products} ürün planını ekledik. ${idpass.name} adının yazımını düzelttik.`, `We added the ${PLANS.products} product plans and corrected the spelling of ${idpass.name}.`, `Die ${PLANS.products} Produktpläne sind ergänzt. Die Schreibweise von ${idpass.name} ist korrigiert.`],
      ['Logo izni artık postayla istenir. Kılavuza posta adresini ekledik.', 'Permission to use the logo is now requested by post. The guide gives the postal address.', 'Die Erlaubnis für das Logo wird jetzt per Post angefragt. Der Leitfaden nennt die Postanschrift.'],
      ['ABD İngilizcesi dosyalarını ekledik.', 'We added files in American English.', 'Dateien in amerikanischem Englisch sind neu.'],
      ['Belge şablonunu, logolu e-posta imzasını ve profil görselini ekledik.', 'We added a document template, an e-mail signature with the logo and a profile image.', 'Neu sind eine Dokumentvorlage, eine E-Mail-Signatur mit Logo und ein Profilbild.'],
      ['Renklerin kontrastını, adların yazımını ve yazım dilini kılavuza ekledik.', 'The guide now covers colour contrast, the spelling of names and our writing style.', 'Der Leitfaden enthält jetzt Farbkontraste, die Schreibweise der Namen und unseren Schreibstil.'],
    ],
  },
  { date: '2026-12-30', items: [['Kılavuzdaki izin notlarını düzelttik.', 'We corrected the permission notes in the guide.', 'Die Hinweise zur Erlaubnis im Leitfaden sind korrigiert.']] },
  { date: '2026-12-29', items: [['İlk paketi yayımladık.', 'We published the first kit.', 'Das erste Paket ist erschienen.']] },
];

/** Languages of the documents in the kit: [locale, end of the file name]. */
export const KIT_LANGUAGES = [['tr-TR', 'tr'], ['en-GB', 'en'], ['en-US', 'en-us'], ['de-DE', 'de']];
/** Public file of a document in the reader's language, for example documentFile('guide', 'tr-TR'). */
export const documentFile = (kind, locale) => `${kind}-${KIT_LANGUAGES.find(([code]) => code === locale)[1]}.pdf`;
/** Logo files that also stand alone in public/brand: [file name without ending, kind, background]. */
export const LOGO_FILES = [
  ['atonota', 'logo', 'light'], ['atonota-on-dark', 'logo', 'dark'],
  ['atonota-symbol', 'symbol', 'light'], ['atonota-symbol-on-dark', 'symbol', 'dark'],
];
