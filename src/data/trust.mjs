// What the trust centre (/trust) says: principles, the journey of the visitor's data, the claims with their
// evidence, the paths by role and what does not exist yet. tests/trust.test.mjs holds the rules.
// A claim is published only after the named file AND its test have been read. To review it again: open
// the sources, update COMMITS and CHECKED together, and change the state only with new evidence.

import { site } from '../site.config.mjs';

/** Day on which the sources below were read. */
export const CHECKED = '2027-01-01';

/** The reviewed version of each repository. Evidence links stay on it, so they show what was reviewed. */
export const COMMITS = {
  corecore: 'fe16103aca4f64139e2d8dafe5c38c2df6e13780',
  'corecore-web': '584516613246e63f08f59ad2544ea8b60eb1da13',
  idpass: 'e51e8d80c0d59516fb52d31177e2b0f82ee5a36a',
  'atonota.com': 'b248750dccd1b61b43eb81446802d6c97b8b241c',
};

const l = (tr, en, de) => ({ 'tr-TR': tr, 'en-GB': en, 'de-DE': de });
const source = (repo, kind) => (path, tr, en, de) => ({ repo, kind, path, name: l(tr, en, de) });
const siteCode = source('atonota.com', 'code');
const siteTest = source('atonota.com', 'test');
const coreCode = source('corecore', 'code');
const coreTest = source('corecore', 'test');
const idCode = source('idpass', 'code');
const idTest = source('idpass', 'test');
const coreDoc = source('corecore', 'doc');

export const proofHref = ({ repo, path }) => `${site.githubOrgUrl}/${repo}/blob/${COMMITS[repo]}/${path}`;

export const PROOF_KINDS = {
  code: l('Kod', 'Code', 'Code'),
  test: l('Test', 'Test', 'Test'),
  licence: l('Lisans', 'Licence', 'Lizenz'),
  doc: l('Belge', 'Document', 'Dokument'),
  record: l('Deneme kaydı', 'Trial record', 'Versuchsprotokoll'),
  page: l('Sayfa', 'Page', 'Seite'),
  file: l('Dosya', 'File', 'Datei'),
};

export const STATUSES = [
  { id: 'live', name: l('Çalışıyor', 'Working', 'In Betrieb'), text: l('Koruma bugün kullanımda.', 'The protection is in use today.', 'Der Schutz ist heute im Einsatz.') },
  { id: 'building', name: l('Kodu açık', 'Open code', 'Code öffentlich'), text: l('Kodu ya da testi herkes okuyabilir. Ürün bugün satışta değil.', 'Anyone can read the code or the test. The product is not on sale today.', 'Den Code oder den Test kann jeder lesen. Das Produkt ist heute nicht im Verkauf.') },
  { id: 'none', name: l('Henüz yok', 'Not yet available', 'Noch nicht vorhanden'), text: l('Bu konuda gösterebileceğimiz bir çalışma yok.', 'We have nothing to show on this point.', 'Dazu können wir noch nichts vorlegen.') },
];

export const SCOPES = {
  site: l('Bu site', 'This website', 'Diese Website'),
  corecore: l('{{corecore}}', '{{corecore}}', '{{corecore}}'),
  idpass: l('{{idpass}}', '{{idpass}}', '{{idpass}}'),
  all: l('Site ve ürünler', 'Website and products', 'Website und Produkte'),
};

export const TOPICS = [
  { id: 'privacy', name: l('Gizlilik', 'Privacy', 'Datenschutz') },
  { id: 'access', name: l('Giriş ve yetki', 'Sign-in and access', 'Anmeldung und Zugriff') },
  { id: 'separation', name: l('Ayrı kayıtlar', 'Separate records', 'Getrennte Daten') },
  { id: 'audit', name: l('Kayıt izleme', 'Activity records', 'Protokolle') },
  { id: 'backup', name: l('Yedek', 'Backup', 'Sicherung') },
  { id: 'updates', name: l('Güncelleme', 'Updates', 'Updates') },
  { id: 'accessibility', name: l('Erişilebilirlik', 'Accessibility', 'Barrierefreiheit') },
  { id: 'ai', name: l('Yapay zekâ', 'AI', 'KI') },
  { id: 'code', name: l('Açık kod', 'Open code', 'Offener Code') },
];

