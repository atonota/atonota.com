// Texts of the idpass product page: the worked example and the detailed sections.
// t(turkish, english, german) picks the language, so all three stand side by side and cannot drift apart.
// Every statement about the product rests on the public repository (site.idpass.repoUrl). The label of an item
// says how far it is: `code` works in the code, `extra` also needs a service or an account of the customer,
// `trial` has only run in a test environment, `none` is still to come. Rules for the sentences: tests/idpass.test.mjs.

/** @param {(tr: string, en: string, de: string) => string} t */
export function idpassPage(t) {
  const item = (state, title, text) => ({ state, title, text });
  const person = 'Elif';

  return {
    flow: {
      title: t('Elif telefonunu evde unuttu', 'Elif has left her phone at home', 'Elif hat ihr Telefon zu Hause vergessen'),
      story: t(
        'Elif bir muhasebe firmasında çalışır. Bugün yeni bir bilgisayarla işe başlar. Giriş kodunu üreten telefonu ise evdedir.',
        'Elif works at an accounting firm. Today she starts work on a new computer. The phone that creates her sign-in code is at home.',
        'Elif arbeitet in einer Buchhaltungsfirma. Heute beginnt sie an einem neuen Computer. Das Telefon mit ihrem Anmeldecode liegt zu Hause.',
      ),
      note: t(
        'Kişi ve olay örnektir. Bu firma ikinci adımı zorunlu tutmaz. Elif bu korumayı kendisi açmıştır.',
        'The person and the events are an example. This firm does not require the second step. Elif turned it on herself.',
        'Person und Ablauf sind ein Beispiel. Diese Firma schreibt den zweiten Schritt nicht vor. Elif hat ihn selbst eingeschaltet.',
      ),
      stops: [t('Parola', 'Password', 'Passwort'), t('İkinci adım', 'Second step', 'Zweiter Schritt'), t('Karar', 'Decision', 'Entscheidung')],
      steps: [
        {
          who: person,
          does: t('Elif e-posta adresini ve parolasını yazar.', 'Elif enters her email address and password.', 'Elif gibt ihre E-Mail-Adresse und ihr Passwort ein.'),
          screen: {
            title: t('Giriş ekranı', 'Sign-in screen', 'Anmeldeseite'),
            rows: [
              [t('E-posta ve parola', 'Email and password', 'E-Mail und Passwort'), t('Doğru', 'Correct', 'Richtig'), 'ok'],
              [t('İkinci adım', 'Second step', 'Zweiter Schritt'), t('Bekleniyor', 'Waiting', 'Steht aus'), 'wait'],
              [t('Hesap', 'Account', 'Konto'), t('Henüz açılmadı', 'Not open yet', 'Noch nicht geöffnet'), 'wait'],
            ],
          },
        },
        {
          who: 'idpass',
          does: t(
            'idpass ikinci bir kanıt ister. Elif daha önce kurtarma kodları almıştı. Bu tek kullanımlık kodlar telefonun yerini tutar.',
            'idpass asks for a second proof. Elif received recovery codes earlier. These single-use codes stand in for the phone.',
            'idpass verlangt einen zweiten Nachweis. Elif hat früher Wiederherstellungscodes erhalten. Diese Einmalcodes ersetzen das Telefon.',
          ),
          screen: {
            title: t('İkinci adım', 'Second step', 'Zweiter Schritt'),
            rows: [
              [t('Telefondaki kod', 'Code on the phone', 'Code auf dem Telefon'), t('Telefon evde', 'Phone is at home', 'Telefon liegt zu Hause'), 'stop'],
              [t('Kurtarma kodları', 'Recovery codes', 'Wiederherstellungscodes'), t('12 kod cüzdanda', '12 codes in her wallet', '12 Codes in der Geldbörse'), 'ok'],
              [t('Hesap', 'Account', 'Konto'), t('Henüz açılmadı', 'Not open yet', 'Noch nicht geöffnet'), 'wait'],
            ],
          },
        },
      ],
      choice: {
        title: t('Elif için bir yol seçin', 'Choose a way for Elif', 'Wählen Sie einen Weg für Elif'),
        hint: t('Sonuç, seçiminizin altında açılır.', 'The result opens below your choice.', 'Das Ergebnis erscheint unter Ihrer Auswahl.'),
        options: [
          {
            label: t('Kurtarma kodu yazar', 'Enters a recovery code', 'Gibt einen Wiederherstellungscode ein'),
            steps: [
              {
                who: 'idpass',
                does: t('idpass listedeki sıradaki kodu kabul eder ve hesabı açar. Bu kod bir daha çalışmaz.', 'idpass accepts the next code on the list and opens the account. This code never works again.', 'idpass nimmt den nächsten Code der Liste an und öffnet das Konto. Dieser Code funktioniert kein zweites Mal.'),
                screen: {
                  title: t('Giriş tamam', 'Signed in', 'Angemeldet'),
                  rows: [
                    [t('Kurtarma kodu', 'Recovery code', 'Wiederherstellungscode'), t('Kabul edildi', 'Accepted', 'Angenommen'), 'ok'],
                    [t('Kalan kod', 'Codes left', 'Verbleibende Codes'), '11', 'plain'],
                    [t('Hesap', 'Account', 'Konto'), t('Açık', 'Open', 'Geöffnet'), 'ok'],
                  ],
                },
              },
              {
                who: person,
                does: t('Elif yeni kodlar alır ve cüzdanına koyar. Eski kodların hepsi geçersiz olur.', 'Elif gets new codes and puts them in her wallet. All the old codes stop working.', 'Elif holt sich neue Codes und legt sie in die Geldbörse. Alle alten Codes werden ungültig.'),
                screen: {
                  title: t('Kurtarma kodları', 'Recovery codes', 'Wiederherstellungscodes'),
                  rows: [
                    [t('Yeni kod', 'New codes', 'Neue Codes'), '12', 'ok'],
                    [t('Eski kodlar', 'Old codes', 'Alte Codes'), t('Geçersiz', 'Not valid', 'Ungültig'), 'stop'],
                  ],
                },
              },
            ],
          },
          {
            label: t('Rastgele kod dener', 'Tries random codes', 'Probiert zufällige Codes'),
            steps: [
              {
                who: 'idpass',
                does: t('idpass art arda 5 yanlış koddan sonra girişi bekletir. Giriş ekranı bekleme süresini söylemez.', 'idpass pauses sign-in after 5 wrong codes in a row. The sign-in screen does not mention the waiting time.', 'idpass pausiert die Anmeldung nach 5 falschen Codes in Folge. Die Anmeldeseite nennt die Wartezeit nicht.'),
                screen: {
                  title: t('Hesabın durumu', 'State of the account', 'Zustand des Kontos'),
                  rows: [
                    [t('Yanlış kod', 'Wrong codes', 'Falsche Codes'), '5', 'stop'],
                    [t('Bekleme süresi', 'Waiting time', 'Wartezeit'), t('5 dakika', '5 minutes', '5 Minuten'), 'wait'],
                    [t('Hesap', 'Account', 'Konto'), t('Kalıcı olarak kapanmadı', 'Not closed for good', 'Nicht dauerhaft gesperrt'), 'ok'],
                  ],
                },
              },
              {
                who: person,
                does: t('Elif süre dolunca cüzdanındaki kurtarma kodunu yazar. Hesabına biraz geç girer.', 'Elif enters a recovery code from her wallet once the time is up. She gets in a little late.', 'Elif gibt nach Ablauf der Zeit einen Wiederherstellungscode ein. Sie kommt etwas später in ihr Konto.'),
                screen: {
                  title: t('Giriş tamam', 'Signed in', 'Angemeldet'),
                  rows: [
                    [t('Kurtarma kodu', 'Recovery code', 'Wiederherstellungscode'), t('Kabul edildi', 'Accepted', 'Angenommen'), 'ok'],
                    [t('Hesap', 'Account', 'Konto'), t('Açık', 'Open', 'Geöffnet'), 'ok'],
                  ],
                },
              },
            ],
          },
        ],
      },
    },

    labels: {
      title: t('Etiketlerin anlamı', 'What the labels mean', 'Bedeutung der Kennzeichen'),
      text: t('Her özelliğin yanında bugünkü durumu yazar.', 'Each feature carries a label with its current state.', 'Jede Funktion trägt ein Kennzeichen mit ihrem heutigen Stand.'),
      items: [
        { id: 'code', label: t('Kodda var', 'In the code', 'Im Code'), text: t('Özellik yazıldı. Ürün canlı kullanıma henüz açılmadı.', 'The feature is written. The product is not open for live use yet.', 'Die Funktion ist geschrieben. Das Produkt ist noch nicht für den produktiven Einsatz freigegeben.') },
        { id: 'extra', label: t('Ek hizmet ister', 'Needs a service', 'Braucht einen Dienst'), text: t('Kodu var. Kurumun ayrıca bir hizmet ya da hesap bağlaması gerekir.', 'The code exists. The organisation also has to connect a service or an account.', 'Der Code ist da. Die Organisation muss zusätzlich einen Dienst oder ein Konto verbinden.') },
        { id: 'trial', label: t('Denemede', 'In testing', 'Im Test'), text: t('Yalnız deneme ortamında çalıştı.', 'It has only run in a test environment.', 'Sie lief bisher nur in einer Testumgebung.') },
        { id: 'none', label: t('Henüz yok', 'Not available yet', 'Noch nicht vorhanden'), text: t('Bu özellik henüz kullanılamıyor.', 'This feature cannot be used yet.', 'Diese Funktion ist noch nicht nutzbar.') },
      ],
    },

    sections: [
      {
        id: 'people',
        title: t('Kullanacak kişiler', 'Who it is for', 'Für wen es gedacht ist'),
        lead: t(
          'Bir kurumda çalışanlar her gün birkaç uygulama açar. idpass bu uygulamalara tek hesapla girilmesi için geliştiriliyor.',
          'People in an organisation open several applications every day. idpass is being built so that one account opens them all.',
          'In einer Organisation öffnen Menschen täglich mehrere Anwendungen. idpass wird entwickelt, damit dafür ein Konto genügt.',
        ),
        items: [
          item(null, t('Çalışan', 'Employee', 'Beschäftigte'), t('Tek hesapla birkaç uygulamaya girer. Her uygulama için ayrı parola tutmaz.', 'Signs in to several applications with one account. There is no separate password for each one.', 'Beschäftigte melden sich mit einem Konto bei mehreren Anwendungen an. Ein eigenes Passwort je Anwendung entfällt.')),
          item(null, t('Kurum yöneticisi', 'Administrator of an organisation', 'Administration einer Organisation'), t('Kendi kurumunun giriş bağlantılarını açar ya da kapatır. Yetkisi belli bir süre için geçerlidir.', 'Turns the sign-in connections of the organisation on or off. This right is valid for a limited time.', 'Sie schaltet die Anmeldewege der eigenen Organisation ein oder aus. Ihr Recht gilt für eine begrenzte Zeit.')),
          item(null, t('Yazılım ekibi', 'Software team', 'Softwareteam'), t('Giriş ve hesap kurtarma ekranlarını baştan yazmaz. Uygulamasını hazır pakete bağlar.', 'Does not write sign-in and recovery screens from scratch. Connects its application to a ready package.', 'Es schreibt Anmeldung und Wiederherstellung nicht neu. Es verbindet seine Anwendung mit einem fertigen Paket.')),
        ],
      },
      {
        id: 'sign-in',
        title: t('Giriş ve kayıt yolları', 'Ways to sign in and register', 'Wege zu Anmeldung und Registrierung'),
        lead: t(
          'Kişi adını, soyadını ve e-posta adresini yazarak hesap açar. Sonra e-posta adresini onaylar.',
          'People register with their first name, last name and email address. Then they confirm the address.',
          'Wer ein Konto anlegt, nennt Vornamen, Nachnamen und E-Mail-Adresse. Danach bestätigt die Person ihre Adresse.',
        ),
        items: [
          item('code', t('E-posta ve parola', 'Email and password', 'E-Mail und Passwort'), t('Parola en az 12 karakter olur. Onay bağlantısı 15 dakika geçerlidir.', 'The password has at least 12 characters. The confirmation link is valid for 15 minutes.', 'Das Passwort hat mindestens 12 Zeichen. Der Bestätigungslink gilt 15 Minuten.')),
          item('code', t('Geçiş anahtarı', 'Passkey', 'Passkey'), t('Kişi parola yazmaz. Telefonunun ya da bilgisayarının ekran kilidiyle girer.', 'No password is typed. The screen lock of the phone or computer is enough.', 'Niemand tippt ein Passwort. Es genügt die Bildschirmsperre von Telefon oder Computer.')),
          item('extra', t('Google ve Apple hesabı', 'Google and Apple accounts', 'Konten von Google und Apple'), t('Kurum bu şirketlerden kendi bağlantı bilgisini alır. idpass yalnız e-posta aynı diye iki hesabı birleştirmez.', 'The organisation gets its own connection details from these companies. A matching email alone never merges two accounts.', 'Die Organisation holt ihre eigenen Verbindungsdaten bei diesen Firmen. Eine gleiche E-Mail-Adresse allein verbindet nie zwei Konten.')),
          item('extra', t('E-postaya gelen giriş bağlantısı', 'Sign-in link by email', 'Anmeldelink per E-Mail'), t('idpass tarafındaki parça yazıldı. Kimlik sunucusu, hesapları tutan ana programdır. Onun da bu yolu desteklemesi gerekir.', 'The idpass part is written. The identity server is the main program that keeps the accounts. It also has to support this way.', 'Der Teil von idpass ist geschrieben. Der Identitätsserver ist das Hauptprogramm, das die Konten führt. Auch er muss diesen Weg unterstützen.')),
        ],
      },
      {
        id: 'recovery',
        title: t('Hesap kurtarma', 'Account recovery', 'Konto wiederherstellen'),
        lead: t(
          'Parolasını unutan ya da telefonunu kaybeden kişi hesabına yeniden girebilmelidir.',
          'Passwords are forgotten and phones are lost. People still need a way back into their account.',
          'Wer das Passwort vergisst oder das Telefon verliert, braucht einen Weg zurück ins Konto.',
        ),
        items: [
          item('code', t('Unutulan parola', 'Forgotten password', 'Vergessenes Passwort'), t('Kişi e-postasına bir bağlantı ister. Bağlantı 15 dakika geçerlidir ve yalnız bir kez çalışır.', 'The person asks for a link by email. It is valid for 15 minutes and works only once.', 'Die Person fordert einen Link per E-Mail an. Er gilt 15 Minuten und funktioniert nur einmal.')),
          item('code', t('Kurtarma kodları', 'Recovery codes', 'Wiederherstellungscodes'), t('Kişi 12 kod alır ve güvenli bir yerde saklar. Yeni kodlar eski kodları geçersiz yapar.', 'The person receives 12 codes and keeps them in a safe place. New codes cancel the old ones.', 'Die Person erhält 12 Codes und verwahrt sie sicher. Neue Codes machen die alten ungültig.')),
          item('code', t('Açık girişlerin kapanması', 'Open sign-ins end', 'Offene Anmeldungen enden'), t('Parola sıfırlanınca kişi açık kaldığı bütün cihazlardan çıkar.', 'When the password is reset, the person is signed out on every device.', 'Nach dem Zurücksetzen des Passworts wird die Person auf allen Geräten abgemeldet.')),
          item('code', t('Herkese aynı yanıt', 'The same reply for everyone', 'Dieselbe Antwort für alle'), t('Kurtarma ekranı, yazılan adresin kayıtlı olup olmadığını söylemez.', 'The recovery screen does not reveal whether an address is registered.', 'Die Seite zur Wiederherstellung verrät nicht, ob eine Adresse registriert ist.')),
        ],
      },
      {
        id: 'second-step',
        title: t('İkinci adım doğrulama', 'Second-step verification', 'Bestätigung in zwei Schritten'),
        lead: t(
          'İkinci adım, paroladan sonra istenen ek kanıttır. Parolayı öğrenen biri bu kanıt olmadan giremez.',
          'The second step is an extra proof after the password. Knowing the password alone is then not enough.',
          'Der zweite Schritt ist ein zusätzlicher Nachweis nach dem Passwort. Das Passwort allein reicht dann nicht aus.',
        ),
        items: [
          item('code', t('Doğrulama uygulaması', 'Authenticator app', 'Authentifizierungs-App'), t('Telefondaki uygulama 6 haneli bir kod üretir. Kod 30 saniyede bir değişir.', 'An app on the phone creates a code with 6 digits. The code changes every 30 seconds.', 'Eine App auf dem Telefon erzeugt einen Code mit 6 Ziffern. Er wechselt alle 30 Sekunden.')),
          item('code', t('Zorunlu ikinci adım', 'Mandatory second step', 'Verpflichtender zweiter Schritt'), t('idpass ürününü kuran ekip bu adımı seçtiği kurumların üyeleri için zorunlu yapabilir. Sistem yöneticisi için adım her zaman zorunludur.', 'The team that installs idpass can require this step from members of chosen organisations. System administrators always need it.', 'Das Team, das idpass installiert, kann den Schritt für gewählte Organisationen vorschreiben. Für die Systemadministration ist er immer Pflicht.')),
          item('code', t('Kurtarma kodunun sınırı', 'Limit of recovery codes', 'Grenze der Wiederherstellungscodes'), t('İkinci adım zorunluysa kurtarma kodu kabul edilmez. Kişinin doğrulama uygulamasındaki kodu yazması gerekir.', 'Where the second step is mandatory, recovery codes are not accepted. The code from the authenticator app is needed.', 'Ist der zweite Schritt Pflicht, gelten Wiederherstellungscodes nicht. Nötig ist der Code aus der Authentifizierungs-App.')),
          item('code', t('Yanlış deneme sınırı', 'Limit on wrong attempts', 'Grenze für Fehlversuche'), t('Art arda 5 yanlış denemeden sonra giriş 5 dakika bekler. Bekleme en çok 15 dakikaya çıkar.', 'After 5 wrong attempts in a row, sign-in pauses for 5 minutes. The pause grows to 15 minutes at most.', 'Nach 5 Fehlversuchen in Folge pausiert die Anmeldung 5 Minuten. Die Pause steigt auf höchstens 15 Minuten.')),
        ],
      },
      {
        id: 'devices',
        title: t('Cihazlar ve oturumlar', 'Devices and sessions', 'Geräte und Sitzungen'),
        lead: t(
          'Oturum, kişinin girişinden çıkışına kadar geçen süredir. Kişi kendi oturumlarını tek ekranda görür.',
          'A session lasts from signing in to signing out. People see all their own sessions on one screen.',
          'Eine Sitzung reicht von der Anmeldung bis zur Abmeldung. Jede Person sieht ihre Sitzungen auf einer Seite.',
        ),
        items: [
          item('code', t('Cihaz listesi', 'List of devices', 'Geräteliste'), t('Kişi tek bir cihazın oturumunu kapatabilir. Bütün cihazlardan birlikte de çıkabilir.', 'A person can sign out one device. Signing out of all devices at once is also possible.', 'Eine Person kann ein einzelnes Gerät abmelden. Auch alle Geräte zugleich lassen sich abmelden.')),
          item('code', t('Ortak çıkış', 'Shared sign-out', 'Gemeinsame Abmeldung'), t('Kişi bir uygulamadan çıkınca bağlı uygulamalara haber gider. Onlar da oturumu kapatır.', 'Signing out of one application notifies the connected ones. They close the session too.', 'Die Abmeldung in einer Anwendung wird den verbundenen gemeldet. Auch sie beenden die Sitzung.')),
          item('code', t('İşlem yapılmayan oturum', 'Idle session', 'Inaktive Sitzung'), t('5 dakika işlem yapılmazsa oturum kapanır.', 'A session closes after 5 minutes without activity.', 'Nach 5 Minuten ohne Aktivität endet die Sitzung.')),
          item('extra', t('Yeni cihaz uyarısı', 'New device alert', 'Hinweis auf ein neues Gerät'), t('Tanınmayan bir cihazdan girilince kişiye haber verilir. Kurum bu kayıtlar için bir veri deposu bağlar.', 'The person is told about a sign-in from an unknown device. The organisation connects a store for these records.', 'Die Person erfährt von einer Anmeldung mit unbekanntem Gerät. Die Organisation bindet dafür einen Datenspeicher an.')),
        ],
      },
      {
        id: 'organisation',
        title: t('Kurum girişi ve alan adı', 'Company sign-in and domain', 'Firmenanmeldung und Domain'),
        lead: t(
          'Birçok kurum çalışan hesaplarını kendi sisteminde tutar. idpass bu sistemle konuşacak biçimde hazırlanıyor.',
          'Many organisations keep staff accounts in a system of their own. idpass is being prepared to work with it.',
          'Viele Organisationen führen Konten ihrer Beschäftigten im eigenen System. idpass wird auf die Zusammenarbeit damit vorbereitet.',
        ),
        items: [
          item('extra', t('Microsoft Entra ve SAML', 'Microsoft Entra and SAML', 'Microsoft Entra und SAML'), t('Çalışan, iş yerindeki hesabıyla girer. Kişisel Microsoft hesabı bu yolda geçmez. SAML, iki sistemin giriş bilgisini paylaştığı ortak bir yöntemdir.', 'Employees use their work account. A personal Microsoft account does not work here. SAML is a common way for two systems to share a sign-in.', 'Beschäftigte nutzen ihr Firmenkonto. Ein privates Microsoft-Konto gilt hier nicht. SAML ist ein verbreiteter Weg, eine Anmeldung zwischen Systemen weiterzugeben.')),
          item('extra', t('LDAP dizini', 'LDAP directory', 'LDAP-Verzeichnis'), t('LDAP dizini, çalışan hesaplarının listesidir. Bağlantı kapalı gelir ve kurum isterse açar.', 'An LDAP directory is a list of staff accounts. The connection is off until the organisation turns it on.', 'Ein LDAP-Verzeichnis ist eine Liste der Firmenkonten. Die Verbindung bleibt aus, bis die Organisation sie einschaltet.')),
          item('extra', t('Kuruma özel giriş adresi', 'Sign-in address of your own', 'Eigene Anmeldeadresse'), t('Kurum, kendi alan adıyla bir giriş adresi isteyebilir. Alan adının ayarlarına özel bir kayıt ekleyerek sahipliğini gösterir. Bu özellik marka paketine bağlıdır.', 'An organisation can ask for a sign-in address on its own domain. A special entry in the domain settings proves ownership. This feature depends on the branding package.', 'Eine Organisation kann eine Anmeldeadresse unter eigener Domain beantragen. Ein besonderer Eintrag bei der Domain belegt den Besitz. Diese Funktion hängt vom Markenpaket ab.')),
          item('extra', t('Ayrılan çalışan', 'When an employee leaves', 'Austritt'), t('Kurumun sistemi, hesabın kapandığını idpass ürününe bildirebilir. Kişinin kurum girişi de kapanır.', 'The system of the organisation can report a closed account to idpass. The company sign-in then closes too.', 'Das System der Organisation kann idpass ein geschlossenes Konto melden. Dann endet auch der Firmenzugang.')),
        ],
      },
      {
        id: 'roles',
        title: t('Roller ve gruplar', 'Roles and groups', 'Rollen und Gruppen'),
        lead: t(
          'Rol, kişinin kurumdaki görevini anlatır. Muhasebeci ve yönetici birer rol örneğidir.',
          'A role describes the job a person does. Accountant and manager are two examples.',
          'Eine Rolle beschreibt die Aufgabe einer Person. Buchhaltung und Leitung sind zwei Beispiele.',
        ),
        items: [
          item('code', t('Gruptan gelen rol', 'Role from a group', 'Rolle aus einer Gruppe'), t('Uygulamayı kuran ekip, hangi grubun hangi rolü vereceğini yazar. Listede olmayan eşleşme uygulamaya gitmez.', 'The team that sets up the application lists which group grants which role. Anything else does not reach the application.', 'Das Team der Anwendung legt fest, welche Gruppe welche Rolle vergibt. Eine andere Zuordnung erreicht die Anwendung nicht.')),
          item('code', t('Süreli yönetici yetkisi', 'Administrator for a limited time', 'Befristete Administration'), t('Kurum yöneticisinin yetkisinin bir bitiş zamanı vardır. Süre dolunca yetki çalışmaz.', 'The right of an organisation administrator has an end time. After that it no longer works.', 'Das Recht zur Administration einer Organisation hat ein Ende. Danach gilt es nicht mehr.')),
          item('code', t('Yalnız kendi kurumu', 'Own organisation only', 'Nur die eigene Organisation'), t('Kurum yöneticisi yalnız kendi kurumunun giriş bağlantılarını yönetir.', 'An administrator manages only the sign-in connections of their own organisation.', 'Die Administration verwaltet nur die Anmeldewege der eigenen Organisation.')),
        ],
      },
      {
        id: 'deletion',
        title: t('Hesap silme ve veri saklama', 'Deletion and data retention', 'Löschung und Aufbewahrung'),
        lead: t(
          'Kişi kendi verisini alabilir ve hesabının silinmesini isteyebilir.',
          'People can take their own data with them. They can also ask for their account to be deleted.',
          'Jede Person kann ihre Daten mitnehmen und die Löschung ihres Kontos verlangen.',
        ),
        items: [
          item('code', t('Veriyi indirme', 'Download of the data', 'Daten herunterladen'), t('Kişi verisini JSON dosyası olarak indirir. JSON, başka programların da okuduğu bir metin biçimidir.', 'The data comes as a JSON file. JSON is a text format that other programs can read.', 'Die Daten kommen als JSON-Datei. JSON ist ein Textformat, das auch andere Programme lesen.')),
          item('code', t('Silme isteği', 'Request for deletion', 'Löschantrag'), t('Kişi kimliğini yeniden doğrular ve istek verir. Kurumun belirlediği süre içinde isteğinden vazgeçebilir.', 'The person proves their identity again and sends a request. They can withdraw within the time set by the organisation.', 'Die Person weist sich erneut aus und stellt den Antrag. Innerhalb der Frist der Organisation kann sie ihn zurückziehen.')),
          item('extra', t('Hesabın silinmesi', 'Deleting the account', 'Löschen des Kontos'), t('İstek tek başına hesabı silmez. Kurum isteği onaylar ve vazgeçme süresi dolar. Hesap bundan sonra silinir. Onay adımını kurum kendi sisteminde kurar.', 'The request alone does not delete the account. The organisation approves it and the time to withdraw ends. Only then is the account deleted. The organisation sets up the approval in its own system.', 'Der Antrag allein löscht das Konto nicht. Die Organisation stimmt zu und die Frist zum Zurückziehen endet. Erst dann wird das Konto gelöscht. Die Zustimmung richtet die Organisation im eigenen System ein.')),
          item('code', t('Koruma kararı', 'Hold on a record', 'Löschsperre'), t('Saklanması gereken bir hesap varsa silme durur. Kurum bu kararı hesaba işler.', 'Deletion stops when an account has to be kept. The organisation marks this on the account.', 'Muss ein Konto erhalten bleiben, stoppt die Löschung. Die Organisation vermerkt das am Konto.')),
          item('code', t('Giriş kayıtlarının süresi', 'Time limit for sign-in records', 'Frist für Anmeldeprotokolle'), t('Hazır ayarda giriş kayıtları yaklaşık 25 ay sonra silinir.', 'In the default setting, sign-in records are deleted after about 25 months.', 'In der Grundeinstellung werden Anmeldeprotokolle nach etwa 25 Monaten gelöscht.')),
        ],
      },
      {
        id: 'records',
        title: t('Kayıt izleme', 'Activity records', 'Protokolle'),
        lead: t(
          'Kayıtlar, hesapta ne zaman ne olduğunu sonradan görmeyi sağlar.',
          'Records show later what happened in an account and when.',
          'Protokolle zeigen später, was wann in einem Konto geschehen ist.',
        ),
        items: [
          item('code', t('Kişinin giriş geçmişi', 'Personal sign-in history', 'Eigener Anmeldeverlauf'), t('Kişi giriş zamanını ve cihazın kısa adını görür.', 'People see the time of each sign-in and a short device name.', 'Jede Person sieht den Zeitpunkt und einen kurzen Gerätenamen.')),
          item('extra', t('Kurum sistemine aktarım', 'Transfer to the organisation', 'Weitergabe an die Organisation'), t('Kurum seçtiği olayların özetini kendi sistemine alır. Özette parola, kod ve kullanıcı adı bulunmaz.', 'The organisation receives a summary of the events it selects. It holds no password, code or user name.', 'Die Organisation erhält eine Übersicht der gewählten Ereignisse. Passwort, Code und Benutzername fehlen darin.')),
          item('extra', t('Ayar değişiklikleri', 'Changes to settings', 'Änderungen an Einstellungen'), t('Giriş ayarını hangi yöneticinin değiştirdiği kayda geçer. Gizli değerler kayıtta görünmez. Kurum bu kayıtlar için bir veri deposu bağlar.', 'The record names the administrator who changed a sign-in setting. Secret values never appear in it. The organisation connects a store for these records.', 'Das Protokoll nennt, wer eine Anmeldeeinstellung geändert hat. Geheime Werte erscheinen dort nicht. Die Organisation bindet dafür einen Datenspeicher an.')),
        ],
      },
      {
        id: 'backup',
        title: t('Yedek ve güncelleme', 'Backup and updates', 'Sicherung und Aktualisierung'),
        lead: t(
          'Giriş durursa bağlı uygulamalara da girilemez. Bu yüzden arıza durumları deneme ortamında sınanıyor.',
          'If sign-in stops, nobody can open the connected applications. That is why failures are rehearsed in a test environment.',
          'Fällt die Anmeldung aus, sind auch verbundene Anwendungen nicht erreichbar. Deshalb werden Ausfälle in einer Testumgebung geprobt.',
        ),
        items: [
          item('trial', t('Yedekten dönüş', 'Restore from a backup', 'Wiederherstellung aus der Sicherung'), t('Deneme, şifreli yedeği ayrı bir sunucuda açar. Sonra örnek bir hesapla giriş yapar.', 'The test opens an encrypted backup on a separate server. Then it signs in with a sample account.', 'Der Test öffnet eine verschlüsselte Sicherung auf einem getrennten Server. Danach meldet er ein Beispielkonto an.')),
          item('trial', t('Sunucunun durması', 'Loss of a server', 'Ausfall eines Servers'), t('İki sunucudan biri kapatılır. Deneme, açık oturumun öteki sunucuda sürdüğünü denetler.', 'One of two servers is switched off. The test checks that the session continues on the other.', 'Einer von zwei Servern wird abgeschaltet. Der Test prüft, ob die Sitzung auf dem anderen weiterläuft.')),
          item('trial', t('Sürüm geçişi', 'Move to a new version', 'Wechsel der Version'), t('Sunucular sırayla yenilenir. Deneme bu sırada girişin sürüp sürmediğini ölçer.', 'The servers are updated one after the other. Meanwhile the test measures whether sign-in keeps working.', 'Die Server werden nacheinander aktualisiert. Der Test misst dabei, ob die Anmeldung weiter funktioniert.')),
        ],
        note: t('Düzenli yedeği idpass ürününü kuran kurum planlar.', 'The organisation that installs idpass plans its regular backups.', 'Regelmäßige Sicherungen plant die Organisation, die idpass installiert.'),
      },
      {
        id: 'developers',
        title: t('Geliştiriciler için bağlama örneği', 'Connection example for developers', 'Anbindung für Entwicklungsteams'),
        lead: t(
          'Uygulama, giriş sonucunu OpenID Connect ile alır. OpenID Connect, girişi uygulamaya bildiren ortak bir yöntemdir.',
          'The application receives the result through OpenID Connect. This is a common standard for reporting a sign-in to an application.',
          'Die Anwendung erhält das Ergebnis über OpenID Connect. Dieser verbreitete Standard meldet einer Anwendung die Anmeldung.',
        ),
        steps: [
          t('Paketi GitHub sürüm sayfasından indirin.', 'Download the package from the release page on GitHub.', 'Laden Sie das Paket von der Versionsseite auf GitHub herunter.'),
          t('Paketi, belgelerdeki bağlantı parçasıyla birlikte projenize kurun.', 'Install the package in your project, together with the connector named in the documentation.', 'Installieren Sie das Paket zusammen mit dem Verbindungsbaustein aus der Dokumentation.'),
          t('Sunucu adresini ve uygulamanızın adını bağlantı parçasına yazın.', 'Enter the server address and the name of your application in the connector.', 'Tragen Sie Serveradresse und Namen Ihrer Anwendung im Verbindungsbaustein ein.'),
        ],
        code: true,
        note: t(
          'Örnek kısaltılmıştır. Bağlantı parçasının kurulumu depodaki belgelerde yazar. Depoda React, Vue, Flutter, Swift, Java, Django ve Laravel örnekleri de vardır.',
          'The example is shortened. The documentation in the repository shows how to set up the connector. The repository also has examples for React, Vue, Flutter, Swift, Java, Django and Laravel.',
          'Das Beispiel ist gekürzt. Die Dokumentation im Repository beschreibt die Einrichtung des Verbindungsbausteins. Beispiele gibt es auch für React, Vue, Flutter, Swift, Java, Django und Laravel.',
        ),
      },
      {
        id: 'licence',
        title: t('Açık kaynak lisansı', 'Open-source licence', 'Open-Source-Lizenz'),
        lead: t(
          'idpass kodu MIT lisansıyla açıktır. Kodu kullanabilir, değiştirebilir ve dağıtabilirsiniz. Kopyalarda lisans metnini korumanız gerekir.',
          'The idpass code is open under the MIT licence. You may use, change and share it. Copies have to keep the licence text.',
          'Der Code von idpass steht unter der MIT-Lizenz. Sie dürfen ihn nutzen, ändern und weitergeben. Kopien müssen den Lizenztext behalten.',
        ),
        note: t(
          'idpass, hazır bir açık kaynak kimlik sunucusunun üzerinde çalışır. O sunucu kendi lisansını korur.',
          'idpass runs on top of an existing open-source identity server. That server keeps its own licence.',
          'idpass läuft auf einem bestehenden quelloffenen Identitätsserver. Dieser behält seine eigene Lizenz.',
        ),
        links: true,
      },
      {
        id: 'status',
        title: t('Bugünkü durum', 'Current status', 'Heutiger Stand'),
        // The sentence of src/product-status.json stands above this list.
        stage: true,
        items: [
          item(null, t('İlk paket yayımlandı', 'First package published', 'Erstes Paket veröffentlicht'), t('0.1.0 sürümü 25 Aralık 2026 Cuma günü GitHub üzerinde yayımlandı.', 'Version 0.1.0 was published on GitHub on Friday, 25 December 2026.', 'Version 0.1.0 erschien am Freitag, 25. Dezember 2026, auf GitHub.')),
          item('none', t('Masaüstü girişinin denemesi', 'Trial of desktop sign-in', 'Test der Desktop-Anmeldung'), t('Masaüstü uygulamasından giriş kodu yazıldı. Gerçek kimlik sunucusuyla denemesi henüz yapılmadı.', 'The code for signing in from desktop applications is written. It has not been tried with a real identity server.', 'Der Code für die Anmeldung aus Desktop-Programmen ist geschrieben. Der Versuch mit einem echten Identitätsserver steht noch aus.')),
          item('extra', t('Telefon numarası onayı', 'Phone number check', 'Prüfung der Telefonnummer'), t('Kişi 6 haneli kodla numarasını onaylar. Kod 5 dakika geçerlidir ve giriş yerine geçmez.', 'People confirm their number with a code of 6 digits. It is valid for 5 minutes and does not replace signing in.', 'Ein Code mit 6 Ziffern bestätigt die Nummer. Er gilt 5 Minuten und ersetzt keine Anmeldung.')),
          item('trial', t('Kurum paneli', 'Panel for organisations', 'Bereich für Organisationen'), t('Panel yalnız denemelerde kuruldu. Müşteriler panele henüz giremez.', 'The panel has only been set up for tests. Customers cannot use it yet.', 'Der Bereich wurde nur für Tests eingerichtet. Kunden können ihn noch nicht nutzen.')),
          item('none', t('Almanca giriş ekranı', 'Sign-in screens in German', 'Deutsche Anmeldeseiten'), t('Giriş ekranları Türkçe, İngilizce ve Arapçadır. Almanca henüz yoktur.', 'The sign-in screens are in Turkish, English and Arabic. German is not available yet.', 'Die Anmeldeseiten gibt es auf Türkisch, Englisch und Arabisch. Deutsch fehlt noch.')),
        ],
      },
      {
        id: 'limits',
        title: t('Kapsam dışında kalanlar', 'Outside its scope', 'Was nicht dazugehört'),
        lead: t(
          'Bu işleri idpass değil, uygulama ya da kurum yapar.',
          'The application or the organisation takes care of these tasks.',
          'Diese Aufgaben übernimmt die Anwendung oder die Organisation.',
        ),
        items: [
          item(null, t('Uygulama içindeki yetki', 'Permissions inside an application', 'Rechte innerhalb einer Anwendung'), t('Kişinin hangi kaydı görebileceğine uygulama karar verir.', 'The application decides which records a person may see.', 'Die Anwendung entscheidet, welche Daten eine Person sehen darf.')),
          item(null, t('Mesaj gönderimi', 'Sending messages', 'Versand von Nachrichten'), t('Kurum, e-posta ve kısa mesaj hizmetini kendisi sağlar.', 'The organisation provides its own email and text message services.', 'Die Organisation stellt die Dienste für E-Mail und SMS selbst.')),
          item(null, t('Dış hesapların silinmesi', 'Deleting outside accounts', 'Löschen fremder Konten'), t('idpass hesabı silinince Google ya da Apple hesabı olduğu gibi kalır.', 'Deleting an idpass account leaves a Google or Apple account as it is.', 'Wird ein idpass-Konto gelöscht, bleibt ein Google- oder Apple-Konto bestehen.')),
          item(null, t('Çocuklara yönelik hizmetler', 'Services for children', 'Angebote für Kinder'), t('idpass kurumlar için geliştiriliyor. Çocuklara yönelik hizmetler için hazırlanmıyor.', 'idpass is being built for organisations. It is not intended for services aimed at children.', 'idpass wird für Organisationen entwickelt. Für Angebote an Kinder ist es nicht gedacht.')),
        ],
      },
    ],
  };
}
