/** Format and rules: ./README.md */
export const finance = {
  accounting: {
    'tr-TR': {
      what: 'Bu ürün, banka hareketlerini şirketin muhasebe kayıtlarıyla karşılaştırmayı hedefliyor. Muhasebeci ay bitmeden eksik kaydı görecek ve tamamlayacak.',
      who: [
        { role: 'Muhasebeci', gain: 'Eksik kaydı satır satır aramadan bulur.' },
        { role: 'Finans müdürü', gain: 'Ay sonunda hangi hesabın hazır olduğunu görür.' },
        { role: 'Şirket sahibi', gain: 'Bankadaki para ile kayıttaki paranın aynı olduğunu bilir.' },
      ],
      before: ['Muhasebeci banka listesini tabloyla tek tek karşılaştırıyor.', 'Küçük banka kesintileri gözden kaçıyor.', 'Bir düzeltmenin nedenini sonradan kimse bulamıyor.'],
      after: ['Muhasebeci yalnız uyuşmayan satırlara bakıyor.', 'Kayıtta olmayan kesinti listede ayrı görünüyor.', 'Düzeltme, belgesiyle birlikte kayıtta duruyor.'],
      flow: {
        title: 'Derya ay sonunda 15 avroluk farkı buluyor',
        story: 'Derya bir mobilya şirketinde muhasebeci. Ayın son günü banka hesabını kayıtlarla karşılaştırıyor. Bankadaki para, kayıttaki paradan 15 avro az.',
        steps: [
          { who: 'Derya', does: 'Derya ayın banka listesini sisteme ekler.', screen: { title: 'Ay sonu karşılaştırması', rows: [['Bankadaki para', '12.485 avro', 'plain'], ['Kayıttaki para', '12.500 avro', 'plain'], ['Fark', '15 avro', 'wait']] } },
          { who: 'corecore', does: 'Sistem, bankada olan ama kayıtta olmayan satırı gösterir.', screen: { title: 'Ay sonu karşılaştırması', rows: [['Bankadaki para', '12.485 avro', 'plain'], ['Kayıttaki para', '12.500 avro', 'plain'], ['Fark', '15 avro', 'wait'], ['Eksik kayıt', 'Banka ücreti', 'wait']] } },
        ],
        choice: {
          title: 'Derya 15 avroluk farkı kapatır',
          options: [
            { label: 'Banka ücretini gider olarak yazar', steps: [
              { who: 'Derya', does: 'Derya bankanın belgesini ekler ve ücreti gider olarak kaydeder.', screen: { title: 'Ay sonu karşılaştırması', rows: [['Bankadaki para', '12.485 avro', 'ok'], ['Kayıttaki para', '12.485 avro', 'ok'], ['Fark', 'Yok', 'ok'], ['Eksik kayıt', 'Yok, belge ekli', 'ok']] } },
              { who: 'Finans müdürü', does: 'Müdür farkın nedenini belgede görür ve ayı kapatır.', screen: { title: 'Ay kapanışı', rows: [['Banka hesabı', 'Hazır', 'ok'], ['Ay', 'Kapandı', 'ok']] } },
            ] },
            { label: 'Farkı satış gelirinden düşer', steps: [
              { who: 'Derya', does: 'Derya satış gelirini 15 avro azaltır. Rakamlar eşitlenir, ama neden yanlış yazılır.', screen: { title: 'Ay sonu karşılaştırması', rows: [['Bankadaki para', '12.485 avro', 'plain'], ['Kayıttaki para', '12.485 avro', 'plain'], ['Fark', 'Yok', 'plain'], ['Eksik kayıt', 'Banka ücreti hâlâ yazılmadı', 'stop']] } },
              { who: 'corecore', does: 'Satış geliri artık olduğundan az görünür. Sistem banka ücretini açık iş olarak tutar.', screen: { title: 'Ay kapanışı', rows: [['Satış geliri', '15 avro eksik', 'stop'], ['Yapılacak iş', 'Düzeltmeyi geri alın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Banka karşılaştırması', text: 'Muhasebeci banka listesini ve kayıtları yan yana görür. Sistem eşleşmeyen satırları ayırır.' },
        { title: 'Belgeli düzeltme', text: 'Düzeltme ilk kaydı silmez. Muhasebeci iki kaydı ve belgeyi birlikte açabilir.' },
        { title: 'Ay kapanışı listesi', text: 'Liste hangi hesabın hazır, hangisinin eksik olduğunu gösterir. Müdür ayı bu listeye bakarak kapatır.' },
      ],
      limits: ['Ürün bir farkın nedenine kendi başına karar vermez. Kararı muhasebeci verir.', 'Ürün, mali müşavirinizin görüşünün yerine geçmez.'],
    },
    'en-GB': {
      what: 'This product is meant to compare bank movements with the company’s accounting records. The accountant will see a missing entry before the month ends and add it.',
      who: [
        { role: 'Accountant', gain: 'Finds a missing entry without searching line by line.' },
        { role: 'Finance manager', gain: 'Sees which accounts are ready at the end of the month.' },
        { role: 'Business owner', gain: 'Knows that the money in the bank matches the records.' },
      ],
      before: ['The accountant compares the bank list with a spreadsheet line by line.', 'Small bank charges go unnoticed.', 'Nobody can find the reason for a correction later.'],
      after: ['The accountant only looks at lines that do not match.', 'A charge missing from the records stands out in the list.', 'The correction stays in the records with its document.'],
      flow: {
        title: 'Derya finds a €15 difference at the end of the month',
        story: 'Derya is an accountant at a furniture company. On the last day of the month she compares the bank account with the records. The bank holds €15 less than the records show.',
        steps: [
          { who: 'Derya', does: 'Derya adds the bank list for the month to the system.', screen: { title: 'Month-end comparison', rows: [['Money in the bank', '€12,485', 'plain'], ['Money in the records', '€12,500', 'plain'], ['Difference', '€15', 'wait']] } },
          { who: 'corecore', does: 'The system shows the bank line that is missing from the records.', screen: { title: 'Month-end comparison', rows: [['Money in the bank', '€12,485', 'plain'], ['Money in the records', '€12,500', 'plain'], ['Difference', '€15', 'wait'], ['Missing entry', 'Bank charge', 'wait']] } },
        ],
        choice: {
          title: 'Derya clears the €15 difference',
          options: [
            { label: 'Records the bank charge as an expense', steps: [
              { who: 'Derya', does: 'Derya attaches the bank’s document and records the charge as an expense.', screen: { title: 'Month-end comparison', rows: [['Money in the bank', '€12,485', 'ok'], ['Money in the records', '€12,485', 'ok'], ['Difference', 'None', 'ok'], ['Missing entry', 'None, document attached', 'ok']] } },
              { who: 'Finance manager', does: 'The manager sees the reason in the document and closes the month.', screen: { title: 'Closing the month', rows: [['Bank account', 'Ready', 'ok'], ['Month', 'Closed', 'ok']] } },
            ] },
            { label: 'Takes the difference off sales income', steps: [
              { who: 'Derya', does: 'Derya lowers sales income by €15. The figures match, but the reason is wrong.', screen: { title: 'Month-end comparison', rows: [['Money in the bank', '€12,485', 'plain'], ['Money in the records', '€12,485', 'plain'], ['Difference', 'None', 'plain'], ['Missing entry', 'Bank charge still not recorded', 'stop']] } },
              { who: 'corecore', does: 'Sales income now looks lower than it is. The system keeps the bank charge as an open task.', screen: { title: 'Closing the month', rows: [['Sales income', '€15 too low', 'stop'], ['Next task', 'Undo the correction', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bank comparison', text: 'The accountant sees the bank list and the records side by side. The system separates lines that do not match.' },
        { title: 'Corrections with a document', text: 'A correction does not delete the first entry. The accountant can open both entries and the document together.' },
        { title: 'Month-end list', text: 'The list shows which accounts are ready and which are incomplete. The manager uses it to close the month.' },
      ],
      limits: ['The product does not decide the reason for a difference on its own. The accountant decides.', 'The product does not replace the opinion of your tax adviser.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Bankumsätze mit den Buchungen des Unternehmens vergleichen. Die Buchhaltung soll fehlende Buchungen vor dem Monatsende sehen und ergänzen.',
      who: [
        { role: 'Buchhaltung', gain: 'Findet eine fehlende Buchung, ohne Zeile für Zeile zu suchen.' },
        { role: 'Finanzleitung', gain: 'Sieht am Monatsende, welche Konten fertig sind.' },
        { role: 'Inhaberin oder Inhaber', gain: 'Weiß, dass das Geld auf der Bank zu den Buchungen passt.' },
      ],
      before: ['Die Buchhaltung vergleicht die Bankliste Zeile für Zeile mit einer Tabelle.', 'Kleine Bankgebühren bleiben unbemerkt.', 'Den Grund für eine Korrektur findet später niemand mehr.'],
      after: ['Die Buchhaltung prüft nur Zeilen, die nicht zusammenpassen.', 'Eine nicht gebuchte Gebühr fällt in der Liste auf.', 'Die Korrektur bleibt mit ihrem Beleg gespeichert.'],
      flow: {
        title: 'Derya findet am Monatsende 15 Euro Unterschied',
        story: 'Derya arbeitet in der Buchhaltung eines Möbelunternehmens. Am letzten Tag des Monats vergleicht sie das Bankkonto mit den Buchungen. Auf der Bank liegen 15 Euro weniger als gebucht.',
        steps: [
          { who: 'Derya', does: 'Derya fügt die Bankliste des Monats im System hinzu.', screen: { title: 'Vergleich am Monatsende', rows: [['Geld auf der Bank', '12.485 Euro', 'plain'], ['Gebuchtes Geld', '12.500 Euro', 'plain'], ['Unterschied', '15 Euro', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt die Zeile, die in der Bankliste steht, aber nicht gebucht ist.', screen: { title: 'Vergleich am Monatsende', rows: [['Geld auf der Bank', '12.485 Euro', 'plain'], ['Gebuchtes Geld', '12.500 Euro', 'plain'], ['Unterschied', '15 Euro', 'wait'], ['Fehlende Buchung', 'Bankgebühr', 'wait']] } },
        ],
        choice: {
          title: 'Derya klärt den Unterschied von 15 Euro',
          options: [
            { label: 'Bucht die Bankgebühr als Ausgabe', steps: [
              { who: 'Derya', does: 'Derya fügt den Beleg der Bank hinzu und bucht die Gebühr als Ausgabe.', screen: { title: 'Vergleich am Monatsende', rows: [['Geld auf der Bank', '12.485 Euro', 'ok'], ['Gebuchtes Geld', '12.485 Euro', 'ok'], ['Unterschied', 'Keiner', 'ok'], ['Fehlende Buchung', 'Keine, Beleg liegt bei', 'ok']] } },
              { who: 'Finanzleitung', does: 'Die Finanzleitung sieht den Grund im Beleg und schließt den Monat ab.', screen: { title: 'Monatsabschluss', rows: [['Bankkonto', 'Fertig', 'ok'], ['Monat', 'Abgeschlossen', 'ok']] } },
            ] },
            { label: 'Zieht den Unterschied vom Umsatz ab', steps: [
              { who: 'Derya', does: 'Derya senkt den Umsatz um 15 Euro. Die Zahlen stimmen überein, aber der Grund ist falsch.', screen: { title: 'Vergleich am Monatsende', rows: [['Geld auf der Bank', '12.485 Euro', 'plain'], ['Gebuchtes Geld', '12.485 Euro', 'plain'], ['Unterschied', 'Keiner', 'plain'], ['Fehlende Buchung', 'Bankgebühr noch nicht gebucht', 'stop']] } },
              { who: 'corecore', does: 'Der Umsatz wirkt nun niedriger, als er ist. Das System führt die Bankgebühr als offene Aufgabe.', screen: { title: 'Monatsabschluss', rows: [['Umsatz', '15 Euro zu niedrig', 'stop'], ['Nächste Aufgabe', 'Korrektur zurücknehmen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Vergleich mit der Bank', text: 'Die Buchhaltung sieht Bankliste und Buchungen nebeneinander. Das System trennt Zeilen ab, die nicht zusammenpassen.' },
        { title: 'Korrektur mit Beleg', text: 'Eine Korrektur löscht die erste Buchung nicht. Die Buchhaltung kann beide Buchungen und den Beleg zusammen öffnen.' },
        { title: 'Liste für den Monatsabschluss', text: 'Die Liste zeigt, welche Konten fertig und welche unvollständig sind. Damit schließt die Finanzleitung den Monat ab.' },
      ],
      limits: ['Das Produkt legt den Grund für einen Unterschied nicht selbst fest. Das entscheidet die Buchhaltung.', 'Das Produkt ersetzt nicht den Rat Ihrer Steuerberatung.'],
    },
  },
  'accounts-payable': {
    'tr-TR': {
      what: 'Bu ürün, tedarikçiden gelen faturayı siparişle ve teslim alınan malla karşılaştırmayı hedefliyor. Şirket böylece yalnız teslim aldığı malın parasını ödeyecek.',
      who: [
        { role: 'Muhasebeci', gain: 'Faturadaki adet farkını ödeme yapmadan önce görür.' },
        { role: 'Depo sorumlusu', gain: 'Gelen adedi bir kez yazar. Muhasebe aynı bilgiyi görür.' },
        { role: 'Ödemeyi onaylayan müdür', gain: 'Sipariş, teslimat ve faturayı tek ekranda okur.' },
      ],
      before: ['Fatura e-postayla, teslim belgesi kâğıtla geliyor.', 'Muhasebeci gelen adedi depoya telefonla soruyor.', 'Şirket gelmeyen malın parasını da ödeyebiliyor.'],
      after: ['Fatura ve teslim belgesi aynı ekranda duruyor.', 'Muhasebeci deponun yazdığı adedi hemen görüyor.', 'Farklı fatura, inceleme bitene kadar ödemeye gitmiyor.'],
      flow: {
        title: 'Faturada 50 kutu var, depoya 48 kutu geldi',
        story: 'Bir kırtasiye şirketi 50 kutu kâğıt sipariş etti. Her kutu 20 avro. Tedarikçi 50 kutuluk fatura gönderdi, ama 48 kutu teslim etti.',
        steps: [
          { who: 'Depo sorumlusu', does: 'Depo sorumlusu kutuları sayar ve gelen adedi yazar.', screen: { title: 'Kâğıt siparişi', rows: [['Sipariş', '50 kutu', 'plain'], ['Teslim alınan', '48 kutu', 'ok'], ['Fatura', 'Bekleniyor', 'plain']] } },
          { who: 'corecore', does: 'Sistem faturayı teslimatla karşılaştırır ve ödemeyi bekletir.', screen: { title: 'Kâğıt siparişi', rows: [['Sipariş', '50 kutu', 'plain'], ['Teslim alınan', '48 kutu', 'ok'], ['Fatura', '50 kutu, 1.000 avro', 'stop'], ['Ödeme', 'Bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Muhasebeci iki kutuluk farkı inceler',
          options: [
            { label: 'Tedarikçiden doğru fatura ister', steps: [
              { who: 'Muhasebeci', does: 'Muhasebeci teslim belgesini gönderir ve faturanın düzeltilmesini ister.', screen: { title: 'Kâğıt siparişi', rows: [['Sipariş', '50 kutu', 'plain'], ['Teslim alınan', '48 kutu', 'ok'], ['Fatura', '48 kutu, 960 avro', 'ok'], ['Ödeme', 'Onay bekliyor', 'wait']] } },
              { who: 'Müdür', does: 'Müdür iki adedin aynı olduğunu görür ve ödemeyi onaylar.', screen: { title: 'Ödeme', rows: [['Ödenecek tutar', '960 avro', 'ok'], ['Onay', 'Verildi', 'ok']] } },
            ] },
            { label: 'Faturayı olduğu gibi onaya gönderir', steps: [
              { who: 'Muhasebeci', does: 'Muhasebeci uyarıyı geçer. Müdür de tutara bakıp onay verir.', screen: { title: 'Kâğıt siparişi', rows: [['Sipariş', '50 kutu', 'plain'], ['Teslim alınan', '48 kutu', 'plain'], ['Fatura', '50 kutu, 1.000 avro', 'stop'], ['Ödeme', 'Yapıldı', 'stop']] } },
              { who: 'corecore', does: 'Şirket gelmeyen iki kutu için 40 avro ödedi. Sistem bu farkı açık iş olarak gösterir.', screen: { title: 'Açık farklar', rows: [['Fazla ödeme', '40 avro', 'stop'], ['Yapılacak iş', 'Parayı geri isteyin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Üç belgeyi karşılaştırma', text: 'Sistem siparişi, teslim belgesini ve faturayı satır satır karşılaştırır. Farklı satır ayrı renkte görünür.' },
        { title: 'Ödemeyi bekletme', text: 'Farklı fatura ödeme listesine girmez. Bir kişi farkı inceleyince fatura yoluna devam eder.' },
        { title: 'Ayrı görevler', text: 'Farkı bir kişi inceler, ödemeyi başka bir kişi onaylar. Şirket bu görevleri kendisi dağıtır.' },
      ],
      limits: ['Ürün teslim edilen malın kalitesini bilmez. Malı depodaki kişi kontrol eder.', 'Ürün tedarikçiyle anlaşmazlığı çözmez. Görüşmeyi şirketiniz yapar.'],
    },
    'en-GB': {
      what: 'This product is meant to compare supplier invoices with the order and the goods received. The company will then pay only for goods that arrived.',
      who: [
        { role: 'Accountant', gain: 'Sees a wrong quantity on the invoice before paying.' },
        { role: 'Warehouse manager', gain: 'Enters the received quantity once. Accounting sees the same information.' },
        { role: 'Manager who approves payments', gain: 'Reads the order, delivery and invoice on one screen.' },
      ],
      before: ['The invoice comes by email and the delivery note on paper.', 'The accountant phones the warehouse to ask how much arrived.', 'The company may pay for goods that never arrived.'],
      after: ['The invoice and the delivery note are on the same screen.', 'The accountant sees the warehouse’s figure at once.', 'An invoice that differs is not paid until someone has checked it.'],
      flow: {
        title: 'The invoice says 50 boxes, but 48 boxes arrived',
        story: 'A stationery company ordered 50 boxes of paper. Each box costs €20. The supplier sent an invoice for 50 boxes but delivered 48.',
        steps: [
          { who: 'Warehouse manager', does: 'The warehouse manager counts the boxes and enters the quantity received.', screen: { title: 'Paper order', rows: [['Order', '50 boxes', 'plain'], ['Received', '48 boxes', 'ok'], ['Invoice', 'Not here yet', 'plain']] } },
          { who: 'corecore', does: 'The system compares the invoice with the delivery and holds the payment.', screen: { title: 'Paper order', rows: [['Order', '50 boxes', 'plain'], ['Received', '48 boxes', 'ok'], ['Invoice', '50 boxes, €1,000', 'stop'], ['Payment', 'On hold', 'wait']] } },
        ],
        choice: {
          title: 'The accountant checks the difference of two boxes',
          options: [
            { label: 'Asks the supplier for a correct invoice', steps: [
              { who: 'Accountant', does: 'The accountant sends the delivery note and asks for a corrected invoice.', screen: { title: 'Paper order', rows: [['Order', '50 boxes', 'plain'], ['Received', '48 boxes', 'ok'], ['Invoice', '48 boxes, €960', 'ok'], ['Payment', 'Waiting for approval', 'wait']] } },
              { who: 'Manager', does: 'The manager sees that both quantities match and approves the payment.', screen: { title: 'Payment', rows: [['Amount to pay', '€960', 'ok'], ['Approval', 'Given', 'ok']] } },
            ] },
            { label: 'Sends the invoice for approval as it is', steps: [
              { who: 'Accountant', does: 'The accountant skips the warning. The manager only looks at the amount and approves it.', screen: { title: 'Paper order', rows: [['Order', '50 boxes', 'plain'], ['Received', '48 boxes', 'plain'], ['Invoice', '50 boxes, €1,000', 'stop'], ['Payment', 'Made', 'stop']] } },
              { who: 'corecore', does: 'The company paid €40 for two missing boxes. The system shows this difference as an open task.', screen: { title: 'Open differences', rows: [['Overpayment', '€40', 'stop'], ['Next task', 'Ask for the money back', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Three documents compared', text: 'The system compares the order, delivery note and invoice line by line. A line that differs has its own colour.' },
        { title: 'Payments on hold', text: 'An invoice that differs stays off the payment list. It moves on once someone has checked the difference.' },
        { title: 'Separate duties', text: 'One person checks the difference and another approves the payment. The company assigns these duties itself.' },
      ],
      limits: ['The product does not know the quality of the goods. Someone in the warehouse checks them.', 'The product does not settle a dispute with the supplier. Your company handles that conversation.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Rechnungen von Lieferanten mit der Bestellung und der gelieferten Ware vergleichen. So soll das Unternehmen nur Ware bezahlen, die angekommen ist.',
      who: [
        { role: 'Buchhaltung', gain: 'Sieht eine falsche Menge auf der Rechnung vor der Zahlung.' },
        { role: 'Lagerleitung', gain: 'Trägt die gelieferte Menge einmal ein. Die Buchhaltung sieht dieselbe Angabe.' },
        { role: 'Leitung, die Zahlungen freigibt', gain: 'Liest Bestellung, Lieferung und Rechnung auf einem Bildschirm.' },
      ],
      before: ['Die Rechnung kommt per E-Mail, der Lieferschein auf Papier.', 'Die Buchhaltung fragt die gelieferte Menge telefonisch im Lager ab.', 'Das Unternehmen bezahlt womöglich Ware, die nie ankam.'],
      after: ['Rechnung und Lieferschein stehen auf demselben Bildschirm.', 'Die Buchhaltung sieht die Menge aus dem Lager sofort.', 'Eine abweichende Rechnung wird erst nach der Prüfung bezahlt.'],
      flow: {
        title: 'Auf der Rechnung stehen 50 Kartons, geliefert wurden 48',
        story: 'Ein Unternehmen für Bürobedarf hat 50 Kartons Papier bestellt. Ein Karton kostet 20 Euro. Der Lieferant hat 50 Kartons berechnet, aber nur 48 geliefert.',
        steps: [
          { who: 'Lagerleitung', does: 'Die Lagerleitung zählt die Kartons und trägt die gelieferte Menge ein.', screen: { title: 'Papierbestellung', rows: [['Bestellung', '50 Kartons', 'plain'], ['Geliefert', '48 Kartons', 'ok'], ['Rechnung', 'Noch nicht da', 'plain']] } },
          { who: 'corecore', does: 'Das System vergleicht die Rechnung mit der Lieferung und hält die Zahlung an.', screen: { title: 'Papierbestellung', rows: [['Bestellung', '50 Kartons', 'plain'], ['Geliefert', '48 Kartons', 'ok'], ['Rechnung', '50 Kartons, 1.000 Euro', 'stop'], ['Zahlung', 'Angehalten', 'wait']] } },
        ],
        choice: {
          title: 'Die Buchhaltung prüft den Unterschied von zwei Kartons',
          options: [
            { label: 'Bittet den Lieferanten um eine richtige Rechnung', steps: [
              { who: 'Buchhaltung', does: 'Die Buchhaltung schickt den Lieferschein und bittet um eine korrigierte Rechnung.', screen: { title: 'Papierbestellung', rows: [['Bestellung', '50 Kartons', 'plain'], ['Geliefert', '48 Kartons', 'ok'], ['Rechnung', '48 Kartons, 960 Euro', 'ok'], ['Zahlung', 'Wartet auf Freigabe', 'wait']] } },
              { who: 'Leitung', does: 'Die Leitung sieht, dass beide Mengen gleich sind, und gibt die Zahlung frei.', screen: { title: 'Zahlung', rows: [['Zu zahlen', '960 Euro', 'ok'], ['Freigabe', 'Erteilt', 'ok']] } },
            ] },
            { label: 'Gibt die Rechnung unverändert weiter', steps: [
              { who: 'Buchhaltung', does: 'Die Buchhaltung übergeht die Warnung. Die Leitung sieht nur den Betrag und gibt ihn frei.', screen: { title: 'Papierbestellung', rows: [['Bestellung', '50 Kartons', 'plain'], ['Geliefert', '48 Kartons', 'plain'], ['Rechnung', '50 Kartons, 1.000 Euro', 'stop'], ['Zahlung', 'Ausgeführt', 'stop']] } },
              { who: 'corecore', does: 'Das Unternehmen zahlte 40 Euro für zwei fehlende Kartons. Das System zeigt dies als offene Aufgabe.', screen: { title: 'Offene Unterschiede', rows: [['Zu viel gezahlt', '40 Euro', 'stop'], ['Nächste Aufgabe', 'Geld zurückfordern', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Drei Dokumente im Vergleich', text: 'Das System vergleicht Bestellung, Lieferschein und Rechnung Zeile für Zeile. Abweichende Zeilen haben eine eigene Farbe.' },
        { title: 'Zahlung anhalten', text: 'Eine abweichende Rechnung kommt nicht auf die Zahlungsliste. Nach der Prüfung geht sie weiter.' },
        { title: 'Getrennte Aufgaben', text: 'Eine Person prüft den Unterschied, eine andere gibt die Zahlung frei. Das Unternehmen verteilt diese Aufgaben selbst.' },
      ],
      limits: ['Das Produkt kennt die Qualität der Ware nicht. Das Lager prüft die Ware.', 'Das Produkt löst keinen Streit mit dem Lieferanten. Das Gespräch führt Ihr Unternehmen.'],
    },
  },
  billing: {
    'tr-TR': {
      what: 'Bu ürün, müşteriye kesilen faturaları ve gelen ödemeleri birlikte izlemeyi hedefliyor. Ekip hangi müşterinin ne kadar borcu kaldığını görecek.',
      who: [
        { role: 'Tahsilat sorumlusu', gain: 'Müşteriden yalnız kalan borcu ister.' },
        { role: 'Satış temsilcisi', gain: 'Müşteriyi aramadan önce faturanın durumunu görür.' },
        { role: 'Müşteri', gain: 'Ödediği para için yeniden hatırlatma almaz.' },
      ],
      before: ['Ekip gelen parayı banka listesinden elle arıyor.', 'Yarım ödenen fatura hâlâ ödenmemiş görünüyor.', 'Müşteri ödediği para için yeniden mesaj alıyor.'],
      after: ['Gelen para ilgili faturanın yanında görünüyor.', 'Fatura, ödenen ve kalan tutarı ayrı gösteriyor.', 'Hatırlatma yalnız kalan tutarı yazıyor.'],
      flow: {
        title: 'Bir kafe faturasının yarısından fazlasını ödüyor',
        story: 'Burak bir kahve toptancısında tahsilat sorumlusu. Bir kafeye 1.200 avroluk fatura kesildi. Kafe bugün 700 avro gönderdi.',
        steps: [
          { who: 'corecore', does: 'Sistem bankaya gelen parayı Burak’a gösterir.', screen: { title: 'Kafenin faturası', rows: [['Fatura tutarı', '1.200 avro', 'plain'], ['Ödenen', 'Kayıt yok', 'plain'], ['Kalan borç', '1.200 avro', 'wait'], ['Yeni gelen para', '700 avro', 'wait']] } },
          { who: 'Burak', does: 'Burak ödeme açıklamasını okur. Açıklamada bu faturanın numarası yazar.', screen: { title: 'Gelen para', rows: [['Gönderen', 'Kafe', 'plain'], ['Tutar', '700 avro', 'plain'], ['Fatura numarası', 'Aynı', 'ok']] } },
        ],
        choice: {
          title: 'Burak kafeye hatırlatma hazırlar',
          options: [
            { label: 'Önce parayı faturaya işler', steps: [
              { who: 'Burak', does: 'Burak gelen parayı faturaya bağlar. Sistem kalan borcu hesaplar.', screen: { title: 'Kafenin faturası', rows: [['Fatura tutarı', '1.200 avro', 'plain'], ['Ödenen', '700 avro', 'ok'], ['Kalan borç', '500 avro', 'wait'], ['Yeni gelen para', 'Faturaya işlendi', 'ok']] } },
              { who: 'Kafe sahibi', does: 'Kafe sahibi 500 avroluk hatırlatmayı alır ve kalan borcu öder.', screen: { title: 'Kafenin faturası', rows: [['Ödenen', '1.200 avro', 'ok'], ['Kalan borç', 'Yok', 'ok']] } },
            ] },
            { label: 'Hatırlatmayı hemen gönderir', steps: [
              { who: 'Burak', does: 'Burak gelen parayı faturaya işlemeden hatırlatma gönderir.', screen: { title: 'Kafenin faturası', rows: [['Fatura tutarı', '1.200 avro', 'plain'], ['Ödenen', 'Kayıt yok', 'stop'], ['Kalan borç', '1.200 avro', 'stop'], ['Yeni gelen para', '700 avro, boşta', 'wait']] } },
              { who: 'Kafe sahibi', does: 'Kafe sahibi ödediği paranın yeniden istendiğini görür ve itiraz eder.', screen: { title: 'Müşteri itirazı', rows: [['İstenen tutar', '700 avro fazla', 'stop'], ['Yapılacak iş', 'Gelen parayı faturaya işleyin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Parayı faturaya bağlama', text: 'Sistem gelen paranın hangi faturaya ait olabileceğini gösterir. Son eşleştirmeyi tahsilat sorumlusu yapar.' },
        { title: 'Kalan borç', text: 'Her faturada tutar, ödenen ve kalan ayrı yazar. Birkaç ödemeyle kapanan fatura da izlenebilir.' },
        { title: 'Hatırlatma', text: 'Hatırlatma güncel borcu kullanır. Tahsilat sorumlusu metni göndermeden önce okur.' },
      ],
      limits: ['Ürün müşterinin borcunu ödeyeceğine söz vermez.', 'Ürün ödeme süresini uzatmaya karar vermez. Bu kararı şirketiniz verir.'],
    },
    'en-GB': {
      what: 'This product is meant to track customer invoices and incoming payments together. The team will see how much each customer still owes.',
      who: [
        { role: 'Collections clerk', gain: 'Asks the customer only for the amount still owed.' },
        { role: 'Sales representative', gain: 'Sees the state of an invoice before calling the customer.' },
        { role: 'Customer', gain: 'Gets no reminder for money already paid.' },
      ],
      before: ['The team searches the bank list by hand for incoming money.', 'A partly paid invoice still looks unpaid.', 'The customer gets another message about money already paid.'],
      after: ['Incoming money appears next to its invoice.', 'The invoice shows the paid and remaining amounts separately.', 'The reminder states only the remaining amount.'],
      flow: {
        title: 'A café pays more than half of its invoice',
        story: 'Burak collects payments for a coffee wholesaler. A café received an invoice for €1,200. Today the café sent €700.',
        steps: [
          { who: 'corecore', does: 'The system shows Burak the money that reached the bank.', screen: { title: 'The café’s invoice', rows: [['Invoice amount', '€1,200', 'plain'], ['Paid', 'No entry', 'plain'], ['Still owed', '€1,200', 'wait'], ['New money received', '€700', 'wait']] } },
          { who: 'Burak', does: 'Burak reads the payment note. It contains the number of this invoice.', screen: { title: 'Money received', rows: [['Sender', 'Café', 'plain'], ['Amount', '€700', 'plain'], ['Invoice number', 'Matches', 'ok']] } },
        ],
        choice: {
          title: 'Burak prepares a reminder for the café',
          options: [
            { label: 'First adds the money to the invoice', steps: [
              { who: 'Burak', does: 'Burak links the money to the invoice. The system works out the remaining debt.', screen: { title: 'The café’s invoice', rows: [['Invoice amount', '€1,200', 'plain'], ['Paid', '€700', 'ok'], ['Still owed', '€500', 'wait'], ['New money received', 'Added to the invoice', 'ok']] } },
              { who: 'Café owner', does: 'The café owner gets a reminder for €500 and pays the rest.', screen: { title: 'The café’s invoice', rows: [['Paid', '€1,200', 'ok'], ['Still owed', 'Nothing', 'ok']] } },
            ] },
            { label: 'Sends the reminder straight away', steps: [
              { who: 'Burak', does: 'Burak sends the reminder without adding the money to the invoice.', screen: { title: 'The café’s invoice', rows: [['Invoice amount', '€1,200', 'plain'], ['Paid', 'No entry', 'stop'], ['Still owed', '€1,200', 'stop'], ['New money received', '€700, not linked', 'wait']] } },
              { who: 'Café owner', does: 'The café owner sees a request for money already paid and complains.', screen: { title: 'Customer complaint', rows: [['Amount requested', '€700 too much', 'stop'], ['Next task', 'Add the money to the invoice', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Money linked to invoices', text: 'The system suggests which invoice the incoming money may belong to. The collections clerk makes the final match.' },
        { title: 'Remaining debt', text: 'Each invoice shows the total, paid and remaining amounts. You can also follow invoices paid in several parts.' },
        { title: 'Reminders', text: 'A reminder uses the current debt. The collections clerk reads the text before sending it.' },
      ],
      limits: ['The product does not promise that a customer will pay.', 'The product does not decide to give a customer more time. Your company makes that decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Rechnungen an Kunden und eingehende Zahlungen zusammen verfolgen. Das Team soll sehen, wie viel jeder Kunde noch schuldet.',
      who: [
        { role: 'Zuständige Person für Zahlungseingänge', gain: 'Fordert vom Kunden nur den offenen Betrag.' },
        { role: 'Vertrieb', gain: 'Sieht den Stand der Rechnung vor dem Anruf beim Kunden.' },
        { role: 'Kunde', gain: 'Bekommt keine Erinnerung für bereits gezahltes Geld.' },
      ],
      before: ['Das Team sucht eingehendes Geld von Hand in der Bankliste.', 'Eine teilweise bezahlte Rechnung wirkt noch unbezahlt.', 'Der Kunde wird an Geld erinnert, das er schon gezahlt hat.'],
      after: ['Eingehendes Geld steht neben der passenden Rechnung.', 'Die Rechnung zeigt gezahlten und offenen Betrag getrennt.', 'Die Erinnerung nennt nur den offenen Betrag.'],
      flow: {
        title: 'Ein Café zahlt mehr als die Hälfte seiner Rechnung',
        story: 'Burak betreut die Zahlungseingänge eines Kaffeegroßhändlers. Ein Café bekam eine Rechnung über 1.200 Euro. Heute hat das Café 700 Euro überwiesen.',
        steps: [
          { who: 'corecore', does: 'Das System zeigt Burak das Geld, das auf der Bank eingegangen ist.', screen: { title: 'Rechnung des Cafés', rows: [['Rechnungsbetrag', '1.200 Euro', 'plain'], ['Gezahlt', 'Kein Eintrag', 'plain'], ['Noch offen', '1.200 Euro', 'wait'], ['Neuer Geldeingang', '700 Euro', 'wait']] } },
          { who: 'Burak', does: 'Burak liest den Text der Überweisung. Darin steht die Nummer dieser Rechnung.', screen: { title: 'Geldeingang', rows: [['Absender', 'Café', 'plain'], ['Betrag', '700 Euro', 'plain'], ['Rechnungsnummer', 'Stimmt überein', 'ok']] } },
        ],
        choice: {
          title: 'Burak bereitet eine Erinnerung für das Café vor',
          options: [
            { label: 'Ordnet das Geld zuerst der Rechnung zu', steps: [
              { who: 'Burak', does: 'Burak verbindet das Geld mit der Rechnung. Das System berechnet den offenen Betrag.', screen: { title: 'Rechnung des Cafés', rows: [['Rechnungsbetrag', '1.200 Euro', 'plain'], ['Gezahlt', '700 Euro', 'ok'], ['Noch offen', '500 Euro', 'wait'], ['Neuer Geldeingang', 'Der Rechnung zugeordnet', 'ok']] } },
              { who: 'Inhaber des Cafés', does: 'Der Inhaber bekommt eine Erinnerung über 500 Euro und zahlt den Rest.', screen: { title: 'Rechnung des Cafés', rows: [['Gezahlt', '1.200 Euro', 'ok'], ['Noch offen', 'Nichts', 'ok']] } },
            ] },
            { label: 'Verschickt die Erinnerung sofort', steps: [
              { who: 'Burak', does: 'Burak verschickt die Erinnerung, ohne das Geld zuzuordnen.', screen: { title: 'Rechnung des Cafés', rows: [['Rechnungsbetrag', '1.200 Euro', 'plain'], ['Gezahlt', 'Kein Eintrag', 'stop'], ['Noch offen', '1.200 Euro', 'stop'], ['Neuer Geldeingang', '700 Euro, nicht zugeordnet', 'wait']] } },
              { who: 'Inhaber des Cafés', does: 'Der Inhaber soll bereits gezahltes Geld noch einmal zahlen und beschwert sich.', screen: { title: 'Beschwerde des Kunden', rows: [['Geforderter Betrag', '700 Euro zu viel', 'stop'], ['Nächste Aufgabe', 'Geld der Rechnung zuordnen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Geld und Rechnung verbinden', text: 'Das System zeigt, zu welcher Rechnung ein Geldeingang gehören könnte. Die zuständige Person ordnet ihn zu.' },
        { title: 'Offener Betrag', text: 'Jede Rechnung zeigt Summe, gezahlten und offenen Betrag. Auch Zahlungen in mehreren Teilen bleiben nachvollziehbar.' },
        { title: 'Erinnerung', text: 'Die Erinnerung nutzt den aktuellen offenen Betrag. Die zuständige Person liest den Text vor dem Versand.' },
      ],
      limits: ['Das Produkt verspricht nicht, dass ein Kunde zahlt.', 'Das Produkt gewährt keinen Zahlungsaufschub. Das entscheidet Ihr Unternehmen.'],
    },
  },
  erp: {
    'tr-TR': {
      what: 'Bu ürün, siparişi, depoyu, satın almayı ve üretimi tek plana bağlamayı hedefliyor. Ekip, üretime ne zaman başlayabileceğini eldeki malzemeye bakarak görecek.',
      who: [
        { role: 'Üretim planlamacısı', gain: 'Malzemesi eksik olan işi başlamadan önce görür.' },
        { role: 'Satın alma sorumlusu', gain: 'Hangi parçadan kaç adet alacağını bilir.' },
        { role: 'Satış temsilcisi', gain: 'Müşteriye malzemeye uygun bir teslim günü söyler.' },
      ],
      before: ['Satış, depo ve üretim ayrı tablolar tutuyor.', 'Eksik parça üretim başladıktan sonra ortaya çıkıyor.', 'Satış ekibi teslim gününü tahmin ederek söylüyor.'],
      after: ['Üç ekip aynı siparişi aynı ekranda görüyor.', 'Sistem eksik parçayı üretimden önce gösteriyor.', 'Satış ekibi teslim gününü üretim planından okuyor.'],
      flow: {
        title: 'Atölye 40 masa yapacak, ama ayaklar yetmiyor',
        story: 'Bir müşteri 40 masa sipariş etti. Her masa için 4 ayak gerekiyor. Depoda 100 ayak var.',
        steps: [
          { who: 'Satış temsilcisi', does: 'Satış temsilcisi siparişi sisteme yazar.', screen: { title: 'Masa siparişi', rows: [['Sipariş', '40 masa', 'ok'], ['Gereken ayak', '160 adet', 'plain'], ['Depodaki ayak', '100 adet', 'plain']] } },
          { who: 'corecore', does: 'Sistem eksik parçayı hesaplar ve satın alma ekibine bildirir.', screen: { title: 'Masa siparişi', rows: [['Gereken ayak', '160 adet', 'plain'], ['Depodaki ayak', '100 adet', 'plain'], ['Eksik ayak', '60 adet', 'stop'], ['Üretim', 'Gün seçilmedi', 'wait']] } },
          { who: 'Satın alma sorumlusu', does: 'Satın alma sorumlusu eksik ayakları sipariş eder. Ayaklar perşembe günü gelecek.', screen: { title: 'Masa siparişi', rows: [['Gereken ayak', '160 adet', 'plain'], ['Depodaki ayak', '100 adet', 'plain'], ['Eksik ayak', '60 adet, perşembe geliyor', 'wait'], ['Üretim', 'Gün seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Planlamacı üretim gününü seçer',
          options: [
            { label: 'Üretimi cuma gününe koyar', steps: [
              { who: 'Planlamacı', does: 'Planlamacı ayakların geleceği günü bekler. Atölye cuma günü bütün malzemeyle başlar.', screen: { title: 'Masa siparişi', rows: [['Gereken ayak', '160 adet', 'plain'], ['Depodaki ayak', '160 adet', 'ok'], ['Eksik ayak', 'Yok', 'ok'], ['Üretim', 'Cuma başlıyor', 'ok']] } },
              { who: 'Satış temsilcisi', does: 'Satış temsilcisi planı görür ve müşteriye teslim gününü söyler.', screen: { title: 'Müşteri bilgisi', rows: [['Yapılacak masa', '40', 'ok'], ['Teslim günü', 'Müşteriye söylendi', 'ok']] } },
            ] },
            { label: 'Üretimi hemen başlatır', steps: [
              { who: 'Planlamacı', does: 'Planlamacı pazartesi günü başlar. Atölye 25 masadan sonra durur, çünkü ayak biter.', screen: { title: 'Masa siparişi', rows: [['Gereken ayak', '160 adet', 'plain'], ['Depodaki ayak', 'Bitti', 'stop'], ['Eksik ayak', '60 adet, perşembe geliyor', 'wait'], ['Üretim', 'Durdu', 'stop']] } },
              { who: 'corecore', does: 'Sistem yarım kalan işi gösterir. Kalan 15 masa yeni ayakları bekler.', screen: { title: 'Atölye', rows: [['Biten masa', '25', 'plain'], ['Bekleyen masa', '15', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Malzeme hesabı', text: 'Sistem siparişe göre gereken parçayı hesaplar. Sonra bu sayıyı depodaki miktarla karşılaştırır.' },
        { title: 'Ortak sipariş ekranı', text: 'Satış, depo, satın alma ve üretim aynı siparişe bakar. Bir ekibin değişikliğini diğerleri de görür.' },
        { title: 'Üretim planı', text: 'Planlamacı üretim gününü malzemenin geleceği günle birlikte seçer. Eksik malzemeli iş planda uyarıyla durur.' },
        { title: 'Yarım teslimat', text: 'Tedarikçi malın bir kısmını gönderebilir. Sistem kalan miktarı siparişte açık tutar.' },
      ],
      limits: ['Ürün tedarikçinin zamanında geleceğine söz vermez. Yalnız bildirilen günü gösterir.', 'Ürün hangi siparişin önce yapılacağına karar vermez. Bu kararı planlamacı verir.'],
    },
    'en-GB': {
      what: 'This product is meant to join orders, stock, purchasing and production in one plan. The team will see from the available material when production can start.',
      who: [
        { role: 'Production planner', gain: 'Sees a job with missing material before it starts.' },
        { role: 'Purchasing manager', gain: 'Knows which part to buy and how many.' },
        { role: 'Sales representative', gain: 'Gives the customer a delivery day that fits the material.' },
      ],
      before: ['Sales, warehouse and production keep separate spreadsheets.', 'A missing part comes to light after production has started.', 'The sales team guesses the delivery day.'],
      after: ['Three teams see the same order on the same screen.', 'The system shows a missing part before production.', 'The sales team reads the delivery day from the production plan.'],
      flow: {
        title: 'The workshop has to make 40 tables but lacks legs',
        story: 'A customer ordered 40 tables. Each table needs 4 legs. There are 100 legs in the warehouse.',
        steps: [
          { who: 'Sales representative', does: 'The sales representative enters the order in the system.', screen: { title: 'Table order', rows: [['Order', '40 tables', 'ok'], ['Legs needed', '160', 'plain'], ['Legs in stock', '100', 'plain']] } },
          { who: 'corecore', does: 'The system works out the missing parts and tells the purchasing team.', screen: { title: 'Table order', rows: [['Legs needed', '160', 'plain'], ['Legs in stock', '100', 'plain'], ['Legs missing', '60', 'stop'], ['Production', 'No day chosen', 'wait']] } },
          { who: 'Purchasing manager', does: 'The purchasing manager orders the missing legs. They will arrive on Thursday.', screen: { title: 'Table order', rows: [['Legs needed', '160', 'plain'], ['Legs in stock', '100', 'plain'], ['Legs missing', '60, arriving on Thursday', 'wait'], ['Production', 'No day chosen', 'wait']] } },
        ],
        choice: {
          title: 'The planner chooses the production day',
          options: [
            { label: 'Plans production for Friday', steps: [
              { who: 'Planner', does: 'The planner waits for the legs. On Friday the workshop starts with all the material.', screen: { title: 'Table order', rows: [['Legs needed', '160', 'plain'], ['Legs in stock', '160', 'ok'], ['Legs missing', 'None', 'ok'], ['Production', 'Starts on Friday', 'ok']] } },
              { who: 'Sales representative', does: 'The sales representative sees the plan and tells the customer the delivery day.', screen: { title: 'Customer information', rows: [['Tables to make', '40', 'ok'], ['Delivery day', 'Given to the customer', 'ok']] } },
            ] },
            { label: 'Starts production straight away', steps: [
              { who: 'Planner', does: 'The planner starts on Monday. The workshop stops after 25 tables because the legs run out.', screen: { title: 'Table order', rows: [['Legs needed', '160', 'plain'], ['Legs in stock', 'Used up', 'stop'], ['Legs missing', '60, arriving on Thursday', 'wait'], ['Production', 'Stopped', 'stop']] } },
              { who: 'corecore', does: 'The system shows the unfinished job. The other 15 tables wait for new legs.', screen: { title: 'Workshop', rows: [['Tables finished', '25', 'plain'], ['Tables waiting', '15', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Material calculation', text: 'The system works out the parts an order needs. It then compares this number with the stock.' },
        { title: 'Shared order screen', text: 'Sales, warehouse, purchasing and production look at the same order. Each team sees the others’ changes.' },
        { title: 'Production plan', text: 'The planner sees the arrival day of the material when choosing a production day. Jobs with missing material carry a warning.' },
        { title: 'Part deliveries', text: 'A supplier may send only part of the goods. The system keeps the rest open on the order.' },
      ],
      limits: ['The product does not promise that a supplier will be on time. It only shows the announced day.', 'The product does not decide which order comes first. The planner makes that decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Aufträge, Lager, Einkauf und Produktion in einem Plan verbinden. Das Team soll am vorhandenen Material sehen, wann die Produktion beginnen kann.',
      who: [
        { role: 'Produktionsplanung', gain: 'Sieht vor dem Start, für welchen Auftrag Material fehlt.' },
        { role: 'Einkauf', gain: 'Weiß, welches Teil in welcher Menge zu bestellen ist.' },
        { role: 'Vertrieb', gain: 'Nennt dem Kunden einen Liefertag, der zum Material passt.' },
      ],
      before: ['Vertrieb, Lager und Produktion führen getrennte Tabellen.', 'Ein fehlendes Teil fällt erst nach dem Produktionsstart auf.', 'Der Vertrieb schätzt den Liefertag.'],
      after: ['Drei Teams sehen denselben Auftrag auf demselben Bildschirm.', 'Das System zeigt ein fehlendes Teil vor der Produktion.', 'Der Vertrieb liest den Liefertag im Produktionsplan ab.'],
      flow: {
        title: 'Die Werkstatt soll 40 Tische bauen, aber Tischbeine fehlen',
        story: 'Ein Kunde hat 40 Tische bestellt. Jeder Tisch braucht 4 Beine. Im Lager liegen 100 Beine.',
        steps: [
          { who: 'Vertrieb', does: 'Der Vertrieb trägt den Auftrag im System ein.', screen: { title: 'Auftrag über Tische', rows: [['Auftrag', '40 Tische', 'ok'], ['Benötigte Beine', '160 Stück', 'plain'], ['Beine im Lager', '100 Stück', 'plain']] } },
          { who: 'corecore', does: 'Das System berechnet die fehlenden Teile und informiert den Einkauf.', screen: { title: 'Auftrag über Tische', rows: [['Benötigte Beine', '160 Stück', 'plain'], ['Beine im Lager', '100 Stück', 'plain'], ['Fehlende Beine', '60 Stück', 'stop'], ['Produktion', 'Kein Tag gewählt', 'wait']] } },
          { who: 'Einkauf', does: 'Der Einkauf bestellt die fehlenden Beine. Sie kommen am Donnerstag.', screen: { title: 'Auftrag über Tische', rows: [['Benötigte Beine', '160 Stück', 'plain'], ['Beine im Lager', '100 Stück', 'plain'], ['Fehlende Beine', '60 Stück, kommen am Donnerstag', 'wait'], ['Produktion', 'Kein Tag gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Die Planung wählt den Produktionstag',
          options: [
            { label: 'Plant die Produktion für Freitag', steps: [
              { who: 'Planung', does: 'Die Planung wartet auf die Beine. Am Freitag beginnt die Werkstatt mit dem ganzen Material.', screen: { title: 'Auftrag über Tische', rows: [['Benötigte Beine', '160 Stück', 'plain'], ['Beine im Lager', '160 Stück', 'ok'], ['Fehlende Beine', 'Keine', 'ok'], ['Produktion', 'Beginnt am Freitag', 'ok']] } },
              { who: 'Vertrieb', does: 'Der Vertrieb sieht den Plan und nennt dem Kunden den Liefertag.', screen: { title: 'Kundeninformation', rows: [['Zu bauende Tische', '40', 'ok'], ['Liefertag', 'Dem Kunden genannt', 'ok']] } },
            ] },
            { label: 'Beginnt sofort mit der Produktion', steps: [
              { who: 'Planung', does: 'Die Planung beginnt am Montag. Nach 25 Tischen steht die Werkstatt, weil die Beine fehlen.', screen: { title: 'Auftrag über Tische', rows: [['Benötigte Beine', '160 Stück', 'plain'], ['Beine im Lager', 'Aufgebraucht', 'stop'], ['Fehlende Beine', '60 Stück, kommen am Donnerstag', 'wait'], ['Produktion', 'Angehalten', 'stop']] } },
              { who: 'corecore', does: 'Das System zeigt die unfertige Arbeit. Die übrigen 15 Tische warten auf neue Beine.', screen: { title: 'Werkstatt', rows: [['Fertige Tische', '25', 'plain'], ['Wartende Tische', '15', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Materialberechnung', text: 'Das System berechnet die Teile, die ein Auftrag braucht. Danach vergleicht es die Zahl mit dem Lager.' },
        { title: 'Gemeinsamer Auftrag', text: 'Vertrieb, Lager, Einkauf und Produktion sehen denselben Auftrag. Jedes Team sieht die Änderungen der anderen.' },
        { title: 'Produktionsplan', text: 'Die Planung sieht bei der Wahl des Tages, wann das Material kommt. Aufträge ohne Material tragen eine Warnung.' },
        { title: 'Teillieferung', text: 'Ein Lieferant kann nur einen Teil der Ware schicken. Das System hält den Rest in der Bestellung offen.' },
      ],
      limits: ['Das Produkt verspricht keine pünktliche Lieferung. Es zeigt nur den gemeldeten Tag.', 'Das Produkt entscheidet nicht, welcher Auftrag zuerst kommt. Das entscheidet die Planung.'],
    },
  },
  expenses: {
    'tr-TR': {
      what: 'Bu ürün, çalışanın iş için cebinden harcadığı parayı geri almasını kolaylaştırmayı hedefliyor. Çalışan fişini ekleyecek, yöneticisi de harcamayı onaylayacak.',
      who: [
        { role: 'Çalışan', gain: 'Fişi telefonla ekler ve parasının durumunu görür.' },
        { role: 'Yönetici', gain: 'Her tutarı kendi fişiyle birlikte inceler.' },
        { role: 'Muhasebeci', gain: 'Onaylanan tutarı yeniden yazmadan ödemeye hazırlar.' },
      ],
      before: ['Çalışan fişleri cebinde saklıyor ve bazılarını kaybediyor.', 'Yönetici kişisel harcamayı iş harcamasından zor ayırıyor.', 'Çalışan parasını ne zaman alacağını bilmiyor.'],
      after: ['Çalışan fişin fotoğrafını aynı gün ekliyor.', 'Kişisel harcama ayrı satırda duruyor.', 'Çalışan formun onayda mı, ödemede mi olduğunu görüyor.'],
      flow: {
        title: 'Ece iş gezisinin masrafını geri istiyor',
        story: 'Ece bir müşteriye gitti ve otelde kaldı. Otel faturası 240 avro tuttu. Bunun 30 avrosu, Ece’nin odada izlediği filmin ücretiydi.',
        steps: [
          { who: 'Ece', does: 'Ece otel faturasının ve 45 avroluk taksi fişinin fotoğrafını çeker.', screen: { title: 'Ece’nin masraf formu', rows: [['Otel', '240 avro', 'plain'], ['Taksi', '45 avro', 'plain'], ['Belgeler', 'İkisi de ekli', 'ok']] } },
          { who: 'corecore', does: 'Sistem otel faturasının satırlarını ayırır ve filmi Ece’ye gösterir.', screen: { title: 'Ece’nin masraf formu', rows: [['Konaklama', '210 avro', 'ok'], ['Film', '30 avro, kontrol edin', 'wait'], ['Taksi', '45 avro', 'ok'], ['Form', 'Gönderilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Ece formu yöneticisine gönderir',
          options: [
            { label: 'Filmi kişisel harcama olarak ayırır', steps: [
              { who: 'Ece', does: 'Ece filmi formdan düşer. Yalnız konaklama ve taksi parasını ister.', screen: { title: 'Ece’nin masraf formu', rows: [['Konaklama', '210 avro', 'ok'], ['Film', 'Kişisel, istenmedi', 'ok'], ['Taksi', '45 avro', 'ok'], ['Form', '255 avro, onay bekliyor', 'wait']] } },
              { who: 'Yönetici', does: 'Yönetici iki belgeyi görür ve formu onaylar. Muhasebe ödemeyi hazırlar.', screen: { title: 'Ece’nin masraf formu', rows: [['Geri ödenecek', '255 avro', 'ok'], ['Onay', 'Verildi', 'ok']] } },
            ] },
            { label: 'Faturanın tamamını ister', steps: [
              { who: 'Ece', does: 'Ece uyarıyı okumaz ve bütün tutarı gönderir.', screen: { title: 'Ece’nin masraf formu', rows: [['Konaklama', '210 avro', 'ok'], ['Film', '30 avro, istendi', 'stop'], ['Taksi', '45 avro', 'ok'], ['Form', '285 avro, onay bekliyor', 'wait']] } },
              { who: 'Yönetici', does: 'Yönetici filmi görür ve formu geri gönderir. Ece’nin parası gecikir.', screen: { title: 'Ece’nin masraf formu', rows: [['Geri ödenecek', 'Belli değil', 'wait'], ['Onay', 'Geri gönderildi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Fişi telefonla ekleme', text: 'Çalışan fişin fotoğrafını çeker. Fotoğraf, tutarla birlikte forma girer.' },
        { title: 'Aynı fiş uyarısı', text: 'Aynı fiş iki forma eklenirse sistem iki kaydı yan yana gösterir. Yönetici tarihi, tutarı ve satıcıyı karşılaştırır.' },
        { title: 'Formun yolu', text: 'Form gönderildi, onaylandı veya ödendi diye görünür. Çalışan bunun için kimseyi aramaz.' },
      ],
      limits: ['Ürün hangi harcamanın geri ödeneceğine karar vermez. Bu kuralı şirketiniz koyar.', 'Ürün kaybolan bir fişin yerine yenisini üretmez.'],
    },
    'en-GB': {
      what: 'This product is meant to help employees get back money they spent on work. The employee will add the receipt and the manager will approve the cost.',
      who: [
        { role: 'Employee', gain: 'Adds a receipt by phone and sees what happens to the claim.' },
        { role: 'Manager', gain: 'Checks each amount together with its receipt.' },
        { role: 'Accountant', gain: 'Prepares the approved amount for payment without typing it again.' },
      ],
      before: ['The employee keeps receipts in a pocket and loses some.', 'The manager struggles to separate private costs from work costs.', 'The employee does not know when the money will come.'],
      after: ['The employee adds a photo of the receipt on the same day.', 'A private cost has its own line.', 'The employee sees whether the claim is being approved or paid.'],
      flow: {
        title: 'Ece claims the costs of a work trip',
        story: 'Ece visited a customer and stayed at a hotel. The hotel bill was €240. Of this, €30 was for a film Ece watched in the room.',
        steps: [
          { who: 'Ece', does: 'Ece takes photos of the hotel bill and a taxi receipt for €45.', screen: { title: 'Ece’s expense claim', rows: [['Hotel', '€240', 'plain'], ['Taxi', '€45', 'plain'], ['Documents', 'Both attached', 'ok']] } },
          { who: 'corecore', does: 'The system splits the hotel bill into lines and points out the film to Ece.', screen: { title: 'Ece’s expense claim', rows: [['Room', '€210', 'ok'], ['Film', '€30, please check', 'wait'], ['Taxi', '€45', 'ok'], ['Claim', 'Not sent', 'wait']] } },
        ],
        choice: {
          title: 'Ece sends the claim to the manager',
          options: [
            { label: 'Marks the film as a private cost', steps: [
              { who: 'Ece', does: 'Ece takes the film off the claim. She asks only for the room and the taxi.', screen: { title: 'Ece’s expense claim', rows: [['Room', '€210', 'ok'], ['Film', 'Private, not claimed', 'ok'], ['Taxi', '€45', 'ok'], ['Claim', '€255, waiting for approval', 'wait']] } },
              { who: 'Manager', does: 'The manager sees both documents and approves the claim. Accounting prepares the payment.', screen: { title: 'Ece’s expense claim', rows: [['To be paid back', '€255', 'ok'], ['Approval', 'Given', 'ok']] } },
            ] },
            { label: 'Claims the whole bill', steps: [
              { who: 'Ece', does: 'Ece does not read the note and sends the whole amount.', screen: { title: 'Ece’s expense claim', rows: [['Room', '€210', 'ok'], ['Film', '€30, claimed', 'stop'], ['Taxi', '€45', 'ok'], ['Claim', '€285, waiting for approval', 'wait']] } },
              { who: 'Manager', does: 'The manager sees the film and sends the claim back. Ece’s money is delayed.', screen: { title: 'Ece’s expense claim', rows: [['To be paid back', 'Not known yet', 'wait'], ['Approval', 'Sent back', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Receipts by phone', text: 'The employee takes a photo of the receipt. The photo goes into the claim together with the amount.' },
        { title: 'Same receipt warning', text: 'If one receipt is in two claims, the system shows both. The manager compares the date, amount and seller.' },
        { title: 'Progress of the claim', text: 'The claim is shown as sent, approved or paid. The employee does not need to call anyone about it.' },
      ],
      limits: ['The product does not decide which costs are paid back. Your company makes that rule.', 'The product does not create a replacement for a lost receipt.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Beschäftigte Geld zurückbekommen, das sie für die Arbeit ausgegeben haben. Sie sollen den Beleg hinzufügen, und die Führungskraft soll die Ausgabe freigeben.',
      who: [
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Fügt den Beleg per Telefon hinzu und sieht den Stand der Abrechnung.' },
        { role: 'Führungskraft', gain: 'Prüft jeden Betrag zusammen mit dem Beleg.' },
        { role: 'Buchhaltung', gain: 'Bereitet den freigegebenen Betrag ohne neues Abtippen zur Zahlung vor.' },
      ],
      before: ['Beschäftigte sammeln Belege in der Tasche und verlieren einige.', 'Die Führungskraft kann private und berufliche Ausgaben schwer trennen.', 'Beschäftigte wissen nicht, wann sie ihr Geld bekommen.'],
      after: ['Beschäftigte fügen das Foto des Belegs am selben Tag hinzu.', 'Eine private Ausgabe steht in einer eigenen Zeile.', 'Beschäftigte sehen, ob die Abrechnung geprüft oder bezahlt wird.'],
      flow: {
        title: 'Ece rechnet eine Dienstreise ab',
        story: 'Ece besuchte einen Kunden und übernachtete im Hotel. Die Hotelrechnung betrug 240 Euro. Davon waren 30 Euro für einen Film, den Ece im Zimmer sah.',
        steps: [
          { who: 'Ece', does: 'Ece fotografiert die Hotelrechnung und einen Taxibeleg über 45 Euro.', screen: { title: 'Eces Abrechnung', rows: [['Hotel', '240 Euro', 'plain'], ['Taxi', '45 Euro', 'plain'], ['Belege', 'Beide hinzugefügt', 'ok']] } },
          { who: 'corecore', does: 'Das System teilt die Hotelrechnung in Zeilen und weist Ece auf den Film hin.', screen: { title: 'Eces Abrechnung', rows: [['Zimmer', '210 Euro', 'ok'], ['Film', '30 Euro, bitte prüfen', 'wait'], ['Taxi', '45 Euro', 'ok'], ['Abrechnung', 'Nicht gesendet', 'wait']] } },
        ],
        choice: {
          title: 'Ece schickt die Abrechnung an die Führungskraft',
          options: [
            { label: 'Kennzeichnet den Film als private Ausgabe', steps: [
              { who: 'Ece', does: 'Ece nimmt den Film heraus. Sie rechnet nur Zimmer und Taxi ab.', screen: { title: 'Eces Abrechnung', rows: [['Zimmer', '210 Euro', 'ok'], ['Film', 'Privat, nicht abgerechnet', 'ok'], ['Taxi', '45 Euro', 'ok'], ['Abrechnung', '255 Euro, wartet auf Freigabe', 'wait']] } },
              { who: 'Führungskraft', does: 'Die Führungskraft sieht beide Belege und gibt die Abrechnung frei. Die Buchhaltung bereitet die Zahlung vor.', screen: { title: 'Eces Abrechnung', rows: [['Wird erstattet', '255 Euro', 'ok'], ['Freigabe', 'Erteilt', 'ok']] } },
            ] },
            { label: 'Rechnet die ganze Rechnung ab', steps: [
              { who: 'Ece', does: 'Ece liest den Hinweis nicht und sendet den ganzen Betrag.', screen: { title: 'Eces Abrechnung', rows: [['Zimmer', '210 Euro', 'ok'], ['Film', '30 Euro, abgerechnet', 'stop'], ['Taxi', '45 Euro', 'ok'], ['Abrechnung', '285 Euro, wartet auf Freigabe', 'wait']] } },
              { who: 'Führungskraft', does: 'Die Führungskraft sieht den Film und schickt die Abrechnung zurück. Ece bekommt ihr Geld später.', screen: { title: 'Eces Abrechnung', rows: [['Wird erstattet', 'Noch nicht bekannt', 'wait'], ['Freigabe', 'Zurückgeschickt', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Belege per Telefon', text: 'Beschäftigte fotografieren den Beleg. Das Foto kommt zusammen mit dem Betrag in die Abrechnung.' },
        { title: 'Warnung bei doppeltem Beleg', text: 'Steht ein Beleg in zwei Abrechnungen, zeigt das System beide. Die Führungskraft vergleicht Datum, Betrag und Verkäufer.' },
        { title: 'Stand der Abrechnung', text: 'Die Abrechnung erscheint als gesendet, freigegeben oder bezahlt. Beschäftigte müssen dafür niemanden anrufen.' },
      ],
      limits: ['Das Produkt entscheidet nicht, welche Ausgaben erstattet werden. Diese Regel legt Ihr Unternehmen fest.', 'Das Produkt erstellt keinen Ersatz für einen verlorenen Beleg.'],
    },
  },
  'governance-risk-compliance': {
    'tr-TR': {
      what: 'Bu ürün, şirketin kendi kurallarını ve bu kurallar için yapılan kontrolleri bir araya getirmeyi hedefliyor. Her kontrolün sorumlusu ve belgesi aynı yerde duracak.',
      who: [
        { role: 'Uyum sorumlusu', gain: 'Belgesi eksik olan kuralları tek listede görür.' },
        { role: 'Bölüm sorumlusu', gain: 'Hangi kontrolü hangi güne kadar yapacağını bilir.' },
        { role: 'Genel müdür', gain: 'Şirket kurallarının uygulanıp uygulanmadığını görür.' },
      ],
      before: ['Kurallar bir dosyada, kontroller başka bir dosyada duruyor.', 'Uyum sorumlusu belgeleri e-postayla tek tek istiyor.', 'Eski bir belge yeni kontrol için kullanılabiliyor.'],
      after: ['Her kuralın altında kendi kontrolü duruyor.', 'Bölüm sorumlusu belgeyi doğrudan kontrole ekliyor.', 'Belgenin hangi döneme ait olduğu açıkça görünüyor.'],
      flow: {
        title: 'Aslı depodaki kapı kartlarını kontrol ediyor',
        story: 'Şirketin kuralına göre her bölüm, kapı kartlarını üç ayda bir kontrol eder. Aslı depodan sorumlu. Uyum sorumlusu Mert ondan nisan ile haziran arasının belgesini bekliyor.',
        steps: [
          { who: 'corecore', does: 'Sistem, Aslı’ya kuralı ve yapacağı kontrolü gösterir.', screen: { title: 'Kapı kartı kontrolü', rows: [['Dönem', 'Nisan ile haziran arası', 'plain'], ['Sorumlu', 'Aslı, depo', 'plain'], ['Belge', 'Bekleniyor', 'wait']] } },
          { who: 'Aslı', does: 'Aslı bir kart listesi ekler. Yanlışlıkla mart ayının listesini seçer.', screen: { title: 'Kapı kartı kontrolü', rows: [['Dönem', 'Nisan ile haziran arası', 'plain'], ['Sorumlu', 'Aslı, depo', 'plain'], ['Belge', 'Mart ayının listesi', 'wait'], ['Kontrol', 'Mert’i bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Mert belgeyi inceler',
          options: [
            { label: 'Doğru dönemin listesini ister', steps: [
              { who: 'Mert', does: 'Mert belgeyi geri gönderir. Aslı haziran listesini ekler ve kartları kontrol eder.', screen: { title: 'Kapı kartı kontrolü', rows: [['Dönem', 'Nisan ile haziran arası', 'plain'], ['Sorumlu', 'Aslı, depo', 'plain'], ['Belge', 'Haziran ayının listesi', 'ok'], ['Kontrol', 'Tamamlandı', 'ok']] } },
              { who: 'corecore', does: 'Aslı kontrolde işten ayrılmış iki kişinin kartını kapattı. Sistem sonucu kuralın altına yazar.', screen: { title: 'Kapı kartı kuralı', rows: [['Kapatılan kart', '2', 'ok'], ['Deponun durumu', 'Kurala uyuyor', 'ok']] } },
            ] },
            { label: 'Belgeyi tarihine bakmadan kabul eder', steps: [
              { who: 'Mert', does: 'Mert belgenin eklendiğini görür ve kontrolü tamamlandı sayar.', screen: { title: 'Kapı kartı kontrolü', rows: [['Dönem', 'Nisan ile haziran arası', 'plain'], ['Sorumlu', 'Aslı, depo', 'plain'], ['Belge', 'Mart ayının listesi', 'stop'], ['Kontrol', 'Tamamlandı sayıldı', 'stop']] } },
              { who: 'corecore', does: 'İşten ayrılan iki kişinin kartı hâlâ açık. Sistem belge ile dönemin uyuşmadığını gösterir.', screen: { title: 'Kapı kartı kuralı', rows: [['Açık kalan kart', '2', 'stop'], ['Yapılacak iş', 'Haziran listesini isteyin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kural ve kontrol birlikte', text: 'Her kuralın altında yapılacak kontroller görünür. Kural değişince yenilenecek kontroller listelenir.' },
        { title: 'Sorumlu kişi', text: 'Her kontrolün bir sorumlusu ve son günü vardır. Sorumlu değişirse eski belgeler kontrolde kalır.' },
        { title: 'Dönemi belli belge', text: 'Belge, ait olduğu dönemle kaydedilir. Başka döneme ait belge uyarıyla görünür.' },
      ],
      limits: ['Ürün hangi yasanın şirketinizi bağladığını söylemez. Bunu hukuk danışmanınıza sorun.', 'Ürün kontrolü sizin yerinize yapmaz. Kontrolü bölüm sorumlusu yapar.'],
    },
    'en-GB': {
      what: 'This product is meant to connect the company’s own rules with the checks for them. Each check will have its responsible person and document in one place.',
      who: [
        { role: 'Compliance manager', gain: 'Sees in one list which rule lacks a document.' },
        { role: 'Department lead', gain: 'Knows which check is due and by which day.' },
        { role: 'Managing director', gain: 'Sees whether the company follows its own rules.' },
      ],
      before: ['The rules are in one file and the checks in another.', 'The compliance manager asks for each document by email.', 'An old document can be used for a new check.'],
      after: ['Each rule has its own check below it.', 'The department lead adds the document directly to the check.', 'It is clear which period a document covers.'],
      flow: {
        title: 'Aslı checks the door cards in the warehouse',
        story: 'A company rule says that every department checks its door cards every three months. Aslı is responsible for the warehouse. Compliance manager Mert is waiting for the document for April to June.',
        steps: [
          { who: 'corecore', does: 'The system shows Aslı the rule and the check to be done.', screen: { title: 'Door card check', rows: [['Period', 'April to June', 'plain'], ['Responsible', 'Aslı, warehouse', 'plain'], ['Document', 'Not here yet', 'wait']] } },
          { who: 'Aslı', does: 'Aslı adds a list of cards. By mistake it is the list for March.', screen: { title: 'Door card check', rows: [['Period', 'April to June', 'plain'], ['Responsible', 'Aslı, warehouse', 'plain'], ['Document', 'List for March', 'wait'], ['Check', 'Waiting for Mert', 'wait']] } },
        ],
        choice: {
          title: 'Mert looks at the document',
          options: [
            { label: 'Asks for the list from the right period', steps: [
              { who: 'Mert', does: 'Mert sends the document back. Aslı adds the June list and checks the cards.', screen: { title: 'Door card check', rows: [['Period', 'April to June', 'plain'], ['Responsible', 'Aslı, warehouse', 'plain'], ['Document', 'List for June', 'ok'], ['Check', 'Done', 'ok']] } },
              { who: 'corecore', does: 'Aslı closed the cards of two people who had left. The system records this below the rule.', screen: { title: 'Door card rule', rows: [['Cards closed', '2', 'ok'], ['Warehouse', 'Follows the rule', 'ok']] } },
            ] },
            { label: 'Accepts the document without checking its date', steps: [
              { who: 'Mert', does: 'Mert sees that a document is attached and marks the check as done.', screen: { title: 'Door card check', rows: [['Period', 'April to June', 'plain'], ['Responsible', 'Aslı, warehouse', 'plain'], ['Document', 'List for March', 'stop'], ['Check', 'Marked as done', 'stop']] } },
              { who: 'corecore', does: 'Two people who left still have open cards. The system shows that document and period differ.', screen: { title: 'Door card rule', rows: [['Cards still open', '2', 'stop'], ['Next task', 'Ask for the June list', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Rules and checks together', text: 'The checks to be done appear below each rule. When a rule changes, the checks to repeat are listed.' },
        { title: 'A responsible person', text: 'Each check has a responsible person and a last day. If that person changes, earlier documents stay with the check.' },
        { title: 'Documents with a period', text: 'A document is saved with the period it covers. A document from another period carries a warning.' },
      ],
      limits: ['The product does not say which laws apply to your company. Please ask your legal adviser.', 'The product does not do the check for you. The department lead does it.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die eigenen Regeln des Unternehmens und die Kontrollen dazu zusammenführen. Zu jeder Kontrolle sollen die zuständige Person und der Nachweis an einer Stelle stehen.',
      who: [
        { role: 'Compliance-Team', gain: 'Sieht in einer Liste, für welche Regel ein Nachweis fehlt.' },
        { role: 'Abteilungsleitung', gain: 'Weiß, welche Kontrolle bis zu welchem Tag fällig ist.' },
        { role: 'Geschäftsführung', gain: 'Sieht, ob das Unternehmen seine Regeln einhält.' },
      ],
      before: ['Die Regeln stehen in einer Datei, die Kontrollen in einer anderen.', 'Das Compliance-Team fordert jeden Nachweis einzeln per E-Mail an.', 'Ein alter Nachweis kann für eine neue Kontrolle dienen.'],
      after: ['Unter jeder Regel steht die passende Kontrolle.', 'Die Abteilungsleitung fügt den Nachweis direkt zur Kontrolle hinzu.', 'Es ist klar, für welchen Zeitraum ein Nachweis gilt.'],
      flow: {
        title: 'Aslı kontrolliert die Türkarten im Lager',
        story: 'Nach einer Regel des Unternehmens prüft jede Abteilung alle drei Monate ihre Türkarten. Aslı ist für das Lager zuständig. Mert vom Compliance-Team wartet auf den Nachweis für April bis Juni.',
        steps: [
          { who: 'corecore', does: 'Das System zeigt Aslı die Regel und die fällige Kontrolle.', screen: { title: 'Kontrolle der Türkarten', rows: [['Zeitraum', 'April bis Juni', 'plain'], ['Zuständig', 'Aslı, Lager', 'plain'], ['Nachweis', 'Noch nicht da', 'wait']] } },
          { who: 'Aslı', does: 'Aslı fügt eine Kartenliste hinzu. Versehentlich ist es die Liste vom März.', screen: { title: 'Kontrolle der Türkarten', rows: [['Zeitraum', 'April bis Juni', 'plain'], ['Zuständig', 'Aslı, Lager', 'plain'], ['Nachweis', 'Liste vom März', 'wait'], ['Kontrolle', 'Wartet auf Mert', 'wait']] } },
        ],
        choice: {
          title: 'Mert sieht sich den Nachweis an',
          options: [
            { label: 'Fordert die Liste aus dem richtigen Zeitraum an', steps: [
              { who: 'Mert', does: 'Mert schickt den Nachweis zurück. Aslı fügt die Liste vom Juni hinzu und prüft die Karten.', screen: { title: 'Kontrolle der Türkarten', rows: [['Zeitraum', 'April bis Juni', 'plain'], ['Zuständig', 'Aslı, Lager', 'plain'], ['Nachweis', 'Liste vom Juni', 'ok'], ['Kontrolle', 'Erledigt', 'ok']] } },
              { who: 'corecore', does: 'Aslı sperrte die Karten von zwei ausgeschiedenen Personen. Das System hält das unter der Regel fest.', screen: { title: 'Regel für Türkarten', rows: [['Gesperrte Karten', '2', 'ok'], ['Lager', 'Hält die Regel ein', 'ok']] } },
            ] },
            { label: 'Nimmt den Nachweis an, ohne das Datum zu prüfen', steps: [
              { who: 'Mert', does: 'Mert sieht einen Nachweis und kennzeichnet die Kontrolle als erledigt.', screen: { title: 'Kontrolle der Türkarten', rows: [['Zeitraum', 'April bis Juni', 'plain'], ['Zuständig', 'Aslı, Lager', 'plain'], ['Nachweis', 'Liste vom März', 'stop'], ['Kontrolle', 'Als erledigt gekennzeichnet', 'stop']] } },
              { who: 'corecore', does: 'Zwei ausgeschiedene Personen haben noch offene Karten. Das System zeigt, dass Nachweis und Zeitraum nicht zusammenpassen.', screen: { title: 'Regel für Türkarten', rows: [['Noch offene Karten', '2', 'stop'], ['Nächste Aufgabe', 'Liste vom Juni anfordern', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Regel und Kontrolle zusammen', text: 'Unter jeder Regel stehen die fälligen Kontrollen. Ändert sich eine Regel, listet das System die zu wiederholenden Kontrollen auf.' },
        { title: 'Zuständige Person', text: 'Jede Kontrolle hat eine zuständige Person und einen letzten Tag. Wechselt die Person, bleiben frühere Nachweise bei der Kontrolle.' },
        { title: 'Nachweis mit Zeitraum', text: 'Ein Nachweis wird mit seinem Zeitraum gespeichert. Nachweise aus einem anderen Zeitraum tragen eine Warnung.' },
      ],
      limits: ['Das Produkt sagt nicht, welche Gesetze für Ihr Unternehmen gelten. Fragen Sie dazu Ihre Rechtsberatung.', 'Das Produkt führt die Kontrolle nicht für Sie durch. Das macht die Abteilungsleitung.'],
    },
  },
  legal: {
    'tr-TR': {
      what: 'Bu ürün, hukuk ekibinin yazışmalarını, taslaklarını ve son günlerini tek dosyada toplamayı hedefliyor. Ekip hangi yanıtın ne zaman gideceğini bu dosyada görecek.',
      who: [
        { role: 'Avukat', gain: 'Dosyanın bütün yazışmalarını tek yerde okur.' },
        { role: 'Taslağı okuyan hukukçu', gain: 'Hangi maddenin neden değiştiğini görür.' },
        { role: 'Hukuk müdürü', gain: 'Son günü yaklaşan dosyaları listede görür.' },
      ],
      before: ['Mektuplar ve e-postalar farklı klasörlerde duruyor.', 'Son gün yalnız bir kişinin ajandasında yazıyor.', 'Kimse maddeyi kimin değiştirdiğini bulamıyor.'],
      after: ['Bütün yazışmalar aynı dosyada duruyor.', 'Son günü dosyaya bakan herkes görüyor.', 'Değişen maddenin yanında kişi ve neden yazıyor.'],
      flow: {
        title: 'Zeynep tedarikçinin mektubuna yanıt hazırlıyor',
        story: 'Bir tedarikçi, sözleşmedeki teslim gününe itiraz etti. Mektubunda yanıt için 10 gün verdi. Avukat Zeynep yanıtı yazacak, meslektaşı Can okuyacak.',
        steps: [
          { who: 'Zeynep', does: 'Zeynep mektubu dosyaya ekler ve 10 günlük süreyi yazar.', screen: { title: 'Tedarikçi dosyası', rows: [['Yazışmalar', 'Mektup eklendi', 'ok'], ['Son yanıt günü', '10. gün', 'wait'], ['Yanıt taslağı', 'Başlamadı', 'plain']] } },
          { who: 'Zeynep', does: 'Zeynep 4. gün taslağı bitirir. Teslim maddesinin yanına değişikliğin nedenini yazar.', screen: { title: 'Tedarikçi dosyası', rows: [['Yazışmalar', 'Mektup ve sözleşme', 'ok'], ['Son yanıt günü', '10. gün', 'wait'], ['Yanıt taslağı', 'Hazır', 'ok'], ['Can’ın incelemesi', 'Gün seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Zeynep inceleme gününü seçer',
          options: [
            { label: 'İncelemeyi 6. güne koyar', steps: [
              { who: 'Can', does: 'Can taslağı 6. gün okur ve bir düzeltme ister. Düzeltme için dört gün kalır.', screen: { title: 'Tedarikçi dosyası', rows: [['Yazışmalar', 'Mektup ve sözleşme', 'ok'], ['Son yanıt günü', '10. gün', 'plain'], ['Yanıt taslağı', 'Düzeltiliyor', 'wait'], ['Can’ın incelemesi', '6. gün yapıldı', 'ok']] } },
              { who: 'Zeynep', does: 'Zeynep düzeltmeyi yapar ve yanıtı 8. gün gönderir.', screen: { title: 'Tedarikçi dosyası', rows: [['Yanıt', '8. gün gönderildi', 'ok'], ['Kalan süre', 'İki gün', 'ok']] } },
            ] },
            { label: 'İncelemeyi son güne bırakır', steps: [
              { who: 'Can', does: 'Can taslağı 10. gün okur ve bir düzeltme ister.', screen: { title: 'Tedarikçi dosyası', rows: [['Yazışmalar', 'Mektup ve sözleşme', 'ok'], ['Son yanıt günü', '10. gün, bugün', 'stop'], ['Yanıt taslağı', 'Düzeltme gerekiyor', 'stop'], ['Can’ın incelemesi', '10. gün yapıldı', 'plain']] } },
              { who: 'corecore', does: 'Düzeltme o gün bitmez. Sistem dosyayı süresi geçenler listesine alır.', screen: { title: 'Süresi geçen dosyalar', rows: [['Yanıt', 'Gönderilmedi', 'stop'], ['Yapılacak iş', 'Hukuk müdürüne haber verin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek hukuk dosyası', text: 'Mektup, sözleşme ve taslak aynı dosyada durur. Dosyayı yalnız yetkili hukuk ekibi açabilir.' },
        { title: 'Son gün listesi', text: 'Ekip, yanıt ve inceleme günlerini tek listede görür. Günü yaklaşan dosya listenin başına geçer.' },
        { title: 'Madde değişiklikleri', text: 'Sistem bir maddeyi kimin değiştirdiğini kaydeder. Değişikliği öneren kişi nedenini de yazar.' },
      ],
      limits: ['Ürün hukuki görüş vermez ve yasal süreyi kendi başına hesaplamaz. Süreyi avukatınız belirler.', 'Ürün yanıtı kendiliğinden göndermez. Son metni avukat onaylar.'],
    },
    'en-GB': {
      what: 'This product is meant to keep the legal team’s letters, drafts and deadlines together. Each case will have one file that shows which reply is due and when.',
      who: [
        { role: 'Lawyer', gain: 'Reads all letters and emails of a case in one place.' },
        { role: 'Lawyer who reviews the draft', gain: 'Sees which clause changed and why.' },
        { role: 'Head of legal', gain: 'Sees in a list which cases are close to their last day.' },
      ],
      before: ['Letters and emails are in different folders.', 'The last day is only in one person’s diary.', 'Nobody can find out who changed a clause.'],
      after: ['All letters and emails are in the same file.', 'Everyone working on the case sees the last day.', 'The person and the reason appear next to a changed clause.'],
      flow: {
        title: 'Zeynep prepares a reply to a supplier’s letter',
        story: 'A supplier objected to the delivery day in the contract. The letter asks for a reply within 10 days. Lawyer Zeynep will write the reply and a colleague, Can, will review it.',
        steps: [
          { who: 'Zeynep', does: 'Zeynep adds the letter to the file and enters the 10 days.', screen: { title: 'Supplier case', rows: [['Letters', 'Letter added', 'ok'], ['Last day to reply', 'Day 10', 'wait'], ['Draft reply', 'Not started', 'plain']] } },
          { who: 'Zeynep', does: 'Zeynep finishes the draft on day 4. A note explains the change to the delivery clause.', screen: { title: 'Supplier case', rows: [['Letters', 'Letter and contract', 'ok'], ['Last day to reply', 'Day 10', 'wait'], ['Draft reply', 'Ready', 'ok'], ['Can’s review', 'No day chosen', 'wait']] } },
        ],
        choice: {
          title: 'Zeynep chooses the day for the review',
          options: [
            { label: 'Plans the review for day 6', steps: [
              { who: 'Can', does: 'Can reads the draft on day 6 and asks for a correction. Four days remain for it.', screen: { title: 'Supplier case', rows: [['Letters', 'Letter and contract', 'ok'], ['Last day to reply', 'Day 10', 'plain'], ['Draft reply', 'Being corrected', 'wait'], ['Can’s review', 'Done on day 6', 'ok']] } },
              { who: 'Zeynep', does: 'Zeynep makes the correction and sends the reply on day 8.', screen: { title: 'Supplier case', rows: [['Reply', 'Sent on day 8', 'ok'], ['Time left', 'Two days', 'ok']] } },
            ] },
            { label: 'Leaves the review until the last day', steps: [
              { who: 'Can', does: 'Can reads the draft on day 10 and asks for a correction.', screen: { title: 'Supplier case', rows: [['Letters', 'Letter and contract', 'ok'], ['Last day to reply', 'Day 10, today', 'stop'], ['Draft reply', 'Needs a correction', 'stop'], ['Can’s review', 'Done on day 10', 'plain']] } },
              { who: 'corecore', does: 'The correction is not finished that day. The system moves the case to the overdue list.', screen: { title: 'Overdue cases', rows: [['Reply', 'Not sent', 'stop'], ['Next task', 'Tell the head of legal', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One file per case', text: 'The letter, contract and draft are in the same file. Only authorised members of the legal team can open it.' },
        { title: 'List of last days', text: 'The team sees reply and review days in one list. Cases close to their last day move to the top.' },
        { title: 'Changes to clauses', text: 'The system records who changed a clause. The person who suggests the change also gives the reason.' },
      ],
      limits: ['The product gives no legal advice and does not calculate legal deadlines itself. Your lawyer sets the deadline.', 'The product does not send a reply on its own. A lawyer approves the final text.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Schreiben, Entwürfe und Fristen der Rechtsabteilung in einer Akte sammeln. Das Team soll dort sehen, welche Antwort wann hinausgehen muss.',
      who: [
        { role: 'Anwältin oder Anwalt', gain: 'Liest alle Schreiben eines Falls an einer Stelle.' },
        { role: 'Person, die den Entwurf prüft', gain: 'Sieht, welche Klausel sich aus welchem Grund geändert hat.' },
        { role: 'Leitung der Rechtsabteilung', gain: 'Sieht in einer Liste, welche Fälle bald ihren letzten Tag erreichen.' },
      ],
      before: ['Briefe und E-Mails liegen in verschiedenen Ordnern.', 'Der letzte Tag steht nur im Kalender einer Person.', 'Niemand findet heraus, wer eine Klausel geändert hat.'],
      after: ['Alle Schreiben liegen in derselben Akte.', 'Alle Beteiligten am Fall sehen den letzten Tag.', 'Neben einer geänderten Klausel stehen Person und Grund.'],
      flow: {
        title: 'Zeynep bereitet die Antwort an einen Lieferanten vor',
        story: 'Ein Lieferant widerspricht dem Liefertag im Vertrag. Er bittet in seinem Brief um Antwort innerhalb von 10 Tagen. Anwältin Zeynep schreibt die Antwort, und Can aus dem Team prüft sie.',
        steps: [
          { who: 'Zeynep', does: 'Zeynep legt den Brief in die Akte und trägt die 10 Tage ein.', screen: { title: 'Akte zum Lieferanten', rows: [['Schreiben', 'Brief hinzugefügt', 'ok'], ['Letzter Antworttag', 'Tag 10', 'wait'], ['Entwurf der Antwort', 'Nicht begonnen', 'plain']] } },
          { who: 'Zeynep', does: 'Zeynep beendet den Entwurf an Tag 4. Eine Notiz begründet die Änderung der Lieferklausel.', screen: { title: 'Akte zum Lieferanten', rows: [['Schreiben', 'Brief und Vertrag', 'ok'], ['Letzter Antworttag', 'Tag 10', 'wait'], ['Entwurf der Antwort', 'Fertig', 'ok'], ['Prüfung durch Can', 'Kein Tag gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Zeynep wählt den Tag für die Prüfung',
          options: [
            { label: 'Plant die Prüfung für Tag 6', steps: [
              { who: 'Can', does: 'Can liest den Entwurf an Tag 6 und wünscht eine Korrektur. Dafür bleiben vier Tage.', screen: { title: 'Akte zum Lieferanten', rows: [['Schreiben', 'Brief und Vertrag', 'ok'], ['Letzter Antworttag', 'Tag 10', 'plain'], ['Entwurf der Antwort', 'Wird korrigiert', 'wait'], ['Prüfung durch Can', 'An Tag 6 erledigt', 'ok']] } },
              { who: 'Zeynep', does: 'Zeynep korrigiert den Entwurf und verschickt die Antwort an Tag 8.', screen: { title: 'Akte zum Lieferanten', rows: [['Antwort', 'An Tag 8 verschickt', 'ok'], ['Verbleibende Zeit', 'Zwei Tage', 'ok']] } },
            ] },
            { label: 'Lässt die Prüfung bis zum letzten Tag liegen', steps: [
              { who: 'Can', does: 'Can liest den Entwurf an Tag 10 und wünscht eine Korrektur.', screen: { title: 'Akte zum Lieferanten', rows: [['Schreiben', 'Brief und Vertrag', 'ok'], ['Letzter Antworttag', 'Tag 10, heute', 'stop'], ['Entwurf der Antwort', 'Braucht eine Korrektur', 'stop'], ['Prüfung durch Can', 'An Tag 10 erledigt', 'plain']] } },
              { who: 'corecore', does: 'Die Korrektur wird an diesem Tag nicht fertig. Das System setzt den Fall auf die Liste überfälliger Fälle.', screen: { title: 'Überfällige Fälle', rows: [['Antwort', 'Nicht verschickt', 'stop'], ['Nächste Aufgabe', 'Leitung der Rechtsabteilung informieren', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eine Akte je Fall', text: 'Brief, Vertrag und Entwurf liegen in derselben Akte. Nur berechtigte Personen der Rechtsabteilung können sie öffnen.' },
        { title: 'Liste der letzten Tage', text: 'Das Team sieht Antworttage und Prüftage in einer Liste. Fälle kurz vor dem letzten Tag stehen oben.' },
        { title: 'Änderungen an Klauseln', text: 'Das System hält fest, wer eine Klausel geändert hat. Wer die Änderung vorschlägt, nennt auch den Grund.' },
      ],
      limits: ['Das Produkt gibt keinen Rechtsrat und berechnet gesetzliche Fristen nicht selbst. Die Frist bestimmt Ihre Rechtsberatung.', 'Das Produkt verschickt keine Antwort von selbst. Den endgültigen Text gibt eine Anwältin oder ein Anwalt frei.'],
    },
  },
  'payment-gateways': {
    'tr-TR': {
      what: 'Bu ürün, internet mağazasını kartla ödemeyi alan kuruluşa bağlamayı hedefliyor. Mağaza, paranın gerçekten alınıp alınmadığını siparişin yanında görecek.',
      who: [
        { role: 'Mağaza çalışanı', gain: 'Ödemesi belli olmayan siparişi hemen ayırır.' },
        { role: 'Müşteri', gain: 'Aynı sipariş için iki kez ödeme yapmaz.' },
        { role: 'Muhasebeci', gain: 'Her siparişin yanında tek bir ödeme görür.' },
      ],
      before: ['Bağlantı kesilince ödemenin sonucu bilinmiyor.', 'Çalışan başka bir siteye girip ödemeyi arıyor.', 'Müşteri aynı siparişi ikinci kez ödeyebiliyor.'],
      after: ['Sonucu belli olmayan ödeme ayrı renkte görünüyor.', 'Çalışan ödeme kuruluşunun yanıtını siparişte okuyor.', 'Aynı ödeme iki kez bildirilirse tek kayıt kalıyor.'],
      flow: {
        title: 'Kerem öderken internet bağlantısı kesiliyor',
        story: 'Kerem bir internet mağazasından 80 avroluk ayakkabı alıyor. Kart bilgilerini onayladığı anda bağlantı kesiliyor. Ekranda ödemenin sonucu görünmüyor.',
        steps: [
          { who: 'Kerem', does: 'Kerem mağazaya yazar ve siparişini sorar.', screen: { title: 'Kerem’in siparişi', rows: [['Sipariş tutarı', '80 avro', 'plain'], ['Ödeme', 'Sonuç belli değil', 'wait'], ['Gönderim', 'Başlamadı', 'plain']] } },
          { who: 'corecore', does: 'Sistem siparişi bekletir ve ödemenin işlem numarasını gösterir.', screen: { title: 'Kerem’in siparişi', rows: [['Sipariş tutarı', '80 avro', 'plain'], ['İşlem numarası', 'Kayıtlı', 'ok'], ['Ödeme', 'Sonuç belli değil', 'wait'], ['Gönderim', 'Bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Mağaza çalışanı Kerem’e yanıt verir',
          options: [
            { label: 'Önce ödeme kuruluşunun kaydına bakar', steps: [
              { who: 'Mağaza çalışanı', does: 'Çalışan işlem numarasıyla sonucu sorar. Ödeme kuruluşu parayı aldığını bildirir.', screen: { title: 'Kerem’in siparişi', rows: [['Sipariş tutarı', '80 avro', 'plain'], ['İşlem numarası', 'Aynı', 'ok'], ['Ödeme', '80 avro alındı', 'ok'], ['Gönderim', 'Hazırlanıyor', 'ok']] } },
              { who: 'Kerem', does: 'Kerem siparişinin onaylandığını okur ve yeniden ödeme yapmaz.', screen: { title: 'Kerem’in ekranı', rows: [['Sipariş', 'Onaylandı', 'ok'], ['Karttan çekilen', '80 avro', 'ok']] } },
            ] },
            { label: 'Kerem’den yeniden ödemesini ister', steps: [
              { who: 'Kerem', does: 'Kerem ikinci kez öder. İlk ödeme de alındığı için karttan iki kez para çekilir.', screen: { title: 'Kerem’in siparişi', rows: [['Sipariş tutarı', '80 avro', 'plain'], ['İşlem numarası', 'İki ayrı numara', 'stop'], ['Ödeme', '160 avro alındı', 'stop'], ['Gönderim', 'Hazırlanıyor', 'plain']] } },
              { who: 'corecore', does: 'Sistem bir siparişte iki ödeme olduğunu gösterir. Mağaza 80 avroyu geri gönderir.', screen: { title: 'Çift ödeme', rows: [['Fazla alınan', '80 avro', 'stop'], ['Yapılacak iş', 'Parayı karta geri gönderin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Siparişte ödeme durumu', text: 'Her siparişte ödeme alındı, alınmadı veya belli değil diye yazar. Belli olmayan ödeme, siparişi bekletir.' },
        { title: 'İşlem numarası', text: 'İşlem numarası her ödemeyi diğerlerinden ayırır. Aynı numara yeniden gelirse sistem ikinci kayıt açmaz.' },
        { title: 'Para iadesi takibi', text: 'Mağaza iade isteğini siparişten başlatır. İadenin durumu aynı ekranda görünür.' },
      ],
      limits: ['Ürün banka değildir ve parayı saklamaz. Parayı, anlaşmalı ödeme kuruluşu alır.', 'Ürün reddedilen bir kartı onaylatamaz. Bu kararı kartı veren banka verir.'],
    },
    'en-GB': {
      what: 'This product is meant to connect online shops with the provider that takes card payments. The shop will see next to each order whether the money was really taken.',
      who: [
        { role: 'Shop employee', gain: 'Spots an order with an unclear payment at once.' },
        { role: 'Customer', gain: 'Does not pay twice for the same order.' },
        { role: 'Accountant', gain: 'Sees a single payment next to each order.' },
      ],
      before: ['When the connection drops, nobody knows the payment result.', 'The employee opens another website to look for the payment.', 'The customer may pay for the same order twice.'],
      after: ['A payment with an unclear result has its own colour.', 'The employee reads the payment provider’s answer on the order.', 'If one payment is reported twice, only one entry remains.'],
      flow: {
        title: 'The internet connection drops while Kerem is paying',
        story: 'Kerem is buying shoes for €80 from an online shop. The connection drops just as he confirms his card details. The screen does not show the payment result.',
        steps: [
          { who: 'Kerem', does: 'Kerem writes to the shop and asks about the order.', screen: { title: 'Kerem’s order', rows: [['Order amount', '€80', 'plain'], ['Payment', 'Result unclear', 'wait'], ['Delivery', 'Not started', 'plain']] } },
          { who: 'corecore', does: 'The system holds the order and shows the payment’s transaction number.', screen: { title: 'Kerem’s order', rows: [['Order amount', '€80', 'plain'], ['Transaction number', 'Recorded', 'ok'], ['Payment', 'Result unclear', 'wait'], ['Delivery', 'On hold', 'wait']] } },
        ],
        choice: {
          title: 'The shop employee answers Kerem',
          options: [
            { label: 'First checks the payment provider’s record', steps: [
              { who: 'Shop employee', does: 'The employee asks for the result with the transaction number. The provider confirms the payment.', screen: { title: 'Kerem’s order', rows: [['Order amount', '€80', 'plain'], ['Transaction number', 'Matches', 'ok'], ['Payment', '€80 received', 'ok'], ['Delivery', 'Being prepared', 'ok']] } },
              { who: 'Kerem', does: 'Kerem reads that the order is confirmed and does not pay again.', screen: { title: 'Kerem’s screen', rows: [['Order', 'Confirmed', 'ok'], ['Taken from the card', '€80', 'ok']] } },
            ] },
            { label: 'Asks Kerem to pay again', steps: [
              { who: 'Kerem', does: 'Kerem pays again. The first payment also went through, so the card is charged twice.', screen: { title: 'Kerem’s order', rows: [['Order amount', '€80', 'plain'], ['Transaction number', 'Two different numbers', 'stop'], ['Payment', '€160 received', 'stop'], ['Delivery', 'Being prepared', 'plain']] } },
              { who: 'corecore', does: 'The system shows two payments for one order. The shop sends back €80.', screen: { title: 'Double payment', rows: [['Taken in excess', '€80', 'stop'], ['Next task', 'Return the money to the card', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Payment status on the order', text: 'Each order shows whether the payment is received, refused or unclear. An unclear payment holds the order.' },
        { title: 'Transaction number', text: 'A transaction number tells each payment apart from the others. If the same number arrives again, no second entry is made.' },
        { title: 'Refund tracking', text: 'The shop starts a refund request from the order. The state of the refund appears on the same screen.' },
      ],
      limits: ['The product is not a bank and does not hold money. The contracted payment provider takes the money.', 'The product cannot get a refused card accepted. The bank that issued the card decides.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll einen Onlineshop mit dem Zahlungsanbieter verbinden, der Kartenzahlungen annimmt. Der Shop soll neben jeder Bestellung sehen, ob das Geld wirklich eingezogen wurde.',
      who: [
        { role: 'Team im Shop', gain: 'Erkennt eine Bestellung mit unklarer Zahlung sofort.' },
        { role: 'Kundin oder Kunde', gain: 'Zahlt nicht zweimal für dieselbe Bestellung.' },
        { role: 'Buchhaltung', gain: 'Sieht neben jeder Bestellung eine einzige Zahlung.' },
      ],
      before: ['Bricht die Verbindung ab, kennt niemand das Ergebnis der Zahlung.', 'Das Team sucht die Zahlung auf einer anderen Website.', 'Der Kunde kann dieselbe Bestellung zweimal bezahlen.'],
      after: ['Eine Zahlung mit unklarem Ergebnis hat eine eigene Farbe.', 'Das Team liest die Antwort des Zahlungsanbieters in der Bestellung.', 'Wird eine Zahlung zweimal gemeldet, bleibt nur ein Eintrag.'],
      flow: {
        title: 'Beim Bezahlen bricht Kerems Internetverbindung ab',
        story: 'Kerem kauft in einem Onlineshop Schuhe für 80 Euro. Als er seine Kartendaten bestätigt, bricht die Verbindung ab. Der Bildschirm zeigt kein Ergebnis der Zahlung.',
        steps: [
          { who: 'Kerem', does: 'Kerem schreibt dem Shop und fragt nach der Bestellung.', screen: { title: 'Kerems Bestellung', rows: [['Bestellbetrag', '80 Euro', 'plain'], ['Zahlung', 'Ergebnis unklar', 'wait'], ['Versand', 'Nicht begonnen', 'plain']] } },
          { who: 'corecore', does: 'Das System hält die Bestellung an und zeigt die Vorgangsnummer der Zahlung.', screen: { title: 'Kerems Bestellung', rows: [['Bestellbetrag', '80 Euro', 'plain'], ['Vorgangsnummer', 'Gespeichert', 'ok'], ['Zahlung', 'Ergebnis unklar', 'wait'], ['Versand', 'Angehalten', 'wait']] } },
        ],
        choice: {
          title: 'Das Team im Shop antwortet Kerem',
          options: [
            { label: 'Prüft zuerst den Eintrag beim Zahlungsanbieter', steps: [
              { who: 'Team im Shop', does: 'Das Team fragt das Ergebnis mit der Vorgangsnummer ab. Der Anbieter bestätigt die Zahlung.', screen: { title: 'Kerems Bestellung', rows: [['Bestellbetrag', '80 Euro', 'plain'], ['Vorgangsnummer', 'Stimmt überein', 'ok'], ['Zahlung', '80 Euro erhalten', 'ok'], ['Versand', 'Wird vorbereitet', 'ok']] } },
              { who: 'Kerem', does: 'Kerem liest, dass die Bestellung bestätigt ist, und zahlt nicht noch einmal.', screen: { title: 'Kerems Bildschirm', rows: [['Bestellung', 'Bestätigt', 'ok'], ['Von der Karte abgebucht', '80 Euro', 'ok']] } },
            ] },
            { label: 'Bittet Kerem, noch einmal zu zahlen', steps: [
              { who: 'Kerem', does: 'Kerem zahlt noch einmal. Auch die erste Zahlung war erfolgreich, daher wird doppelt abgebucht.', screen: { title: 'Kerems Bestellung', rows: [['Bestellbetrag', '80 Euro', 'plain'], ['Vorgangsnummer', 'Zwei verschiedene Nummern', 'stop'], ['Zahlung', '160 Euro erhalten', 'stop'], ['Versand', 'Wird vorbereitet', 'plain']] } },
              { who: 'corecore', does: 'Das System zeigt zwei Zahlungen für eine Bestellung. Der Shop schickt 80 Euro zurück.', screen: { title: 'Doppelte Zahlung', rows: [['Zu viel erhalten', '80 Euro', 'stop'], ['Nächste Aufgabe', 'Geld auf die Karte zurückschicken', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Zahlungsstand in der Bestellung', text: 'Jede Bestellung zeigt, ob die Zahlung erhalten, abgelehnt oder unklar ist. Eine unklare Zahlung hält die Bestellung an.' },
        { title: 'Vorgangsnummer', text: 'Die Vorgangsnummer unterscheidet jede Zahlung von den anderen. Kommt dieselbe Nummer wieder, entsteht kein zweiter Eintrag.' },
        { title: 'Rückzahlung verfolgen', text: 'Der Shop startet eine Rückzahlung aus der Bestellung. Ihr Stand erscheint auf demselben Bildschirm.' },
      ],
      limits: ['Das Produkt ist keine Bank und verwahrt kein Geld. Das Geld nimmt der beauftragte Zahlungsanbieter an.', 'Das Produkt kann eine abgelehnte Karte nicht freischalten. Das entscheidet die Bank, die sie ausgegeben hat.'],
    },
  },
  'risk-audit': {
    'tr-TR': {
      what: 'Bu ürün, işi durdurabilecek tehlikeleri listelemeyi ve hangisinin önce inceleneceğini göstermeyi hedefliyor. Denetçi bulduğu sorunu düzelene kadar aynı yerde izleyecek.',
      who: [
        { role: 'İç denetçi', gain: 'Hangi konuyu önce inceleyeceğini görür.' },
        { role: 'Bölüm müdürü', gain: 'Düzeltmesi gereken sorunu ve son günü bilir.' },
        { role: 'Yönetim kurulu', gain: 'Büyük tehlikeleri tek sayfada okur.' },
      ],
      before: ['Tehlike listesi yılda bir kez yazılıyor, sonra unutuluyor.', 'Denetçi kolay konuyla başlıyor, büyük tehlike bekliyor.', 'Bulunan sorunun düzelip düzelmediğini kimse izlemiyor.'],
      after: ['Tehlikeler, puanlarıyla güncel bir listede duruyor.', 'Denetim planı en yüksek puanla başlıyor.', 'Sorun, denetçi yeniden bakana kadar açık kalıyor.'],
      flow: {
        title: 'Bir fırın unu tek tedarikçiden alıyor',
        story: 'Bir fırın zinciri unun tamamını tek firmadan alıyor. Ofisteki yazıcı da sık bozuluyor. Denetçi Nil bu hafta yalnız bir konuyu inceleyebilir.',
        steps: [
          { who: 'Nil', does: 'Nil her tehlikeye 1 ile 5 arasında iki puan verir.', screen: { title: 'Tehlike listesi', rows: [['Un gelmemesi, olasılık', '3', 'plain'], ['Un gelmemesi, zarar', '5', 'plain'], ['Yazıcı bozulması, olasılık', '4', 'plain'], ['Yazıcı bozulması, zarar', '1', 'plain']] } },
          { who: 'corecore', does: 'Sistem olasılık ile zararı çarpar ve listeyi sıralar.', screen: { title: 'Denetim planı', rows: [['Un gelmemesi', '15 puan', 'stop'], ['Yazıcı bozulması', '4 puan', 'plain'], ['Bu haftanın denetimi', 'Seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Nil bu haftanın denetimini seçer',
          options: [
            { label: 'Önce un tedarikini inceler', steps: [
              { who: 'Nil', does: 'Nil yedek bir un firması olmadığını bulur. Satın alma müdürüne düzeltme görevi verir.', screen: { title: 'Denetim planı', rows: [['Un gelmemesi', 'Sorun bulundu', 'wait'], ['Yazıcı bozulması', '4 puan', 'plain'], ['Bu haftanın denetimi', 'Un tedariki', 'ok']] } },
              { who: 'Satın alma müdürü', does: 'Müdür ikinci bir firmadan deneme teslimatı alır. Nil belgeyi görür ve sorunu kapatır.', screen: { title: 'Un tedariki sorunu', rows: [['Yedek firma', 'Var, belge ekli', 'ok'], ['Yeniden inceleme', 'Yapıldı', 'ok'], ['Sorun', 'Kapandı', 'ok']] } },
            ] },
            { label: 'Kolay olan yazıcıyı inceler', steps: [
              { who: 'Nil', does: 'Nil yazıcıyı inceler ve un konusunu sonraki aya bırakır.', screen: { title: 'Denetim planı', rows: [['Un gelmemesi', '15 puan, bekliyor', 'stop'], ['Yazıcı bozulması', 'İncelendi', 'plain'], ['Bu haftanın denetimi', 'Yazıcı', 'plain']] } },
              { who: 'corecore', does: 'Un firması o ay teslimatı durdurur ve fırınlar ekmek yapamaz. Yedek firma yoktur.', screen: { title: 'Un tedariki sorunu', rows: [['Yedek firma', 'Yok', 'stop'], ['Üretim', 'Durdu', 'stop'], ['Yapılacak iş', 'Un tedarikini inceleyin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Puanlı tehlike listesi', text: 'Ekip her tehlikeye olasılık ve zarar puanı verir. Liste iki puanı da ayrı ayrı gösterir.' },
        { title: 'Denetim planı', text: 'Plan, hangi konunun ne zaman inceleneceğini gösterir. Denetçi sırayı puanlara bakarak belirler.' },
        { title: 'Sorun takibi', text: 'Her sorunun bir sorumlusu ve son günü vardır. Denetçi düzeltmenin belgesini görmeden sorunu kapatmaz.' },
      ],
      limits: ['Ürün bir olayın ne zaman olacağını bilemez. Puanları sizin ekibiniz verir.', 'Ürün bağımsız denetçinin raporunun yerine geçmez.'],
    },
    'en-GB': {
      what: 'This product is meant to list dangers that could stop the business, most important first. Auditors will follow a problem in the same place until it is fixed.',
      who: [
        { role: 'Internal auditor', gain: 'Sees which subject to check first.' },
        { role: 'Department manager', gain: 'Knows which problem to fix and by which day.' },
        { role: 'Board of directors', gain: 'Reads about the major dangers on one page.' },
      ],
      before: ['The list of dangers is written once a year and then forgotten.', 'The auditor starts with an easy subject while a major danger waits.', 'Nobody follows whether a problem has been fixed.'],
      after: ['The dangers are in a current list with their scores.', 'The audit plan starts with the highest score.', 'A problem stays open until the auditor has looked again.'],
      flow: {
        title: 'A bakery buys its flour from a single supplier',
        story: 'A bakery chain buys all its flour from one company. The office printer also breaks down often. Auditor Nil can check only one subject this week.',
        steps: [
          { who: 'Nil', does: 'Nil gives each danger two scores from 1 to 5.', screen: { title: 'List of dangers', rows: [['No flour, likelihood', '3', 'plain'], ['No flour, damage', '5', 'plain'], ['Broken printer, likelihood', '4', 'plain'], ['Broken printer, damage', '1', 'plain']] } },
          { who: 'corecore', does: 'The system multiplies likelihood by damage and sorts the list.', screen: { title: 'Audit plan', rows: [['No flour', '15 points', 'stop'], ['Broken printer', '4 points', 'plain'], ['Audit this week', 'Not chosen', 'wait']] } },
        ],
        choice: {
          title: 'Nil chooses the audit for this week',
          options: [
            { label: 'Checks the flour supply first', steps: [
              { who: 'Nil', does: 'Nil finds that there is no backup flour supplier. The purchasing manager has to fix this.', screen: { title: 'Audit plan', rows: [['No flour', 'Problem found', 'wait'], ['Broken printer', '4 points', 'plain'], ['Audit this week', 'Flour supply', 'ok']] } },
              { who: 'Purchasing manager', does: 'The manager gets a trial delivery from a second company. Nil sees the document and closes the problem.', screen: { title: 'Flour supply problem', rows: [['Backup supplier', 'Yes, document attached', 'ok'], ['Second check', 'Done', 'ok'], ['Problem', 'Closed', 'ok']] } },
            ] },
            { label: 'Checks the printer because it is easy', steps: [
              { who: 'Nil', does: 'Nil checks the printer and leaves the flour for next month.', screen: { title: 'Audit plan', rows: [['No flour', '15 points, waiting', 'stop'], ['Broken printer', 'Checked', 'plain'], ['Audit this week', 'Printer', 'plain']] } },
              { who: 'corecore', does: 'The flour company stops deliveries that month and the bakeries cannot bake. There is no backup supplier.', screen: { title: 'Flour supply problem', rows: [['Backup supplier', 'None', 'stop'], ['Production', 'Stopped', 'stop'], ['Next task', 'Check the flour supply', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'List of dangers with scores', text: 'The team scores each danger for likelihood and damage. The list shows both scores separately.' },
        { title: 'Audit plan', text: 'The plan shows which subject will be checked and when. The auditor sets the order by looking at the scores.' },
        { title: 'Following a problem', text: 'Each problem has a responsible person and a last day. The auditor sees proof of the fix before closing it.' },
      ],
      limits: ['The product cannot know when something will happen. Your team gives the scores.', 'The product does not replace the report of an independent auditor.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Gefahren auflisten, die den Betrieb anhalten können, und die wichtigste zuerst zeigen. Die Revision soll ein Problem dort verfolgen, bis es behoben ist.',
      who: [
        { role: 'Interne Revision', gain: 'Sieht, welches Thema zuerst zu prüfen ist.' },
        { role: 'Abteilungsleitung', gain: 'Weiß, welches Problem bis zu welchem Tag zu beheben ist.' },
        { role: 'Aufsichtsrat', gain: 'Liest die großen Gefahren auf einer Seite.' },
      ],
      before: ['Die Liste der Gefahren entsteht einmal im Jahr und wird dann vergessen.', 'Die Revision beginnt mit einem leichten Thema, die große Gefahr wartet.', 'Niemand verfolgt, ob ein Problem behoben wurde.'],
      after: ['Die Gefahren stehen mit Punkten in einer aktuellen Liste.', 'Der Prüfplan beginnt mit der höchsten Punktzahl.', 'Ein Problem bleibt offen, bis die Revision noch einmal geprüft hat.'],
      flow: {
        title: 'Eine Bäckerei kauft ihr Mehl bei nur einem Lieferanten',
        story: 'Eine Bäckereikette kauft ihr ganzes Mehl bei einer Firma. Auch der Drucker im Büro fällt oft aus. Nil aus der Revision kann diese Woche nur ein Thema prüfen.',
        steps: [
          { who: 'Nil', does: 'Nil gibt jeder Gefahr zwei Werte von 1 bis 5.', screen: { title: 'Liste der Gefahren', rows: [['Kein Mehl, Wahrscheinlichkeit', '3', 'plain'], ['Kein Mehl, Schaden', '5', 'plain'], ['Drucker defekt, Wahrscheinlichkeit', '4', 'plain'], ['Drucker defekt, Schaden', '1', 'plain']] } },
          { who: 'corecore', does: 'Das System multipliziert Wahrscheinlichkeit und Schaden und sortiert die Liste.', screen: { title: 'Prüfplan', rows: [['Kein Mehl', '15 Punkte', 'stop'], ['Drucker defekt', '4 Punkte', 'plain'], ['Prüfung dieser Woche', 'Nicht gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Nil wählt die Prüfung für diese Woche',
          options: [
            { label: 'Prüft zuerst die Versorgung mit Mehl', steps: [
              { who: 'Nil', does: 'Nil stellt fest, dass ein zweiter Mehllieferant fehlt. Die Einkaufsleitung soll das beheben.', screen: { title: 'Prüfplan', rows: [['Kein Mehl', 'Problem gefunden', 'wait'], ['Drucker defekt', '4 Punkte', 'plain'], ['Prüfung dieser Woche', 'Versorgung mit Mehl', 'ok']] } },
              { who: 'Einkaufsleitung', does: 'Die Einkaufsleitung erhält eine Probelieferung einer zweiten Firma. Nil sieht den Beleg und schließt das Problem.', screen: { title: 'Problem bei der Mehlversorgung', rows: [['Zweiter Lieferant', 'Vorhanden, Beleg liegt bei', 'ok'], ['Zweite Prüfung', 'Erledigt', 'ok'], ['Problem', 'Geschlossen', 'ok']] } },
            ] },
            { label: 'Prüft den Drucker, weil es leicht ist', steps: [
              { who: 'Nil', does: 'Nil prüft den Drucker und verschiebt das Mehl auf den nächsten Monat.', screen: { title: 'Prüfplan', rows: [['Kein Mehl', '15 Punkte, wartet', 'stop'], ['Drucker defekt', 'Geprüft', 'plain'], ['Prüfung dieser Woche', 'Drucker', 'plain']] } },
              { who: 'corecore', does: 'Die Mehlfirma liefert in diesem Monat nicht, und die Bäckereien können nicht backen. Ein zweiter Lieferant fehlt.', screen: { title: 'Problem bei der Mehlversorgung', rows: [['Zweiter Lieferant', 'Keiner', 'stop'], ['Produktion', 'Angehalten', 'stop'], ['Nächste Aufgabe', 'Mehlversorgung prüfen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Gefahrenliste mit Punkten', text: 'Das Team bewertet bei jeder Gefahr Wahrscheinlichkeit und Schaden. Die Liste zeigt beide Werte einzeln.' },
        { title: 'Prüfplan', text: 'Der Plan zeigt, welches Thema wann geprüft wird. Die Revision legt die Reihenfolge anhand der Punkte fest.' },
        { title: 'Probleme verfolgen', text: 'Jedes Problem hat eine zuständige Person und einen letzten Tag. Die Revision schließt es erst mit Nachweis.' },
      ],
      limits: ['Das Produkt kann nicht wissen, wann etwas passiert. Die Punkte vergibt Ihr Team.', 'Das Produkt ersetzt nicht den Bericht einer unabhängigen Prüfung.'],
    },
  },
  'sales-tax': {
    'tr-TR': {
      what: 'Bu ürün, her satışta vergi hesabının hangi ülkeye ve orana dayandığını göstermeyi hedefliyor. Vergi uzmanı eksik bilgiyi beyan hazırlanmadan önce bulacak.',
      who: [
        { role: 'Vergi uzmanı', gain: 'Hesabın dayandığı ülkeyi, tarihi ve oranı görür.' },
        { role: 'Satış temsilcisi', gain: 'Hangi adresin eksik olduğunu hemen öğrenir.' },
        { role: 'Muhasebeci', gain: 'Vergi tutarını satışın kaydıyla birlikte bulur.' },
      ],
      before: ['Vergi uzmanı adresleri farklı dosyalarda arıyor.', 'Teslimat ülkesi eksik olan satış gözden kaçıyor.', 'Kimse eski bir hesapta hangi oranın kullanıldığını bulamıyor.'],
      after: ['Adres ve vergi hesabı aynı ekranda duruyor.', 'Ülkesi eksik satış ayrı listede bekliyor.', 'Her hesabın yanında kullanılan oran yazıyor.'],
      flow: {
        title: 'Pelin 400 avroluk satışın vergisini inceliyor',
        story: 'Bir satışta teslimat ülkesi boş kalmış. Bu örnekte vergi oranını teslimat ülkesi belirliyor. Ülkeler ve oranlar kurgudur.',
        steps: [
          { who: 'corecore', does: 'Sistem eksik bilgiyi vergi uzmanı Pelin’e gösterir.', screen: { title: '400 avroluk satış', rows: [['Fatura ülkesi', 'A ülkesi', 'plain'], ['Teslimat ülkesi', 'Boş', 'stop'], ['Vergi', 'Hesaplanmadı', 'wait']] } },
          { who: 'Pelin', does: 'Pelin iki ülkenin örnek oranlarını yan yana açar.', screen: { title: 'Örnek vergi oranları', rows: [['A ülkesi', 'Yüzde 10, kurgu', 'plain'], ['B ülkesi', 'Yüzde 20, kurgu', 'plain'], ['Teslimat ülkesi', 'Boş', 'stop']] } },
        ],
        choice: {
          title: 'Pelin eksik ülkeyi tamamlar',
          options: [
            { label: 'Teslimat ülkesini satış ekibine sorar', steps: [
              { who: 'Satış temsilcisi', does: 'Satış temsilcisi adresi doğrular. Ürün B ülkesine gitmiş.', screen: { title: '400 avroluk satış', rows: [['Fatura ülkesi', 'A ülkesi', 'plain'], ['Teslimat ülkesi', 'B ülkesi', 'ok'], ['Vergi', 'Hesaplanıyor', 'wait']] } },
              { who: 'corecore', does: 'Sistem B ülkesinin örnek oranını kullanır. Pelin hesabı görür ve onaylar.', screen: { title: '400 avroluk satış', rows: [['Teslimat ülkesi', 'B ülkesi', 'ok'], ['Kullanılan oran', 'Yüzde 20, kurgu', 'ok'], ['Vergi', '80 avro', 'ok']] } },
            ] },
            { label: 'Fatura ülkesini teslimat ülkesi sayar', steps: [
              { who: 'Pelin', does: 'Pelin boş alana A ülkesini yazar ve kimseye sormaz.', screen: { title: '400 avroluk satış', rows: [['Fatura ülkesi', 'A ülkesi', 'plain'], ['Teslimat ülkesi', 'A ülkesi, doğrulanmadı', 'stop'], ['Vergi', '40 avro', 'stop']] } },
              { who: 'corecore', does: 'Teslimat belgesi sonradan B ülkesini gösterir. Vergi 40 avro eksik hesaplanmıştır.', screen: { title: '400 avroluk satış', rows: [['Doğru teslimat ülkesi', 'B ülkesi', 'stop'], ['Eksik vergi', '40 avro', 'stop'], ['Yapılacak iş', 'Hesabı düzeltin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Hesabın dayanağı', text: 'Her satışta ülke, tarih ve oran yazar. Vergi uzmanı tutarın nereden geldiğini görür.' },
        { title: 'Eksik bilgi listesi', text: 'Ülkesi veya adresi boş satışlar ayrı listede toplanır. Uzman önce bu satışları tamamlatır.' },
        { title: 'İki adres birlikte', text: 'Fatura adresi ve teslimat adresi farklı olabilir. Sistem iki adresi de kayıtta tutar.' },
      ],
      limits: ['Ürün vergi danışmanlığı vermez. Doğru oranı ve kuralı vergi uzmanınız belirler.', 'Ürün vergi beyanını sizin yerinize onaylamaz. Son kontrol şirketinizdedir.'],
    },
    'en-GB': {
      what: 'This product is meant to show which country and rate each sale’s tax depends on. The tax specialist will find missing details before the tax return is prepared.',
      who: [
        { role: 'Tax specialist', gain: 'Sees the country, date and rate behind a calculation.' },
        { role: 'Sales representative', gain: 'Learns at once which address is missing.' },
        { role: 'Accountant', gain: 'Finds the tax amount together with the record of the sale.' },
      ],
      before: ['The tax specialist looks for addresses in different files.', 'A sale without a delivery country goes unnoticed.', 'Nobody can find the rate used in an old calculation.'],
      after: ['The address and the tax calculation are on the same screen.', 'A sale without a country waits in a separate list.', 'The rate used appears next to each calculation.'],
      flow: {
        title: 'Pelin checks the tax on a sale of €400',
        story: 'The delivery country of a sale was left empty. In this example, the delivery country determines the tax rate. The countries and rates are made up.',
        steps: [
          { who: 'corecore', does: 'The system shows the missing detail to Pelin, the tax specialist.', screen: { title: 'Sale of €400', rows: [['Billing country', 'Country A', 'plain'], ['Delivery country', 'Empty', 'stop'], ['Tax', 'Not calculated', 'wait']] } },
          { who: 'Pelin', does: 'Pelin opens the example rates of both countries side by side.', screen: { title: 'Example tax rates', rows: [['Country A', '10 per cent, made up', 'plain'], ['Country B', '20 per cent, made up', 'plain'], ['Delivery country', 'Empty', 'stop']] } },
        ],
        choice: {
          title: 'Pelin fills in the missing country',
          options: [
            { label: 'Asks the sales team for the delivery country', steps: [
              { who: 'Sales representative', does: 'The sales representative confirms the address. The goods went to Country B.', screen: { title: 'Sale of €400', rows: [['Billing country', 'Country A', 'plain'], ['Delivery country', 'Country B', 'ok'], ['Tax', 'Being calculated', 'wait']] } },
              { who: 'corecore', does: 'The system uses the example rate of Country B. Pelin sees the calculation and approves it.', screen: { title: 'Sale of €400', rows: [['Delivery country', 'Country B', 'ok'], ['Rate used', '20 per cent, made up', 'ok'], ['Tax', '€80', 'ok']] } },
            ] },
            { label: 'Takes the billing country as the delivery country', steps: [
              { who: 'Pelin', does: 'Pelin enters Country A in the empty field and asks nobody.', screen: { title: 'Sale of €400', rows: [['Billing country', 'Country A', 'plain'], ['Delivery country', 'Country A, not confirmed', 'stop'], ['Tax', '€40', 'stop']] } },
              { who: 'corecore', does: 'The delivery note later shows Country B. The tax calculated was €40 too low.', screen: { title: 'Sale of €400', rows: [['Correct delivery country', 'Country B', 'stop'], ['Missing tax', '€40', 'stop'], ['Next task', 'Correct the calculation', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Basis of the calculation', text: 'Each sale shows its country, date and rate. The tax specialist sees where the amount comes from.' },
        { title: 'List of missing details', text: 'Sales without a country or address are collected in a separate list. The specialist has these completed first.' },
        { title: 'Two addresses together', text: 'The billing address and the delivery address can differ. The system keeps both addresses in the record.' },
      ],
      limits: ['The product gives no tax advice. Your tax specialist determines the correct rate and rule.', 'The product does not approve a tax return for you. The final check stays with your company.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll zeigen, auf welchem Land und Satz die Steuer eines Verkaufs beruht. Die Steuerabteilung soll fehlende Angaben vor der Steuererklärung finden.',
      who: [
        { role: 'Steuerabteilung', gain: 'Sieht Land, Datum und Satz hinter einer Berechnung.' },
        { role: 'Vertrieb', gain: 'Erfährt sofort, welche Adresse fehlt.' },
        { role: 'Buchhaltung', gain: 'Findet den Steuerbetrag zusammen mit dem Verkauf.' },
      ],
      before: ['Die Steuerabteilung sucht Adressen in verschiedenen Dateien.', 'Ein Verkauf ohne Lieferland bleibt unbemerkt.', 'Niemand findet den Satz einer alten Berechnung.'],
      after: ['Adresse und Steuerberechnung stehen auf demselben Bildschirm.', 'Ein Verkauf ohne Land wartet in einer eigenen Liste.', 'Neben jeder Berechnung steht der verwendete Satz.'],
      flow: {
        title: 'Pelin prüft die Steuer für einen Verkauf über 400 Euro',
        story: 'Bei einem Verkauf blieb das Lieferland leer. In diesem Beispiel bestimmt das Lieferland den Steuersatz. Länder und Sätze sind erfunden.',
        steps: [
          { who: 'corecore', does: 'Das System zeigt Pelin aus der Steuerabteilung die fehlende Angabe.', screen: { title: 'Verkauf über 400 Euro', rows: [['Rechnungsland', 'Land A', 'plain'], ['Lieferland', 'Leer', 'stop'], ['Steuer', 'Nicht berechnet', 'wait']] } },
          { who: 'Pelin', does: 'Pelin öffnet die Beispielsätze beider Länder nebeneinander.', screen: { title: 'Steuersätze als Beispiel', rows: [['Land A', '10 Prozent, erfunden', 'plain'], ['Land B', '20 Prozent, erfunden', 'plain'], ['Lieferland', 'Leer', 'stop']] } },
        ],
        choice: {
          title: 'Pelin ergänzt das fehlende Land',
          options: [
            { label: 'Fragt den Vertrieb nach dem Lieferland', steps: [
              { who: 'Vertrieb', does: 'Der Vertrieb bestätigt die Adresse. Die Ware ging nach Land B.', screen: { title: 'Verkauf über 400 Euro', rows: [['Rechnungsland', 'Land A', 'plain'], ['Lieferland', 'Land B', 'ok'], ['Steuer', 'Wird berechnet', 'wait']] } },
              { who: 'corecore', does: 'Das System nutzt den Beispielsatz von Land B. Pelin sieht die Berechnung und gibt sie frei.', screen: { title: 'Verkauf über 400 Euro', rows: [['Lieferland', 'Land B', 'ok'], ['Verwendeter Satz', '20 Prozent, erfunden', 'ok'], ['Steuer', '80 Euro', 'ok']] } },
            ] },
            { label: 'Nimmt das Rechnungsland als Lieferland', steps: [
              { who: 'Pelin', does: 'Pelin trägt Land A in das leere Feld ein und fragt niemanden.', screen: { title: 'Verkauf über 400 Euro', rows: [['Rechnungsland', 'Land A', 'plain'], ['Lieferland', 'Land A, nicht bestätigt', 'stop'], ['Steuer', '40 Euro', 'stop']] } },
              { who: 'corecore', does: 'Der Lieferschein zeigt später Land B. Die Steuer wurde um 40 Euro zu niedrig berechnet.', screen: { title: 'Verkauf über 400 Euro', rows: [['Richtiges Lieferland', 'Land B', 'stop'], ['Fehlende Steuer', '40 Euro', 'stop'], ['Nächste Aufgabe', 'Berechnung korrigieren', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Grundlage der Berechnung', text: 'Bei jedem Verkauf stehen Land, Datum und Satz. Die Steuerabteilung sieht, woher der Betrag kommt.' },
        { title: 'Liste fehlender Angaben', text: 'Verkäufe ohne Land oder Adresse stehen in einer eigenen Liste. Die Steuerabteilung lässt sie zuerst ergänzen.' },
        { title: 'Zwei Adressen zusammen', text: 'Rechnungsadresse und Lieferadresse können verschieden sein. Das System speichert beide Adressen.' },
      ],
      limits: ['Das Produkt bietet keine Steuerberatung. Den richtigen Satz und die Regel bestimmt Ihre Steuerberatung.', 'Das Produkt gibt keine Steuererklärung für Sie frei. Die letzte Prüfung bleibt bei Ihrem Unternehmen.'],
    },
  },
  'subscription-revenue': {
    'tr-TR': {
      what: 'Bu ürün, her ay düzenli ödeme yapan müşterilerden gelecek parayı hesaplamayı hedefliyor. Paket değişince yeni fiyat yalnız geçerli olduğu aylara yazılacak.',
      who: [
        { role: 'Finans uzmanı', gain: 'Yıllık gelir tahminini paket değişince yeniden kurmaz.' },
        { role: 'Müşteri temsilcisi', gain: 'Yeni fiyatın hangi ay başladığını görür.' },
        { role: 'Şirket yöneticisi', gain: 'Gelecek ayların beklenen gelirini okur.' },
      ],
      before: ['Finans uzmanı paket değişikliklerini tabloya elle yazıyor.', 'Yeni fiyat yanlışlıkla bütün yıla yayılıyor.', 'Yönetici gelirin neden azaldığını göremiyor.'],
      after: ['Paket değişikliği tahmine başlangıç ayıyla giriyor.', 'Eski ve yeni fiyat kendi aylarında duruyor.', 'Yönetici farkın hangi müşteriden geldiğini görüyor.'],
      flow: {
        title: 'Bir spor salonu daha küçük pakete geçiyor',
        story: 'Bir spor salonu, üye takip programı için ayda 100 avro ödüyor. Temmuzda ayda 60 avroluk pakete geçecek. Finans uzmanı Onur yıllık tahmini güncelliyor.',
        steps: [
          { who: 'Müşteri temsilcisi', does: 'Müşteri temsilcisi yeni paketi 1 Temmuz tarihiyle yazar.', screen: { title: 'Spor salonunun aboneliği', rows: [['Şimdiki paket', 'Ayda 100 avro', 'plain'], ['Yeni paket', 'Ayda 60 avro', 'ok'], ['Başlangıç', '1 Temmuz', 'ok']] } },
          { who: 'corecore', does: 'Sistem tahminin hâlâ eski fiyatla durduğunu Onur’a bildirir.', screen: { title: 'Yıllık gelir tahmini', rows: [['İlk 6 ay', '600 avro', 'plain'], ['Son 6 ay', '600 avro, eski fiyat', 'wait'], ['Yıl toplamı', '1.200 avro', 'wait']] } },
        ],
        choice: {
          title: 'Onur yeni fiyatı tahmine işler',
          options: [
            { label: 'Yeni fiyatı temmuzdan başlatır', steps: [
              { who: 'Onur', does: 'Onur yalnız son altı ayı değiştirir. İlk altı ay aynı kalır.', screen: { title: 'Yıllık gelir tahmini', rows: [['İlk 6 ay', '600 avro', 'ok'], ['Son 6 ay', '360 avro', 'ok'], ['Yıl toplamı', '960 avro', 'ok']] } },
              { who: 'Şirket yöneticisi', does: 'Yönetici 240 avroluk azalmayı ve nedenini aynı ekranda okur.', screen: { title: 'Tahmindeki değişiklik', rows: [['Azalma', '240 avro', 'plain'], ['Neden', 'Spor salonu paket değiştirdi', 'ok']] } },
            ] },
            { label: 'Yeni fiyatı bütün yıla yazar', steps: [
              { who: 'Onur', does: 'Onur 60 avroyu on iki ayın hepsine yazar.', screen: { title: 'Yıllık gelir tahmini', rows: [['İlk 6 ay', '360 avro', 'stop'], ['Son 6 ay', '360 avro', 'ok'], ['Yıl toplamı', '720 avro', 'stop']] } },
              { who: 'corecore', does: 'Tahmin olması gerekenden 240 avro az çıkar. Sistem ilk altı ayın tarihe uymadığını gösterir.', screen: { title: 'Tahmindeki değişiklik', rows: [['Eksik tahmin', '240 avro', 'stop'], ['Yapılacak iş', 'İlk 6 ayı eski fiyata çevirin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Aylara göre gelir', text: 'Tahmin her ayın beklenen gelirini ayrı gösterir. Yıl toplamı bu ayların toplamıdır.' },
        { title: 'Paket değişikliği', text: 'Her değişiklik bir başlangıç günüyle yazılır. Eski fiyat önceki aylarda kalır.' },
        { title: 'Değişimin nedeni', text: 'Yönetici iki tahmini karşılaştırır. Ekranda farkı yaratan müşteri ve paket yazar.' },
      ],
      limits: ['Tahmin kesin gelir değildir. Müşteri aboneliğini bırakırsa tutar değişir.', 'Ürün gelirin muhasebede hangi kurala göre yazılacağına karar vermez. Bu kararı muhasebeciniz verir.'],
    },
    'en-GB': {
      what: 'This product is meant to calculate the money expected from customers who pay every month. When a plan changes, the new price will count only for the months it covers.',
      who: [
        { role: 'Finance specialist', gain: 'Does not rebuild the yearly forecast when a plan changes.' },
        { role: 'Account manager', gain: 'Sees in which month the new price starts.' },
        { role: 'Company manager', gain: 'Reads the income expected for the coming months.' },
      ],
      before: ['The finance specialist types plan changes into a spreadsheet.', 'The new price is spread over the whole year by mistake.', 'The manager cannot see why income went down.'],
      after: ['A plan change enters the forecast with its starting month.', 'The old and new prices stay in their own months.', 'The manager sees which customer caused the difference.'],
      flow: {
        title: 'A gym moves to a smaller plan',
        story: 'A gym pays €100 a month for a program that manages its members. From July it will move to a plan for €60 a month. Finance specialist Onur is updating the yearly forecast.',
        steps: [
          { who: 'Account manager', does: 'The account manager enters the new plan with 1 July as its start.', screen: { title: 'The gym’s subscription', rows: [['Current plan', '€100 a month', 'plain'], ['New plan', '€60 a month', 'ok'], ['Start', '1 July', 'ok']] } },
          { who: 'corecore', does: 'The system tells Onur that the forecast still uses the old price.', screen: { title: 'Yearly income forecast', rows: [['First 6 months', '€600', 'plain'], ['Last 6 months', '€600, old price', 'wait'], ['Total for the year', '€1,200', 'wait']] } },
        ],
        choice: {
          title: 'Onur adds the new price to the forecast',
          options: [
            { label: 'Starts the new price in July', steps: [
              { who: 'Onur', does: 'Onur changes only the last six months. The first six months stay the same.', screen: { title: 'Yearly income forecast', rows: [['First 6 months', '€600', 'ok'], ['Last 6 months', '€360', 'ok'], ['Total for the year', '€960', 'ok']] } },
              { who: 'Company manager', does: 'The manager reads the drop of €240 and its reason on the same screen.', screen: { title: 'Change in the forecast', rows: [['Drop', '€240', 'plain'], ['Reason', 'The gym changed its plan', 'ok']] } },
            ] },
            { label: 'Enters the new price for the whole year', steps: [
              { who: 'Onur', does: 'Onur enters €60 for all twelve months.', screen: { title: 'Yearly income forecast', rows: [['First 6 months', '€360', 'stop'], ['Last 6 months', '€360', 'ok'], ['Total for the year', '€720', 'stop']] } },
              { who: 'corecore', does: 'The forecast is €240 too low. The system shows that the first six months do not fit the date.', screen: { title: 'Change in the forecast', rows: [['Missing from the forecast', '€240', 'stop'], ['Next task', 'Return the first 6 months to the old price', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Income by month', text: 'The forecast shows the expected income of each month. The total for the year adds these months together.' },
        { title: 'Plan changes', text: 'Each change is entered with a starting day. The old price stays in the earlier months.' },
        { title: 'Reason for a change', text: 'The manager compares two forecasts. The screen names the customer and plan behind the difference.' },
      ],
      limits: ['A forecast is not certain income. The amount changes if a customer cancels.', 'The product does not decide which accounting rule applies to the income. Your accountant makes that decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll das Geld berechnen, das von monatlich zahlenden Kunden zu erwarten ist. Nach einem Tarifwechsel soll der neue Preis nur für die passenden Monate gelten.',
      who: [
        { role: 'Finanzabteilung', gain: 'Baut die Jahresprognose bei einem Tarifwechsel nicht neu auf.' },
        { role: 'Kundenbetreuung', gain: 'Sieht, in welchem Monat der neue Preis beginnt.' },
        { role: 'Geschäftsführung', gain: 'Liest die erwarteten Einnahmen der nächsten Monate.' },
      ],
      before: ['Die Finanzabteilung trägt Tarifwechsel von Hand in eine Tabelle ein.', 'Der neue Preis gilt versehentlich für das ganze Jahr.', 'Die Geschäftsführung sieht nicht, warum die Einnahmen sinken.'],
      after: ['Ein Tarifwechsel kommt mit seinem Startmonat in die Prognose.', 'Alter und neuer Preis stehen in ihren eigenen Monaten.', 'Die Geschäftsführung sieht, welcher Kunde den Unterschied verursacht.'],
      flow: {
        title: 'Ein Fitnessstudio wechselt in einen kleineren Tarif',
        story: 'Ein Fitnessstudio zahlt für seine Mitgliederverwaltung 100 Euro im Monat. Ab Juli wechselt es in einen Tarif für 60 Euro im Monat. Onur aus der Finanzabteilung aktualisiert die Jahresprognose.',
        steps: [
          { who: 'Kundenbetreuung', does: 'Die Kundenbetreuung trägt den neuen Tarif mit Beginn am 1. Juli ein.', screen: { title: 'Abonnement des Fitnessstudios', rows: [['Jetziger Tarif', '100 Euro im Monat', 'plain'], ['Neuer Tarif', '60 Euro im Monat', 'ok'], ['Beginn', '1. Juli', 'ok']] } },
          { who: 'corecore', does: 'Das System meldet Onur, dass die Prognose noch den alten Preis nutzt.', screen: { title: 'Prognose der Jahreseinnahmen', rows: [['Erste 6 Monate', '600 Euro', 'plain'], ['Letzte 6 Monate', '600 Euro, alter Preis', 'wait'], ['Summe im Jahr', '1.200 Euro', 'wait']] } },
        ],
        choice: {
          title: 'Onur trägt den neuen Preis in die Prognose ein',
          options: [
            { label: 'Lässt den neuen Preis im Juli beginnen', steps: [
              { who: 'Onur', does: 'Onur ändert nur die letzten sechs Monate. Die ersten sechs Monate bleiben gleich.', screen: { title: 'Prognose der Jahreseinnahmen', rows: [['Erste 6 Monate', '600 Euro', 'ok'], ['Letzte 6 Monate', '360 Euro', 'ok'], ['Summe im Jahr', '960 Euro', 'ok']] } },
              { who: 'Geschäftsführung', does: 'Die Geschäftsführung liest den Rückgang um 240 Euro und den Grund auf demselben Bildschirm.', screen: { title: 'Änderung der Prognose', rows: [['Rückgang', '240 Euro', 'plain'], ['Grund', 'Das Fitnessstudio hat den Tarif gewechselt', 'ok']] } },
            ] },
            { label: 'Trägt den neuen Preis für das ganze Jahr ein', steps: [
              { who: 'Onur', does: 'Onur trägt 60 Euro für alle zwölf Monate ein.', screen: { title: 'Prognose der Jahreseinnahmen', rows: [['Erste 6 Monate', '360 Euro', 'stop'], ['Letzte 6 Monate', '360 Euro', 'ok'], ['Summe im Jahr', '720 Euro', 'stop']] } },
              { who: 'corecore', does: 'Die Prognose ist um 240 Euro zu niedrig. Laut System passen die ersten sechs Monate nicht zum Datum.', screen: { title: 'Änderung der Prognose', rows: [['Fehlt in der Prognose', '240 Euro', 'stop'], ['Nächste Aufgabe', 'Erste 6 Monate auf den alten Preis zurücksetzen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Einnahmen nach Monaten', text: 'Die Prognose zeigt die erwarteten Einnahmen für jeden Monat. Die Jahressumme zählt diese Monate zusammen.' },
        { title: 'Tarifwechsel', text: 'Jeder Wechsel wird mit einem Starttag eingetragen. Der alte Preis bleibt in den früheren Monaten.' },
        { title: 'Grund der Änderung', text: 'Die Geschäftsführung vergleicht zwei Prognosen. Der Bildschirm nennt Kunde und Tarif hinter dem Unterschied.' },
      ],
      limits: ['Eine Prognose ist keine sichere Einnahme. Kündigt ein Kunde, ändert sich der Betrag.', 'Das Produkt legt nicht fest, welche Buchungsregel für die Einnahmen gilt. Das entscheidet Ihre Buchhaltung.'],
    },
  },
};