/** scope: site | corecore | idpass | all. status: live | building | none. limit: what the claim does not cover. */
export const CLAIMS = [
  // ---------- Privacy ----------
  {
    id: 'consent', topic: 'privacy', scope: 'site', status: 'live',
    text: l('Siz onay vermeden hiçbir ölçüm hizmeti yüklenmez.', 'No measurement service loads until you agree.', 'Ohne Ihre Einwilligung lädt kein Messdienst.'),
    limit: l('Tarayıcınız itiraz sinyali gönderirse site size onay sormaz. Siz sonra kendiniz onay verirseniz sizin kararınız geçerlidir.', 'If your browser sends an opt-out signal, the site does not ask for consent. If you then agree yourself, your own choice counts.', 'Sendet Ihr Browser ein Widerspruchssignal, fragt die Website nicht nach einer Einwilligung. Stimmen Sie danach selbst zu, gilt Ihre eigene Wahl.'),
    proof: [
      siteTest('tests/measurement.spec.ts', 'onaydan önce dış istek yok', 'no outside request before consent', 'keine externe Anfrage vor der Einwilligung'),
      siteCode('src/components/ConsentBanner.astro', 'onay penceresi', 'consent banner', 'Einwilligungsfenster'),
    ],
  },
  {
    id: 'device', topic: 'privacy', scope: 'site', status: 'live',
    text: l('Tema, onay ve dil seçiminizi tarayıcınızda saklarız. Erişilebilirlik ayarlarınız ve durdurduğunuz hareket de orada durur.', 'We keep your theme, consent and language choices in your browser. Your accessibility settings and paused motion are kept there too.', 'Ihre Auswahl zu Design, Einwilligung und Sprache speichern wir in Ihrem Browser. Dort liegen auch Ihre Einstellungen zur Barrierefreiheit und angehaltene Bewegungen.'),
    limit: l('Kayıtlar siz silene ya da değiştirene kadar kalır.', 'They remain until you change or delete them.', 'Die Einträge bleiben, bis Sie sie ändern oder löschen.'),
    proof: [
      { kind: 'page', page: 'cookies', name: l('çerez politikası', 'cookie policy', 'Cookie-Richtlinie') },
      siteTest('tests/consent.spec.ts', 'kararınız tarayıcıda saklanır', 'your choice is stored in the browser', 'Ihre Wahl bleibt im Browser'),
    ],
  },
  {
    id: 'no-account', topic: 'privacy', scope: 'site', status: 'live',
    text: l('Site üyelik istemez. Girişim başvurusunun taslağını tarayıcınız hazırlar.', 'The site needs no account. Your browser prepares the draft of a founder application.', 'Die Website verlangt kein Konto. Den Entwurf einer Anfrage für Start-ups erstellt Ihr Browser.'),
    limit: l('Taslağı siz gönderirseniz mesajınız bize ulaşır.', 'Your message reaches us only if you send the draft.', 'Ihre Nachricht erreicht uns erst, wenn Sie den Entwurf absenden.'),
    proof: [
      siteTest('tests/editorial.spec.ts', 'site taslağı göndermez', 'the site does not send the draft', 'die Website sendet den Entwurf nicht'),
      siteCode('src/components/FounderDraft.astro', 'taslak formu', 'draft form', 'Entwurfsformular'),
    ],
  },
  {
    id: 'retention', topic: 'privacy', scope: 'site', status: 'live',
    text: l('Hangi bilgiyi ne kadar sakladığımızı gizlilik bildiriminde yazıyoruz.', 'Our privacy notice states which data we keep and for how long.', 'Im Datenschutzhinweis steht, welche Daten wir wie lange speichern.'),
    limit: l('Bazı kayıtlar belirli bir süreye değil, sizin isteğinize ya da yasaya bağlı olarak silinir.', 'Some records are deleted at your request or when the law says so, not after a fixed time.', 'Einige Daten löschen wir auf Ihren Wunsch oder nach gesetzlicher Vorgabe, nicht nach einer festen Frist.'),
    proof: [{ kind: 'page', page: 'privacy', name: l('gizlilik bildirimi', 'privacy notice', 'Datenschutzhinweis') }],
  },
  {
    id: 'export', topic: 'privacy', scope: 'corecore', status: 'building',
    text: l('Kullanıcı kendi verisinin kopyasını ister. Başkasının verisini isteyemez.', 'Users can request a copy of their own data. They cannot request anyone else’s.', 'Nutzer können eine Kopie ihrer eigenen Daten anfordern. Fremde Daten erhalten sie nicht.'),
    limit: l('Kopyanın eksiksiz olduğu henüz doğrulanmadı.', 'It has not yet been verified that the copy is complete.', 'Die Vollständigkeit der Kopie ist noch nicht bestätigt.'),
    proof: [
      coreDoc('docs/handoff/privacy-audit.md', 'veri indirme testlerinin kapsamı', 'what the download tests cover', 'Umfang der Tests zum Datendownload'),
      coreTest('apps/press_tr/tests/test_user_data_fields.py', 'kişiye ait kayıtların kopyası', 'copy of the person’s records', 'Kopie der Datensätze einer Person'),
    ],
  },
  {
    id: 'erase', topic: 'privacy', scope: 'corecore', status: 'building',
    text: l('Hesap silinince giriş kapanır. Sistem bilinen alanlarda kullanıcının adını siler.', 'When an account is deleted, sign-in closes. The system removes the user’s name from the fields it knows.', 'Nach der Löschung ist das Konto gesperrt. Das System entfernt den Namen aus den bekannten Feldern.'),
    limit: l('Ad bazı metinlerde kalabilir. Yasa gereği bekletilen kişinin kayıtları hiç değişmez.', 'The name may remain in some texts. Records of a person under a legal hold do not change at all.', 'In manchen Texten kann der Name stehen bleiben. Unterliegt eine Person einer gesetzlichen Sperre, bleiben alle ihre Datensätze unverändert.'),
    proof: [
      coreDoc('docs/decisions/0013-tenant-account-anonymization.md', 'hesap silme kararı', 'decision on account deletion', 'Entscheidung zur Kontolöschung'),
      coreTest('identity/identity_sync/tests/test_pipeline.py', 'hesap önce kapanır', 'the account closes first', 'das Konto wird zuerst gesperrt'),
    ],
  },
  {
    id: 'delete-request', topic: 'privacy', scope: 'idpass', status: 'building',
    text: l('Hesap silme talebi için yeniden giriş gerekir. Kullanıcı süre dolmadan vazgeçebilir.', 'A deletion request needs a fresh sign-in. Users can cancel it before the deadline.', 'Ein Löschantrag erfordert eine neue Anmeldung. Bis zum Fristende ist er widerrufbar.'),
    limit: l('Bağlı uygulamalardaki veriler bu talebin dışındadır.', 'Data held by connected applications is not covered.', 'Daten in verbundenen Anwendungen sind nicht erfasst.'),
    proof: [
      idTest('tests/id-88.test.mjs', 'talep yalnız kendi hesabınız içindir', 'only your own account', 'nur für das eigene Konto'),
      idTest('tests/id-89.test.mjs', 'zamanında vazgeçme', 'cancelling in time', 'rechtzeitiger Widerruf'),
    ],
  },
  // ---------- Identity and access ----------
  {
    id: 'second-factor', topic: 'access', scope: 'idpass', status: 'building',
    text: l('{{idpass}} sistem yöneticisi parolasını yazar. Ardından telefonundaki uygulamanın verdiği kodu girer.', '{{idpass}} system administrators enter their password, then a code from an app on their phone.', 'Wer das System {{idpass}} verwaltet, gibt das Passwort ein und danach einen Code aus einer App auf dem Telefon.'),
    limit: l('Kurum yöneticisinden ve diğer kullanıcılardan bu kod varsayılan olarak istenmez.', 'Organisation administrators and other users are not asked for this code by default.', 'Organisationsverwalter und andere Nutzer werden standardmäßig nicht nach dem Code gefragt.'),
    proof: [
      idTest('tests/id-09.test.mjs', 'yalnız parola yetmez', 'a password alone is not enough', 'Passwort allein genügt nicht'),
      idCode('second-factor.mjs', 'ikinci adım kuralı', 'second-step rule', 'Regel für den zweiten Schritt'),
    ],
  },
  {
    id: 'passkey', topic: 'access', scope: 'idpass', status: 'building',
    text: l('Kullanıcı parola yerine cihazının kilidiyle girebilir. Bu yönteme geçiş anahtarı denir.', 'Users can sign in with their device lock instead of a password. This is called a passkey.', 'Statt mit Passwort können sich Nutzer mit der Gerätesperre anmelden. Das heißt Passkey.'),
    limit: l('Testler gerçek giriş sunucusu yerine bir örneğini kullanır.', 'The tests use a stand-in for the real sign-in server.', 'Die Tests nutzen einen Ersatz für den echten Anmeldeserver.'),
    proof: [idTest('tests/id-34.test.mjs', 'cihaz onayı olmadan oturum açılmaz', 'no sign-in without device approval', 'keine Anmeldung ohne Gerätefreigabe')],
  },
  {
    id: 'attempts', topic: 'access', scope: 'idpass', status: 'building',
    text: l('Art arda yanlış girişten sonra hesap bir süre bekletilir.', 'After repeated failed sign-ins, the account is paused for a while.', 'Nach mehreren Fehlversuchen wird das Konto vorübergehend gesperrt.'),
    limit: l('Kalıcı kilit yoktur. Süre dolunca doğru bilgiyle girilir.', 'There is no permanent lock. The correct details work again after the pause.', 'Es gibt keine dauerhafte Sperre. Danach funktionieren die richtigen Daten wieder.'),
    proof: [idTest('tests/id-11.test.mjs', 'bekleme sırasında giriş kapalı', 'sign-in stays closed during the pause', 'keine Anmeldung während der Sperre')],
  },
  {
    id: 'sessions', topic: 'access', scope: 'idpass', status: 'building',
    text: l('Kullanıcı başka cihazda açık kalan oturumunu kapatabilir.', 'Users can close a session left open on another device.', 'Nutzer können eine offene Sitzung auf einem anderen Gerät beenden.'),
    limit: l('Diğer cihaz bunu ancak bir sonraki denetimde fark edebilir.', 'The other device may notice only at its next check.', 'Das andere Gerät bemerkt es unter Umständen erst bei der nächsten Prüfung.'),
    proof: [
      idTest('tests/id-33.test.mjs', 'başka hesabın oturumu kapanmaz', 'other accounts stay untouched', 'fremde Konten bleiben unberührt'),
      idCode('headless-idpass-sessions.mjs', 'oturum listesi', 'session list', 'Sitzungsliste'),
    ],
  },
  {
    id: 'roles', topic: 'access', scope: 'corecore', status: 'building',
    text: l('Çalışan başka çalışana ait kaydı açamaz. Sunucu isteği reddeder.', 'Employees cannot open another employee’s record. The server refuses the request.', 'Beschäftigte können fremde Datensätze nicht öffnen. Der Server lehnt die Anfrage ab.'),
    limit: l('Kural, şirketin seçtiği belge türlerinde geçerlidir. Bağlantıdaki test yalnız kodu tarar.', 'The rule applies to the document types the company selects. The linked test only scans the code.', 'Die Regel gilt für Dokumenttypen, die das Unternehmen auswählt. Der verlinkte Test durchsucht nur den Code.'),
    proof: [
      coreDoc('docs/decisions/0006-access-rule.md', 'yetki kararı', 'decision on access rules', 'Entscheidung zu Zugriffsregeln'),
      coreTest('dev/tests/test_ignore_permissions_gate.py', 'gerekçesiz yetki atlayan kod aranır', 'finds code that skips access checks without a reason', 'sucht Code, der Zugriffsregeln ohne Grund umgeht'),
    ],
  },
  {
    id: 'support-consent', topic: 'access', scope: 'corecore', status: 'building',
    text: l('Müşteri onay vermeden destek çalışanı müşterinin sitesine erişemez. Onay en çok 24 saat sürer.', 'Support staff cannot reach a customer’s site without the customer’s consent. Consent lasts 24 hours at most.', 'Ohne Zustimmung des Kunden erreicht der Support dessen Site nicht. Die Zustimmung gilt höchstens 24 Stunden.'),
    limit: l('Sunucuyu doğrudan yöneten kişi bu kuralın dışındadır.', 'People who run the server directly are outside this rule.', 'Wer den Server direkt verwaltet, fällt nicht unter diese Regel.'),
    proof: [
      coreTest('apps/press_tr/tests/test_support_consent.py', 'onaysız erişim reddedilir', 'access without consent is refused', 'Zugriff ohne Zustimmung wird verweigert'),
      coreCode('apps/press_tr/press_tr/support/policy.py', 'destek onayı kuralı', 'support consent rule', 'Regel zur Support-Zustimmung'),
    ],
  },
  // ---------- Separate company records ----------
  {
    id: 'company-data', topic: 'separation', scope: 'corecore', status: 'building',
    text: l('Tasarıma göre her şirketin ayrı sitesi ve ayrı veritabanı olur.', 'The design gives every company its own site and its own database.', 'Jedes Unternehmen erhält nach dem Entwurf eine eigene Site und eine eigene Datenbank.'),
    limit: l('Tam ayrılık yalnız şirkete özel kurulum içindir. Ürün ekibi bunu gerçek sunucuda henüz denemedi.', 'Full separation applies only to an installation dedicated to one company. The product team has not tested it on a real server yet.', 'Die volle Trennung gilt nur für eine Installation, die einem einzigen Unternehmen gehört. Das Produktteam hat sie auf einem echten Server noch nicht getestet.'),
    proof: [
      coreTest('deploy/tests/test_cc_p358.py', 'örnek sunucuda ayrılık', 'separation on stand-in servers', 'Trennung auf Ersatzservern'),
      { repo: 'corecore', kind: 'doc', path: 'README.md', name: l('şirket başına ayrı veritabanı', 'a separate database per company', 'eigene Datenbank je Unternehmen') },
    ],
  },
  {
    id: 'org-admin', topic: 'separation', scope: 'idpass', status: 'building',
    text: l('Kurum yöneticisi yalnız kendi kurumunun giriş bağlantılarını değiştirir.', 'An organisation’s administrator changes only its own sign-in connections.', 'Die Administration einer Organisation ändert nur deren eigene Anmeldeverbindungen.'),
    limit: l('Kurumlar aynı giriş sistemini paylaşır. Ayrımı yetki kuralı sağlar.', 'Organisations share one sign-in system. Access rules keep them apart.', 'Organisationen teilen sich ein Anmeldesystem. Zugriffsregeln trennen sie.'),
    proof: [
      idTest('tests/id-113.test.mjs', 'diğer kurumun ayarı değişmez', 'other organisations stay unchanged', 'andere Organisationen bleiben unverändert'),
      idCode('org-admin.mjs', 'kurum yöneticisi', 'organisation administrator', 'Administration der Organisation'),
    ],
  },
  // ---------- Activity records ----------
  {
    id: 'support-log', topic: 'audit', scope: 'corecore', status: 'building',
    text: l('Sistem, destek erişimini gerekçesiyle kaydedecek. Kayıt yazılamazsa bilgi gösterilmeyecek.', 'The system will record support access with its reason. If the entry cannot be written, no information will be shown.', 'Das System soll Support-Zugriffe mit Grund erfassen. Lässt sich der Eintrag nicht schreiben, sollen keine Angaben erscheinen.'),
    limit: l('Testler gerçek sunucu yerine bir örneğini kullanır.', 'The tests use a stand-in for the real server.', 'Die Tests nutzen einen Ersatz für den echten Server.'),
    proof: [
      coreTest('apps/press_tr/tests/test_support_service.py', 'kayıt yazılamazsa bilgi verilmez', 'no entry, no information', 'ohne Eintrag keine Angaben'),
      coreDoc('docs/handoff/support-access-consent.md', 'destek erişiminin kuralları', 'rules for support access', 'Regeln für den Support-Zugriff'),
    ],
  },
  {
    id: 'ai-log', topic: 'audit', scope: 'corecore', status: 'building',
    text: l('Sistem, yapay zekâ işini isteyen kişiyi, onayı ve sonucu kaydedecek.', 'The system will record who asked for AI work, the approval and the result.', 'Das System soll bei KI-Arbeiten die anfragende Person, die Freigabe und das Ergebnis erfassen.'),
    limit: l('Bağlantıdaki test yalnız kaydın değişikliğe bağlandığını denetler.', 'The linked test checks only that the entry points to the change.', 'Der verlinkte Test prüft nur, ob der Eintrag auf die Änderung verweist.'),
    proof: [
      coreDoc('docs/handoff/privacy-audit.md', 'işlem kaydı testinin kapsamı', 'what the activity record test covers', 'Umfang des Tests zum Protokoll'),
      coreTest('dev/tests/test_ai_action_log_version_link.py', 'kayıt değişikliğe bağlanır', 'the entry links to the change', 'der Eintrag verweist auf die Änderung'),
    ],
  },
  {
    id: 'sign-in-history', topic: 'audit', scope: 'idpass', status: 'building',
    text: l('Kullanıcı kendi giriş geçmişini görür. Başka kullanıcının geçmişini açamaz.', 'Users see their own sign-in history. They cannot open another user’s history.', 'Nutzer sehen ihren eigenen Anmeldeverlauf. Den Verlauf anderer Nutzer können sie nicht öffnen.'),
    limit: l('Kurum denetçisi, kurumun giriş kayıtlarını ad olmadan görür. Testler gerçek giriş sunucusu yerine bir örneğini kullanır.', 'An organisation’s auditor sees its sign-in records without names. The tests use a stand-in for the real sign-in server.', 'Prüfer einer Organisation sehen deren Anmeldungen ohne Namen. Die Tests nutzen einen Ersatz für den echten Anmeldeserver.'),
    proof: [
      idTest('tests/id-119.test.mjs', 'başka hesabın etkinliği dönmez', 'no activity from another account', 'keine Aktivität fremder Konten'),
      idCode('history.mjs', 'giriş geçmişi', 'sign-in history', 'Anmeldeverlauf'),
    ],
  },
  {
    id: 'settings-history', topic: 'audit', scope: 'idpass', status: 'building',
    text: l('Sistem, giriş ayarındaki değişikliği ve değiştiren kişiyi kaydedecek. Gizli değeri yazmayacak.', 'The system will record each change to sign-in settings and the person who made it. It will leave out secrets.', 'Das System wird Änderungen an Anmeldeeinstellungen und die Person dahinter erfassen. Geheime Werte lässt es weg.'),
    limit: l('Paketteki kayıt yeri deneme içindir. Kalıcı değildir.', 'The storage in the package is for trials and is not permanent.', 'Der Speicher im Paket dient Versuchen und ist nicht dauerhaft.'),
    proof: [
      idTest('tests/id-131.test.mjs', 'eski ve yeni değer kaydedilir', 'old and new values are recorded', 'alter und neuer Wert werden erfasst'),
      idCode('config-audit-manager.mjs', 'ayar geçmişi', 'settings history', 'Verlauf der Einstellungen'),
    ],
  },
  // ---------- Backup ----------
  {
    id: 'backup-key', topic: 'backup', scope: 'corecore', status: 'building',
    text: l('Her şirketin yedeği ayrı bir anahtarla şifrelenir. Yanlış anahtar yedeği açmaz.', 'Each company’s backup is encrypted with its own key. A wrong key does not open it.', 'Jede Sicherung wird mit einem eigenen Schlüssel verschlüsselt. Ein falscher Schlüssel öffnet sie nicht.'),
    limit: l('Canlı ortamda çalışan düzenli bir yedekleme takvimi yok.', 'There is no regular backup schedule in live use.', 'Einen regelmäßigen Sicherungsplan im Livebetrieb gibt es nicht.'),
    proof: [
      coreTest('deploy/tests/test_live_backup_encryption.py', 'yanlış anahtar reddedilir', 'a wrong key is refused', 'falscher Schlüssel wird abgelehnt'),
      coreCode('deploy/live/backup_encryption.py', 'yedeği şifreleme', 'encrypting the backup', 'Verschlüsselung der Sicherung'),
    ],
  },
  {
    id: 'restore', topic: 'backup', scope: 'corecore', status: 'building',
    text: l('Ürün ekibi 23 Aralık 2026 Çarşamba günü bir yedeği boş siteye yükledi. Denetlenen kayıt sayıları eşleşti.', 'On 23 December 2026, the product team restored a backup into an empty site. The record counts it checked matched.', 'Am 23. Dezember 2026 hat das Produktteam eine Sicherung in eine leere Site eingespielt. Die geprüften Datensatzzahlen stimmten überein.'),
    limit: l('Ekip denemeyi kendi bilgisayarında, deneme verisiyle yaptı.', 'The team ran the trial on its own computer with test data.', 'Der Versuch lief auf einem Rechner des Teams mit Testdaten.'),
    proof: [
      { repo: 'corecore', kind: 'record', path: 'docs/evidence/g37-restore-drill.json', name: l('geri yükleme sonucu', 'restore result', 'Ergebnis der Wiederherstellung') },
      coreCode('deploy/restore_drill.py', 'geri yükleme denemesi', 'restore trial', 'Wiederherstellungsversuch'),
    ],
  },
  {
    id: 'site-pages', topic: 'backup', scope: 'site', status: 'live',
    text: l('Bu sitenin sayfalarını kaynağından yeniden kurabiliriz.', 'We can rebuild the pages of this site from their source.', 'Wir können die Seiten dieser Website aus ihrem Quelltext neu erstellen.'),
    limit: l('Sunucu kayıtları bu kaynakta yoktur. Onların yedeği için yazılı bir kural yayımlamadık.', 'Server logs are not part of this source. We have not published a written rule on backing them up.', 'Serverprotokolle gehören nicht dazu. Eine schriftliche Regel zu ihrer Sicherung haben wir nicht veröffentlicht.'),
    proof: [siteCode('.github/workflows/deploy.yml', 'sayfaları kuran adımlar', 'steps that build the pages', 'Schritte, die die Seiten erstellen')],
  },
  {
    id: 'log-delete', topic: 'privacy', scope: 'site', status: 'none',
    text: l('Eski kayıtların silindiğini gösteren bir kanıtı henüz yayımlamadık.', 'We have not yet published evidence that old records are deleted.', 'Einen Nachweis über die Löschung alter Daten haben wir noch nicht veröffentlicht.'),
    limit: l('90 gün kuralı yalnız kendi sunucumuz içindir. Yasanın saklamamızı istediği yazışmalar daha uzun kalır.', 'The 90-day rule applies only to our own server. Correspondence that the law requires us to keep stays longer.', 'Die 90-Tage-Regel gilt nur für unseren eigenen Server. Gesetzlich aufzubewahrende Korrespondenz bleibt länger gespeichert.'),
  },
  {
    id: 'log-backup', topic: 'backup', scope: 'site', status: 'none',
    text: l('Sunucu kayıtlarının yedeği için yazılı bir kural henüz yayımlamadık.', 'We have not yet published a written rule on backing up server logs.', 'Eine schriftliche Regel zur Sicherung der Serverprotokolle haben wir noch nicht veröffentlicht.'),
  },
  // ---------- Updates ----------
  {
    id: 'site-tools', topic: 'updates', scope: 'site', status: 'live',
    text: l('Siteyi yayımlarken kullandığımız hazır adımlar sabit sürümdedir.', 'The ready-made steps we use to publish this site are fixed to a version.', 'Die fertigen Schritte zur Veröffentlichung dieser Website sind auf eine Version festgelegt.'),
    limit: l('Yayını yapan bilgisayarın kendi yazılımı bu kuralın dışındadır.', 'The software of the computer that publishes the site is not covered.', 'Die Software des Rechners, der die Website veröffentlicht, ist nicht erfasst.'),
    proof: [
      siteTest('tests/workflow.test.mjs', 'hazır adımların sürümü sabit', 'every ready-made step has a fixed version', 'jeder fertige Schritt mit fester Version'),
      siteCode('.github/workflows/deploy.yml', 'yayın adımları', 'publishing steps', 'Schritte der Veröffentlichung'),
    ],
  },
  {
    id: 'core-updates', topic: 'updates', scope: 'corecore', status: 'building',
    text: l('Ürün ekibi, kullandığı kod paketlerinin yeni sürümlerini her hafta otomatik arar. Kodda güvenlik taraması çalışır.', 'Every week the product team checks automatically for new versions of the code packages it uses. Security scans run on the code.', 'Jede Woche sucht das Produktteam automatisch nach neuen Versionen genutzter Codepakete. Der Code wird auf Sicherheitsmängel geprüft.'),
    limit: l('Veritabanı gibi sunucu yazılımları bu aramada yoktur. {{corecore}} arayüzü ve {{idpass}} de henüz dahil değil.', 'Server software such as the database is not part of this check. The {{corecore}} interface and {{idpass}} are not included yet either.', 'Serversoftware wie die Datenbank gehört nicht zu dieser Suche. Die Oberfläche von {{corecore}} fehlt noch, ebenso {{idpass}}.'),
    proof: [
      coreCode('.github/dependabot.yml', 'haftalık arama ayarı', 'weekly check settings', 'Einstellung der wöchentlichen Suche'),
      coreCode('.github/workflows/ci.yml', 'güvenlik taraması', 'security scans', 'Sicherheitsprüfung'),
    ],
  },
  {
    id: 'site-updates', topic: 'updates', scope: 'site', status: 'none',
    text: l('Bu sitenin yazılım parçaları için otomatik güncelleme araması yok.', 'This site has no automatic check for updates to its software components.', 'Für die Softwarebausteine dieser Website gibt es keine automatische Updatesuche.'),
  },
  // ---------- Accessibility ----------
  {
    id: 'site-access', topic: 'accessibility', scope: 'site', status: 'live',
    text: l('Testler her sayfayı erişilebilirlik kurallarına göre otomatik denetler.', 'Tests check every page automatically against accessibility rules.', 'Tests prüfen jede Seite automatisch anhand von Regeln zur Barrierefreiheit.'),
    limit: l('Otomatik testler her sorunu bulmaz ve yayını durdurmaz. Ekran okuyucu kullanan kişilerle henüz deneme yapmadık.', 'Automatic tests do not find every problem and do not stop a release. We have not yet tried the site with people who use a screen reader.', 'Automatische Tests finden nicht jedes Problem und stoppen keine Veröffentlichung. Mit Menschen, die Screenreader nutzen, haben wir noch nicht getestet.'),
    proof: [
      siteTest('tests/a11y.spec.ts', 'bütün sayfaların denetimi', 'check of every page', 'Prüfung aller Seiten'),
      { kind: 'page', page: 'accessibility', name: l('erişilebilirlik bildirimi', 'accessibility statement', 'Erklärung zur Barrierefreiheit') },
    ],
  },
  {
    id: 'core-access', topic: 'accessibility', scope: 'corecore', status: 'building',
    text: l('Testler seçilen ekranları denetler. Ciddi bir sorun bulunursa test başarısız olur.', 'Tests check selected screens. A serious problem fails the test.', 'Tests prüfen ausgewählte Ansichten. Ein ernstes Problem lässt den Test fehlschlagen.'),
    limit: l('Bütün ekranlar bu denetime henüz dahil değil.', 'Not all screens are covered yet.', 'Noch sind nicht alle Ansichten erfasst.'),
    proof: [{ repo: 'corecore-web', kind: 'test', path: 'src/shell/e2e/a11y.spec.ts', name: l('seçilen ekranların denetimi', 'check of selected screens', 'Prüfung ausgewählter Ansichten') }],
  },
  // ---------- AI ----------
  {
    id: 'ai-approval', topic: 'ai', scope: 'corecore', status: 'building',
    text: l('Yapay zekâ kayıtta yapılacak değişikliği önerir. Değişikliği bir insan onaylar.', 'AI suggests a change to a record. A person approves it.', 'KI schlägt eine Änderung an einem Datensatz vor. Ein Mensch gibt sie frei.'),
    limit: l('En riskli işler dışında öneriyi isteyen kişi kendisi onaylayabilir.', 'Except for the riskiest tasks, the person who asked may approve it.', 'Außer bei den riskantesten Aufgaben darf die anfragende Person selbst freigeben.'),
    proof: [
      coreDoc('docs/contracts.md?plain=1#L967', 'önizleme ve onay kuralı', 'preview and approval rule', 'Regel zu Vorschau und Freigabe'),
      { repo: 'corecore-web', kind: 'test', path: 'src/genui/blocks/e2e/onay-karti.spec.ts', name: l('onay ekranının testi', 'test of the approval screen', 'Test der Freigabeansicht') },
    ],
  },
  {
    id: 'ai-rights', topic: 'ai', scope: 'corecore', status: 'building',
    text: l('Yapay zekâ, kullanıcının okuyamadığı bilgiyi okuyamaz.', 'AI cannot read information that the user cannot read.', 'KI kann keine Angaben lesen, die dem Nutzer verschlossen sind.'),
    limit: l('Sistem, yapay zekâyı yanıltmak için yazılan her metni tanımayabilir.', 'The system may not recognise every text written to mislead the AI.', 'Das System erkennt möglicherweise nicht jeden Text, der die KI täuschen soll.'),
    proof: [
      coreTest('dev/tests/test_ai_field_rules.py', 'kapalı alan okunmaz', 'a closed field is not read', 'gesperrtes Feld wird nicht gelesen'),
      coreDoc('docs/contracts.md?plain=1#L966', 'kullanıcıyla aynı yetki kuralı', 'same access as the user', 'gleiche Rechte wie der Nutzer'),
    ],
  },
  {
    id: 'ai-masking', topic: 'ai', scope: 'corecore', status: 'building',
    text: l('Sistem, dış yapay zekâ hizmetine giden metinde e-posta, telefon ve kart numarasını kapatacak.', 'The system will mask email addresses, phone numbers and card numbers in text sent to an outside AI service.', 'Das System wird E-Mail-Adressen, Telefon- und Kartennummern in Texten an externe KI-Dienste verdecken.'),
    limit: l('Telefon testleri yalnız Türkiye numaralarını kapsar. Serbest metindeki kişi adları gözden kaçabilir.', 'The phone tests cover Turkish numbers only. Names in free text may be missed.', 'Die Telefontests umfassen nur türkische Nummern. Namen in freiem Text können übersehen werden.'),
    proof: [
      coreTest('dev/tests/test_ai_masking_golden.py', 'bilgi kapatma testleri', 'masking tests', 'Tests zum Verdecken von Angaben'),
      coreDoc('docs/contracts.md?plain=1#L1202', 'dış hizmete giden metin kuralı', 'rule for text sent outside', 'Regel für Texte an externe Dienste'),
    ],
  },
  // ---------- Open code ----------
  {
    id: 'open-code', topic: 'code', scope: 'all', status: 'live',
    text: l('{{corecore}}, {{idpass}} ve bu sitenin kodunu herkes okuyabilir.', 'Anyone can read the code of {{corecore}}, {{idpass}} and this website.', 'Den Code von {{corecore}}, {{idpass}} und dieser Website kann jeder lesen.'),
    limit: l('Ana lisansın adı MIT’dir. Bu lisans kodu kullanmanıza ve değiştirmenize izin verir. Bazı parçaların lisansı farklıdır.', 'The main licence is called MIT. It lets you use and change the code. Some components have a different licence.', 'Die Hauptlizenz heißt MIT. Sie erlaubt Ihnen, den Code zu nutzen und zu ändern. Für einige Bestandteile gilt eine andere Lizenz.'),
    proof: [
      { repo: 'corecore', kind: 'licence', path: 'LICENSE', name: l('{{corecore}}', '{{corecore}}', '{{corecore}}') },
      { repo: 'idpass', kind: 'licence', path: 'LICENSE', name: l('{{idpass}}', '{{idpass}}', '{{idpass}}') },
      { kind: 'page', page: 'open_source', name: l('açık kaynak', 'open source', 'Open Source') },
    ],
  },
  {
    id: 'security-txt', topic: 'code', scope: 'site', status: 'live',
    text: l('Güvenlik bildirimi adreslerini herkesin açabildiği bir dosyada yayımlıyoruz.', 'We publish the addresses for security reports in a file that anyone can open.', 'Die Adressen für Sicherheitsmeldungen stehen in einer öffentlich abrufbaren Datei.'),
    limit: l('Dosya yalnız iletişim yolunu gösterir. Yanıt süresi vermez.', 'The file shows how to reach us. It gives no response time.', 'Die Datei nennt die Meldewege. Eine Antwortfrist enthält sie nicht.'),
    proof: [
      { kind: 'file', file: '.well-known/security.txt', name: l('security.txt', 'security.txt', 'security.txt') },
      siteTest('tests/seo.spec.ts', 'dosyanın içeriği', 'contents of the file', 'Inhalt der Datei'),
    ],
  },
];

