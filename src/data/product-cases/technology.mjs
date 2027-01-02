export const technology = {
  'cybersecurity': {
    'tr-TR': {
      story: 'Ekibiniz şirketin bilgisayarlarında bir güvenlik kontrolü yapacak. Kontrol için son gün 15 Haziran.',
      options: ['12 Haziran’da kontrol', '18 Haziran’da kontrol'],
      results: [
        'Ekip kontrolü son günden önce tamamladı.',
        'Ekip kontrolü 3 gün geç yaptı.',
      ],
      why: 'Kontrol gecikirse bir güvenlik sorunu daha uzun süre fark edilmeyebilir. Gecikmeyi görürseniz nedenini sorabilirsiniz.',
    },
    'en-GB': {
      story: 'Your team has to do a security check on the company’s computers. The last day for the check is 15 June.',
      options: ['Check on 12 June', 'Check on 18 June'],
      results: [
        'The team finished the check before the last day.',
        'The team did the check 3 days late.',
      ],
      why: 'If a check is late, a security problem may go unnoticed for longer. When you see the delay, you can ask about the reason.',
    },
    'de-DE': {
      story: 'Ihr Team soll die Computer im Unternehmen auf Sicherheit prüfen. Der letzte Tag dafür ist der 15. Juni.',
      options: ['Prüfung am 12. Juni', 'Prüfung am 18. Juni'],
      results: [
        'Das Team hat die Prüfung vor dem letzten Tag abgeschlossen.',
        'Das Team hat 3 Tage zu spät geprüft.',
      ],
      why: 'Bei einer späten Prüfung bleibt ein Sicherheitsproblem vielleicht länger unbemerkt. Sehen Sie die Verspätung, können Sie nach dem Grund fragen.',
    },
  },
  'identity-management': {
    'tr-TR': {
      story: 'Şirketinizde ortak bir metin var. Bir çalışana bu metin için bir rol veriyorsunuz. Rol, çalışanın metinde neler yapabileceğini belirler.',
      options: ['Okur rolü verin', 'Editör rolü verin'],
      results: [
        'Çalışan metni okuyabilir ama değiştiremez.',
        'Çalışan metni hem okuyabilir hem değiştirebilir.',
      ],
      why: 'Herkese yalnız işi için gereken izni verin. O zaman metni yalnız okuyan kişi onu yanlışlıkla değiştiremez.',
    },
    'en-GB': {
      story: 'Your company has a shared text. You give an employee a role for this text. The role decides what the employee can do with it.',
      options: ['Give the reader role', 'Give the editor role'],
      results: [
        'The employee can read the text but cannot change it.',
        'The employee can both read and change the text.',
      ],
      why: 'Give people only the access they need for their work. Then someone who only reads the text cannot change it by mistake.',
    },
    'de-DE': {
      story: 'In Ihrem Unternehmen gibt es einen gemeinsamen Text. Sie geben einer Person aus dem Team eine Rolle für diesen Text. Die Rolle legt fest, was die Person mit dem Text tun darf.',
      options: ['Rolle „Leser“ geben', 'Rolle „Redaktion“ geben'],
      results: [
        'Die Person kann den Text lesen, aber nicht ändern.',
        'Die Person kann den Text lesen und auch ändern.',
      ],
      why: 'Geben Sie allen nur die Rechte, die sie für ihre Arbeit brauchen. Wer den Text nur liest, kann ihn dann nicht versehentlich ändern.',
    },
  },
  'it-infrastructure': {
    'tr-TR': {
      story: 'Şirketinizde 4 cihaz çalışıyor. Cihazlardan birinin adı N-21. Bu cihazın bakıma girmesi gerekiyor. Cihaz bakım sırasında çalışmıyor.',
      options: ['N-21 henüz bakımda değil', 'N-21 bakımda'],
      results: [
        'N-21 çalışıyor. 4 cihazın 4’ü de açık.',
        'N-21 adlı cihaz 14.00 ile 16.00 arasında bakımda. Bu sürede 4 cihazın 3’ü çalışıyor.',
      ],
      why: 'Bakım saatini önceden bilirseniz ekibinize haber verirsiniz. Kalan cihazların işe yetip yetmeyeceğini de önceden kontrol edersiniz.',
    },
    'en-GB': {
      story: 'Your company has 4 devices running. One of them is called N-21. This device needs maintenance. It does not run while the work is being done.',
      options: ['N-21 not under maintenance yet', 'N-21 under maintenance'],
      results: [
        'N-21 is running. All 4 of the 4 devices are on.',
        'N-21 is under maintenance from 2 pm to 4 pm. During this time, 3 of the 4 devices are running.',
      ],
      why: 'If you know the maintenance time in advance, you can tell your team. You can also check whether the other devices can handle the work.',
    },
    'de-DE': {
      story: 'In Ihrem Unternehmen laufen 4 Geräte. Eines davon heißt N-21. Dieses Gerät muss gewartet werden. Während der Wartung läuft es nicht.',
      options: ['N-21 noch nicht in Wartung', 'N-21 in Wartung'],
      results: [
        'N-21 läuft. Von 4 Geräten sind alle 4 eingeschaltet.',
        'N-21 wird von 14 bis 16 Uhr gewartet. In dieser Zeit laufen 3 von 4 Geräten.',
      ],
      why: 'Kennen Sie die Wartungszeit vorher, können Sie Ihr Team informieren. Sie können auch prüfen, ob die übrigen Geräte für die Arbeit reichen.',
    },
  },
  'cloud-hosting': {
    'tr-TR': {
      story: 'İnternet siteniz bir sunucuda çalışıyor. Sunucu, siteyi ziyaretçilere gösteren bilgisayardır. Bir ziyaretçi sayfa açınca sunucuya bir istek gider. Her sunucu saniyede en çok 100 istek karşılıyor.',
      options: ['Saniyede 60 istek', 'Saniyede 120 istek', 'Saniyede 280 istek'],
      results: [
        'Siteyi 1 sunucu çalıştırıyor. Sunucu, gücünün %60’ını kullanıyor.',
        'Siteyi 2 sunucu çalıştırıyor. Sunucular, toplam güçlerinin %60’ını kullanıyor.',
        'Siteyi 3 sunucu çalıştırıyor. Sunucular, toplam güçlerinin %93,33’ünü kullanıyor.',
      ],
      why: 'Sunucular sınıra yaklaşınca site yavaşlayabilir. İstek sayısını izlerseniz ne zaman yeni sunucu gerektiğini görürsünüz.',
    },
    'en-GB': {
      story: 'Your website runs on a server. A server is a computer that shows the site to visitors. When a visitor opens a page, a request goes to the server. Each server can handle up to 100 requests per second.',
      options: ['60 requests per second', '120 requests per second', '280 requests per second'],
      results: [
        'The site runs on 1 server. The server is using 60% of its capacity.',
        'The site runs on 2 servers. Together they are using 60% of their capacity.',
        'The site runs on 3 servers. Together they are using 93.33% of their capacity.',
      ],
      why: 'When servers get close to their limit, the site may slow down. If you watch the number of requests, you see when you need another server.',
    },
    'de-DE': {
      story: 'Ihre Website läuft auf einem Server. Ein Server ist ein Computer, der die Website an Besuchende ausliefert. Öffnet jemand eine Seite, geht eine Anfrage an den Server. Jeder Server schafft höchstens 100 Anfragen pro Sekunde.',
      options: ['60 Anfragen pro Sekunde', '120 Anfragen pro Sekunde', '280 Anfragen pro Sekunde'],
      results: [
        'Die Website läuft auf 1 Server. Der Server ist zu 60 % ausgelastet.',
        'Die Website läuft auf 2 Servern. Zusammen sind sie zu 60 % ausgelastet.',
        'Die Website läuft auf 3 Servern. Zusammen sind sie zu 93,33 % ausgelastet.',
      ],
      why: 'Kommen die Server an ihre Grenze, kann die Website langsamer werden. Beobachten Sie die Anfragen, sehen Sie, wann ein weiterer Server nötig ist.',
    },
  },
  'relational-databases': {
    'tr-TR': {
      story: 'Siparişlerinizi ve müşterilerinizi bir veritabanında tutuyorsunuz. Veritabanı, birbirine bağlı tablolardan oluşan bir kayıt yeridir. Her siparişin S ile başlayan bir kodu var. Her müşterinin de M ile başlayan bir kodu var.',
      options: ['S-72 kodlu sipariş', 'S-73 kodlu sipariş', 'S-74 kodlu sipariş'],
      results: [
        'S-72 kodlu siparişi Ada verdi. Ada’nın müşteri kodu M-18.',
        'S-73 kodlu siparişi Can verdi. Can’ın müşteri kodu M-24.',
        'S-74 kodlu siparişi Ada verdi. Ada’nın müşteri kodu M-18.',
      ],
      why: 'Bir müşteri birden çok sipariş verebilir. Müşterileri koduna göre sayarsanız aynı kişiyi iki kez saymazsınız.',
    },
    'en-GB': {
      story: 'You keep your orders and customers in a database. A database is a place for records, made of linked tables. Every order has a code that starts with S. Every customer has a code that starts with M.',
      options: ['Order S-72', 'Order S-73', 'Order S-74'],
      results: [
        'Order S-72 was placed by Ada. The customer code for Ada is M-18.',
        'Order S-73 was placed by Can. The customer code for Can is M-24.',
        'Order S-74 was placed by Ada. The customer code for Ada is M-18.',
      ],
      why: 'One customer can place several orders. If you count customers by their code, you do not count the same person twice.',
    },
    'de-DE': {
      story: 'Sie speichern Bestellungen und Kundschaft in einer Datenbank. Eine Datenbank ist eine Sammlung von Einträgen in verbundenen Tabellen. Jede Bestellung hat eine Nummer, die mit S beginnt. Jede Kundennummer beginnt mit M.',
      options: ['Bestellung S-72', 'Bestellung S-73', 'Bestellung S-74'],
      results: [
        'Bestellung S-72 kommt von Ada. Ada hat die Kundennummer M-18.',
        'Bestellung S-73 kommt von Can. Can hat die Kundennummer M-24.',
        'Bestellung S-74 kommt von Ada. Ada hat die Kundennummer M-18.',
      ],
      why: 'Eine Person kann mehrere Bestellungen aufgeben. Zählen Sie nach Kundennummern, zählen Sie niemanden doppelt.',
    },
  },
  'mobile-deployment': {
    'tr-TR': {
      story: 'Bir telefon uygulamanız var. Uygulamayı her yenilediğinizde yeni bir sürüm çıkar. Kullanıcılarınızda şimdi A sürümü var. Yeni B sürümünü de hazırladınız. Her sürüm dağıtımdan önce kontrolden geçer.',
      options: ['A sürümünde kalın', 'B sürümüne geçin'],
      results: [
        'A sürümü kontrolden geçti. Uygulamayı kullananların %100’ü bu sürümü alıyor.',
        'Kontrol, B sürümünde hata buldu. Hiçbir kullanıcı bu sürümü almıyor (%0).',
      ],
      why: 'Hatayı dağıtımdan önce bulursanız kullanıcılar hatalı sürümü almaz. O sırada herkes çalışan eski sürümü kullanmaya devam eder.',
    },
    'en-GB': {
      story: 'You have a phone app. Each time you update the app, you create a new version. Your users have version A now. You have also prepared a new version B. Each version is checked before release.',
      options: ['Stay on version A', 'Move to version B'],
      results: [
        'Version A passed the check. It goes to 100% of the app’s users.',
        'The check found a fault in version B. No user gets this version (0%).',
      ],
      why: 'If you find a fault before release, users do not get the faulty version. Everyone keeps using the old working version in the meantime.',
    },
    'de-DE': {
      story: 'Sie haben eine Handy-App. Mit jedem Update der App entsteht eine neue Version. Im Moment wird Version A genutzt. Sie haben auch eine neue Version B vorbereitet. Jede Version wird vor dem Verteilen geprüft.',
      options: ['Bei Version A bleiben', 'Zu Version B wechseln'],
      results: [
        'Version A hat die Prüfung bestanden. 100 % der Nutzenden bekommen diese Version.',
        'In Version B wurde ein Fehler gefunden. Niemand bekommt diese Version (0 %).',
      ],
      why: 'Finden Sie den Fehler vor dem Verteilen, bekommt niemand die fehlerhafte Version. Alle nutzen so lange die alte, funktionierende Version weiter.',
    },
  },
  'cloud-backup': {
    'tr-TR': {
      story: 'Şirketinizin kayıtları internetteki bir programda duruyor. Kayıtların yedeği, yani kopyası, saat 08.00’de ve 12.00’de alınıyor. Program bozulursa son yedekteki kayıtlara dönüyorsunuz.',
      options: ['Saat 09.30’da arıza', 'Saat 11.30’da arıza', 'Saat 14.30’da arıza'],
      results: [
        'Son yedek saat 08.00’de alındı. Sonraki 90 dakikanın kayıtları kaybolabilir.',
        'Son yedek saat 08.00’de alındı. Sonraki 210 dakikanın kayıtları kaybolabilir.',
        'Son yedek saat 12.00’de alındı. Sonraki 150 dakikanın kayıtları kaybolabilir.',
      ],
      why: 'Son yedeğin üzerinden ne kadar zaman geçerse o kadar çok iş kaybolabilir. Ne sıklıkla yedek alacağınıza buna bakarak karar verirsiniz.',
    },
    'en-GB': {
      story: 'Your company keeps its records in an online program. A backup, or copy, of the records is made at 8 am and 12 pm. If the program fails, you go back to the records in the last backup.',
      options: ['Failure at 9:30 am', 'Failure at 11:30 am', 'Failure at 2:30 pm'],
      results: [
        'The last backup was made at 8 am. Records from the next 90 minutes may be lost.',
        'The last backup was made at 8 am. Records from the next 210 minutes may be lost.',
        'The last backup was made at 12 pm. Records from the next 150 minutes may be lost.',
      ],
      why: 'The more time passes after the last backup, the more work can be lost. This helps you decide how often to make a backup.',
    },
    'de-DE': {
      story: 'Ihr Unternehmen speichert seine Daten in einem Programm im Internet. Um 8 und um 12 Uhr wird eine Sicherung gemacht, also eine Kopie. Fällt das Programm aus, kehren Sie zur letzten Sicherung zurück.',
      options: ['Ausfall um 9:30 Uhr', 'Ausfall um 11:30 Uhr', 'Ausfall um 14:30 Uhr'],
      results: [
        'Die letzte Sicherung war um 8 Uhr. Daten aus den folgenden 90 Minuten können fehlen.',
        'Die letzte Sicherung war um 8 Uhr. Daten aus den folgenden 210 Minuten können fehlen.',
        'Die letzte Sicherung war um 12 Uhr. Daten aus den folgenden 150 Minuten können fehlen.',
      ],
      why: 'Je mehr Zeit seit der letzten Sicherung vergeht, desto mehr Arbeit kann verloren gehen. Danach entscheiden Sie, wie oft Sie sichern.',
    },
  },
}
