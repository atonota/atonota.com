/** Format and rules: ./README.md */
export const data = {
  'business-intelligence': {
    'tr-TR': {
      what: 'Bu ürün, mağazaların satış ve kazanç rakamlarını tek raporda yan yana göstermeyi hedefliyor. Siz de bir rakamın neden değiştiğini adım adım arayabileceksiniz.',
      who: [
        { role: 'Bölge müdürü', gain: 'Kazancın hangi mağazada düştüğünü görür.' },
        { role: 'Mağaza müdürü', gain: 'Kendi mağazasını geçen ayla karşılaştırır.' },
        { role: 'Şirket sahibi', gain: 'Satışı ve kazancı aynı raporda okur.' },
      ],
      before: ['Her mağaza kendi rakamlarını ayrı bir tabloda gönderiyor.', 'Müdür tabloları elle birleştiriyor.', 'Satış artınca düşen kazanç gözden kaçıyor.'],
      after: ['Bütün mağazaların rakamları aynı raporda duruyor.', 'Rapor mağazaları kendisi yan yana koyuyor.', 'Satış ve kazanç birlikte görünüyor.'],
      flow: {
        title: 'Elif kazancın neden düştüğünü arıyor',
        story: 'Elif iki mağazadan sorumlu. Geçen ay satış arttı ama kazanç düştü. Elif bunun nedenini arıyor.',
        steps: [
          { who: 'Elif', does: 'Elif bölge raporunu açar ve iki ayı karşılaştırır.', screen: { title: 'Bölge raporu', rows: [['Satış', '100.000 avrodan 110.000 avroya çıktı', 'ok'], ['Kazanç', '12.000 avrodan 9.000 avroya düştü', 'stop']] } },
          { who: 'corecore', does: 'Rapor, kazancı mağazalara göre ayırır.', screen: { title: 'Mağazaların kazancı', rows: [['Çarşı mağazası', '6.000 avrodan 6.500 avroya çıktı', 'ok'], ['Sahil mağazası', '6.000 avrodan 2.500 avroya düştü', 'stop']] } },
          { who: 'Elif', does: 'Elif, Sahil mağazasına dokunur ve indirimleri görür.', screen: { title: 'Sahil mağazası', rows: [['Kazanç', '2.500 avro', 'stop'], ['Ortalama indirim', '%5 iken %20 oldu', 'wait'], ['Açık kampanya', '2 kampanya', 'plain']] } },
        ],
        choice: {
          title: 'Elif kampanyalar için karar verir',
          options: [
            { label: 'Kampanyaları mağaza müdürüyle inceler', steps: [
              { who: 'Elif', does: 'Elif ve müdür, kampanyalardan birinin zarar ettirdiğini bulur. Elif o kampanyayı durdurur.', screen: { title: 'Sahil mağazası', rows: [['Birinci kampanya', 'Sürüyor', 'ok'], ['İkinci kampanya', 'Zarar ettirdi, durduruldu', 'ok']] } },
              { who: 'corecore', does: 'Rapor, gelecek ay yeni rakamları eski rakamların yanına koyar. Elif kararının sonucunu orada görür.', screen: { title: 'Sahil mağazası', rows: [['Açık kampanya', '1 kampanya', 'ok'], ['Kazanç', 'Gelecek ay karşılaştırılacak', 'wait']] } },
            ] },
            { label: 'Yalnız satışa bakıp kampanyaları uzatır', steps: [
              { who: 'Elif', does: 'Elif satış arttığı için iki kampanyayı da uzatır.', screen: { title: 'Sahil mağazası', rows: [['Birinci kampanya', 'Uzatıldı', 'plain'], ['İkinci kampanya', 'Zarar ettiriyor, uzatıldı', 'stop']] } },
              { who: 'corecore', does: 'Sahil mağazası çok satar ama daha az kazanır. Rapor bu düşüşü gelecek ay gösterir.', screen: { title: 'Sahil mağazası', rows: [['Açık kampanya', '2 kampanya', 'wait'], ['Kazanç', '2.500 avrodan 1.500 avroya düştü', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yan yana karşılaştırma', text: 'Rapor iki ayı ve bütün mağazaları aynı ekranda gösterir. Farkı hesap yapmadan görürsünüz.' },
        { title: 'Rakamın ayrıntısı', text: 'Bir rakama dokunursunuz. Rapor o rakamı mağazaya, ürüne ve indirime göre ayırır.' },
        { title: 'Bölgeye göre görünüm', text: 'Bölge müdürü yalnız kendi mağazalarını görür. Başka bölgelerin rakamları ona açılmaz.' },
      ],
      limits: ['Ürün rakamın nerede değiştiğini gösterir. Nedenine ve yapılacak işe siz karar verirsiniz.', 'Mağaza rakamı yanlış girerse rapor da yanlış olur.'],
    },
    'en-GB': {
      what: 'This product is meant to show your shops’ sales and profit in one report. You will be able to look for the reason behind a change step by step.',
      who: [
        { role: 'Regional manager', gain: 'Sees in which shop the profit fell.' },
        { role: 'Shop manager', gain: 'Compares the shop with the month before.' },
        { role: 'Company owner', gain: 'Reads sales and profit in the same report.' },
      ],
      before: ['Each shop sends its figures in a separate table.', 'The manager puts the tables together by hand.', 'When sales rise, nobody notices the falling profit.'],
      after: ['The figures of all shops are in the same report.', 'The report places the shops side by side.', 'Sales and profit appear together.'],
      flow: {
        title: 'Elif looks for the reason behind a lower profit',
        story: 'Elif is responsible for two shops. Last month sales rose, but profit fell. Elif wants to find the reason.',
        steps: [
          { who: 'Elif', does: 'Elif opens the regional report and compares the two months.', screen: { title: 'Regional report', rows: [['Sales', 'Up from 100,000 to 110,000 euros', 'ok'], ['Profit', 'Down from 12,000 to 9,000 euros', 'stop']] } },
          { who: 'corecore', does: 'The report splits the profit by shop.', screen: { title: 'Profit of the shops', rows: [['Market shop', 'Up from 6,000 to 6,500 euros', 'ok'], ['Seaside shop', 'Down from 6,000 to 2,500 euros', 'stop']] } },
          { who: 'Elif', does: 'Elif taps the seaside shop and sees its discounts.', screen: { title: 'Seaside shop', rows: [['Profit', '2,500 euros', 'stop'], ['Average discount', 'Up from 5% to 20%', 'wait'], ['Running promotions', '2 promotions', 'plain']] } },
        ],
        choice: {
          title: 'Elif decides about the promotions',
          options: [
            { label: 'Checks the promotions with the shop manager', steps: [
              { who: 'Elif', does: 'Elif and the manager find that one promotion loses money. Elif stops that promotion.', screen: { title: 'Seaside shop', rows: [['First promotion', 'Still running', 'ok'], ['Second promotion', 'Lost money, stopped', 'ok']] } },
              { who: 'corecore', does: 'Next month the report places the new figures beside the old ones. Elif sees there what her decision changed.', screen: { title: 'Seaside shop', rows: [['Running promotions', '1 promotion', 'ok'], ['Profit', 'Will be compared next month', 'wait']] } },
            ] },
            { label: 'Looks only at sales and extends the promotions', steps: [
              { who: 'Elif', does: 'Elif extends both promotions because sales went up.', screen: { title: 'Seaside shop', rows: [['First promotion', 'Extended', 'plain'], ['Second promotion', 'Loses money, extended', 'stop']] } },
              { who: 'corecore', does: 'The seaside shop sells a lot but earns less. The report shows this fall next month.', screen: { title: 'Seaside shop', rows: [['Running promotions', '2 promotions', 'wait'], ['Profit', 'Down from 2,500 to 1,500 euros', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Side by side', text: 'The report shows two months and all shops on the same screen. You see the difference without calculating.' },
        { title: 'The detail behind a figure', text: 'You tap a figure. The report splits it by shop, product and discount.' },
        { title: 'A view for each region', text: 'A regional manager sees only the shops of that region. Figures from other regions stay closed.' },
      ],
      limits: ['The product shows where a figure changed. You decide why it changed and what to do.', 'If a shop enters a wrong figure, the report is wrong too.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Umsatz und Gewinn Ihrer Filialen in einem Bericht nebeneinander zeigen. Sie sollen Schritt für Schritt suchen können, warum sich eine Zahl geändert hat.',
      who: [
        { role: 'Regionalleitung', gain: 'Sieht, in welcher Filiale der Gewinn gesunken ist.' },
        { role: 'Filialleitung', gain: 'Vergleicht die eigene Filiale mit dem Vormonat.' },
        { role: 'Inhaberin oder Inhaber', gain: 'Liest Umsatz und Gewinn im selben Bericht.' },
      ],
      before: ['Jede Filiale schickt ihre Zahlen in einer eigenen Tabelle.', 'Die Leitung fügt die Tabellen von Hand zusammen.', 'Bei steigendem Umsatz fällt der sinkende Gewinn nicht auf.'],
      after: ['Die Zahlen aller Filialen stehen im selben Bericht.', 'Der Bericht stellt die Filialen selbst nebeneinander.', 'Umsatz und Gewinn sind zusammen zu sehen.'],
      flow: {
        title: 'Elif sucht den Grund für den gesunkenen Gewinn',
        story: 'Elif ist für zwei Filialen zuständig. Im letzten Monat stieg der Umsatz, aber der Gewinn sank. Elif sucht den Grund.',
        steps: [
          { who: 'Elif', does: 'Elif öffnet den Bericht der Region und vergleicht die beiden Monate.', screen: { title: 'Bericht der Region', rows: [['Umsatz', 'Von 100.000 auf 110.000 Euro gestiegen', 'ok'], ['Gewinn', 'Von 12.000 auf 9.000 Euro gesunken', 'stop']] } },
          { who: 'corecore', does: 'Der Bericht teilt den Gewinn nach Filialen auf.', screen: { title: 'Gewinn der Filialen', rows: [['Filiale am Markt', 'Von 6.000 auf 6.500 Euro gestiegen', 'ok'], ['Filiale am Strand', 'Von 6.000 auf 2.500 Euro gesunken', 'stop']] } },
          { who: 'Elif', does: 'Elif tippt auf die Filiale am Strand und sieht die Rabatte.', screen: { title: 'Filiale am Strand', rows: [['Gewinn', '2.500 Euro', 'stop'], ['Rabatt im Durchschnitt', 'Von 5 % auf 20 % gestiegen', 'wait'], ['Laufende Aktionen', '2 Aktionen', 'plain']] } },
        ],
        choice: {
          title: 'Elif entscheidet über die Aktionen',
          options: [
            { label: 'Prüft die Aktionen mit der Filialleitung', steps: [
              { who: 'Elif', does: 'Elif und die Filialleitung finden eine Aktion, die Verlust bringt. Elif beendet diese Aktion.', screen: { title: 'Filiale am Strand', rows: [['Erste Aktion', 'Läuft weiter', 'ok'], ['Zweite Aktion', 'Brachte Verlust, beendet', 'ok']] } },
              { who: 'corecore', does: 'Im nächsten Monat zeigt der Bericht neue und alte Zahlen nebeneinander. Elif sieht dort die Folge ihrer Entscheidung.', screen: { title: 'Filiale am Strand', rows: [['Laufende Aktionen', '1 Aktion', 'ok'], ['Gewinn', 'Vergleich folgt im nächsten Monat', 'wait']] } },
            ] },
            { label: 'Achtet nur auf den Umsatz und verlängert die Aktionen', steps: [
              { who: 'Elif', does: 'Elif verlängert beide Aktionen, weil der Umsatz gestiegen ist.', screen: { title: 'Filiale am Strand', rows: [['Erste Aktion', 'Verlängert', 'plain'], ['Zweite Aktion', 'Bringt Verlust, verlängert', 'stop']] } },
              { who: 'corecore', does: 'Die Filiale am Strand verkauft viel, verdient aber weniger. Der Bericht zeigt das im nächsten Monat.', screen: { title: 'Filiale am Strand', rows: [['Laufende Aktionen', '2 Aktionen', 'wait'], ['Gewinn', 'Von 2.500 auf 1.500 Euro gesunken', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Vergleich nebeneinander', text: 'Der Bericht zeigt zwei Monate und alle Filialen auf einem Bildschirm. Sie sehen den Unterschied ohne Rechnen.' },
        { title: 'Genauer Blick auf eine Zahl', text: 'Sie tippen auf eine Zahl. Der Bericht teilt sie nach Filiale, Ware und Rabatt auf.' },
        { title: 'Ansicht für jede Region', text: 'Die Regionalleitung sieht nur die eigenen Filialen. Zahlen anderer Regionen bleiben geschlossen.' },
      ],
      limits: ['Das Produkt zeigt, wo sich eine Zahl geändert hat. Den Grund und den nächsten Schritt bestimmen Sie.', 'Gibt eine Filiale eine falsche Zahl ein, ist auch der Bericht falsch.'],
    },
  },
  'product-analytics': {
    'tr-TR': {
      what: 'Bu ürün, insanların uygulamanızda ya da sitenizde hangi adımda vazgeçtiğini göstermeyi hedefliyor. İki farklı ekranı deneyip sonuçlarını karşılaştırmanıza da yardım edecek.',
      who: [
        { role: 'Uygulama sorumlusu', gain: 'Önce hangi ekranı düzelteceğini bilir.' },
        { role: 'Tasarımcı', gain: 'Yeni ekranın işe yarayıp yaramadığını görür.' },
        { role: 'Destek ekibi', gain: 'İnsanların en çok takıldığı adımı bilir.' },
      ],
      before: ['Ekip insanların nerede vazgeçtiğini tahmin ediyor.', 'Yeni ekran denenmeden herkese açılıyor.', 'Değişikliğin işe yarayıp yaramadığı bilinmiyor.'],
      after: ['Ekip vazgeçilen adımı sayılarla görüyor.', 'Yeni ekranı önce küçük bir grup deniyor.', 'Ekip iki ekranın sonucunu yan yana okuyor.'],
      flow: {
        title: 'Ozan yarım kalan kayıtları inceliyor',
        story: 'Ozan bir alışveriş uygulamasından sorumlu. Birçok kişi telefonda kayda başlıyor ama kaydı bitirmiyor.',
        steps: [
          { who: 'corecore', does: 'Ürün her adıma kaç kişinin ulaştığını sayar.', screen: { title: 'Kayıt adımları', rows: [['Kayda başlayan', '200 kişi', 'plain'], ['Adres ekranını açan', '180 kişi', 'ok'], ['Kaydı bitiren', '90 kişi', 'stop']] } },
          { who: 'Ozan', does: 'Ozan en büyük kaybın adres ekranında olduğunu görür. Daha kısa bir form hazırlar.', screen: { title: 'Adres ekranı', rows: [['Uzun form', '9 soru', 'plain'], ['Kısa form', '4 soru, denenecek', 'wait']] } },
          { who: 'corecore', does: 'Ürün iki ayrı gruba iki ayrı form gösterir. Deneme her grup 100 kişiye ulaşınca bitecek.', screen: { title: 'Form denemesi', rows: [['Uzun form', 'Birinci grup görüyor', 'plain'], ['Kısa form', 'İkinci grup görüyor', 'plain'], ['Deneme', 'Sürüyor', 'wait']] } },
        ],
        choice: {
          title: 'Ozan hangi formun kalacağına karar verir',
          options: [
            { label: 'Denemenin bitmesini bekler', steps: [
              { who: 'corecore', does: 'Her formu 100 kişi görür. Ürün kaydı bitirenleri sayar.', screen: { title: 'Form denemesi', rows: [['Uzun form', '45 kişi bitirdi', 'plain'], ['Kısa form', '62 kişi bitirdi', 'ok'], ['Deneme', 'Bitti', 'ok']] } },
              { who: 'Ozan', does: 'Ozan kısa formu herkese açar. Ürün adımları saymayı sürdürür.', screen: { title: 'Adres ekranı', rows: [['Uzun form', 'Kapalı', 'plain'], ['Kısa form', 'Herkese açık', 'ok']] } },
            ] },
            { label: 'İlk günün sonucuyla denemeyi durdurur', steps: [
              { who: 'Ozan', does: 'İlk gün her formu yalnız 5 kişi görür. Ozan bu küçük sayıya güvenir.', screen: { title: 'Form denemesi', rows: [['Uzun form', '3 kişi bitirdi', 'plain'], ['Kısa form', '2 kişi bitirdi', 'plain'], ['Deneme', 'Erken durduruldu', 'stop']] } },
              { who: 'corecore', does: 'Uzun form kalır. İnsanlar adres ekranında vazgeçmeyi sürdürür.', screen: { title: 'Kayıt adımları', rows: [['Kayda başlayan', '200 kişi', 'plain'], ['Kaydı bitiren', '90 kişi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Adım adım sayım', text: 'Ürün her ekrana kaç kişinin ulaştığını gösterir. Vazgeçilen adımı hemen görürsünüz.' },
        { title: 'İki ekranı deneme', text: 'Bir grup eski ekranı, diğer grup yeni ekranı görür. Ürün iki grubun sonucunu yan yana yazar.' },
        { title: 'Telefon ve bilgisayar ayrımı', text: 'Ürün telefondan ve bilgisayardan gelenleri ayrı sayar. Sorunun nerede çıktığını böyle anlarsınız.' },
      ],
      limits: ['Ürün insanların nerede vazgeçtiğini sayar. Neden vazgeçtiklerini öğrenmek için onlarla konuşmanız gerekir.', 'Az kişiyle yapılan deneme yanıltabilir. Hangi ekranın kalacağına siz karar verirsiniz.'],
    },
    'en-GB': {
      what: 'This product is meant to show where people give up in your app or website. It will also help you try two different screens and compare the results.',
      who: [
        { role: 'App manager', gain: 'Knows which screen to improve first.' },
        { role: 'Designer', gain: 'Sees whether the new screen helps.' },
        { role: 'Support team', gain: 'Knows the step where most people get stuck.' },
      ],
      before: ['The team guesses where people give up.', 'A new screen opens to everyone without a trial.', 'Nobody knows whether the change helped.'],
      after: ['The team sees the step where people give up in numbers.', 'A small group tries the new screen first.', 'The team reads the results of both screens side by side.'],
      flow: {
        title: 'Ozan looks at unfinished registrations',
        story: 'Ozan is responsible for a shopping app. Many people start to register on their phone but do not finish.',
        steps: [
          { who: 'corecore', does: 'The product counts how many people reach each step.', screen: { title: 'Registration steps', rows: [['Started to register', '200 people', 'plain'], ['Opened the address screen', '180 people', 'ok'], ['Finished registration', '90 people', 'stop']] } },
          { who: 'Ozan', does: 'Ozan sees that most people leave at the address screen. He prepares a shorter form.', screen: { title: 'Address screen', rows: [['Long form', '9 questions', 'plain'], ['Short form', '4 questions, to be tried', 'wait']] } },
          { who: 'corecore', does: 'The product shows two forms to two groups. The trial ends when each group reaches 100 people.', screen: { title: 'Form trial', rows: [['Long form', 'Shown to the first group', 'plain'], ['Short form', 'Shown to the second group', 'plain'], ['Trial', 'Running', 'wait']] } },
        ],
        choice: {
          title: 'Ozan decides which form stays',
          options: [
            { label: 'Waits for the trial to end', steps: [
              { who: 'corecore', does: 'Each form is seen by 100 people. The product counts those who finish.', screen: { title: 'Form trial', rows: [['Long form', '45 people finished', 'plain'], ['Short form', '62 people finished', 'ok'], ['Trial', 'Ended', 'ok']] } },
              { who: 'Ozan', does: 'Ozan opens the short form to everyone. The product keeps counting the steps.', screen: { title: 'Address screen', rows: [['Long form', 'Closed', 'plain'], ['Short form', 'Open to everyone', 'ok']] } },
            ] },
            { label: 'Stops the trial after the first day', steps: [
              { who: 'Ozan', does: 'On the first day only 5 people see each form. Ozan trusts this small number.', screen: { title: 'Form trial', rows: [['Long form', '3 people finished', 'plain'], ['Short form', '2 people finished', 'plain'], ['Trial', 'Stopped too early', 'stop']] } },
              { who: 'corecore', does: 'The long form stays. People keep giving up at the address screen.', screen: { title: 'Registration steps', rows: [['Started to register', '200 people', 'plain'], ['Finished registration', '90 people', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Counting step by step', text: 'The product shows how many people reach each screen. You see at once where they give up.' },
        { title: 'Trying two screens', text: 'One group sees the old screen and another group sees the new one. The product shows both results side by side.' },
        { title: 'Phone and computer apart', text: 'The product counts visits from phones and computers separately. This tells you where the problem appears.' },
      ],
      limits: ['The product counts where people give up. To learn why, you need to talk to them.', 'A trial with few people can mislead you. You decide which screen stays.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll zeigen, wo Menschen in Ihrer App oder auf Ihrer Website aufgeben. Es soll Ihnen auch helfen, zwei Bildschirme zu testen und die Ergebnisse zu vergleichen.',
      who: [
        { role: 'Verantwortliche für die App', gain: 'Wissen, welchen Bildschirm sie zuerst verbessern.' },
        { role: 'Gestaltung', gain: 'Sieht, ob der neue Bildschirm hilft.' },
        { role: 'Kundendienst', gain: 'Kennt den Schritt, an dem die meisten hängen bleiben.' },
      ],
      before: ['Das Team rät, wo Menschen aufgeben.', 'Ein neuer Bildschirm geht ohne Test an alle.', 'Niemand weiß, ob die Änderung geholfen hat.'],
      after: ['Das Team sieht in Zahlen, bei welchem Schritt Menschen aufgeben.', 'Eine kleine Gruppe testet den neuen Bildschirm zuerst.', 'Das Team liest die Ergebnisse beider Bildschirme nebeneinander.'],
      flow: {
        title: 'Ozan untersucht abgebrochene Anmeldungen',
        story: 'Ozan ist für eine Einkaufs-App zuständig. Viele beginnen die Anmeldung am Telefon, beenden sie aber nicht.',
        steps: [
          { who: 'corecore', does: 'Das Produkt zählt, wie viele Personen jeden Schritt erreichen.', screen: { title: 'Schritte der Anmeldung', rows: [['Anmeldung begonnen', '200 Personen', 'plain'], ['Adressseite geöffnet', '180 Personen', 'ok'], ['Anmeldung beendet', '90 Personen', 'stop']] } },
          { who: 'Ozan', does: 'Ozan sieht, dass die meisten auf der Adressseite aufgeben. Er bereitet ein kürzeres Formular vor.', screen: { title: 'Adressseite', rows: [['Langes Formular', '9 Fragen', 'plain'], ['Kurzes Formular', '4 Fragen, wird getestet', 'wait']] } },
          { who: 'corecore', does: 'Das Produkt zeigt zwei Gruppen zwei Formulare. Der Test endet bei 100 Personen in jeder Gruppe.', screen: { title: 'Test der Formulare', rows: [['Langes Formular', 'Sieht die erste Gruppe', 'plain'], ['Kurzes Formular', 'Sieht die zweite Gruppe', 'plain'], ['Test', 'Läuft', 'wait']] } },
        ],
        choice: {
          title: 'Ozan entscheidet, welches Formular bleibt',
          options: [
            { label: 'Wartet das Ende des Tests ab', steps: [
              { who: 'corecore', does: 'Jedes Formular sehen 100 Personen. Das Produkt zählt, wer die Anmeldung beendet.', screen: { title: 'Test der Formulare', rows: [['Langes Formular', '45 Personen fertig', 'plain'], ['Kurzes Formular', '62 Personen fertig', 'ok'], ['Test', 'Beendet', 'ok']] } },
              { who: 'Ozan', does: 'Ozan öffnet das kurze Formular für alle. Das Produkt zählt die Schritte weiter.', screen: { title: 'Adressseite', rows: [['Langes Formular', 'Geschlossen', 'plain'], ['Kurzes Formular', 'Für alle offen', 'ok']] } },
            ] },
            { label: 'Beendet den Test nach dem ersten Tag', steps: [
              { who: 'Ozan', does: 'Am ersten Tag sehen nur 5 Personen jedes Formular. Ozan vertraut dieser kleinen Zahl.', screen: { title: 'Test der Formulare', rows: [['Langes Formular', '3 Personen fertig', 'plain'], ['Kurzes Formular', '2 Personen fertig', 'plain'], ['Test', 'Zu früh beendet', 'stop']] } },
              { who: 'corecore', does: 'Das lange Formular bleibt. Auf der Adressseite geben weiter viele Menschen auf.', screen: { title: 'Schritte der Anmeldung', rows: [['Anmeldung begonnen', '200 Personen', 'plain'], ['Anmeldung beendet', '90 Personen', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Zählen Schritt für Schritt', text: 'Das Produkt zeigt, wie viele Personen jeden Bildschirm erreichen. Sie sehen sofort, wo Menschen aufgeben.' },
        { title: 'Zwei Bildschirme testen', text: 'Eine Gruppe sieht den alten Bildschirm, die andere den neuen. Das Produkt zeigt beide Ergebnisse nebeneinander.' },
        { title: 'Telefon und Computer getrennt', text: 'Das Produkt zählt Besuche am Telefon und am Computer getrennt. So erkennen Sie, wo das Problem auftritt.' },
      ],
      limits: ['Das Produkt zählt, wo Menschen aufgeben. Den Grund erfahren Sie nur im Gespräch mit ihnen.', 'Ein Test mit wenigen Personen kann täuschen. Sie entscheiden, welcher Bildschirm bleibt.'],
    },
  },
  'ai-chatbots': {
    'tr-TR': {
      what: 'Bu ürün, müşterilerin yazdığı soruları şirketinizin belgelerine bakarak yanıtlayan bir sohbet botu olmayı hedefliyor. Sohbet botu, yazılı soruları yanıtlayan bir bilgisayar programıdır.',
      who: [
        { role: 'Müşteri', gain: 'Basit sorusuna gece de yanıt alır.' },
        { role: 'Destek çalışanı', gain: 'Aynı soruyu her gün yeniden yanıtlamaz.' },
        { role: 'Destek sorumlusu', gain: 'Botun hangi belgeleri okuyacağını kendisi seçer.' },
      ],
      before: ['Müşteri yanıt için sabahı bekliyor.', 'Çalışan aynı soruyu tekrar tekrar yanıtlıyor.', 'Zor sorular basit soruların arasında kayboluyor.'],
      after: ['Bot basit soruyu hemen yanıtlıyor.', 'Çalışan yalnız zor sorularla ilgileniyor.', 'Bot bilmediği soruyu ayırıp çalışana veriyor.'],
      flow: {
        title: 'Müşteri özel yapım masayı iade etmek istiyor',
        story: 'Ece bir mobilya mağazasında destek sorumlusu. Bir müşteri gece mağazanın sitesine yazıyor. Özel ölçüyle yapılan masasını iade etmek istiyor.',
        steps: [
          { who: 'Müşteri', does: 'Müşteri, masayı nasıl iade edeceğini sohbet kutusuna yazar.', screen: { title: 'Sohbet', rows: [['Soru', 'Özel ölçülü masanın iadesi', 'plain'], ['Belge', 'Aranıyor', 'wait'], ['Yanıt', 'Hazırlanıyor', 'wait']] } },
          { who: 'corecore', does: 'Bot iade rehberini okur. Rehber yalnız hazır ürünleri anlatıyor.', screen: { title: 'Sohbet', rows: [['Soru', 'Özel ölçülü masanın iadesi', 'plain'], ['Belge', 'Özel ölçü rehberde yok', 'stop'], ['Yanıt', 'Verilmedi', 'wait']] } },
          { who: 'corecore', does: 'Bot yanıtı bilmediğini müşteriye yazar. Soruyu Ece’ye gönderir.', screen: { title: 'Sohbet', rows: [['Soru', 'Özel ölçülü masanın iadesi', 'plain'], ['Belge', 'Özel ölçü rehberde yok', 'stop'], ['Yanıt', 'Ece’den bekleniyor', 'wait']] } },
        ],
        choice: {
          title: 'Ece sabah soruyu açar',
          options: [
            { label: 'Mağazanın kuralını öğrenip kendisi yanıtlar', steps: [
              { who: 'Ece', does: 'Ece kuralı mağaza müdürüne sorar. Sonra müşteriye doğru yanıtı yazar.', screen: { title: 'Sohbet', rows: [['Soru', 'Özel ölçülü masanın iadesi', 'plain'], ['Belge', 'Kural müdürden öğrenildi', 'ok'], ['Yanıt', 'Yalnız kusurlu masa iade alınır', 'ok']] } },
              { who: 'Ece', does: 'Ece kuralı iade rehberine ekler. Bot bu soruyu artık rehbere bakarak yanıtlar.', screen: { title: 'İade rehberi', rows: [['Hazır ürün', 'Rehberde var', 'ok'], ['Özel ölçülü ürün', 'Rehbere eklendi', 'ok']] } },
            ] },
            { label: 'Hazır ürün kuralını kontrol etmeden gönderir', steps: [
              { who: 'Ece', does: 'Ece rehberdeki 14 günlük iade kuralını müşteriye yollar. Bu kural özel yapım masayı kapsamıyor.', screen: { title: 'Sohbet', rows: [['Soru', 'Özel ölçülü masanın iadesi', 'plain'], ['Belge', 'Hazır ürün kuralı', 'stop'], ['Yanıt', 'Masayı geri gönderebilirsiniz', 'stop']] } },
              { who: 'Müşteri', does: 'Müşteri masayı geri gönderir. Mağaza masayı kabul etmez ve müşteri şikâyet eder.', screen: { title: 'Sohbet', rows: [['İade', 'Mağaza kabul etmedi', 'stop'], ['Yeni mesaj', 'Müşteri şikâyet etti', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Seçtiğiniz belgeler', text: 'Bot yalnız sizin seçtiğiniz belgelere bakar. Yanıtın altında hangi belgeyi okuduğunu yazar.' },
        { title: 'İnsana aktarma', text: 'Bot yanıtı bulamazsa soruyu çalışana gönderir. Çalışan bütün sohbeti okuyup devam eder.' },
        { title: 'Yanıtsız soru listesi', text: 'Ürün, belgelerde yanıtı olmayan soruları listeler. Destek sorumlusu eksik bilgiyi bu listeden görür.' },
      ],
      limits: ['Bot soruyu yanlış anlayabilir ve yanılabilir. Önemli yanıtları bir çalışan kontrol etmelidir.', 'Bot iade, indirim ya da para ödeme kararı vermez. Bu kararı çalışanınız verir.'],
    },
    'en-GB': {
      what: 'This product is meant to be a chatbot that answers customers from your company’s documents. A chatbot is a computer program that replies to written questions.',
      who: [
        { role: 'Customer', gain: 'Gets an answer to a simple question at night too.' },
        { role: 'Support worker', gain: 'Does not answer the same question every day.' },
        { role: 'Support manager', gain: 'Chooses which documents the chatbot reads.' },
      ],
      before: ['The customer waits until morning for an answer.', 'The support worker answers the same question again and again.', 'Hard questions get lost among the simple ones.'],
      after: ['The chatbot answers a simple question at once.', 'The support worker deals only with hard questions.', 'The chatbot passes a question it cannot answer to a person.'],
      flow: {
        title: 'A customer wants to return a made-to-measure table',
        story: 'Ece manages support at a furniture shop. A customer writes to the shop’s website at night. The customer wants to return a table made to measure.',
        steps: [
          { who: 'Customer', does: 'The customer asks in the chat how to return the table.', screen: { title: 'Chat', rows: [['Question', 'Return of a made-to-measure table', 'plain'], ['Document', 'Searching', 'wait'], ['Answer', 'Being prepared', 'wait']] } },
          { who: 'corecore', does: 'The chatbot reads the returns guide. The guide only covers ready-made products.', screen: { title: 'Chat', rows: [['Question', 'Return of a made-to-measure table', 'plain'], ['Document', 'Made to measure is not in the guide', 'stop'], ['Answer', 'Not given', 'wait']] } },
          { who: 'corecore', does: 'The chatbot tells the customer that it does not know. It sends the question to Ece.', screen: { title: 'Chat', rows: [['Question', 'Return of a made-to-measure table', 'plain'], ['Document', 'Made to measure is not in the guide', 'stop'], ['Answer', 'Waiting for Ece', 'wait']] } },
        ],
        choice: {
          title: 'Ece opens the question in the morning',
          options: [
            { label: 'Finds out the shop’s rule and answers personally', steps: [
              { who: 'Ece', does: 'Ece asks the shop manager about the rule. Then she writes the right answer to the customer.', screen: { title: 'Chat', rows: [['Question', 'Return of a made-to-measure table', 'plain'], ['Document', 'Rule confirmed by the manager', 'ok'], ['Answer', 'Only a faulty table can be returned', 'ok']] } },
              { who: 'Ece', does: 'Ece adds the rule to the returns guide. From now on the chatbot answers from the guide.', screen: { title: 'Returns guide', rows: [['Ready-made product', 'In the guide', 'ok'], ['Made-to-measure product', 'Added to the guide', 'ok']] } },
            ] },
            { label: 'Sends the rule for ready-made products without checking', steps: [
              { who: 'Ece', does: 'Ece sends the 14-day returns rule from the guide. This rule does not cover made-to-measure tables.', screen: { title: 'Chat', rows: [['Question', 'Return of a made-to-measure table', 'plain'], ['Document', 'Rule for ready-made products', 'stop'], ['Answer', 'You can send the table back', 'stop']] } },
              { who: 'Customer', does: 'The customer sends the table back. The shop does not accept it and the customer complains.', screen: { title: 'Chat', rows: [['Return', 'Not accepted by the shop', 'stop'], ['New message', 'The customer complained', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Documents you choose', text: 'The chatbot only looks at documents you have chosen. Below each answer it names the document it read.' },
        { title: 'Handing over to a person', text: 'If the chatbot finds no answer, it sends the question to a support worker. That person reads the whole chat and carries on.' },
        { title: 'List of open questions', text: 'The product lists questions that your documents do not answer. The support manager sees there which information is missing.' },
      ],
      limits: ['The chatbot can misunderstand a question and make mistakes. A person should check important answers.', 'The chatbot does not decide on returns, discounts or payments. Your staff make that decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll ein Chatbot werden, der Kundenfragen mit den Unterlagen Ihres Unternehmens beantwortet. Ein Chatbot ist ein Computerprogramm, das auf geschriebene Fragen antwortet.',
      who: [
        { role: 'Kundin oder Kunde', gain: 'Bekommt auf eine einfache Frage auch nachts eine Antwort.' },
        { role: 'Mitarbeitende im Kundendienst', gain: 'Beantworten nicht jeden Tag dieselbe Frage.' },
        { role: 'Leitung des Kundendienstes', gain: 'Wählt selbst aus, welche Unterlagen der Chatbot liest.' },
      ],
      before: ['Die Kundschaft wartet bis zum Morgen auf eine Antwort.', 'Der Kundendienst beantwortet dieselbe Frage immer wieder.', 'Schwierige Fragen gehen zwischen den einfachen unter.'],
      after: ['Der Chatbot beantwortet eine einfache Frage sofort.', 'Der Kundendienst kümmert sich nur um schwierige Fragen.', 'Der Chatbot gibt Fragen ohne Antwort an einen Menschen weiter.'],
      flow: {
        title: 'Ein Kunde möchte einen Tisch nach Maß zurückgeben',
        story: 'Ece leitet den Kundendienst eines Möbelhauses. Ein Kunde schreibt nachts auf der Website. Er möchte einen Tisch zurückgeben, der nach Maß gebaut wurde.',
        steps: [
          { who: 'Kunde', does: 'Der Kunde fragt im Chat, wie er den Tisch zurückgeben kann.', screen: { title: 'Chat', rows: [['Frage', 'Rückgabe eines Tisches nach Maß', 'plain'], ['Unterlage', 'Wird gesucht', 'wait'], ['Antwort', 'In Arbeit', 'wait']] } },
          { who: 'corecore', does: 'Der Chatbot liest den Leitfaden zur Rückgabe. Darin stehen nur fertige Möbel.', screen: { title: 'Chat', rows: [['Frage', 'Rückgabe eines Tisches nach Maß', 'plain'], ['Unterlage', 'Möbel nach Maß fehlen im Leitfaden', 'stop'], ['Antwort', 'Nicht gegeben', 'wait']] } },
          { who: 'corecore', does: 'Der Chatbot schreibt dem Kunden, dass er die Antwort nicht kennt. Er schickt die Frage an Ece.', screen: { title: 'Chat', rows: [['Frage', 'Rückgabe eines Tisches nach Maß', 'plain'], ['Unterlage', 'Möbel nach Maß fehlen im Leitfaden', 'stop'], ['Antwort', 'Wartet auf Ece', 'wait']] } },
        ],
        choice: {
          title: 'Ece öffnet die Frage am Morgen',
          options: [
            { label: 'Klärt die Regel des Hauses und antwortet selbst', steps: [
              { who: 'Ece', does: 'Ece fragt die Leitung des Möbelhauses nach der Regel. Dann schreibt sie dem Kunden die richtige Antwort.', screen: { title: 'Chat', rows: [['Frage', 'Rückgabe eines Tisches nach Maß', 'plain'], ['Unterlage', 'Regel mit der Leitung geklärt', 'ok'], ['Antwort', 'Rückgabe nur bei einem Mangel', 'ok']] } },
              { who: 'Ece', does: 'Ece ergänzt die Regel im Leitfaden. Der Chatbot beantwortet diese Frage nun mit dem Leitfaden.', screen: { title: 'Leitfaden zur Rückgabe', rows: [['Fertige Möbel', 'Im Leitfaden', 'ok'], ['Möbel nach Maß', 'Im Leitfaden ergänzt', 'ok']] } },
            ] },
            { label: 'Schickt ungeprüft die Regel für fertige Möbel', steps: [
              { who: 'Ece', does: 'Ece schickt die Regel mit 14 Tagen Rückgabe. Diese Regel gilt nicht für Tische nach Maß.', screen: { title: 'Chat', rows: [['Frage', 'Rückgabe eines Tisches nach Maß', 'plain'], ['Unterlage', 'Regel für fertige Möbel', 'stop'], ['Antwort', 'Sie können den Tisch zurücksenden', 'stop']] } },
              { who: 'Kunde', does: 'Der Kunde schickt den Tisch zurück. Das Möbelhaus nimmt ihn nicht an und der Kunde beschwert sich.', screen: { title: 'Chat', rows: [['Rückgabe', 'Vom Möbelhaus abgelehnt', 'stop'], ['Neue Nachricht', 'Beschwerde des Kunden', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Unterlagen Ihrer Wahl', text: 'Der Chatbot nutzt nur Unterlagen, die Sie ausgewählt haben. Unter der Antwort nennt er die gelesene Unterlage.' },
        { title: 'Übergabe an einen Menschen', text: 'Findet der Chatbot keine Antwort, schickt er die Frage an den Kundendienst. Dort liest ein Mensch den ganzen Chat und macht weiter.' },
        { title: 'Liste offener Fragen', text: 'Das Produkt sammelt Fragen, auf die Ihre Unterlagen keine Antwort geben. Die Leitung sieht dort, welche Angaben fehlen.' },
      ],
      limits: ['Der Chatbot kann Fragen falsch verstehen und sich irren. Wichtige Antworten sollte ein Mensch prüfen.', 'Der Chatbot entscheidet nicht über Rückgaben, Rabatte oder Zahlungen. Das entscheidet Ihr Personal.'],
    },
  },
  'language-models': {
    'tr-TR': {
      what: 'Bu ürün, uzun yazılarınızı okuyup kısa bir özet taslağı yazmayı hedefliyor. Bu işi büyük dil modeli yapacak. Bu model, çok sayıda yazıdan öğrenmiş bir bilgisayar programıdır.',
      who: [
        { role: 'Toplantı notunu tutan kişi', gain: 'Özeti boş sayfadan yazmaya başlamaz.' },
        { role: 'Ekip üyesi', gain: 'Uzun notlar yerine kısa özeti okur.' },
      ],
      before: ['Bir kişi bütün notları okuyup özeti baştan yazıyor.', 'Özetteki bir cümlenin nereden geldiği bilinmiyor.', 'Ekip özeti geç alıyor.'],
      after: ['Model ilk taslağı yazıyor, kişi taslağı düzeltiyor.', 'Her cümlenin yanında notlardaki yeri duruyor.', 'Kişi kontrolü bitirince ekip özeti okuyor.'],
      flow: {
        title: 'Can toplantı notlarından özet çıkarıyor',
        story: 'Can 6 sayfalık toplantı notunu özetleyecek. Ekip yalnız kesinleşen kararları okumak istiyor.',
        steps: [
          { who: 'Can', does: 'Can notları ürüne verir ve yalnız kararları ister.', screen: { title: 'Özet isteği', rows: [['Notlar', '6 sayfa', 'ok'], ['İstek', 'Yalnız kararları yaz', 'plain'], ['Özet', 'Yazılıyor', 'wait']] } },
          { who: 'corecore', does: 'Model üç maddelik bir taslak yazar. Her maddenin yanına notlardaki sayfayı koyar.', screen: { title: 'Özet taslağı', rows: [['Mağaza 9.00’da açılacak', 'Sayfa 2', 'plain'], ['Yeni kasa alınacak', 'Sayfa 3', 'plain'], ['Fiyatlar artacak', 'Sayfa 5', 'plain']] } },
          { who: 'Can', does: 'Can her maddeyi notlarla karşılaştırır. Fiyat konusu notlarda yalnız bir öneri olarak geçiyor.', screen: { title: 'Özet taslağı', rows: [['Mağaza 9.00’da açılacak', 'Notlarda karar', 'ok'], ['Yeni kasa alınacak', 'Notlarda karar', 'ok'], ['Fiyatlar artacak', 'Notlarda yalnız öneri', 'stop']] } },
        ],
        choice: {
          title: 'Can taslak için karar verir',
          options: [
            { label: 'Öneriyi karar listesinden çıkarır', steps: [
              { who: 'Can', does: 'Can yanlış maddeyi siler ve özeti onaylar.', screen: { title: 'Özet', rows: [['Mağaza 9.00’da açılacak', 'Karar', 'ok'], ['Yeni kasa alınacak', 'Karar', 'ok'], ['Fiyatlar artacak', 'Silindi', 'plain']] } },
              { who: 'Ekip', does: 'Ekip yalnız kesinleşen iki kararı okur. Fiyat önerisi sonraki toplantıda konuşulur.', screen: { title: 'Ekibin okuduğu özet', rows: [['Karar sayısı', 'İki', 'ok'], ['Kontrol eden', 'Can', 'ok']] } },
            ] },
            { label: 'Taslağı düzeltmeden gönderir', steps: [
              { who: 'Can', does: 'Can düzeltmeyi sonraya bırakır ve özeti ekibe yollar.', screen: { title: 'Özet', rows: [['Mağaza 9.00’da açılacak', 'Karar', 'ok'], ['Yeni kasa alınacak', 'Karar', 'ok'], ['Fiyatlar artacak', 'Yanlışlıkla karar yazıldı', 'stop']] } },
              { who: 'Ekip', does: 'Bir çalışan fiyatların artacağını müşteriye söyler. Oysa böyle bir karar yok.', screen: { title: 'Ekibin okuduğu özet', rows: [['Karar sayısı', 'Üç, biri yanlış', 'stop'], ['Yapılacak iş', 'Özeti düzeltip yeniden gönderin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Özet taslağı', text: 'Uzun yazıyı verirsiniz ve ne istediğinizi yazarsınız. Model size kısa bir taslak hazırlar.' },
        { title: 'Cümlenin kaynağı', text: 'Her cümlenin yanında asıl yazıdaki sayfa görünür. Sayfaya dokunup cümleyi kontrol edersiniz.' },
        { title: 'İzne göre belge', text: 'Kişi yalnız okuma izni olan belgeleri özetletebilir. Kapalı belgeler ona açılmaz.' },
      ],
      limits: ['Model yanlış cümle yazabilir ya da öneriyi karar sanabilir. Taslağı siz okuyup düzeltirsiniz.', 'Ürün özeti kendiliğinden göndermez. Yazının doğru olduğuna siz karar verirsiniz.'],
    },
    'en-GB': {
      what: 'This product is meant to read your long texts and write a short draft summary. A large language model will do this. It is a computer program that has learned language from many texts.',
      who: [
        { role: 'Person who takes the meeting notes', gain: 'Does not start the summary from a blank page.' },
        { role: 'Team member', gain: 'Reads a short summary instead of long notes.' },
      ],
      before: ['One person reads all the notes and writes the summary from scratch.', 'Nobody knows where a sentence in the summary came from.', 'The team gets the summary late.'],
      after: ['The model writes the first draft and the person corrects it.', 'Each sentence shows its place in the notes.', 'The team reads the summary once the person has checked it.'],
      flow: {
        title: 'Can makes a summary of the meeting notes',
        story: 'Can has to summarise 6 pages of meeting notes. The team only wants to read the final decisions.',
        steps: [
          { who: 'Can', does: 'Can gives the notes to the product and asks only for decisions.', screen: { title: 'Summary request', rows: [['Notes', '6 pages', 'ok'], ['Request', 'Write only the decisions', 'plain'], ['Summary', 'Being written', 'wait']] } },
          { who: 'corecore', does: 'The model writes a draft with three points. Beside each point it puts the page in the notes.', screen: { title: 'Draft summary', rows: [['The shop will open at 9:00', 'Page 2', 'plain'], ['A new cash register will be bought', 'Page 3', 'plain'], ['Prices will go up', 'Page 5', 'plain']] } },
          { who: 'Can', does: 'Can compares each point with the notes. There, the price rise is only a suggestion.', screen: { title: 'Draft summary', rows: [['The shop will open at 9:00', 'Decision in the notes', 'ok'], ['A new cash register will be bought', 'Decision in the notes', 'ok'], ['Prices will go up', 'Only a suggestion in the notes', 'stop']] } },
        ],
        choice: {
          title: 'Can decides what to do with the draft',
          options: [
            { label: 'Takes the suggestion out of the decisions', steps: [
              { who: 'Can', does: 'Can deletes the wrong point and approves the summary.', screen: { title: 'Summary', rows: [['The shop will open at 9:00', 'Decision', 'ok'], ['A new cash register will be bought', 'Decision', 'ok'], ['Prices will go up', 'Deleted', 'plain']] } },
              { who: 'Team', does: 'The team reads only the two final decisions. The price suggestion waits for the next meeting.', screen: { title: 'Summary the team reads', rows: [['Number of decisions', 'Two', 'ok'], ['Checked by', 'Can', 'ok']] } },
            ] },
            { label: 'Sends the draft without correcting it', steps: [
              { who: 'Can', does: 'Can leaves the correction for later and sends the summary to the team.', screen: { title: 'Summary', rows: [['The shop will open at 9:00', 'Decision', 'ok'], ['A new cash register will be bought', 'Decision', 'ok'], ['Prices will go up', 'Wrongly listed as a decision', 'stop']] } },
              { who: 'Team', does: 'A team member tells a customer that prices will go up. There is no such decision.', screen: { title: 'Summary the team reads', rows: [['Number of decisions', 'Three, one is wrong', 'stop'], ['Next task', 'Correct the summary and send it again', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Draft summary', text: 'You provide a long text and write what you need. The model prepares a short draft for you.' },
        { title: 'Where a sentence comes from', text: 'Beside each sentence you see the page in the original text. You tap the page and check the sentence.' },
        { title: 'Documents by permission', text: 'A person can only summarise documents that they may read. Closed documents stay closed.' },
      ],
      limits: ['The model can write a wrong sentence or mistake a suggestion for a decision. You read and correct the draft.', 'The product does not send a summary by itself. You decide whether the text is right.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll lange Texte lesen und eine kurze Zusammenfassung entwerfen. Das soll ein großes Sprachmodell übernehmen. Es ist ein Computerprogramm, das Sprache aus vielen Texten gelernt hat.',
      who: [
        { role: 'Person, die das Protokoll führt', gain: 'Beginnt die Zusammenfassung nicht auf einer leeren Seite.' },
        { role: 'Teammitglied', gain: 'Liest eine kurze Zusammenfassung statt langer Notizen.' },
      ],
      before: ['Eine Person liest alle Notizen und schreibt die Zusammenfassung ganz neu.', 'Niemand weiß, woher ein Satz der Zusammenfassung stammt.', 'Das Team bekommt die Zusammenfassung spät.'],
      after: ['Das Modell schreibt den ersten Entwurf und die Person verbessert ihn.', 'Neben jedem Satz steht die Stelle in den Notizen.', 'Nach der Prüfung liest das Team die Zusammenfassung.'],
      flow: {
        title: 'Can fasst die Notizen einer Sitzung zusammen',
        story: 'Can soll 6 Seiten Notizen einer Sitzung zusammenfassen. Das Team möchte nur die festen Beschlüsse lesen.',
        steps: [
          { who: 'Can', does: 'Can gibt dem Produkt die Notizen und verlangt nur die Beschlüsse.', screen: { title: 'Auftrag', rows: [['Notizen', '6 Seiten', 'ok'], ['Wunsch', 'Nur die Beschlüsse schreiben', 'plain'], ['Zusammenfassung', 'Wird geschrieben', 'wait']] } },
          { who: 'corecore', does: 'Das Modell schreibt einen Entwurf mit drei Punkten. Neben jedem Punkt steht die Seite in den Notizen.', screen: { title: 'Entwurf', rows: [['Das Geschäft öffnet um 9:00 Uhr', 'Seite 2', 'plain'], ['Eine neue Kasse wird gekauft', 'Seite 3', 'plain'], ['Die Preise steigen', 'Seite 5', 'plain']] } },
          { who: 'Can', does: 'Can vergleicht jeden Punkt mit den Notizen. Dort sind höhere Preise nur ein Vorschlag.', screen: { title: 'Entwurf', rows: [['Das Geschäft öffnet um 9:00 Uhr', 'Beschluss in den Notizen', 'ok'], ['Eine neue Kasse wird gekauft', 'Beschluss in den Notizen', 'ok'], ['Die Preise steigen', 'In den Notizen nur ein Vorschlag', 'stop']] } },
        ],
        choice: {
          title: 'Can entscheidet über den Entwurf',
          options: [
            { label: 'Nimmt den Vorschlag aus den Beschlüssen heraus', steps: [
              { who: 'Can', does: 'Can löscht den falschen Punkt und gibt die Zusammenfassung frei.', screen: { title: 'Zusammenfassung', rows: [['Das Geschäft öffnet um 9:00 Uhr', 'Beschluss', 'ok'], ['Eine neue Kasse wird gekauft', 'Beschluss', 'ok'], ['Die Preise steigen', 'Gelöscht', 'plain']] } },
              { who: 'Team', does: 'Das Team liest nur die zwei festen Beschlüsse. Über die Preise spricht es in der nächsten Sitzung.', screen: { title: 'Zusammenfassung für das Team', rows: [['Zahl der Beschlüsse', 'Zwei', 'ok'], ['Geprüft von', 'Can', 'ok']] } },
            ] },
            { label: 'Schickt den Entwurf ohne Korrektur ab', steps: [
              { who: 'Can', does: 'Can verschiebt die Korrektur und schickt die Zusammenfassung an das Team.', screen: { title: 'Zusammenfassung', rows: [['Das Geschäft öffnet um 9:00 Uhr', 'Beschluss', 'ok'], ['Eine neue Kasse wird gekauft', 'Beschluss', 'ok'], ['Die Preise steigen', 'Fälschlich als Beschluss genannt', 'stop']] } },
              { who: 'Team', does: 'Ein Teammitglied kündigt einem Kunden höhere Preise an. Diesen Beschluss gibt es aber nicht.', screen: { title: 'Zusammenfassung für das Team', rows: [['Zahl der Beschlüsse', 'Drei, einer ist falsch', 'stop'], ['Nächste Aufgabe', 'Korrigieren und neu senden', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Entwurf einer Zusammenfassung', text: 'Sie geben einen langen Text ein und schreiben, was Sie brauchen. Das Modell erstellt einen kurzen Entwurf.' },
        { title: 'Herkunft jedes Satzes', text: 'Neben jedem Satz steht die Seite im ursprünglichen Text. Sie tippen auf die Seite und prüfen den Satz.' },
        { title: 'Unterlagen nach Leserecht', text: 'Eine Person kann nur Unterlagen zusammenfassen lassen, die sie lesen darf. Andere Unterlagen bleiben geschlossen.' },
      ],
      limits: ['Das Modell kann Falsches schreiben oder einen Vorschlag für einen Beschluss halten. Sie lesen und verbessern den Entwurf.', 'Das Produkt verschickt keine Zusammenfassung von selbst. Sie entscheiden, ob der Text stimmt.'],
    },
  },
  'ai-agents': {
    'tr-TR': {
      what: 'Bu ürün, birkaç adımlı bir işi sizin için hazırlayan yapay zekâ yardımcısı kurmanızı hedefliyor. Yardımcı yalnız izin verdiğiniz adımları yapacak. Yapay zekâ, verilen bilgiye bakıp öneri hazırlayan bir programdır.',
      who: [
        { role: 'Satın alma sorumlusu', gain: 'Stokları tek tek saymak yerine hazır taslağı inceler.' },
        { role: 'Yardımcıyı kuran kişi', gain: 'Yardımcının neyi yapamayacağını baştan belirler.' },
        { role: 'Şirket müdürü', gain: 'Hangi adımı kimin yaptığını sonradan okur.' },
      ],
      before: ['Sorumlu her hafta stok listesine elle bakıyor.', 'Siparişi boş sayfadan yazıyor.', 'Hangi miktarın neden yazıldığı unutuluyor.'],
      after: ['Yardımcı stok listesine bakıyor ve azalan ürünleri buluyor.', 'Yardımcı taslağı yazıyor, sorumlu taslağı düzeltiyor.', 'Yardımcının her adımı kayıtta duruyor.'],
      flow: {
        title: 'Yardımcı Deniz için sipariş taslağı hazırlıyor',
        story: 'Deniz bir kırtasiye şirketinde satın alma sorumlusu. Yardımcısına stoklara bakma ve taslak yazma izni verdi. Siparişi yalnız Deniz gönderebilir.',
        steps: [
          { who: 'Deniz', does: 'Deniz yardımcıdan azalan ürünler için sipariş hazırlamasını ister.', screen: { title: 'Yardımcının izinleri', rows: [['Stoklara bakma', 'İzin var', 'ok'], ['Taslak yazma', 'İzin var', 'ok'], ['Sipariş gönderme', 'İzin yok', 'stop']] } },
          { who: 'corecore', does: 'Yardımcı stoklara bakar. Kâğıt ve kalemin azaldığını bulur.', screen: { title: 'Yardımcının adımları', rows: [['Stoklara bakma', 'Bitti', 'ok'], ['Taslak yazma', 'Başladı', 'wait'], ['Sipariş gönderme', 'Deniz’in işi', 'plain']] } },
          { who: 'corecore', does: 'Yardımcı taslağı yazar ve durur. Kalem miktarı geçen siparişten çok fazla.', screen: { title: 'Sipariş taslağı', rows: [['Kâğıt', '40 paket, geçen sefer 40', 'ok'], ['Kalem', '300 kutu, geçen sefer 30', 'wait'], ['Sipariş', 'Deniz’in onayını bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Deniz siparişe karar verir',
          options: [
            { label: 'Miktarı düzeltir, sonra siparişi gönderir', steps: [
              { who: 'Deniz', does: 'Deniz yardımcının yanıldığını görür. Kalemi 30 kutu yapar ve siparişi kendisi gönderir.', screen: { title: 'Sipariş', rows: [['Kâğıt', '40 paket', 'ok'], ['Kalem', '30 kutu', 'ok'], ['Sipariş', 'Deniz gönderdi', 'ok']] } },
              { who: 'corecore', does: 'Ürün, yardımcının ve Deniz’in yaptığı adımları ayrı ayrı yazar.', screen: { title: 'İş kaydı', rows: [['Taslağı yazan', 'Yardımcı', 'plain'], ['Kalem miktarını düzelten', 'Deniz', 'ok'], ['Siparişi gönderen', 'Deniz', 'ok']] } },
            ] },
            { label: 'Taslağı okumadan gönderir', steps: [
              { who: 'Deniz', does: 'Deniz yardımcıya güvenir ve miktarlara bakmaz.', screen: { title: 'Sipariş', rows: [['Kâğıt', '40 paket', 'ok'], ['Kalem', '300 kutu', 'stop'], ['Sipariş', 'Deniz gönderdi', 'plain']] } },
              { who: 'Deniz', does: 'Depoya 270 kutu fazla kalem gelir. Deniz satıcıyı arayıp iade ister.', screen: { title: 'İş kaydı', rows: [['Taslağı yazan', 'Yardımcı', 'plain'], ['Miktarları kontrol eden', 'Yok', 'stop'], ['Fazla kalem', '270 kutu, iade istendi', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yardımcıyı kurma', text: 'Yardımcının işini günlük cümlelerle yazarsınız. Hangi listelere bakacağını da siz seçersiniz.' },
        { title: 'Adım adım izin', text: 'Her adıma ayrı izin verirsiniz. Yardımcı izni olmayan adımda durur ve sizi bekler.' },
        { title: 'İş kaydı', text: 'Ürün yardımcının baktığı listeyi ve yaptığı her adımı yazar. Yanlışın nerede çıktığını buradan bulursunuz.' },
      ],
      limits: ['Yardımcı yanılabilir ve yanlış miktar yazabilir. Son kararı izin verdiğiniz kişi verir.', 'Yardımcı, kendisine açmadığınız listeleri göremez. Eksik bilgiyle eksik taslak hazırlar.'],
    },
    'en-GB': {
      what: 'This product is meant to help you set up an AI assistant for multi-step jobs. The assistant will only take the steps you allow. AI is a program that looks at information and prepares a suggestion.',
      who: [
        { role: 'Buyer', gain: 'Checks a ready draft instead of counting stock item by item.' },
        { role: 'Person who sets up the assistant', gain: 'Decides from the start what the assistant may not do.' },
        { role: 'Company manager', gain: 'Can read later who took which step.' },
      ],
      before: ['The buyer looks through the stock list by hand every week.', 'The buyer writes the order from a blank page.', 'People forget why a quantity was chosen.'],
      after: ['The assistant looks through the stock list and finds what is running low.', 'The assistant writes the draft and the buyer corrects it.', 'Every step of the assistant stays in the record.'],
      flow: {
        title: 'The assistant prepares a draft order for Deniz',
        story: 'Deniz is the buyer at a stationery company. The assistant may check stock and write drafts. Only Deniz can send the order.',
        steps: [
          { who: 'Deniz', does: 'Deniz asks the assistant to prepare an order for products running low.', screen: { title: 'The assistant’s permissions', rows: [['Checking stock', 'Allowed', 'ok'], ['Writing a draft', 'Allowed', 'ok'], ['Sending the order', 'Not allowed', 'stop']] } },
          { who: 'corecore', does: 'The assistant checks the stock. It finds that paper and pens are running low.', screen: { title: 'The assistant’s steps', rows: [['Checking stock', 'Done', 'ok'], ['Writing a draft', 'Started', 'wait'], ['Sending the order', 'Left to Deniz', 'plain']] } },
          { who: 'corecore', does: 'The assistant writes the draft and stops. It lists far more pens than the last order.', screen: { title: 'Draft order', rows: [['Paper', '40 packs, last time 40', 'ok'], ['Pens', '300 boxes, last time 30', 'wait'], ['Order', 'Waiting for approval by Deniz', 'wait']] } },
        ],
        choice: {
          title: 'Deniz decides about the order',
          options: [
            { label: 'Corrects the quantity, then sends the order', steps: [
              { who: 'Deniz', does: 'Deniz sees the assistant’s mistake. Deniz changes the pens to 30 boxes and sends the order.', screen: { title: 'Order', rows: [['Paper', '40 packs', 'ok'], ['Pens', '30 boxes', 'ok'], ['Order', 'Sent by Deniz', 'ok']] } },
              { who: 'corecore', does: 'The product records the steps of the assistant and of Deniz separately.', screen: { title: 'Job record', rows: [['Draft written by', 'Assistant', 'plain'], ['Pen quantity corrected by', 'Deniz', 'ok'], ['Order sent by', 'Deniz', 'ok']] } },
            ] },
            { label: 'Sends the draft without reading it', steps: [
              { who: 'Deniz', does: 'Deniz trusts the assistant and does not look at the quantities.', screen: { title: 'Order', rows: [['Paper', '40 packs', 'ok'], ['Pens', '300 boxes', 'stop'], ['Order', 'Sent by Deniz', 'plain']] } },
              { who: 'Deniz', does: 'The warehouse receives 270 boxes of pens too many. Deniz calls the supplier to return them.', screen: { title: 'Job record', rows: [['Draft written by', 'Assistant', 'plain'], ['Quantities checked by', 'Nobody', 'stop'], ['Extra pens', '270 boxes, return requested', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Setting up an assistant', text: 'You describe the assistant’s job in everyday sentences. You also choose which lists it may look at.' },
        { title: 'Permission for each step', text: 'You allow each step separately. At a step without permission, the assistant stops and waits for you.' },
        { title: 'Job record', text: 'The product records the lists the assistant used and every step it took. You can find there where a mistake began.' },
      ],
      limits: ['The assistant can be wrong and write a wrong quantity. The person you authorise makes the final decision.', 'The assistant cannot see lists you have not opened to it. With missing information, its draft is incomplete.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Sie einen KI-Assistenten einrichten, der eine Arbeit mit mehreren Schritten vorbereitet. Der Assistent soll nur erlaubte Schritte ausführen. Künstliche Intelligenz (KI) ist ein Programm, das Angaben auswertet und Vorschläge macht.',
      who: [
        { role: 'Einkauf', gain: 'Prüft einen fertigen Entwurf, statt jeden Bestand einzeln zu zählen.' },
        { role: 'Person, die den Assistenten einrichtet', gain: 'Legt von Anfang an fest, was der Assistent nicht darf.' },
        { role: 'Geschäftsleitung', gain: 'Kann später nachlesen, wer welchen Schritt gemacht hat.' },
      ],
      before: ['Der Einkauf geht die Bestandsliste jede Woche von Hand durch.', 'Der Einkauf schreibt die Bestellung auf einer leeren Seite.', 'Der Grund für eine Menge gerät in Vergessenheit.'],
      after: ['Der Assistent prüft die Bestandsliste und findet knappe Waren.', 'Der Assistent schreibt den Entwurf und der Einkauf verbessert ihn.', 'Jeder Schritt des Assistenten bleibt im Protokoll.'],
      flow: {
        title: 'Der Assistent entwirft eine Bestellung für Deniz',
        story: 'Deniz arbeitet im Einkauf einer Firma für Bürobedarf. Der Assistent darf Bestände prüfen und Entwürfe schreiben. Nur Deniz kann die Bestellung abschicken.',
        steps: [
          { who: 'Deniz', does: 'Deniz bittet den Assistenten um eine Bestellung für knappe Waren.', screen: { title: 'Rechte des Assistenten', rows: [['Bestände prüfen', 'Erlaubt', 'ok'], ['Entwurf schreiben', 'Erlaubt', 'ok'], ['Bestellung abschicken', 'Nicht erlaubt', 'stop']] } },
          { who: 'corecore', does: 'Der Assistent prüft die Bestände. Papier und Stifte sind knapp.', screen: { title: 'Schritte des Assistenten', rows: [['Bestände prüfen', 'Fertig', 'ok'], ['Entwurf schreiben', 'Begonnen', 'wait'], ['Bestellung abschicken', 'Aufgabe von Deniz', 'plain']] } },
          { who: 'corecore', does: 'Der Assistent schreibt den Entwurf und hält an. Er nennt viel mehr Stifte als beim letzten Mal.', screen: { title: 'Entwurf der Bestellung', rows: [['Papier', '40 Pakete, letztes Mal 40', 'ok'], ['Stifte', '300 Schachteln, letztes Mal 30', 'wait'], ['Bestellung', 'Wartet auf Freigabe durch Deniz', 'wait']] } },
        ],
        choice: {
          title: 'Deniz entscheidet über die Bestellung',
          options: [
            { label: 'Berichtigt die Menge und schickt die Bestellung dann ab', steps: [
              { who: 'Deniz', does: 'Deniz bemerkt den Fehler des Assistenten. Deniz ändert die Stifte auf 30 Schachteln und schickt die Bestellung ab.', screen: { title: 'Bestellung', rows: [['Papier', '40 Pakete', 'ok'], ['Stifte', '30 Schachteln', 'ok'], ['Bestellung', 'Von Deniz abgeschickt', 'ok']] } },
              { who: 'corecore', does: 'Das Produkt hält die Schritte des Assistenten und die von Deniz getrennt fest.', screen: { title: 'Protokoll', rows: [['Entwurf geschrieben von', 'Assistent', 'plain'], ['Menge der Stifte berichtigt von', 'Deniz', 'ok'], ['Bestellung abgeschickt von', 'Deniz', 'ok']] } },
            ] },
            { label: 'Schickt den Entwurf ungelesen ab', steps: [
              { who: 'Deniz', does: 'Deniz vertraut dem Assistenten und sieht sich die Mengen nicht an.', screen: { title: 'Bestellung', rows: [['Papier', '40 Pakete', 'ok'], ['Stifte', '300 Schachteln', 'stop'], ['Bestellung', 'Von Deniz abgeschickt', 'plain']] } },
              { who: 'Deniz', does: 'Im Lager kommen 270 Schachteln Stifte zu viel an. Deniz bittet den Lieferanten um Rücknahme.', screen: { title: 'Protokoll', rows: [['Entwurf geschrieben von', 'Assistent', 'plain'], ['Mengen geprüft von', 'Niemand', 'stop'], ['Überzählige Stifte', '270 Schachteln, Rückgabe angefragt', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Assistenten einrichten', text: 'Sie beschreiben die Aufgabe des Assistenten in einfachen Sätzen. Sie wählen auch, welche Listen er ansehen darf.' },
        { title: 'Erlaubnis für jeden Schritt', text: 'Sie erlauben jeden Schritt einzeln. Ohne Erlaubnis hält der Assistent an und wartet auf Sie.' },
        { title: 'Protokoll der Arbeit', text: 'Das Produkt hält die benutzten Listen und jeden Schritt fest. So finden Sie, wo ein Fehler entstanden ist.' },
      ],
      limits: ['Der Assistent kann sich irren und eine falsche Menge eintragen. Die letzte Entscheidung trifft die von Ihnen bestimmte Person.', 'Der Assistent sieht keine Listen, die Sie ihm nicht geöffnet haben. Fehlen Angaben, ist sein Entwurf unvollständig.'],
    },
  },
  'ai-media': {
    'tr-TR': {
      what: 'Bu ürün, yazdığınız tarife göre resim hazırlamayı ve yazınızı sesli okumayı hedefliyor. Resmi ve sesi yapay zekâ üretecek. Yapay zekâ burada örneklerden öğrenip yeni resim ve ses yapan programdır.',
      who: [
        { role: 'Eğitmen', gain: 'Dersine uygun bir çizimi birkaç taslaktan seçer.' },
        { role: 'İçerik ekibi', gain: 'Metin değişince ses kaydını yeniden hazırlatır.' },
        { role: 'Dersi alan kişi', gain: 'Konuyu hem görerek hem dinleyerek öğrenir.' },
      ],
      before: ['Eğitmen uygun çizimi bulmak için uzun süre arıyor.', 'Metindeki tek kelime için bütün ses yeniden kaydediliyor.', 'Çizim ve ses ayrı yerlerde duruyor.'],
      after: ['Eğitmen istediği çizimi yazıyla tarif ediyor.', 'Eğitmen kelimeyi düzeltip kaydı yeniden oluşturuyor.', 'Çizim ve ses aynı ders taslağında duruyor.'],
      flow: {
        title: 'Mert güvenlik dersi için çizim ve ses hazırlıyor',
        story: 'Mert depo çalışanlarına güvenlik dersi verecek. Derste ağır kutu kaldırmayı anlatacak. Bir çizime ve bir ses kaydına ihtiyacı var.',
        steps: [
          { who: 'Mert', does: 'Mert istediği çizimi tarif eder. Sesli okunacak metni de yazar.', screen: { title: 'Ders taslağı', rows: [['Çizim', 'Baretli çalışan kutu kaldırıyor', 'plain'], ['Ses metni', '25 kg üstünü iki kişi kaldırır', 'plain'], ['Ders', 'Hazırlanıyor', 'wait']] } },
          { who: 'corecore', does: 'Yapay zekâ iki çizim ve bir ses kaydı hazırlar.', screen: { title: 'Ders taslağı', rows: [['Birinci çizim', 'Seçim bekliyor', 'wait'], ['İkinci çizim', 'Seçim bekliyor', 'wait'], ['Ses kaydı', 'Dinlenmedi', 'wait']] } },
          { who: 'Mert', does: 'Birinci çizimde çalışanın bareti yok. Mert ikinci çizimi seçer.', screen: { title: 'Ders taslağı', rows: [['Birinci çizim', 'Baret yok, kullanılmayacak', 'stop'], ['İkinci çizim', 'Seçildi', 'ok'], ['Ses kaydı', 'Dinlenmedi', 'wait']] } },
        ],
        choice: {
          title: 'Mert ses kaydı için karar verir',
          options: [
            { label: 'Kaydı sonuna kadar dinler', steps: [
              { who: 'Mert', does: 'Mert sesin “kg” yazısını harf harf okuduğunu duyar. Metne “kilogram” yazar.', screen: { title: 'Ders taslağı', rows: [['İkinci çizim', 'Seçildi', 'ok'], ['Ses metni', '“kg” yerine “kilogram” yazıldı', 'ok'], ['Ses kaydı', 'Yeniden hazırlanıyor', 'wait']] } },
              { who: 'Mert', does: 'Mert yeni kaydı dinler. Kelime doğru okunduğu için dersi onaylar.', screen: { title: 'Ders', rows: [['Çizim', 'Mert kontrol etti', 'ok'], ['Ses kaydı', 'Mert dinledi', 'ok'], ['Ders', 'Kullanıma hazır', 'ok']] } },
            ] },
            { label: 'Kaydı dinlemeden derse ekler', steps: [
              { who: 'Mert', does: 'Mert kaydın doğru olduğunu varsayar ve dersi açar.', screen: { title: 'Ders', rows: [['Çizim', 'Mert kontrol etti', 'ok'], ['Ses kaydı', 'Dinlenmedi', 'stop'], ['Ders', 'Açıldı', 'plain']] } },
              { who: 'Çalışan', does: 'Çalışan ağırlık sınırını dinler ama anlamaz. Mert dersi durdurup kaydı düzeltir.', screen: { title: 'Ders', rows: [['Çizim', 'Mert kontrol etti', 'ok'], ['Ses kaydı', 'Ağırlık yanlış okunuyor', 'stop'], ['Ders', 'Düzeltme için durduruldu', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yazıdan resim', text: 'Resimde ne görmek istediğinizi yazarsınız. Ürün size seçebileceğiniz birkaç çizim hazırlar.' },
        { title: 'Yazıdan ses', text: 'Metni yazarsınız ve ürün onu sesli okur. Bir kelime yanlış okunursa yazılışını düzeltip kaydı yenilersiniz.' },
        { title: 'Kontrol işareti', text: 'Her çizimin ve sesin yanında kontrol eden kişinin adı durur. Kontrol edilmeyen taslak hemen görünür.' },
      ],
      limits: ['Yapay zekâ çizimde eksik bırakabilir ya da kelimeyi yanlış okuyabilir. Çizime ve sese son onayı siz verirsiniz.', 'Ürün bir resmi yayımlama hakkınız olup olmadığına karar vermez. Bunu şirketiniz kontrol eder.'],
    },
    'en-GB': {
      what: 'This product is meant to make pictures from your description and read your text aloud. AI will create the picture and the voice. Here, AI is a program that learns from examples and makes new pictures and sound.',
      who: [
        { role: 'Trainer', gain: 'Chooses a fitting drawing for the lesson from several drafts.' },
        { role: 'Content team', gain: 'Has the recording made again when the text changes.' },
        { role: 'Learner', gain: 'Learns the subject by seeing and by listening.' },
      ],
      before: ['The trainer searches a long time for a fitting drawing.', 'One changed word means recording the whole voice again.', 'The drawing and the voice are kept in different places.'],
      after: ['The trainer describes the drawing in writing.', 'The trainer corrects the word and creates the recording again.', 'The drawing and the voice are in the same draft lesson.'],
      flow: {
        title: 'Mert prepares a drawing and a voice for a safety lesson',
        story: 'Mert will give warehouse workers a safety lesson. The lesson explains how to lift heavy boxes. Mert needs a drawing and a voice recording.',
        steps: [
          { who: 'Mert', does: 'Mert describes the drawing. He also writes the text to be read aloud.', screen: { title: 'Draft lesson', rows: [['Drawing', 'Worker in a helmet lifts a box', 'plain'], ['Voice text', 'Two people lift anything over 25 kg', 'plain'], ['Lesson', 'In preparation', 'wait']] } },
          { who: 'corecore', does: 'The AI prepares two drawings and one voice recording.', screen: { title: 'Draft lesson', rows: [['First drawing', 'Waiting for a choice', 'wait'], ['Second drawing', 'Waiting for a choice', 'wait'], ['Recording', 'Not listened to', 'wait']] } },
          { who: 'Mert', does: 'In the first drawing the worker has no helmet. Mert chooses the second drawing.', screen: { title: 'Draft lesson', rows: [['First drawing', 'No helmet, will not be used', 'stop'], ['Second drawing', 'Chosen', 'ok'], ['Recording', 'Not listened to', 'wait']] } },
        ],
        choice: {
          title: 'Mert decides about the recording',
          options: [
            { label: 'Listens to the whole recording', steps: [
              { who: 'Mert', does: 'Mert hears the voice spell out “kg” letter by letter. He writes “kilograms” in the text.', screen: { title: 'Draft lesson', rows: [['Second drawing', 'Chosen', 'ok'], ['Voice text', '“kg” changed to “kilograms”', 'ok'], ['Recording', 'Being made again', 'wait']] } },
              { who: 'Mert', does: 'Mert listens to the new recording. The word is right, so he approves the lesson.', screen: { title: 'Lesson', rows: [['Drawing', 'Checked by Mert', 'ok'], ['Recording', 'Listened to by Mert', 'ok'], ['Lesson', 'Ready to use', 'ok']] } },
            ] },
            { label: 'Adds the recording without listening', steps: [
              { who: 'Mert', does: 'Mert assumes that the recording is right and opens the lesson.', screen: { title: 'Lesson', rows: [['Drawing', 'Checked by Mert', 'ok'], ['Recording', 'Not listened to', 'stop'], ['Lesson', 'Opened', 'plain']] } },
              { who: 'Worker', does: 'A worker hears the weight limit but does not understand it. Mert stops the lesson and corrects the recording.', screen: { title: 'Lesson', rows: [['Drawing', 'Checked by Mert', 'ok'], ['Recording', 'The weight is read wrongly', 'stop'], ['Lesson', 'Stopped for correction', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Pictures from text', text: 'You write what you want to see in the picture. The product prepares several drawings to choose from.' },
        { title: 'Voice from text', text: 'You write a text and the product reads it aloud. If a word sounds wrong, you correct the spelling and renew the recording.' },
        { title: 'Mark for checked drafts', text: 'Each drawing and recording shows the name of the person who checked it. Unchecked drafts stand out at once.' },
      ],
      limits: ['AI can leave something out of a drawing or read a word wrongly. You give the final approval for drawings and recordings.', 'The product does not decide whether you may publish a picture. Your company checks that.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll nach Ihrer Beschreibung Bilder erstellen und Ihren Text vorlesen. Bild und Stimme soll künstliche Intelligenz (KI) erzeugen. KI ist hier ein Programm, das aus Beispielen lernt und neue Bilder und Töne macht.',
      who: [
        { role: 'Dozentin oder Dozent', gain: 'Wählt aus mehreren Entwürfen eine passende Zeichnung für den Kurs.' },
        { role: 'Redaktion', gain: 'Lässt die Aufnahme neu erstellen, wenn sich der Text ändert.' },
        { role: 'Lernende', gain: 'Lernen das Thema beim Sehen und beim Hören.' },
      ],
      before: ['Die passende Zeichnung zu finden, dauert lange.', 'Für ein einziges Wort wird die ganze Stimme neu aufgenommen.', 'Zeichnung und Stimme liegen an verschiedenen Orten.'],
      after: ['Die gewünschte Zeichnung wird mit Worten beschrieben.', 'Das Wort wird berichtigt und die Aufnahme neu erstellt.', 'Zeichnung und Stimme liegen im selben Kursentwurf.'],
      flow: {
        title: 'Mert erstellt Zeichnung und Stimme für einen Sicherheitskurs',
        story: 'Mert gibt im Lager einen Kurs über Sicherheit. Darin geht es um das Heben schwerer Kisten. Er braucht eine Zeichnung und eine Sprachaufnahme.',
        steps: [
          { who: 'Mert', does: 'Mert beschreibt die Zeichnung. Er schreibt auch den Text zum Vorlesen.', screen: { title: 'Kursentwurf', rows: [['Zeichnung', 'Person mit Helm hebt eine Kiste', 'plain'], ['Text zum Vorlesen', 'Über 25 kg heben zwei Personen', 'plain'], ['Kurs', 'In Vorbereitung', 'wait']] } },
          { who: 'corecore', does: 'Die KI erstellt zwei Zeichnungen und eine Sprachaufnahme.', screen: { title: 'Kursentwurf', rows: [['Erste Zeichnung', 'Wartet auf Auswahl', 'wait'], ['Zweite Zeichnung', 'Wartet auf Auswahl', 'wait'], ['Aufnahme', 'Nicht angehört', 'wait']] } },
          { who: 'Mert', does: 'In der ersten Zeichnung fehlt der Helm. Mert wählt die zweite Zeichnung.', screen: { title: 'Kursentwurf', rows: [['Erste Zeichnung', 'Ohne Helm, wird nicht benutzt', 'stop'], ['Zweite Zeichnung', 'Ausgewählt', 'ok'], ['Aufnahme', 'Nicht angehört', 'wait']] } },
        ],
        choice: {
          title: 'Mert entscheidet über die Aufnahme',
          options: [
            { label: 'Hört die Aufnahme bis zum Ende an', steps: [
              { who: 'Mert', does: 'Mert hört, dass die Stimme „kg“ als einzelne Buchstaben liest. Er schreibt „Kilogramm“ in den Text.', screen: { title: 'Kursentwurf', rows: [['Zweite Zeichnung', 'Ausgewählt', 'ok'], ['Text zum Vorlesen', '„Kilogramm“ statt „kg“', 'ok'], ['Aufnahme', 'Wird neu erstellt', 'wait']] } },
              { who: 'Mert', does: 'Mert hört die neue Aufnahme an. Das Wort stimmt und er gibt den Kurs frei.', screen: { title: 'Kurs', rows: [['Zeichnung', 'Von Mert geprüft', 'ok'], ['Aufnahme', 'Von Mert angehört', 'ok'], ['Kurs', 'Bereit', 'ok']] } },
            ] },
            { label: 'Fügt die Aufnahme ein, ohne sie anzuhören', steps: [
              { who: 'Mert', does: 'Mert hält die Aufnahme für richtig und öffnet den Kurs.', screen: { title: 'Kurs', rows: [['Zeichnung', 'Von Mert geprüft', 'ok'], ['Aufnahme', 'Nicht angehört', 'stop'], ['Kurs', 'Geöffnet', 'plain']] } },
              { who: 'Lagerkraft', does: 'Eine Lagerkraft hört die Gewichtsgrenze, versteht sie aber nicht. Mert stoppt den Kurs und berichtigt die Aufnahme.', screen: { title: 'Kurs', rows: [['Zeichnung', 'Von Mert geprüft', 'ok'], ['Aufnahme', 'Gewicht wird falsch vorgelesen', 'stop'], ['Kurs', 'Für die Korrektur gestoppt', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bild aus Text', text: 'Sie schreiben, was auf dem Bild zu sehen sein soll. Das Produkt erstellt mehrere Zeichnungen zur Auswahl.' },
        { title: 'Stimme aus Text', text: 'Sie schreiben einen Text und das Produkt liest ihn vor. Klingt ein Wort falsch, ändern Sie die Schreibweise und erneuern die Aufnahme.' },
        { title: 'Zeichen für geprüfte Entwürfe', text: 'Neben jeder Zeichnung und Aufnahme steht, wer sie geprüft hat. Ungeprüfte Entwürfe fallen sofort auf.' },
      ],
      limits: ['Die KI kann in einer Zeichnung etwas weglassen oder ein Wort falsch lesen. Die letzte Freigabe geben Sie.', 'Das Produkt entscheidet nicht, ob Sie ein Bild veröffentlichen dürfen. Das prüft Ihr Unternehmen.'],
    },
  },
  'model-operations': {
    'tr-TR': {
      what: 'Bu ürün, yapay zekâ modellerini denemeyi, kullanıma almayı ve izlemeyi kolaylaştırmayı hedefliyor. Model, örneklerden öğrenen bir programdır. Ürün, farklı kelimelerle yazılmış benzer kayıtları da bulacak.',
      who: [
        { role: 'Veri ekibi', gain: 'Modelin eski ve yeni sürümünü aynı kayıtlarla dener.' },
        { role: 'Teknisyen', gain: 'Farklı kelimelerle yazılmış benzer arızayı bulur.' },
        { role: 'Ekip müdürü', gain: 'Hangi sürümün neden kullanıldığını okur.' },
      ],
      before: ['Ekip yeni sürümü birkaç örneğe bakıp açıyor.', 'Yeni sürümün kaçırdığı kayıtlar geç anlaşılıyor.', 'Eski sürüme nasıl dönüleceğini tek kişi biliyor.'],
      after: ['Ekip iki sürümü aynı kayıtlarla deniyor.', 'Ekip kaçan kayıtları sürüm açılmadan görüyor.', 'Eski sürüm listede hazır bekliyor.'],
      flow: {
        title: 'Aslı modelin yeni sürümünü deniyor',
        story: 'Bir şirket otomatik kapı onarıyor. Model, teknisyene geçmişteki benzer arızaları buluyor. Veri ekibinden Aslı modelin yeni sürümünü deneyecek.',
        steps: [
          { who: 'Aslı', does: 'Aslı doğru yanıtı bilinen 100 eski arıza kaydı seçer.', screen: { title: 'Sürüm denemesi', rows: [['Eski sürüm', 'Kullanımda', 'ok'], ['Yeni sürüm', 'Denenecek', 'wait'], ['Deneme kayıtları', '100 kayıt', 'plain']] } },
          { who: 'corecore', does: 'Ürün iki sürümü de aynı kayıtlarla dener ve doğru yanıtları sayar.', screen: { title: 'Sürüm denemesi', rows: [['Eski sürüm', '84 doğru', 'plain'], ['Yeni sürüm', '88 doğru', 'ok'], ['Deneme kayıtları', '100 kayıt', 'plain']] } },
          { who: 'corecore', does: 'Ürün kaçan kayıtları da gösterir. Yeni sürüm “kapı takılıyor” ile “kapı sıkışıyor” kayıtlarını eşleştiremiyor.', screen: { title: 'Sıkışan kapı kayıtları', rows: [['Eski sürüm', 'Hepsini buldu', 'ok'], ['Yeni sürüm', '9 kaydı kaçırdı', 'stop']] } },
        ],
        choice: {
          title: 'Aslı hangi sürümün kullanılacağına karar verir',
          options: [
            { label: 'Eski sürümü kullanımda tutar', steps: [
              { who: 'Aslı', does: 'Aslı yeni sürümü açmaz. Modelin öğrenmesi için başka sıkışan kapı örnekleri ekler.', screen: { title: 'Modelin sürümleri', rows: [['Eski sürüm', 'Kullanımda', 'ok'], ['Yeni sürüm', 'Ek örneklerle öğreniyor', 'wait']] } },
              { who: 'Aslı', does: 'Aslı denemeyi tekrarlar. Yeni sürüm artık bu kayıtları buluyor ve Aslı onu açar.', screen: { title: 'Modelin sürümleri', rows: [['Eski sürüm', 'Geri dönüş için hazır', 'plain'], ['Yeni sürüm', '95 doğru, kullanımda', 'ok']] } },
            ] },
            { label: 'Yalnız doğru sayısına bakıp yeni sürümü açar', steps: [
              { who: 'Aslı', does: 'Aslı 88 sayısını yeterli bulur. Kaçan kayıtlara bakmaz.', screen: { title: 'Modelin sürümleri', rows: [['Eski sürüm', 'Kapalı', 'plain'], ['Yeni sürüm', 'Kullanımda, 9 kaydı kaçırıyor', 'stop']] } },
              { who: 'Teknisyen', does: 'Teknisyen sıkışan kapı için benzer arıza bulamaz. Aslı uyarıyı görür ve eski sürüme döner.', screen: { title: 'Modelin sürümleri', rows: [['Eski sürüm', 'Yeniden kullanımda', 'ok'], ['Yeni sürüm', 'Durduruldu', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Aynı kayıtlarla deneme', text: 'Ürün iki sürüme aynı kayıtları verir. Doğru yanıtları ve kaçan kayıtları yan yana gösterir.' },
        { title: 'Benzer kaydı bulma', text: 'Ürün, kelimeler farklı olsa da anlamı yakın kayıtları arar. Bunun için kullanılan depoya vektör veritabanı denir.' },
        { title: 'Kullanım sırasında izleme', text: 'Ürün, modelin yanlış yanıtları artarsa ekibe uyarı gösterir. Ekip modeli yeniden inceler.' },
        { title: 'Eski sürüme dönüş', text: 'Eski sürüm listede kalır. Sorun çıkarsa yetkili kişi eski sürümü yeniden açar.' },
      ],
      limits: ['Model, denemede iyi sonuç verse de yanılabilir. Hangi sürümün açılacağına ekibiniz karar verir.', 'Deneme kayıtları günlük işinize benzemezse sonuç sizi yanıltır. Kayıtları ekibinizin seçmesi gerekir.'],
    },
    'en-GB': {
      what: 'This product is meant to make it easier to test, start and watch AI models. A model is a program that learns from examples. The product will also find similar records written in different words.',
      who: [
        { role: 'Data team', gain: 'Tests the old and new version of a model with the same records.' },
        { role: 'Technician', gain: 'Finds a similar fault described in different words.' },
        { role: 'Team manager', gain: 'Reads which version is in use and why.' },
      ],
      before: ['The team looks at a few examples and starts the new version.', 'Records missed by the new version are noticed late.', 'Only one person knows how to return to the old version.'],
      after: ['The team tests both versions with the same records.', 'The team sees missed records before the version starts.', 'The old version waits in the list, ready for use.'],
      flow: {
        title: 'Aslı tests a new version of the model',
        story: 'A company repairs automatic doors. The model finds similar past faults for the technician. Aslı from the data team will test a new version.',
        steps: [
          { who: 'Aslı', does: 'Aslı chooses 100 old fault records with known right answers.', screen: { title: 'Version test', rows: [['Old version', 'In use', 'ok'], ['New version', 'To be tested', 'wait'], ['Test records', '100 records', 'plain']] } },
          { who: 'corecore', does: 'The product tests both versions with the same records and counts right answers.', screen: { title: 'Version test', rows: [['Old version', '84 right', 'plain'], ['New version', '88 right', 'ok'], ['Test records', '100 records', 'plain']] } },
          { who: 'corecore', does: 'The product also shows missed records. The new version does not match “door sticks” with “door jams”.', screen: { title: 'Records of jammed doors', rows: [['Old version', 'Found all of them', 'ok'], ['New version', 'Missed 9 records', 'stop']] } },
        ],
        choice: {
          title: 'Aslı decides which version to use',
          options: [
            { label: 'Keeps the old version in use', steps: [
              { who: 'Aslı', does: 'Aslı does not start the new version. She adds other examples of jammed doors for it to learn.', screen: { title: 'Versions of the model', rows: [['Old version', 'In use', 'ok'], ['New version', 'Learning from more examples', 'wait']] } },
              { who: 'Aslı', does: 'Aslı repeats the test. The new version now finds these records, and Aslı starts it.', screen: { title: 'Versions of the model', rows: [['Old version', 'Ready if needed again', 'plain'], ['New version', '95 right, in use', 'ok']] } },
            ] },
            { label: 'Looks only at the total and starts the new version', steps: [
              { who: 'Aslı', does: 'Aslı finds 88 good enough. She does not look at the missed records.', screen: { title: 'Versions of the model', rows: [['Old version', 'Off', 'plain'], ['New version', 'In use, misses 9 records', 'stop']] } },
              { who: 'Technician', does: 'The technician finds no similar fault for a jammed door. Aslı sees the warning and returns to the old version.', screen: { title: 'Versions of the model', rows: [['Old version', 'In use again', 'ok'], ['New version', 'Stopped', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Testing with the same records', text: 'The product gives both versions the same records. It shows right answers and missed records side by side.' },
        { title: 'Finding similar records', text: 'The product looks for records with a similar meaning, even in different words. The store used for this is called a vector database.' },
        { title: 'Watching the model in use', text: 'The product warns the team when the model gives more wrong answers. The team then checks the model again.' },
        { title: 'Return to the old version', text: 'The old version stays in the list. If there is a problem, an authorised person starts it again.' },
      ],
      limits: ['A model can be wrong even after a good test. Your team decides which version to start.', 'If the test records do not resemble your daily work, the result misleads you. Your team needs to choose them.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll es leichter machen, KI-Modelle zu testen, einzusetzen und zu beobachten. Ein Modell ist ein Programm, das aus Beispielen lernt. Das Produkt soll auch ähnliche Einträge mit anderen Wörtern finden.',
      who: [
        { role: 'Datenteam', gain: 'Testet die alte und die neue Version mit denselben Einträgen.' },
        { role: 'Technikerin oder Techniker', gain: 'Findet eine ähnliche Störung, die mit anderen Wörtern beschrieben ist.' },
        { role: 'Teamleitung', gain: 'Liest, welche Version aus welchem Grund läuft.' },
      ],
      before: ['Das Team sieht sich wenige Beispiele an und startet die neue Version.', 'Übersehene Einträge der neuen Version fallen spät auf.', 'Nur eine Person kennt den Weg zurück zur alten Version.'],
      after: ['Das Team testet beide Versionen mit denselben Einträgen.', 'Das Team sieht übersehene Einträge vor dem Start.', 'Die alte Version steht in der Liste bereit.'],
      flow: {
        title: 'Aslı testet eine neue Version des Modells',
        story: 'Eine Firma repariert automatische Türen. Das Modell sucht für den Techniker ähnliche frühere Störungen. Aslı aus dem Datenteam testet eine neue Version.',
        steps: [
          { who: 'Aslı', does: 'Aslı wählt 100 alte Störungen, deren richtige Antwort bekannt ist.', screen: { title: 'Test der Versionen', rows: [['Alte Version', 'Im Einsatz', 'ok'], ['Neue Version', 'Wird getestet', 'wait'], ['Einträge im Test', '100 Einträge', 'plain']] } },
          { who: 'corecore', does: 'Das Produkt testet beide Versionen mit denselben Einträgen und zählt richtige Antworten.', screen: { title: 'Test der Versionen', rows: [['Alte Version', '84 richtig', 'plain'], ['Neue Version', '88 richtig', 'ok'], ['Einträge im Test', '100 Einträge', 'plain']] } },
          { who: 'corecore', does: 'Das Produkt zeigt auch übersehene Einträge. Die neue Version verbindet „Tür klemmt“ nicht mit „Tür hängt fest“.', screen: { title: 'Einträge zu klemmenden Türen', rows: [['Alte Version', 'Alle gefunden', 'ok'], ['Neue Version', '9 Einträge übersehen', 'stop']] } },
        ],
        choice: {
          title: 'Aslı entscheidet, welche Version läuft',
          options: [
            { label: 'Behält die alte Version im Einsatz', steps: [
              { who: 'Aslı', does: 'Aslı startet die neue Version nicht. Sie gibt ihr weitere Beispiele klemmender Türen zum Lernen.', screen: { title: 'Versionen des Modells', rows: [['Alte Version', 'Im Einsatz', 'ok'], ['Neue Version', 'Lernt mit weiteren Beispielen', 'wait']] } },
              { who: 'Aslı', does: 'Aslı wiederholt den Test. Die neue Version findet diese Einträge jetzt und Aslı startet sie.', screen: { title: 'Versionen des Modells', rows: [['Alte Version', 'Für die Rückkehr bereit', 'plain'], ['Neue Version', '95 richtig, im Einsatz', 'ok']] } },
            ] },
            { label: 'Achtet nur auf die Summe und startet die neue Version', steps: [
              { who: 'Aslı', does: 'Aslı hält 88 für gut genug. Die übersehenen Einträge sieht sie sich nicht an.', screen: { title: 'Versionen des Modells', rows: [['Alte Version', 'Aus', 'plain'], ['Neue Version', 'Im Einsatz, übersieht 9 Einträge', 'stop']] } },
              { who: 'Techniker', does: 'Der Techniker findet zu einer klemmenden Tür keine ähnliche Störung. Aslı sieht die Warnung und kehrt zur alten Version zurück.', screen: { title: 'Versionen des Modells', rows: [['Alte Version', 'Wieder im Einsatz', 'ok'], ['Neue Version', 'Gestoppt', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Test mit denselben Einträgen', text: 'Das Produkt gibt beiden Versionen dieselben Einträge. Es zeigt richtige Antworten und übersehene Einträge nebeneinander.' },
        { title: 'Ähnliche Einträge finden', text: 'Das Produkt sucht Einträge mit ähnlicher Bedeutung, auch bei anderen Wörtern. Der Speicher dafür heißt Vektordatenbank.' },
        { title: 'Beobachtung im Einsatz', text: 'Das Produkt warnt das Team, wenn das Modell öfter falsch antwortet. Das Team prüft das Modell dann erneut.' },
        { title: 'Rückkehr zur alten Version', text: 'Die alte Version bleibt in der Liste. Bei einem Problem startet eine berechtigte Person sie wieder.' },
      ],
      limits: ['Ein Modell kann sich auch nach einem guten Test irren. Ihr Team entscheidet, welche Version startet.', 'Passen die Einträge im Test nicht zu Ihrem Alltag, täuscht das Ergebnis. Ihr Team muss sie auswählen.'],
    },
  },
  'workflow-automation': {
    'tr-TR': {
      what: 'Bu ürün, talepleri sizin yazdığınız kurala göre doğru kişiye göndermeyi hedefliyor. Talebin kimde beklediğini de gösterecek.',
      who: [
        { role: 'Talep açan kişi', gain: 'Talebinin kimde beklediğini görür.' },
        { role: 'Bölüm müdürü', gain: 'Yalnız kendi onayını bekleyen talepleri okur.' },
        { role: 'Satın alma ekibi', gain: 'Onayı tamamlanmış talebi alır.' },
      ],
      before: ['Çalışan talebi kime göndereceğini soruyor.', 'Talep bir e-posta kutusunda unutuluyor.', 'Satın alma ekibi onayı telefonla doğruluyor.'],
      after: ['Kural talebi doğru kişiye gönderiyor.', 'Ürün bekleyen talebi müdüre hatırlatıyor.', 'Onay talebin yanında yazılı duruyor.'],
      flow: {
        title: 'Kerem ekibi için yazıcı istiyor',
        story: 'Kerem 1.200 avroluk bir yazıcı istiyor. Şirketin kuralına göre 500 avroyu aşan alımı müdür onaylar. Daha küçük alımlar doğrudan satın almaya gider.',
        steps: [
          { who: 'Kerem', does: 'Kerem talep formunu doldurur ve gönderir.', screen: { title: 'Yazıcı talebi', rows: [['Tutar', '1.200 avro', 'plain'], ['Müdür onayı', 'Kural kontrol ediliyor', 'wait'], ['Satın alma', 'Başlamadı', 'plain']] } },
          { who: 'corecore', does: 'Ürün tutarı kuralla karşılaştırır. Tutar sınırı aştığı için talebi müdüre gönderir.', screen: { title: 'Yazıcı talebi', rows: [['Tutar', '500 avroluk sınırın üstünde', 'wait'], ['Müdür onayı', 'Bekleniyor', 'wait'], ['Satın alma', 'Onay bekliyor', 'wait']] } },
          { who: 'corecore', does: 'Müdür iki gün yanıt vermez. Ürün ona kendiliğinden hatırlatma yollar.', screen: { title: 'Yazıcı talebi', rows: [['Tutar', '1.200 avro', 'plain'], ['Müdür onayı', 'Hatırlatma gönderildi', 'wait'], ['Satın alma', 'Onay bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Bölüm müdürü talebe yanıt verir',
          options: [
            { label: 'Talebi açar ve ekranda onaylar', steps: [
              { who: 'Bölüm müdürü', does: 'Müdür tutarı ve gerekçeyi okur. Sonra talebi onaylar.', screen: { title: 'Yazıcı talebi', rows: [['Tutar', '1.200 avro', 'ok'], ['Müdür onayı', 'Onaylandı', 'ok'], ['Satın alma', 'Talep gönderiliyor', 'wait']] } },
              { who: 'corecore', does: 'Ürün talebi satın alma ekibine gönderir. Kerem’e de haber verir.', screen: { title: 'Yazıcı talebi', rows: [['Müdür onayı', 'Onaylandı', 'ok'], ['Satın alma', 'Talebi aldı', 'ok'], ['Kerem', 'Haber verildi', 'ok']] } },
            ] },
            { label: 'Koridorda sözle onay verir', steps: [
              { who: 'Bölüm müdürü', does: 'Müdür Kerem’e tamam der ama talebi açmaz. Kerem siparişin verildiğini sanır.', screen: { title: 'Yazıcı talebi', rows: [['Tutar', '1.200 avro', 'plain'], ['Müdür onayı', 'Ekranda onay yok', 'stop'], ['Satın alma', 'Onay bekliyor', 'wait']] } },
              { who: 'corecore', does: 'Talep satın almaya geçmez ve yazıcı gelmez. Ürün talebin hâlâ müdürde olduğunu gösterir.', screen: { title: 'Yazıcı talebi', rows: [['Müdür onayı', 'Hâlâ bekleniyor', 'stop'], ['Satın alma', 'Başlamadı', 'stop'], ['Kerem', 'Talebin yerini görüyor', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Sizin yazdığınız kural', text: 'Hangi tutarda kimin onay vereceğini siz yazarsınız. Ürün aynı kuralı her talepte uygular.' },
        { title: 'Kendiliğinden hatırlatma', text: 'Talep belirlediğiniz süreden uzun beklerse ürün sorumluya hatırlatma yollar. Talebi elle takip etmezsiniz.' },
        { title: 'Talebin yeri', text: 'Talebi açan kişi, talebin kimde ve ne zamandır beklediğini görür.' },
        { title: 'Değişen tutar', text: 'Onaydan sonra tutar değişirse ürün talebi yeniden onaya gönderir. Böylece müdür son tutarı onaylar.' },
      ],
      limits: ['Ürün alımın gerekli olup olmadığına karar vermez. Onayı ya da reddi müdür verir.', 'Ürün kuralı yazdığınız gibi uygular. Kural yanlışsa talep de yanlış kişiye gider.'],
    },
    'en-GB': {
      what: 'This product is meant to send requests to the right person, following your own rule. It will also show who each request is waiting for.',
      who: [
        { role: 'Person making a request', gain: 'Sees who the request is waiting for.' },
        { role: 'Department manager', gain: 'Reads only the requests that need their approval.' },
        { role: 'Purchasing team', gain: 'Receives requests that are already approved.' },
      ],
      before: ['The employee asks around who should get the request.', 'The request is forgotten in an inbox.', 'The purchasing team confirms the approval by phone.'],
      after: ['The rule sends the request to the right person.', 'The product reminds the manager of a waiting request.', 'The approval is written beside the request.'],
      flow: {
        title: 'Kerem asks for a printer for his team',
        story: 'Kerem asks for a printer that costs 1,200 euros. By company rule, the manager approves purchases above 500 euros. Smaller purchases go straight to purchasing.',
        steps: [
          { who: 'Kerem', does: 'Kerem fills in the request form and sends it.', screen: { title: 'Printer request', rows: [['Amount', '1,200 euros', 'plain'], ['Manager’s approval', 'Checking the rule', 'wait'], ['Purchasing', 'Not started', 'plain']] } },
          { who: 'corecore', does: 'The product compares the amount with the rule. It is above the limit, so the manager gets the request.', screen: { title: 'Printer request', rows: [['Amount', 'Above the limit of 500 euros', 'wait'], ['Manager’s approval', 'Waiting', 'wait'], ['Purchasing', 'Waiting for approval', 'wait']] } },
          { who: 'corecore', does: 'The manager does not reply for two days. The product sends a reminder by itself.', screen: { title: 'Printer request', rows: [['Amount', '1,200 euros', 'plain'], ['Manager’s approval', 'Reminder sent', 'wait'], ['Purchasing', 'Waiting for approval', 'wait']] } },
        ],
        choice: {
          title: 'The department manager replies to the request',
          options: [
            { label: 'Opens the request and approves it on screen', steps: [
              { who: 'Department manager', does: 'The manager reads the amount and the reason. Then the manager approves the request.', screen: { title: 'Printer request', rows: [['Amount', '1,200 euros', 'ok'], ['Manager’s approval', 'Approved', 'ok'], ['Purchasing', 'Request is being sent', 'wait']] } },
              { who: 'corecore', does: 'The product sends the request to the purchasing team. It also tells Kerem.', screen: { title: 'Printer request', rows: [['Manager’s approval', 'Approved', 'ok'], ['Purchasing', 'Received the request', 'ok'], ['Kerem', 'Informed', 'ok']] } },
            ] },
            { label: 'Says yes in the corridor', steps: [
              { who: 'Department manager', does: 'The manager says yes to Kerem but does not open the request. Kerem thinks the printer is ordered.', screen: { title: 'Printer request', rows: [['Amount', '1,200 euros', 'plain'], ['Manager’s approval', 'No approval on screen', 'stop'], ['Purchasing', 'Waiting for approval', 'wait']] } },
              { who: 'corecore', does: 'The request does not reach purchasing and no printer arrives. The product shows that the manager still has it.', screen: { title: 'Printer request', rows: [['Manager’s approval', 'Still waiting', 'stop'], ['Purchasing', 'Not started', 'stop'], ['Kerem', 'Sees where the request is', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'A rule you write', text: 'You write who approves which amount. The product applies the same rule to every request.' },
        { title: 'Reminders by themselves', text: 'If a request waits longer than you allow, the product reminds the person responsible. You do not have to chase it.' },
        { title: 'Where the request is', text: 'The person who made the request sees who has it and for how long.' },
        { title: 'When the amount changes', text: 'If the amount changes after approval, the product asks for approval again. This way the manager approves the final amount.' },
      ],
      limits: ['The product does not decide whether a purchase is needed. The manager approves or refuses it.', 'The product applies the rule as you wrote it. If the rule is wrong, the request goes to the wrong person.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Anträge nach Ihrer eigenen Regel an die richtige Person schicken. Es soll auch zeigen, bei wem der Antrag gerade liegt.',
      who: [
        { role: 'Person, die einen Antrag stellt', gain: 'Sieht, bei wem der Antrag liegt.' },
        { role: 'Abteilungsleitung', gain: 'Liest nur Anträge, die ihre Freigabe brauchen.' },
        { role: 'Einkauf', gain: 'Bekommt Anträge, die schon freigegeben sind.' },
      ],
      before: ['Die Person fragt herum, wer den Antrag bekommt.', 'Der Antrag wird in einem Postfach vergessen.', 'Der Einkauf fragt telefonisch nach der Freigabe.'],
      after: ['Die Regel schickt den Antrag an die richtige Person.', 'Das Produkt erinnert die Leitung an den wartenden Antrag.', 'Die Freigabe steht schriftlich beim Antrag.'],
      flow: {
        title: 'Kerem beantragt einen Drucker für sein Team',
        story: 'Kerem beantragt einen Drucker für 1.200 Euro. Nach der Firmenregel gibt die Leitung Käufe über 500 Euro frei. Kleinere Käufe gehen direkt an den Einkauf.',
        steps: [
          { who: 'Kerem', does: 'Kerem füllt das Formular aus und schickt es ab.', screen: { title: 'Antrag für den Drucker', rows: [['Betrag', '1.200 Euro', 'plain'], ['Freigabe der Leitung', 'Regel wird geprüft', 'wait'], ['Einkauf', 'Nicht begonnen', 'plain']] } },
          { who: 'corecore', does: 'Das Produkt vergleicht den Betrag mit der Regel. Er liegt über der Grenze und der Antrag geht an die Leitung.', screen: { title: 'Antrag für den Drucker', rows: [['Betrag', 'Über der Grenze von 500 Euro', 'wait'], ['Freigabe der Leitung', 'Steht aus', 'wait'], ['Einkauf', 'Wartet auf Freigabe', 'wait']] } },
          { who: 'corecore', does: 'Die Leitung antwortet zwei Tage lang nicht. Das Produkt schickt ihr von selbst eine Erinnerung.', screen: { title: 'Antrag für den Drucker', rows: [['Betrag', '1.200 Euro', 'plain'], ['Freigabe der Leitung', 'Erinnerung verschickt', 'wait'], ['Einkauf', 'Wartet auf Freigabe', 'wait']] } },
        ],
        choice: {
          title: 'Die Abteilungsleitung antwortet auf den Antrag',
          options: [
            { label: 'Öffnet den Antrag und gibt ihn am Bildschirm frei', steps: [
              { who: 'Abteilungsleitung', does: 'Die Leitung liest Betrag und Begründung. Dann gibt sie den Antrag frei.', screen: { title: 'Antrag für den Drucker', rows: [['Betrag', '1.200 Euro', 'ok'], ['Freigabe der Leitung', 'Freigegeben', 'ok'], ['Einkauf', 'Antrag wird verschickt', 'wait']] } },
              { who: 'corecore', does: 'Das Produkt schickt den Antrag an den Einkauf. Es benachrichtigt auch Kerem.', screen: { title: 'Antrag für den Drucker', rows: [['Freigabe der Leitung', 'Freigegeben', 'ok'], ['Einkauf', 'Antrag erhalten', 'ok'], ['Kerem', 'Benachrichtigt', 'ok']] } },
            ] },
            { label: 'Sagt nur im Flur Ja', steps: [
              { who: 'Abteilungsleitung', does: 'Die Leitung stimmt Kerem mündlich zu, öffnet den Antrag aber nicht. Kerem hält den Drucker für bestellt.', screen: { title: 'Antrag für den Drucker', rows: [['Betrag', '1.200 Euro', 'plain'], ['Freigabe der Leitung', 'Keine Freigabe am Bildschirm', 'stop'], ['Einkauf', 'Wartet auf Freigabe', 'wait']] } },
              { who: 'corecore', does: 'Der Antrag erreicht den Einkauf nicht und der Drucker kommt nicht. Das Produkt zeigt, dass der Antrag noch bei der Leitung liegt.', screen: { title: 'Antrag für den Drucker', rows: [['Freigabe der Leitung', 'Steht noch aus', 'stop'], ['Einkauf', 'Nicht begonnen', 'stop'], ['Kerem', 'Sieht, wo der Antrag liegt', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ihre eigene Regel', text: 'Sie schreiben, wer welchen Betrag freigibt. Das Produkt wendet dieselbe Regel auf jeden Antrag an.' },
        { title: 'Erinnerung von selbst', text: 'Wartet ein Antrag länger als von Ihnen erlaubt, erinnert das Produkt die zuständige Person. Sie müssen nicht selbst nachfragen.' },
        { title: 'Wo der Antrag liegt', text: 'Wer den Antrag gestellt hat, sieht, bei wem und wie lange er liegt.' },
        { title: 'Wenn sich der Betrag ändert', text: 'Ändert sich der Betrag nach der Freigabe, verlangt das Produkt eine neue Freigabe. So gibt die Leitung den endgültigen Betrag frei.' },
      ],
      limits: ['Das Produkt entscheidet nicht, ob ein Kauf nötig ist. Die Leitung gibt ihn frei oder lehnt ihn ab.', 'Das Produkt wendet die Regel so an, wie Sie sie schreiben. Bei einer falschen Regel landet der Antrag bei der falschen Person.'],
    },
  },
  'text-recognition': {
    'tr-TR': {
      what: 'Bu ürün, taranmış kâğıttaki yazıyı okuyup aranabilir metne çevirmeyi hedefliyor. Böylece eski bir belgeyi içindeki numarayla bulabileceksiniz.',
      who: [
        { role: 'Arşiv görevlisi', gain: 'Belgedeki yazıyı baştan elle yazmaz.' },
        { role: 'Müşteri hizmetleri çalışanı', gain: 'Eski belgeyi sipariş numarasıyla bulur.' },
      ],
      before: ['Görevli belgedeki bilgileri elle yazıyor.', 'Silik bir rakam fark edilmeden yanlış yazılıyor.', 'Çalışan eski belgeyi dosya dolabında arıyor.'],
      after: ['Ürün yazıyı okuyor, görevli kontrol ediyor.', 'Ürün emin olmadığı rakamı işaretliyor.', 'Çalışan numarayı yazıp belgeyi ekranda buluyor.'],
      flow: {
        title: 'Nermin eski bir teslim belgesini arşive ekliyor',
        story: 'Nermin bir mobilya şirketinin arşivinde çalışıyor. Elinde 2009 yılından kalan bir teslim belgesi var. Belgedeki sipariş numarasının bir rakamı silinmiş.',
        steps: [
          { who: 'Nermin', does: 'Nermin kâğıt belgeyi tarayıcıdan geçirir. Ekranda belgenin resmi açılır.', screen: { title: 'Teslim belgesi', rows: [['Belgenin resmi', 'Hazır', 'ok'], ['Sipariş numarası', 'Okunuyor', 'wait'], ['Ürün', 'Okunuyor', 'wait']] } },
          { who: 'corecore', does: 'Ürün resimdeki yazıyı metne çevirir. Emin olmadığı üçüncü rakamı işaretler.', screen: { title: 'Teslim belgesi', rows: [['Belgenin resmi', 'Hazır', 'ok'], ['Sipariş numarası', '4877, üçüncü rakam silik', 'wait'], ['Ürün', '6 sandalye', 'ok']] } },
        ],
        choice: {
          title: 'Nermin işaretli rakama karar verir',
          options: [
            { label: 'Resmi büyütüp rakamı kontrol eder', steps: [
              { who: 'Nermin', does: 'Nermin silik rakamın 7 değil 1 olduğunu görür. Numarayı düzeltip belgeyi kaydeder.', screen: { title: 'Teslim belgesi', rows: [['Belgenin resmi', 'Nermin inceledi', 'ok'], ['Sipariş numarası', '4817, Nermin düzeltti', 'ok'], ['Ürün', '6 sandalye', 'ok']] } },
              { who: 'Müşteri hizmetleri', does: 'Çalışan doğru numarayı arama kutusuna yazar. Belge hemen açılır.', screen: { title: 'Arşivde arama', rows: [['Aranan numara', '4817', 'plain'], ['Sonuç', 'Teslim belgesi bulundu', 'ok']] } },
            ] },
            { label: 'İşarete bakmadan kaydeder', steps: [
              { who: 'Nermin', does: 'Nermin uyarıyı geçer ve yanlış okunan numarayı kaydeder.', screen: { title: 'Teslim belgesi', rows: [['Belgenin resmi', 'İncelenmedi', 'wait'], ['Sipariş numarası', '4877, yanlış kaydedildi', 'stop'], ['Ürün', '6 sandalye', 'ok']] } },
              { who: 'Müşteri hizmetleri', does: 'Çalışan doğru numarayı yazar ama belgeyi bulamaz. Belge arşivde yanlış numarayla duruyor.', screen: { title: 'Arşivde arama', rows: [['Aranan numara', '4817', 'plain'], ['Sonuç', 'Belge bulunamadı', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Resimden metne', text: 'Ürün taranmış kâğıttaki harfleri ve rakamları okur. Bu işe optik karakter tanıma (OCR) denir.' },
        { title: 'Emin olmadığı yeri işaretleme', text: 'Ürün zor okunan harfi ve rakamı renkle gösterir. Siz önce bu yerlere bakarsınız.' },
        { title: 'Resim ve metin yan yana', text: 'Ekranda belgenin resmi ve okunan metin birlikte durur. Yanlışı resme bakarak düzeltirsiniz.' },
        { title: 'Belgenin içinde arama', text: 'Arama kutusuna bir ad ya da numara yazarsınız. Ürün bu yazının geçtiği belgeleri listeler.' },
      ],
      limits: ['Ürün silik yazıyı yanlış okuyabilir ve bunu her zaman işaretlemeyebilir. Önemli rakamları siz kontrol edersiniz.', 'Ürün belgenin gerçek ya da geçerli olduğuna karar vermez. Yalnız üzerindeki yazıyı okur.'],
    },
    'en-GB': {
      what: 'This product is meant to turn the writing on scanned paper into searchable text. You will then be able to find an old document by a number in it.',
      who: [
        { role: 'Archive worker', gain: 'Does not type the whole document by hand.' },
        { role: 'Customer service worker', gain: 'Finds an old document by its order number.' },
      ],
      before: ['The archive worker types the details by hand.', 'A faint digit is typed wrongly and nobody notices.', 'The customer service worker searches a filing cabinet.'],
      after: ['The product reads the writing and the archive worker checks it.', 'The product marks a digit it is not sure about.', 'The customer service worker types the number and finds the document on screen.'],
      flow: {
        title: 'Nermin adds an old delivery note to the archive',
        story: 'Nermin works in the archive of a furniture company. She has a delivery note from 2009. One digit of the order number has faded.',
        steps: [
          { who: 'Nermin', does: 'Nermin puts the paper through the scanner. A picture of the note opens on the screen.', screen: { title: 'Delivery note', rows: [['Picture of the note', 'Ready', 'ok'], ['Order number', 'Being read', 'wait'], ['Product', 'Being read', 'wait']] } },
          { who: 'corecore', does: 'The product turns the writing into text. It marks the third digit because it is not sure.', screen: { title: 'Delivery note', rows: [['Picture of the note', 'Ready', 'ok'], ['Order number', '4877, third digit is faint', 'wait'], ['Product', '6 chairs', 'ok']] } },
        ],
        choice: {
          title: 'Nermin decides about the marked digit',
          options: [
            { label: 'Enlarges the picture and checks the digit', steps: [
              { who: 'Nermin', does: 'Nermin sees that the faint digit is 1, not 7. She corrects the number and saves the note.', screen: { title: 'Delivery note', rows: [['Picture of the note', 'Checked by Nermin', 'ok'], ['Order number', '4817, corrected by Nermin', 'ok'], ['Product', '6 chairs', 'ok']] } },
              { who: 'Customer service', does: 'A customer service worker types the right number in the search box. The note opens at once.', screen: { title: 'Archive search', rows: [['Number searched', '4817', 'plain'], ['Result', 'Delivery note found', 'ok']] } },
            ] },
            { label: 'Saves the note and ignores the mark', steps: [
              { who: 'Nermin', does: 'Nermin skips the warning and saves the wrongly read number.', screen: { title: 'Delivery note', rows: [['Picture of the note', 'Not checked', 'wait'], ['Order number', '4877, saved wrongly', 'stop'], ['Product', '6 chairs', 'ok']] } },
              { who: 'Customer service', does: 'A customer service worker types the right number but finds nothing. The archive holds the note under the wrong number.', screen: { title: 'Archive search', rows: [['Number searched', '4817', 'plain'], ['Result', 'No document found', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'From picture to text', text: 'The product reads letters and digits on scanned paper. This is called optical character recognition (OCR).' },
        { title: 'Marks where it is not sure', text: 'The product colours letters and digits that are hard to read. You look at these places first.' },
        { title: 'Picture and text side by side', text: 'The screen shows the picture of the document beside the text. You correct mistakes by looking at the picture.' },
        { title: 'Search inside documents', text: 'You type a name or number in the search box. The product lists the documents that contain it.' },
      ],
      limits: ['The product can misread faint writing and may not always mark it. You check the important digits.', 'The product does not decide whether a document is genuine or valid. It only reads the writing on it.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Schrift auf gescanntem Papier in durchsuchbaren Text umwandeln. So sollen Sie ein altes Dokument über eine Nummer darin finden.',
      who: [
        { role: 'Archiv', gain: 'Tippt ein Dokument nicht mehr ganz von Hand ab.' },
        { role: 'Kundendienst', gain: 'Findet ein altes Dokument über die Bestellnummer.' },
      ],
      before: ['Das Archiv tippt die Angaben von Hand ab.', 'Eine blasse Ziffer wird unbemerkt falsch abgetippt.', 'Der Kundendienst sucht das alte Dokument im Aktenschrank.'],
      after: ['Das Produkt liest die Schrift und das Archiv prüft sie.', 'Das Produkt markiert eine unsichere Ziffer.', 'Der Kundendienst gibt die Nummer ein und findet das Dokument am Bildschirm.'],
      flow: {
        title: 'Nermin nimmt einen alten Lieferschein ins Archiv auf',
        story: 'Nermin arbeitet im Archiv einer Möbelfirma. Sie hat einen Lieferschein aus dem Jahr 2009. Eine Ziffer der Bestellnummer ist verblasst.',
        steps: [
          { who: 'Nermin', does: 'Nermin legt das Papier in den Scanner. Am Bildschirm öffnet sich ein Bild des Lieferscheins.', screen: { title: 'Lieferschein', rows: [['Bild des Lieferscheins', 'Bereit', 'ok'], ['Bestellnummer', 'Wird gelesen', 'wait'], ['Ware', 'Wird gelesen', 'wait']] } },
          { who: 'corecore', does: 'Das Produkt wandelt die Schrift in Text um. Die unsichere dritte Ziffer markiert es.', screen: { title: 'Lieferschein', rows: [['Bild des Lieferscheins', 'Bereit', 'ok'], ['Bestellnummer', '4877, dritte Ziffer ist blass', 'wait'], ['Ware', '6 Stühle', 'ok']] } },
        ],
        choice: {
          title: 'Nermin entscheidet über die markierte Ziffer',
          options: [
            { label: 'Vergrößert das Bild und prüft die Ziffer', steps: [
              { who: 'Nermin', does: 'Nermin erkennt, dass die blasse Ziffer 1 und nicht 7 ist. Sie berichtigt die Nummer und speichert.', screen: { title: 'Lieferschein', rows: [['Bild des Lieferscheins', 'Von Nermin geprüft', 'ok'], ['Bestellnummer', '4817, von Nermin berichtigt', 'ok'], ['Ware', '6 Stühle', 'ok']] } },
              { who: 'Kundendienst', does: 'Der Kundendienst gibt die richtige Nummer in das Suchfeld ein. Der Lieferschein öffnet sich sofort.', screen: { title: 'Suche im Archiv', rows: [['Gesuchte Nummer', '4817', 'plain'], ['Ergebnis', 'Lieferschein gefunden', 'ok']] } },
            ] },
            { label: 'Speichert, ohne die Markierung zu beachten', steps: [
              { who: 'Nermin', does: 'Nermin übergeht die Warnung und speichert die falsch gelesene Nummer.', screen: { title: 'Lieferschein', rows: [['Bild des Lieferscheins', 'Nicht geprüft', 'wait'], ['Bestellnummer', '4877, falsch gespeichert', 'stop'], ['Ware', '6 Stühle', 'ok']] } },
              { who: 'Kundendienst', does: 'Der Kundendienst gibt die richtige Nummer ein und findet nichts. Der Lieferschein liegt unter der falschen Nummer im Archiv.', screen: { title: 'Suche im Archiv', rows: [['Gesuchte Nummer', '4817', 'plain'], ['Ergebnis', 'Kein Dokument gefunden', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Vom Bild zum Text', text: 'Das Produkt liest Buchstaben und Ziffern auf gescanntem Papier. Das heißt optische Zeichenerkennung (OCR).' },
        { title: 'Markierung unsicherer Stellen', text: 'Das Produkt hebt schwer lesbare Buchstaben und Ziffern farbig hervor. Diese Stellen prüfen Sie zuerst.' },
        { title: 'Bild und Text nebeneinander', text: 'Der Bildschirm zeigt das Bild des Dokuments neben dem Text. Fehler berichtigen Sie mit Blick auf das Bild.' },
        { title: 'Suche im Dokument', text: 'Sie geben einen Namen oder eine Nummer in das Suchfeld ein. Das Produkt listet die passenden Dokumente auf.' },
      ],
      limits: ['Das Produkt kann blasse Schrift falsch lesen und markiert das nicht immer. Wichtige Ziffern prüfen Sie selbst.', 'Das Produkt entscheidet nicht, ob ein Dokument echt oder gültig ist. Es liest nur die Schrift darauf.'],
    },
  },
};