export const PRINCIPLES = [
  { id: 'consent', claim: 'consent', title: l('Önce size sorarız', 'We ask you first', 'Wir fragen Sie zuerst'), text: l('Onayınız olmadan ziyaretinizi ölçmeyiz.', 'We do not measure your visit without your consent.', 'Ohne Ihre Einwilligung messen wir Ihren Besuch nicht.') },
  { id: 'little', claim: 'no-account', title: l('Az bilgi isteriz', 'We ask for little', 'Wir fragen wenig ab'), text: l('Site üyelik istemez. Başvuru taslağınızı siz göndermeden almayız.', 'The site needs no account. We do not receive your draft application until you send it.', 'Die Website verlangt kein Konto. Ihren Entwurf erhalten wir erst, wenn Sie ihn absenden.') },
  { id: 'apart', claim: 'company-data', title: l('Şirketler birbirinden ayrılır', 'Companies are kept apart', 'Unternehmen sind getrennt'), text: l('corecore üzerinde çalışacak ürünlerde her şirket için ayrı veritabanı tasarlandı. Veritabanı, kayıtların durduğu yerdir. Ortak giriş sistemi idpass’te ayrımı yetki kuralı sağlar.', 'Products that run on corecore are designed to give each company its own database, the place where its records are kept. In idpass, the shared sign-in system, permission rules keep companies apart.', 'Produkte auf corecore sind so entworfen, dass jedes Unternehmen eine eigene Datenbank hat. Dort liegen seine Datensätze. Beim gemeinsamen Anmeldesystem idpass trennen Zugriffsregeln die Unternehmen.') },
  { id: 'human', claim: 'ai-approval', title: l('Son kararı insan verir', 'A person decides', 'Ein Mensch entscheidet'), text: l('Bu ürünlerde yapay zekâ önerir. İnsan onaylar.', 'In these products, AI suggests and a person approves.', 'In diesen Produkten macht KI Vorschläge. Ein Mensch gibt sie frei.') },
  { id: 'open', claim: 'open-code', title: l('Kod herkese açıktır', 'The code is open to everyone', 'Der Code ist für alle offen'), text: l('Sözümüzü kodu okuyarak denetleyebilirsiniz.', 'You can check what we say by reading the code.', 'Sie können unsere Aussagen im Code nachprüfen.') },
  { id: 'missing', hash: '#gaps', title: l('Eksiğimizi söyleriz', 'We say what is missing', 'Wir sagen, was fehlt'), text: l('Henüz yapılmayan işleri bu sayfada yazıyoruz.', 'This page lists what has not been done yet.', 'Diese Seite nennt auch, was noch nicht getan ist.') },
];

