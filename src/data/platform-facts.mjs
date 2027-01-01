/**
 * The comparison rows of the two platform products. They have no product workflow, so the rows are
 * short sentences taken from their records in src/content/portfolio. Change both together.
 * `who` and `features` hold [name, text] pairs; the product summary and its area come from the record.
 */
export const platformFacts = {
  corecore: {
    'tr-TR': {
      who: [['Şirket yöneticisi', 'Şirketinin üyelerini ve yetkilerini kendisi yönetir.'], ['İki şirketle çalışan kişi', 'Her şirkette yalnız o şirketin verdiği yetkiyi kullanır.']],
      before: ['İki şirketin kayıtları aynı veritabanında durabiliyor.', 'Şirket, üye eklemek için yazılım firmasını bekleyebiliyor.'],
      after: ['Her şirketin kayıtları ayrı bir veritabanında duracak.', 'Şirket yöneticisi üyeleri kendisi ekleyecek.'],
      features: [['Ayrı veri', 'Her şirketin sitesi ve veritabanı ayrı olacak. Tam ayrılık için şirketin kendi kurulumu gerekir.'], ['Şirkete özel yetki', 'Her şirket üyelerini ve yetkilerini kendisi yönetecek.'], ['Yetki kontrolü', 'Sistem, kişinin seçtiği şirketteki yetkisini kontrol edecek.']],
      limits: ['Birkaç şirket aynı kurulumu paylaşırsa verileri tam ayrılmaz. Tam ayrılık için şirketin kendi kurulumu gerekir. Bunu gerçek sunucuda henüz denemedik.', 'corecore kişinin kimliğini doğrulamaz. Bu işi idpass yapar.'],
      example: ['Bir yönetici iki şirkete danışmanlık verir. İlk şirkette izin taleplerini onaylar. İkinci şirkette yalnız kendi talebini görür.'],
    },
    'en-GB': {
      who: [['Company administrator', 'Manages the members and permissions of their own company.'], ['Person working with two companies', 'Uses only the permissions that each company has given.']],
      before: ['The records of two companies may sit in the same database.', 'A company may have to wait for the software provider to add a member.'],
      after: ['Each company’s records will be kept in a separate database.', 'The company administrator will add members directly.'],
      features: [['Separate data', 'Each company will have its own site and database. Full separation needs its own installation.'], ['Permissions for each company', 'Each company will manage its own members and permissions.'], ['Permission check', 'The system will check what the person may do in the selected company.']],
      limits: ['If several companies share one installation, their data is not fully separate. Full separation needs an installation of the company’s own. We have not tested it on a real server yet.', 'corecore does not verify who the person is. idpass does that.'],
      example: ['A manager advises two companies. At the first she approves leave requests. At the second she sees only her own request.'],
    },
    'de-DE': {
      who: [['Unternehmensverwaltung', 'Verwaltet Mitglieder und Rechte des eigenen Unternehmens selbst.'], ['Person, die für zwei Unternehmen arbeitet', 'Nutzt nur die Rechte, die das jeweilige Unternehmen vergeben hat.']],
      before: ['Die Daten zweier Unternehmen können in derselben Datenbank liegen.', 'Für neue Mitglieder muss ein Unternehmen vielleicht auf den Softwareanbieter warten.'],
      after: ['Die Daten jedes Unternehmens sollen in einer eigenen Datenbank liegen.', 'Die Unternehmensverwaltung soll Mitglieder selbst hinzufügen.'],
      features: [['Getrennte Daten', 'Jedes Unternehmen soll eine eigene Website und Datenbank haben. Für die volle Trennung braucht es eine eigene Installation.'], ['Rechte je Unternehmen', 'Jedes Unternehmen soll seine Mitglieder und Rechte selbst verwalten.'], ['Prüfung der Rechte', 'Das System soll die Rechte der Person im gewählten Unternehmen prüfen.']],
      limits: ['Teilen sich mehrere Unternehmen eine Installation, sind ihre Daten nicht vollständig getrennt. Dafür braucht das Unternehmen eine eigene Installation. Auf einem echten Server haben wir das noch nicht getestet.', 'corecore bestätigt nicht, wer die Person ist. Das übernimmt idpass.'],
      example: ['Eine Beraterin arbeitet für zwei Unternehmen. Beim ersten genehmigt sie Urlaubsanträge. Beim zweiten sieht sie nur ihren eigenen Antrag.'],
    },
  },
  'idp-pass': {
    'tr-TR': {
      who: [['Çalışan', 'Farklı uygulamalara aynı hesapla girer.'], ['Uygulama yöneticisi', 'Girişten sonraki izinleri kendi uygulamasında belirler.']],
      before: ['Her uygulama ayrı hesap isterse çalışan birden çok hesap kullanır.'],
      after: ['Çalışanın birden çok uygulamaya tek hesapla girmesi hedefleniyor.'],
      features: [['Tek hesapla giriş', 'Çalışan farklı uygulamalarda aynı hesabı kullanacak.'], ['Ortak giriş standardı', 'Uygulamalar girişin sonucunu OpenID Connect ile alacak. Bu, uygulamaların kullandığı ortak bir giriş kuralıdır.'], ['Parolasız giriş', 'Kişi telefonunun ya da bilgisayarının ekran kilidiyle girecek. Buna geçiş anahtarı denir.'], ['İkinci adım', 'Kurum, paroladan sonra ikinci bir onay isteyebilecek.'], ['Cihaz listesi', 'Kişi bir cihazdaki oturumunu uzaktan kapatabilecek.']],
      limits: ['Kişinin uygulamada ne yapabileceğini idpass belirlemez. Bu kuralı her uygulama kendisi koyar.'],
      example: ['Bir çalışan hesabıyla giriş yapar ve yeni bir üye davet etmek ister. Davet yetkisi yoksa davet gönderemez.'],
    },
    'en-GB': {
      who: [['Employee', 'Signs in to different applications with the same account.'], ['Application administrator', 'Sets in the application what people may do after signing in.']],
      before: ['If every application asks for its own account, an employee uses several accounts.'],
      after: ['An employee is meant to open several applications with one account.'],
      features: [['One account for everything', 'Employees will use the same account in different applications.'], ['Shared sign-in standard', 'Applications will receive the sign-in result through OpenID Connect. This is a common set of sign-in rules.'], ['Sign-in without a password', 'People will sign in with the screen lock of their phone or computer. This is called a passkey.'], ['Second step', 'An organisation will be able to ask for a second proof after the password.'], ['List of devices', 'People will be able to sign out a device from elsewhere.']],
      limits: ['idpass does not decide what a person may do in an application. Each application sets that rule itself.'],
      example: ['An employee signs in and wants to invite a new member. Without permission to invite, the employee cannot send the invitation.'],
    },
    'de-DE': {
      who: [['Mitarbeiterin oder Mitarbeiter', 'Meldet sich bei mehreren Anwendungen mit demselben Konto an.'], ['Anwendungsverwaltung', 'Legt in der Anwendung fest, was nach der Anmeldung erlaubt ist.']],
      before: ['Verlangt jede Anwendung ein eigenes Konto, nutzen Beschäftigte mehrere Konten.'],
      after: ['Beschäftigte sollen mehrere Anwendungen mit einem Konto öffnen können.'],
      features: [['Ein Konto für alles', 'Beschäftigte sollen in mehreren Anwendungen dasselbe Konto nutzen.'], ['Gemeinsamer Standard für die Anmeldung', 'Anwendungen sollen das Ergebnis der Anmeldung über OpenID Connect erhalten. Das ist ein gemeinsames Regelwerk für die Anmeldung.'], ['Anmeldung ohne Passwort', 'Dafür soll die Bildschirmsperre von Telefon oder Computer genügen. Das nennt man Passkey.'], ['Zweiter Schritt', 'Eine Organisation soll nach dem Passwort einen zweiten Nachweis verlangen können.'], ['Geräteliste', 'Eine Person soll ein einzelnes Gerät aus der Ferne abmelden können.']],
      limits: ['idpass legt nicht fest, was eine Person in einer Anwendung darf. Diese Regel bestimmt jede Anwendung selbst.'],
      example: ['Eine Person meldet sich an und möchte ein neues Mitglied einladen. Ohne Einladungsrecht kann sie keine Einladung senden.'],
    },
  },
};
