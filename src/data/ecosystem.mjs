// The texts of the ecosystem page. x(turkish, english, german); American English is derived.
//
// Sources: src/product-status.json (stage of corecore and idpass), src/lib/products.mjs (73 plans, their
// areas and their links), src/content/pages/privacy.yaml (laws and periods), and the public repositories
// under github.com/atonota (their README and LICENSE files, read on 1 January 2027).
// People, companies and amounts in the examples are made up; the page says so.
import { withAmerican } from '../i18n/american.mjs';

const x = (tr, en, de) => ({ 'tr-TR': tr, 'en-GB': en, 'de-DE': de });

/** Headings, labels and notes. */
const ui = {
  jump: x('Bu sayfadaki bölümler', 'Sections on this page', 'Abschnitte auf dieser Seite'),
  mapTitle: x('Ekosistem haritası', 'Map of the ecosystem', 'Karte des Ökosystems'),
  mapLead: x(
    'Bir parçayı seçin. Ne yaptığını, neye bağlı olduğunu ve bugünkü durumunu görün.',
    'Choose a part. See what it does, what it connects to and where it stands today.',
    'Wählen Sie einen Teil. Sie sehen seine Aufgabe, seine Verbindungen und den heutigen Stand.',
  ),
  areaProducts: x('Bu alanın ürünleri', 'Products in this area', 'Produkte in diesem Bereich'),
  related: x('Bağlı olduğu ürünler', 'Connected products', 'Verbundene Produkte'),
  takes: x('Aldığı bilgi', 'What it receives', 'Was er erhält'),
  gives: x('Verdiği bilgi', 'What it passes on', 'Was er weitergibt'),
  links: x('Bağlı olduğu parçalar', 'Connected parts', 'Verbundene Teile'),
  state: x('Bugünkü durum', 'Status today', 'Stand heute'),
  onMap: x('haritada', 'on the map', 'auf der Karte'),
  more: x('Ayrıntılar', 'More details', 'Weitere Einzelheiten'),
  planned: x('Plan aşamasında. Henüz kullanıma açık değil.', 'Planned. Not yet available.', 'Geplant. Noch nicht verfügbar.'),
  showArea: x('Bu alanın ürünlerini listede gösterin', 'Show the products of this area in the list', 'Produkte dieses Bereichs in der Liste zeigen'),
  plans: x('ürün planı', 'planned products', 'geplante Produkte'),

  planTitle: x('Kendi senaryonuzu kurun', 'Build your own scenario', 'Ihr eigenes Szenario'),
  planLead: x(
    'Dört seçim yapın. Sayfa devreye giren parçaları, adımları ve geçerli kuralları gösterir. Bu bir örnektir. Bugün bir hizmet olarak satılmıyor.',
    'Make four choices. The page shows the parts involved, the steps and the rules that apply. This is an example. It is not sold as a service today.',
    'Treffen Sie vier Entscheidungen. Die Seite zeigt beteiligte Teile, Schritte und geltende Regeln. Dies ist ein Beispiel. Als Dienst wird es heute nicht verkauft.',
  ),
  role: x('Kişinin rolü', 'Role of the person', 'Rolle der Person'),
  sector: x('Şirketin sektörü', 'Industry of the company', 'Branche des Unternehmens'),
  country: x('Verisi işlenen kişinin yaşadığı yer', 'Where the person in the record lives', 'Wohnort der betroffenen Person'),
  job: x('Yapılacak iş', 'Job to be done', 'Aufgabe'),
  parts: x('Devreye giren parçalar', 'Parts involved', 'Beteiligte Teile'),
  steps: x('Adımların sırası', 'Order of the steps', 'Reihenfolge der Schritte'),
  rules: x('Bu senaryodaki kurallar', 'Rules in this scenario', 'Regeln in diesem Szenario'),
  rulesLead: x(
    'Her kural üç parçadan oluşur. Olay olur, sistem koşula bakar ve eylemi yapar.',
    'Each rule has three parts. An event happens, the system checks a condition and carries out an action.',
    'Jede Regel hat drei Teile. Ein Ereignis tritt ein, das System prüft eine Bedingung und führt eine Aktion aus.',
  ),
  event: x('Olay', 'Event', 'Ereignis'),
  condition: x('Koşul', 'Condition', 'Bedingung'),
  action: x('Eylem', 'Action', 'Aktion'),
  later: x('Onaydan sonra:', 'After the approval:', 'Nach der Freigabe:'),
  skipped: x('Bu adıma geçilmez.', 'This step is not reached.', 'Dieser Schritt wird nicht erreicht.'),
  done: x('İş tamamlanır. Kişinin başlatma ve onaylama izni var.', 'The job is completed. The person may start and approve it.', 'Die Aufgabe wird abgeschlossen. Die Person darf sie starten und freigeben.'),
  waiting: x('İş başlar ve onay bekler. Kişinin onaylama izni yok.', 'The job starts and waits for approval. The person may not approve it.', 'Die Aufgabe startet und wartet auf Freigabe. Die Person darf sie nicht freigeben.'),
  stopped: x('İş başlamaz. Kişinin bu şirkette başlatma izni yok.', 'The job does not start. The person has no permission to start it in this company.', 'Die Aufgabe startet nicht. Der Person fehlt in diesem Unternehmen die Berechtigung.'),
  allRules: x('Bütün adımları ve kuralları okuyun', 'Read all steps and rules', 'Alle Schritte und Regeln lesen'),
  rights: x(
    'Roller ve izinler örnektir. Her şirketin izinlerini kendisinin belirlemesi hedefleniyor.',
    'Roles and permissions are examples. Each company is meant to set its own permissions.',
    'Rollen und Berechtigungen sind Beispiele. Jedes Unternehmen soll seine Berechtigungen selbst festlegen.',
  ),
  lawNote: x(
    'Bu listedeki bir yasa her ziyarette kendiliğinden geçerli olmaz. Ülke kuralları gizlilik bildirimimizden gelir. Kuralları ülkeye göre uygulayan sistem henüz çalışmıyor.',
    'A law in this list does not automatically apply to every visit. The country rules come from our privacy notice. The system that applies rules by country is not running yet.',
    'Ein Gesetz in dieser Liste gilt nicht automatisch für jeden Besuch. Die Länderregeln stammen aus unserem Datenschutzhinweis. Das System, das Regeln je Land anwendet, läuft noch nicht.',
  ),
  lawLink: x('Gizlilik bildirimini okuyun', 'Read the privacy notice', 'Datenschutzhinweis lesen'),
  common: x('Ortak adımlar', 'Shared steps', 'Gemeinsame Schritte'),
  sought: x('Aranan izin', 'Permission needed', 'Nötiges Recht'),
  permission: x('İzin adımları', 'Permission steps', 'Berechtigungsschritte'),

  casesTitle: x('Uçtan uca dört örnek iş', 'Four jobs from start to finish', 'Vier Abläufe von Anfang bis Ende'),
  casesLead: x(
    'Adım adım ilerleyin ve karar verin. Kişiler, şirketler ve tutarlar kurgudur. Ürünler henüz kullanıma açık değil.',
    'Go step by step and make a decision. People, companies and amounts are made up. The products are not yet available.',
    'Gehen Sie Schritt für Schritt vor und entscheiden Sie. Personen, Firmen und Beträge sind erfunden. Die Produkte sind noch nicht verfügbar.',
  ),
  cases: x('Örnek iş', 'Example', 'Beispiel'),
  back: x('Önceki adım', 'Previous step', 'Vorheriger Schritt'),
  next: x('Sonraki adım', 'Next step', 'Nächster Schritt'),
  restart: x('Baştan başlayın', 'Start again', 'Von vorn beginnen'),
  decision: x('Karar', 'Decision', 'Entscheidung'),
  result: x('Sonuç', 'Result', 'Ergebnis'),

  productsTitle: x('Ürün planlarının tamamı', 'All planned products', 'Alle geplanten Produkte'),
  productsLead: x(
    'Bir iş alanı seçin. Her ad kendi sayfasını açar. Ürünlerin hepsi plan aşamasında.',
    'Choose an area of work. Each name opens its own page. All of these products are planned.',
    'Wählen Sie einen Arbeitsbereich. Jeder Name öffnet eine eigene Seite. Alle Produkte sind in Planung.',
  ),
  area: x('İş alanı', 'Area of work', 'Arbeitsbereich'),
  all: x('Tümü', 'All', 'Alle'),

  statusTitle: x('Bugün hazır olan, kodu açık olan ve planlanan', 'Ready today, open source and planned', 'Heute verfügbar, quelloffen und geplant'),
  checked: x('Ürün durumunu son kontrol ettiğimiz gün', 'Product status last checked on', 'Produktstatus zuletzt geprüft am'),

  rightsTitle: x('Aynı kişi, iki şirket, iki ayrı yetki', 'One person, two companies, separate permissions', 'Eine Person, zwei Unternehmen, getrennte Rechte'),
  rightsCaption: x('Kurgusal örnekteki muhasebecinin izinleri', 'Permissions of the accountant in the fictional example', 'Rechte der Buchhalterin im fiktiven Beispiel'),
  rightsHead: [
    x('İşlem', 'Action', 'Vorgang'),
    x('Birinci şirket', 'First company', 'Erste Firma'),
    x('İkinci şirket', 'Second company', 'Zweite Firma'),
  ],
  rightsRows: [
    [x('Faturayı görme', 'View an invoice', 'Rechnung ansehen'), x('İzin var', 'Allowed', 'Erlaubt'), x('İzin var', 'Allowed', 'Erlaubt')],
    [x('Faturayı onaylama', 'Approve an invoice', 'Rechnung freigeben'), x('İzin var', 'Allowed', 'Erlaubt'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')],
    [x('Ekip üyesi davet etme', 'Invite a colleague', 'Teammitglied einladen'), x('İzin var', 'Allowed', 'Erlaubt'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')],
    [x('Öbür şirketin kayıtlarını açma', 'Open records of the other company', 'Daten des anderen Unternehmens öffnen'), x('İzin yok', 'Not allowed', 'Nicht erlaubt'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')],
  ],

  reposTitle: x('Açık kaynak depoları', 'Open source repositories', 'Open-Source-Projekte'),
  reposLead: x(
    'Açık kaynak, kodu herkesin okuyabilmesi demektir. Depo, kodun durduğu yerdir. MIT lisansı kodu kullanmanıza ve değiştirmenize izin verir. Aşağıda on deponun yedisi var. Öbür üçü tanıtım sitelerinin kodudur.',
    'Open source means that anyone can read the code. A repository is where the code is kept. The MIT licence lets you use and change it. Seven of the ten repositories are below. The other three hold the code of product websites.',
    'Open Source heißt, dass alle den Code lesen können. Ein Repository ist sein Ablageort. Die MIT-Lizenz erlaubt Nutzung und Änderung. Unten stehen sieben der zehn Repositorys. Die anderen drei enthalten den Code von Produktwebsites.',
  ),
  licence: x('Lisans', 'Licence', 'Lizenz'),
  repoLink: x('GitHub sayfasını açın', 'Open on GitHub', 'Auf GitHub öffnen'),

  pathsTitle: x('Ekosisteme katılma yolları', 'Ways to join the ecosystem', 'Wege in das Ökosystem'),
};

/** Parts of the map. Position in percent of the drawing. Areas take their name from the product plans. */
const node = (id, px, py, icon, does, takes, gives, rest = {}) => ({ id, px, py, icon, does, takes, gives, ...rest });
const nodes = [
  node('idpass', 50, 8, 'lock',
    x('Giriş yapan kişinin kim olduğunu doğrular. Kişinin aynı hesapla birden çok uygulamaya girmesi hedefleniyor.', 'Verifies who is signing in. People are meant to use one account for several applications.', 'Prüft, wer sich anmeldet. Ein Konto soll für mehrere Anwendungen genügen.'),
    x('Kişinin giriş bilgisi ve gerekirse ikinci doğrulama adımı.', 'The person’s sign-in details and, where needed, a second check.', 'Anmeldedaten der Person und bei Bedarf eine zweite Prüfung.'),
    x('Uygulamaya doğrulanmış kimlik bilgisi. Parola uygulamaya gitmez.', 'A verified identity for the application. The password is not passed on.', 'Eine bestätigte Identität für die Anwendung. Das Passwort wird nicht weitergegeben.')),
  node('corecore', 50, 48, 'layers',
    x('Kişinin hangi şirkette ne yapabileceğini denetler. Ürünlerin ortak temelidir.', 'Checks what a person may do in which company. It is the shared base of the products.', 'Prüft, was eine Person in welchem Unternehmen darf. Es ist die gemeinsame Basis der Produkte.'),
    x('Doğrulanmış kimlik, seçilen şirket ve yapılmak istenen işlem.', 'The verified identity, the selected company and the requested action.', 'Bestätigte Identität, gewähltes Unternehmen und gewünschter Vorgang.'),
    x('İzin var ya da izin yok yanıtı. Onay isteği ve bildirim.', 'An answer that allows or refuses the action. Approval requests and notifications.', 'Eine Antwort, die den Vorgang erlaubt oder ablehnt. Freigabeanfragen und Benachrichtigungen.')),
  node('sales', 17, 28, 'growth',
    x('İlk görüşmeden satış sonrasına kadar müşteri işlerini kapsar.', 'Covers customer work from the first conversation to after the sale.', 'Umfasst die Arbeit mit Kunden vom ersten Gespräch bis nach dem Verkauf.'),
    x('Müşteri görüşmesi, talep ve sipariş bilgisi.', 'Customer conversations, requests and orders.', 'Kundengespräche, Anfragen und Bestellungen.'),
    x('Onaylanan teklif, sözleşme ve müşteri notu.', 'Approved quotes, contracts and customer notes.', 'Angenommene Angebote, Verträge und Kundennotizen.'), { short: x('Satış ve müşteri', 'Sales and customers', 'Vertrieb und Kunden') }),
  node('finance', 83, 28, 'euro',
    x('Fatura, ödeme, vergi, sözleşme ve denetim işlerini kapsar.', 'Covers invoices, payments, tax, contracts and audits.', 'Umfasst Rechnungen, Zahlungen, Steuern, Verträge und Prüfungen.'),
    x('Teslim edilen iş, sözleşme tutarı ve harcama belgesi.', 'Delivered work, contract amounts and expense receipts.', 'Gelieferte Arbeit, Vertragsbeträge und Ausgabenbelege.'),
    x('Fatura, ödeme durumu ve muhasebe kaydı.', 'Invoices, payment status and accounting entries.', 'Rechnungen, Zahlungsstatus und Buchungen.'), { short: x('Finans ve hukuk', 'Finance and legal', 'Finanzen und Recht') }),
  node('people', 17, 48, 'people',
    x('Çalışan kaydı, bordro, çalışma saati ve günlük operasyon işlerini kapsar.', 'Covers employee records, payroll, working hours and daily operations.', 'Umfasst Personaldaten, Lohn, Arbeitszeiten und tägliche Abläufe.'),
    x('İşe başlama bilgisi, çalışma saati ve sevkiyat planı.', 'Start dates, working hours and shipping plans.', 'Eintrittsdaten, Arbeitszeiten und Lieferpläne.'),
    x('Güncel ekip listesi, vardiya ve teslim durumu.', 'The current team list, shifts and delivery status.', 'Aktuelle Teamliste, Schichten und Lieferstatus.'), { short: x('İnsan ve operasyon', 'People and operations', 'Personal und Betrieb') }),
  node('work', 83, 48, 'calendar',
    x('Projeleri, toplantıları, ortak belgeleri ve imzaları kapsar.', 'Covers projects, meetings, shared documents and signatures.', 'Umfasst Projekte, Besprechungen, gemeinsame Dokumente und Unterschriften.'),
    x('Görev, toplantı notu ve belge taslağı.', 'Tasks, meeting notes and draft documents.', 'Aufgaben, Besprechungsnotizen und Entwürfe.'),
    x('Sorumlusu belli görev ve imzalı belge.', 'Tasks with a named owner and signed documents.', 'Aufgaben mit klarer Zuständigkeit und unterschriebene Dokumente.'), { short: x('İş birliği', 'Collaboration', 'Zusammenarbeit') }),
  node('design', 17, 68, 'spark',
    x('Görsel, yayın, web sayfası ve dosya arşivi işlerini kapsar.', 'Covers graphics, publications, web pages and media archives.', 'Umfasst Grafiken, Veröffentlichungen, Webseiten und Medienarchive.'),
    x('Metin, görsel ve marka kuralları.', 'Texts, images and brand rules.', 'Texte, Bilder und Markenregeln.'),
    x('Onaylı görsel, yayın dosyası ve web içeriği.', 'Approved images, print files and web content.', 'Freigegebene Bilder, Druckdateien und Webinhalte.'), { short: x('Tasarım ve içerik', 'Design and content', 'Design und Inhalte') }),
  node('data', 83, 68, 'chart',
    x('Raporları, yapay zekâ yardımını ve kendiliğinden ilerleyen iş adımlarını kapsar.', 'Covers reports, help from AI and work steps that run on their own.', 'Umfasst Berichte, Hilfe durch KI und selbstständig laufende Arbeitsschritte.'),
    x('Kişinin görmeye yetkili olduğu kayıtlar ve taranan belgeler.', 'Records the person is allowed to see and scanned documents.', 'Datensätze, die die Person sehen darf, und gescannte Dokumente.'),
    x('Rapor, öneri ve belgeden okunan bilgi.', 'Reports, suggestions and details read from documents.', 'Berichte, Vorschläge und aus Dokumenten gelesene Angaben.'), { short: x('Veri ve yapay zekâ', 'Data and AI', 'Daten und KI') }),
  node('technology', 17, 88, 'shield',
    x('Hesapları, cihazları, yedekleri ve uygulama yayınını kapsar.', 'Covers accounts, devices, backups and the release of applications.', 'Umfasst Konten, Geräte, Sicherungen und die Veröffentlichung von Anwendungen.'),
    x('Hesap listesi, cihaz durumu ve uygulama sürümü.', 'Account lists, device status and application versions.', 'Kontenlisten, Gerätestatus und Anwendungsversionen.'),
    x('Yedek, güvenlik uyarısı ve erişim kaydı.', 'Backups, security alerts and access logs.', 'Sicherungen, Sicherheitswarnungen und Zugriffsprotokolle.'), { short: x('Bilgi işlem ve güvenlik', 'IT and security', 'IT und Sicherheit') }),
  node('industries', 83, 88, 'building',
    x('Klinik, okul, gayrimenkul, inşaat ve dernekler için özel ürünleri kapsar.', 'Covers products for clinics, schools, property, construction and non-profits.', 'Umfasst Produkte für Praxen, Schulen, Immobilien, Bau und gemeinnützige Organisationen.'),
    x('Sektöre özel kayıt. Örneğin randevu, ders ya da çizim.', 'Records of one industry. Examples are appointments, lessons and drawings.', 'Daten einer Branche. Beispiele sind Termine, Unterricht und Zeichnungen.'),
    x('Öbür ürünlerin kullanacağı iş kaydı. Örneğin imzalanacak belge.', 'Work records for other products. One example is a document to sign.', 'Arbeitsdaten für andere Produkte. Ein Beispiel ist ein Dokument zur Unterschrift.'), { short: x('Sektör ürünleri', 'Industry products', 'Branchenprodukte') }),
  node('developers', 17, 8, 'code',
    x('Kodu okur, hatayı bildirir ve değişiklik önerir.', 'Read the code, report faults and suggest changes.', 'Lesen den Code, melden Fehler und schlagen Änderungen vor.'),
    x('Kaynak kod, bağlantı belgeleri ve lisans.', 'Source code, integration documents and licences.', 'Quellcode, Anleitungen zur Anbindung und Lizenzen.'),
    x('Kod önerisi, hata bildirimi ve test sonucu.', 'Code suggestions, fault reports and test results.', 'Codevorschläge, Fehlermeldungen und Testergebnisse.'),
    { title: x('Geliştiriciler', 'Developers', 'Entwickler'), state: x('Kod depoları herkese açık.', 'The code repositories are public.', 'Die Code-Repositorys sind öffentlich.'), page: 'open_source' }),
  node('partners', 83, 8, 'handshake',
    x('Araştırma, tedarik ya da teknik iş birliği önerir.', 'Propose research, supply or technical collaboration.', 'Schlagen Forschung, Lieferungen oder technische Zusammenarbeit vor.'),
    x('Ürün planları ve herkese açık belgeler.', 'Product plans and public documents.', 'Produktpläne und öffentliche Unterlagen.'),
    x('Öneri, görev paylaşımı ve beklenen sonuç.', 'A proposal, a division of tasks and the expected outcome.', 'Einen Vorschlag, eine Aufgabenteilung und das erwartete Ergebnis.'),
    { title: x('İş ortakları', 'Partners', 'Partner'), state: x('Önerilere açık. İş birliği, yatırım anlamına gelmez.', 'Open to proposals. Collaboration does not imply an investment.', 'Offen für Vorschläge. Eine Zusammenarbeit bedeutet keine Investition.'), page: 'partners' }),
  node('tools', 50, 88, 'book',
    x('Site, ekran tasarımı ve ekip takibi için yazdığımız yardımcı kodlardır.', 'Helper code we write for websites, screen design and team planning.', 'Hilfscode, den wir für Websites, Bildschirmgestaltung und Teamplanung schreiben.'),
    x('Hata bildirimi ve değişiklik önerisi.', 'Fault reports and suggested changes.', 'Fehlermeldungen und Änderungsvorschläge.'),
    x('MIT lisanslı, herkese açık kod.', 'Public code under the MIT licence.', 'Öffentlichen Code unter der MIT-Lizenz.'),
    { title: x('Açık kaynak araçlar', 'Open source tools', 'Open-Source-Werkzeuge'), state: x('Kodları bugün açık. Geliştirme sürüyor.', 'The code is public today. Development continues.', 'Der Code ist heute öffentlich. Die Entwicklung läuft weiter.'), anchor: 'eco-repos' }),
];

const roles = [
  { id: 'manager', label: x('Yönetici', 'Manager', 'Leitung') },
  { id: 'member', label: x('Ekip çalışanı', 'Team member', 'Teammitglied') },
  { id: 'adviser', label: x('Dış muhasebeci', 'External accountant', 'Externe Buchhaltung') },
  { id: 'viewer', label: x('Yalnızca izleyen', 'View only', 'Nur Ansicht') },
];

/** `part` is the planned product that joins in. The sentence must be true for every job. */
const sectors = [
  { id: 'health', part: 'clinic-management', label: x('Sağlık', 'Health', 'Gesundheit'), does: x('Kayıt ilgili kliniğe bağlanır. Hastanın sağlık bilgisi bu kayda yazılmaz.', 'The record is linked to the clinic. Patient health details stay out of it.', 'Der Vorgang wird mit der Praxis verknüpft. Gesundheitsdaten bleiben außerhalb.') },
  { id: 'education', part: 'education', label: x('Eğitim', 'Education', 'Bildung'), does: x('Kayıt ilgili okula bağlanır.', 'The record is linked to the school.', 'Der Vorgang wird mit der Schule verknüpft.') },
  { id: 'property', part: 'real-estate', label: x('Gayrimenkul', 'Real estate', 'Immobilien'), does: x('Kayıt ilgili binaya ya da ofise bağlanır.', 'The record is linked to the building or office.', 'Der Vorgang wird mit dem Gebäude oder Büro verknüpft.') },
  { id: 'construction', part: 'construction', label: x('İnşaat', 'Construction', 'Bauwesen'), does: x('Kayıt ilgili şantiyeye bağlanır.', 'The record is linked to the building site.', 'Der Vorgang wird mit der Baustelle verknüpft.') },
  { id: 'nonprofit', part: 'non-profits', label: x('Sivil toplum', 'Non-profits', 'Gemeinnützig'), does: x('Kayıt ilgili projeye bağlanır.', 'The record is linked to the project.', 'Der Vorgang wird mit dem Projekt verknüpft.') },
  { id: 'retail', part: 'ecommerce', label: x('Perakende', 'Retail', 'Einzelhandel'), does: x('Kayıt ilgili mağazaya bağlanır.', 'The record is linked to the shop.', 'Der Vorgang wird mit dem Geschäft verknüpft.') },
  { id: 'manufacturing', part: 'erp', label: x('Üretim', 'Manufacturing', 'Fertigung'), does: x('Kayıt ilgili üretim yerine bağlanır.', 'The record is linked to the production site.', 'Der Vorgang wird mit dem Fertigungsstandort verknüpft.') },
  { id: 'logistics', part: 'supply-chain', label: x('Lojistik', 'Logistics', 'Logistik'), does: x('Kayıt ilgili depoya bağlanır.', 'The record is linked to the warehouse.', 'Der Vorgang wird mit dem Lager verknüpft.') },
];

/** `law` is the row of the law table in privacy.yaml, which gives the name and the position of the law. */
const asks = x('Verisi işlenen kişi kendi verileri hakkında bilgi ister.', 'The person in the record asks for information about their data.', 'Die betroffene Person verlangt Auskunft über ihre Daten.');
const countries = [
  { id: 'eu', law: 0, label: x('Avrupa Birliği', 'European Union', 'Europäische Union'), place: x('Kişi Avrupa Birliği’nde ya da Avrupa Ekonomik Alanı’nda.', 'The person is in the European Union or the European Economic Area.', 'Die Person ist in der Europäischen Union oder im Europäischen Wirtschaftsraum.'), event: asks, period: x('Bir aylık yanıt süresi başlar.', 'The response period of one month starts.', 'Die Antwortfrist von einem Monat beginnt.') },
  { id: 'tr', law: 1, label: x('Türkiye', 'Türkiye', 'Türkei'), place: x('Kişi Türkiye’de yaşıyor.', 'The person lives in Türkiye.', 'Die Person lebt in der Türkei.'), event: asks, period: x('30 günlük yanıt süresi başlar.', 'The response period of 30 days starts.', 'Die Antwortfrist von 30 Tagen beginnt.') },
  { id: 'uk', law: 2, label: x('Birleşik Krallık', 'United Kingdom', 'Vereinigtes Königreich'), place: x('Kişi Birleşik Krallık’ta yaşıyor.', 'The person lives in the United Kingdom.', 'Die Person lebt im Vereinigten Königreich.'), event: asks, period: x('Bir aylık yanıt süresi başlar.', 'The response period of one month starts.', 'Die Antwortfrist von einem Monat beginnt.') },
  { id: 'ca', law: 3, label: x('Kaliforniya', 'California', 'Kalifornien'), place: x('Kişi Kaliforniya’da yaşıyor ve yasa şirket için geçerli.', 'The person lives in California and the law applies to the company.', 'Die Person lebt in Kalifornien und das Gesetz gilt für das Unternehmen.'), event: asks, period: x('45 günlük yanıt süresi başlar. Kişiye haber verilirse süre 45 gün uzayabilir.', 'The response period of 45 days starts. It may be extended by 45 days if the person is told.', 'Die Antwortfrist von 45 Tagen beginnt. Sie kann nach Mitteilung um 45 Tage verlängert werden.') },
  { id: 'in', law: 4, label: x('Hindistan', 'India', 'Indien'), place: x('Kişi Hindistan’da yaşıyor ve ilgili hükümler yürürlükte.', 'The person lives in India and the relevant provisions are in force.', 'Die Person lebt in Indien und die betreffenden Vorschriften gelten.'), event: x('Verisi işlenen kişi, verileriyle ilgili şikâyette bulunur.', 'The person in the record makes a complaint about their data.', 'Die betroffene Person beschwert sich über den Umgang mit ihren Daten.'), period: x('Şikâyeti en geç 90 gün içinde sonuçlandırma süresi başlar.', 'The period of at most 90 days to settle the complaint starts.', 'Die Frist von höchstens 90 Tagen für die Erledigung beginnt.') },
];

const step = (part, does) => ({ part, does });
const jobs = [
  { id: 'quote', label: x('Teklif verme', 'Send a quote', 'Angebot senden'), permission: x('Teklif hazırlama', 'Prepare quotes', 'Angebote erstellen'), steps: [
    step('crm', x('Müşterinin isteği yazılır. Fiyat teklifi hazırlanır.', 'The customer’s request is recorded and the quote is prepared.', 'Der Kundenwunsch wird erfasst und das Angebot erstellt.')),
    step('contract-management', x('Onaylanan teklif sözleşme taslağına dönüşür.', 'The approved quote becomes a draft contract.', 'Aus dem freigegebenen Angebot entsteht ein Vertragsentwurf.')),
    step('electronic-signatures', x('Müşteri sözleşmeyi imzalar. İmza zamanı kayda geçer.', 'The customer signs the contract. The time of signature is recorded.', 'Der Kunde unterschreibt den Vertrag. Der Zeitpunkt wird festgehalten.')),
  ] },
  { id: 'invoice', label: x('Fatura ve tahsilat', 'Invoice and payment', 'Rechnung und Zahlung'), permission: x('Fatura hazırlama', 'Prepare invoices', 'Rechnungen erstellen'), steps: [
    step('billing', x('Fatura taslağı teslim edilen işten hazırlanır.', 'A draft invoice is prepared from the delivered work.', 'Aus der gelieferten Arbeit entsteht ein Rechnungsentwurf.')),
    step('sales-tax', x('Onaylanan faturanın vergisi vergi kaydına yazılır.', 'The tax on the approved invoice is entered in the tax records.', 'Die Steuer der freigegebenen Rechnung kommt in die Steuerunterlagen.')),
    step('payment-gateways', x('Müşteri öder. Ödeme kendi faturasıyla eşleşir.', 'The customer pays. The payment is matched with its invoice.', 'Der Kunde zahlt. Die Zahlung wird der Rechnung zugeordnet.')),
  ] },
  { id: 'hire', label: x('Çalışan kaydı açma', 'Add an employee', 'Person einstellen'), permission: x('Çalışan kaydı açma', 'Add employee records', 'Personaldaten anlegen'), steps: [
    step('core-hr', x('Yeni çalışanın kaydı açılır. Görevi ve ekibi yazılır.', 'A record is opened for the new employee with role and team.', 'Für die neue Person wird ein Datensatz mit Aufgabe und Team angelegt.')),
    step('electronic-signatures', x('Çalışan iş sözleşmesini imzalar.', 'The employee signs the employment contract.', 'Die neue Person unterschreibt den Arbeitsvertrag.')),
    step('workforce-management', x('İlk haftanın çalışma saatleri plana eklenir.', 'The working hours for the first week are added to the plan.', 'Die Arbeitszeiten der ersten Woche kommen in den Plan.')),
  ] },
  { id: 'purchase', label: x('Satın alma', 'Make a purchase', 'Einkauf'), permission: x('Satın alma isteği açma', 'Open purchase requests', 'Einkaufsanträge anlegen'), steps: [
    step('erp', x('İhtiyaç, miktar ve bütçe kayda geçer.', 'The need, quantity and budget are recorded.', 'Bedarf, Menge und Budget werden erfasst.')),
    step('supply-chain', x('Sipariş tedarikçiye gider. Teslim tarihi izlenir.', 'The order goes to the supplier. The delivery date is tracked.', 'Die Bestellung geht an den Lieferanten. Der Liefertermin wird verfolgt.')),
    step('accounts-payable', x('Gelen fatura siparişle ve teslim edilen miktarla karşılaştırılır.', 'The incoming invoice is compared with the order and the delivered quantity.', 'Die Eingangsrechnung wird mit Bestellung und gelieferter Menge verglichen.')),
  ] },
  { id: 'support', label: x('Müşteri talebi', 'Customer request', 'Kundenanfrage'), permission: x('Müşteri talebi açma', 'Open customer requests', 'Kundenanfragen anlegen'), steps: [
    step('help-desk', x('Talep açılır. Çözüm önerisi ve gereken süre yazılır.', 'A request is opened with a proposed solution and the time needed.', 'Eine Anfrage wird mit Lösungsvorschlag und Zeitbedarf angelegt.')),
    step('project-management', x('Onaylanan çözümün görevleri ekibe dağıtılır.', 'The tasks of the approved solution are shared among the team.', 'Die Aufgaben der freigegebenen Lösung werden im Team verteilt.')),
    step('surveys', x('Müşteri, sorunun çözülüp çözülmediğini kısa bir ankette yazar.', 'In a short survey the customer says if the problem is solved.', 'In einer kurzen Umfrage sagt der Kunde, ob das Problem gelöst ist.')),
  ] },
  { id: 'campaign', label: x('Duyuru e-postası', 'Email announcement', 'E-Mail-Aktion'), permission: x('Duyuru hazırlama', 'Prepare announcements', 'Mitteilungen erstellen'), steps: [
    step('email-marketing', x('İleti yazılır. Listeye yalnızca e-posta almayı kabul eden kişiler girer.', 'The message is written. Only people who agreed to receive emails are on the list.', 'Die Nachricht wird geschrieben. Auf die Liste kommen nur Personen, die E-Mails zugestimmt haben.')),
    step('marketing-automation', x('Onaylanan ileti listedeki kişilere gider.', 'The approved message goes to the people on the list.', 'Die freigegebene Nachricht geht an die Personen auf der Liste.')),
    step('customer-data', x('Vazgeçen kişi listeden çıkar. Ona yeni ileti gitmez.', 'Anyone who opts out leaves the list and gets no more messages.', 'Wer sich abmeldet, verlässt die Liste und erhält keine weiteren Nachrichten.')),
  ] },
];

/** Steps that every plan shares. Keys match src/lib/ecosystem.mjs. */
const shared = {
  signin: step('idpass', x('Kişi giriş yapar. {{idpass}} kim olduğunu doğrular.', 'The person signs in. {{idpass}} verifies their identity.', 'Die Person meldet sich an. {{idpass}} bestätigt ihre Identität.')),
  company: step('corecore', x('Kişi şirketi seçer. {{corecore}} o şirkete üyeliğini kontrol eder.', 'The person selects the company. {{corecore}} checks their membership.', 'Die Person wählt das Unternehmen. {{corecore}} prüft ihre Mitgliedschaft.')),
  allowed: step('corecore', x('{{corecore}} bu izni arar ve bulur.', '{{corecore}} looks for it and finds it.', '{{corecore}} sucht es und findet es.')),
  denied: step('corecore', x('{{corecore}} bu izni arar ve bulamaz. Kayıt açılmaz. Kişi yöneticisinden izin isteyebilir.', '{{corecore}} looks for it and does not find it. No record is opened. The person can ask a manager for permission.', '{{corecore}} sucht es und findet es nicht. Es entsteht kein Vorgang. Die Person kann die Leitung um die Berechtigung bitten.')),
  'approval-wait': step('corecore', x('İş yöneticinin onayını bekler. Yönetici onaylarsa sonraki adım başlar.', 'The job waits for the manager. The next step starts after approval.', 'Die Aufgabe wartet auf die Leitung. Nach der Freigabe beginnt der nächste Schritt.')),
  'approval-own': step('corecore', x('Kişi yöneticidir. İşi kendisi inceler ve onaylar.', 'The person is a manager. They review and approve the job themselves.', 'Die Person gehört zur Leitung. Sie prüft die Aufgabe und gibt sie selbst frei.')),
  notice: step('corecore', x('İlgili kişilere bildirim gider. Yapılan işlem kayda geçer.', 'The people involved are notified. The action is logged.', 'Die Beteiligten werden benachrichtigt. Der Vorgang wird protokolliert.')),
};

const starts = x('Kişi işi başlatmak ister.', 'The person wants to start the job.', 'Die Person möchte die Aufgabe starten.');
const ready = x('İşin ilk kaydı hazır olur.', 'The first record of the job is ready.', 'Der erste Datensatz der Aufgabe liegt vor.');
const rule = (event, condition, action) => ({ event, condition, action });
/** Rules that do not depend on the sector or the country. */
const rules = {
  'access-yes': rule(starts, x('Kişinin seçilen şirkette bu iş için izni var.', 'The person has permission for this job in the selected company.', 'Die Person hat im gewählten Unternehmen die nötige Berechtigung.'), x('İş açılır.', 'The job is opened.', 'Die Aufgabe wird angelegt.')),
  'access-no': rule(starts, x('Kişinin seçilen şirkette bu iş için izni yok.', 'The person has no permission for this job in the selected company.', 'Der Person fehlt im gewählten Unternehmen die nötige Berechtigung.'), x('İş açılmaz. Hiçbir bilgi değişmez.', 'The job is not opened. No data changes.', 'Die Aufgabe wird nicht angelegt. Es ändern sich keine Daten.')),
  'approve-own': rule(ready, x('Kişinin onaylama izni var.', 'The person may approve it.', 'Die Person darf freigeben.'), x('Kişi işi onaylar ve iş ilerler.', 'The person approves the job and it moves on.', 'Die Person gibt die Aufgabe frei und sie läuft weiter.')),
  'approve-other': rule(ready, x('Kişi işi başlatabilir ama onaylayamaz.', 'The person may start the job but may not approve it.', 'Die Person darf starten, aber nicht freigeben.'), x('Yöneticiye onay isteği gider. İş bekler.', 'The manager receives a request. The job waits.', 'Die Leitung erhält eine Anfrage. Die Aufgabe wartet.')),
  measure: rule(x('Bir ziyaretçi web sitesini açar.', 'A visitor opens the website.', 'Jemand öffnet die Website.'), x('Ziyaretçi ölçüme onay vermemiş. Yaşadığı yer fark etmez.', 'The visitor has not agreed to measurement, wherever they live.', 'Diese Person hat der Messung nicht zugestimmt. Der Wohnort spielt keine Rolle.'), x('Ölçüm hizmeti yüklenmez.', 'No measurement service loads.', 'Es lädt kein Messdienst.')),
  signal: rule(x('Tarayıcı bir itiraz sinyali gönderir.', 'The browser sends an opt-out signal.', 'Der Browser sendet ein Widerspruchssignal.'), x('Ziyaretçi Kaliforniya’da ve sinyal açık.', 'The visitor is in California and the signal is on.', 'Diese Person ist in Kalifornien und das Signal ist aktiv.'), x('Sistem iki koşulu birlikte değerlendirecek.', 'The system will consider both conditions together.', 'Das System wird beide Bedingungen zusammen berücksichtigen.')),
};
const sectorCondition = x('Şirket bu sektörde çalışıyor', 'The company works in this industry', 'Das Unternehmen arbeitet in dieser Branche');

/** One step of an example: who acts, with which part, what happens and what the record shows afterwards. */
const act = (who, part, does, label, value) => ({ who, part, does, label, value });
const customer = x('Müşteri', 'Customer', 'Kunde');
const system = x('{{corecore}}', '{{corecore}}', '{{corecore}}');
const name = (value) => x(value, value, value);
const cases = [
  {
    id: 'sale', label: x('Tekliften tahsilata', 'From quote to payment', 'Vom Angebot zur Zahlung'),
    story: x('Bir mobilya atölyesi bir otele 40 sandalye satmak ister. Satışı Derya yürütür.', 'A furniture workshop wants to sell 40 chairs to a hotel. Derya handles the sale.', 'Eine Möbelwerkstatt möchte einem Hotel 40 Stühle verkaufen. Derya betreut den Verkauf.'),
    steps: [
      act(name('Derya'), 'idpass', x('Derya hesabıyla giriş yapar ve atölyeyi seçer. Satış ekibinin üyesidir.', 'Derya signs in and selects the workshop. Derya belongs to the sales team.', 'Derya meldet sich an und wählt die Werkstatt. Derya gehört zum Vertrieb.'), x('Yetki', 'Permission', 'Recht'), x('Teklif ve fatura taslağı yazma', 'Write quotes and draft invoices', 'Angebote und Rechnungsentwürfe schreiben')),
      act(name('Derya'), 'crm', x('Otelin isteğini kayda yazar ve fiyat teklifini hazırlar.', 'Derya records the hotel’s request and prepares the quote.', 'Derya erfasst den Wunsch des Hotels und erstellt das Angebot.'), x('Teklif', 'Quote', 'Angebot'), x('40 sandalye, 6.000 euro', '40 chairs, 6,000 euros', '40 Stühle, 6.000 Euro')),
      act(customer, 'contract-management', x('Otel teklifi kabul eder ve sözleşmeyi imzalar.', 'The hotel accepts the quote and signs the contract.', 'Das Hotel nimmt das Angebot an und unterschreibt den Vertrag.'), x('Sözleşme', 'Contract', 'Vertrag'), x('İmzalı, 6.000 euro', 'Signed, 6,000 euros', 'Unterschrieben, 6.000 Euro')),
    ],
    choice: { title: x('Sandalyeler teslim edildi. Derya faturanın otele gitmesini ister.', 'The chairs are delivered. Derya wants the invoice to reach the hotel.', 'Die Stühle sind geliefert. Derya möchte, dass das Hotel die Rechnung erhält.'), options: [
      { kind: 'ok', label: x('Faturayı muhasebeye bırakır', 'Leave the invoice to accounting', 'Rechnung der Buchhaltung überlassen'), steps: [
        act(name('Mert'), 'billing', x('Muhasebeci Mert faturayı sözleşmeden hazırlar ve onaylar.', 'Mert in accounting prepares the invoice from the contract and approves it.', 'Mert aus der Buchhaltung erstellt die Rechnung aus dem Vertrag und gibt sie frei.'), x('Fatura', 'Invoice', 'Rechnung'), x('Onaylı, 6.000 euro', 'Approved, 6,000 euros', 'Freigegeben, 6.000 Euro')),
        act(customer, 'payment-gateways', x('Otel öder. Ödeme aynı faturayla eşleşir.', 'The hotel pays. The payment is matched with the same invoice.', 'Das Hotel zahlt. Die Zahlung wird derselben Rechnung zugeordnet.'), x('Tahsilat', 'Payment', 'Zahlung'), x('6.000 euro alındı', '6,000 euros received', '6.000 Euro erhalten')),
      ], result: x('İş tamamlandı. Teklif, sözleşme, fatura ve ödeme aynı tutarı gösteriyor.', 'The job is complete. Quote, contract, invoice and payment show the same amount.', 'Der Ablauf ist abgeschlossen. Angebot, Vertrag, Rechnung und Zahlung zeigen denselben Betrag.') },
      { kind: 'stop', label: x('Faturayı kendisi onaylamayı dener', 'Try to approve the invoice alone', 'Rechnung selbst freigeben'), steps: [
        act(system, 'corecore', x('Derya’nın fatura onaylama iznini arar ve bulamaz.', 'The platform looks for Derya’s permission to approve invoices and finds none.', 'Die Plattform sucht nach Deryas Freigaberecht für Rechnungen und findet keines.'), x('Fatura onayı', 'Invoice approval', 'Rechnungsfreigabe'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')),
      ], result: x('Fatura taslak olarak kalır. Mert’e onay isteği gider. Mert onaylayana kadar otele bir şey gitmez.', 'The invoice stays a draft. Mert receives a request. Nothing reaches the hotel until Mert approves it.', 'Die Rechnung bleibt ein Entwurf. Mert erhält eine Anfrage. Bis zur Freigabe geht nichts an das Hotel.') },
      { kind: 'wait', label: x('Tutarı elle 5.600 euro yazar', 'Type 5,600 euros by hand', 'Betrag von Hand mit 5.600 Euro eintragen'), steps: [
        act(system, 'billing', x('Fatura taslağı imzalı sözleşmeyle karşılaştırılır.', 'The draft invoice is compared with the signed contract.', 'Der Rechnungsentwurf wird mit dem Vertrag verglichen.'), x('Fark', 'Difference', 'Abweichung'), x('400 euro eksik', '400 euros short', '400 Euro zu wenig')),
      ], result: x('Fatura bekler. Derya farkın nedenini yazar ya da tutarı düzeltir. Sonra Mert yeniden bakar.', 'The invoice waits. Derya explains the difference or corrects the amount. Then Mert checks it again.', 'Die Rechnung wartet. Derya begründet die Abweichung oder korrigiert den Betrag. Dann prüft Mert erneut.') },
    ] },
  },
  {
    id: 'hire', label: x('İşe başlayan çalışan', 'A new employee', 'Neu im Team'),
    story: x('Ece bir klinikte çalışmaya başlar. Kaydını insan kaynaklarından Okan açar.', 'Ece starts work at a clinic. Okan in human resources opens the record.', 'Ece beginnt in einer Praxis. Okan aus der Personalabteilung legt den Datensatz an.'),
    steps: [
      act(name('Okan'), 'core-hr', x('Okan yeni çalışan kaydını açar. Ece’yi danışma ekibine ekler.', 'Okan opens the employee record and adds Ece to the reception team.', 'Okan legt den Datensatz an und nimmt Ece in das Empfangsteam auf.'), x('Ekip', 'Team', 'Team'), x('Danışma', 'Reception', 'Empfang')),
      act(name('Ece'), 'electronic-signatures', x('Ece iş sözleşmesini okur ve imzalar.', 'Ece reads and signs the employment contract.', 'Ece liest und unterschreibt den Arbeitsvertrag.'), x('Sözleşme', 'Contract', 'Vertrag'), x('İmzalı', 'Signed', 'Unterschrieben')),
      act(name('Ece'), 'idpass', x('Ece hesabını açar ve ilk kez giriş yapar.', 'Ece sets up an account and signs in for the first time.', 'Ece richtet das Konto ein und meldet sich zum ersten Mal an.'), x('Hesap', 'Account', 'Konto'), x('Doğrulandı', 'Verified', 'Bestätigt')),
    ],
    choice: { title: x('Ece bordro ekranında bir kayıt açmak ister.', 'Ece wants to open a record on the payroll screen.', 'Ece möchte in der Lohnansicht einen Datensatz öffnen.'), options: [
      { kind: 'ok', label: x('Kendi bordrosunu açar', 'Open Ece’s own payslip', 'Eigene Abrechnung öffnen'), steps: [
        act(system, 'payroll', x('Kaydın Ece’ye ait olduğu görülür ve bordro açılır.', 'The record belongs to Ece, so the payslip opens.', 'Der Datensatz gehört zu Ece. Die Abrechnung öffnet sich.'), x('Kendi bordrosu', 'Own payslip', 'Eigene Abrechnung'), x('İzin var', 'Allowed', 'Erlaubt')),
      ], result: x('Ece yalnızca kendi ücretini görür. Kaydı değiştiremez.', 'Ece sees only Ece’s own pay and cannot change the record.', 'Ece sieht nur das eigene Gehalt und kann nichts ändern.') },
      { kind: 'stop', label: x('Bir iş arkadaşının bordrosunu dener', 'Try a colleague’s payslip', 'Abrechnung einer anderen Person versuchen'), steps: [
        act(system, 'corecore', x('Başka bir çalışanın ücretini görme izni aranır ve bulunamaz.', 'The platform looks for permission to see another person’s pay and finds none.', 'Die Plattform sucht nach dem Recht für fremde Gehaltsdaten und findet keines.'), x('Başkasının bordrosu', 'Payslip of another person', 'Fremde Abrechnung'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')),
      ], result: x('Kayıt açılmaz. Ekran kişinin ücretini göstermez. Giriş yapmış olmak bu izni vermez.', 'The record does not open and no pay is shown. Being signed in does not grant this permission.', 'Der Datensatz öffnet sich nicht. Es erscheint kein Gehalt. Die Anmeldung allein gibt dieses Recht nicht.') },
    ] },
  },
  {
    id: 'purchase', label: x('Eksik malzemeden ödemeye', 'From missing material to payment', 'Vom fehlenden Material zur Zahlung'),
    story: x('Bir şantiyede 80 kutu fayans eksik. Şantiye şefi Murat sipariş ister.', 'A building site is short of 80 boxes of tiles. Site manager Murat requests an order.', 'Auf einer Baustelle fehlen 80 Kartons Fliesen. Bauleiter Murat beantragt eine Bestellung.'),
    steps: [
      act(name('Murat'), 'erp', x('Murat eksik miktarı yazar. Talep bütçeyle karşılaştırılır.', 'Murat enters the missing quantity. The request is compared with the budget.', 'Murat trägt die fehlende Menge ein. Der Antrag wird mit dem Budget verglichen.'), x('Talep', 'Request', 'Antrag'), x('80 kutu', '80 boxes', '80 Kartons')),
      act(name('Aylin'), 'supply-chain', x('Satın almadan Aylin talebi onaylar. Sipariş tedarikçiye gider.', 'Aylin in purchasing approves the request. The order goes to the supplier.', 'Aylin aus dem Einkauf gibt den Antrag frei. Die Bestellung geht an den Lieferanten.'), x('Sipariş', 'Order', 'Bestellung'), x('80 kutu', '80 boxes', '80 Kartons')),
      act(system, 'text-recognition', x('Şantiye 80 kutuyu teslim alır. Tedarikçinin faturası taranır ve miktar okunur.', 'The site receives 80 boxes. The supplier’s invoice is scanned and the quantity is read.', 'Die Baustelle erhält 80 Kartons. Die Rechnung des Lieferanten wird gescannt und die Menge ausgelesen.'), x('Faturadaki miktar', 'Quantity on the invoice', 'Menge auf der Rechnung'), x('100 kutu', '100 boxes', '100 Kartons')),
    ],
    choice: { title: x('Fatura 20 kutu fazla gösteriyor. Murat bu farkı görür.', 'The invoice shows 20 boxes too many. Murat notices the difference.', 'Die Rechnung weist 20 Kartons zu viel aus. Murat bemerkt den Unterschied.'), options: [
      { kind: 'ok', label: x('Farkı tedarikçiye bildirir', 'Report the difference to the supplier', 'Abweichung dem Lieferanten melden'), steps: [
        act(x('Tedarikçi', 'Supplier', 'Lieferant'), 'accounts-payable', x('Tedarikçi faturayı düzeltir. Sipariş, teslim ve fatura eşleşir.', 'The supplier corrects the invoice. Order, delivery and invoice match.', 'Der Lieferant korrigiert die Rechnung. Bestellung, Lieferung und Rechnung passen zusammen.'), x('Faturadaki miktar', 'Quantity on the invoice', 'Menge auf der Rechnung'), x('80 kutu', '80 boxes', '80 Kartons')),
        act(name('Aylin'), 'accounting', x('Aylin ödemeyi onaylar. Gider şantiyenin hesabına yazılır.', 'Aylin approves the payment. The cost is booked to the site.', 'Aylin gibt die Zahlung frei. Die Kosten werden der Baustelle zugeordnet.'), x('Ödeme', 'Payment', 'Zahlung'), x('Onaylı', 'Approved', 'Freigegeben')),
      ], result: x('Şirket yalnızca teslim aldığı 80 kutuyu öder.', 'The company pays only for the 80 boxes it received.', 'Das Unternehmen zahlt nur für die 80 gelieferten Kartons.') },
      { kind: 'stop', label: x('Faturayı olduğu gibi ödemeye çalışır', 'Try to pay the invoice as it is', 'Rechnung unverändert bezahlen'), steps: [
        act(system, 'corecore', x('Murat’ın ödeme onaylama izni aranır ve bulunamaz.', 'The platform looks for Murat’s permission to approve payments and finds none.', 'Die Plattform sucht nach Murats Freigaberecht für Zahlungen und findet keines.'), x('Ödeme onayı', 'Payment approval', 'Zahlungsfreigabe'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')),
      ], result: x('Ödeme yapılmaz. Aylin faturayı ve 20 kutuluk farkı görür. Kararı Aylin verir.', 'No payment is made. Aylin sees the invoice and the difference of 20 boxes. Aylin decides.', 'Es wird nichts bezahlt. Aylin sieht die Rechnung und die Abweichung von 20 Kartons. Aylin entscheidet.') },
    ] },
  },
  {
    id: 'request', label: x('Müşteri talebi ve veri isteği', 'A complaint and a data request', 'Reklamation und Datenauskunft'),
    story: x('Almanya’da yaşayan Lina’nın siparişi eksik gelir. Lina destek ekibine yazar.', 'Lina lives in Germany and receives an incomplete order. Lina writes to support.', 'Lina lebt in Deutschland und erhält eine unvollständige Bestellung. Lina schreibt dem Support.'),
    steps: [
      act(name('Lina'), 'live-chat', x('Lina sohbette eksik parçayı ve sipariş numarasını yazar.', 'In the chat Lina names the missing part and the order number.', 'Im Chat nennt Lina das fehlende Teil und die Bestellnummer.'), x('Sipariş', 'Order', 'Bestellung'), x('1 parça eksik', '1 part missing', '1 Teil fehlt')),
      act(name('Can'), 'help-desk', x('Destek ekibinden Can talebi üstlenir.', 'Can in the support team takes on the request.', 'Can aus dem Support übernimmt die Anfrage.'), x('Sorumlu', 'Owner', 'Zuständig'), name('Can')),
      act(name('Can'), 'supply-chain', x('Can eksik parçanın gönderilmesini ister. Depo paketi hazırlar.', 'Can asks for the missing part to be sent. The warehouse prepares the parcel.', 'Can lässt das fehlende Teil nachliefern. Das Lager bereitet das Paket vor.'), x('Yeni gönderi', 'New parcel', 'Neue Sendung'), x('Hazırlanıyor', 'In preparation', 'In Vorbereitung')),
    ],
    choice: { title: x('Lina ayrıca şirketin kendisiyle ilgili tuttuğu verilerin kopyasını ister.', 'Lina also asks for a copy of the data the company holds about Lina.', 'Lina bittet außerdem um eine Kopie der gespeicherten eigenen Daten.'), options: [
      { kind: 'ok', label: x('İsteği veri koruma ekibine iletir', 'Pass the request to the privacy team', 'Anfrage an das Datenschutzteam geben'), steps: [
        act(system, 'governance-risk-compliance', x('Lina Almanya’da yaşıyor. GDPR, Avrupa Birliği’nin veri koruma yasasıdır. Bu yasaya göre bir aylık yanıt süresi başlar.', 'Lina lives in Germany. The GDPR is the data protection law of the European Union. Its response period of one month starts.', 'Lina lebt in Deutschland. Die DSGVO ist das Datenschutzgesetz der Europäischen Union. Ihre Antwortfrist von einem Monat beginnt.'), x('Yanıt süresi', 'Response period', 'Antwortfrist'), x('Bir ay', 'One month', 'Ein Monat')),
        act(x('Veri koruma ekibi', 'Privacy team', 'Datenschutzteam'), 'shared-documents', x('Ekip Lina’nın kimliğini doğrular ve kopyayı hazırlar.', 'The team verifies Lina’s identity and prepares the copy.', 'Das Team prüft Linas Identität und bereitet die Kopie vor.'), x('Veri kopyası', 'Copy of the data', 'Datenkopie'), x('Lina’ya gönderildi', 'Sent to Lina', 'An Lina gesendet')),
      ], result: x('Lina parçasını ve verilerinin kopyasını alır. İki iş ayrı ayrı izlenir.', 'Lina receives the part and the copy of the data. Both tasks are tracked separately.', 'Lina erhält das Teil und die Datenkopie. Beide Vorgänge werden getrennt verfolgt.') },
      { kind: 'stop', label: x('Kopyayı sohbetten göndermeyi dener', 'Try to send the copy in the chat', 'Kopie direkt im Chat senden'), steps: [
        act(system, 'corecore', x('Can’ın müşteri verisini dışa aktarma izni aranır ve bulunamaz.', 'The platform looks for Can’s permission to export customer data and finds none.', 'Die Plattform sucht nach Cans Recht zum Export von Kundendaten und findet keines.'), x('Veri aktarma', 'Data export', 'Datenexport'), x('İzin yok', 'Not allowed', 'Nicht erlaubt')),
      ], result: x('Dosya oluşmaz. Lina’nın verisi kimliği doğrulanmadan dışarı çıkmaz. Can isteği doğru ekibe iletebilir.', 'No file is created. Lina’s data does not leave before the identity check. Can may pass the request on.', 'Es entsteht keine Datei. Linas Daten bleiben bis zur Identitätsprüfung geschützt. Can kann die Anfrage weitergeben.') },
    ] },
  },
];

/** Public repositories with an MIT licence file. The names link to GitHub. */
const repos = [
  { name: 'corecore', licence: 'MIT', does: x('Ortak platformun sunucu kodu. Şirket hesapları, üyelik ve izinler burada.', 'The server code of the shared platform. It holds company accounts, membership and permissions.', 'Der Servercode der gemeinsamen Plattform. Er enthält Firmenkonten, Mitgliedschaften und Rechte.') },
  { name: 'corecore-web', licence: 'MIT', does: x('Platformun yönetim ekranlarının kodu.', 'The code of the platform’s administration screens.', 'Der Code der Verwaltungsansichten der Plattform.') },
  { name: 'idpass', licence: 'MIT', does: x('Ortak giriş, kayıt ve hesap kurtarma paketi.', 'A package for shared sign-in, registration and account recovery.', 'Ein Paket für gemeinsame Anmeldung, Registrierung und Kontowiederherstellung.') },
  { name: 'genux', licence: 'MIT', does: x('Ekran parçaları ve tasarım değerleri. Ekip aynı düğmeyi her yerde kullanabilir.', 'Screen components and design values. Teams can use the same button everywhere.', 'Bausteine und Gestaltungswerte für Bildschirme. Teams können überall dieselbe Schaltfläche nutzen.') },
  { name: 'safeboard', licence: 'MIT', does: x('Yazılım ekibinin işlerini ve ilerlemesini gösteren pano.', 'A board that shows the work and progress of a software team.', 'Eine Tafel, die Aufgaben und Fortschritt eines Softwareteams zeigt.') },
  { name: 'bulunabilirlik', licence: 'MIT', does: x('Arama motorlarının ve yapay zekâ araçlarının bir siteyi okumasına yardım eder. Bu site de kullanıyor.', 'Helps search engines and AI tools read a website. This website uses it too.', 'Hilft Suchmaschinen und KI-Werkzeugen, eine Website zu lesen. Auch diese Website nutzt es.') },
  { name: 'atonota.com', licence: 'MIT', does: x('Şu anda okuduğunuz sitenin kodu.', 'The code of the website you are reading.', 'Der Code der Website, die Sie gerade lesen.') },
];

/** What is ready today. corecore and idpass take their line from product-status.json. */
const today = [
  x('MIT lisanslı on deponun kodunu okuyabilirsiniz.', 'You can read the code in ten repositories with an MIT licence.', 'Sie können den Code in zehn Repositorys mit MIT-Lizenz lesen.'),
  x('Geliştiriciler {{idpass}} paketinin 0.1.0 sürümünü indirip deneyebilir. Bu, açık bir giriş hizmeti değildir.', 'Developers can download and try version 0.1.0 of the {{idpass}} package. It is not a public sign-in service.', 'Entwickler können Version 0.1.0 des Pakets {{idpass}} herunterladen und testen. Ein öffentlicher Anmeldedienst ist das nicht.'),
  x('Bu sitenin gizlilik bildirimi, bulunduğunuz yere göre yasayı ve yanıt süresini gösterir.', 'The privacy notice of this website shows the law and the response time for your place.', 'Der Datenschutzhinweis dieser Website zeigt das Gesetz und die Antwortfrist für Ihren Standort.'),
  x('Site bulunabilirlik aracı bu sitede çalışıyor.', 'The search visibility tool runs on this website.', 'Das Werkzeug für die Auffindbarkeit läuft auf dieser Website.'),
];
const stages = [
  x('Bugün hazır', 'Ready today', 'Heute verfügbar'),
  x('Kodu açık', 'Open source', 'Quelloffen'),
  x('Planlanıyor', 'Planned', 'Geplant'),
];
const plannedText = x('Sekiz iş alanındaki ürünlerin hepsi plan aşamasında. Hiçbiri henüz satışta değil.', 'All products in the eight areas of work are planned. None is on sale yet.', 'Alle Produkte der acht Arbeitsbereiche sind in Planung. Noch keines ist im Verkauf.');

/** Ways in. A link is a page id, an address key of site.config.mjs or an anchor on this page. */
const paths = [
  { id: 'developers', icon: 'code', title: x('Geliştiriciler için', 'For developers', 'Für Entwickler'), steps: [
    x('Bir depo seçin ve lisans dosyasını okuyun.', 'Choose a repository and read its licence file.', 'Wählen Sie ein Repository und lesen Sie die Lizenzdatei.'),
    x('Uygulamanızın ortak girişe nasıl bağlandığını inceleyin.', 'See how your application connects to the shared sign-in.', 'Sehen Sie, wie sich Ihre Anwendung mit der gemeinsamen Anmeldung verbindet.'),
    x('Hatayı ya da önerinizi ilgili depoya yazın. Güvenlik açığını özel yoldan bildirin.', 'Report a fault or suggestion in the repository. Report a security flaw privately.', 'Melden Sie Fehler oder Vorschläge im Repository. Sicherheitslücken melden Sie vertraulich.'),
  ], links: [
    { url: 'idpass', label: x('{{idpass}} belgeleri', '{{idpass}} documentation', 'Dokumentation von {{idpass}}') },
    { url: 'corecore', label: x('{{corecore}} mimarisi', '{{corecore}} architecture', 'Architektur von {{corecore}}') },
    { page: 'open_source' }, { page: 'trust' },
  ] },
  { id: 'partners', icon: 'handshake', title: x('İş ortakları için', 'For partners', 'Für Partner'), steps: [
    x('Hangi ürün alanında çalışmak istediğinizi seçin.', 'Choose the product area you want to work in.', 'Wählen Sie den Produktbereich, in dem Sie mitarbeiten möchten.'),
    x('Ekibinizi, görev paylaşımını ve beklediğiniz sonucu kısaca yazın.', 'Briefly describe your team, the division of tasks and the expected outcome.', 'Beschreiben Sie kurz Ihr Team, die Aufgabenteilung und das erwartete Ergebnis.'),
    x('Yalnızca herkese açık belgeleri gönderin.', 'Send only public documents.', 'Senden Sie nur öffentliche Unterlagen.'),
  ], links: [{ page: 'partners' }, { page: 'sectors' }, { page: 'contact' }] },
  { id: 'founders', icon: 'spark', title: x('Kurucular için', 'For founders', 'Für Gründer'), steps: [
    x('Yatırım alanlarımızı ve yaklaşımımızı okuyun.', 'Read about our focus areas and our approach.', 'Lesen Sie mehr über unsere Bereiche und unseren Ansatz.'),
    x('Müşterinizin sorununu ve ürününüzün bugünkü durumunu yazın.', 'Describe your customer’s problem and where your product stands today.', 'Beschreiben Sie das Problem Ihrer Kunden und den Stand Ihres Produkts.'),
    x('Başvuru taslağınızı sitede hazırlayın ve kendi e-postanızla gönderin.', 'Prepare your draft on this website and send it from your own email.', 'Bereiten Sie Ihren Entwurf auf der Website vor und senden Sie ihn per eigener E-Mail.'),
  ], links: [{ page: 'investment_focus' }, { page: 'approach' }, { page: 'founder_library' }, { page: 'founders' }] },
];

/** Everything above with American English added. Brand tokens are filled by the component. */
export const ecosystem = withAmerican({ ui, nodes, roles, sectors, countries, jobs, shared, rules, sectorCondition, cases, repos, today, stages, plannedText, paths });
export const { ui: UI, nodes: NODES, roles: ROLES, sectors: SECTORS, countries: COUNTRIES, jobs: JOBS, cases: CASES, repos: REPOS, paths: PATHS } = ecosystem;