/** what: what happens to the data. who: who sees it. claim: the protection, its state and its evidence. */
export const JOURNEYS = [
  {
    id: 'site',
    name: l('Bu site', 'This website', 'Diese Website'),
    steps: [
      {
        id: 'open', claim: 'retention', name: l('Sayfayı açarsınız', 'You open a page', 'Sie öffnen eine Seite'),
        what: l('Sunucu IP adresinizi, saati ve açtığınız sayfayı kaydeder. Tarayıcınızın ve işletim sisteminizin bilgisini de yazar. IP adresi, internet bağlantınızın numarasıdır.', 'The server records your IP address, the time and the page, and details of your browser and operating system. An IP address is the number of your internet connection.', 'Der Server erfasst Ihre IP-Adresse, die Uhrzeit und die Seite sowie Angaben zu Browser und Betriebssystem. Die IP-Adresse ist die Nummer Ihres Internetanschlusses.'),
        where: l('Kayıt sunucuda durur. Siteyi Almanya’daki sunucumuza taşıyoruz.', 'The record stays on the server. We are moving the site to our server in Germany.', 'Die Daten liegen auf dem Server. Wir ziehen die Website auf unseren Server in Deutschland um.'),
        who: l('Kayıtları yalnız sunucuyu yöneten kişiler görür. Bugün sayfaları GitHub iletir. GitHub kendi kaydını tutar.', 'Only the people who run the server see these logs. Today GitHub delivers the pages and keeps its own logs.', 'Nur die Personen, die den Server betreiben, sehen diese Protokolle. Heute liefert GitHub die Seiten aus. GitHub führt eigene Protokolle.'),
      },
      {
        id: 'choose', claim: 'consent', name: l('Ölçüme karar verirsiniz', 'You decide on measurement', 'Sie entscheiden über die Messung'),
        what: l('Onay vermezseniz ziyaretiniz ölçülmez. Analize onay verirseniz dış hizmetler ziyaretinizi ölçer.', 'If you decline, your visit is not measured. If you agree to analytics, outside services measure it.', 'Ohne Einwilligung wird Ihr Besuch nicht gemessen. Stimmen Sie der Analyse zu, messen externe Dienste Ihren Besuch.'),
        where: l('Ölçüm bilgileri, hizmeti veren şirketlerin sunucularında durur.', 'Measurement data is kept on the servers of the companies that provide the services.', 'Messdaten liegen auf den Servern der Anbieter.'),
        who: l('Sonuçları biz görürüz. Google, Yandex ve Microsoft da bu bilgileri işler. Yalnız pazarlamaya onay verirseniz sayfa Google Tag Manager aracını yükler. O zaman Google IP adresinizi görür.', 'We see the results. Google, Yandex and Microsoft also process this data. If you agree to marketing only, the page loads Google Tag Manager. Google then sees your IP address.', 'Wir sehen die Ergebnisse. Auch Google, Yandex und Microsoft verarbeiten diese Daten. Stimmen Sie nur dem Marketing zu, lädt die Seite den Google Tag Manager. Google sieht dann Ihre IP-Adresse.'),
      },
      {
        id: 'settings', claim: 'device', name: l('Ayarlarınız sizde kalır', 'Your settings stay with you', 'Ihre Einstellungen bleiben bei Ihnen'),
        what: l('Tarayıcınız tema, onay ve dil seçiminizi hatırlar. Erişilebilirlik ayarlarınızı ve durdurduğunuz hareketi de hatırlar.', 'Your browser remembers your theme, consent and language choices. It also remembers your accessibility settings and paused motion.', 'Ihr Browser merkt sich Design, Einwilligung und Sprache. Er merkt sich auch Ihre Einstellungen zur Barrierefreiheit und angehaltene Bewegungen.'),
        where: l('Bu kayıtlar tarayıcınızda durur.', 'These entries are kept in your browser.', 'Diese Einträge liegen in Ihrem Browser.'),
        who: l('Kayıtlar cihazınızda kalır. Analize ya da pazarlamaya onay verirseniz site bu kararı o hizmete bildirir.', 'The entries stay on your device. If you agree to analytics or marketing, the site tells that service your decision.', 'Die Einträge bleiben auf Ihrem Gerät. Stimmen Sie der Analyse oder dem Marketing zu, teilt die Website Ihre Entscheidung diesem Dienst mit.'),
      },
      {
        id: 'write', claim: 'no-account', name: l('Bize yazarsınız', 'You write to us', 'Sie schreiben uns'),
        what: l('Mesajı kendi e-posta uygulamanızdan gönderirsiniz. Mesaj bu sitede saklanmaz.', 'You send the message from your own email app. It is not stored on this site.', 'Sie senden die Nachricht aus Ihrem eigenen E-Mail-Programm. Auf dieser Website wird sie nicht gespeichert.'),
        where: l('Mesaj, şirketin e-posta hesabında durur.', 'The message is kept in the company’s email account.', 'Die Nachricht liegt im E-Mail-Konto des Unternehmens.'),
        who: l('Mesajı, şirketin e-posta hesabını kullanan kişiler görür. Mesajı yalnız size yanıt vermek için kullanırız.', 'People who use the company’s email account see the message. We use it only to reply to you.', 'Die Nachricht sehen Personen, die das E-Mail-Konto des Unternehmens nutzen. Wir verwenden sie nur für die Antwort.'),
      },
      {
        id: 'backup', claim: 'site-pages', name: l('Sayfaları yedekleriz', 'We back up the pages', 'Wir sichern die Seiten'),
        what: l('Sayfaların kaynağı eski sürümleriyle birlikte GitHub’da durur. Bu kaynakta ziyaretçi kaydı yoktur.', 'The source of the pages is kept on GitHub with its earlier versions. It contains no visitor records.', 'Der Quelltext der Seiten liegt mit früheren Versionen auf GitHub. Besucherdaten enthält er nicht.'),
        where: l('Kaynak GitHub’dadır. GitHub, yazılım kodlarının saklandığı bir internet hizmetidir.', 'The source is on GitHub, an online service for storing software code.', 'Der Quelltext liegt auf GitHub, einem Onlinedienst für Softwarecode.'),
        who: l('Sayfa kaynağını herkes okuyabilir.', 'Anyone can read the source of the pages.', 'Den Quelltext der Seiten kann jeder lesen.'),
      },
      {
        id: 'delete', claim: 'log-delete', name: l('Kayıtları sileriz', 'We delete records', 'Wir löschen Daten'),
        what: l('Talebinizle ilgili mesajları en geç son mesajımızdan altı ay sonra sileriz. Sunucu, yeni kayıt dosyası açarken 90 günden eski dosyaları siler. Dosya yavaş dolarsa bir kayıt daha uzun kalabilir.', 'We delete messages about your request six months after our last message at the latest. When the server starts a new log file, it deletes files older than 90 days. If a file fills slowly, an entry can stay longer.', 'Nachrichten zu Ihrer Anfrage löschen wir spätestens sechs Monate nach unserer letzten Nachricht. Beginnt der Server eine neue Protokolldatei, löscht er Dateien, die älter als 90 Tage sind. Füllt sich eine Datei langsam, bleibt ein Eintrag länger.'),
        where: l('Mesajlar e-posta hesabımızda, ziyaret kayıtları sunucuda durur.', 'Messages are in our email account and visit records are on the server.', 'Nachrichten liegen in unserem E-Mail-Konto, Besuchsdaten auf dem Server.'),
        who: l('Mesajları e-posta hesabımızı kullanan kişiler, ziyaret kayıtlarını sunucuyu yönetenler görür.', 'People who use our email account see messages. People who run the server see visit records.', 'Nachrichten sehen Personen, die unser E-Mail-Konto nutzen. Besuchsdaten sehen Personen, die den Server verwalten.'),
      },
    ],
  },
  {
    id: 'products',
    name: l('Ürünler', 'Products', 'Produkte'),
    steps: [
      {
        id: 'sign-in', claim: 'second-factor', name: l('Kullanıcı giriş yapar', 'The user signs in', 'Der Nutzer meldet sich an'),
        what: l('{{idpass}} kullanıcının kim olduğunu doğrular. {{corecore}} bu sonuca göre kapıyı açar.', '{{idpass}} confirms who the user is. {{corecore}} then lets the user in.', '{{idpass}} prüft, wer sich anmeldet. {{corecore}} gewährt danach den Zugang.'),
        where: l('Hesap bilgileri {{idpass}} içinde durur. Ad ve e-posta adresi, şirketin {{corecore}} sitesinde de durur.', 'Account details are kept in {{idpass}}. The name and email address are also kept on the company’s {{corecore}} site.', 'Kontodaten liegen in {{idpass}}. Name und E-Mail-Adresse liegen auch auf der {{corecore}}-Site des Unternehmens.'),
        who: l('Kullanıcı kendi bilgilerini görür. Sistemi yöneten kişi de hesap bilgilerini görebilir.', 'Users see their own details. People who run the system can also see account details.', 'Nutzer sehen ihre eigenen Angaben. Auch wer das System verwaltet, kann Kontodaten sehen.'),
      },
      {
        id: 'store', claim: 'company-data', name: l('Kayıt saklanır', 'The record is stored', 'Der Datensatz wird gespeichert'),
        what: l('Örneğin satış ekibi bir müşteri ekler. Kayıt, o şirketin kendi veritabanına yazılır.', 'For example, a sales team adds a customer. The record goes into that company’s own database.', 'Ein Vertriebsteam legt zum Beispiel einen Kunden an. Der Datensatz kommt in die eigene Datenbank des Unternehmens.'),
        where: l('Kayıt şirketin veritabanında durur. Ürün henüz açık olmadığı için sunucunun ülkesini yazmıyoruz.', 'The record is kept in the company’s database. The product is not open yet, so we do not name the country of the server.', 'Der Datensatz liegt in der Datenbank des Unternehmens. Das Produkt ist noch nicht offen. Deshalb nennen wir kein Land für den Server.'),
        who: l('Kaydı, şirketin yetki verdiği kişiler görür. Sunucuyu yöneten kişi de görebilir. Tam ayrılık yalnız şirkete özel kurulum içindir.', 'People to whom the company has given access see the record. People who run the server can see it too. Full separation applies only to an installation dedicated to one company.', 'Den Datensatz sehen Personen, die das Unternehmen berechtigt hat. Auch wer den Server verwaltet, kann ihn sehen. Die volle Trennung gilt nur für eine Installation, die einem einzigen Unternehmen gehört.'),
      },
      {
        id: 'see', claim: 'roles', name: l('Yetkili kişi görür', 'Authorised people see it', 'Berechtigte sehen ihn'),
        what: l('Çalışan kaydı açmak ister. Sunucu önce çalışanın yetkisine bakar.', 'An employee tries to open the record. The server first checks that person’s access.', 'Jemand möchte den Datensatz öffnen. Der Server prüft zuerst die Berechtigung.'),
        where: l('Kayıt şirketin veritabanında kalır.', 'The record stays in the company’s database.', 'Der Datensatz bleibt in der Datenbank des Unternehmens.'),
        who: l('Kaydı, şirketin yetki verdiği kişiler görür. Sunucuyu yöneten kişi de görebilir. Destek çalışanı müşterinin onayıyla görür.', 'People to whom the company has given access see the record. People who run the server can see it too. Support staff see it with the customer’s consent.', 'Den Datensatz sehen Personen, die das Unternehmen berechtigt hat. Auch wer den Server verwaltet, kann ihn sehen. Der Support sieht ihn mit Zustimmung des Kunden.'),
      },
      {
        id: 'support', claim: 'support-consent', name: l('Destek ekibi yardım eder', 'Support helps', 'Der Support hilft'),
        what: l('Müşteri yardım ister. Destek çalışanı gerekçesini yazar ve onay bekler.', 'A customer asks for help. A support employee writes down the reason and waits for consent.', 'Ein Kunde bittet um Hilfe. Der Support nennt den Grund und wartet auf die Zustimmung.'),
        where: l('Onay ve gerekçe {{corecore}} içinde durur.', 'The consent and the reason are kept in {{corecore}}.', 'Zustimmung und Grund liegen in {{corecore}}.'),
        who: l('Onay varsa destek çalışanı siteyi görür. Onayı müşteri ekibinin sahibi verir. Süre bitince erişim kapanır.', 'With consent, the support employee sees the site. The owner of the customer’s team gives consent. Access ends when the time is up.', 'Mit Zustimmung sieht der Support die Site. Die Zustimmung erteilt der Inhaber des Kundenteams. Nach Ablauf der Zeit endet der Zugriff.'),
      },
      {
        id: 'backup', claim: 'backup-key', name: l('Yedek şifrelenir', 'The backup is encrypted', 'Die Sicherung wird verschlüsselt'),
        what: l('Yedek, kayıtların ikinci kopyasıdır. Kopya şifrelenir ve ancak doğru anahtarla açılır.', 'A backup is a second copy of the records. It is encrypted and opens only with the right key.', 'Eine Sicherung ist eine zweite Kopie der Daten. Sie ist verschlüsselt und öffnet sich nur mit dem richtigen Schlüssel.'),
        where: l('Ürün henüz açık olmadığı için yedeğin yerini yazmıyoruz.', 'The product is not open yet, so we do not name the place of the backup.', 'Das Produkt ist noch nicht offen. Deshalb nennen wir keinen Ort für die Sicherung.'),
        who: l('Yedeği, anahtara erişimi olan sistem yöneticisi açabilir.', 'A system administrator with access to the key can open the backup.', 'Die Systemadministration mit Zugriff auf den Schlüssel kann die Sicherung öffnen.'),
      },
      {
        id: 'delete', claim: 'erase', name: l('Hesap silinir', 'The account is deleted', 'Das Konto wird gelöscht'),
        what: l('Kullanıcının hesabı kapanır. Sistem bilinen alanlarda kullanıcının adını siler.', 'The user’s account closes. The system removes the name from the fields it knows.', 'Das Konto wird gesperrt. Das System entfernt den Namen aus den bekannten Feldern.'),
        where: l('Hesap {{idpass}} içindedir. İş kayıtları ve adın kopyası şirketin {{corecore}} sitesindedir.', 'The account is in {{idpass}}. Business records and the copy of the name are on the company’s {{corecore}} site.', 'Das Konto liegt in {{idpass}}. Geschäftliche Datensätze und die Kopie des Namens liegen auf der {{corecore}}-Site des Unternehmens.'),
        who: l('İş kayıtlarını şirketin yetki verdiği kişiler görmeye devam eder. Kullanıcının adı bazı metinlerde kalabilir.', 'People to whom the company has given access still see the business records. The user’s name may remain in some texts.', 'Personen, die das Unternehmen berechtigt hat, sehen die geschäftlichen Datensätze weiter. In manchen Texten kann der Name stehen bleiben.'),
      },
    ],
  },
];

