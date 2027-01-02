export const people = {
  'core-hr': {
    'tr-TR': {
      story: 'Ada şirketinizde P-85 personel numarasıyla çalışıyor. Satış biriminin yöneticisi Can. Destek biriminin yöneticisi Ekin. Ada bu iki birim arasında geçiş yapabilir.',
      options: ['Ada satış biriminde', 'Ada destek biriminde'],
      results: [
        'Ada’nın yöneticisi Can. Ada’nın personel numarası P-85.',
        'Ada’nın yöneticisi Ekin. Ada’nın personel numarası yine P-85.',
      ],
      why: 'Personel numarası değişmediği için Ada’nın eski ve yeni birimini aynı kayıtta izlersiniz. İzin gibi konularda doğru yöneticiye sorarsınız.',
    },
    'en-GB': {
      story: 'Ada works at your company and has staff number P-85. Can manages the sales department. Ekin manages the support department. Ada can move between these two departments.',
      options: ['Ada works in sales', 'Ada works in support'],
      results: [
        'Ada’s manager is Can. Ada’s staff number is P-85.',
        'Ada’s manager is Ekin. Ada’s staff number is still P-85.',
      ],
      why: 'The staff number stays the same, so one record shows Ada’s old and new departments. You also ask the right manager about things like leave.',
    },
    'de-DE': {
      story: 'Ada arbeitet in Ihrer Firma und hat die Personalnummer P-85. Can leitet den Vertrieb. Ekin leitet den Support. Ada kann zwischen diesen zwei Abteilungen wechseln.',
      options: ['Ada arbeitet im Vertrieb', 'Ada arbeitet im Support'],
      results: [
        'Can leitet Adas Abteilung. Ada hat die Personalnummer P-85.',
        'Ekin leitet Adas Abteilung. Ada hat weiterhin die Personalnummer P-85.',
      ],
      why: 'Die Personalnummer bleibt gleich. So sehen Sie Adas alte und neue Abteilung in einem Eintrag. Bei Themen wie Urlaub fragen Sie die richtige Leitung.',
    },
  },
  'payroll': {
    'tr-TR': {
      story: 'Bir çalışanın maaş hesabı için çalışma saatlerini topluyorsunuz. Çalışanın kayıt numarası P-85. Bu kişi fazla mesai yaptı, yani normal saatlerinden uzun çalıştı. Bu saatleri kayda yazmanız gerekiyor.',
      options: ['Fazla mesai henüz yazılmadı', '4 saat fazla mesai yazıldı'],
      results: [
        'P-85 numaralı kayıtta fazla mesai görünmüyor. Kayıt bekliyor.',
        'P-85 numaralı kayda 4 saat fazla mesai eklendi.',
      ],
      why: 'Kayda yazılmayan saatler maaş hesabında gözden kaçabilir. Bu örnek yalnız saatleri gösterir, ücreti hesaplamaz.',
    },
    'en-GB': {
      story: 'You are collecting working hours to prepare an employee’s pay. The employee’s record number is P-85. They worked overtime, which means longer than their normal hours. You need to add these hours to the record.',
      options: ['Overtime not added yet', '4 overtime hours added'],
      results: [
        'Record P-85 shows no overtime. The record is waiting.',
        'Record P-85 now includes 4 hours of overtime.',
      ],
      why: 'Hours that are not on record can be missed when pay is worked out. This example only shows hours and does not calculate pay.',
    },
    'de-DE': {
      story: 'Sie sammeln Arbeitsstunden für die Lohnabrechnung einer Person. Der Eintrag dieser Person hat die Nummer P-85. Sie hat Überstunden gemacht, also länger als üblich gearbeitet. Diese Stunden müssen Sie eintragen.',
      options: ['Überstunden noch nicht eingetragen', '4 Überstunden eingetragen'],
      results: [
        'Im Eintrag P-85 stehen keine Überstunden. Der Eintrag wartet.',
        'Im Eintrag P-85 wurden 4 Überstunden ergänzt.',
      ],
      why: 'Nicht eingetragene Stunden können beim Lohn übersehen werden. Dieses Beispiel zeigt nur Stunden und berechnet keinen Lohn.',
    },
  },
  'workforce-management': {
    'tr-TR': {
      story: 'Ada ve Ekin için günün nöbetlerini yazıyorsunuz. İlk nöbet 08.00 ile 16.00 arasında ve Ada’nın. İkinci nöbet 12.00 ile 20.00 arasında. Bu nöbeti Ada’ya ya da Ekin’e verebilirsiniz.',
      options: ['İkinci nöbeti Ada’ya verin', 'İkinci nöbeti Ekin’e verin'],
      results: [
        'Ada’nın iki nöbeti 4 saat üst üste geliyor. Ekin’in nöbeti yok.',
        'Ada’nın bir nöbeti, Ekin’in de bir nöbeti var. Kimse aynı anda iki nöbette değil.',
      ],
      why: 'Bir kişi aynı anda iki nöbette çalışamaz. Üst üste gelen saatleri önceden görürseniz nöbeti başka birine verebilirsiniz.',
    },
    'en-GB': {
      story: 'You are planning the day’s shifts for Ada and Ekin. Ada has the first shift, from 8 am to 4 pm. The second shift is from 12 pm to 8 pm. You can give this shift to Ada or Ekin.',
      options: ['Give Ada the second shift', 'Give Ekin the second shift'],
      results: [
        'Ada’s two shifts overlap by 4 hours. Ekin has no shift.',
        'Ada has one shift and Ekin has one shift. Nobody is on two shifts at once.',
      ],
      why: 'One person cannot work two shifts at the same time. If you see the overlap early, you can give the shift to someone else.',
    },
    'de-DE': {
      story: 'Sie planen die Schichten des Tages für Ada und Ekin. Ada hat die erste Schicht von 8 bis 16 Uhr. Die zweite Schicht geht von 12 bis 20 Uhr. Diese Schicht können Sie Ada oder Ekin geben.',
      options: ['Zweite Schicht an Ada geben', 'Zweite Schicht an Ekin geben'],
      results: [
        'Adas zwei Schichten überschneiden sich um 4 Stunden. Ekin hat keine Schicht.',
        'Ada hat eine Schicht und Ekin hat eine Schicht. Niemand arbeitet in zwei Schichten gleichzeitig.',
      ],
      why: 'Niemand kann in zwei Schichten gleichzeitig arbeiten. Wenn Sie die Überschneidung früh sehen, können Sie die Schicht anders vergeben.',
    },
  },
  'hr-analytics': {
    'tr-TR': {
      story: 'Şirketiniz yeni bir çalışan arıyor. Gelen başvurulara ilk bakış 3 gün sürüyor. Bu adıma ön eleme denir. Seçilen aday sonra görüşme için bekliyor.',
      options: ['Görüşme için 8 gün bekleme', 'Görüşme için 4 gün bekleme', 'Görüşme için 2 gün bekleme'],
      results: [
        'Aday, ön elemeyle birlikte toplam 11 gün bekliyor.',
        'Aday, ön elemeyle birlikte toplam 7 gün bekliyor.',
        'Aday, ön elemeyle birlikte toplam 5 gün bekliyor.',
      ],
      why: 'Beklemenin en çok hangi adımda uzadığını görürsünüz. Böylece önce hangi adımı hızlandıracağınıza karar verebilirsiniz.',
    },
    'en-GB': {
      story: 'Your company is looking for a new employee. A first look at the applications takes 3 days. This step is called screening. The chosen candidate then waits for an interview.',
      options: ['8 days until interview', '4 days until interview', '2 days until interview'],
      results: [
        'The candidate waits 11 days in total, including screening.',
        'The candidate waits 7 days in total, including screening.',
        'The candidate waits 5 days in total, including screening.',
      ],
      why: 'You can see which step causes the longest wait. This helps you decide which step to speed up first.',
    },
    'de-DE': {
      story: 'Ihre Firma sucht Verstärkung. Der erste Blick auf die Bewerbungen dauert 3 Tage. Dieser Schritt heißt Vorauswahl. Danach wartet die ausgewählte Person auf ein Gespräch.',
      options: ['8 Tage bis zum Gespräch', '4 Tage bis zum Gespräch', '2 Tage bis zum Gespräch'],
      results: [
        'Mit der Vorauswahl wartet die Person insgesamt 11 Tage.',
        'Mit der Vorauswahl wartet die Person insgesamt 7 Tage.',
        'Mit der Vorauswahl wartet die Person insgesamt 5 Tage.',
      ],
      why: 'Sie sehen, welcher Schritt am längsten dauert. So können Sie entscheiden, welchen Schritt Sie zuerst beschleunigen.',
    },
  },
  'ecommerce': {
    'tr-TR': {
      story: 'İnternet mağazanızda bir ceket satıyorsunuz. Ceketin S, M ve L bedenleri var. Mağazanın sıradaki teslim günleri 12 Haziran ve 14 Haziran. Müşteri şimdi bir beden seçiyor.',
      options: ['Müşteri S bedeni seçti', 'Müşteri M bedeni seçti', 'Müşteri L bedeni seçti'],
      results: [
        'Bu bedenden 4 ceket var. Müşteri ceketi 12 Haziran’da teslim alır.',
        'Bu bedenden hiç ceket kalmadı. Bu yüzden teslim günü de yok.',
        'Bu bedenden 2 ceket var. Müşteri ceketi 14 Haziran’da teslim alır.',
      ],
      why: 'Her bedenin sayısını ayrı bilirseniz elinizde olmayan bir ceketi satmaktan kaçınabilirsiniz. Müşteriye de o bedenin doğru teslim gününü söylersiniz.',
    },
    'en-GB': {
      story: 'You sell a jacket in your online shop. It comes in sizes S, M and L. The shop’s next delivery days are 12 June and 14 June. A customer is now choosing a size.',
      options: ['Customer chose size S', 'Customer chose size M', 'Customer chose size L'],
      results: [
        'There are 4 jackets in this size. The customer gets the jacket on 12 June.',
        'There are no jackets left in this size. That is why there is no delivery date.',
        'There are 2 jackets in this size. The customer gets the jacket on 14 June.',
      ],
      why: 'If you know the stock of each size, you avoid selling a missing jacket. You can also give the customer the right delivery date for that size.',
    },
    'de-DE': {
      story: 'Sie verkaufen in Ihrem Onlineshop eine Jacke. Es gibt sie in den Größen S, M und L. Die nächsten Liefertage sind der 12. Juni und der 14. Juni. Ein Kunde wählt jetzt eine Größe.',
      options: ['Kunde hat Größe S gewählt', 'Kunde hat Größe M gewählt', 'Kunde hat Größe L gewählt'],
      results: [
        'Von dieser Größe sind 4 Jacken da. Der Kunde erhält die Jacke am 12. Juni.',
        'Von dieser Größe ist keine Jacke mehr da. Deshalb gibt es auch keinen Liefertermin.',
        'Von dieser Größe sind 2 Jacken da. Der Kunde erhält die Jacke am 14. Juni.',
      ],
      why: 'Wenn Sie den Bestand jeder Größe kennen, verkaufen Sie seltener eine fehlende Jacke. Dem Kunden nennen Sie dann auch den richtigen Liefertermin.',
    },
  },
  'supply-chain': {
    'tr-TR': {
      story: 'Aynı ürünü iki depoda tutuyorsunuz. Depoların adları A ve B. Her depodan 12 ürün göndermeniz gerekiyor. Önce depolardaki ürünleri sayıyorsunuz.',
      options: ['A deposunu say', 'B deposunu say'],
      results: [
        'A deposunda 8 ürün var. 4 ürün eksik.',
        'B deposunda 16 ürün var. Gereken 12 ürün hazır ve eksik yok.',
      ],
      why: 'Bir depodaki eksiği öbür depodan tamamlamayı düşünebilirsiniz. Önce ürünlerin depolar arasında kaç günde taşınacağını öğrenin.',
    },
    'en-GB': {
      story: 'You keep the same product in two warehouses. They are called A and B. You need to send 12 items from each warehouse. First you count the items in the warehouses.',
      options: ['Count warehouse A', 'Count warehouse B'],
      results: [
        'Warehouse A has 8 items. It is short of 4 items.',
        'Warehouse B has 16 items. The 12 items you need are there and none are missing.',
      ],
      why: 'You could fill a gap in one warehouse with items from the other. First find out how many days the move between them takes.',
    },
    'de-DE': {
      story: 'Sie lagern dasselbe Produkt in zwei Lagern. Die Lager heißen A und B. Aus jedem Lager müssen Sie 12 Stück verschicken. Zuerst zählen Sie den Bestand in den Lagern.',
      options: ['Lager A zählen', 'Lager B zählen'],
      results: [
        'In Lager A sind 8 Stück. Es fehlen 4 Stück.',
        'In Lager B sind 16 Stück. Die nötigen 12 Stück sind da und es fehlt nichts.',
      ],
      why: 'Eine Lücke in einem Lager können Sie vielleicht aus dem anderen füllen. Klären Sie zuerst, wie viele Tage der Transport zwischen den Lagern dauert.',
    },
  },
  'edi': {
    'tr-TR': {
      story: 'Bir firmanın bilgisayarı, sizin bilgisayarınıza sipariş gönderiyor. Bu yönteme EDI denir. Siparişteki ürünün kodu AX-12, sizdeki kodu ise P-72. Bu iki kodu eşleştirmeniz gerekiyor.',
      options: ['Kodlar henüz eşleştirilmedi', 'AX-12, P-72 ile eşleştirildi'],
      results: [
        'AX-12 kodunun hangi ürün olduğu kayıtta yazmıyor. Sipariş bekliyor.',
        'AX-12 kodu P-72 koduna bağlandı. Siparişte hangi ürünün istendiği artık belli.',
      ],
      why: 'İki firma aynı ürün için farklı kod kullanabilir. Kodları doğru eşleştirirseniz yanlış ürün gönderme ihtimaliniz azalır.',
    },
    'en-GB': {
      story: 'Another company’s computer sends an order to your computer. This method is called EDI. The product has code AX-12 in the order and P-72 in your records. You need to match these two codes.',
      options: ['Codes not matched yet', 'AX-12 matched to P-72'],
      results: [
        'The record does not say which product AX-12 is. The order is waiting.',
        'Code AX-12 is now linked to code P-72. It is clear which product was ordered.',
      ],
      why: 'Two companies can use different codes for the same product. Matching the codes correctly makes it less likely that you send the wrong product.',
    },
    'de-DE': {
      story: 'Der Computer einer anderen Firma schickt eine Bestellung an Ihren Computer. Dieses Verfahren heißt EDI. Das Produkt hat dort den Code AX-12 und bei Ihnen den Code P-72. Sie müssen diese zwei Codes einander zuordnen.',
      options: ['Codes noch nicht zugeordnet', 'AX-12 ist P-72 zugeordnet'],
      results: [
        'Im Eintrag steht nicht, welches Produkt AX-12 ist. Die Bestellung wartet.',
        'Der Code AX-12 ist jetzt mit dem Code P-72 verbunden. Das bestellte Produkt ist klar.',
      ],
      why: 'Zwei Firmen können für dasselbe Produkt verschiedene Codes nutzen. Wenn die Zuordnung stimmt, verschicken Sie seltener das falsche Produkt.',
    },
  },
  'field-service': {
    'tr-TR': {
      story: 'Bir müşterinin soğutma cihazı bozuldu. Müşteriye bir teknisyen, yani tamir yapan bir kişi göndereceksiniz. Can ya da Ada gidebilir.',
      options: ['Teknisyen henüz seçilmedi', 'Teknisyen Can gidiyor', 'Teknisyen Ada gidiyor'],
      results: [
        'Teknisyen seçilmediği için varış saati belli değil.',
        'Can müşteriden 7 km uzakta. Can saat 10.15’te müşteriye varır.',
        'Ada müşteriden 2 km uzakta. Ada saat 10.05’te müşteriye varır.',
      ],
      why: 'Varış saatini bilirseniz müşteriye ne zaman hazır olacağını söylersiniz. Seçim yapmadan önce gerekli parçanın kimde olduğunu da sorun.',
    },
    'en-GB': {
      story: 'A customer’s cooling unit has broken down. You will send a technician, a person who does repairs. Can or Ada could go.',
      options: ['Technician not chosen yet', 'Technician Can is going', 'Technician Ada is going'],
      results: [
        'There is no arrival time because no technician has been chosen.',
        'Can is 7 km away from the customer. Can will arrive at 10:15 am.',
        'Ada is 2 km away from the customer. Ada will arrive at 10:05 am.',
      ],
      why: 'If you know the arrival time, you can tell the customer when to be ready. Before you choose, also ask who has the part that is needed.',
    },
    'de-DE': {
      story: 'Bei einem Kunden ist das Kühlgerät ausgefallen. Sie schicken eine Fachkraft, die das Gerät repariert. Can oder Ada könnte fahren.',
      options: ['Noch keine Fachkraft ausgewählt', 'Fachkraft Can fährt hin', 'Fachkraft Ada fährt hin'],
      results: [
        'Die Ankunftszeit ist offen, weil noch niemand ausgewählt ist.',
        'Can ist 7 km vom Kunden entfernt. Can kommt um 10:15 Uhr an.',
        'Ada ist 2 km vom Kunden entfernt. Ada kommt um 10:05 Uhr an.',
      ],
      why: 'Wenn Sie die Ankunftszeit kennen, kann sich der Kunde darauf einstellen. Fragen Sie vor der Auswahl auch, wer das nötige Ersatzteil hat.',
    },
  },
}
