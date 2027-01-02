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
  'cloud-backup': {
    'tr-TR': {
      what: 'Bu ürün, internette tuttuğunuz dosyaların her gün bir kopyasını saklamayı hedefliyor. Bu kopyaya yedek denir. Silinen bir dosya yedekten geri alınabilecek.',
      who: [
        { role: 'Çalışan', gain: 'Yanlışlıkla sildiği dosyayı yeniden hazırlamaz.' },
        { role: 'Sistem yöneticisi', gain: 'Yalnız kaybolan dosyayı seçip geri getirir.' },
        { role: 'Proje sorumlusu', gain: 'Hangi günün kopyasının durduğunu bilir.' },
      ],
      before: ['Silinen dosyanın kopyası bulunmuyor.', 'Yönetici eski kopyayı bütün klasörün üstüne yazıyor.', 'Kopyanın açılıp açılmadığını kimse denemiyor.'],
      after: ['Silinen dosyanın dünkü kopyası duruyor.', 'Yönetici yalnız silinen dosyayı geri getiriyor.', 'Yönetici kopyayı ayrı bir yerde açıp deniyor.'],
      flow: {
        title: 'Ece üç proje dosyasını yanlışlıkla siliyor',
        story: 'Proje klasöründe 12 dosya var. Ekip bugün 9 dosyayı değiştirdi. Ece öğleden sonra kalan 3 dosyayı yanlışlıkla sildi.',
        steps: [
          { who: 'Ece', does: 'Ece silinen dosyaları sistem yöneticisine bildirir.', screen: { title: 'Proje klasörü', rows: [['Silinen dosyalar', '3 dosya', 'stop'], ['Bugün değişen dosyalar', '9 dosya', 'ok']] } },
          { who: 'corecore', does: 'Sistem dün geceki yedeği ayrı bir yerde açar. Çalışılan klasöre dokunmaz.', screen: { title: 'Dün geceki yedek', rows: [['Yedekteki dosyalar', '12 dosya', 'ok'], ['Klasörde artık olmayan', '3 dosya', 'wait'], ['Yedekte eski hâli duran', '9 dosya', 'plain']] } },
        ],
        choice: {
          title: 'Sistem yöneticisi dosyaları geri getirir',
          options: [
            { label: 'Yalnız silinen 3 dosyayı seçer', steps: [
              { who: 'Sistem yöneticisi', does: 'Yönetici 3 dosyayı yedekte açıp kontrol eder. Sonra klasöre geri koyar.', screen: { title: 'Proje klasörü', rows: [['Silinen dosyalar', 'Geri geldi', 'ok'], ['Bugün değişen dosyalar', 'Aynen duruyor', 'ok']] } },
              { who: 'Ece', does: 'Ece dosyalarını açar. Ekibin bugünkü çalışması da yerindedir.', screen: { title: 'Proje klasörü', rows: [['Klasördeki dosyalar', '12 dosya', 'ok'], ['Kaybolan çalışma', 'Yok', 'ok']] } },
            ] },
            { label: 'Bütün yedeği klasörün üstüne yazar', steps: [
              { who: 'Sistem yöneticisi', does: 'Yönetici 12 dosyanın hepsini dünkü hâline döndürür.', screen: { title: 'Proje klasörü', rows: [['Silinen dosyalar', 'Geri geldi', 'ok'], ['Bugün değişen dosyalar', 'Dünkü hâline döndü', 'stop']] } },
              { who: 'Ece', does: 'Ece dosyalarını bulur. Ekibin 9 dosyada bugün yaptığı iş ise kaybolur.', screen: { title: 'Proje klasörü', rows: [['Klasördeki dosyalar', '12 dosya', 'ok'], ['Kaybolan çalışma', '9 dosyadaki bugünkü iş', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Günlük kopya', text: 'Sistem seçtiğiniz dosyaların her gün kopyasını alır. Kopyanın günü ve saati listede yazar.' },
        { title: 'Tek dosyayı geri getirme', text: 'Yönetici bütün klasörü değiştirmek zorunda kalmaz. Yalnız gereken dosyayı seçer.' },
        { title: 'Geri getirme denemesi', text: 'Yönetici kopyayı ayrı bir yerde açar. Denemenin sonucu, kopyanın alındığı bilgisinden ayrı yazılır.' },
      ],
      limits: ['Ürün son kopyadan sonra yapılan işi geri getiremez. Kopyanın ne sıklıkla alınacağını şirketiniz seçer.', 'Ürün, corecore’a bağlamadığınız bir uygulamadaki dosyaları kopyalayamaz.'],
    },
    'en-GB': {
      what: 'This product is meant to keep a daily copy of the files you store online. Such a copy is called a backup. Deleted files can then be brought back.',
      who: [
        { role: 'Employee', gain: 'Does not have to redo a file deleted by mistake.' },
        { role: 'System administrator', gain: 'Picks only the missing file and brings it back.' },
        { role: 'Project manager', gain: 'Knows which day’s copy is available.' },
      ],
      before: ['There is no copy of a deleted file.', 'The administrator writes the old copy over the whole folder.', 'Nobody tests whether the copy can be opened.'],
      after: ['Yesterday’s copy of the deleted file is available.', 'The administrator brings back only the deleted file.', 'The administrator opens and tests the copy in a separate place.'],
      flow: {
        title: 'Ece deletes three project files by mistake',
        story: 'There are 12 files in the project folder. The team changed 9 files today. In the afternoon Ece deleted the other 3 files by mistake.',
        steps: [
          { who: 'Ece', does: 'Ece tells the system administrator about the deleted files.', screen: { title: 'Project folder', rows: [['Deleted files', '3 files', 'stop'], ['Files changed today', '9 files', 'ok']] } },
          { who: 'corecore', does: 'The system opens last night’s backup in a separate place. It leaves the working folder alone.', screen: { title: 'Last night’s backup', rows: [['Files in the backup', '12 files', 'ok'], ['No longer in the folder', '3 files', 'wait'], ['Older version in the backup', '9 files', 'plain']] } },
        ],
        choice: {
          title: 'The system administrator brings the files back',
          options: [
            { label: 'Picks only the 3 deleted files', steps: [
              { who: 'System administrator', does: 'The administrator opens and checks the 3 files in the backup. Then they go back into the folder.', screen: { title: 'Project folder', rows: [['Deleted files', 'Back again', 'ok'], ['Files changed today', 'Unchanged', 'ok']] } },
              { who: 'Ece', does: 'Ece opens the files. The team’s work from today is still there too.', screen: { title: 'Project folder', rows: [['Files in the folder', '12 files', 'ok'], ['Lost work', 'None', 'ok']] } },
            ] },
            { label: 'Writes the whole backup over the folder', steps: [
              { who: 'System administrator', does: 'The administrator returns all 12 files to yesterday’s version.', screen: { title: 'Project folder', rows: [['Deleted files', 'Back again', 'ok'], ['Files changed today', 'Back to yesterday’s version', 'stop']] } },
              { who: 'Ece', does: 'Ece finds the files. However, the team’s work on 9 files today is lost.', screen: { title: 'Project folder', rows: [['Files in the folder', '12 files', 'ok'], ['Lost work', 'Today’s work on 9 files', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Daily copy', text: 'The system copies the files you choose every day. The list shows the day and time of each copy.' },
        { title: 'Bringing back a single file', text: 'The administrator does not have to replace the whole folder. It is enough to pick the file needed.' },
        { title: 'Testing the copy', text: 'The administrator opens the copy in a separate place. The test result is recorded separately from the copy itself.' },
      ],
      limits: ['The product cannot bring back work done after the last copy. Your company chooses how often copies are made.', 'The product cannot copy files from an application you have not connected to corecore.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Ihre Dateien im Internet jeden Tag kopieren. Eine solche Kopie heißt Datensicherung. Gelöschte Dateien sollen sich daraus zurückholen lassen.',
      who: [
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Muss eine versehentlich gelöschte Datei nicht neu erstellen.' },
        { role: 'Systemverwaltung', gain: 'Wählt nur die fehlende Datei aus und holt sie zurück.' },
        { role: 'Projektleitung', gain: 'Weiß, von welchem Tag eine Kopie vorliegt.' },
      ],
      before: ['Von einer gelöschten Datei gibt es keine Kopie.', 'Die Systemverwaltung überschreibt den ganzen Ordner mit der alten Kopie.', 'Niemand prüft, ob sich die Kopie öffnen lässt.'],
      after: ['Von der gelöschten Datei gibt es die Kopie von gestern.', 'Die Systemverwaltung holt nur die gelöschte Datei zurück.', 'Die Systemverwaltung öffnet und prüft die Kopie an einem getrennten Ort.'],
      flow: {
        title: 'Ece löscht versehentlich drei Projektdateien',
        story: 'Im Projektordner liegen 12 Dateien. Das Team hat heute 9 Dateien geändert. Am Nachmittag hat Ece die anderen 3 Dateien versehentlich gelöscht.',
        steps: [
          { who: 'Ece', does: 'Ece meldet der Systemverwaltung die gelöschten Dateien.', screen: { title: 'Projektordner', rows: [['Gelöschte Dateien', '3 Dateien', 'stop'], ['Heute geänderte Dateien', '9 Dateien', 'ok']] } },
          { who: 'corecore', does: 'Das System öffnet die Sicherung von letzter Nacht an einem getrennten Ort. Der Arbeitsordner bleibt unberührt.', screen: { title: 'Sicherung von letzter Nacht', rows: [['Dateien in der Sicherung', '12 Dateien', 'ok'], ['Nicht mehr im Ordner', '3 Dateien', 'wait'], ['Ältere Fassung in der Sicherung', '9 Dateien', 'plain']] } },
        ],
        choice: {
          title: 'Die Systemverwaltung holt die Dateien zurück',
          options: [
            { label: 'Wählt nur die 3 gelöschten Dateien', steps: [
              { who: 'Systemverwaltung', does: 'Die Systemverwaltung prüft die 3 Dateien in der Sicherung. Danach legt sie sie in den Ordner.', screen: { title: 'Projektordner', rows: [['Gelöschte Dateien', 'Wieder da', 'ok'], ['Heute geänderte Dateien', 'Unverändert', 'ok']] } },
              { who: 'Ece', does: 'Ece öffnet die Dateien. Auch die heutige Arbeit des Teams ist noch da.', screen: { title: 'Projektordner', rows: [['Dateien im Ordner', '12 Dateien', 'ok'], ['Verlorene Arbeit', 'Keine', 'ok']] } },
            ] },
            { label: 'Überschreibt den Ordner mit der ganzen Sicherung', steps: [
              { who: 'Systemverwaltung', does: 'Die Systemverwaltung setzt alle 12 Dateien auf den Stand von gestern zurück.', screen: { title: 'Projektordner', rows: [['Gelöschte Dateien', 'Wieder da', 'ok'], ['Heute geänderte Dateien', 'Auf dem Stand von gestern', 'stop']] } },
              { who: 'Ece', does: 'Ece findet die Dateien wieder. Die heutige Arbeit an 9 Dateien ist aber verloren.', screen: { title: 'Projektordner', rows: [['Dateien im Ordner', '12 Dateien', 'ok'], ['Verlorene Arbeit', 'Heutige Arbeit an 9 Dateien', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tägliche Kopie', text: 'Das System kopiert die ausgewählten Dateien jeden Tag. Die Liste zeigt Tag und Uhrzeit jeder Kopie.' },
        { title: 'Einzelne Datei zurückholen', text: 'Die Systemverwaltung muss nicht den ganzen Ordner ersetzen. Sie wählt nur die benötigte Datei.' },
        { title: 'Kopie testen', text: 'Die Systemverwaltung öffnet die Kopie an einem getrennten Ort. Das Testergebnis steht getrennt vom Eintrag der Kopie.' },
      ],
      limits: ['Arbeit nach der letzten Kopie kann das Produkt nicht zurückholen. Ihr Unternehmen wählt, wie oft kopiert wird.', 'Das Produkt kopiert keine Dateien aus Programmen, die nicht mit corecore verbunden sind.'],
    },
  },
  'cloud-hosting': {
    'tr-TR': {
      what: 'Bu ürün, uygulamanızı internette çalıştıracak bilgisayarları sağlamayı hedefliyor. Böylece şirketiniz bu iş için kendi bilgisayarını kurmayacak. Bu hizmete barındırma denir.',
      who: [
        { role: 'Yazılım geliştirici', gain: 'Yeni ekranı ayrı bir adreste gösterir.' },
        { role: 'Uygulama sahibi', gain: 'Yeni ekranı müşterilerden önce dener.' },
        { role: 'Müşteri', gain: 'Deneme sürerken uygulamayı kullanmaya devam eder.' },
      ],
      before: ['Şirket uygulama için bilgisayar alıp kuruyor.', 'Geliştirici yeni ekranı çalışan uygulamada deniyor.', 'Ziyaretçi artınca uygulama yavaşlıyor.'],
      after: ['Uygulama corecore’un sağladığı bilgisayarlarda çalışıyor.', 'Geliştirici yeni ekranı ayrı bir adreste deniyor.', 'Ekip ziyaretçi artınca uygulamaya bilgisayar gücü ekliyor.'],
      flow: {
        title: 'Kuaför yeni randevu ekranını denemek istiyor',
        story: 'Bir kuaförün müşterileri internetten randevu alıyor. Geliştirici yeni bir randevu ekranı hazırladı. Kuaför ekranı önce kendisi görmek istiyor.',
        steps: [
          { who: 'Yazılım geliştirici', does: 'Geliştirici uygulamanın bir deneme kopyasını ister.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Eski ekran çalışıyor', 'ok'], ['Deneme adresi', 'Hazırlanıyor', 'wait']] } },
          { who: 'corecore', does: 'Sistem kopyayı ayrı bir adreste açar. Kopyada gerçek müşteri bilgisi bulunmaz.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Eski ekran çalışıyor', 'ok'], ['Deneme adresi', 'Boş kopya hazır', 'ok']] } },
        ],
        choice: {
          title: 'Geliştirici yeni ekranı bir adrese koyar',
          options: [
            { label: 'Yeni ekranı deneme adresine koyar', steps: [
              { who: 'Kuaför', does: 'Kuaför örnek bir randevu alır. Saatlerin yanlış göründüğünü fark eder.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Eski ekran çalışıyor', 'ok'], ['Deneme adresi', 'Yeni ekranda saat hatası var', 'wait']] } },
              { who: 'Yazılım geliştirici', does: 'Geliştirici hatayı düzeltir. Kuaför onaylayınca yeni ekranı müşterilere açar.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Yeni ekran çalışıyor', 'ok'], ['Deneme adresi', 'Sonraki iş için hazır', 'plain']] } },
            ] },
            { label: 'Yeni ekranı doğrudan müşterilere açar', steps: [
              { who: 'Müşteri', does: 'Müşteri yeni ekranda yanlış saat görür ve randevu alamaz.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Yeni ekranda saat hatası var', 'stop'], ['Deneme adresi', 'Kullanılmadı', 'plain']] } },
              { who: 'Yazılım geliştirici', does: 'Geliştirici eski ekranı geri getirir. Müşteriler bu sırada randevu için telefon açar.', screen: { title: 'Randevu uygulamasının adresleri', rows: [['Müşterilerin adresi', 'Eski ekran geri geliyor', 'wait'], ['Deneme adresi', 'Yeni ekran burada denenecek', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Hazır çalışma yeri', text: 'Geliştirici uygulamayı yükler ve bir internet adresi alır. Bilgisayar kurmakla uğraşmaz.' },
        { title: 'Ayrı deneme adresi', text: 'Deneme kopyası müşterilerin adresinden ayrı durur. Her adrese kimin gireceği ayrı belirlenir.' },
        { title: 'Gücü artırma', text: 'Ekran, uygulamanın ne kadar bilgisayar gücü kullandığını gösterir. Ekip gerektiğinde güç ekler ya da azaltır.' },
      ],
      limits: ['Ürün uygulamanızı sizin için yazmaz. Uygulamayı geliştiriciniz hazırlar.', 'Ürün uygulamadaki hatayı kendisi düzeltmez. Deneme adresi hatayı erken görmenize yardım eder.'],
    },
    'en-GB': {
      what: 'This product is meant to provide the computers that run your application on the internet. Your company will not set up its own computers for this. The service is called hosting.',
      who: [
        { role: 'Software developer', gain: 'Shows the new screen at a separate address.' },
        { role: 'Application owner', gain: 'Tries the new screen before customers do.' },
        { role: 'Customer', gain: 'Keeps using the application while the trial is running.' },
      ],
      before: ['The company buys and sets up computers for the application.', 'The developer tries the new screen in the live application.', 'The application slows down when more visitors come.'],
      after: ['The application runs on computers provided by corecore.', 'The developer tries the new screen at a separate address.', 'The team adds computing power when more visitors come.'],
      flow: {
        title: 'A hairdresser wants to try the new booking screen',
        story: 'A hairdresser’s customers book appointments online. The developer has made a new booking screen. The hairdresser wants to see it first.',
        steps: [
          { who: 'Software developer', does: 'The developer requests a trial copy of the application.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'Old screen is running', 'ok'], ['Trial address', 'Being prepared', 'wait']] } },
          { who: 'corecore', does: 'The system opens the copy at a separate address. It contains no real customer details.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'Old screen is running', 'ok'], ['Trial address', 'Empty copy is ready', 'ok']] } },
        ],
        choice: {
          title: 'The developer puts the new screen at an address',
          options: [
            { label: 'Puts the new screen at the trial address', steps: [
              { who: 'Hairdresser', does: 'The hairdresser books a sample appointment and notices that the times are wrong.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'Old screen is running', 'ok'], ['Trial address', 'New screen shows wrong times', 'wait']] } },
              { who: 'Software developer', does: 'The developer corrects the mistake. After the hairdresser approves, customers get the new screen.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'New screen is running', 'ok'], ['Trial address', 'Ready for the next job', 'plain']] } },
            ] },
            { label: 'Opens the new screen to customers straight away', steps: [
              { who: 'Customer', does: 'A customer sees wrong times on the new screen and cannot book.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'New screen shows wrong times', 'stop'], ['Trial address', 'Not used', 'plain']] } },
              { who: 'Software developer', does: 'The developer brings the old screen back. Meanwhile, customers phone to book appointments.', screen: { title: 'Addresses of the booking application', rows: [['Customers’ address', 'Old screen is coming back', 'wait'], ['Trial address', 'New screen will be tried here', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'A ready place to run', text: 'The developer uploads the application and receives an internet address. There are no computers to set up.' },
        { title: 'Separate trial address', text: 'The trial copy is kept apart from the customers’ address. Access is set separately for each address.' },
        { title: 'Adding power', text: 'The screen shows how much computing power the application uses. The team adds or reduces power when needed.' },
      ],
      limits: ['The product does not write your application. Your developer creates it.', 'The product does not correct mistakes in the application. The trial address helps you see them early.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Computer bereitstellen, auf denen Ihre Anwendung im Internet läuft. Ihr Unternehmen soll dafür keine eigenen Computer aufbauen. Dieser Dienst heißt Hosting.',
      who: [
        { role: 'Softwareentwicklung', gain: 'Zeigt die neue Seite unter einer eigenen Adresse.' },
        { role: 'Inhaberin der Anwendung', gain: 'Probiert die neue Seite vor der Kundschaft aus.' },
        { role: 'Kundschaft', gain: 'Nutzt die Anwendung während der Probe weiter.' },
      ],
      before: ['Das Unternehmen kauft Computer für die Anwendung und richtet sie ein.', 'Die Entwicklung probiert die neue Seite in der laufenden Anwendung aus.', 'Die Anwendung wird bei vielen Besuchen langsam.'],
      after: ['Die Anwendung läuft auf Computern, die corecore bereitstellt.', 'Die Entwicklung probiert die neue Seite unter einer eigenen Adresse aus.', 'Das Team ergänzt Rechenleistung, wenn mehr Besuche kommen.'],
      flow: {
        title: 'Ein Friseursalon will die neue Terminseite ausprobieren',
        story: 'Die Kundschaft eines Friseursalons bucht Termine im Internet. Die Entwicklung hat eine neue Terminseite gebaut. Der Salon möchte sie zuerst selbst sehen.',
        steps: [
          { who: 'Softwareentwicklung', does: 'Die Entwicklung fordert eine Probekopie der Anwendung an.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Alte Seite läuft', 'ok'], ['Probeadresse', 'Wird vorbereitet', 'wait']] } },
          { who: 'corecore', does: 'Das System öffnet die Kopie unter einer eigenen Adresse. Echte Kundendaten sind nicht darin.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Alte Seite läuft', 'ok'], ['Probeadresse', 'Leere Kopie ist bereit', 'ok']] } },
        ],
        choice: {
          title: 'Die Entwicklung stellt die neue Seite bereit',
          options: [
            { label: 'Stellt die neue Seite unter die Probeadresse', steps: [
              { who: 'Friseursalon', does: 'Der Salon bucht einen Beispieltermin und bemerkt falsche Uhrzeiten.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Alte Seite läuft', 'ok'], ['Probeadresse', 'Neue Seite zeigt falsche Uhrzeiten', 'wait']] } },
              { who: 'Softwareentwicklung', does: 'Die Entwicklung behebt den Fehler. Nach der Zusage des Salons sieht die Kundschaft die neue Seite.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Neue Seite läuft', 'ok'], ['Probeadresse', 'Bereit für die nächste Aufgabe', 'plain']] } },
            ] },
            { label: 'Öffnet die neue Seite sofort für die Kundschaft', steps: [
              { who: 'Kundin', does: 'Eine Kundin sieht falsche Uhrzeiten und kann keinen Termin buchen.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Neue Seite zeigt falsche Uhrzeiten', 'stop'], ['Probeadresse', 'Nicht benutzt', 'plain']] } },
              { who: 'Softwareentwicklung', does: 'Die Entwicklung holt die alte Seite zurück. Solange bucht die Kundschaft ihre Termine am Telefon.', screen: { title: 'Adressen der Terminanwendung', rows: [['Adresse der Kundschaft', 'Alte Seite kommt zurück', 'wait'], ['Probeadresse', 'Neue Seite wird hier ausprobiert', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Fertiger Platz für die Anwendung', text: 'Die Entwicklung lädt die Anwendung hoch und erhält eine Internetadresse. Sie richtet keine Computer ein.' },
        { title: 'Eigene Probeadresse', text: 'Die Probekopie ist von der Adresse der Kundschaft getrennt. Der Zugang wird für jede Adresse einzeln festgelegt.' },
        { title: 'Leistung erhöhen', text: 'Der Bildschirm zeigt, wie viel Rechenleistung die Anwendung nutzt. Das Team erhöht oder senkt sie bei Bedarf.' },
      ],
      limits: ['Das Produkt schreibt Ihre Anwendung nicht. Das macht Ihre Entwicklung.', 'Das Produkt behebt keine Fehler in der Anwendung. Die Probeadresse hilft, Fehler früh zu sehen.'],
    },
  },
  cybersecurity: {
    'tr-TR': {
      what: 'Bu ürün, şirketinizdeki güvenlik kontrollerini tek listede izlemeyi hedefliyor. Örneğin hangi bilgisayarın güvenlik güncellemesini almadığını gösterecek.',
      who: [
        { role: 'Güvenlik sorumlusu', gain: 'Eksik kalan kontrolleri tek listede görür.' },
        { role: 'Bilgi işlem çalışanı', gain: 'Hangi bilgisayara bakacağını bilir.' },
        { role: 'Şirket yöneticisi', gain: 'Hangi kontrolün bittiğini kanıtıyla görür.' },
      ],
      before: ['Kontroller herkesin kendi notunda duruyor.', 'Güncellenmeyen bilgisayar gözden kaçıyor.', 'Kontrolün yapıldığını gösteren belge bulunamıyor.'],
      after: ['Bütün kontroller tek listede duruyor.', 'Sistem güncelleme kaydı olmayan bilgisayarı gösteriyor.', 'Kontrolün belgesi aynı satırda duruyor.'],
      flow: {
        title: 'İki bilgisayarın güvenlik güncellemesi eksik',
        story: 'Şirkette 20 bilgisayar var. Güvenlik güncellemesi, hırsızların kullanabileceği bir açığı kapatıyor. Sorumlu bugün bütün bilgisayarları kontrol ediyor.',
        steps: [
          { who: 'Güvenlik sorumlusu', does: 'Sorumlu aylık güncelleme kontrolünü başlatır.', screen: { title: 'Güncelleme kontrolü', rows: [['Bilgisayarlar', '20', 'plain'], ['Kontrolün durumu', 'Başladı', 'wait']] } },
          { who: 'corecore', does: 'Sistem her bilgisayarın kaydına bakar. İki bilgisayarda kayıt bulamaz.', screen: { title: 'Güncelleme kontrolü', rows: [['Güncel bilgisayar', '18', 'ok'], ['Kaydı olmayan bilgisayar', '2', 'stop'], ['Kontrolün durumu', 'Açık', 'wait']] } },
        ],
        choice: {
          title: 'Güvenlik sorumlusu eksik iki bilgisayar için karar verir',
          options: [
            { label: 'İki bilgisayarı kontrol ettirir', steps: [
              { who: 'Bilgi işlem çalışanı', does: 'Çalışan iki bilgisayarı günceller. Sonucu gösteren ekran görüntüsünü ekler.', screen: { title: 'Güncelleme kontrolü', rows: [['Güncel bilgisayar', '20', 'ok'], ['Kaydı olmayan bilgisayar', '0', 'ok'], ['Kontrolün durumu', 'Onay bekliyor', 'wait']] } },
              { who: 'Güvenlik sorumlusu', does: 'Sorumlu görüntülere bakar ve kontrolü kapatır.', screen: { title: 'Güncelleme kontrolü', rows: [['Kanıt', '2 ekran görüntüsü', 'ok'], ['Kontrolün durumu', 'Tamamlandı', 'ok']] } },
            ] },
            { label: 'Kontrolü bakmadan kapatır', steps: [
              { who: 'Güvenlik sorumlusu', does: 'Sorumlu iki bilgisayarın güncel olduğunu varsayar ve kontrolü kapatır.', screen: { title: 'Güncelleme kontrolü', rows: [['Güncel bilgisayar', '18', 'ok'], ['Kaydı olmayan bilgisayar', '2', 'stop'], ['Kontrolün durumu', 'Kanıtsız kapatıldı', 'stop']] } },
              { who: 'corecore', does: 'İki bilgisayardaki açık kapanmamış olabilir. Sistem kanıtı olmayan kontrolü uyarı listesine koyar.', screen: { title: 'Uyarı listesi', rows: [['Güncelleme kontrolü', 'Kanıt yok', 'stop'], ['Yapılacak iş', '2 bilgisayara bakın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kontrol listesi', text: 'Her kontrolün bir sorumlusu ve son günü olur. Günü geçen kontrol listenin başına gelir.' },
        { title: 'Kontrolün kanıtı', text: 'Çalışan belgeyi ya da ekran görüntüsünü kontrole ekler. Sorumlu kanıtı görmeden onay vermeyebilir.' },
        { title: 'Birlikte incelenen uyarılar', text: 'Aynı olayla ilgili uyarılar tek dosyada toplanır. Sorumlu kararının nedenini bu dosyaya yazar.' },
      ],
      limits: ['Ürün bütün saldırıları önleyeceğine söz vermez. Eksik kalan kontrolleri görmenize yardım eder.', 'Ürün hangi güvenlik kuralına uyacağınızı seçmez. Kuralları şirketiniz belirler.'],
    },
    'en-GB': {
      what: 'This product is meant to follow your company’s security checks in one list. For example, it will show which computer has not received a security update.',
      who: [
        { role: 'Security officer', gain: 'Sees unfinished checks in one list.' },
        { role: 'IT employee', gain: 'Knows which computer to look at.' },
        { role: 'Company manager', gain: 'Sees which check is finished, together with the proof.' },
      ],
      before: ['Everyone keeps checks in their own notes.', 'A computer without the update goes unnoticed.', 'Nobody can find proof that a check was done.'],
      after: ['All checks are in one list.', 'The system shows computers without a record of the update.', 'The proof is kept in the same line as the check.'],
      flow: {
        title: 'Two computers are missing a security update',
        story: 'The company has 20 computers. A security update closes a gap that thieves could use. Today the security officer checks all computers.',
        steps: [
          { who: 'Security officer', does: 'The security officer starts the monthly update check.', screen: { title: 'Update check', rows: [['Computers', '20', 'plain'], ['Status of the check', 'Started', 'wait']] } },
          { who: 'corecore', does: 'The system looks at each computer’s record. It finds no record for two computers.', screen: { title: 'Update check', rows: [['Computers up to date', '18', 'ok'], ['Computers without a record', '2', 'stop'], ['Status of the check', 'Open', 'wait']] } },
        ],
        choice: {
          title: 'The security officer decides about the two computers',
          options: [
            { label: 'Has both computers checked', steps: [
              { who: 'IT employee', does: 'The IT employee updates both computers and adds screenshots that show the result.', screen: { title: 'Update check', rows: [['Computers up to date', '20', 'ok'], ['Computers without a record', '0', 'ok'], ['Status of the check', 'Waiting for approval', 'wait']] } },
              { who: 'Security officer', does: 'The security officer looks at the screenshots and closes the check.', screen: { title: 'Update check', rows: [['Proof', '2 screenshots', 'ok'], ['Status of the check', 'Finished', 'ok']] } },
            ] },
            { label: 'Closes the check without looking', steps: [
              { who: 'Security officer', does: 'The officer assumes that both computers are up to date and closes the check.', screen: { title: 'Update check', rows: [['Computers up to date', '18', 'ok'], ['Computers without a record', '2', 'stop'], ['Status of the check', 'Closed without proof', 'stop']] } },
              { who: 'corecore', does: 'The gap may still be open on two computers. The system puts the check on the warning list.', screen: { title: 'Warning list', rows: [['Update check', 'No proof', 'stop'], ['Next task', 'Look at 2 computers', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'List of checks', text: 'Each check has a responsible person and a last day. Overdue checks move to the top of the list.' },
        { title: 'Proof of the check', text: 'The employee adds a document or screenshot to the check. The officer can withhold approval until then.' },
        { title: 'Warnings reviewed together', text: 'Warnings about the same event are collected in one file. The officer writes down the reason for the decision.' },
      ],
      limits: ['The product does not promise to stop every attack. It helps you see which checks are unfinished.', 'The product does not choose which security rules you follow. Your company sets the rules.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Sicherheitsprüfungen Ihres Unternehmens in einer Liste zeigen. Es soll zum Beispiel anzeigen, welchem Computer ein Sicherheitsupdate fehlt.',
      who: [
        { role: 'Sicherheitsbeauftragte', gain: 'Sehen offene Prüfungen in einer Liste.' },
        { role: 'IT-Team', gain: 'Weiß, welchen Computer es prüfen muss.' },
        { role: 'Geschäftsleitung', gain: 'Sieht erledigte Prüfungen zusammen mit dem Nachweis.' },
      ],
      before: ['Alle führen Prüfungen in eigenen Notizen.', 'Ein Computer ohne Update fällt niemandem auf.', 'Niemand findet den Nachweis für eine Prüfung.'],
      after: ['Alle Prüfungen stehen in einer Liste.', 'Das System zeigt Computer ohne Eintrag zum Update.', 'Der Nachweis steht in derselben Zeile wie die Prüfung.'],
      flow: {
        title: 'Zwei Computern fehlt ein Sicherheitsupdate',
        story: 'Das Unternehmen hat 20 Computer. Ein Sicherheitsupdate schließt eine Lücke, die Diebe nutzen könnten. Heute prüft die Sicherheitsbeauftragte alle Computer.',
        steps: [
          { who: 'Sicherheitsbeauftragte', does: 'Die Sicherheitsbeauftragte startet die monatliche Prüfung der Updates.', screen: { title: 'Prüfung der Updates', rows: [['Computer', '20', 'plain'], ['Stand der Prüfung', 'Gestartet', 'wait']] } },
          { who: 'corecore', does: 'Das System prüft den Eintrag jedes Computers. Bei zwei Computern findet es keinen.', screen: { title: 'Prüfung der Updates', rows: [['Aktuelle Computer', '18', 'ok'], ['Computer ohne Eintrag', '2', 'stop'], ['Stand der Prüfung', 'Offen', 'wait']] } },
        ],
        choice: {
          title: 'Die Sicherheitsbeauftragte entscheidet über die zwei Computer',
          options: [
            { label: 'Lässt beide Computer prüfen', steps: [
              { who: 'IT-Team', does: 'Das IT-Team aktualisiert beide Computer. Es fügt Bildschirmfotos mit dem Ergebnis hinzu.', screen: { title: 'Prüfung der Updates', rows: [['Aktuelle Computer', '20', 'ok'], ['Computer ohne Eintrag', '0', 'ok'], ['Stand der Prüfung', 'Wartet auf Freigabe', 'wait']] } },
              { who: 'Sicherheitsbeauftragte', does: 'Die Sicherheitsbeauftragte sieht sich die Bilder an und schließt die Prüfung ab.', screen: { title: 'Prüfung der Updates', rows: [['Nachweis', '2 Bildschirmfotos', 'ok'], ['Stand der Prüfung', 'Erledigt', 'ok']] } },
            ] },
            { label: 'Schließt die Prüfung, ohne nachzusehen', steps: [
              { who: 'Sicherheitsbeauftragte', does: 'Die Sicherheitsbeauftragte hält beide Computer für aktuell und schließt die Prüfung.', screen: { title: 'Prüfung der Updates', rows: [['Aktuelle Computer', '18', 'ok'], ['Computer ohne Eintrag', '2', 'stop'], ['Stand der Prüfung', 'Ohne Nachweis geschlossen', 'stop']] } },
              { who: 'corecore', does: 'Auf zwei Computern kann die Lücke noch offen sein. Das System setzt die Prüfung auf die Warnliste.', screen: { title: 'Warnliste', rows: [['Prüfung der Updates', 'Kein Nachweis', 'stop'], ['Nächste Aufgabe', '2 Computer ansehen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Liste der Prüfungen', text: 'Jede Prüfung hat eine zuständige Person und einen letzten Tag. Überfällige Prüfungen stehen oben.' },
        { title: 'Nachweis der Prüfung', text: 'Das IT-Team fügt ein Dokument oder Bildschirmfoto hinzu. Ohne Nachweis kann die Freigabe ausbleiben.' },
        { title: 'Warnungen gemeinsam prüfen', text: 'Warnungen zum selben Vorfall liegen in einer Akte. Dort steht auch der Grund der Entscheidung.' },
      ],
      limits: ['Das Produkt verspricht nicht, jeden Angriff zu verhindern. Es hilft Ihnen, offene Prüfungen zu sehen.', 'Das Produkt wählt Ihre Sicherheitsregeln nicht aus. Diese legt Ihr Unternehmen fest.'],
    },
  },
  'it-infrastructure': {
    'tr-TR': {
      what: 'Bu ürün, şirketinizdeki bilgisayarları ve onların çalıştırdığı uygulamaları tek listede göstermeyi hedefliyor. Uygulamaları herkes için çalıştıran bilgisayara sunucu denir.',
      who: [
        { role: 'Bilgi işlem sorumlusu', gain: 'Sunucu kapanınca hangi uygulamanın duracağını bilir.' },
        { role: 'Depo sorumlusu', gain: 'Uygulamanın kapanacağı saati önceden öğrenir.' },
        { role: 'Bölüm müdürü', gain: 'Sorun çıkınca kimi arayacağını bilir.' },
      ],
      before: ['Sunucuların listesi bir kişinin aklında duruyor.', 'Bakım başlayınca çalışanların işi yarım kalıyor.', 'Bozulan cihazın sorumlusu bulunamıyor.'],
      after: ['Sunucular ve uygulamalar tek listede duruyor.', 'Ekip bakımdan etkilenecek işleri önceden görüyor.', 'Her cihazın yanında sorumlusunun adı yazıyor.'],
      flow: {
        title: 'Sunucu bakımı depo sayımıyla aynı güne geliyor',
        story: 'Bilgi işlem ekibi bir sunucuyu cumartesi saat 10.00’da bakıma alacak. Sunucu bakım sırasında iki saat kapalı kalacak. Depo ekibi de cumartesi günü ürünleri sayacak.',
        steps: [
          { who: 'Bilgi işlem sorumlusu', does: 'Sorumlu bakımın gününü ve saatini yazar.', screen: { title: 'Sunucu bakımı', rows: [['Bakım zamanı', 'Cumartesi, 10.00', 'plain'], ['Duracak uygulama', 'Aranıyor', 'wait']] } },
          { who: 'corecore', does: 'Sistem bu sunucuda depo uygulamasının çalıştığını gösterir. Aynı gün sayım olduğunu da bildirir.', screen: { title: 'Sunucu bakımı', rows: [['Bakım zamanı', 'Cumartesi, 10.00', 'wait'], ['Duracak uygulama', 'Depo uygulaması', 'stop'], ['Depo sayımı', 'Cumartesi, bütün gün', 'stop']] } },
        ],
        choice: {
          title: 'Bilgi işlem sorumlusu bakım gününe karar verir',
          options: [
            { label: 'Bakımı pazar gününe alır', steps: [
              { who: 'Bilgi işlem sorumlusu', does: 'Sorumlu yeni günü yazar ve depo ekibine haber verir.', screen: { title: 'Sunucu bakımı', rows: [['Bakım zamanı', 'Pazar, 10.00', 'ok'], ['Duracak uygulama', 'Depo uygulaması', 'plain'], ['Depo sayımı', 'Cumartesi, bütün gün', 'ok']] } },
              { who: 'Depo sorumlusu', does: 'Depo ekibi sayımı cumartesi günü bitirir. Sunucu pazar günü bakıma girer.', screen: { title: 'Hafta sonu işleri', rows: [['Depo sayımı', 'Bitti', 'ok'], ['Sunucu bakımı', 'Pazar günü yapılacak', 'ok']] } },
            ] },
            { label: 'Günü değiştirmez', steps: [
              { who: 'Depo sorumlusu', does: 'Saat 10.00’da depo uygulaması kapanır. Ekip saydığı ürünleri kaydedemez.', screen: { title: 'Hafta sonu işleri', rows: [['Depo sayımı', 'Yarım kaldı', 'stop'], ['Sunucu bakımı', 'Sürüyor', 'wait']] } },
              { who: 'Bilgi işlem sorumlusu', does: 'Sorumlu uygulamayı iki saat sonra açar. Depo ekibi sayıma geç devam eder.', screen: { title: 'Hafta sonu işleri', rows: [['Depo sayımı', 'İki saat gecikti', 'stop'], ['Sunucu bakımı', 'Bitti', 'ok']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Cihaz listesi', text: 'Her bilgisayarın yeri ve sorumlusu listede yazar. Yeni cihaz aynı listeye eklenir.' },
        { title: 'Birbirine bağlı işler', text: 'Liste hangi uygulamanın hangi sunucuda çalıştığını gösterir. Ekip sunucuyu kapatmadan önce buna bakar.' },
        { title: 'Bakım takvimi', text: 'Bütün bakımlar tek takvimde durur. Takvim, aynı saate gelen önemli işleri işaretler.' },
      ],
      limits: ['Ürün bozulan cihazı tamir etmez. Tamiri ekibiniz ya da servis yapar.', 'Ürün listeye yazılmayan bir işi bilemez. Önemli günleri bölümleriniz bildirir.'],
    },
    'en-GB': {
      what: 'This product is meant to show your company’s computers and their applications in one list. A computer that runs applications for everyone is called a server.',
      who: [
        { role: 'IT manager', gain: 'Knows which application stops when a server is switched off.' },
        { role: 'Warehouse manager', gain: 'Learns in advance when the application will be unavailable.' },
        { role: 'Department manager', gain: 'Knows whom to call when there is a problem.' },
      ],
      before: ['The list of servers is in one person’s head.', 'Maintenance starts and people cannot finish their work.', 'Nobody knows who is responsible for a broken device.'],
      after: ['Servers and applications are in one list.', 'The team sees in advance which work maintenance will affect.', 'Each device is listed with the name of the person responsible.'],
      flow: {
        title: 'Server maintenance falls on the day of the stock count',
        story: 'The IT team plans server maintenance for Saturday at 10:00. The server will be off for two hours. The warehouse team will count products on Saturday too.',
        steps: [
          { who: 'IT manager', does: 'The IT manager enters the day and time of the maintenance.', screen: { title: 'Server maintenance', rows: [['Maintenance time', 'Saturday, 10:00', 'plain'], ['Application that stops', 'Searching', 'wait']] } },
          { who: 'corecore', does: 'The system shows that the warehouse application runs on this server. It also reports Saturday’s stock count.', screen: { title: 'Server maintenance', rows: [['Maintenance time', 'Saturday, 10:00', 'wait'], ['Application that stops', 'Warehouse application', 'stop'], ['Stock count', 'Saturday, all day', 'stop']] } },
        ],
        choice: {
          title: 'The IT manager decides on the maintenance day',
          options: [
            { label: 'Moves the maintenance to Sunday', steps: [
              { who: 'IT manager', does: 'The IT manager enters the new day and tells the warehouse team.', screen: { title: 'Server maintenance', rows: [['Maintenance time', 'Sunday, 10:00', 'ok'], ['Application that stops', 'Warehouse application', 'plain'], ['Stock count', 'Saturday, all day', 'ok']] } },
              { who: 'Warehouse manager', does: 'The warehouse team finishes the count on Saturday. Server maintenance follows on Sunday.', screen: { title: 'Weekend work', rows: [['Stock count', 'Finished', 'ok'], ['Server maintenance', 'Planned for Sunday', 'ok']] } },
            ] },
            { label: 'Keeps the day', steps: [
              { who: 'Warehouse manager', does: 'At 10:00 the warehouse application stops. The team cannot record the products it has counted.', screen: { title: 'Weekend work', rows: [['Stock count', 'Interrupted', 'stop'], ['Server maintenance', 'In progress', 'wait']] } },
              { who: 'IT manager', does: 'The IT manager restarts the application two hours later. The warehouse team continues the count late.', screen: { title: 'Weekend work', rows: [['Stock count', 'Two hours late', 'stop'], ['Server maintenance', 'Finished', 'ok']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'List of devices', text: 'The list shows where each computer is and who is responsible for it. New devices join the same list.' },
        { title: 'What depends on what', text: 'The list shows which application runs on which server. The team checks this before switching a server off.' },
        { title: 'Maintenance calendar', text: 'All maintenance is in one calendar. The calendar marks important work planned for the same time.' },
      ],
      limits: ['The product does not repair broken devices. Your team or a repair service does that.', 'The product cannot know about work that is not listed. Your departments report important days.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Computer Ihres Unternehmens und deren Anwendungen in einer Liste zeigen. Ein Computer, der Anwendungen für alle ausführt, heißt Server.',
      who: [
        { role: 'IT-Leitung', gain: 'Weiß, welche Anwendung ausfällt, wenn ein Server abgeschaltet wird.' },
        { role: 'Lagerleitung', gain: 'Erfährt vorher, wann die Anwendung nicht läuft.' },
        { role: 'Abteilungsleitung', gain: 'Weiß, wen sie bei einem Problem anruft.' },
      ],
      before: ['Die Liste der Server hat nur eine Person im Kopf.', 'Die Wartung beginnt, und angefangene Arbeit bleibt liegen.', 'Niemand weiß, wer für ein defektes Gerät zuständig ist.'],
      after: ['Server und Anwendungen stehen in einer Liste.', 'Das Team sieht vorher, welche Arbeit die Wartung betrifft.', 'Bei jedem Gerät steht der Name der zuständigen Person.'],
      flow: {
        title: 'Die Serverwartung fällt auf den Tag der Lagerzählung',
        story: 'Das IT-Team plant eine Serverwartung für Samstag um 10:00 Uhr. Der Server ist dann zwei Stunden aus. Auch das Lagerteam zählt am Samstag die Ware.',
        steps: [
          { who: 'IT-Leitung', does: 'Die IT-Leitung trägt Tag und Uhrzeit der Wartung ein.', screen: { title: 'Serverwartung', rows: [['Zeit der Wartung', 'Samstag, 10:00 Uhr', 'plain'], ['Betroffene Anwendung', 'Wird gesucht', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt, dass die Lageranwendung auf diesem Server läuft. Es meldet auch die Zählung am Samstag.', screen: { title: 'Serverwartung', rows: [['Zeit der Wartung', 'Samstag, 10:00 Uhr', 'wait'], ['Betroffene Anwendung', 'Lageranwendung', 'stop'], ['Lagerzählung', 'Samstag, ganzer Tag', 'stop']] } },
        ],
        choice: {
          title: 'Die IT-Leitung entscheidet über den Tag der Wartung',
          options: [
            { label: 'Verschiebt die Wartung auf Sonntag', steps: [
              { who: 'IT-Leitung', does: 'Die IT-Leitung trägt den neuen Tag ein und informiert das Lagerteam.', screen: { title: 'Serverwartung', rows: [['Zeit der Wartung', 'Sonntag, 10:00 Uhr', 'ok'], ['Betroffene Anwendung', 'Lageranwendung', 'plain'], ['Lagerzählung', 'Samstag, ganzer Tag', 'ok']] } },
              { who: 'Lagerleitung', does: 'Das Lagerteam beendet die Zählung am Samstag. Die Wartung des Servers folgt am Sonntag.', screen: { title: 'Arbeit am Wochenende', rows: [['Lagerzählung', 'Beendet', 'ok'], ['Serverwartung', 'Für Sonntag geplant', 'ok']] } },
            ] },
            { label: 'Lässt den Tag unverändert', steps: [
              { who: 'Lagerleitung', does: 'Um 10:00 Uhr stoppt die Lageranwendung. Das Team kann die gezählte Ware nicht eintragen.', screen: { title: 'Arbeit am Wochenende', rows: [['Lagerzählung', 'Unterbrochen', 'stop'], ['Serverwartung', 'Läuft', 'wait']] } },
              { who: 'IT-Leitung', does: 'Die IT-Leitung startet die Anwendung zwei Stunden später wieder. Das Lagerteam zählt verspätet weiter.', screen: { title: 'Arbeit am Wochenende', rows: [['Lagerzählung', 'Zwei Stunden verspätet', 'stop'], ['Serverwartung', 'Beendet', 'ok']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Liste der Geräte', text: 'Die Liste zeigt Standort und zuständige Person jedes Computers. Neue Geräte kommen in dieselbe Liste.' },
        { title: 'Was voneinander abhängt', text: 'Die Liste zeigt, welche Anwendung auf welchem Server läuft. Das Team prüft das vor jedem Abschalten.' },
        { title: 'Wartungskalender', text: 'Alle Wartungen stehen in einem Kalender. Er markiert wichtige Arbeiten zur selben Zeit.' },
      ],
      limits: ['Das Produkt repariert keine defekten Geräte. Das macht Ihr Team oder ein Reparaturdienst.', 'Das Produkt kennt keine Arbeiten, die nicht eingetragen sind. Ihre Abteilungen melden wichtige Tage.'],
    },
  },
  'mobile-deployment': {
    'tr-TR': {
      what: 'Bu ürün, telefon uygulamanızın yeni hâlini kontrol edip telefonlara göndermeyi hedefliyor. Uygulamanın her yeni hâline sürüm denir. Hata bulunan sürüm gönderilmeden durdurulabilecek.',
      who: [
        { role: 'Uygulama geliştirici', gain: 'Hatayı uygulama telefonlara gitmeden görür.' },
        { role: 'Uygulama sorumlusu', gain: 'Hangi telefonda hangi sürümün olduğunu bilir.' },
        { role: 'Kurye', gain: 'Güncellemeden sonra da işini telefonla yapabilir.' },
      ],
      before: ['Geliştirici her sürümü aklındaki listeyle deniyor.', 'Yeni sürüm bütün telefonlara aynı anda gidiyor.', 'Hata çıkınca hangi telefonun etkilendiği bilinmiyor.'],
      after: ['Her sürüm aynı denemelerden geçiyor.', 'Yeni sürüm önce az sayıda telefona gidiyor.', 'Ekran her telefondaki sürümü gösteriyor.'],
      flow: {
        title: 'Kurye uygulamasının yeni sürümü hazırlanıyor',
        story: 'Bir şirketin 200 kuryesi teslimatları telefon uygulamasına yazıyor. Kuryeler bazen internet olmayan yerlerde çalışıyor. Geliştirici uygulamanın yeni sürümünü hazırladı.',
        steps: [
          { who: 'Uygulama geliştirici', does: 'Geliştirici yeni sürümü denemeye gönderir.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Giriş denemesi', 'Sırada', 'wait'], ['İnternetsiz kayıt denemesi', 'Sırada', 'wait'], ['Yeni sürümü alan telefon', '0', 'plain']] } },
          { who: 'corecore', does: 'Sistem iki denemeyi yapar. İnternet yokken yazılan teslimat kaybolur.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Giriş denemesi', 'Geçti', 'ok'], ['İnternetsiz kayıt denemesi', 'Kaldı', 'stop'], ['Yeni sürümü alan telefon', '0', 'plain']] } },
        ],
        choice: {
          title: 'Uygulama sorumlusu yeni sürüm için karar verir',
          options: [
            { label: 'Gönderimi durdurur ve düzeltme ister', steps: [
              { who: 'Uygulama geliştirici', does: 'Geliştirici hatayı düzeltir ve iki denemeyi yeniden başlatır.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Giriş denemesi', 'Geçti', 'ok'], ['İnternetsiz kayıt denemesi', 'Geçti', 'ok'], ['Yeni sürümü alan telefon', '0', 'plain']] } },
              { who: 'Uygulama sorumlusu', does: 'Sorumlu sürümü önce 10 telefona gönderir. Sorun çıkmazsa kalan telefonlara da gönderir.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Yeni sürümü alan telefon', '10', 'ok'], ['Sırada bekleyen telefon', '190', 'wait'], ['Bildirilen sorun', 'Yok', 'ok']] } },
            ] },
            { label: 'Sürümü hemen bütün telefonlara gönderir', steps: [
              { who: 'Kurye', does: 'Kurye internet olmayan bir binada teslimatı yazar. Kayıt telefondan kaybolur.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Yeni sürümü alan telefon', '200', 'stop'], ['İnternetsiz kayıt', 'Kayboluyor', 'stop']] } },
              { who: 'Uygulama sorumlusu', does: 'Sorumlu eski sürümü yeniden gönderir. Kuryeler kaybolan teslimatları tekrar yazar.', screen: { title: 'Kurye uygulaması, yeni sürüm', rows: [['Eski sürüme dönecek telefon', '200', 'wait'], ['Yapılacak iş', 'Hatayı düzeltin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Her sürüme aynı deneme', text: 'Ekip önemli denemeleri bir kez listeler. Sistem bu listeyi her yeni sürümde baştan uygular.' },
        { title: 'Adım adım gönderim', text: 'Sürüm önce küçük bir gruba gider. Sorumlu sorun görürse gönderimi durdurur.' },
        { title: 'Telefondaki sürüm', text: 'Liste her telefon grubunda hangi sürümün kurulu olduğunu gösterir. Güncellemesi yarım kalan telefonlar ayrı görünür.' },
      ],
      limits: ['Ürün listede olmayan bir hatayı bulamayabilir. Hangi denemelerin yapılacağını ekibiniz seçer.', 'Ürün uygulama mağazasının onayını veremez. Mağaza kendi kararını verir.'],
    },
    'en-GB': {
      what: 'This product is meant to check new versions of your phone application and distribute them. A version is the application after a change. A faulty version can be stopped first.',
      who: [
        { role: 'Application developer', gain: 'Sees a fault before the application reaches the phones.' },
        { role: 'Application manager', gain: 'Knows which version is on which phone.' },
        { role: 'Courier', gain: 'Can still work with the phone after an update.' },
      ],
      before: ['The developer tests each version from memory.', 'A new version goes to all phones at the same time.', 'When a fault appears, nobody knows which phones have it.'],
      after: ['Every version goes through the same tests.', 'A new version goes to a small number of phones first.', 'The screen shows the version on each phone.'],
      flow: {
        title: 'A new version of the courier application is being prepared',
        story: 'A company’s 200 couriers record deliveries in a phone application. They sometimes work in places without internet. The developer has prepared a new version.',
        steps: [
          { who: 'Application developer', does: 'The developer sends the new version for testing.', screen: { title: 'Courier application, new version', rows: [['Sign-in test', 'Next in line', 'wait'], ['Test without internet', 'Next in line', 'wait'], ['Phones with the new version', '0', 'plain']] } },
          { who: 'corecore', does: 'The system runs both tests. A delivery recorded without internet is lost.', screen: { title: 'Courier application, new version', rows: [['Sign-in test', 'Passed', 'ok'], ['Test without internet', 'Failed', 'stop'], ['Phones with the new version', '0', 'plain']] } },
        ],
        choice: {
          title: 'The application manager decides about the new version',
          options: [
            { label: 'Stops the version and asks for a correction', steps: [
              { who: 'Application developer', does: 'The developer corrects the fault and starts both tests again.', screen: { title: 'Courier application, new version', rows: [['Sign-in test', 'Passed', 'ok'], ['Test without internet', 'Passed', 'ok'], ['Phones with the new version', '0', 'plain']] } },
              { who: 'Application manager', does: 'The manager sends the version to 10 phones first. If all goes well, the others follow.', screen: { title: 'Courier application, new version', rows: [['Phones with the new version', '10', 'ok'], ['Phones still waiting', '190', 'wait'], ['Problems reported', 'None', 'ok']] } },
            ] },
            { label: 'Sends the version to all phones at once', steps: [
              { who: 'Courier', does: 'A courier records a delivery in a building without internet. The record disappears from the phone.', screen: { title: 'Courier application, new version', rows: [['Phones with the new version', '200', 'stop'], ['Records without internet', 'Are being lost', 'stop']] } },
              { who: 'Application manager', does: 'The manager sends the old version again. The couriers have to re-enter the lost deliveries.', screen: { title: 'Courier application, new version', rows: [['Phones returning to the old version', '200', 'wait'], ['Next task', 'Correct the fault', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'The same tests for every version', text: 'The team lists the important tests once. The system runs the whole list for each new version.' },
        { title: 'Sending step by step', text: 'A version goes to a small group first. The manager stops it if there is a problem.' },
        { title: 'Version on the phone', text: 'The list shows which version each group of phones has. Phones with an unfinished update are shown separately.' },
      ],
      limits: ['The product may miss a fault that no test covers. Your team chooses which tests to run.', 'The product cannot give approval for an app store. The store makes its own decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll neue Versionen Ihrer Telefon-App prüfen und an Telefone senden. Eine Version ist die App nach einer Änderung. Fehlerhafte Versionen sollen sich vorher stoppen lassen.',
      who: [
        { role: 'App-Entwicklung', gain: 'Sieht einen Fehler, bevor die App auf die Telefone kommt.' },
        { role: 'App-Verantwortliche', gain: 'Wissen, welche Version auf welchem Telefon ist.' },
        { role: 'Kurierin oder Kurier', gain: 'Kann auch nach einem Update mit dem Telefon arbeiten.' },
      ],
      before: ['Die Entwicklung testet jede Version aus dem Gedächtnis.', 'Eine neue Version geht gleichzeitig an alle Telefone.', 'Bei einem Fehler weiß niemand, welche Telefone betroffen sind.'],
      after: ['Jede Version durchläuft dieselben Tests.', 'Eine neue Version geht zuerst an wenige Telefone.', 'Der Bildschirm zeigt die Version auf jedem Telefon.'],
      flow: {
        title: 'Eine neue Version der Kurier-App entsteht',
        story: 'Die 200 Kuriere eines Unternehmens tragen Lieferungen in eine App ein. Manchmal arbeiten sie an Orten ohne Internet. Die Entwicklung hat eine neue Version vorbereitet.',
        steps: [
          { who: 'App-Entwicklung', does: 'Die Entwicklung gibt die neue Version in den Test.', screen: { title: 'Kurier-App, neue Version', rows: [['Test der Anmeldung', 'Steht an', 'wait'], ['Test ohne Internet', 'Steht an', 'wait'], ['Telefone mit neuer Version', '0', 'plain']] } },
          { who: 'corecore', does: 'Das System führt beide Tests durch. Eine ohne Internet eingetragene Lieferung geht verloren.', screen: { title: 'Kurier-App, neue Version', rows: [['Test der Anmeldung', 'Bestanden', 'ok'], ['Test ohne Internet', 'Nicht bestanden', 'stop'], ['Telefone mit neuer Version', '0', 'plain']] } },
        ],
        choice: {
          title: 'Die App-Verantwortliche entscheidet über die neue Version',
          options: [
            { label: 'Stoppt die Version und verlangt eine Korrektur', steps: [
              { who: 'App-Entwicklung', does: 'Die Entwicklung behebt den Fehler und startet beide Tests noch einmal.', screen: { title: 'Kurier-App, neue Version', rows: [['Test der Anmeldung', 'Bestanden', 'ok'], ['Test ohne Internet', 'Bestanden', 'ok'], ['Telefone mit neuer Version', '0', 'plain']] } },
              { who: 'App-Verantwortliche', does: 'Die Verantwortliche sendet die Version zuerst an 10 Telefone. Läuft alles gut, folgen die übrigen.', screen: { title: 'Kurier-App, neue Version', rows: [['Telefone mit neuer Version', '10', 'ok'], ['Wartende Telefone', '190', 'wait'], ['Gemeldete Probleme', 'Keine', 'ok']] } },
            ] },
            { label: 'Sendet die Version sofort an alle Telefone', steps: [
              { who: 'Kurier', does: 'Ein Kurier trägt in einem Gebäude ohne Internet eine Lieferung ein. Der Eintrag verschwindet vom Telefon.', screen: { title: 'Kurier-App, neue Version', rows: [['Telefone mit neuer Version', '200', 'stop'], ['Einträge ohne Internet', 'Gehen verloren', 'stop']] } },
              { who: 'App-Verantwortliche', does: 'Die Verantwortliche sendet wieder die alte Version. Verlorene Lieferungen müssen die Kuriere neu eintragen.', screen: { title: 'Kurier-App, neue Version', rows: [['Telefone zurück zur alten Version', '200', 'wait'], ['Nächste Aufgabe', 'Fehler beheben', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Gleiche Tests für jede Version', text: 'Das Team schreibt wichtige Tests einmal auf. Das System führt die ganze Liste bei jeder Version aus.' },
        { title: 'Schrittweise senden', text: 'Eine Version geht zuerst an eine kleine Gruppe. Bei einem Problem stoppt die Verantwortliche das Senden.' },
        { title: 'Version auf dem Telefon', text: 'Die Liste zeigt die Version jeder Telefongruppe. Telefone mit unfertigem Update stehen getrennt.' },
      ],
      limits: ['Das Produkt kann Fehler übersehen, die kein Test abdeckt. Ihr Team wählt die Tests aus.', 'Das Produkt kann keine Freigabe für einen App-Store geben. Der Store entscheidet selbst.'],
    },
  },
  'relational-databases': {
    'tr-TR': {
      what: 'Bu ürün, şirketinizin kayıtlarını birbirine bağlı tablolarda tutmayı hedefliyor. Kayıtların durduğu bu yere veritabanı denir. Örneğin bir paket kaydı, ait olduğu siparişe bağlanacak.',
      who: [
        { role: 'Yazılım geliştirici', gain: 'Bir siparişin bütün paketlerini tek numarayla bulur.' },
        { role: 'Müşteri hizmetleri', gain: 'Müşteriye her paketin gününü ayrı söyler.' },
        { role: 'Veritabanı sorumlusu', gain: 'Bir tabloyu değiştirmeden önce bağlı kayıtları görür.' },
      ],
      before: ['Aynı müşterinin adresi üç ayrı tabloda yazıyor.', 'İkinci paketin tarihi birincinin üstüne yazılıyor.', 'Silinen siparişin paketleri sahipsiz kalıyor.'],
      after: ['Adres tek yerde duruyor. Siparişler bu adrese bağlanıyor.', 'Her paketin tarihi kendi satırında duruyor.', 'Veritabanı, paketi olan siparişin silinmesini engelliyor.'],
      flow: {
        title: 'Bir sipariş iki paketle yola çıkıyor',
        story: 'Müşteri 72 numaralı siparişte masa ve sandalye aldı. Masa 3 Haziran’da teslim edildi. Sandalye ayrı bir paketle 5 Haziran’da gelecek.',
        steps: [
          { who: 'Yazılım geliştirici', does: 'Geliştirici siparişin kaydını açar. Kayıtta tek bir teslim günü alanı vardır.', screen: { title: 'Siparişler tablosu', rows: [['Sipariş numarası', '72', 'plain'], ['Teslim günü', '3 Haziran', 'ok']] } },
          { who: 'corecore', does: 'Sistem bu siparişe ait iki paket olduğunu gösterir. İkinci paketin günü için yer yoktur.', screen: { title: 'Sipariş 72, paketler', rows: [['Masa paketi', '3 Haziran, teslim edildi', 'ok'], ['Sandalye paketi', 'Günü yazılacak yer yok', 'stop']] } },
        ],
        choice: {
          title: 'Geliştirici ikinci paketin gününü kaydeder',
          options: [
            { label: 'Her paket için ayrı satır açar', steps: [
              { who: 'Yazılım geliştirici', does: 'Geliştirici paketler için yeni bir tablo açar. İki satıra da sipariş numarasını yazar.', screen: { title: 'Paketler tablosu', rows: [['Masa, sipariş 72', '3 Haziran, teslim edildi', 'ok'], ['Sandalye, sipariş 72', '5 Haziran, yolda', 'wait']] } },
              { who: 'Müşteri hizmetleri', does: 'Çalışan sipariş numarasını yazar ve iki paketi birlikte görür.', screen: { title: 'Sipariş 72, paketler', rows: [['Masa paketi', '3 Haziran, teslim edildi', 'ok'], ['Sandalye paketi', '5 Haziran, yolda', 'wait'], ['Müşteriye verilecek bilgi', 'Sandalye yolda', 'ok']] } },
            ] },
            { label: 'Eski günün üstüne yenisini yazar', steps: [
              { who: 'Yazılım geliştirici', does: 'Geliştirici tek alana ikinci paketin gününü yazar. Masanın teslim günü kaybolur.', screen: { title: 'Siparişler tablosu', rows: [['Sipariş numarası', '72', 'plain'], ['Teslim günü', '5 Haziran', 'stop']] } },
              { who: 'Müşteri hizmetleri', does: 'Çalışan masanın da yolda olduğunu sanır. Müşteriye yanlış bilgi verir.', screen: { title: 'Sipariş 72, paketler', rows: [['Masa paketi', 'Teslim günü kayboldu', 'stop'], ['Sandalye paketi', '5 Haziran, yolda', 'wait'], ['Müşteriye verilen bilgi', 'İki paket de yolda', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Birbirine bağlı tablolar', text: 'Müşteri, sipariş ve paket ayrı tablolarda durur. Ortak numaralar bu kayıtları birbirine bağlar.' },
        { title: 'Yanlış kaydı geri çevirme', text: 'Paket, var olmayan bir siparişe bağlanamaz. Veritabanı böyle bir kaydı kabul etmez.' },
        { title: 'Değişiklikten önce kontrol', text: 'Sorumlu bir tabloyu değiştirmeden önce bağlı tabloları görür. Etkilenecek raporlar da listede yer alır.' },
      ],
      limits: ['Ürün tabloları sizin yerinize tasarlamaz. Hangi kaydın neye bağlanacağını geliştiriciniz seçer.', 'Ürün yanlış yazılan bir tarihin doğrusunu bilemez. Bilgiyi giren kişi kontrol eder.'],
    },
    'en-GB': {
      what: 'This product is meant to keep your company’s records in linked tables. The place where records are kept is called a database. For example, each parcel record will link to its order.',
      who: [
        { role: 'Software developer', gain: 'Finds all parcels of an order with one number.' },
        { role: 'Customer service', gain: 'Tells the customer the day for each parcel separately.' },
        { role: 'Database administrator', gain: 'Sees linked records before changing a table.' },
      ],
      before: ['The same customer’s address is written in three separate tables.', 'The second parcel’s date is written over the first.', 'When an order is deleted, its parcels belong to nothing.'],
      after: ['The address is kept in one place and orders link to it.', 'Each parcel’s date is kept in its own row.', 'The database prevents deleting an order that still has parcels.'],
      flow: {
        title: 'One order leaves in two parcels',
        story: 'A customer bought a desk and a chair in order 72. The desk was delivered on 3 June. The chair will come in a separate parcel on 5 June.',
        steps: [
          { who: 'Software developer', does: 'The developer opens the order record. It has only one field for the delivery day.', screen: { title: 'Orders table', rows: [['Order number', '72', 'plain'], ['Delivery day', '3 June', 'ok']] } },
          { who: 'corecore', does: 'The system shows two parcels for this order. There is no place for the second parcel’s day.', screen: { title: 'Order 72, parcels', rows: [['Desk parcel', '3 June, delivered', 'ok'], ['Chair parcel', 'No place for its day', 'stop']] } },
        ],
        choice: {
          title: 'The developer records the day for the second parcel',
          options: [
            { label: 'Opens a separate row for each parcel', steps: [
              { who: 'Software developer', does: 'The developer creates a new table for parcels. Both rows carry the order number.', screen: { title: 'Parcels table', rows: [['Desk, order 72', '3 June, delivered', 'ok'], ['Chair, order 72', '5 June, on its way', 'wait']] } },
              { who: 'Customer service', does: 'The employee enters the order number and sees both parcels together.', screen: { title: 'Order 72, parcels', rows: [['Desk parcel', '3 June, delivered', 'ok'], ['Chair parcel', '5 June, on its way', 'wait'], ['What to tell the customer', 'The chair is on its way', 'ok']] } },
            ] },
            { label: 'Writes the new day over the old one', steps: [
              { who: 'Software developer', does: 'The developer writes the second parcel’s day in the only field. The desk’s delivery day is lost.', screen: { title: 'Orders table', rows: [['Order number', '72', 'plain'], ['Delivery day', '5 June', 'stop']] } },
              { who: 'Customer service', does: 'The employee thinks the desk is still on its way too. The customer is told something wrong.', screen: { title: 'Order 72, parcels', rows: [['Desk parcel', 'Delivery day lost', 'stop'], ['Chair parcel', '5 June, on its way', 'wait'], ['What the customer was told', 'Both parcels are on their way', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Linked tables', text: 'Customers, orders and parcels are kept in separate tables. Shared numbers link these records to each other.' },
        { title: 'Refusing wrong records', text: 'A parcel cannot be linked to an order that does not exist. The database does not accept such a record.' },
        { title: 'Checking before a change', text: 'The administrator sees linked tables before changing a table. Reports that would be affected are listed too.' },
      ],
      limits: ['The product does not design the tables for you. Your developer chooses which record links to which.', 'The product cannot know the right date if a wrong one is entered. The person entering it checks.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Einträge Ihres Unternehmens in verbundenen Tabellen speichern. Dieser Speicherort heißt Datenbank. Jedes Paket soll zum Beispiel mit seiner Bestellung verbunden sein.',
      who: [
        { role: 'Softwareentwicklung', gain: 'Findet alle Pakete einer Bestellung mit einer Nummer.' },
        { role: 'Kundenservice', gain: 'Nennt der Kundschaft den Liefertag jedes Pakets einzeln.' },
        { role: 'Datenbankverwaltung', gain: 'Sieht verbundene Einträge, bevor sie eine Tabelle ändert.' },
      ],
      before: ['Dieselbe Kundenadresse steht in drei verschiedenen Tabellen.', 'Das Datum des zweiten Pakets überschreibt das erste.', 'Nach dem Löschen einer Bestellung gehören ihre Pakete zu nichts mehr.'],
      after: ['Die Adresse steht an einer Stelle, und Bestellungen verweisen darauf.', 'Das Datum jedes Pakets steht in einer eigenen Zeile.', 'Die Datenbank verhindert das Löschen einer Bestellung mit Paketen.'],
      flow: {
        title: 'Eine Bestellung geht in zwei Paketen auf den Weg',
        story: 'Eine Kundin hat mit Bestellung 72 Tisch und Stuhl gekauft. Der Tisch kam am 3. Juni an. Der Stuhl kommt in einem eigenen Paket am 5. Juni.',
        steps: [
          { who: 'Softwareentwicklung', does: 'Die Entwicklung öffnet die Bestellung. Dort gibt es nur ein Feld für den Liefertag.', screen: { title: 'Tabelle der Bestellungen', rows: [['Bestellnummer', '72', 'plain'], ['Liefertag', '3. Juni', 'ok']] } },
          { who: 'corecore', does: 'Das System zeigt zwei Pakete zu dieser Bestellung. Für den zweiten Liefertag fehlt der Platz.', screen: { title: 'Bestellung 72, Pakete', rows: [['Paket mit Tisch', '3. Juni, geliefert', 'ok'], ['Paket mit Stuhl', 'Kein Platz für den Tag', 'stop']] } },
        ],
        choice: {
          title: 'Die Entwicklung speichert den Tag des zweiten Pakets',
          options: [
            { label: 'Legt für jedes Paket eine eigene Zeile an', steps: [
              { who: 'Softwareentwicklung', does: 'Die Entwicklung legt eine neue Tabelle für Pakete an. Beide Zeilen enthalten die Bestellnummer.', screen: { title: 'Tabelle der Pakete', rows: [['Tisch, Bestellung 72', '3. Juni, geliefert', 'ok'], ['Stuhl, Bestellung 72', '5. Juni, unterwegs', 'wait']] } },
              { who: 'Kundenservice', does: 'Der Kundenservice gibt die Bestellnummer ein und sieht beide Pakete zusammen.', screen: { title: 'Bestellung 72, Pakete', rows: [['Paket mit Tisch', '3. Juni, geliefert', 'ok'], ['Paket mit Stuhl', '5. Juni, unterwegs', 'wait'], ['Auskunft an die Kundin', 'Der Stuhl ist unterwegs', 'ok']] } },
            ] },
            { label: 'Überschreibt den alten Tag mit dem neuen', steps: [
              { who: 'Softwareentwicklung', does: 'Die Entwicklung trägt den zweiten Tag in das einzige Feld ein. Der Liefertag des Tisches geht verloren.', screen: { title: 'Tabelle der Bestellungen', rows: [['Bestellnummer', '72', 'plain'], ['Liefertag', '5. Juni', 'stop']] } },
              { who: 'Kundenservice', does: 'Der Kundenservice hält auch den Tisch für unterwegs. Die Kundin bekommt eine falsche Auskunft.', screen: { title: 'Bestellung 72, Pakete', rows: [['Paket mit Tisch', 'Liefertag verloren', 'stop'], ['Paket mit Stuhl', '5. Juni, unterwegs', 'wait'], ['Auskunft an die Kundin', 'Beide Pakete sind unterwegs', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Verbundene Tabellen', text: 'Kundschaft, Bestellungen und Pakete stehen in getrennten Tabellen. Gemeinsame Nummern verbinden diese Einträge.' },
        { title: 'Falsche Einträge ablehnen', text: 'Ein Paket lässt sich nicht mit einer fehlenden Bestellung verbinden. Die Datenbank nimmt so einen Eintrag nicht an.' },
        { title: 'Prüfung vor einer Änderung', text: 'Die Datenbankverwaltung sieht vor einer Änderung die verbundenen Tabellen. Auch betroffene Berichte stehen in der Liste.' },
      ],
      limits: ['Das Produkt entwirft die Tabellen nicht für Sie. Ihre Entwicklung wählt, welche Einträge verbunden werden.', 'Das Produkt erkennt ein falsch eingegebenes Datum nicht. Das prüft die Person, die es einträgt.'],
    },
  },
};