export const ROLES = [
  {
    id: 'user', name: l('Kullanıcı', 'User', 'Nutzer'),
    text: l('Verinize ne olduğunu adım adım izleyin. Sonra ölçüm tercihinizi değiştirin.', 'Follow your data step by step. Then change your measurement choice.', 'Verfolgen Sie den Weg Ihrer Daten. Ändern Sie danach Ihre Wahl zur Messung.'),
    links: [
      { hash: '#journey', name: l('Verinizin yolculuğu', 'The journey of your data', 'Der Weg Ihrer Daten') },
      { page: 'privacy', name: l('Haklarınız ve başvuru yolu', 'Your rights and how to use them', 'Ihre Rechte und wie Sie sie nutzen') },
      { page: 'cookies', name: l('Çerez ayarları', 'Cookie settings', 'Cookie-Einstellungen') },
    ],
  },
  {
    id: 'customer', name: l('Müşteri şirket', 'Customer company', 'Unternehmenskunde'),
    text: l('Ürünlerin bugünkü durumuna bakın. Ardından size gereken korumayı tabloda bulun.', 'Check where the products stand today. Then find the protection you need in the table.', 'Prüfen Sie den heutigen Stand der Produkte. Suchen Sie dann den nötigen Schutz in der Tabelle.'),
    links: [
      { page: 'product_status', name: l('Ürün durumu', 'Product status', 'Produktstatus') },
      { hash: '#evidence', name: l('Kanıt tablosu', 'Evidence table', 'Tabelle der Nachweise') },
      { page: 'contact', name: l('Sorunuzu gönderin', 'Send your question', 'Frage senden') },
    ],
  },
  {
    id: 'researcher', name: l('Güvenlik araştırmacısı', 'Security researcher', 'Sicherheitsforschung'),
    text: l('Kodu inceleyin. Bir açık bulursanız herkese duyurmadan önce bize yazın.', 'Read the code. If you find a vulnerability, write to us before you publish it.', 'Lesen Sie den Code. Melden Sie uns eine Lücke, bevor Sie sie veröffentlichen.'),
    links: [
      { hash: '#report', name: l('Açık bildirimi', 'Report a vulnerability', 'Lücke melden') },
      { page: 'open_source', name: l('Kod depoları', 'Code repositories', 'Code-Repositorys') },
    ],
  },
  {
    id: 'auditor', name: l('Denetçi ya da yatırımcı', 'Auditor or investor', 'Prüfung und Investment'),
    text: l('Önce eksikleri okuyun. Ardından her iddianın kaynağını açın.', 'Read what is missing first. Then open the source of each claim.', 'Lesen Sie zuerst, was fehlt. Öffnen Sie dann die Quelle jeder Aussage.'),
    links: [
      { hash: '#gaps', name: l('Henüz olmayanlar', 'What does not exist yet', 'Was es noch nicht gibt') },
      { hash: '#evidence', name: l('Kanıt tablosu', 'Evidence table', 'Tabelle der Nachweise') },
      { page: 'impressum', name: l('Şirket bilgileri', 'Company details', 'Angaben zum Unternehmen') },
    ],
  },
];

