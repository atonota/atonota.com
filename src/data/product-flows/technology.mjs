/** Format and rules: ./README.md */
export const technology = {
  'identity-management': {
    'tr-TR': {
      what: 'Bu ürün, çalışanların bütün iş uygulamalarına tek hesapla girmesini hedefliyor. Kimin hangi uygulamayı açabileceğini de tek ekranda gösterecek.',
      who: [
        { role: 'Çalışan', gain: 'Her uygulama için ayrı şifre tutmaz.' },
        { role: 'Sistem yöneticisi', gain: 'Herkesin iznini tek listede görür.' },
        { role: 'Bölüm müdürü', gain: 'Ekibine gelen kişinin iznini tek yerden ister.' },
      ],
      before: ['Çalışan beş uygulama için beş şifre tutuyor.', 'Yönetici her uygulamayı ayrı ayrı açıp izin veriyor.', 'Görevi değişen kişinin eski izinleri açık kalıyor.'],
      after: ['Çalışan tek hesapla giriyor.', 'Yönetici izinleri tek ekranda değiştiriyor.', 'Yönetici eski izinleri aynı ekranda görüp kapatıyor.'],
      flow: {
        title: 'Selin satıştan eğitime geçiyor',
        story: 'Selin satış bölümünde çalışıyor. Pazartesi günü eğitim bölümüne geçecek. Eğitim uygulamasına ihtiyacı var, satış uygulamasına artık ihtiyacı yok.',
        steps: [
          { who: 'Bölüm müdürü', does: 'Müdür, Selin’in yeni görevini sisteme yazar.', screen: { title: 'Selin’in hesabı', rows: [['Görev', 'Eğitim uzmanı', 'ok'], ['Satış uygulaması', 'Açık', 'plain'], ['Eğitim uygulaması', 'Kapalı', 'plain']] } },
          { who: 'corecore', does: 'Sistem, yeni göreve uymayan izni yöneticiye gösterir.', screen: { title: 'Selin’in hesabı', rows: [['Görev', 'Eğitim uzmanı', 'ok'], ['Satış uygulaması', 'Yeni göreve uymuyor', 'wait'], ['Eğitim uygulaması', 'İzin bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Sistem yöneticisi izinleri değiştirir',
          options: [
            { label: 'Eski izni kapatır, yeni izni açar', steps: [
              { who: 'Sistem yöneticisi', does: 'Yönetici iki izni aynı ekranda değiştirir.', screen: { title: 'Selin’in hesabı', rows: [['Görev', 'Eğitim uzmanı', 'ok'], ['Satış uygulaması', 'Kapalı', 'ok'], ['Eğitim uygulaması', 'Açık', 'ok']] } },
              { who: 'Selin', does: 'Selin aynı şifreyle eğitim uygulamasını açar. Satış kayıtlarını artık göremez.', screen: { title: 'Selin’in ekranı', rows: [['Eğitim uygulaması', 'Giriş yapıldı', 'ok'], ['Satış uygulaması', 'Listede yok', 'plain']] } },
            ] },
            { label: 'Yalnız yeni izni açar', steps: [
              { who: 'Sistem yöneticisi', does: 'Yönetici eğitim uygulamasını açar ve eski izni unutur.', screen: { title: 'Selin’in hesabı', rows: [['Görev', 'Eğitim uzmanı', 'ok'], ['Satış uygulaması', 'Hâlâ açık', 'stop'], ['Eğitim uygulaması', 'Açık', 'ok']] } },
              { who: 'corecore', does: 'Selin müşteri bilgilerini hâlâ görebilir. Sistem bu izni listede uyarıyla gösterir.', screen: { title: 'Kontrol listesi', rows: [['Selin, satış uygulaması', 'Gereksiz izin', 'stop'], ['Yapılacak iş', 'İzni kapatın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek hesapla giriş', text: 'Çalışan bir kez giriş yapar. Sonra izin verilen uygulamaları yeniden şifre yazmadan açar.' },
        { title: 'Göreve göre izin', text: 'Yönetici izinleri kişinin göreviyle birlikte görür. Görev değişince uymayan izinler ayrı görünür.' },
        { title: 'Değişiklik kaydı', text: 'Sistem, izni kimin ve hangi gün değiştirdiğini yazar. Yönetici bu kaydı sonradan okuyabilir.' },
      ],
      limits: ['Ürün kimin hangi izni alacağına karar vermez. Bu kararı şirketiniz verir.', 'Ürün, corecore’a bağlı olmayan bir uygulamadaki izni göremez.'],
    },
    'en-GB': {
      what: 'This product is meant to let employees open all their work applications with one account. It will also show on one screen who can open which application.',
      who: [
        { role: 'Employee', gain: 'Does not need a separate password for each application.' },
        { role: 'System administrator', gain: 'Sees everyone’s permissions in one list.' },
        { role: 'Department manager', gain: 'Asks for a new team member’s permissions in one place.' },
      ],
      before: ['An employee keeps five passwords for five applications.', 'The administrator opens each application to give permission.', 'Old permissions stay open when someone changes jobs.'],
      after: ['The employee signs in with one account.', 'The administrator changes permissions on one screen.', 'The administrator sees old permissions on the same screen and closes them.'],
      flow: {
        title: 'Selin moves from sales to training',
        story: 'Selin works in the sales department. On Monday she moves to the training department. She needs the training application and no longer needs the sales application.',
        steps: [
          { who: 'Department manager', does: 'The manager enters Selin’s new job in the system.', screen: { title: 'Selin’s account', rows: [['Job', 'Training specialist', 'ok'], ['Sales application', 'Open', 'plain'], ['Training application', 'Closed', 'plain']] } },
          { who: 'corecore', does: 'The system shows the administrator the permission that does not fit the new job.', screen: { title: 'Selin’s account', rows: [['Job', 'Training specialist', 'ok'], ['Sales application', 'Does not fit the new job', 'wait'], ['Training application', 'Waiting for permission', 'wait']] } },
        ],
        choice: {
          title: 'The system administrator changes the permissions',
          options: [
            { label: 'Closes the old permission and opens the new one', steps: [
              { who: 'System administrator', does: 'The administrator changes both permissions on the same screen.', screen: { title: 'Selin’s account', rows: [['Job', 'Training specialist', 'ok'], ['Sales application', 'Closed', 'ok'], ['Training application', 'Open', 'ok']] } },
              { who: 'Selin', does: 'Selin opens the training application with the same password. She can no longer see sales records.', screen: { title: 'Selin’s screen', rows: [['Training application', 'Signed in', 'ok'], ['Sales application', 'Not in the list', 'plain']] } },
            ] },
            { label: 'Only opens the new permission', steps: [
              { who: 'System administrator', does: 'The administrator opens the training application and forgets the old permission.', screen: { title: 'Selin’s account', rows: [['Job', 'Training specialist', 'ok'], ['Sales application', 'Still open', 'stop'], ['Training application', 'Open', 'ok']] } },
              { who: 'corecore', does: 'Selin can still see customer details. The system marks this permission with a warning in the list.', screen: { title: 'Checklist', rows: [['Selin, sales application', 'Unneeded permission', 'stop'], ['Next task', 'Close the permission', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One account for everything', text: 'An employee signs in once. After that, permitted applications open without another password.' },
        { title: 'Permissions that fit the job', text: 'The administrator sees permissions together with the person’s job. When the job changes, permissions that no longer fit stand out.' },
        { title: 'Record of changes', text: 'The system notes who changed a permission and on which day. The administrator can read this record later.' },
      ],
      limits: ['The product does not decide who gets which permission. Your company makes that decision.', 'The product cannot see permissions in an application that is not connected to corecore.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Beschäftigte alle Programme ihrer Arbeit mit einem Konto öffnen. Ein Bildschirm soll außerdem zeigen, wer welches Programm öffnen darf.',
      who: [
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Braucht nicht für jedes Programm ein eigenes Passwort.' },
        { role: 'Systemverwaltung', gain: 'Sieht die Rechte aller Personen in einer Liste.' },
        { role: 'Abteilungsleitung', gain: 'Beantragt Rechte für neue Teammitglieder an einer Stelle.' },
      ],
      before: ['Eine Person merkt sich fünf Passwörter für fünf Programme.', 'Die Systemverwaltung öffnet jedes Programm einzeln und vergibt Rechte.', 'Alte Rechte bleiben nach einem Stellenwechsel offen.'],
      after: ['Die Person meldet sich mit einem Konto an.', 'Die Systemverwaltung ändert Rechte auf einem Bildschirm.', 'Die Systemverwaltung sieht alte Rechte dort auch und schließt sie.'],
      flow: {
        title: 'Selin wechselt vom Verkauf in die Schulung',
        story: 'Selin arbeitet im Verkauf. Am Montag wechselt sie in die Schulungsabteilung. Sie braucht das Schulungsprogramm und nicht mehr das Verkaufsprogramm.',
        steps: [
          { who: 'Abteilungsleitung', does: 'Die Abteilungsleitung trägt Selins neue Stelle ein.', screen: { title: 'Selins Konto', rows: [['Stelle', 'Schulung', 'ok'], ['Verkaufsprogramm', 'Offen', 'plain'], ['Schulungsprogramm', 'Geschlossen', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt der Systemverwaltung das Recht, das nicht zur neuen Stelle passt.', screen: { title: 'Selins Konto', rows: [['Stelle', 'Schulung', 'ok'], ['Verkaufsprogramm', 'Passt nicht zur neuen Stelle', 'wait'], ['Schulungsprogramm', 'Wartet auf Freigabe', 'wait']] } },
        ],
        choice: {
          title: 'Die Systemverwaltung ändert die Rechte',
          options: [
            { label: 'Schließt das alte Recht und öffnet das neue', steps: [
              { who: 'Systemverwaltung', does: 'Die Systemverwaltung ändert beide Rechte auf demselben Bildschirm.', screen: { title: 'Selins Konto', rows: [['Stelle', 'Schulung', 'ok'], ['Verkaufsprogramm', 'Geschlossen', 'ok'], ['Schulungsprogramm', 'Offen', 'ok']] } },
              { who: 'Selin', does: 'Selin öffnet das Schulungsprogramm mit demselben Passwort. Verkaufsdaten sieht sie nicht mehr.', screen: { title: 'Selins Bildschirm', rows: [['Schulungsprogramm', 'Angemeldet', 'ok'], ['Verkaufsprogramm', 'Nicht in der Liste', 'plain']] } },
            ] },
            { label: 'Öffnet nur das neue Recht', steps: [
              { who: 'Systemverwaltung', does: 'Die Systemverwaltung öffnet das Schulungsprogramm und vergisst das alte Recht.', screen: { title: 'Selins Konto', rows: [['Stelle', 'Schulung', 'ok'], ['Verkaufsprogramm', 'Noch offen', 'stop'], ['Schulungsprogramm', 'Offen', 'ok']] } },
              { who: 'corecore', does: 'Selin kann Kundendaten weiter sehen. Das System zeigt dieses Recht in der Liste mit einer Warnung.', screen: { title: 'Prüfliste', rows: [['Selin, Verkaufsprogramm', 'Unnötiges Recht', 'stop'], ['Nächste Aufgabe', 'Recht schließen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Konto für alles', text: 'Eine Person meldet sich einmal an. Danach öffnet sie erlaubte Programme ohne weiteres Passwort.' },
        { title: 'Rechte passend zur Stelle', text: 'Die Systemverwaltung sieht Rechte zusammen mit der Stelle. Nach einem Wechsel fallen unpassende Rechte auf.' },
        { title: 'Liste der Änderungen', text: 'Das System hält fest, wer ein Recht an welchem Tag geändert hat. Die Systemverwaltung kann das später nachlesen.' },
      ],
      limits: ['Das Produkt entscheidet nicht, wer welches Recht bekommt. Das entscheidet Ihr Unternehmen.', 'Das Produkt sieht keine Rechte in Programmen, die nicht mit corecore verbunden sind.'],
    },
  },
};