/** What does not exist yet, and what the reader can use today instead. */
export const GAPS = [
  {
    id: 'audit', title: l('Bağımsız güvenlik denetimi', 'Independent security audit', 'Unabhängige Sicherheitsprüfung'),
    text: l('Bağımsız bir uzman ürünleri ve bu siteyi henüz denetlemedi.', 'No independent expert has audited the products or this website yet.', 'Noch hat keine unabhängige Fachperson die Produkte oder diese Website geprüft.'),
    today: l('Ürünleri ürün ekibi test ediyor. Siteyi biz test ediyoruz. Testlerin kodunu okuyabilirsiniz.', 'The product team tests the products. We test the website. You can read the code of those tests.', 'Das Produktteam testet die Produkte. Wir testen die Website. Den Code dieser Tests können Sie lesen.'),
  },
  {
    id: 'certificate', title: l('Güvenlik sertifikası', 'Security certificate', 'Sicherheitszertifikat'),
    text: l('ISO 27001 belgemiz ve SOC 2 raporumuz yok. Bunlar bilgi güvenliği için verilen belgelerdir.', 'We have no ISO 27001 certificate and no SOC 2 report. Both are documents about information security.', 'Wir haben kein Zertifikat nach ISO 27001 und keinen SOC 2 Bericht. Beides sind Nachweise zur Informationssicherheit.'),
    today: l('Bugün belge yerine tek tek kaynak gösteriyoruz.', 'Today we show individual sources instead of a certificate.', 'Heute zeigen wir statt eines Zertifikats einzelne Quellen.'),
  },
  {
    id: 'status-page', title: l('Hizmet durum sayfası', 'Service status page', 'Statusseite'),
    text: l('Hizmetlerin anlık durumunu gösteren bir sayfamız yok.', 'We have no page that shows the current state of the services.', 'Wir haben keine Seite, die den aktuellen Zustand der Dienste zeigt.'),
    today: l('Ürünler henüz kullanıma açık değil. Ürün durumu sayfası bugünkü durumu gösterir.', 'The products are not yet available. The product status page shows their current status.', 'Die Produkte sind noch nicht verfügbar. Die Seite zum Produktstatus zeigt den heutigen Stand.'),
    link: { page: 'product_status' },
  },
  {
    id: 'incidents', title: l('Olay raporu', 'Incident report', 'Vorfallbericht'),
    text: l('Yayımlanmış bir güvenlik olayı raporumuz yok.', 'We have not published a security incident report.', 'Wir haben keinen Bericht über einen Sicherheitsvorfall veröffentlicht.'),
    today: l('Bu, hiç olay yaşanmadığının kanıtı değildir.', 'This does not prove that no incident has occurred.', 'Das beweist nicht, dass es keinen Vorfall gab.'),
  },
  {
    id: 'response-time', title: l('Yanıt süresi sözü', 'Promised response time', 'Zugesagte Antwortzeit'),
    text: l('Güvenlik bildirimleri için yazılı bir yanıt süremiz yok.', 'We have no written response time for security reports.', 'Für Sicherheitsmeldungen haben wir keine schriftliche Antwortfrist.'),
    today: l('Bugün bildirimleri iki özel kanaldan alıyoruz.', 'Today we receive reports through two private channels.', 'Heute nehmen wir Meldungen über zwei vertrauliche Wege entgegen.'),
    link: { hash: '#report' },
  },
];
