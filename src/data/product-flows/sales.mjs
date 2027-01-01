/** Format and rules: ./README.md */
export const sales = {
  'contract-management': {
    'tr-TR': {
      what: 'Bu ürün, bir sözleşmeyi ilk taslaktan yenileme gününe kadar tek yerde tutmayı hedefliyor. Taslakta hangi maddenin değiştiğini de gösterecek.',
      who: [
        { role: 'Satın alma sorumlusu', gain: 'Değişen maddeyi sayfa sayfa aramaz.' },
        { role: 'Hukukçu', gain: 'Yalnız değişen maddeleri inceler.' },
        { role: 'Yönetici', gain: 'Hukukçunun görüşünü okumadan sözleşmeyi imzalamaz.' },
      ],
      before: ['Sorumlu iki taslağı yan yana koyup satır satır okuyor.', 'Hukukçu sözleşmenin son halini e-postalarda arıyor.', 'Sözleşmenin bitiş günü gözden kaçıyor.'],
      after: ['Sorumlu değişen maddeleri bir listede görüyor.', 'Hukukçu son taslağı sözleşme kaydında açıyor.', 'Sistem bitiş gününden önce sorumluya haber veriyor.'],
      flow: {
        title: 'Tedarikçi teslim süresini değiştiriyor',
        story: 'Derya bir mobilya şirketinde satın alma yapıyor. Kumaş tedarikçisinin sözleşmesi yenilenecek. Tedarikçi yeni bir taslak gönderiyor.',
        steps: [
          { who: 'Derya', does: 'Derya yeni taslağı eski sözleşmenin yanına ekler.', screen: { title: 'Kumaş sözleşmesi', rows: [['Teslim süresi', 'Eski metinde 10 gün', 'plain'], ['Ödeme süresi', 'Eski metinde 30 gün', 'plain'], ['Hukuk görüşü', 'Henüz istenmedi', 'wait']] } },
          { who: 'corecore', does: 'Sistem iki metni karşılaştırır ve değişen maddeyi işaretler.', screen: { title: 'Kumaş sözleşmesi', rows: [['Teslim süresi', '10 günden 20 güne çıktı', 'wait'], ['Ödeme süresi', 'Değişmedi, 30 gün', 'ok'], ['Hukuk görüşü', 'Henüz istenmedi', 'wait']] } },
        ],
        choice: {
          title: 'Derya değişen madde için ne yapacağını seçer',
          options: [
            { label: 'Maddeyi hukukçuya gönderir', steps: [
              { who: 'Hukukçu', does: 'Hukukçu geç teslim için bir ceza maddesi önerir. Tedarikçi bu maddeyi kabul eder.', screen: { title: 'Kumaş sözleşmesi', rows: [['Teslim süresi', '20 gün, gecikirse ceza var', 'ok'], ['Ödeme süresi', 'Değişmedi, 30 gün', 'ok'], ['Hukuk görüşü', 'Tamamlandı', 'ok']] } },
              { who: 'Yönetici', does: 'Yönetici görüşü okur ve sözleşmeyi onaylar. Sistem bitiş gününü kaydeder.', screen: { title: 'Onay ekranı', rows: [['Yönetici onayı', 'Verildi', 'ok'], ['Bitiş günü hatırlatması', 'Kuruldu', 'ok']] } },
            ] },
            { label: 'Taslağı hukukçuya sormadan onaya gönderir', steps: [
              { who: 'Yönetici', does: 'Yönetici değişikliği fark etmez ve sözleşmeyi imzalar.', screen: { title: 'Kumaş sözleşmesi', rows: [['Teslim süresi', '20 gün, ceza maddesi yok', 'stop'], ['Ödeme süresi', 'Değişmedi, 30 gün', 'ok'], ['Hukuk görüşü', 'Alınmadı', 'stop']] } },
              { who: 'Derya', does: 'Kumaş 20 günde gelir ve üretim bekler. Derya tedarikçiden ceza isteyemez.', screen: { title: 'Teslimat kaydı', rows: [['Kumaş', 'Eskisinden 10 gün geç geldi', 'stop'], ['Gecikme cezası', 'Sözleşmede yok', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Değişen maddeler', text: 'Sistem eski metinle yeni metni karşılaştırır. Farklı olan maddeleri bir listede gösterir.' },
        { title: 'Ayrı görüş ve onay', text: 'Hukukçu görüşünü yazar. Yönetici bu görüşü okuduktan sonra onay verir.' },
        { title: 'Bitiş günü hatırlatması', text: 'Sistem sözleşmenin bitiş gününü kaydeder. Sorumluya o günden önce haber verir.' },
      ],
      limits: ['Ürün hukuki görüş vermez. Görüşü hukukçunuz yazar.', 'Ürün sözleşmeyi sizin yerinize imzalamaz.'],
    },
    'en-GB': {
      what: 'This product is meant to keep a contract in one place from draft to renewal. It will also show which clause changed in a draft.',
      who: [
        { role: 'Buyer in the company', gain: 'Does not search page by page for a changed clause.' },
        { role: 'Lawyer', gain: 'Reviews only the clauses that changed.' },
        { role: 'Manager', gain: 'Does not sign before reading the lawyer’s opinion.' },
      ],
      before: ['The buyer puts two drafts side by side and reads every line.', 'The lawyer searches emails for the latest contract text.', 'Nobody notices the day on which the contract ends.'],
      after: ['The buyer sees the changed clauses in a list.', 'The lawyer opens the latest draft in the contract record.', 'The system tells the buyer before the contract ends.'],
      flow: {
        title: 'The supplier changes the delivery time',
        story: 'Derya does the buying for a furniture company. The contract with the fabric supplier is due for renewal. The supplier sends a new draft.',
        steps: [
          { who: 'Derya', does: 'Derya adds the new draft next to the old contract.', screen: { title: 'Fabric contract', rows: [['Delivery time', '10 days in the old text', 'plain'], ['Payment time', '30 days in the old text', 'plain'], ['Legal opinion', 'Not requested yet', 'wait']] } },
          { who: 'corecore', does: 'The system compares the two texts and marks the changed clause.', screen: { title: 'Fabric contract', rows: [['Delivery time', 'Went from 10 to 20 days', 'wait'], ['Payment time', 'Unchanged, 30 days', 'ok'], ['Legal opinion', 'Not requested yet', 'wait']] } },
        ],
        choice: {
          title: 'Derya chooses what to do about the changed clause',
          options: [
            { label: 'Sends the clause to the lawyer', steps: [
              { who: 'Lawyer', does: 'The lawyer suggests a penalty for late delivery. The supplier accepts this clause.', screen: { title: 'Fabric contract', rows: [['Delivery time', '20 days, penalty if late', 'ok'], ['Payment time', 'Unchanged, 30 days', 'ok'], ['Legal opinion', 'Complete', 'ok']] } },
              { who: 'Manager', does: 'The manager reads the opinion and approves the contract. The system saves the end date.', screen: { title: 'Approval screen', rows: [['Manager’s approval', 'Given', 'ok'], ['End date reminder', 'Set', 'ok']] } },
            ] },
            { label: 'Sends the draft for approval without asking the lawyer', steps: [
              { who: 'Manager', does: 'The manager does not notice the change and signs the contract.', screen: { title: 'Fabric contract', rows: [['Delivery time', '20 days, no penalty clause', 'stop'], ['Payment time', 'Unchanged, 30 days', 'ok'], ['Legal opinion', 'Not obtained', 'stop']] } },
              { who: 'Derya', does: 'The fabric arrives after 20 days and production waits. Derya cannot claim a penalty.', screen: { title: 'Delivery record', rows: [['Fabric', 'Came 10 days later than before', 'stop'], ['Penalty for delay', 'Not in the contract', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Changed clauses', text: 'The system compares the old text with the new one. It lists the clauses that differ.' },
        { title: 'Separate opinion and approval', text: 'The lawyer writes an opinion. The manager approves after reading it.' },
        { title: 'End date reminder', text: 'The system saves the day on which the contract ends. It tells the person in charge before that day.' },
      ],
      limits: ['The product does not give legal advice. Your lawyer writes the opinion.', 'The product does not sign a contract for you.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll einen Vertrag vom ersten Entwurf bis zur Verlängerung an einer Stelle halten. Es soll auch zeigen, welche Klausel sich im Entwurf geändert hat.',
      who: [
        { role: 'Einkauf', gain: 'Sucht eine geänderte Klausel nicht Seite für Seite.' },
        { role: 'Rechtsabteilung', gain: 'Prüft nur die geänderten Klauseln.' },
        { role: 'Geschäftsleitung', gain: 'Unterschreibt erst nach der rechtlichen Einschätzung.' },
      ],
      before: ['Der Einkauf legt zwei Entwürfe nebeneinander und liest jede Zeile.', 'Die Rechtsabteilung sucht den neuesten Vertragstext in E-Mails.', 'Niemand bemerkt den Tag, an dem der Vertrag endet.'],
      after: ['Der Einkauf sieht die geänderten Klauseln in einer Liste.', 'Die Rechtsabteilung öffnet den neuesten Entwurf direkt beim Vertrag.', 'Das System meldet sich beim Einkauf, bevor der Vertrag endet.'],
      flow: {
        title: 'Der Lieferant ändert die Lieferzeit',
        story: 'Derya arbeitet im Einkauf einer Möbelfirma. Der Vertrag mit dem Stofflieferanten soll verlängert werden. Der Lieferant schickt einen neuen Entwurf.',
        steps: [
          { who: 'Derya', does: 'Derya legt den neuen Entwurf neben dem alten Vertrag ab.', screen: { title: 'Stoffvertrag', rows: [['Lieferzeit', '10 Tage im alten Text', 'plain'], ['Zahlungsfrist', '30 Tage im alten Text', 'plain'], ['Rechtliche Einschätzung', 'Noch nicht angefragt', 'wait']] } },
          { who: 'corecore', does: 'Das System vergleicht beide Texte und markiert die geänderte Klausel.', screen: { title: 'Stoffvertrag', rows: [['Lieferzeit', 'Von 10 auf 20 Tage verlängert', 'wait'], ['Zahlungsfrist', 'Unverändert, 30 Tage', 'ok'], ['Rechtliche Einschätzung', 'Noch nicht angefragt', 'wait']] } },
        ],
        choice: {
          title: 'Derya entscheidet, was mit der geänderten Klausel geschieht',
          options: [
            { label: 'Schickt die Klausel an die Rechtsabteilung', steps: [
              { who: 'Rechtsabteilung', does: 'Die Rechtsabteilung schlägt eine Strafe für späte Lieferung vor. Der Lieferant stimmt zu.', screen: { title: 'Stoffvertrag', rows: [['Lieferzeit', '20 Tage, Strafe bei Verspätung', 'ok'], ['Zahlungsfrist', 'Unverändert, 30 Tage', 'ok'], ['Rechtliche Einschätzung', 'Fertig', 'ok']] } },
              { who: 'Geschäftsleitung', does: 'Die Geschäftsleitung liest die Einschätzung und gibt den Vertrag frei. Das System speichert das Vertragsende.', screen: { title: 'Freigabe', rows: [['Freigabe der Leitung', 'Erteilt', 'ok'], ['Erinnerung an das Vertragsende', 'Eingerichtet', 'ok']] } },
            ] },
            { label: 'Schickt den Entwurf ohne Rückfrage zur Freigabe', steps: [
              { who: 'Geschäftsleitung', does: 'Die Geschäftsleitung bemerkt die Änderung nicht und unterschreibt den Vertrag.', screen: { title: 'Stoffvertrag', rows: [['Lieferzeit', '20 Tage, keine Strafe vereinbart', 'stop'], ['Zahlungsfrist', 'Unverändert, 30 Tage', 'ok'], ['Rechtliche Einschätzung', 'Nicht eingeholt', 'stop']] } },
              { who: 'Derya', does: 'Der Stoff kommt nach 20 Tagen und die Produktion wartet. Derya kann keine Strafe verlangen.', screen: { title: 'Lieferung', rows: [['Stoff', 'Kam 10 Tage später als früher', 'stop'], ['Strafe für Verspätung', 'Steht nicht im Vertrag', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Geänderte Klauseln', text: 'Das System vergleicht den alten Text mit dem neuen. Es zeigt die abweichenden Klauseln in einer Liste.' },
        { title: 'Einschätzung und Freigabe getrennt', text: 'Die Rechtsabteilung schreibt ihre Einschätzung. Die Geschäftsleitung liest sie und gibt danach frei.' },
        { title: 'Erinnerung an das Vertragsende', text: 'Das System speichert den Tag, an dem der Vertrag endet. Es meldet sich vorher bei der zuständigen Person.' },
      ],
      limits: ['Das Produkt gibt keine Rechtsberatung. Die Einschätzung schreibt Ihre Rechtsabteilung.', 'Das Produkt unterschreibt keinen Vertrag für Sie.'],
    },
  },
  crm: {
    'tr-TR': {
      what: 'Bu ürün, her müşteriyle yapılan görüşmeleri ve verilen sözleri tek kayıtta toplamayı hedefliyor. CRM, müşteri ilişkilerini yönetme anlamına gelir.',
      who: [
        { role: 'Satış temsilcisi', gain: 'Aramadan önce müşteriyle ne konuşulduğunu okur.' },
        { role: 'Satış müdürü', gain: 'Hangi satışın hangi adımda olduğunu görür.' },
        { role: 'Müşteri', gain: 'Aynı şeyi her temsilciye yeniden anlatmaz.' },
      ],
      before: ['Görüşme notları temsilcinin kendi defterinde kalıyor.', 'Temsilci izne çıkınca verdiği söz unutuluyor.', 'Müdür satışların durumunu tek tek soruyor.'],
      after: ['Görüşme notları müşterinin kaydında duruyor.', 'Yeni temsilci verilen sözü ve tarihini görüyor.', 'Müdür bütün satışları adımlarıyla bir listede görüyor.'],
      flow: {
        title: 'Elif, Mert’in müşterisini devralıyor',
        story: 'Mert bir fayans firmasında satış yapıyor. Alıcı Okan Bey fiyattan önce numune istiyor. Mert ertesi gün izne çıkacak.',
        steps: [
          { who: 'Mert', does: 'Mert görüşmeyi yazar ve sonraki adımı belirler.', screen: { title: 'Okan Bey’in kaydı', rows: [['Son görüşme', 'Numuneyi görmek istiyor', 'plain'], ['Sonraki adım', 'Numuneyi salı günü gönder', 'wait'], ['Sorumlu', 'Mert', 'plain']] } },
          { who: 'Satış müdürü', does: 'Müdür müşteriyi izin süresince Elif’e verir.', screen: { title: 'Okan Bey’in kaydı', rows: [['Son görüşme', 'Numuneyi görmek istiyor', 'plain'], ['Sonraki adım', 'Numuneyi salı günü gönder', 'wait'], ['Sorumlu', 'Elif', 'plain']] } },
        ],
        choice: {
          title: 'Elif salı sabahı işe başlar',
          options: [
            { label: 'Önce kaydı okur, sonra numuneyi gönderir', steps: [
              { who: 'Elif', does: 'Elif numuneyi gönderir ve perşembe günü için arama yazar.', screen: { title: 'Okan Bey’in kaydı', rows: [['Son görüşme', 'Numune yola çıktı', 'ok'], ['Sonraki adım', 'Perşembe günü ara', 'wait'], ['Sorumlu', 'Elif', 'plain']] } },
              { who: 'Okan Bey', does: 'Okan Bey numuneyi beğenir ve fiyat teklifi ister.', screen: { title: 'Satış fırsatı', rows: [['Numune', 'Beğenildi', 'ok'], ['Adım', 'Fiyat teklifi hazırlanacak', 'wait']] } },
            ] },
            { label: 'Kaydı okumadan arar ve fiyat söyler', steps: [
              { who: 'Elif', does: 'Okan Bey çarşamba günü numuneyi sorar. Elif bu sözü bilmiyor.', screen: { title: 'Okan Bey’in kaydı', rows: [['Son görüşme', 'Numune hâlâ gelmedi', 'stop'], ['Sonraki adım', 'Salı günkü iş yapılmadı', 'stop'], ['Sorumlu', 'Elif', 'plain']] } },
              { who: 'Satış müdürü', does: 'Müdür geciken adımı listede görür ve Elif’i uyarır.', screen: { title: 'Geciken işler', rows: [['Okan Bey, numune', 'Bir gün gecikti', 'stop'], ['Yapılacak iş', 'Numuneyi bugün gönderin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Müşteri kaydı', text: 'Telefon görüşmeleri, notlar ve verilen sözler aynı kayıtta durur. Yetkili temsilci bu kaydı aramadan önce okur.' },
        { title: 'Tarihli sonraki adım', text: 'Her görüşmenin sonunda yapılacak iş yazılır. İşin günü ve sorumlusu da kayıtta görünür.' },
        { title: 'Satış listesi', text: 'Müdür her satışın hangi adımda olduğunu görür. Geciken işler listede ayrı durur.' },
      ],
      limits: ['Ürün müşteriyi sizin yerinize aramaz. Görüşmeyi temsilciniz yapar.', 'Temsilcinin yazmadığı bir söz kayıtta görünmez.'],
    },
    'en-GB': {
      what: 'This product is meant to keep each customer’s conversations and promises in one record. CRM stands for customer relationship management.',
      who: [
        { role: 'Sales representative', gain: 'Reads what was discussed before calling the customer.' },
        { role: 'Sales manager', gain: 'Sees which step each sale has reached.' },
        { role: 'Customer', gain: 'Does not explain the same thing to every representative.' },
      ],
      before: ['Notes from conversations stay in the representative’s own notebook.', 'A promise is forgotten when the representative goes on holiday.', 'The manager asks about each sale one by one.'],
      after: ['Notes from conversations stay in the customer’s record.', 'The new representative sees the promise and its date.', 'The manager sees all sales and their steps in one list.'],
      flow: {
        title: 'Elif takes over Mert’s customer',
        story: 'Mert sells tiles for a tile company. The buyer, Okan, wants a sample before a price. Mert goes on holiday the next day.',
        steps: [
          { who: 'Mert', does: 'Mert writes down the conversation and sets the next step.', screen: { title: 'Okan’s record', rows: [['Last conversation', 'Wants a sample first', 'plain'], ['Next step', 'Send the sample on Tuesday', 'wait'], ['Person in charge', 'Mert', 'plain']] } },
          { who: 'Sales manager', does: 'The manager gives the customer to Elif during the holiday.', screen: { title: 'Okan’s record', rows: [['Last conversation', 'Wants a sample first', 'plain'], ['Next step', 'Send the sample on Tuesday', 'wait'], ['Person in charge', 'Elif', 'plain']] } },
        ],
        choice: {
          title: 'Elif starts work on Tuesday morning',
          options: [
            { label: 'Reads the record first, then sends the sample', steps: [
              { who: 'Elif', does: 'Elif sends the sample and plans a call for Thursday.', screen: { title: 'Okan’s record', rows: [['Last conversation', 'Sample is on its way', 'ok'], ['Next step', 'Call on Thursday', 'wait'], ['Person in charge', 'Elif', 'plain']] } },
              { who: 'Okan', does: 'Okan likes the sample and asks for a quote.', screen: { title: 'Sales opportunity', rows: [['Sample', 'Liked', 'ok'], ['Step', 'Quote to be prepared', 'wait']] } },
            ] },
            { label: 'Calls without reading the record and names a price', steps: [
              { who: 'Elif', does: 'On Wednesday Okan asks about the sample. Elif does not know about this promise.', screen: { title: 'Okan’s record', rows: [['Last conversation', 'Sample still has not come', 'stop'], ['Next step', 'Tuesday’s task was not done', 'stop'], ['Person in charge', 'Elif', 'plain']] } },
              { who: 'Sales manager', does: 'The manager sees the late step in the list and alerts Elif.', screen: { title: 'Late tasks', rows: [['Okan, sample', 'One day late', 'stop'], ['Next task', 'Send the sample today', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Customer record', text: 'Phone calls, notes and promises stay in the same record. An authorised representative reads it before calling.' },
        { title: 'Next step with a date', text: 'Each conversation ends with a written task. The record also shows its day and the person in charge.' },
        { title: 'List of sales', text: 'The manager sees which step each sale has reached. Late tasks stand apart in the list.' },
      ],
      limits: ['The product does not call customers for you. Your representative has the conversation.', 'A promise that the representative does not write down will not appear in the record.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Gespräche und Zusagen für jeden Kunden an einer Stelle sammeln. CRM steht für die Pflege von Kundenbeziehungen.',
      who: [
        { role: 'Vertrieb', gain: 'Liest vor dem Anruf, was besprochen wurde.' },
        { role: 'Vertriebsleitung', gain: 'Sieht, bei welchem Schritt jeder Verkauf steht.' },
        { role: 'Kundin oder Kunde', gain: 'Erklärt nicht jeder Ansprechperson dasselbe noch einmal.' },
      ],
      before: ['Gesprächsnotizen bleiben im eigenen Notizbuch.', 'Eine Zusage gerät im Urlaub in Vergessenheit.', 'Die Leitung fragt bei jedem Verkauf einzeln nach.'],
      after: ['Gesprächsnotizen stehen beim Kunden.', 'Die Vertretung sieht die Zusage und ihren Termin.', 'Die Leitung sieht alle Verkäufe mit ihren Schritten in einer Liste.'],
      flow: {
        title: 'Elif übernimmt einen Kunden von Mert',
        story: 'Mert verkauft Fliesen für einen Hersteller. Der Einkäufer Okan möchte vor dem Preis ein Muster. Mert geht am nächsten Tag in den Urlaub.',
        steps: [
          { who: 'Mert', does: 'Mert notiert das Gespräch und legt den nächsten Schritt fest.', screen: { title: 'Okans Eintrag', rows: [['Letztes Gespräch', 'Möchte zuerst ein Muster', 'plain'], ['Nächster Schritt', 'Muster am Dienstag senden', 'wait'], ['Zuständig', 'Mert', 'plain']] } },
          { who: 'Vertriebsleitung', does: 'Die Leitung gibt den Kunden während des Urlaubs an Elif.', screen: { title: 'Okans Eintrag', rows: [['Letztes Gespräch', 'Möchte zuerst ein Muster', 'plain'], ['Nächster Schritt', 'Muster am Dienstag senden', 'wait'], ['Zuständig', 'Elif', 'plain']] } },
        ],
        choice: {
          title: 'Elif beginnt am Dienstagmorgen',
          options: [
            { label: 'Liest erst den Eintrag und sendet dann das Muster', steps: [
              { who: 'Elif', does: 'Elif sendet das Muster und plant einen Anruf am Donnerstag.', screen: { title: 'Okans Eintrag', rows: [['Letztes Gespräch', 'Muster ist unterwegs', 'ok'], ['Nächster Schritt', 'Am Donnerstag anrufen', 'wait'], ['Zuständig', 'Elif', 'plain']] } },
              { who: 'Okan', does: 'Okan gefällt das Muster und er bittet um ein Angebot.', screen: { title: 'Verkaufschance', rows: [['Muster', 'Gefällt', 'ok'], ['Schritt', 'Angebot wird vorbereitet', 'wait']] } },
            ] },
            { label: 'Ruft ohne Blick in den Eintrag an und nennt einen Preis', steps: [
              { who: 'Elif', does: 'Am Mittwoch fragt Okan nach dem Muster. Elif weiß nichts von dieser Zusage.', screen: { title: 'Okans Eintrag', rows: [['Letztes Gespräch', 'Muster ist noch nicht da', 'stop'], ['Nächster Schritt', 'Aufgabe vom Dienstag ist offen', 'stop'], ['Zuständig', 'Elif', 'plain']] } },
              { who: 'Vertriebsleitung', does: 'Die Leitung sieht den verspäteten Schritt in der Liste und spricht Elif an.', screen: { title: 'Verspätete Aufgaben', rows: [['Okan, Muster', 'Einen Tag verspätet', 'stop'], ['Nächste Aufgabe', 'Muster heute senden', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eintrag für jeden Kunden', text: 'Anrufe, Notizen und Zusagen stehen an derselben Stelle. Berechtigte Personen lesen sie vor dem Anruf.' },
        { title: 'Nächster Schritt mit Termin', text: 'Am Ende jedes Gesprächs steht eine Aufgabe. Auch der Tag und die zuständige Person sind sichtbar.' },
        { title: 'Liste der Verkäufe', text: 'Die Leitung sieht, bei welchem Schritt jeder Verkauf steht. Verspätete Aufgaben stehen getrennt in der Liste.' },
      ],
      limits: ['Das Produkt ruft keine Kunden für Sie an. Das Gespräch führt Ihr Vertrieb.', 'Eine Zusage, die niemand notiert, erscheint nicht im Eintrag.'],
    },
  },
  'customer-data': {
    'tr-TR': {
      what: 'Bu ürün, mağazadan ve internet sitesinden gelen müşteri bilgilerini tek profilde toplamayı hedefliyor. Aynı kişiye ait olmayan kayıtları ayrı tutmayı da sağlayacak.',
      who: [
        { role: 'Veri sorumlusu', gain: 'Benzer kayıtları yan yana karşılaştırır.' },
        { role: 'Mağaza çalışanı', gain: 'Müşterinin internetten aldığı ürünü de görür.' },
        { role: 'Müşteri', gain: 'Başka birinin siparişiyle karşılaşmaz.' },
      ],
      before: ['Mağaza ve internet sitesi iki ayrı müşteri listesi tutuyor.', 'Çalışan benzer kayıtları tablolarda elle arıyor.', 'Aynı adı taşıyan iki kişi kolayca karışıyor.'],
      after: ['İki kaynaktan gelen bilgiler tek ekranda görünüyor.', 'Sistem benzer kayıtları bulup listeliyor.', 'Sorumlu emin olana kadar iki kayıt ayrı kalıyor.'],
      flow: {
        title: 'İki Ayşe Demir kaydı bulunuyor',
        story: 'Bir ayakkabı mağazasının internet sitesi de var. Ayşe Demir adı iki listede de geçiyor. Veri sorumlusu Kerem, kayıtların aynı kişiye ait olup olmadığını bilmiyor.',
        steps: [
          { who: 'corecore', does: 'Sistem aynı adı taşıyan iki kaydı yan yana getirir.', screen: { title: 'Benzer kayıtlar', rows: [['Ad', 'İkisinde de Ayşe Demir', 'plain'], ['Telefon', 'İki farklı numara', 'wait'], ['Profil', 'İki ayrı profil', 'wait']] } },
          { who: 'Kerem', does: 'Kerem iki kaydın ortak bir bilgisini arar.', screen: { title: 'Benzer kayıtlar', rows: [['Ad', 'İkisinde de Ayşe Demir', 'plain'], ['Telefon', 'İki farklı numara', 'wait'], ['E-posta', 'Mağaza kaydında yok', 'plain'], ['Profil', 'İki ayrı profil', 'wait']] } },
        ],
        choice: {
          title: 'Kerem iki kayıt için karar verir',
          options: [
            { label: 'Kayıtları ayrı tutar ve müşteriye sordurur', steps: [
              { who: 'Mağaza çalışanı', does: 'Ayşe Hanım mağazaya gelir. Çalışan ona internet üyeliğini sorar. Üyeliği yoktur.', screen: { title: 'Benzer kayıtlar', rows: [['Ad', 'İkisinde de Ayşe Demir', 'plain'], ['Telefon', 'Mağaza numarası doğrulandı', 'ok'], ['Profil', 'İki farklı kişi', 'ok']] } },
              { who: 'corecore', does: 'Sistem bu kararı saklar. Aynı iki kaydı yeniden önermez.', screen: { title: 'Karar kaydı', rows: [['Karar', 'Ayrı kalacak', 'ok'], ['Kararı veren', 'Kerem', 'plain']] } },
            ] },
            { label: 'Adlar aynı olduğu için kayıtları birleştirir', steps: [
              { who: 'corecore', does: 'Sistem iki kişinin siparişlerini tek profilde gösterir.', screen: { title: 'Ayşe Demir’in profili', rows: [['Telefon', 'İki numara aynı profilde', 'stop'], ['Siparişler', 'İki kişinin siparişi karıştı', 'stop'], ['Profil', 'Tek profil', 'stop']] } },
              { who: 'Kerem', does: 'Ayşe Hanım başkasının siparişi için mesaj alır. Kerem birleştirmeyi geri alır.', screen: { title: 'Karar kaydı', rows: [['Yanlış mesaj', 'Bir müşteriye gitti', 'stop'], ['Yapılacak iş', 'Siparişleri ayırın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek müşteri profili', text: 'Mağaza ve internet alışverişleri aynı kişinin profilinde toplanır. Her bilginin nereden geldiği görünür.' },
        { title: 'Benzer kayıt listesi', text: 'Sistem birbirine benzeyen kayıtları gösterir. Sorumlu aynı olan ve farklı olan bilgileri karşılaştırır.' },
        { title: 'Geri alınabilen birleştirme', text: 'Kimin hangi kayıtları birleştirdiği yazılır. Yanlış birleştirme yeniden ayrılır.' },
      ],
      limits: ['Ürün iki kaydın aynı kişiye ait olduğunu garanti etmez. Son kararı sizin ekibiniz verir.', 'Ürün müşteriden izin almaz. Bilgileri kullanma iznini şirketiniz alır.'],
    },
    'en-GB': {
      what: 'This product is meant to bring customer details from shop and website into one profile. It will also help to keep records of different people apart.',
      who: [
        { role: 'Data manager', gain: 'Compares similar records side by side.' },
        { role: 'Shop assistant', gain: 'Also sees what the customer bought online.' },
        { role: 'Customer', gain: 'Does not run into someone else’s order.' },
      ],
      before: ['The shop and the website keep two separate customer lists.', 'An employee searches tables by hand for similar records.', 'Two people with the same name are easily mixed up.'],
      after: ['Details from both sources appear on one screen.', 'The system finds similar records and lists them.', 'The two records stay apart until the data manager is sure.'],
      flow: {
        title: 'There are two records for Ayşe Demir',
        story: 'A shoe shop also has a website. The name Ayşe Demir is in both lists. Kerem, the data manager, does not know whether they are the same person.',
        steps: [
          { who: 'corecore', does: 'The system puts the two records with the same name side by side.', screen: { title: 'Similar records', rows: [['Name', 'Ayşe Demir in both', 'plain'], ['Phone', 'Two different numbers', 'wait'], ['Profile', 'Two separate profiles', 'wait']] } },
          { who: 'Kerem', does: 'Kerem looks for a detail that both records share.', screen: { title: 'Similar records', rows: [['Name', 'Ayşe Demir in both', 'plain'], ['Phone', 'Two different numbers', 'wait'], ['Email', 'Missing in the shop record', 'plain'], ['Profile', 'Two separate profiles', 'wait']] } },
        ],
        choice: {
          title: 'Kerem decides about the two records',
          options: [
            { label: 'Keeps the records apart and has the customer asked', steps: [
              { who: 'Shop assistant', does: 'Ayşe visits the shop. The assistant asks about her online account. She has none.', screen: { title: 'Similar records', rows: [['Name', 'Ayşe Demir in both', 'plain'], ['Phone', 'Shop number confirmed', 'ok'], ['Profile', 'Two different people', 'ok']] } },
              { who: 'corecore', does: 'The system saves this decision. It does not suggest the same two records again.', screen: { title: 'Decision record', rows: [['Decision', 'Stay separate', 'ok'], ['Decided by', 'Kerem', 'plain']] } },
            ] },
            { label: 'Merges the records because the names match', steps: [
              { who: 'corecore', does: 'The system shows the orders of two people in one profile.', screen: { title: 'Ayşe Demir’s profile', rows: [['Phone', 'Two numbers in one profile', 'stop'], ['Orders', 'Two people’s orders are mixed', 'stop'], ['Profile', 'One profile', 'stop']] } },
              { who: 'Kerem', does: 'Ayşe gets a message about someone else’s order. Kerem undoes the merge.', screen: { title: 'Decision record', rows: [['Wrong message', 'Went to one customer', 'stop'], ['Next task', 'Separate the orders', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One customer profile', text: 'Purchases in the shop and online come together in one person’s profile. The profile shows where each detail came from.' },
        { title: 'List of similar records', text: 'The system shows records that look alike. The data manager compares matching and differing details.' },
        { title: 'Merges that can be undone', text: 'The system notes who merged which records. A wrong merge can be separated again.' },
      ],
      limits: ['The product does not guarantee that two records belong to one person. Your team makes the final decision.', 'The product does not ask customers for consent. Your company obtains permission to use their details.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Kundendaten aus Laden und Website in einem Profil zusammenführen. Es soll auch helfen, Einträge verschiedener Personen getrennt zu halten.',
      who: [
        { role: 'Datenpflege', gain: 'Vergleicht ähnliche Einträge nebeneinander.' },
        { role: 'Verkauf im Laden', gain: 'Sieht auch, was im Internet gekauft wurde.' },
        { role: 'Kundin oder Kunde', gain: 'Stößt nicht auf fremde Bestellungen.' },
      ],
      before: ['Laden und Website führen zwei getrennte Kundenlisten.', 'Jemand sucht ähnliche Einträge von Hand in Tabellen.', 'Zwei Personen mit gleichem Namen werden leicht verwechselt.'],
      after: ['Daten aus beiden Quellen stehen auf einem Bildschirm.', 'Das System findet ähnliche Einträge und listet sie auf.', 'Beide Einträge bleiben getrennt, bis die Datenpflege sicher ist.'],
      flow: {
        title: 'Ayşe Demir steht zweimal in den Listen',
        story: 'Ein Schuhgeschäft hat auch eine Website. Der Name Ayşe Demir steht in beiden Listen. Kerem aus der Datenpflege weiß nicht, ob es dieselbe Person ist.',
        steps: [
          { who: 'corecore', does: 'Das System stellt die beiden Einträge mit gleichem Namen nebeneinander.', screen: { title: 'Ähnliche Einträge', rows: [['Name', 'Beide Male Ayşe Demir', 'plain'], ['Telefon', 'Zwei verschiedene Nummern', 'wait'], ['Profil', 'Zwei getrennte Profile', 'wait']] } },
          { who: 'Kerem', does: 'Kerem sucht eine Angabe, die in beiden Einträgen gleich ist.', screen: { title: 'Ähnliche Einträge', rows: [['Name', 'Beide Male Ayşe Demir', 'plain'], ['Telefon', 'Zwei verschiedene Nummern', 'wait'], ['E-Mail', 'Fehlt im Eintrag des Ladens', 'plain'], ['Profil', 'Zwei getrennte Profile', 'wait']] } },
        ],
        choice: {
          title: 'Kerem entscheidet über die beiden Einträge',
          options: [
            { label: 'Lässt die Einträge getrennt und die Kundin fragen', steps: [
              { who: 'Verkauf im Laden', does: 'Ayşe kommt in den Laden. Der Verkauf fragt nach ihrem Internetkonto. Sie hat keines.', screen: { title: 'Ähnliche Einträge', rows: [['Name', 'Beide Male Ayşe Demir', 'plain'], ['Telefon', 'Nummer aus dem Laden bestätigt', 'ok'], ['Profil', 'Zwei verschiedene Personen', 'ok']] } },
              { who: 'corecore', does: 'Das System speichert diese Entscheidung. Es schlägt dieselben Einträge nicht noch einmal vor.', screen: { title: 'Entscheidung', rows: [['Ergebnis', 'Bleiben getrennt', 'ok'], ['Entschieden von', 'Kerem', 'plain']] } },
            ] },
            { label: 'Führt die Einträge wegen des gleichen Namens zusammen', steps: [
              { who: 'corecore', does: 'Das System zeigt die Bestellungen von zwei Personen in einem Profil.', screen: { title: 'Profil von Ayşe Demir', rows: [['Telefon', 'Zwei Nummern in einem Profil', 'stop'], ['Bestellungen', 'Von zwei Personen vermischt', 'stop'], ['Profil', 'Ein Profil', 'stop']] } },
              { who: 'Kerem', does: 'Ayşe erhält eine Nachricht zu einer fremden Bestellung. Kerem macht die Zusammenführung rückgängig.', screen: { title: 'Entscheidung', rows: [['Falsche Nachricht', 'Ging an eine Kundin', 'stop'], ['Nächste Aufgabe', 'Bestellungen trennen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Profil pro Person', text: 'Einkäufe im Laden und im Internet stehen im selben Profil. Zu jeder Angabe ist die Herkunft sichtbar.' },
        { title: 'Liste ähnlicher Einträge', text: 'Das System zeigt Einträge, die sich ähneln. Die Datenpflege vergleicht gleiche und abweichende Angaben.' },
        { title: 'Zusammenführen und wieder trennen', text: 'Das System hält fest, wer welche Einträge zusammengeführt hat. Eine falsche Zusammenführung lässt sich wieder trennen.' },
      ],
      limits: ['Das Produkt garantiert nicht, dass zwei Einträge zur selben Person gehören. Die Entscheidung trifft Ihr Team.', 'Das Produkt holt keine Einwilligung ein. Die Erlaubnis zur Nutzung der Daten holt Ihr Unternehmen ein.'],
    },
  },
  'customer-success': {
    'tr-TR': {
      what: 'Bu ürün, müşterinin hizmetinizle hedefine ulaşıp ulaşmadığını göstermeyi hedefliyor. Müşterinin takıldığı adımı da müşteri yöneticisine gösterecek.',
      who: [
        { role: 'Müşteri yöneticisi', gain: 'Müşterinin hangi adımda takıldığını görür.' },
        { role: 'Eğitmen', gain: 'Eğitimi müşterinin takıldığı adıma göre hazırlar.' },
        { role: 'Müşteri', gain: 'Zaten bildiği konuyu yeniden dinlemez.' },
      ],
      before: ['Şirket, müşterinin zorlandığını ancak müşteri ayrılırken öğreniyor.', 'Her müşteri aynı genel eğitimi alıyor.', 'Müşterinin ilk hedefi kurulumdan sonra unutuluyor.'],
      after: ['Müşteri yöneticisi duran adımı erkenden görüyor.', 'Eğitmen yalnız eksik kalan adımı anlatıyor.', 'Hedef, müşterinin kaydında açık duruyor.'],
      flow: {
        title: 'Müşteri ilk aylık raporunu bitiremiyor',
        story: 'Bir otel zinciri yeni bir raporlama programı aldı. Otelin hedefi ilk aylık raporu kendi başına çıkarmak. Ay bitti, rapor hâlâ yarım.',
        steps: [
          { who: 'corecore', does: 'Sistem, hedef günü geçen müşteriyi listede öne alır.', screen: { title: 'Otelin ilerlemesi', rows: [['Kurulum', 'Tamamlandı', 'ok'], ['Veri girişi', 'Dört otelden biri eksik', 'wait'], ['İlk aylık rapor', 'Yarım kaldı', 'stop']] } },
          { who: 'Burcu', does: 'Müşteri yöneticisi Burcu oteli arar. Bir otelde kimse oda sayılarını girmemiştir.', screen: { title: 'Otelin ilerlemesi', rows: [['Kurulum', 'Tamamlandı', 'ok'], ['Veri girişi', 'Oda sayıları girilmedi', 'stop'], ['İlk aylık rapor', 'Veri girişini bekliyor', 'stop']] } },
        ],
        choice: {
          title: 'Burcu sonraki eğitimin konusunu seçer',
          options: [
            { label: 'Eğitimi veri girişi adımına ayırır', steps: [
              { who: 'Eğitmen', does: 'Eğitmen otel çalışanıyla oda sayılarını birlikte girer.', screen: { title: 'Otelin ilerlemesi', rows: [['Kurulum', 'Tamamlandı', 'ok'], ['Veri girişi', 'Dört otel de tamam', 'ok'], ['İlk aylık rapor', 'Hazırlanabilir', 'wait']] } },
              { who: 'Otel müdürü', does: 'Otel müdürü raporu kendi başına çıkarır. Burcu yeni hedefi yazar.', screen: { title: 'Müşteri hedefi', rows: [['İlk aylık rapor', 'Müşteri tamamladı', 'ok'], ['Yeni hedef', 'Aylık raporu zamanında çıkarmak', 'plain']] } },
            ] },
            { label: 'Bütün programı baştan anlatan eğitimi seçer', steps: [
              { who: 'Eğitmen', does: 'Eğitmen herkese genel eğitimi verir. Oda sayıları yine girilmez.', screen: { title: 'Otelin ilerlemesi', rows: [['Kurulum', 'Tamamlandı', 'ok'], ['Veri girişi', 'Oda sayıları hâlâ yok', 'stop'], ['İlk aylık rapor', 'Hâlâ yarım', 'stop']] } },
              { who: 'corecore', does: 'Sistem eğitimden sonra hedefin değişmediğini gösterir.', screen: { title: 'Müşteri hedefi', rows: [['İlk aylık rapor', 'İkinci ayda da yarım', 'stop'], ['Yapılacak iş', 'Veri girişi için arayın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Müşterinin hedefi', text: 'Müşteri neye ulaşmak istediğini söyler. Bu hedef müşterinin kaydında görünür.' },
        { title: 'Takılan adım', text: 'Sistem biten ve yarım kalan adımları ayırır. Müşteri yöneticisi önce duran adıma bakar.' },
        { title: 'Eğitim notları', text: 'Eğitmen anlattığı konuyu kayda yazar. Sonraki eğitim bu nota göre seçilir.' },
      ],
      limits: ['Ürün müşterinin sizinle kalacağını garanti etmez.', 'Müşterinin hedefini sistem belirlemez. Hedefi müşteriyle birlikte siz yazarsınız.'],
    },
    'en-GB': {
      what: 'This product is meant to show whether customers reach their goal with your service. It will also show the account manager where a customer is stuck.',
      who: [
        { role: 'Customer’s account manager', gain: 'Sees the step at which the customer is stuck.' },
        { role: 'Trainer', gain: 'Prepares training for the step that causes trouble.' },
        { role: 'Customer', gain: 'Does not listen again to things already known.' },
      ],
      before: ['The company learns about the customer’s trouble only when the customer leaves.', 'Every customer gets the same general training.', 'The customer’s first goal is forgotten after setup.'],
      after: ['The account manager sees a stalled step early.', 'The trainer explains only the missing step.', 'The goal stays visible in the customer’s record.'],
      flow: {
        title: 'The customer cannot finish the first monthly report',
        story: 'A hotel chain bought a new reporting application. Its goal is to produce the first monthly report unaided. The month is over and the report is half finished.',
        steps: [
          { who: 'corecore', does: 'The system moves a customer with a missed goal date up the list.', screen: { title: 'The hotel’s progress', rows: [['Setup', 'Complete', 'ok'], ['Data entry', 'One of four hotels is missing', 'wait'], ['First monthly report', 'Half finished', 'stop']] } },
          { who: 'Burcu', does: 'Burcu, the account manager, calls. Nobody at one hotel has entered the room numbers.', screen: { title: 'The hotel’s progress', rows: [['Setup', 'Complete', 'ok'], ['Data entry', 'Room numbers not entered', 'stop'], ['First monthly report', 'Waiting for data entry', 'stop']] } },
        ],
        choice: {
          title: 'Burcu chooses the topic of the next training session',
          options: [
            { label: 'Uses the session for the data entry step', steps: [
              { who: 'Trainer', does: 'The trainer enters the room numbers together with the hotel employee.', screen: { title: 'The hotel’s progress', rows: [['Setup', 'Complete', 'ok'], ['Data entry', 'All four hotels complete', 'ok'], ['First monthly report', 'Can be prepared', 'wait']] } },
              { who: 'Hotel manager', does: 'The hotel manager produces the report unaided. Burcu writes down the new goal.', screen: { title: 'Customer goal', rows: [['First monthly report', 'Finished by the customer', 'ok'], ['New goal', 'Produce the monthly report on time', 'plain']] } },
            ] },
            { label: 'Chooses training that explains the whole application again', steps: [
              { who: 'Trainer', does: 'The trainer gives everyone general training. The room numbers are still not entered.', screen: { title: 'The hotel’s progress', rows: [['Setup', 'Complete', 'ok'], ['Data entry', 'Room numbers still missing', 'stop'], ['First monthly report', 'Still half finished', 'stop']] } },
              { who: 'corecore', does: 'The system shows that the goal has not moved since the training.', screen: { title: 'Customer goal', rows: [['First monthly report', 'Half finished in month two as well', 'stop'], ['Next task', 'Call about data entry', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'The customer’s goal', text: 'The customer says what they want to achieve. This goal is visible in the customer’s record.' },
        { title: 'The step that is stuck', text: 'The system separates finished steps from unfinished ones. The account manager looks at the stalled step first.' },
        { title: 'Training notes', text: 'The trainer writes down what was covered. The next session is chosen from this note.' },
      ],
      limits: ['The product does not guarantee that a customer stays with you.', 'The system does not set the customer’s goal. You write it together with the customer.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll zeigen, ob Kunden mit Ihrer Leistung ihr Ziel erreichen. Die Kundenbetreuung soll auch sehen, bei welchem Schritt ein Kunde feststeckt.',
      who: [
        { role: 'Kundenbetreuung', gain: 'Sieht, bei welchem Schritt der Kunde feststeckt.' },
        { role: 'Schulung', gain: 'Bereitet die Schulung für genau diesen Schritt vor.' },
        { role: 'Kundin oder Kunde', gain: 'Hört Bekanntes nicht noch einmal.' },
      ],
      before: ['Das Unternehmen erfährt von Problemen erst, wenn der Kunde geht.', 'Jeder Kunde erhält dieselbe allgemeine Schulung.', 'Das erste Ziel des Kunden gerät nach der Einrichtung in Vergessenheit.'],
      after: ['Die Kundenbetreuung sieht einen stockenden Schritt früh.', 'Die Schulung erklärt nur den fehlenden Schritt.', 'Das Ziel bleibt beim Kunden sichtbar.'],
      flow: {
        title: 'Der Kunde kann den ersten Monatsbericht nicht abschließen',
        story: 'Eine Hotelkette hat ein neues Berichtsprogramm gekauft. Sie möchte den ersten Monatsbericht selbst erstellen. Der Monat ist vorbei und der Bericht ist halb fertig.',
        steps: [
          { who: 'corecore', does: 'Das System rückt einen Kunden mit verpasstem Zieltermin in der Liste nach oben.', screen: { title: 'Fortschritt der Hotels', rows: [['Einrichtung', 'Fertig', 'ok'], ['Dateneingabe', 'Eines von vier Hotels fehlt', 'wait'], ['Erster Monatsbericht', 'Halb fertig', 'stop']] } },
          { who: 'Burcu', does: 'Burcu aus der Kundenbetreuung ruft an. In einem Hotel fehlen die Zimmerzahlen.', screen: { title: 'Fortschritt der Hotels', rows: [['Einrichtung', 'Fertig', 'ok'], ['Dateneingabe', 'Zimmerzahlen nicht eingetragen', 'stop'], ['Erster Monatsbericht', 'Wartet auf die Dateneingabe', 'stop']] } },
        ],
        choice: {
          title: 'Burcu wählt das Thema der nächsten Schulung',
          options: [
            { label: 'Nutzt die Schulung für die Dateneingabe', steps: [
              { who: 'Schulung', does: 'Die Schulung trägt die Zimmerzahlen gemeinsam mit dem Hotel ein.', screen: { title: 'Fortschritt der Hotels', rows: [['Einrichtung', 'Fertig', 'ok'], ['Dateneingabe', 'Alle vier Hotels vollständig', 'ok'], ['Erster Monatsbericht', 'Kann erstellt werden', 'wait']] } },
              { who: 'Hotelleitung', does: 'Die Hotelleitung erstellt den Bericht selbst. Burcu trägt das neue Ziel ein.', screen: { title: 'Ziel des Kunden', rows: [['Erster Monatsbericht', 'Vom Kunden erstellt', 'ok'], ['Neues Ziel', 'Monatsbericht pünktlich erstellen', 'plain']] } },
            ] },
            { label: 'Wählt eine Schulung, die das ganze Programm neu erklärt', steps: [
              { who: 'Schulung', does: 'Alle erhalten eine allgemeine Schulung. Die Zimmerzahlen fehlen danach immer noch.', screen: { title: 'Fortschritt der Hotels', rows: [['Einrichtung', 'Fertig', 'ok'], ['Dateneingabe', 'Zimmerzahlen fehlen weiter', 'stop'], ['Erster Monatsbericht', 'Weiter halb fertig', 'stop']] } },
              { who: 'corecore', does: 'Das System zeigt, dass sich nach der Schulung nichts am Ziel geändert hat.', screen: { title: 'Ziel des Kunden', rows: [['Erster Monatsbericht', 'Auch im zweiten Monat halb fertig', 'stop'], ['Nächste Aufgabe', 'Wegen der Dateneingabe anrufen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Das Ziel des Kunden', text: 'Der Kunde sagt, was er erreichen möchte. Dieses Ziel ist beim Kunden sichtbar.' },
        { title: 'Der Schritt, der stockt', text: 'Das System trennt fertige von offenen Schritten. Die Kundenbetreuung schaut zuerst auf den stockenden Schritt.' },
        { title: 'Notizen zur Schulung', text: 'Nach jeder Schulung steht das Thema im Eintrag. Danach wird die nächste Schulung ausgewählt.' },
      ],
      limits: ['Das Produkt garantiert nicht, dass ein Kunde bei Ihnen bleibt.', 'Das System legt das Ziel nicht fest. Sie schreiben es gemeinsam mit dem Kunden auf.'],
    },
  },
  'digital-advertising': {
    'tr-TR': {
      what: 'Bu ürün, internet reklamlarına harcanan parayı ve gelen başvuruları aynı ekranda göstermeyi hedefliyor. Böylece hangi ilana para ayıracağınızı sonuca bakarak seçebileceksiniz.',
      who: [
        { role: 'Reklam sorumlusu', gain: 'Her ilanın bir başvuruyu kaça getirdiğini görür.' },
        { role: 'Pazarlama müdürü', gain: 'Bütçeyi değiştirmeden önce harcamayı inceler.' },
      ],
      before: ['Harcama bir ekranda, başvurular başka bir tabloda duruyor.', 'Ekip en çok tıklanan ilanı en iyi ilan sanıyor.', 'Bütçe değişikliğini kimin yaptığı bilinmiyor.'],
      after: ['Harcama ve başvurular ilanın yanında duruyor.', 'Ekip ilanları başvuru başına maliyete göre karşılaştırıyor.', 'Her bütçe değişikliğinin yanında bir ad yazıyor.'],
      flow: {
        title: 'Dil kursu iki ilandan birini seçiyor',
        story: 'Bir dil kursu iki ilan yayımlıyor. Her ilana 400 avro harcıyor. Reklam sorumlusu Deniz’in elinde 200 avro daha var.',
        steps: [
          { who: 'corecore', does: 'Sistem iki ilanın tıklamalarını ve başvurularını yan yana koyar.', screen: { title: 'İlan karşılaştırması', rows: [['Kitaplı ilan', '220 tıklama, 10 başvuru', 'plain'], ['Sınıflı ilan', '200 tıklama, 20 başvuru', 'plain'], ['Ek bütçe', '200 avro bekliyor', 'wait']] } },
          { who: 'corecore', does: 'Sistem harcamayı başvuru sayısına böler.', screen: { title: 'İlan karşılaştırması', rows: [['Kitaplı ilan', 'Bir başvuru 40 avro', 'wait'], ['Sınıflı ilan', 'Bir başvuru 20 avro', 'ok'], ['Ek bütçe', '200 avro bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Deniz ek bütçeyi bir ilana ayırır',
          options: [
            { label: 'Başvurusu daha ucuz olan sınıflı ilanı seçer', steps: [
              { who: 'Pazarlama müdürü', does: 'Müdür rakamları inceler ve değişikliği onaylar.', screen: { title: 'İlan karşılaştırması', rows: [['Kitaplı ilan', 'Bütçesi aynı kaldı', 'plain'], ['Sınıflı ilan', '200 avro eklendi', 'ok'], ['Ek bütçe', 'Onaylandı', 'ok']] } },
              { who: 'corecore', does: 'Örnekte sınıflı ilan 10 başvuru daha getirir.', screen: { title: 'Ek bütçenin sonucu', rows: [['Yeni başvuru', '10 kişi', 'ok'], ['Başvuru başına maliyet', '20 avro', 'ok']] } },
            ] },
            { label: 'Daha çok tıklanan kitaplı ilanı seçer', steps: [
              { who: 'Deniz', does: 'Deniz yalnız tıklama sayısına bakar ve parayı ekler.', screen: { title: 'İlan karşılaştırması', rows: [['Kitaplı ilan', '200 avro eklendi', 'stop'], ['Sınıflı ilan', 'Bütçesi aynı kaldı', 'plain'], ['Ek bütçe', 'Harcandı', 'plain']] } },
              { who: 'corecore', does: 'Örnekte aynı para yalnız 5 başvuru getirir.', screen: { title: 'Ek bütçenin sonucu', rows: [['Yeni başvuru', '5 kişi', 'stop'], ['Başvuru başına maliyet', '40 avro', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Başvuru başına maliyet', text: 'Sistem harcanan parayı gelen başvuruya böler. Bir başvurunun kaça geldiğini gösterir.' },
        { title: 'Yan yana ilanlar', text: 'İlanlar aynı günlerin rakamlarıyla karşılaştırılır. Böylece eski ilan yeni ilandan daha iyi görünmez.' },
        { title: 'Onaylı bütçe değişikliği', text: 'Sorumlu bütçeyi değiştirmek için istek yazar. Seçtiğiniz yönetici isteği onaylar.' },
      ],
      limits: ['Ürün bir ilanın başarılı olacağını garanti etmez.', 'Ürün bütçeyi kendi başına artırmaz. Bu kararı sizin ekibiniz verir.'],
    },
    'en-GB': {
      what: 'This product is meant to show online ad spending and applications received on one screen. You will then be able to choose where to spend by looking at results.',
      who: [
        { role: 'Advertising specialist', gain: 'Sees what one application costs with each ad.' },
        { role: 'Marketing manager', gain: 'Checks the spending before changing the budget.' },
      ],
      before: ['Spending is on one screen and applications are in another table.', 'The team thinks the ad with the most clicks is the best one.', 'Nobody knows who changed the budget.'],
      after: ['Spending and applications stand next to the ad.', 'The team compares ads by the cost of one application.', 'Every budget change has a name next to it.'],
      flow: {
        title: 'The language school chooses between two ads',
        story: 'A language school runs two ads. It spends €400 on each ad. Deniz, the advertising specialist, has another €200 to spend.',
        steps: [
          { who: 'corecore', does: 'The system puts the clicks and applications of both ads side by side.', screen: { title: 'Ad comparison', rows: [['Ad with books', '220 clicks, 10 applications', 'plain'], ['Ad with a classroom', '200 clicks, 20 applications', 'plain'], ['Extra budget', '€200 waiting', 'wait']] } },
          { who: 'corecore', does: 'The system divides the spending by the number of applications.', screen: { title: 'Ad comparison', rows: [['Ad with books', '€40 for one application', 'wait'], ['Ad with a classroom', '€20 for one application', 'ok'], ['Extra budget', '€200 waiting', 'wait']] } },
        ],
        choice: {
          title: 'Deniz gives the extra budget to one ad',
          options: [
            { label: 'Chooses the classroom ad, where an application costs less', steps: [
              { who: 'Marketing manager', does: 'The manager checks the figures and approves the change.', screen: { title: 'Ad comparison', rows: [['Ad with books', 'Budget stays the same', 'plain'], ['Ad with a classroom', '€200 added', 'ok'], ['Extra budget', 'Approved', 'ok']] } },
              { who: 'corecore', does: 'In this example the classroom ad brings 10 more applications.', screen: { title: 'Result of the extra budget', rows: [['New applications', '10 people', 'ok'], ['Cost of one application', '€20', 'ok']] } },
            ] },
            { label: 'Chooses the ad with books, which has more clicks', steps: [
              { who: 'Deniz', does: 'Deniz only looks at the number of clicks and adds the money.', screen: { title: 'Ad comparison', rows: [['Ad with books', '€200 added', 'stop'], ['Ad with a classroom', 'Budget stays the same', 'plain'], ['Extra budget', 'Spent', 'plain']] } },
              { who: 'corecore', does: 'In this example the same money brings only 5 applications.', screen: { title: 'Result of the extra budget', rows: [['New applications', '5 people', 'stop'], ['Cost of one application', '€40', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Cost of one application', text: 'The system divides the money spent by the applications received. It shows what one application costs.' },
        { title: 'Ads side by side', text: 'Ads are compared with figures from the same days. An older ad then has no unfair advantage.' },
        { title: 'Approved budget changes', text: 'The specialist writes a request to change the budget. A manager you choose approves the request.' },
      ],
      limits: ['The product does not guarantee that an ad will succeed.', 'The product does not raise a budget on its own. Your team makes this decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Ausgaben für Internetanzeigen und eingegangene Anmeldungen auf einem Bildschirm zeigen. So sollen Sie Ihr Werbegeld nach dem Ergebnis verteilen können.',
      who: [
        { role: 'Werbung', gain: 'Sieht bei jeder Anzeige, was eine Anmeldung kostet.' },
        { role: 'Marketingleitung', gain: 'Prüft die Ausgaben, bevor sie das Budget ändert.' },
      ],
      before: ['Ausgaben und Anmeldungen stehen in zwei verschiedenen Tabellen.', 'Das Team hält die Anzeige mit den meisten Klicks für die beste.', 'Niemand weiß, wer das Budget geändert hat.'],
      after: ['Ausgaben und Anmeldungen stehen neben der Anzeige.', 'Das Team vergleicht die Kosten für eine Anmeldung.', 'Neben jeder Budgetänderung steht ein Name.'],
      flow: {
        title: 'Die Sprachschule wählt zwischen zwei Anzeigen',
        story: 'Eine Sprachschule schaltet zwei Anzeigen. Für jede gibt sie 400 Euro aus. Deniz aus der Werbung hat noch 200 Euro übrig.',
        steps: [
          { who: 'corecore', does: 'Das System stellt Klicks und Anmeldungen beider Anzeigen nebeneinander.', screen: { title: 'Vergleich der Anzeigen', rows: [['Anzeige mit Büchern', '220 Klicks, 10 Anmeldungen', 'plain'], ['Anzeige mit Klassenraum', '200 Klicks, 20 Anmeldungen', 'plain'], ['Zusätzliches Budget', '200 Euro warten', 'wait']] } },
          { who: 'corecore', does: 'Das System teilt die Ausgaben durch die Zahl der Anmeldungen.', screen: { title: 'Vergleich der Anzeigen', rows: [['Anzeige mit Büchern', 'Eine Anmeldung kostet 40 Euro', 'wait'], ['Anzeige mit Klassenraum', 'Eine Anmeldung kostet 20 Euro', 'ok'], ['Zusätzliches Budget', '200 Euro warten', 'wait']] } },
        ],
        choice: {
          title: 'Deniz gibt das zusätzliche Budget einer Anzeige',
          options: [
            { label: 'Wählt den Klassenraum, weil dort eine Anmeldung weniger kostet', steps: [
              { who: 'Marketingleitung', does: 'Die Marketingleitung prüft die Zahlen und gibt die Änderung frei.', screen: { title: 'Vergleich der Anzeigen', rows: [['Anzeige mit Büchern', 'Budget bleibt gleich', 'plain'], ['Anzeige mit Klassenraum', '200 Euro mehr', 'ok'], ['Zusätzliches Budget', 'Freigegeben', 'ok']] } },
              { who: 'corecore', does: 'Im Beispiel bringt die Anzeige mit Klassenraum 10 weitere Anmeldungen.', screen: { title: 'Ergebnis des zusätzlichen Budgets', rows: [['Neue Anmeldungen', '10 Personen', 'ok'], ['Kosten für eine Anmeldung', '20 Euro', 'ok']] } },
            ] },
            { label: 'Wählt die Bücher, weil diese Anzeige mehr Klicks hat', steps: [
              { who: 'Deniz', does: 'Deniz schaut nur auf die Klicks und gibt das Geld dazu.', screen: { title: 'Vergleich der Anzeigen', rows: [['Anzeige mit Büchern', '200 Euro mehr', 'stop'], ['Anzeige mit Klassenraum', 'Budget bleibt gleich', 'plain'], ['Zusätzliches Budget', 'Ausgegeben', 'plain']] } },
              { who: 'corecore', does: 'Im Beispiel bringt dasselbe Geld nur 5 Anmeldungen.', screen: { title: 'Ergebnis des zusätzlichen Budgets', rows: [['Neue Anmeldungen', '5 Personen', 'stop'], ['Kosten für eine Anmeldung', '40 Euro', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kosten für eine Anmeldung', text: 'Das System teilt die Ausgaben durch die Anmeldungen. Es zeigt, was eine Anmeldung kostet.' },
        { title: 'Anzeigen nebeneinander', text: 'Anzeigen werden mit Zahlen derselben Tage verglichen. Eine ältere Anzeige wirkt dadurch nicht besser.' },
        { title: 'Freigabe für Budgetänderungen', text: 'Die Werbung beantragt eine Änderung des Budgets. Eine von Ihnen gewählte Leitung gibt sie frei.' },
      ],
      limits: ['Das Produkt garantiert nicht, dass eine Anzeige Erfolg hat.', 'Das Produkt erhöht kein Budget von selbst. Das entscheidet Ihr Team.'],
    },
  },
  'email-marketing': {
    'tr-TR': {
      what: 'Bu ürün, e-posta bültenini yalnız o konuyu seçen abonelere göndermeyi hedefliyor. Abone hangi konuları almak istediğini kendisi işaretleyecek.',
      who: [
        { role: 'Bülten editörü', gain: 'Her bülten için doğru alıcı listesini seçer.' },
        { role: 'Abone', gain: 'Yalnız istediği konularda e-posta alır.' },
      ],
      before: ['Her bülten bütün listeye gidiyor.', 'Abone istemediği konular yüzünden listeden çıkıyor.', 'Bozuk bağlantı ancak gönderimden sonra fark ediliyor.'],
      after: ['Bülten yalnız o konuyu seçenlere gidiyor.', 'Abone tek bir konuyu kapatıp listede kalıyor.', 'Editör bağlantıları gönderimden önce deniyor.'],
      flow: {
        title: 'Eğitim takvimi bültenle duyuruluyor',
        story: 'Bir müzenin bülteninde 900 abone var. Müze yeni eğitim takvimini duyuracak. Editör Naz alıcıları seçecek.',
        steps: [
          { who: 'Naz', does: 'Naz bülteni yazar ve konusunu eğitim olarak işaretler.', screen: { title: 'Eğitim bülteni', rows: [['Konu', 'Eğitim haberleri', 'plain'], ['Alıcılar', 'Henüz seçilmedi', 'wait'], ['Kayıt bağlantısı', 'Denenmedi', 'wait']] } },
          { who: 'corecore', does: 'Sistem bu konuyu seçen aboneleri sayar ve bağlantıyı dener.', screen: { title: 'Eğitim bülteni', rows: [['Konu', 'Eğitim haberleri', 'plain'], ['Alıcılar', '900 aboneden 300’ü seçti', 'wait'], ['Kayıt bağlantısı', 'Çalışıyor', 'ok']] } },
        ],
        choice: {
          title: 'Naz alıcı listesini belirler',
          options: [
            { label: 'Yalnız eğitim haberlerini seçenlere gönderir', steps: [
              { who: 'Naz', does: 'Naz gönderim gününü seçer. Bülten 300 kişiye gider.', screen: { title: 'Eğitim bülteni', rows: [['Konu', 'Eğitim haberleri', 'plain'], ['Alıcılar', '300 kişi, hepsi bu konuyu seçti', 'ok'], ['Kayıt bağlantısı', 'Çalışıyor', 'ok']] } },
              { who: 'Abone', does: 'Abone beklediği takvimi açar ve kayıt sayfasına gider.', screen: { title: 'Gönderim sonucu', rows: [['İstenmeyen bülten', 'Yok', 'ok'], ['Abonelik', 'Sürüyor', 'ok']] } },
            ] },
            { label: 'Bülteni 900 abonenin hepsine gönderir', steps: [
              { who: 'corecore', does: 'Sistem bu konuyu seçmeyen 600 kişi için uyarı gösterir. Naz yine de gönderir.', screen: { title: 'Eğitim bülteni', rows: [['Konu', 'Eğitim haberleri', 'plain'], ['Alıcılar', '600 kişi bu konuyu seçmedi', 'stop'], ['Kayıt bağlantısı', 'Çalışıyor', 'ok']] } },
              { who: 'Abone', does: 'Bazı aboneler istemedikleri bülteni görünce listeden tamamen çıkar.', screen: { title: 'Gönderim sonucu', rows: [['İstenmeyen bülten', '600 kişiye gitti', 'stop'], ['Abonelik', '40 kişi ayrıldı', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Konu seçimi', text: 'Abone hangi haberleri istediğini işaretler. Seçimini istediği gün değiştirir.' },
        { title: 'Gönderim öncesi kontrol', text: 'Sistem bağlantıları ve alıcı sayısını gösterir. Editör bunları gördükten sonra gönderir.' },
        { title: 'Listeden çıkma', text: 'Her bültende ayrılma bağlantısı bulunur. Ayrılan kişiye yeni bülten gitmez.' },
      ],
      limits: ['Ürün izin vermeyen kişileri alıcı yapmaz. İzinleri şirketiniz toplar.', 'Ürün bülteni her alıcının açacağını garanti etmez.'],
    },
    'en-GB': {
      what: 'This product is meant to send a newsletter only to subscribers who chose its topic. Subscribers will mark the topics they want themselves.',
      who: [
        { role: 'Newsletter editor', gain: 'Chooses the right list of recipients for each newsletter.' },
        { role: 'Subscriber', gain: 'Gets emails only about chosen topics.' },
      ],
      before: ['Every newsletter goes to the whole list.', 'Subscribers leave the list because of topics they do not want.', 'A broken link is noticed only after sending.'],
      after: ['The newsletter goes only to people who chose the topic.', 'A subscriber turns off one topic and stays on the list.', 'The editor tests the links before sending.'],
      flow: {
        title: 'A newsletter announces the training calendar',
        story: 'A museum’s newsletter has 900 subscribers. The museum wants to announce its new training calendar. Naz, the editor, will choose the recipients.',
        steps: [
          { who: 'Naz', does: 'Naz writes the newsletter and marks its topic as training.', screen: { title: 'Training newsletter', rows: [['Topic', 'Training news', 'plain'], ['Recipients', 'Not chosen yet', 'wait'], ['Registration link', 'Not tested', 'wait']] } },
          { who: 'corecore', does: 'The system counts the subscribers who chose this topic and tests the link.', screen: { title: 'Training newsletter', rows: [['Topic', 'Training news', 'plain'], ['Recipients', '300 of 900 subscribers chose it', 'wait'], ['Registration link', 'Works', 'ok']] } },
        ],
        choice: {
          title: 'Naz decides on the list of recipients',
          options: [
            { label: 'Sends only to people who chose training news', steps: [
              { who: 'Naz', does: 'Naz chooses the sending day. The newsletter goes to 300 people.', screen: { title: 'Training newsletter', rows: [['Topic', 'Training news', 'plain'], ['Recipients', '300 people, all chose this topic', 'ok'], ['Registration link', 'Works', 'ok']] } },
              { who: 'Subscriber', does: 'The subscriber opens the awaited calendar and goes to the registration page.', screen: { title: 'Result of sending', rows: [['Unwanted newsletters', 'None', 'ok'], ['Subscription', 'Continues', 'ok']] } },
            ] },
            { label: 'Sends the newsletter to all 900 subscribers', steps: [
              { who: 'corecore', does: 'The system warns that 600 people did not choose this topic. Naz sends it anyway.', screen: { title: 'Training newsletter', rows: [['Topic', 'Training news', 'plain'], ['Recipients', '600 people did not choose this topic', 'stop'], ['Registration link', 'Works', 'ok']] } },
              { who: 'Subscriber', does: 'Some subscribers see a newsletter they did not want and leave the list completely.', screen: { title: 'Result of sending', rows: [['Unwanted newsletters', 'Went to 600 people', 'stop'], ['Subscription', '40 people left', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Choice of topics', text: 'Subscribers mark the news they want. They can change their choice on any day.' },
        { title: 'Check before sending', text: 'The system shows the links and the number of recipients. The editor sends after seeing them.' },
        { title: 'Leaving the list', text: 'Every newsletter contains a link for leaving. People who leave get no further newsletters.' },
      ],
      limits: ['The product does not add people who gave no permission. Your company collects the permissions.', 'The product does not guarantee that every recipient opens the newsletter.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll einen Newsletter nur an Personen senden, die das Thema gewählt haben. Die gewünschten Themen soll jede Person selbst ankreuzen.',
      who: [
        { role: 'Redaktion', gain: 'Wählt für jeden Newsletter die passende Empfängerliste.' },
        { role: 'Abonnentin oder Abonnent', gain: 'Erhält nur E-Mails zu gewünschten Themen.' },
      ],
      before: ['Jeder Newsletter geht an die ganze Liste.', 'Menschen melden sich wegen unerwünschter Themen ganz ab.', 'Ein defekter Link fällt erst nach dem Versand auf.'],
      after: ['Der Newsletter geht nur an Personen, die das Thema gewählt haben.', 'Ein einzelnes Thema lässt sich abbestellen, das Abonnement bleibt.', 'Die Redaktion prüft die Links vor dem Versand.'],
      flow: {
        title: 'Ein Newsletter kündigt den Schulungskalender an',
        story: 'Der Newsletter eines Museums hat 900 Abonnements. Das Museum möchte den neuen Schulungskalender ankündigen. Naz aus der Redaktion wählt die Empfänger aus.',
        steps: [
          { who: 'Naz', does: 'Naz schreibt den Newsletter und wählt das Thema Schulung.', screen: { title: 'Newsletter zur Schulung', rows: [['Thema', 'Neues zu Schulungen', 'plain'], ['Empfänger', 'Noch nicht gewählt', 'wait'], ['Link zur Anmeldung', 'Nicht geprüft', 'wait']] } },
          { who: 'corecore', does: 'Das System zählt, wer dieses Thema gewählt hat, und prüft den Link.', screen: { title: 'Newsletter zur Schulung', rows: [['Thema', 'Neues zu Schulungen', 'plain'], ['Empfänger', '300 von 900 haben es gewählt', 'wait'], ['Link zur Anmeldung', 'Funktioniert', 'ok']] } },
        ],
        choice: {
          title: 'Naz legt die Empfängerliste fest',
          options: [
            { label: 'Sendet nur an Personen, die das Thema gewählt haben', steps: [
              { who: 'Naz', does: 'Naz wählt den Tag des Versands. Der Newsletter geht an 300 Personen.', screen: { title: 'Newsletter zur Schulung', rows: [['Thema', 'Neues zu Schulungen', 'plain'], ['Empfänger', '300 Personen, alle wählten das Thema', 'ok'], ['Link zur Anmeldung', 'Funktioniert', 'ok']] } },
              { who: 'Abonnentin', does: 'Die Abonnentin öffnet den erwarteten Kalender und geht zur Anmeldung.', screen: { title: 'Ergebnis des Versands', rows: [['Unerwünschte Newsletter', 'Keine', 'ok'], ['Abonnement', 'Läuft weiter', 'ok']] } },
            ] },
            { label: 'Sendet den Newsletter an alle 900', steps: [
              { who: 'corecore', does: 'Das System warnt, dass 600 Personen das Thema nicht wählten. Naz sendet trotzdem.', screen: { title: 'Newsletter zur Schulung', rows: [['Thema', 'Neues zu Schulungen', 'plain'], ['Empfänger', '600 wählten das Thema nicht', 'stop'], ['Link zur Anmeldung', 'Funktioniert', 'ok']] } },
              { who: 'Abonnentin', does: 'Einige Personen wollten diesen Newsletter nicht und melden sich ganz ab.', screen: { title: 'Ergebnis des Versands', rows: [['Unerwünschte Newsletter', 'Gingen an 600 Personen', 'stop'], ['Abonnement', '40 Personen abgemeldet', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Auswahl der Themen', text: 'Jede Person kreuzt die gewünschten Themen an. Die Auswahl lässt sich an jedem Tag ändern.' },
        { title: 'Prüfung vor dem Versand', text: 'Das System zeigt Links und Zahl der Empfänger. Die Redaktion sendet erst danach.' },
        { title: 'Abmelden', text: 'Jeder Newsletter enthält einen Link zum Abmelden. Wer sich abmeldet, erhält keine weiteren Newsletter.' },
      ],
      limits: ['Das Produkt nimmt niemanden ohne Erlaubnis auf. Die Erlaubnis holt Ihr Unternehmen ein.', 'Das Produkt garantiert nicht, dass alle den Newsletter öffnen.'],
    },
  },
  'help-desk': {
    'tr-TR': {
      what: 'Bu ürün, müşterinin sorununu bir talep kaydında çözülene kadar takip etmeyi hedefliyor. Talep başka ekibe geçse bile bilgiler aynı kayıtta kalacak.',
      who: [
        { role: 'Destek temsilcisi', gain: 'Talebin şu an kimde olduğunu görür.' },
        { role: 'Lojistik sorumlusu', gain: 'Kararı için gereken fotoğrafı talepte bulur.' },
        { role: 'Müşteri', gain: 'Sorununu bir kez anlatır.' },
      ],
      before: ['Talep ekip değiştirince bilgiler e-postada kalıyor.', 'Müşteri aynı fotoğrafı iki kez gönderiyor.', 'Cevabı kimin vereceği belli olmuyor.'],
      after: ['Yazışma ve fotoğraflar talebin içinde kalıyor.', 'Yeni ekip fotoğrafı talepte açıyor.', 'Talepte sorumlu ekip ve cevap günü yazıyor.'],
      flow: {
        title: 'Lamba kırık geliyor',
        story: 'Hakan internetten bir lamba alıyor. Kutuyu açınca camın kırık olduğunu görüyor. Destek ekibine yazıyor ve iki fotoğraf ekliyor.',
        steps: [
          { who: 'corecore', does: 'Sistem Hakan’ın mesajından bir talep açar.', screen: { title: 'Kırık lamba talebi', rows: [['Fotoğraf', 'İki fotoğraf ekli', 'ok'], ['Talep kimde', 'Destek ekibi', 'plain'], ['Ürün değişimi', 'Karar yok', 'wait']] } },
          { who: 'Sibel', does: 'Destek temsilcisi Sibel sipariş numarasını talebe ekler. Değişime lojistik ekibi karar verecek.', screen: { title: 'Kırık lamba talebi', rows: [['Fotoğraf', 'İki fotoğraf ekli', 'ok'], ['Talep kimde', 'Destek ekibi', 'plain'], ['Ürün değişimi', 'Lojistik karar verecek', 'wait']] } },
        ],
        choice: {
          title: 'Sibel işi lojistik ekibine iletir',
          options: [
            { label: 'Aynı talebi lojistik ekibine devreder', steps: [
              { who: 'Lojistik sorumlusu', does: 'Lojistik sorumlusu fotoğraflara bakar ve değişimi onaylar.', screen: { title: 'Kırık lamba talebi', rows: [['Fotoğraf', 'İki fotoğraf ekli', 'ok'], ['Talep kimde', 'Lojistik ekibi', 'plain'], ['Ürün değişimi', 'Onaylandı', 'ok']] } },
              { who: 'Sibel', does: 'Sibel yeni lambanın yola çıktığını Hakan’a yazar. Hakan lambayı alınca talep kapanır.', screen: { title: 'Talebin sonucu', rows: [['Yeni lamba', 'Teslim edildi', 'ok'], ['Talep', 'Kapandı', 'ok']] } },
            ] },
            { label: 'Lojistik ekibine ayrı bir e-posta yazar', steps: [
              { who: 'Lojistik sorumlusu', does: 'E-postada fotoğraf yoktur. Lojistik ekibi Hakan’dan fotoğrafları yeniden ister.', screen: { title: 'Kırık lamba talebi', rows: [['Fotoğraf', 'Lojistik ekibi görmedi', 'stop'], ['Talep kimde', 'Hâlâ destek ekibinde', 'stop'], ['Ürün değişimi', 'Karar yok', 'wait']] } },
              { who: 'corecore', does: 'Cevap günü geçer. Sistem talebi geciken işler listesine alır.', screen: { title: 'Geciken talepler', rows: [['Kırık lamba', 'Cevap günü geçti', 'stop'], ['Yapılacak iş', 'Talebi lojistiğe devredin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek talep kaydı', text: 'Mesajlar, fotoğraflar ve sipariş numarası aynı talepte durur. Talep başka ekibe geçince de bu kayıtta kalır.' },
        { title: 'Belli sorumlu', text: 'Her talebin o anda bir sorumlu ekibi vardır. Kararı kimin vereceği de yazılıdır.' },
        { title: 'Cevap günü', text: 'Her talepte bir cevap günü bulunur. Sistem geciken talepleri ayrı listeler.' },
      ],
      limits: ['Ürün iade veya değişim kararı vermez. Kararı yetkili ekibiniz verir.', 'Ürün kargoyu kendisi taşımaz ve teslim süresini garanti etmez.'],
    },
    'en-GB': {
      what: 'This product is meant to track a customer’s problem in one request until solved. The details will stay together even when another team takes over.',
      who: [
        { role: 'Support agent', gain: 'Sees who has the request right now.' },
        { role: 'Logistics coordinator', gain: 'Finds the photo needed for a decision in the request.' },
        { role: 'Customer', gain: 'Explains the problem once.' },
      ],
      before: ['Details stay in emails when a request changes teams.', 'The customer sends the same photo twice.', 'It is unclear who will answer.'],
      after: ['Messages and photos stay inside the request.', 'The next team opens the photo in the request.', 'The request names the team in charge and the answer date.'],
      flow: {
        title: 'A lamp arrives broken',
        story: 'Hakan buys a lamp online. He opens the box and sees that the glass is broken. He writes to the support team and adds two photos.',
        steps: [
          { who: 'corecore', does: 'The system opens a request from Hakan’s message.', screen: { title: 'Broken lamp request', rows: [['Photos', 'Two photos attached', 'ok'], ['Who has the request', 'Support team', 'plain'], ['Replacement', 'No decision', 'wait']] } },
          { who: 'Sibel', does: 'Sibel, the support agent, adds the order number. The logistics team decides on the replacement.', screen: { title: 'Broken lamp request', rows: [['Photos', 'Two photos attached', 'ok'], ['Who has the request', 'Support team', 'plain'], ['Replacement', 'Logistics will decide', 'wait']] } },
        ],
        choice: {
          title: 'Sibel passes the work to the logistics team',
          options: [
            { label: 'Hands over the same request to the logistics team', steps: [
              { who: 'Logistics coordinator', does: 'The coordinator looks at the photos and approves the replacement.', screen: { title: 'Broken lamp request', rows: [['Photos', 'Two photos attached', 'ok'], ['Who has the request', 'Logistics team', 'plain'], ['Replacement', 'Approved', 'ok']] } },
              { who: 'Sibel', does: 'Sibel tells Hakan that the new lamp is on its way. The request closes after delivery.', screen: { title: 'Result of the request', rows: [['New lamp', 'Delivered', 'ok'], ['Request', 'Closed', 'ok']] } },
            ] },
            { label: 'Writes a separate email to the logistics team', steps: [
              { who: 'Logistics coordinator', does: 'The email has no photos. The logistics team asks Hakan for them again.', screen: { title: 'Broken lamp request', rows: [['Photos', 'Logistics team has not seen them', 'stop'], ['Who has the request', 'Still the support team', 'stop'], ['Replacement', 'No decision', 'wait']] } },
              { who: 'corecore', does: 'The answer date passes. The system moves the request to the list of late work.', screen: { title: 'Late requests', rows: [['Broken lamp', 'Answer date has passed', 'stop'], ['Next task', 'Hand the request to logistics', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One request record', text: 'Messages, photos and the order number stay in the same request. No detail is lost when it changes hands.' },
        { title: 'A clear owner', text: 'Every request has one team in charge at any moment. It also says who makes the decision.' },
        { title: 'Answer date', text: 'Every request has a date for the answer. The system lists late requests separately.' },
      ],
      limits: ['The product does not decide on returns or replacements. Your authorised team decides.', 'The product does not carry parcels and does not guarantee a delivery time.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll das Problem eines Kunden in einer Anfrage verfolgen, bis es gelöst ist. Alle Angaben sollen zusammenbleiben, auch wenn ein anderes Team übernimmt.',
      who: [
        { role: 'Kundenservice', gain: 'Sieht, wer die Anfrage gerade bearbeitet.' },
        { role: 'Logistik', gain: 'Findet das nötige Foto direkt in der Anfrage.' },
        { role: 'Kundin oder Kunde', gain: 'Schildert das Problem nur einmal.' },
      ],
      before: ['Beim Wechsel des Teams bleiben Angaben in E-Mails liegen.', 'Der Kunde schickt dasselbe Foto zweimal.', 'Es ist unklar, wer antwortet.'],
      after: ['Nachrichten und Fotos bleiben in der Anfrage.', 'Das nächste Team öffnet das Foto in der Anfrage.', 'Die Anfrage nennt das zuständige Team und den Antworttermin.'],
      flow: {
        title: 'Eine Lampe kommt zerbrochen an',
        story: 'Hakan kauft im Internet eine Lampe. Beim Auspacken sieht er, dass das Glas zerbrochen ist. Er schreibt dem Kundenservice und fügt zwei Fotos hinzu.',
        steps: [
          { who: 'corecore', does: 'Das System legt aus Hakans Nachricht eine Anfrage an.', screen: { title: 'Anfrage zur Lampe', rows: [['Fotos', 'Zwei Fotos angehängt', 'ok'], ['Wer bearbeitet sie', 'Kundenservice', 'plain'], ['Umtausch', 'Keine Entscheidung', 'wait']] } },
          { who: 'Sibel', does: 'Sibel vom Kundenservice ergänzt die Bestellnummer. Über den Umtausch entscheidet die Logistik.', screen: { title: 'Anfrage zur Lampe', rows: [['Fotos', 'Zwei Fotos angehängt', 'ok'], ['Wer bearbeitet sie', 'Kundenservice', 'plain'], ['Umtausch', 'Logistik entscheidet', 'wait']] } },
        ],
        choice: {
          title: 'Sibel gibt die Arbeit an die Logistik weiter',
          options: [
            { label: 'Übergibt dieselbe Anfrage an die Logistik', steps: [
              { who: 'Logistik', does: 'Die Logistik sieht sich die Fotos an und genehmigt den Umtausch.', screen: { title: 'Anfrage zur Lampe', rows: [['Fotos', 'Zwei Fotos angehängt', 'ok'], ['Wer bearbeitet sie', 'Logistik', 'plain'], ['Umtausch', 'Genehmigt', 'ok']] } },
              { who: 'Sibel', does: 'Sibel schreibt Hakan, dass die neue Lampe unterwegs ist. Nach der Lieferung ist die Anfrage geschlossen.', screen: { title: 'Ergebnis der Anfrage', rows: [['Neue Lampe', 'Geliefert', 'ok'], ['Anfrage', 'Geschlossen', 'ok']] } },
            ] },
            { label: 'Schreibt der Logistik eine eigene E-Mail', steps: [
              { who: 'Logistik', does: 'In der E-Mail fehlen die Fotos. Die Logistik bittet Hakan noch einmal darum.', screen: { title: 'Anfrage zur Lampe', rows: [['Fotos', 'Logistik hat sie nicht gesehen', 'stop'], ['Wer bearbeitet sie', 'Weiter der Kundenservice', 'stop'], ['Umtausch', 'Keine Entscheidung', 'wait']] } },
              { who: 'corecore', does: 'Der Antworttermin verstreicht. Das System setzt die Anfrage auf die Liste verspäteter Arbeiten.', screen: { title: 'Verspätete Anfragen', rows: [['Zerbrochene Lampe', 'Antworttermin ist vorbei', 'stop'], ['Nächste Aufgabe', 'Anfrage an die Logistik übergeben', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eine Anfrage für alles', text: 'Nachrichten, Fotos und Bestellnummer stehen in derselben Anfrage. Auch nach einer Übergabe bleiben sie dort.' },
        { title: 'Klare Zuständigkeit', text: 'Für jede Anfrage ist immer ein Team zuständig. Auch wer entscheidet, steht dabei.' },
        { title: 'Antworttermin', text: 'Jede Anfrage hat einen Termin für die Antwort. Das System listet verspätete Anfragen getrennt auf.' },
      ],
      limits: ['Das Produkt entscheidet nicht über Rückgabe oder Umtausch. Das entscheidet Ihr zuständiges Team.', 'Das Produkt befördert keine Pakete und garantiert keine Lieferzeit.'],
    },
  },
  'live-chat': {
    'tr-TR': {
      what: 'Bu ürün, internet sitenizdeki ziyaretçinin o anda temsilciye yazmasını sağlamayı hedefliyor. Ziyaretçi alışveriş sayfasından ayrılmadan cevap alacak.',
      who: [
        { role: 'Ziyaretçi', gain: 'Takıldığı anda yardım ister.' },
        { role: 'Sohbet temsilcisi', gain: 'Ziyaretçiyle yazışırken önceki mesajları da görür.' },
        { role: 'Mağaza yöneticisi', gain: 'Ziyaretçilerin en çok nerede takıldığını öğrenir.' },
      ],
      before: ['Ziyaretçi e-posta yazıyor ve cevabı bekliyor.', 'Temsilci ziyaretçinin hangi adımda kaldığını bilmiyor.', 'Ziyaretçi cevap gelmeden siteden çıkıyor.'],
      after: ['Ziyaretçi sohbet penceresine yazıyor.', 'Temsilci önce hangi ekranın açık olduğunu soruyor.', 'Ziyaretçi aynı sayfada kalıp siparişini tamamlıyor.'],
      flow: {
        title: 'Ziyaretçi teslimat seçeneğini bulamıyor',
        story: 'Lale internetten bir çanta almak istiyor. Ödeme sayfasında teslimat seçeneklerini göremiyor. Sohbet penceresini açıp temsilciye yazıyor.',
        steps: [
          { who: 'Lale', does: 'Lale teslimat seçeneklerini bulamadığını yazar.', screen: { title: 'Sohbet', rows: [['Lale’nin mesajı', 'Teslimat seçeneği göremiyorum', 'plain'], ['Temsilci', 'Aranıyor', 'wait'], ['Sipariş', 'Tamamlanmadı', 'wait']] } },
          { who: 'corecore', does: 'Sistem sohbeti boştaki temsilci Onur’a verir.', screen: { title: 'Sohbet', rows: [['Lale’nin mesajı', 'Teslimat seçeneği göremiyorum', 'plain'], ['Temsilci', 'Onur bağlandı', 'ok'], ['Sipariş', 'Tamamlanmadı', 'wait']] } },
        ],
        choice: {
          title: 'Onur Lale’ye cevap yazar',
          options: [
            { label: 'Önce hangi ekranın açık olduğunu sorar', steps: [
              { who: 'Onur', does: 'Lale adres ekranında olduğunu yazar. Onur önce adres seçmesini söyler.', screen: { title: 'Sohbet', rows: [['Lale’nin mesajı', 'Adres ekranındayım', 'ok'], ['Temsilci', 'Sonraki adımı yazdı', 'ok'], ['Sipariş', 'Adres bekliyor', 'wait']] } },
              { who: 'Lale', does: 'Lale adresini seçer. Teslimat seçenekleri görünür ve siparişi tamamlar.', screen: { title: 'Lale’nin ekranı', rows: [['Teslimat seçenekleri', 'Görünüyor', 'ok'], ['Sipariş', 'Tamamlandı', 'ok']] } },
            ] },
            { label: 'Yardım sayfasının bağlantısını gönderir', steps: [
              { who: 'Onur', does: 'Onur soru sormaz. Uzun bir yardım sayfasının bağlantısını yazar.', screen: { title: 'Sohbet', rows: [['Lale’nin mesajı', 'Aradığımı orada bulamadım', 'stop'], ['Temsilci', 'Ekranı sormadı', 'stop'], ['Sipariş', 'Tamamlanmadı', 'wait']] } },
              { who: 'Lale', does: 'Lale sayfadan çıkar. Çanta sepette kalır.', screen: { title: 'Lale’nin ekranı', rows: [['Teslimat seçenekleri', 'Görünmüyor', 'stop'], ['Sipariş', 'Yarım kaldı', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Sayfadan ayrılmadan yazışma', text: 'Sohbet penceresi alışveriş sayfasının üstünde açılır. Ziyaretçinin sepeti olduğu gibi kalır.' },
        { title: 'Boştaki temsilci', text: 'Sistem yeni sohbeti uygun temsilciye verir. Temsilci yoksa ziyaretçi bunu hemen görür.' },
        { title: 'Önceki mesajlar', text: 'Yetkili temsilci aynı ziyaretçinin eski yazışmasını okur. Ziyaretçi sorusunu baştan anlatmaz.' },
      ],
      limits: ['Ürün ziyaretçinin ekranını temsilciye göstermez. Temsilci hangi ekranın açık olduğunu sorar.', 'Ürün temsilcinin yerine geçmez. Cevap vermek için ekibinizden birinin çevrim içi olması gerekir.'],
    },
    'en-GB': {
      what: 'This product is meant to let website visitors write to an agent straight away. They will get an answer without leaving the shopping page.',
      who: [
        { role: 'Visitor', gain: 'Asks for help at the moment of getting stuck.' },
        { role: 'Chat agent', gain: 'Also sees earlier messages while writing to the visitor.' },
        { role: 'Shop manager', gain: 'Learns where visitors get stuck most often.' },
      ],
      before: ['The visitor writes an email and waits for an answer.', 'The agent does not know which step the visitor has reached.', 'The visitor leaves the site before an answer comes.'],
      after: ['The visitor writes in the chat window.', 'The agent first asks which screen is open.', 'The visitor stays on the page and completes the order.'],
      flow: {
        title: 'A visitor cannot find the delivery options',
        story: 'Lale wants to buy a bag online. She cannot see any delivery options on the payment page. She opens the chat window and writes to an agent.',
        steps: [
          { who: 'Lale', does: 'Lale writes that she cannot find the delivery options.', screen: { title: 'Chat', rows: [['Lale’s message', 'I see no delivery options', 'plain'], ['Agent', 'Being found', 'wait'], ['Order', 'Not completed', 'wait']] } },
          { who: 'corecore', does: 'The system gives the chat to Onur, an agent who is free.', screen: { title: 'Chat', rows: [['Lale’s message', 'I see no delivery options', 'plain'], ['Agent', 'Onur has joined', 'ok'], ['Order', 'Not completed', 'wait']] } },
        ],
        choice: {
          title: 'Onur writes an answer to Lale',
          options: [
            { label: 'First asks which screen is open', steps: [
              { who: 'Onur', does: 'Lale writes that she is on the address screen. Onur tells her to choose an address first.', screen: { title: 'Chat', rows: [['Lale’s message', 'I am on the address screen', 'ok'], ['Agent', 'Wrote the next step', 'ok'], ['Order', 'Waiting for an address', 'wait']] } },
              { who: 'Lale', does: 'Lale chooses her address. The delivery options appear and she completes the order.', screen: { title: 'Lale’s screen', rows: [['Delivery options', 'Visible', 'ok'], ['Order', 'Completed', 'ok']] } },
            ] },
            { label: 'Sends a link to the help page', steps: [
              { who: 'Onur', does: 'Onur asks nothing. He sends a link to a long help page.', screen: { title: 'Chat', rows: [['Lale’s message', 'I could not find it there', 'stop'], ['Agent', 'Did not ask about the screen', 'stop'], ['Order', 'Not completed', 'wait']] } },
              { who: 'Lale', does: 'Lale leaves the page. The bag stays in the basket.', screen: { title: 'Lale’s screen', rows: [['Delivery options', 'Not visible', 'stop'], ['Order', 'Left unfinished', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Writing without leaving the page', text: 'The chat window opens on top of the shopping page. The visitor’s basket stays as it is.' },
        { title: 'An agent who is free', text: 'The system gives a new chat to a suitable agent. If nobody is there, the visitor sees this immediately.' },
        { title: 'Earlier messages', text: 'An authorised agent reads the visitor’s older messages. The visitor does not explain everything again.' },
      ],
      limits: ['The product does not show the visitor’s screen to the agent. The agent asks which screen is open.', 'The product does not replace the agent. Someone from your team has to be online to answer.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Besucher Ihrer Website sofort an Ihr Team schreiben können. Sie sollen eine Antwort erhalten, ohne die Einkaufsseite zu verlassen.',
      who: [
        { role: 'Besucherin oder Besucher', gain: 'Bittet genau dann um Hilfe, wenn es nicht weitergeht.' },
        { role: 'Chatberatung', gain: 'Sieht beim Schreiben auch frühere Nachrichten.' },
        { role: 'Leitung des Onlineshops', gain: 'Erfährt, wo Besucher am häufigsten nicht weiterkommen.' },
      ],
      before: ['Die Besucherin schreibt eine E-Mail und wartet auf Antwort.', 'Die Beratung weiß nicht, bei welchem Schritt die Besucherin ist.', 'Die Besucherin verlässt die Seite, bevor eine Antwort kommt.'],
      after: ['Die Besucherin schreibt im Chatfenster.', 'Die Beratung fragt zuerst, welche Seite geöffnet ist.', 'Die Besucherin bleibt auf der Seite und schließt die Bestellung ab.'],
      flow: {
        title: 'Eine Besucherin findet die Lieferoptionen nicht',
        story: 'Lale möchte im Internet eine Tasche kaufen. Auf der Zahlungsseite sieht sie keine Lieferoptionen. Sie öffnet das Chatfenster und schreibt der Beratung.',
        steps: [
          { who: 'Lale', does: 'Lale schreibt, dass sie die Lieferoptionen nicht findet.', screen: { title: 'Chat', rows: [['Nachricht von Lale', 'Ich sehe keine Lieferoptionen', 'plain'], ['Beratung', 'Wird gesucht', 'wait'], ['Bestellung', 'Nicht abgeschlossen', 'wait']] } },
          { who: 'corecore', does: 'Das System gibt den Chat an Onur, der gerade frei ist.', screen: { title: 'Chat', rows: [['Nachricht von Lale', 'Ich sehe keine Lieferoptionen', 'plain'], ['Beratung', 'Onur ist verbunden', 'ok'], ['Bestellung', 'Nicht abgeschlossen', 'wait']] } },
        ],
        choice: {
          title: 'Onur schreibt Lale eine Antwort',
          options: [
            { label: 'Fragt zuerst, welche Seite geöffnet ist', steps: [
              { who: 'Onur', does: 'Lale schreibt, dass sie bei der Adresse ist. Onur bittet sie, zuerst eine Adresse zu wählen.', screen: { title: 'Chat', rows: [['Nachricht von Lale', 'Ich bin bei der Adresse', 'ok'], ['Beratung', 'Hat den nächsten Schritt genannt', 'ok'], ['Bestellung', 'Wartet auf die Adresse', 'wait']] } },
              { who: 'Lale', does: 'Lale wählt ihre Adresse. Die Lieferoptionen erscheinen und sie schließt die Bestellung ab.', screen: { title: 'Lales Bildschirm', rows: [['Lieferoptionen', 'Sichtbar', 'ok'], ['Bestellung', 'Abgeschlossen', 'ok']] } },
            ] },
            { label: 'Schickt einen Link zur Hilfeseite', steps: [
              { who: 'Onur', does: 'Onur fragt nicht nach. Er schickt einen Link zu einer langen Hilfeseite.', screen: { title: 'Chat', rows: [['Nachricht von Lale', 'Dort finde ich es nicht', 'stop'], ['Beratung', 'Hat nicht nach der Seite gefragt', 'stop'], ['Bestellung', 'Nicht abgeschlossen', 'wait']] } },
              { who: 'Lale', does: 'Lale verlässt die Seite. Die Tasche bleibt im Warenkorb.', screen: { title: 'Lales Bildschirm', rows: [['Lieferoptionen', 'Nicht sichtbar', 'stop'], ['Bestellung', 'Abgebrochen', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Schreiben, ohne die Seite zu verlassen', text: 'Das Chatfenster öffnet sich über der Einkaufsseite. Der Warenkorb bleibt unverändert.' },
        { title: 'Wer gerade frei ist', text: 'Das System gibt einen neuen Chat an eine passende Person. Ist niemand da, sieht die Besucherin das sofort.' },
        { title: 'Frühere Nachrichten', text: 'Berechtigte Personen lesen ältere Nachrichten derselben Besucherin. Sie muss nicht alles neu erklären.' },
      ],
      limits: ['Das Produkt zeigt der Beratung nicht den Bildschirm der Besucher. Die Beratung fragt nach der geöffneten Seite.', 'Das Produkt ersetzt die Beratung nicht. Für eine Antwort muss jemand aus Ihrem Team online sein.'],
    },
  },
  'local-seo': {
    'tr-TR': {
      what: 'Bu ürün, insanların işletmenizi aramada doğru bilgilerle bulmasını kolaylaştırmayı hedefliyor. SEO, bir siteyi arama sonuçlarında kolay bulunur yapma işidir.',
      who: [
        { role: 'Şube müdürü', gain: 'Kendi şubesinin saatlerini günceller.' },
        { role: 'Site sorumlusu', gain: 'Hangi bilginin nerede eski kaldığını görür.' },
        { role: 'Müşteri', gain: 'Aramada doğru saati ve adresi görür.' },
      ],
      before: ['Saatler sitede başka, arama sonucunda başka yazıyor.', 'Sorumlu her şubeyi tek tek arayıp soruyor.', 'Müşteri kapalı sandığı şubeye gitmiyor.'],
      after: ['Sistem uyuşmayan saatleri yan yana gösteriyor.', 'Şube müdürü kendi bilgisini düzeltiyor.', 'Müşteri aramada güncel saati görüyor.'],
      flow: {
        title: 'Şube cumartesi günleri de açılıyor',
        story: 'Bir gözlükçünün Kadıköy şubesi cumartesi günleri de çalışmaya başlıyor. Saatler 10.00 ile 16.00 arasında. Şube müdürü Pınar bunu müşterilere duyurmak istiyor.',
        steps: [
          { who: 'Pınar', does: 'Pınar yeni saatleri şubenin kaydına yazar.', screen: { title: 'Kadıköy şubesi, cumartesi', rows: [['Şubenin kaydı', '10.00 ile 16.00 arası açık', 'ok'], ['Sitedeki şube sayfası', 'Kapalı yazıyor', 'wait'], ['Arama sonucu', 'Kapalı yazıyor', 'wait']] } },
          { who: 'corecore', does: 'Sistem kayda uymayan iki yeri Pınar’a gösterir.', screen: { title: 'Kadıköy şubesi, cumartesi', rows: [['Şubenin kaydı', '10.00 ile 16.00 arası açık', 'ok'], ['Sitedeki şube sayfası', 'Kayda uymuyor', 'stop'], ['Arama sonucu', 'Kayda uymuyor', 'stop']] } },
        ],
        choice: {
          title: 'Pınar eski saatleri düzeltir',
          options: [
            { label: 'Hem siteyi hem arama kaydını günceller', steps: [
              { who: 'Pınar', does: 'Pınar iki yerde de aynı saati yazar.', screen: { title: 'Kadıköy şubesi, cumartesi', rows: [['Şubenin kaydı', '10.00 ile 16.00 arası açık', 'ok'], ['Sitedeki şube sayfası', 'Güncellendi', 'ok'], ['Arama sonucu', 'Güncellendi', 'ok']] } },
              { who: 'Müşteri', does: 'Müşteri cumartesi sabahı telefonunda gözlükçü arar. Şubeyi açık görür ve gider.', screen: { title: 'Müşterinin telefonu', rows: [['Kadıköy şubesi', 'Şimdi açık', 'ok'], ['Kapanış saati', '16.00', 'plain']] } },
            ] },
            { label: 'Yalnız siteyi günceller', steps: [
              { who: 'Pınar', does: 'Pınar arama kaydını unutur.', screen: { title: 'Kadıköy şubesi, cumartesi', rows: [['Şubenin kaydı', '10.00 ile 16.00 arası açık', 'ok'], ['Sitedeki şube sayfası', 'Güncellendi', 'ok'], ['Arama sonucu', 'Hâlâ kapalı yazıyor', 'stop']] } },
              { who: 'Müşteri', does: 'Müşteri aramada şubeyi kapalı görür. Başka bir gözlükçüye gider.', screen: { title: 'Müşterinin telefonu', rows: [['Kadıköy şubesi', 'Kapalı görünüyor', 'stop'], ['Gerçek durum', 'Şube açık', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Uyuşmayan bilgiler', text: 'Sistem şube kaydını siteyle ve arama sonucuyla karşılaştırır. Farklı olan saati, adresi veya telefonu gösterir.' },
        { title: 'Şubeye ayrı yetki', text: 'Her müdür yalnız kendi şubesinin bilgisini değiştirir. Diğer şubelerin bilgisi aynı kalır.' },
        { title: 'Sayfa kontrolü', text: 'Sistem başlığı veya açıklaması eksik sayfaları listeler. Site sorumlusu bu sayfaları tamamlar.' },
      ],
      limits: ['Ürün aramada ilk sıraya çıkmayı garanti etmez. Sırayı arama motoru belirler.', 'Arama motoru yeni saati hemen göstermeyebilir.'],
    },
    'en-GB': {
      what: 'This product is meant to help people find your business with the right details. SEO means making a site easy to find in search results.',
      who: [
        { role: 'Branch manager', gain: 'Updates the opening hours of their own branch.' },
        { role: 'Website manager', gain: 'Sees which detail is out of date and where.' },
        { role: 'Customer', gain: 'Sees the right hours and address in a search.' },
      ],
      before: ['The website and the search result show different hours.', 'The website manager calls every branch to ask.', 'Customers stay away from a branch they believe is closed.'],
      after: ['The system shows hours that do not match side by side.', 'The branch manager corrects their own details.', 'The customer sees the current hours in a search.'],
      flow: {
        title: 'The branch now opens on Saturdays too',
        story: 'The Kadıköy branch of an optician starts opening on Saturdays. It opens from 10:00 to 16:00. Pınar, the branch manager, wants customers to know.',
        steps: [
          { who: 'Pınar', does: 'Pınar enters the new hours in the branch record.', screen: { title: 'Kadıköy branch, Saturday', rows: [['Branch record', 'Open from 10:00 to 16:00', 'ok'], ['Branch page on the website', 'Says closed', 'wait'], ['Search result', 'Says closed', 'wait']] } },
          { who: 'corecore', does: 'The system shows Pınar the two places that do not match the record.', screen: { title: 'Kadıköy branch, Saturday', rows: [['Branch record', 'Open from 10:00 to 16:00', 'ok'], ['Branch page on the website', 'Does not match the record', 'stop'], ['Search result', 'Does not match the record', 'stop']] } },
        ],
        choice: {
          title: 'Pınar corrects the old hours',
          options: [
            { label: 'Updates both the website and the search listing', steps: [
              { who: 'Pınar', does: 'Pınar enters the same hours in both places.', screen: { title: 'Kadıköy branch, Saturday', rows: [['Branch record', 'Open from 10:00 to 16:00', 'ok'], ['Branch page on the website', 'Updated', 'ok'], ['Search result', 'Updated', 'ok']] } },
              { who: 'Customer', does: 'A customer searches for an optician on Saturday morning. The branch shows as open and the customer goes there.', screen: { title: 'Customer’s phone', rows: [['Kadıköy branch', 'Open now', 'ok'], ['Closing time', '16:00', 'plain']] } },
            ] },
            { label: 'Updates only the website', steps: [
              { who: 'Pınar', does: 'Pınar forgets the search listing.', screen: { title: 'Kadıköy branch, Saturday', rows: [['Branch record', 'Open from 10:00 to 16:00', 'ok'], ['Branch page on the website', 'Updated', 'ok'], ['Search result', 'Still says closed', 'stop']] } },
              { who: 'Customer', does: 'The customer sees the branch as closed in the search and goes to another optician.', screen: { title: 'Customer’s phone', rows: [['Kadıköy branch', 'Shown as closed', 'stop'], ['Real situation', 'The branch is open', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Details that do not match', text: 'The system compares the branch record with the website and the search result. It shows differing hours, addresses or phone numbers.' },
        { title: 'Separate permission for each branch', text: 'Each manager changes only the details of their own branch. Details of other branches stay the same.' },
        { title: 'Page check', text: 'The system lists pages with a missing title or description. The website manager completes these pages.' },
      ],
      limits: ['The product does not guarantee first place in a search. The search engine decides the order.', 'The search engine may not show the new hours straight away.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Menschen Ihr Unternehmen bei der Suche mit richtigen Angaben finden. SEO ist die Arbeit, mit der eine Website in Suchergebnissen leichter auffindbar wird.',
      who: [
        { role: 'Filialleitung', gain: 'Aktualisiert die Öffnungszeiten der eigenen Filiale.' },
        { role: 'Betreuung der Website', gain: 'Sieht, welche Angabe wo veraltet ist.' },
        { role: 'Kundin oder Kunde', gain: 'Sieht bei der Suche die richtige Uhrzeit und Adresse.' },
      ],
      before: ['Website und Suchergebnis zeigen verschiedene Öffnungszeiten.', 'Die Betreuung der Website fragt jede Filiale einzeln am Telefon.', 'Kunden meiden eine Filiale, die sie für geschlossen halten.'],
      after: ['Das System zeigt abweichende Zeiten nebeneinander.', 'Die Filialleitung korrigiert ihre eigenen Angaben.', 'Kunden sehen bei der Suche die aktuellen Zeiten.'],
      flow: {
        title: 'Die Filiale öffnet jetzt auch samstags',
        story: 'Die Filiale eines Optikers in Kadıköy öffnet jetzt auch samstags. Sie hat von 10.00 bis 16.00 Uhr geöffnet. Filialleiterin Pınar möchte das den Kunden mitteilen.',
        steps: [
          { who: 'Pınar', does: 'Pınar trägt die neuen Zeiten bei der Filiale ein.', screen: { title: 'Filiale Kadıköy, Samstag', rows: [['Eintrag der Filiale', 'Offen von 10.00 bis 16.00 Uhr', 'ok'], ['Filialseite der Website', 'Zeigt geschlossen', 'wait'], ['Suchergebnis', 'Zeigt geschlossen', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt Pınar die zwei Stellen, die vom Eintrag abweichen.', screen: { title: 'Filiale Kadıköy, Samstag', rows: [['Eintrag der Filiale', 'Offen von 10.00 bis 16.00 Uhr', 'ok'], ['Filialseite der Website', 'Weicht vom Eintrag ab', 'stop'], ['Suchergebnis', 'Weicht vom Eintrag ab', 'stop']] } },
        ],
        choice: {
          title: 'Pınar korrigiert die alten Zeiten',
          options: [
            { label: 'Aktualisiert die Website und den Sucheintrag', steps: [
              { who: 'Pınar', does: 'Pınar trägt an beiden Stellen dieselben Zeiten ein.', screen: { title: 'Filiale Kadıköy, Samstag', rows: [['Eintrag der Filiale', 'Offen von 10.00 bis 16.00 Uhr', 'ok'], ['Filialseite der Website', 'Aktualisiert', 'ok'], ['Suchergebnis', 'Aktualisiert', 'ok']] } },
              { who: 'Kundin', does: 'Eine Kundin sucht am Samstagmorgen einen Optiker. Die Filiale wird als offen angezeigt und sie geht hin.', screen: { title: 'Handy der Kundin', rows: [['Filiale Kadıköy', 'Jetzt geöffnet', 'ok'], ['Schließt um', '16.00 Uhr', 'plain']] } },
            ] },
            { label: 'Aktualisiert nur die Website', steps: [
              { who: 'Pınar', does: 'Pınar vergisst den Sucheintrag.', screen: { title: 'Filiale Kadıköy, Samstag', rows: [['Eintrag der Filiale', 'Offen von 10.00 bis 16.00 Uhr', 'ok'], ['Filialseite der Website', 'Aktualisiert', 'ok'], ['Suchergebnis', 'Zeigt weiter geschlossen', 'stop']] } },
              { who: 'Kundin', does: 'Die Kundin hält die Filiale für geschlossen. Sie geht zu einem anderen Optiker.', screen: { title: 'Handy der Kundin', rows: [['Filiale Kadıköy', 'Wird als geschlossen angezeigt', 'stop'], ['Tatsächlich', 'Filiale ist offen', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Abweichende Angaben', text: 'Das System vergleicht die Filiale mit Website und Suchergebnis. Es zeigt abweichende Zeiten, Adressen oder Telefonnummern.' },
        { title: 'Eigenes Recht für jede Filiale', text: 'Jede Filialleitung ändert nur die Angaben der eigenen Filiale. Andere Filialen bleiben unverändert.' },
        { title: 'Prüfung der Seiten', text: 'Das System listet Seiten ohne Titel oder Beschreibung auf. Die Betreuung der Website ergänzt diese Seiten.' },
      ],
      limits: ['Das Produkt garantiert keinen ersten Platz bei der Suche. Die Reihenfolge bestimmt die Suchmaschine.', 'Die Suchmaschine zeigt neue Zeiten möglicherweise nicht sofort.'],
    },
  },
  'marketing-automation': {
    'tr-TR': {
      what: 'Bu ürün, kişinin davranışına uyan mesajı kendiliğinden göndermeyi hedefliyor. Gönderim kurallarını bir kez siz yazacaksınız.',
      who: [
        { role: 'Pazarlama uzmanı', gain: 'Kuralı bir kez yazar, listeyi elle ayırmaz.' },
        { role: 'Etkinliğe kayıtlı kişi', gain: 'Kendi durumuna uyan mesajı alır.' },
      ],
      before: ['Uzman katılanları ve gelmeyenleri elle ayırıyor.', 'Mesajlar etkinlikten günler sonra gidiyor.', 'Gelmeyen kişiye de katıldığı için teşekkür ediliyor.'],
      after: ['Sistem kişileri katılım durumuna göre ayırıyor.', 'Mesajlar kuralda yazan saatte gidiyor.', 'Gelmeyen kişi seminerin videosunu alıyor.'],
      flow: {
        title: 'Seminer bitiyor, iki farklı mesaj gidiyor',
        story: 'Bir muhasebe firması internette seminer yapıyor. Seminere 80 kişi kaydoluyor. Pazarlama uzmanı Ece, seminerden sonra herkese yazmak istiyor.',
        steps: [
          { who: 'Ece', does: 'Ece seminerden önce gönderim kurallarını hazırlamaya başlar.', screen: { title: 'Seminer sonrası mesaj', rows: [['Kayıtlı kişi', '80 kişi', 'plain'], ['Katılanlar', 'Seminer bekleniyor', 'wait'], ['Gelmeyenler', 'Seminer bekleniyor', 'wait']] } },
          { who: 'corecore', does: 'Seminer biter. Sistem katılanları ve gelmeyenleri ayırır.', screen: { title: 'Seminer sonrası mesaj', rows: [['Kayıtlı kişi', '80 kişi', 'plain'], ['Katılanlar', '50 kişi, kural bekliyor', 'wait'], ['Gelmeyenler', '30 kişi, kural bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Ece gönderim kuralını seçer',
          options: [
            { label: 'Her grup için ayrı kural yazar', steps: [
              { who: 'corecore', does: 'Sistem ertesi sabah iki farklı mesaj gönderir.', screen: { title: 'Seminer sonrası mesaj', rows: [['Kayıtlı kişi', '80 kişi', 'plain'], ['Katılanlar', '50 kişiye anket gitti', 'ok'], ['Gelmeyenler', '30 kişiye video gitti', 'ok']] } },
              { who: 'Ece', does: 'Ece hangi kuralın kaç kişiye çalıştığını görür.', screen: { title: 'Kural kaydı', rows: [['Anket kuralı', 'Bir kez çalıştı', 'ok'], ['Video kuralı', 'Bir kez çalıştı', 'ok']] } },
            ] },
            { label: 'Herkes için tek kural yazar', steps: [
              { who: 'corecore', does: 'Sistem aynı anketi 80 kişinin hepsine gönderir.', screen: { title: 'Seminer sonrası mesaj', rows: [['Kayıtlı kişi', '80 kişi', 'plain'], ['Katılanlar', '50 kişiye anket gitti', 'ok'], ['Gelmeyenler', '30 kişiye de anket gitti', 'stop']] } },
              { who: 'Ece', does: 'Gelmeyenler izlemedikleri semineri puanlayamaz. Ece kuralı durdurur ve ikiye böler.', screen: { title: 'Kural kaydı', rows: [['Anket kuralı', 'Yanlış gruba da çalıştı', 'stop'], ['Video kuralı', 'Ece yeni yazıyor', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Davranışa göre kural', text: 'Kural bir olayla başlar. Örneğin kişi seminere gelmezse sistem video bağlantısını gönderir.' },
        { title: 'Deneme gönderimi', text: 'Uzman kuralı önce kendi adresinde dener. Mesajı gördükten sonra kuralı açar.' },
        { title: 'Kuralı durdurma', text: 'Uzman bir kuralı istediği anda durdurur. Bekleyen mesajlar gönderilmez.' },
      ],
      limits: ['Ürün kuralı kendi başına yazmaz. Kime ne gideceğini ekibiniz belirler.', 'Ürün yanlış kuralla giden mesajı geri alamaz.'],
    },
    'en-GB': {
      what: 'This product is meant to send messages by itself that fit what someone did. You will write the sending rules once.',
      who: [
        { role: 'Marketing specialist', gain: 'Writes the rule once and does not sort the list by hand.' },
        { role: 'Person registered for the event', gain: 'Gets a message that fits their situation.' },
      ],
      before: ['The specialist separates attendees and absentees by hand.', 'Messages go out days after the event.', 'People who did not come are thanked for attending.'],
      after: ['The system sorts people by attendance.', 'Messages go out at the time set in the rule.', 'People who did not come get the seminar video.'],
      flow: {
        title: 'The seminar ends and two different messages go out',
        story: 'An accounting firm holds an online seminar. There are 80 people registered. Ece, the marketing specialist, wants to write to everyone afterwards.',
        steps: [
          { who: 'Ece', does: 'Ece starts preparing the sending rules before the seminar.', screen: { title: 'Message after the seminar', rows: [['People registered', '80 people', 'plain'], ['Attended', 'Waiting for the seminar', 'wait'], ['Did not come', 'Waiting for the seminar', 'wait']] } },
          { who: 'corecore', does: 'The seminar ends. The system separates those who came from those who did not.', screen: { title: 'Message after the seminar', rows: [['People registered', '80 people', 'plain'], ['Attended', '50 people, waiting for a rule', 'wait'], ['Did not come', '30 people, waiting for a rule', 'wait']] } },
        ],
        choice: {
          title: 'Ece chooses the sending rule',
          options: [
            { label: 'Writes a separate rule for each group', steps: [
              { who: 'corecore', does: 'The system sends two different messages the next morning.', screen: { title: 'Message after the seminar', rows: [['People registered', '80 people', 'plain'], ['Attended', 'Survey sent to 50 people', 'ok'], ['Did not come', 'Video sent to 30 people', 'ok']] } },
              { who: 'Ece', does: 'Ece sees which rule ran and for how many people.', screen: { title: 'Rule record', rows: [['Survey rule', 'Ran once', 'ok'], ['Video rule', 'Ran once', 'ok']] } },
            ] },
            { label: 'Writes one rule for everyone', steps: [
              { who: 'corecore', does: 'The system sends the same survey to all 80 people.', screen: { title: 'Message after the seminar', rows: [['People registered', '80 people', 'plain'], ['Attended', 'Survey sent to 50 people', 'ok'], ['Did not come', 'Survey also sent to 30 people', 'stop']] } },
              { who: 'Ece', does: 'Absentees cannot rate a seminar they did not see. Ece stops the rule and splits it.', screen: { title: 'Rule record', rows: [['Survey rule', 'Also ran for the wrong group', 'stop'], ['Video rule', 'Ece is writing it now', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Rules based on behaviour', text: 'A rule starts with an event. For example, someone misses the seminar and the system sends the video link.' },
        { title: 'Test message', text: 'The specialist first tries the rule on their own address. They turn it on after seeing the message.' },
        { title: 'Stopping a rule', text: 'The specialist can stop a rule at any moment. Waiting messages are then not sent.' },
      ],
      limits: ['The product does not write rules on its own. Your team decides who gets what.', 'The product cannot take back a message sent by a wrong rule.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll von selbst Nachrichten senden, die zum Verhalten einer Person passen. Die Regeln für den Versand sollen Sie nur einmal schreiben.',
      who: [
        { role: 'Marketing', gain: 'Schreibt die Regel einmal und sortiert keine Listen von Hand.' },
        { role: 'Angemeldete Person', gain: 'Erhält eine Nachricht, die zu ihrer Lage passt.' },
      ],
      before: ['Das Marketing trennt Anwesende und Abwesende von Hand.', 'Nachrichten gehen erst Tage nach der Veranstaltung hinaus.', 'Auch Abwesende erhalten einen Dank für ihre Teilnahme.'],
      after: ['Das System sortiert Personen nach ihrer Teilnahme.', 'Nachrichten gehen zur Uhrzeit hinaus, die in der Regel steht.', 'Abwesende erhalten das Video des Seminars.'],
      flow: {
        title: 'Nach dem Seminar gehen zwei verschiedene Nachrichten hinaus',
        story: 'Eine Buchhaltungsfirma hält ein Seminar im Internet. Angemeldet sind 80 Personen. Ece aus dem Marketing möchte danach allen schreiben.',
        steps: [
          { who: 'Ece', does: 'Ece bereitet die Regeln für den Versand vor dem Seminar vor.', screen: { title: 'Nachricht nach dem Seminar', rows: [['Angemeldet', '80 Personen', 'plain'], ['Teilgenommen', 'Wartet auf das Seminar', 'wait'], ['Nicht gekommen', 'Wartet auf das Seminar', 'wait']] } },
          { who: 'corecore', does: 'Das Seminar endet. Das System trennt Anwesende und Abwesende.', screen: { title: 'Nachricht nach dem Seminar', rows: [['Angemeldet', '80 Personen', 'plain'], ['Teilgenommen', '50 Personen, Regel fehlt noch', 'wait'], ['Nicht gekommen', '30 Personen, Regel fehlt noch', 'wait']] } },
        ],
        choice: {
          title: 'Ece wählt die Regel für den Versand',
          options: [
            { label: 'Schreibt für jede Gruppe eine eigene Regel', steps: [
              { who: 'corecore', does: 'Das System sendet am nächsten Morgen zwei verschiedene Nachrichten.', screen: { title: 'Nachricht nach dem Seminar', rows: [['Angemeldet', '80 Personen', 'plain'], ['Teilgenommen', 'Umfrage ging an 50 Personen', 'ok'], ['Nicht gekommen', 'Video ging an 30 Personen', 'ok']] } },
              { who: 'Ece', does: 'Ece sieht, welche Regel für wie viele Personen gelaufen ist.', screen: { title: 'Verlauf der Regeln', rows: [['Regel für die Umfrage', 'Einmal gelaufen', 'ok'], ['Regel für das Video', 'Einmal gelaufen', 'ok']] } },
            ] },
            { label: 'Schreibt eine Regel für alle', steps: [
              { who: 'corecore', does: 'Das System sendet dieselbe Umfrage an alle 80 Personen.', screen: { title: 'Nachricht nach dem Seminar', rows: [['Angemeldet', '80 Personen', 'plain'], ['Teilgenommen', 'Umfrage ging an 50 Personen', 'ok'], ['Nicht gekommen', 'Umfrage ging auch an 30 Personen', 'stop']] } },
              { who: 'Ece', does: 'Abwesende können das Seminar nicht bewerten. Ece stoppt die Regel und teilt sie auf.', screen: { title: 'Verlauf der Regeln', rows: [['Regel für die Umfrage', 'Lief auch für die falsche Gruppe', 'stop'], ['Regel für das Video', 'Ece schreibt sie gerade', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Regeln nach Verhalten', text: 'Eine Regel beginnt mit einem Ereignis. Zum Beispiel verpasst jemand das Seminar und erhält den Link zum Video.' },
        { title: 'Testnachricht', text: 'Das Marketing probiert die Regel zuerst an der eigenen Adresse aus. Danach schaltet es die Regel ein.' },
        { title: 'Regel stoppen', text: 'Das Marketing kann eine Regel jederzeit stoppen. Wartende Nachrichten werden dann nicht gesendet.' },
      ],
      limits: ['Das Produkt schreibt keine Regeln von selbst. Ihr Team legt fest, wer was erhält.', 'Das Produkt kann eine falsch gesendete Nachricht nicht zurückholen.'],
    },
  },
  'online-reputation': {
    'tr-TR': {
      what: 'Bu ürün, müşterilerin internette yazdığı yorumları tek yerde toplamayı hedefliyor. Aynı şikâyetin ne zaman ve nerede tekrarlandığını da gösterecek.',
      who: [
        { role: 'Şube müdürü', gain: 'Kendi şubesine gelen yorumları okur.' },
        { role: 'Genel müdür', gain: 'Hangi şikâyetin tekrarlandığını görür.' },
        { role: 'Yorum yazan müşteri', gain: 'Yorumuna bir cevap alır.' },
      ],
      before: ['Yorumlar farklı sitelerde dağınık duruyor.', 'Müdür her yorumu ayrı bir olay sanıyor.', 'Bazı yorumlar cevapsız kalıyor.'],
      after: ['Yorumlar tek listede toplanıyor.', 'Sistem benzer şikâyetleri bir araya getiriyor.', 'Cevap bekleyen yorumlar listede ayrı duruyor.'],
      flow: {
        title: 'Lokantada öğle saatleri şikâyet alıyor',
        story: 'Bir lokantanın bu ay 12 yeni yorumu var. Bazı müşteriler çok beklediğini yazıyor. Şube müdürü Tuna sorunun nereden geldiğini arıyor.',
        steps: [
          { who: 'corecore', does: 'Sistem yorumları konularına göre ayırır.', screen: { title: 'Bu ayın yorumları', rows: [['Uzun bekleme', '7 yorum', 'wait'], ['Lezzet', '5 yorum, hepsi olumlu', 'ok'], ['Cevap', '7 yorum cevap bekliyor', 'wait']] } },
          { who: 'Tuna', does: 'Tuna bekleme yorumlarını ziyaret saatine göre sıralar.', screen: { title: 'Bu ayın yorumları', rows: [['Uzun bekleme', '6 yorum öğle saatinden', 'stop'], ['Lezzet', '5 yorum, hepsi olumlu', 'ok'], ['Cevap', '7 yorum cevap bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Tuna bekleme şikâyetleri için adım atar',
          options: [
            { label: 'Öğle saatini toplantıya taşır ve yorumlara cevap yazar', steps: [
              { who: 'Tuna', does: 'Ekip öğle saatine bir garson daha koyar. Tuna bunu müşterilere yazar.', screen: { title: 'Bu ayın yorumları', rows: [['Uzun bekleme', 'Öğleye bir garson eklendi', 'wait'], ['Lezzet', '5 yorum, hepsi olumlu', 'ok'], ['Cevap', 'Hepsine yazıldı', 'ok']] } },
              { who: 'corecore', does: 'Sistem sonraki ayın yorumlarını aynı konuyla karşılaştırır.', screen: { title: 'Sonraki ay', rows: [['Uzun bekleme', '1 yorum', 'ok'], ['Cevap', 'Bekleyen yok', 'ok']] } },
            ] },
            { label: 'Her yoruma aynı özür metnini yazar', steps: [
              { who: 'Tuna', does: 'Tuna cevapları bitirir. Öğle saatinde hiçbir şey değişmez.', screen: { title: 'Bu ayın yorumları', rows: [['Uzun bekleme', 'Nedeni ele alınmadı', 'stop'], ['Lezzet', '5 yorum, hepsi olumlu', 'ok'], ['Cevap', 'Hepsinde aynı metin', 'plain']] } },
              { who: 'corecore', does: 'Sistem aynı şikâyetin sürdüğünü gösterir.', screen: { title: 'Sonraki ay', rows: [['Uzun bekleme', '8 yorum', 'stop'], ['Yapılacak iş', 'Öğle saatini ekiple konuşun', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek yorum listesi', text: 'Bağladığınız sitelerdeki yorumlar aynı listede görünür. Her yorumun yanında şubesi ve günü yazar.' },
        { title: 'Tekrarlanan konular', text: 'Sistem benzer yorumları konusuna göre toplar. Müdür bu yorumları saate veya güne göre sıralar.' },
        { title: 'Cevap takibi', text: 'Cevap bekleyen yorumlar ayrı görünür. Yetkili kişi cevabı aynı ekranda yazar.' },
      ],
      limits: ['Ürün olumsuz yorumları silmez ve gizlemez.', 'Ürün sahte yorum yazmaz. Cevapları sizin ekibiniz yazar.'],
    },
    'en-GB': {
      what: 'This product is meant to gather reviews that customers write online in one place. It will also show when and where the same complaint comes up again.',
      who: [
        { role: 'Branch manager', gain: 'Reads the reviews of their own branch.' },
        { role: 'General manager', gain: 'Sees which complaint keeps coming back.' },
        { role: 'Customer who writes a review', gain: 'Gets an answer to the review.' },
      ],
      before: ['Reviews are scattered across different sites.', 'The manager thinks every review is a separate case.', 'Some reviews get no answer.'],
      after: ['Reviews come together in one list.', 'The system groups similar complaints.', 'Reviews waiting for an answer stand apart in the list.'],
      flow: {
        title: 'Lunchtime at the restaurant draws complaints',
        story: 'A restaurant has 12 new reviews this month. Some customers write that they waited too long. Tuna, the branch manager, is looking for the cause.',
        steps: [
          { who: 'corecore', does: 'The system sorts the reviews by topic.', screen: { title: 'This month’s reviews', rows: [['Long wait', '7 reviews', 'wait'], ['Taste', '5 reviews, all positive', 'ok'], ['Answers', '7 reviews waiting for an answer', 'wait']] } },
          { who: 'Tuna', does: 'Tuna sorts the reviews about waiting by time of visit.', screen: { title: 'This month’s reviews', rows: [['Long wait', '6 reviews from lunchtime', 'stop'], ['Taste', '5 reviews, all positive', 'ok'], ['Answers', '7 reviews waiting for an answer', 'wait']] } },
        ],
        choice: {
          title: 'Tuna acts on the complaints about waiting',
          options: [
            { label: 'Takes lunchtime to the team meeting and answers the reviews', steps: [
              { who: 'Tuna', does: 'The team adds one more waiter at lunchtime. Tuna tells the customers about it.', screen: { title: 'This month’s reviews', rows: [['Long wait', 'One waiter added at lunchtime', 'wait'], ['Taste', '5 reviews, all positive', 'ok'], ['Answers', 'Written to everyone', 'ok']] } },
              { who: 'corecore', does: 'The system compares the next month’s reviews on the same topic.', screen: { title: 'Next month', rows: [['Long wait', '1 review', 'ok'], ['Answers', 'None waiting', 'ok']] } },
            ] },
            { label: 'Writes the same apology under every review', steps: [
              { who: 'Tuna', does: 'Tuna finishes the answers. Nothing changes at lunchtime.', screen: { title: 'This month’s reviews', rows: [['Long wait', 'Cause was not addressed', 'stop'], ['Taste', '5 reviews, all positive', 'ok'], ['Answers', 'Same text everywhere', 'plain']] } },
              { who: 'corecore', does: 'The system shows that the same complaint continues.', screen: { title: 'Next month', rows: [['Long wait', '8 reviews', 'stop'], ['Next task', 'Discuss lunchtime with the team', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One list of reviews', text: 'Reviews from the sites you connect appear in the same list. Each review shows its branch and day.' },
        { title: 'Topics that come back', text: 'The system groups similar reviews by topic. The manager sorts them by time or day.' },
        { title: 'Tracking answers', text: 'Reviews waiting for an answer stand apart. An authorised person writes the answer on the same screen.' },
      ],
      limits: ['The product does not delete or hide negative reviews.', 'The product does not write fake reviews. Your team writes the answers.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Bewertungen, die Kunden im Internet schreiben, an einer Stelle sammeln. Es soll auch zeigen, wann und wo sich dieselbe Beschwerde wiederholt.',
      who: [
        { role: 'Filialleitung', gain: 'Liest die Bewertungen der eigenen Filiale.' },
        { role: 'Geschäftsleitung', gain: 'Sieht, welche Beschwerde immer wieder kommt.' },
        { role: 'Kundin oder Kunde mit Bewertung', gain: 'Erhält eine Antwort auf die Bewertung.' },
      ],
      before: ['Bewertungen sind auf verschiedene Websites verteilt.', 'Die Leitung hält jede Bewertung für einen Einzelfall.', 'Manche Bewertungen bleiben ohne Antwort.'],
      after: ['Bewertungen stehen in einer Liste.', 'Das System fasst ähnliche Beschwerden zusammen.', 'Bewertungen ohne Antwort stehen getrennt in der Liste.'],
      flow: {
        title: 'Mittags häufen sich im Restaurant die Beschwerden',
        story: 'Ein Restaurant hat in diesem Monat 12 neue Bewertungen. Einige Gäste schreiben, dass sie zu lange warten mussten. Filialleiter Tuna sucht die Ursache.',
        steps: [
          { who: 'corecore', does: 'Das System sortiert die Bewertungen nach Themen.', screen: { title: 'Bewertungen dieses Monats', rows: [['Lange Wartezeit', '7 Bewertungen', 'wait'], ['Geschmack', '5 Bewertungen, alle positiv', 'ok'], ['Antworten', '7 Bewertungen warten auf Antwort', 'wait']] } },
          { who: 'Tuna', does: 'Tuna sortiert die Bewertungen zur Wartezeit nach der Uhrzeit des Besuchs.', screen: { title: 'Bewertungen dieses Monats', rows: [['Lange Wartezeit', '6 Bewertungen von mittags', 'stop'], ['Geschmack', '5 Bewertungen, alle positiv', 'ok'], ['Antworten', '7 Bewertungen warten auf Antwort', 'wait']] } },
        ],
        choice: {
          title: 'Tuna reagiert auf die Beschwerden zur Wartezeit',
          options: [
            { label: 'Bespricht die Mittagszeit im Team und beantwortet die Bewertungen', steps: [
              { who: 'Tuna', does: 'Mittags bedient jetzt eine Person mehr. Tuna schreibt das den Gästen.', screen: { title: 'Bewertungen dieses Monats', rows: [['Lange Wartezeit', 'Mittags eine Person mehr', 'wait'], ['Geschmack', '5 Bewertungen, alle positiv', 'ok'], ['Antworten', 'An alle geschrieben', 'ok']] } },
              { who: 'corecore', does: 'Das System vergleicht die Bewertungen des nächsten Monats zum selben Thema.', screen: { title: 'Nächster Monat', rows: [['Lange Wartezeit', '1 Bewertung', 'ok'], ['Antworten', 'Keine offen', 'ok']] } },
            ] },
            { label: 'Schreibt unter jede Bewertung dieselbe Entschuldigung', steps: [
              { who: 'Tuna', does: 'Tuna beantwortet alles. Mittags ändert sich nichts.', screen: { title: 'Bewertungen dieses Monats', rows: [['Lange Wartezeit', 'Ursache nicht behoben', 'stop'], ['Geschmack', '5 Bewertungen, alle positiv', 'ok'], ['Antworten', 'Überall derselbe Text', 'plain']] } },
              { who: 'corecore', does: 'Das System zeigt, dass dieselbe Beschwerde weiter kommt.', screen: { title: 'Nächster Monat', rows: [['Lange Wartezeit', '8 Bewertungen', 'stop'], ['Nächste Aufgabe', 'Mittagszeit im Team besprechen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eine Liste der Bewertungen', text: 'Bewertungen aus den verbundenen Websites stehen in derselben Liste. Daneben stehen Filiale und Tag.' },
        { title: 'Themen, die wiederkommen', text: 'Das System fasst ähnliche Bewertungen nach Thema zusammen. Die Leitung sortiert sie nach Uhrzeit oder Tag.' },
        { title: 'Überblick über Antworten', text: 'Bewertungen ohne Antwort stehen getrennt. Eine berechtigte Person antwortet auf demselben Bildschirm.' },
      ],
      limits: ['Das Produkt löscht oder versteckt keine negativen Bewertungen.', 'Das Produkt schreibt keine falschen Bewertungen. Die Antworten schreibt Ihr Team.'],
    },
  },
  'partner-marketing': {
    'tr-TR': {
      what: 'Bu ürün, iş ortaklarınızın getirdiği başvuruların kaynağını göstermeyi hedefliyor. Seçtiğiniz hedef şirketlere hangi ortağın ulaştığını da gösterecek.',
      who: [
        { role: 'Ortaklık sorumlusu', gain: 'Başvurunun hangi ortaktan geldiğini görür.' },
        { role: 'İş ortağı', gain: 'Kendi bağlantısından gelen başvuruları izler.' },
        { role: 'Finans çalışanı', gain: 'Aynı başvuru için iki kez ödeme yapmaz.' },
      ],
      before: ['İki ortak aynı müşteriyi kendisinin getirdiğini söylüyor.', 'Aynı başvuru iki listede birden sayılıyor.', 'Ortak, payını sormak için telefon açıyor.'],
      after: ['Her ortağın kendi kayıt bağlantısı bulunuyor.', 'Başvuru tek bir kaynakla sayılıyor.', 'Ortak kendi başvurularını ekranında görüyor.'],
      flow: {
        title: 'İki ortak aynı üreticiyi davet ediyor',
        story: 'Bir yazılım şirketi tanıtım günü düzenliyor. Kuzey Ajans ve Liman Danışmanlık aynı üreticiyi davet ediyor. Şirket, kayıt getiren ortağa 100 avro ödüyor.',
        steps: [
          { who: 'corecore', does: 'Sistem her ortağa ayrı bir kayıt bağlantısı verir.', screen: { title: 'Üreticinin kaydı', rows: [['Kuzey Ajans', 'Davet gönderdi', 'ok'], ['Liman Danışmanlık', 'Davet gönderdi', 'ok'], ['Kayıt bağlantısı', 'Henüz kullanılmadı', 'wait']] } },
          { who: 'Üretici', does: 'Üretici, Liman Danışmanlık’ın bağlantısıyla kaydolur.', screen: { title: 'Üreticinin kaydı', rows: [['Kuzey Ajans', 'Yalnız davet gönderdi', 'plain'], ['Liman Danışmanlık', 'Bağlantısı kullanıldı', 'ok'], ['Kayıt bağlantısı', 'Liman’ın bağlantısı', 'ok']] } },
        ],
        choice: {
          title: 'Ortaklık sorumlusu Gizem başvurunun kaynağını onaylar',
          options: [
            { label: 'Kaydı bağlantısı kullanılan ortağa yazar', steps: [
              { who: 'Gizem', does: 'Gizem kaydı Liman’a yazar. Kuzey nedenini kendi ekranında görür.', screen: { title: 'Üreticinin kaydı', rows: [['Kuzey Ajans', 'Davet etti, kayıt ondan gelmedi', 'plain'], ['Liman Danışmanlık', 'Kaydın kaynağı', 'ok'], ['Kayıt bağlantısı', 'Liman’ın bağlantısı', 'ok']] } },
              { who: 'Finans çalışanı', does: 'Finans çalışanı tek kayıt için tek ödeme hazırlar.', screen: { title: 'Ortak ödemesi', rows: [['Sayılan kayıt', '1 üretici', 'ok'], ['Ödenecek tutar', '100 avro', 'ok']] } },
            ] },
            { label: 'Kaydı iki ortağa da yazar', steps: [
              { who: 'Gizem', does: 'Gizem iki ortağı da kaynak olarak işaretler.', screen: { title: 'Üreticinin kaydı', rows: [['Kuzey Ajans', 'Kaynak olarak yazıldı', 'stop'], ['Liman Danışmanlık', 'Kaydın kaynağı', 'ok'], ['Kayıt bağlantısı', 'Liman’ın bağlantısı', 'plain']] } },
              { who: 'corecore', does: 'Tek üretici iki kez sayılır. Sistem ödemeden önce uyarı gösterir.', screen: { title: 'Ortak ödemesi', rows: [['Sayılan kayıt', '1 üretici, 2 kayıt', 'stop'], ['Ödenecek tutar', '200 avro', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ortağa özel bağlantı', text: 'Her ortak kendi kayıt bağlantısını paylaşır. Sistem başvurunun hangi bağlantıdan geldiğini yazar.' },
        { title: 'Hedef şirket listesi', text: 'Siz ulaşmak istediğiniz şirketleri seçersiniz. Listede her şirketi hangi ortağın davet ettiği görünür.' },
        { title: 'Ortağın kendi ekranı', text: 'Ortak yalnız kendi başvurularını ve payını görür. Diğer ortakların kayıtlarını göremez.' },
      ],
      limits: ['Ürün ortağa ne kadar ödeyeceğinizi belirlemez. Payı ortağınızla siz kararlaştırırsınız.', 'Ürün bağlantı kullanmadan gelen başvurunun kaynağını kendiliğinden bilemez.'],
    },
    'en-GB': {
      what: 'This product is meant to show where applications brought by your business partners come from. It will also show which partner reached the target companies you chose.',
      who: [
        { role: 'Partnership manager', gain: 'Sees which partner an application came from.' },
        { role: 'Business partner', gain: 'Follows applications from their own link.' },
        { role: 'Finance employee', gain: 'Does not pay twice for the same application.' },
      ],
      before: ['Two partners each say they brought the same customer.', 'The same application is counted in two lists.', 'The partner phones to ask about their share.'],
      after: ['Every partner has their own registration link.', 'An application is counted with one source.', 'The partner sees their own applications on a screen.'],
      flow: {
        title: 'Two partners invite the same manufacturer',
        story: 'A software company holds a presentation day. Kuzey Agency and Liman Consulting invite the same manufacturer. The company pays €100 to the partner who brings a registration.',
        steps: [
          { who: 'corecore', does: 'The system gives each partner a separate registration link.', screen: { title: 'The manufacturer’s registration', rows: [['Kuzey Agency', 'Sent an invitation', 'ok'], ['Liman Consulting', 'Sent an invitation', 'ok'], ['Registration link', 'Not used yet', 'wait']] } },
          { who: 'Manufacturer', does: 'The manufacturer registers with the link from Liman Consulting.', screen: { title: 'The manufacturer’s registration', rows: [['Kuzey Agency', 'Only sent an invitation', 'plain'], ['Liman Consulting', 'Its link was used', 'ok'], ['Registration link', 'Link from Liman', 'ok']] } },
        ],
        choice: {
          title: 'Gizem, the partnership manager, confirms the source',
          options: [
            { label: 'Credits the partner whose link was used', steps: [
              { who: 'Gizem', does: 'Gizem credits Liman. Kuzey sees the reason on its own screen.', screen: { title: 'The manufacturer’s registration', rows: [['Kuzey Agency', 'Invited, but not the source', 'plain'], ['Liman Consulting', 'Source of the registration', 'ok'], ['Registration link', 'Link from Liman', 'ok']] } },
              { who: 'Finance employee', does: 'The finance employee prepares one payment for one registration.', screen: { title: 'Partner payment', rows: [['Registrations counted', '1 manufacturer', 'ok'], ['Amount to pay', '€100', 'ok']] } },
            ] },
            { label: 'Credits both partners', steps: [
              { who: 'Gizem', does: 'Gizem marks both partners as the source.', screen: { title: 'The manufacturer’s registration', rows: [['Kuzey Agency', 'Entered as the source', 'stop'], ['Liman Consulting', 'Source of the registration', 'ok'], ['Registration link', 'Link from Liman', 'plain']] } },
              { who: 'corecore', does: 'One manufacturer is counted twice. The system shows a warning before payment.', screen: { title: 'Partner payment', rows: [['Registrations counted', '1 manufacturer, 2 registrations', 'stop'], ['Amount to pay', '€200', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'A link for each partner', text: 'Each partner shares their own registration link. The system notes which link an application came from.' },
        { title: 'List of target companies', text: 'You choose the companies you want to reach. The list shows which partner invited each company.' },
        { title: 'The partner’s own screen', text: 'A partner sees only their own applications and share. Records of other partners stay hidden.' },
      ],
      limits: ['The product does not set how much you pay a partner. You agree the share with your partner.', 'The product cannot know by itself the source of an application made without a link.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll zeigen, von welchem Geschäftspartner eine Anmeldung kommt. Es soll auch zeigen, welcher Partner die von Ihnen gewählten Zielunternehmen erreicht hat.',
      who: [
        { role: 'Partnerbetreuung', gain: 'Sieht, von welchem Partner eine Anmeldung kommt.' },
        { role: 'Geschäftspartner', gain: 'Verfolgt Anmeldungen über den eigenen Link.' },
        { role: 'Finanzabteilung', gain: 'Zahlt nicht zweimal für dieselbe Anmeldung.' },
      ],
      before: ['Zwei Partner sagen, sie hätten denselben Kunden gebracht.', 'Dieselbe Anmeldung wird in zwei Listen gezählt.', 'Der Partner fragt am Telefon nach seinem Anteil.'],
      after: ['Jeder Partner hat einen eigenen Link zur Anmeldung.', 'Eine Anmeldung zählt mit genau einer Herkunft.', 'Der Partner sieht seine Anmeldungen auf dem eigenen Bildschirm.'],
      flow: {
        title: 'Zwei Partner laden denselben Hersteller ein',
        story: 'Eine Softwarefirma veranstaltet einen Vorführtag. Kuzey Agentur und Liman Beratung laden denselben Hersteller ein. Für eine Anmeldung zahlt die Firma dem Partner 100 Euro.',
        steps: [
          { who: 'corecore', does: 'Das System gibt jedem Partner einen eigenen Link zur Anmeldung.', screen: { title: 'Anmeldung des Herstellers', rows: [['Kuzey Agentur', 'Hat eingeladen', 'ok'], ['Liman Beratung', 'Hat eingeladen', 'ok'], ['Link zur Anmeldung', 'Noch nicht benutzt', 'wait']] } },
          { who: 'Hersteller', does: 'Der Hersteller meldet sich über den Link von Liman Beratung an.', screen: { title: 'Anmeldung des Herstellers', rows: [['Kuzey Agentur', 'Hat nur eingeladen', 'plain'], ['Liman Beratung', 'Link wurde benutzt', 'ok'], ['Link zur Anmeldung', 'Link von Liman', 'ok']] } },
        ],
        choice: {
          title: 'Gizem aus der Partnerbetreuung bestätigt die Herkunft',
          options: [
            { label: 'Ordnet die Anmeldung dem Partner mit dem benutzten Link zu', steps: [
              { who: 'Gizem', does: 'Gizem ordnet die Anmeldung Liman zu. Kuzey sieht den Grund auf dem eigenen Bildschirm.', screen: { title: 'Anmeldung des Herstellers', rows: [['Kuzey Agentur', 'Eingeladen, aber nicht die Herkunft', 'plain'], ['Liman Beratung', 'Herkunft der Anmeldung', 'ok'], ['Link zur Anmeldung', 'Link von Liman', 'ok']] } },
              { who: 'Finanzabteilung', does: 'Die Finanzabteilung bereitet eine Zahlung für eine Anmeldung vor.', screen: { title: 'Zahlung an Partner', rows: [['Gezählte Anmeldungen', '1 Hersteller', 'ok'], ['Zu zahlen', '100 Euro', 'ok']] } },
            ] },
            { label: 'Ordnet die Anmeldung beiden Partnern zu', steps: [
              { who: 'Gizem', does: 'Gizem trägt beide Partner als Herkunft ein.', screen: { title: 'Anmeldung des Herstellers', rows: [['Kuzey Agentur', 'Als Herkunft eingetragen', 'stop'], ['Liman Beratung', 'Herkunft der Anmeldung', 'ok'], ['Link zur Anmeldung', 'Link von Liman', 'plain']] } },
              { who: 'corecore', does: 'Ein Hersteller wird zweimal gezählt. Das System warnt vor der Zahlung.', screen: { title: 'Zahlung an Partner', rows: [['Gezählte Anmeldungen', '1 Hersteller, 2 Anmeldungen', 'stop'], ['Zu zahlen', '200 Euro', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eigener Link für jeden Partner', text: 'Jeder Partner teilt seinen eigenen Link zur Anmeldung. Das System hält fest, über welchen Link jemand kam.' },
        { title: 'Liste der Zielunternehmen', text: 'Sie wählen die Unternehmen, die Sie erreichen möchten. Die Liste zeigt, welcher Partner wen eingeladen hat.' },
        { title: 'Eigener Bildschirm für Partner', text: 'Ein Partner sieht nur eigene Anmeldungen und den eigenen Anteil. Einträge anderer Partner sieht er nicht.' },
      ],
      limits: ['Das Produkt legt nicht fest, wie viel Sie zahlen. Den Anteil vereinbaren Sie mit Ihrem Partner.', 'Das Produkt erkennt die Herkunft einer Anmeldung ohne Link nicht von selbst.'],
    },
  },
  'revenue-operations': {
    'tr-TR': {
      what: 'Bu ürün, satış ve finans ekiplerinin aynı gelir tahminine bakmasını hedefliyor. İki tahmin farklıysa farkın hangi sözleşmeden geldiğini gösterecek.',
      who: [
        { role: 'Satış müdürü', gain: 'Tahmininin neden değiştiğini görür.' },
        { role: 'Finans müdürü', gain: 'Gelecek paranın hangi döneme ait olduğunu bilir.' },
        { role: 'Genel müdür', gain: 'İki ekipten tek rakam alır.' },
      ],
      before: ['Satış ve finans iki ayrı tablo tutuyor.', 'Toplantıda iki farklı toplam konuşuluyor.', 'Ertelenen sözleşme eski dönemde kalıyor.'],
      after: ['İki ekip aynı sözleşme listesine bakıyor.', 'Sistem farkı yaratan sözleşmeyi gösteriyor.', 'Ertelenen gelir doğru döneme taşınıyor.'],
      flow: {
        title: 'İki ekibin üç aylık tahmini uyuşmuyor',
        story: 'Bir bakım şirketi üç aylık gelirini tahmin ediyor. Bu döneme çeyrek denir. Satış ekibi 90.000 avro bekliyor. Finans ekibi 60.000 avro hesaplıyor.',
        steps: [
          { who: 'corecore', does: 'Sistem iki tahmindeki sözleşmeleri tek tek karşılaştırır.', screen: { title: 'Bu çeyreğin tahmini', rows: [['Satış ekibi', '90.000 avro', 'plain'], ['Finans ekibi', '60.000 avro', 'plain'], ['Fark', '30.000 avro', 'stop']] } },
          { who: 'corecore', does: 'Sistem farkın tek bir sözleşmeden geldiğini gösterir. Müşteri başlangıcı sonraki çeyreğe ertelemiştir.', screen: { title: 'Bu çeyreğin tahmini', rows: [['Satış ekibi', 'Eski başlangıç tarihi', 'wait'], ['Finans ekibi', 'Yeni başlangıç tarihi', 'ok'], ['Fark', 'Liman bakım sözleşmesi', 'stop']] } },
        ],
        choice: {
          title: 'Satış müdürü Volkan tahmini gözden geçirir',
          options: [
            { label: 'Sözleşmeyi sonraki çeyreğe taşır', steps: [
              { who: 'Volkan', does: 'Volkan yeni tarihi yazar. İki tahmin eşitlenir.', screen: { title: 'Bu çeyreğin tahmini', rows: [['Satış ekibi', '60.000 avro', 'ok'], ['Finans ekibi', '60.000 avro', 'ok'], ['Fark', 'Yok', 'ok']] } },
              { who: 'Genel müdür', does: 'Genel müdür iki dönemi de görür ve harcamaları buna göre planlar.', screen: { title: 'Gelir planı', rows: [['Bu çeyrek', '60.000 avro', 'ok'], ['Sonraki çeyreğe geçen', '30.000 avro', 'ok']] } },
            ] },
            { label: 'Tarihi değiştirmeden bırakır', steps: [
              { who: 'Volkan', does: 'Volkan sözleşmenin imzalı olduğunu düşünür. Başlangıç tarihine bakmaz.', screen: { title: 'Bu çeyreğin tahmini', rows: [['Satış ekibi', 'Hâlâ 90.000 avro', 'stop'], ['Finans ekibi', '60.000 avro', 'plain'], ['Fark', '30.000 avro', 'stop']] } },
              { who: 'Genel müdür', does: 'Genel müdür yüksek rakama göre harcama planlar. Çeyrek sonunda 30.000 avro eksik kalır.', screen: { title: 'Gelir planı', rows: [['Bu çeyrek', '30.000 avro eksik', 'stop'], ['Yapılacak iş', 'Sözleşme tarihini düzeltin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek gelir tahmini', text: 'Satış ve finans aynı sözleşme listesini kullanır. Toplam iki ekipte de aynı yerden gelir.' },
        { title: 'Farkın nedeni', text: 'Sistem iki tahmini karşılaştırır. Farkı yaratan sözleşmeyi ve tarihini gösterir.' },
        { title: 'Dönem değişikliği kaydı', text: 'Ertelenen sözleşme yeni dönemine geçer. Değişikliği kimin yaptığı da yazılır.' },
      ],
      limits: ['Ürün gelecek geliri garanti etmez. Gösterdiği rakam bir tahmindir.', 'Ürün muhasebe kaydı tutmaz. Gelirin hangi gün yazılacağına finans ekibiniz karar verir.'],
    },
    'en-GB': {
      what: 'This product is meant to show sales and finance teams the same income forecast. If two forecasts differ, it will show which contract causes the difference.',
      who: [
        { role: 'Sales manager', gain: 'Sees why their forecast changed.' },
        { role: 'Finance manager', gain: 'Knows which period expected money belongs to.' },
        { role: 'General manager', gain: 'Gets one figure from two teams.' },
      ],
      before: ['Sales and finance keep two separate tables.', 'Two different totals come up in the meeting.', 'A postponed contract stays in the old period.'],
      after: ['Both teams look at the same list of contracts.', 'The system shows the contract that causes the difference.', 'Postponed income moves to the right period.'],
      flow: {
        title: 'Two teams have different forecasts for three months',
        story: 'A maintenance company forecasts its income for three months. This period is called a quarter. The sales team expects €90,000. The finance team calculates €60,000.',
        steps: [
          { who: 'corecore', does: 'The system compares the two forecasts contract by contract.', screen: { title: 'This quarter’s forecast', rows: [['Sales team', '€90,000', 'plain'], ['Finance team', '€60,000', 'plain'], ['Difference', '€30,000', 'stop']] } },
          { who: 'corecore', does: 'The system shows that one contract causes the difference. The customer postponed the start to next quarter.', screen: { title: 'This quarter’s forecast', rows: [['Sales team', 'Old start date', 'wait'], ['Finance team', 'New start date', 'ok'], ['Difference', 'Harbour maintenance contract', 'stop']] } },
        ],
        choice: {
          title: 'Volkan, the sales manager, reviews the forecast',
          options: [
            { label: 'Moves the contract to the next quarter', steps: [
              { who: 'Volkan', does: 'Volkan enters the new date. The two forecasts match.', screen: { title: 'This quarter’s forecast', rows: [['Sales team', '€60,000', 'ok'], ['Finance team', '€60,000', 'ok'], ['Difference', 'None', 'ok']] } },
              { who: 'General manager', does: 'The general manager sees both periods and plans spending to fit.', screen: { title: 'Income plan', rows: [['This quarter', '€60,000', 'ok'], ['Moved to next quarter', '€30,000', 'ok']] } },
            ] },
            { label: 'Leaves the date unchanged', steps: [
              { who: 'Volkan', does: 'Volkan thinks a signed contract is enough. He does not check the start date.', screen: { title: 'This quarter’s forecast', rows: [['Sales team', 'Still €90,000', 'stop'], ['Finance team', '€60,000', 'plain'], ['Difference', '€30,000', 'stop']] } },
              { who: 'General manager', does: 'The general manager plans spending with the higher figure. At quarter end €30,000 is missing.', screen: { title: 'Income plan', rows: [['This quarter', '€30,000 missing', 'stop'], ['Next task', 'Correct the contract date', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One income forecast', text: 'Sales and finance use the same list of contracts. The total comes from one place for both teams.' },
        { title: 'Reason for the difference', text: 'The system compares the two forecasts. It shows the contract and the date behind the difference.' },
        { title: 'Record of period changes', text: 'A postponed contract moves to its new period. The system also notes who made the change.' },
      ],
      limits: ['The product does not guarantee future income. The figure it shows is a forecast.', 'The product does not keep the accounts. Your finance team decides when income is recorded.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Vertrieb und Finanzabteilung dieselbe Umsatzprognose sehen. Weichen zwei Prognosen ab, soll es den Vertrag hinter dem Unterschied zeigen.',
      who: [
        { role: 'Vertriebsleitung', gain: 'Sieht, warum sich ihre Prognose geändert hat.' },
        { role: 'Finanzleitung', gain: 'Weiß, zu welchem Zeitraum erwartetes Geld gehört.' },
        { role: 'Geschäftsleitung', gain: 'Erhält von zwei Teams eine Zahl.' },
      ],
      before: ['Vertrieb und Finanzabteilung führen zwei getrennte Tabellen.', 'In der Besprechung stehen zwei verschiedene Summen im Raum.', 'Ein verschobener Vertrag bleibt im alten Zeitraum.'],
      after: ['Beide Teams sehen dieselbe Liste der Verträge.', 'Das System zeigt den Vertrag, der den Unterschied verursacht.', 'Verschobener Umsatz wandert in den richtigen Zeitraum.'],
      flow: {
        title: 'Zwei Teams haben verschiedene Prognosen für drei Monate',
        story: 'Eine Wartungsfirma schätzt ihren Umsatz für drei Monate. Dieser Zeitraum heißt Quartal. Der Vertrieb erwartet 90.000 Euro. Die Finanzabteilung rechnet mit 60.000 Euro.',
        steps: [
          { who: 'corecore', does: 'Das System vergleicht beide Prognosen Vertrag für Vertrag.', screen: { title: 'Prognose für dieses Quartal', rows: [['Vertrieb', '90.000 Euro', 'plain'], ['Finanzabteilung', '60.000 Euro', 'plain'], ['Unterschied', '30.000 Euro', 'stop']] } },
          { who: 'corecore', does: 'Der Unterschied kommt von einem einzigen Vertrag. Der Kunde hat den Beginn ins nächste Quartal verschoben.', screen: { title: 'Prognose für dieses Quartal', rows: [['Vertrieb', 'Alter Vertragsbeginn', 'wait'], ['Finanzabteilung', 'Neuer Vertragsbeginn', 'ok'], ['Unterschied', 'Vertrag zur Hafenwartung', 'stop']] } },
        ],
        choice: {
          title: 'Vertriebsleiter Volkan prüft die Prognose',
          options: [
            { label: 'Verschiebt den Vertrag ins nächste Quartal', steps: [
              { who: 'Volkan', does: 'Volkan trägt das neue Datum ein. Beide Prognosen stimmen überein.', screen: { title: 'Prognose für dieses Quartal', rows: [['Vertrieb', '60.000 Euro', 'ok'], ['Finanzabteilung', '60.000 Euro', 'ok'], ['Unterschied', 'Keiner', 'ok']] } },
              { who: 'Geschäftsleitung', does: 'Die Geschäftsleitung sieht beide Zeiträume und plant die Ausgaben danach.', screen: { title: 'Umsatzplan', rows: [['Dieses Quartal', '60.000 Euro', 'ok'], ['Ins nächste Quartal verschoben', '30.000 Euro', 'ok']] } },
            ] },
            { label: 'Lässt das Datum unverändert', steps: [
              { who: 'Volkan', does: 'Volkan hält die Unterschrift für ausreichend. Den Vertragsbeginn prüft er nicht.', screen: { title: 'Prognose für dieses Quartal', rows: [['Vertrieb', 'Weiter 90.000 Euro', 'stop'], ['Finanzabteilung', '60.000 Euro', 'plain'], ['Unterschied', '30.000 Euro', 'stop']] } },
              { who: 'Geschäftsleitung', does: 'Die Geschäftsleitung plant Ausgaben mit der höheren Zahl. Am Quartalsende fehlen 30.000 Euro.', screen: { title: 'Umsatzplan', rows: [['Dieses Quartal', '30.000 Euro fehlen', 'stop'], ['Nächste Aufgabe', 'Vertragsdatum korrigieren', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eine Umsatzprognose', text: 'Vertrieb und Finanzabteilung nutzen dieselbe Liste der Verträge. Die Summe kommt für beide aus derselben Quelle.' },
        { title: 'Grund für den Unterschied', text: 'Das System vergleicht beide Prognosen. Es zeigt Vertrag und Datum hinter dem Unterschied.' },
        { title: 'Verlauf der Verschiebungen', text: 'Ein verschobener Vertrag wandert in den neuen Zeitraum. Das System hält auch fest, wer das geändert hat.' },
      ],
      limits: ['Das Produkt garantiert keinen künftigen Umsatz. Die gezeigte Zahl ist eine Schätzung.', 'Das Produkt führt keine Buchhaltung. Wann Umsatz gebucht wird, entscheidet Ihre Finanzabteilung.'],
    },
  },
  'sales-enablement': {
    'tr-TR': {
      what: 'Bu ürün, satış temsilcisine güncel ürün belgesini görüşme sırasında buldurmayı hedefliyor. Eski belgeler temsilcinin listesinden kalkacak.',
      who: [
        { role: 'Yeni satış temsilcisi', gain: 'Teknik soruya doğru belgeyle cevap verir.' },
        { role: 'Ürün sorumlusu', gain: 'Belgeyi bir yerde değiştirir, herkes yenisini görür.' },
        { role: 'Bayi', gain: 'Hangi temsilciyi ararsa arasın aynı bilgiyi alır.' },
      ],
      before: ['Her temsilci belgeleri kendi bilgisayarında saklıyor.', 'Eski tablo aylarca kullanılıyor.', 'İki temsilci bayiye iki farklı değer söylüyor.'],
      after: ['Temsilci belgeyi ortak listede arıyor.', 'Eski tablonun yerine yenisi geçiyor.', 'Bütün temsilciler aynı değeri söylüyor.'],
      flow: {
        title: 'Bayi iki pompanın gücünü soruyor',
        story: 'Barış bir pompa üreticisinde işe yeni başladı. Bir bayi dakikada 50 litre su basan bir pompa arıyor. Bayi küçük ve büyük model arasında kararsız.',
        steps: [
          { who: 'Ürün sorumlusu', does: 'Ürün sorumlusu geçen hafta ölçülen değerleri ortak tabloya yazmıştı.', screen: { title: 'Pompa karşılaştırması', rows: [['Küçük model', 'Dakikada 40 litre', 'plain'], ['Büyük model', 'Dakikada 60 litre', 'plain'], ['Belge', 'Güncel', 'ok']] } },
          { who: 'Barış', does: 'Barış görüşme sırasında pompa diye arar.', screen: { title: 'Arama sonucu', rows: [['Pompa karşılaştırması', 'Güncel tablo', 'ok'], ['Barış’ın bilgisayarındaki dosya', 'Eski tablo, sistemin dışında', 'plain']] } },
        ],
        choice: {
          title: 'Barış bayiye hangi belgeyle cevap vereceğini seçer',
          options: [
            { label: 'Ortak listedeki güncel tabloyu açar', steps: [
              { who: 'Barış', does: 'Barış bayinin ihtiyacını tabloyla karşılaştırır. Büyük modeli önerir.', screen: { title: 'Pompa karşılaştırması', rows: [['Küçük model', '40 litre, ihtiyaca yetmiyor', 'stop'], ['Büyük model', '60 litre, ihtiyaca yetiyor', 'ok'], ['Belge', 'Güncel', 'ok']] } },
              { who: 'Bayi', does: 'Bayi aynı tabloyu e-postayla alır ve büyük modeli seçer.', screen: { title: 'Bayiye gönderilen', rows: [['Belge', 'Güncel tablo', 'ok'], ['Önerilen model', 'Büyük model', 'ok']] } },
            ] },
            { label: 'Bilgisayarındaki eski tabloyu açar', steps: [
              { who: 'Barış', does: 'Eski tabloda küçük model için yanlış değer yazıyor. Barış küçük modeli önerir.', screen: { title: 'Eski pompa tablosu', rows: [['Küçük model', '50 litre yazıyor', 'stop'], ['Büyük model', '60 litre', 'plain'], ['Belge', 'Eski', 'stop']] } },
              { who: 'Bayi', does: 'Pompa yeterli su basmaz. Bayi pompayı geri göndermek ister.', screen: { title: 'Bayiye gönderilen', rows: [['Belge', 'Eski tablo', 'stop'], ['Önerilen model', 'Küçük model, yetersiz', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Güncel belge listesi', text: 'Ürün sorumlusu yeni belgeyi ekler. Eski belge listeden kalkar.' },
        { title: 'Görüşme sırasında arama', text: 'Temsilci ürün adını veya soruyu yazar. Sistem ilgili tabloyu ve cevabı gösterir.' },
        { title: 'Yeni temsilci için hazırlık', text: 'Yeni temsilci sık sorulan soruları ve cevaplarını okur. Müdür hangi konuların okunduğunu görür.' },
      ],
      limits: ['Ürün belgedeki değerin doğru olduğunu denetlemez. Değeri ürün sorumlunuz yazar.', 'Ürün bir temsilcinin bilgisayarında sakladığı eski dosyayı silemez.'],
    },
    'en-GB': {
      what: 'This product is meant to help sales representatives find current product documents during a conversation. Old documents will disappear from their list.',
      who: [
        { role: 'New sales representative', gain: 'Answers a technical question with the right document.' },
        { role: 'Product manager', gain: 'Changes a document in one place for everyone.' },
        { role: 'Dealer', gain: 'Gets the same information from every representative.' },
      ],
      before: ['Every representative keeps documents on their own computer.', 'An old table stays in use for months.', 'Two representatives give a dealer two different values.'],
      after: ['The representative searches for the document in a shared list.', 'The new table takes the place of the old one.', 'All representatives give the same value.'],
      flow: {
        title: 'A dealer asks how strong two pumps are',
        story: 'Barış has just started at a pump manufacturer. A dealer needs a pump that moves 50 litres of water a minute. The dealer cannot decide between the small and the large model.',
        steps: [
          { who: 'Product manager', does: 'The product manager entered last week’s measurements in the shared table.', screen: { title: 'Pump comparison', rows: [['Small model', '40 litres a minute', 'plain'], ['Large model', '60 litres a minute', 'plain'], ['Document', 'Current', 'ok']] } },
          { who: 'Barış', does: 'Barış searches for the word pump during the conversation.', screen: { title: 'Search result', rows: [['Pump comparison', 'Current table', 'ok'], ['File on Barış’s computer', 'Old table, outside the system', 'plain']] } },
        ],
        choice: {
          title: 'Barış chooses which document to use for the answer',
          options: [
            { label: 'Opens the current table in the shared list', steps: [
              { who: 'Barış', does: 'Barış compares the dealer’s need with the table. He recommends the large model.', screen: { title: 'Pump comparison', rows: [['Small model', '40 litres, not enough', 'stop'], ['Large model', '60 litres, enough', 'ok'], ['Document', 'Current', 'ok']] } },
              { who: 'Dealer', does: 'The dealer gets the same table by email and chooses the large model.', screen: { title: 'Sent to the dealer', rows: [['Document', 'Current table', 'ok'], ['Recommended model', 'Large model', 'ok']] } },
            ] },
            { label: 'Opens the old table on his computer', steps: [
              { who: 'Barış', does: 'The old table has a wrong value for the small model. Barış recommends the small model.', screen: { title: 'Old pump table', rows: [['Small model', 'Says 50 litres', 'stop'], ['Large model', '60 litres', 'plain'], ['Document', 'Old', 'stop']] } },
              { who: 'Dealer', does: 'The pump does not move enough water. The dealer wants to send it back.', screen: { title: 'Sent to the dealer', rows: [['Document', 'Old table', 'stop'], ['Recommended model', 'Small model, too weak', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'List of current documents', text: 'The product manager adds the new document. The old one leaves the list.' },
        { title: 'Search during a conversation', text: 'The representative types a product name or a question. The system shows the matching table and answer.' },
        { title: 'Preparing new representatives', text: 'New representatives read common questions and their answers. The manager sees which topics have been read.' },
      ],
      limits: ['The product does not check whether a value in a document is right. Your product manager enters the value.', 'The product cannot delete an old file that a representative keeps on a computer.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt soll der Vertrieb das aktuelle Produktdokument schon während des Gesprächs finden. Alte Dokumente sollen aus der Liste verschwinden.',
      who: [
        { role: 'Neu im Vertrieb', gain: 'Beantwortet technische Fragen mit dem richtigen Dokument.' },
        { role: 'Produktleitung', gain: 'Ändert ein Dokument an einer Stelle für alle.' },
        { role: 'Händler', gain: 'Erhält von jeder Ansprechperson dieselbe Auskunft.' },
      ],
      before: ['Jede Person speichert Dokumente auf dem eigenen Computer.', 'Eine alte Tabelle bleibt monatelang in Gebrauch.', 'Zwei Personen nennen dem Händler zwei verschiedene Werte.'],
      after: ['Der Vertrieb sucht das Dokument in einer gemeinsamen Liste.', 'Die neue Tabelle ersetzt die alte.', 'Alle im Vertrieb nennen denselben Wert.'],
      flow: {
        title: 'Ein Händler fragt nach der Leistung zweier Pumpen',
        story: 'Barış hat gerade bei einem Pumpenhersteller angefangen. Ein Händler braucht eine Pumpe für 50 Liter Wasser pro Minute. Er schwankt zwischen dem kleinen und dem großen Modell.',
        steps: [
          { who: 'Produktleitung', does: 'Die Produktleitung hat die Messwerte der letzten Woche in die gemeinsame Tabelle eingetragen.', screen: { title: 'Vergleich der Pumpen', rows: [['Kleines Modell', '40 Liter pro Minute', 'plain'], ['Großes Modell', '60 Liter pro Minute', 'plain'], ['Dokument', 'Aktuell', 'ok']] } },
          { who: 'Barış', does: 'Barış sucht während des Gesprächs nach dem Wort Pumpe.', screen: { title: 'Suchergebnis', rows: [['Vergleich der Pumpen', 'Aktuelle Tabelle', 'ok'], ['Datei auf dem Computer von Barış', 'Alte Tabelle, außerhalb des Systems', 'plain']] } },
        ],
        choice: {
          title: 'Barış wählt das Dokument für seine Antwort',
          options: [
            { label: 'Öffnet die aktuelle Tabelle in der gemeinsamen Liste', steps: [
              { who: 'Barış', does: 'Barış vergleicht den Bedarf des Händlers mit der Tabelle. Er empfiehlt das große Modell.', screen: { title: 'Vergleich der Pumpen', rows: [['Kleines Modell', '40 Liter, reicht nicht', 'stop'], ['Großes Modell', '60 Liter, reicht', 'ok'], ['Dokument', 'Aktuell', 'ok']] } },
              { who: 'Händler', does: 'Der Händler erhält dieselbe Tabelle per E-Mail und wählt das große Modell.', screen: { title: 'An den Händler gesendet', rows: [['Dokument', 'Aktuelle Tabelle', 'ok'], ['Empfohlenes Modell', 'Großes Modell', 'ok']] } },
            ] },
            { label: 'Öffnet die alte Tabelle auf seinem Computer', steps: [
              { who: 'Barış', does: 'In der alten Tabelle steht ein falscher Wert. Barış empfiehlt das kleine Modell.', screen: { title: 'Alte Pumpentabelle', rows: [['Kleines Modell', 'Angegeben sind 50 Liter', 'stop'], ['Großes Modell', '60 Liter', 'plain'], ['Dokument', 'Alt', 'stop']] } },
              { who: 'Händler', does: 'Die Pumpe fördert zu wenig Wasser. Der Händler möchte sie zurückschicken.', screen: { title: 'An den Händler gesendet', rows: [['Dokument', 'Alte Tabelle', 'stop'], ['Empfohlenes Modell', 'Kleines Modell, zu schwach', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Liste aktueller Dokumente', text: 'Die Produktleitung fügt das neue Dokument hinzu. Das alte verschwindet aus der Liste.' },
        { title: 'Suche während des Gesprächs', text: 'Der Vertrieb gibt einen Produktnamen oder eine Frage ein. Das System zeigt die passende Tabelle und Antwort.' },
        { title: 'Vorbereitung für neue Kräfte', text: 'Neue Kräfte lesen häufige Fragen und ihre Antworten. Die Leitung sieht, welche Themen schon gelesen sind.' },
      ],
      limits: ['Das Produkt prüft nicht, ob ein Wert im Dokument stimmt. Den Wert trägt Ihre Produktleitung ein.', 'Das Produkt kann keine alte Datei löschen, die jemand auf dem eigenen Computer speichert.'],
    },
  },
  'sales-engagement': {
    'tr-TR': {
      what: 'Bu ürün, ilk tanışmadan randevuya kadar alıcıya ne zaman yazacağınızı planlamayı hedefliyor. Alıcı cevap verince temsilci sıradaki hatırlatmayı durdurabilecek.',
      who: [
        { role: 'Satış temsilcisi', gain: 'Bugün kime yazacağını sırayla görür.' },
        { role: 'Alıcı', gain: 'Cevap verdikten sonra gereksiz hatırlatma almaz.' },
      ],
      before: ['Temsilci kime ne zaman yazacağını aklında tutuyor.', 'Alıcının cevabı gelen kutusunda gözden kaçıyor.', 'Randevu alan kişiye yine hatırlatma gidiyor.'],
      after: ['Yazılacak günler bir planda duruyor.', 'Alıcının cevabı planın yanında görünüyor.', 'Temsilci cevaptan sonra hatırlatmayı iptal ediyor.'],
      flow: {
        title: 'Fuarda tanışılan alıcı randevu istiyor',
        story: 'Cem bir fuarda ambalaj makinesi tanıtıyor. Alıcı Melis ürün sunumunu istiyor. Cem sunumu gönderecek ve cevap gelmezse yeniden yazacak.',
        steps: [
          { who: 'Cem', does: 'Cem pazartesi günü sunumu gönderir. Cuma günü için bir hatırlatma planlar.', screen: { title: 'Melis için plan', rows: [['Pazartesi, sunum', 'Gönderildi', 'ok'], ['Melis’in cevabı', 'Bekleniyor', 'wait'], ['Cuma, hatırlatma', 'Planlandı', 'wait']] } },
          { who: 'Melis', does: 'Melis çarşamba günü cevap verir ve salı günü için randevu ister.', screen: { title: 'Melis için plan', rows: [['Pazartesi, sunum', 'Gönderildi', 'ok'], ['Melis’in cevabı', 'Salı günü görüşelim', 'ok'], ['Cuma, hatırlatma', 'Hâlâ planda', 'wait']] } },
        ],
        choice: {
          title: 'Cem cuma günkü hatırlatmaya karar verir',
          options: [
            { label: 'Cevabı okur ve hatırlatmayı iptal eder', steps: [
              { who: 'Cem', does: 'Cem randevuyu onaylar ve cuma günkü mesajı plandan çıkarır.', screen: { title: 'Melis için plan', rows: [['Pazartesi, sunum', 'Gönderildi', 'ok'], ['Melis’in cevabı', 'Randevu onaylandı', 'ok'], ['Cuma, hatırlatma', 'İptal edildi', 'ok']] } },
              { who: 'Melis', does: 'Melis yalnız randevu onayını alır. Salı günü görüşmeye hazır gelir.', screen: { title: 'Randevu', rows: [['Salı günkü görüşme', 'İki taraf da onayladı', 'ok'], ['Gönderilen hatırlatma', 'Yok', 'plain']] } },
            ] },
            { label: 'Cevaba bakmaz ve planı olduğu gibi bırakır', steps: [
              { who: 'corecore', does: 'Cuma günü planlanan mesaj gider. Mesaj, Melis’ten cevap gelmediğini söyler.', screen: { title: 'Melis için plan', rows: [['Pazartesi, sunum', 'Gönderildi', 'ok'], ['Melis’in cevabı', 'İki gündür okunmadı', 'stop'], ['Cuma, hatırlatma', 'Gönderildi', 'stop']] } },
              { who: 'Melis', does: 'Melis isteğinin okunmadığını anlar. Salı günü için başka bir firmayla sözleşir.', screen: { title: 'Randevu', rows: [['Salı günkü görüşme', 'Yapılmayacak', 'stop'], ['Gönderilen hatırlatma', 'Cevaptan sonra gitti', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yazma planı', text: 'Temsilci hangi gün ne göndereceğini önceden seçer. Sistem her sabah o günün listesini gösterir.' },
        { title: 'Cevap uyarısı', text: 'Alıcı cevap verince sistem bunu planda işaretler. Temsilci sıradaki mesajı görüp durdurur.' },
        { title: 'Randevuya geçiş', text: 'Alıcı uygun olduğu günü yazar. Temsilci randevuyu aynı ekranda onaylar.' },
      ],
      limits: ['Ürün alıcının cevap vereceğini garanti etmez.', 'Ürün, kişiden alacağınız iznin yerine geçmez. Görüşmek istemeyen kişileri listeden siz çıkarırsınız.'],
    },
    'en-GB': {
      what: 'This product is meant to plan your messages to a buyer until the appointment. When the buyer answers, the representative will be able to stop the next reminder.',
      who: [
        { role: 'Sales representative', gain: 'Sees in order who to write to today.' },
        { role: 'Buyer', gain: 'Gets no needless reminder after answering.' },
      ],
      before: ['The representative remembers who to write to and when.', 'The buyer’s answer is overlooked in the inbox.', 'Someone who made an appointment still gets a reminder.'],
      after: ['The days for writing are in a plan.', 'The buyer’s answer appears next to the plan.', 'The representative cancels the reminder after an answer.'],
      flow: {
        title: 'A buyer from the trade fair wants an appointment',
        story: 'Cem presents packaging machines at a trade fair. Melis, a buyer, asks for the product presentation. Cem will send it and write again if no answer comes.',
        steps: [
          { who: 'Cem', does: 'Cem sends the presentation on Monday. He plans a reminder for Friday.', screen: { title: 'Plan for Melis', rows: [['Monday, presentation', 'Sent', 'ok'], ['Answer from Melis', 'Awaited', 'wait'], ['Friday, reminder', 'Planned', 'wait']] } },
          { who: 'Melis', does: 'Melis answers on Wednesday and asks for an appointment on Tuesday.', screen: { title: 'Plan for Melis', rows: [['Monday, presentation', 'Sent', 'ok'], ['Answer from Melis', 'Let us meet on Tuesday', 'ok'], ['Friday, reminder', 'Still in the plan', 'wait']] } },
        ],
        choice: {
          title: 'Cem decides about the reminder on Friday',
          options: [
            { label: 'Reads the answer and cancels the reminder', steps: [
              { who: 'Cem', does: 'Cem confirms the appointment and removes Friday’s message from the plan.', screen: { title: 'Plan for Melis', rows: [['Monday, presentation', 'Sent', 'ok'], ['Answer from Melis', 'Appointment confirmed', 'ok'], ['Friday, reminder', 'Cancelled', 'ok']] } },
              { who: 'Melis', does: 'Melis gets only the confirmation. She comes prepared to the meeting on Tuesday.', screen: { title: 'Appointment', rows: [['Meeting on Tuesday', 'Confirmed by both', 'ok'], ['Reminders sent', 'None', 'plain']] } },
            ] },
            { label: 'Does not look at the answer and leaves the plan as it is', steps: [
              { who: 'corecore', does: 'The planned message goes out on Friday. It says that Melis has not answered.', screen: { title: 'Plan for Melis', rows: [['Monday, presentation', 'Sent', 'ok'], ['Answer from Melis', 'Unread for two days', 'stop'], ['Friday, reminder', 'Sent', 'stop']] } },
              { who: 'Melis', does: 'Melis sees that nobody read her request. She arranges Tuesday with another company.', screen: { title: 'Appointment', rows: [['Meeting on Tuesday', 'Will not take place', 'stop'], ['Reminders sent', 'Went out after the answer', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Writing plan', text: 'The representative chooses in advance what to send on which day. Every morning the system shows the list for that day.' },
        { title: 'Notice of an answer', text: 'When the buyer answers, the system marks it in the plan. The representative sees the next message and stops it.' },
        { title: 'Moving on to an appointment', text: 'The buyer names a suitable day. The representative confirms the appointment on the same screen.' },
      ],
      limits: ['The product does not guarantee that a buyer answers.', 'The product does not replace permission from the person. You remove people who do not want contact from the list.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Sie planen, wann Sie einem Interessenten bis zum Termin schreiben. Antwortet er, soll der Vertrieb die nächste Erinnerung stoppen können.',
      who: [
        { role: 'Vertrieb', gain: 'Sieht der Reihe nach, wer heute eine Nachricht bekommt.' },
        { role: 'Interessentin oder Interessent', gain: 'Erhält nach einer Antwort keine unnötige Erinnerung.' },
      ],
      before: ['Der Vertrieb merkt sich selbst, wem er wann schreibt.', 'Die Antwort geht im Posteingang unter.', 'Auch nach einer Terminzusage kommt noch eine Erinnerung.'],
      after: ['Die Tage für Nachrichten stehen in einem Plan.', 'Die Antwort erscheint neben dem Plan.', 'Der Vertrieb streicht die Erinnerung nach einer Antwort.'],
      flow: {
        title: 'Eine Interessentin von der Messe möchte einen Termin',
        story: 'Cem stellt auf einer Messe Verpackungsmaschinen vor. Die Einkäuferin Melis bittet um die Präsentation. Cem schickt sie und schreibt noch einmal, falls keine Antwort kommt.',
        steps: [
          { who: 'Cem', does: 'Cem schickt am Montag die Präsentation. Für Freitag plant er eine Erinnerung.', screen: { title: 'Plan für Melis', rows: [['Montag, Präsentation', 'Gesendet', 'ok'], ['Antwort von Melis', 'Steht aus', 'wait'], ['Freitag, Erinnerung', 'Geplant', 'wait']] } },
          { who: 'Melis', does: 'Melis antwortet am Mittwoch und bittet um einen Termin am Dienstag.', screen: { title: 'Plan für Melis', rows: [['Montag, Präsentation', 'Gesendet', 'ok'], ['Antwort von Melis', 'Treffen wir uns am Dienstag', 'ok'], ['Freitag, Erinnerung', 'Noch im Plan', 'wait']] } },
        ],
        choice: {
          title: 'Cem entscheidet über die Erinnerung am Freitag',
          options: [
            { label: 'Liest die Antwort und streicht die Erinnerung', steps: [
              { who: 'Cem', does: 'Cem bestätigt den Termin und nimmt die Nachricht vom Freitag aus dem Plan.', screen: { title: 'Plan für Melis', rows: [['Montag, Präsentation', 'Gesendet', 'ok'], ['Antwort von Melis', 'Termin bestätigt', 'ok'], ['Freitag, Erinnerung', 'Gestrichen', 'ok']] } },
              { who: 'Melis', does: 'Melis erhält nur die Bestätigung. Am Dienstag kommt sie vorbereitet zum Gespräch.', screen: { title: 'Termin', rows: [['Gespräch am Dienstag', 'Von beiden bestätigt', 'ok'], ['Gesendete Erinnerungen', 'Keine', 'plain']] } },
            ] },
            { label: 'Sieht die Antwort nicht an und lässt den Plan stehen', steps: [
              { who: 'corecore', does: 'Am Freitag geht die geplante Nachricht hinaus. Darin steht, dass Melis nicht geantwortet habe.', screen: { title: 'Plan für Melis', rows: [['Montag, Präsentation', 'Gesendet', 'ok'], ['Antwort von Melis', 'Seit zwei Tagen ungelesen', 'stop'], ['Freitag, Erinnerung', 'Gesendet', 'stop']] } },
              { who: 'Melis', does: 'Melis merkt, dass niemand ihre Bitte gelesen hat. Sie trifft am Dienstag eine andere Firma.', screen: { title: 'Termin', rows: [['Gespräch am Dienstag', 'Findet nicht statt', 'stop'], ['Gesendete Erinnerungen', 'Ging nach der Antwort hinaus', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Plan für Nachrichten', text: 'Der Vertrieb wählt im Voraus, was er an welchem Tag sendet. Das System zeigt jeden Morgen die Liste des Tages.' },
        { title: 'Hinweis auf eine Antwort', text: 'Kommt eine Antwort, markiert das System sie im Plan. Der Vertrieb sieht die nächste Nachricht und stoppt sie.' },
        { title: 'Weiter zum Termin', text: 'Die Interessentin nennt einen passenden Tag. Der Vertrieb bestätigt den Termin auf demselben Bildschirm.' },
      ],
      limits: ['Das Produkt garantiert nicht, dass jemand antwortet.', 'Das Produkt ersetzt nicht die Erlaubnis der Person. Wer keinen Kontakt wünscht, den nehmen Sie aus der Liste.'],
    },
  },
  'sales-intelligence': {
    'tr-TR': {
      what: 'Bu ürün, satış rakamlarını bölge bölge karşılaştırmayı hedefliyor. Satışın hangi bölgede ve hangi adımda düştüğünü gösterecek.',
      who: [
        { role: 'Bölge müdürü', gain: 'Kendi bölgesini diğerleriyle karşılaştırır.' },
        { role: 'Satış direktörü', gain: 'Önce hangi bölgeye bakacağını seçer.' },
      ],
      before: ['Bölge rakamları ayrı dosyalarda geliyor.', 'Müdür düşen satışın nedenini tahmin ediyor.', 'Ekip yüzdeye bakıyor, kaç kişiyi kapsadığını bilmiyor.'],
      after: ['Bütün bölgeler aynı tabloda duruyor.', 'Müdür satışın hangi adımda durduğunu görüyor.', 'Yüzdenin yanında kişi sayısı da yazıyor.'],
      flow: {
        title: 'Güney bölgesinde siparişler düşüyor',
        story: 'Bir kahve makinesi markası iş yerlerine ücretsiz deneme veriyor. Her bölgede 100 iş yeri denedi. Güney bölgesinden daha az sipariş geliyor.',
        steps: [
          { who: 'corecore', does: 'Sistem denemeden siparişe geçen iş yerlerini bölgelere göre sayar.', screen: { title: 'Deneme ve sipariş', rows: [['Kuzey', '100 denemeden 30 sipariş', 'ok'], ['Güney', '100 denemeden 12 sipariş', 'stop'], ['Güneydeki neden', 'Bilinmiyor', 'wait']] } },
          { who: 'Arda', does: 'Güney bölge müdürü Arda sipariş vermeyenleri açar. Bazıları denemeden sonra hiç aranmamıştır.', screen: { title: 'Deneme ve sipariş', rows: [['Kuzey', 'Hepsi arandı', 'ok'], ['Güney', '40 iş yeri aranmadı', 'stop'], ['Güneydeki neden', 'Arama eksik olabilir', 'wait']] } },
        ],
        choice: {
          title: 'Arda önce ne yapacağını seçer',
          options: [
            { label: 'Aranmayan 40 iş yerini ekibe dağıtır', steps: [
              { who: 'Satış ekibi', does: 'Ekip listedeki iş yerlerini arar. Örnekte 10 iş yeri sipariş verir.', screen: { title: 'Deneme ve sipariş', rows: [['Kuzey', '30 sipariş', 'plain'], ['Güney', '22 sipariş', 'ok'], ['Aranmayan iş yeri', 'Kalmadı', 'ok']] } },
              { who: 'Arda', does: 'Arda denemeden sonra arama yapılmasını ekip kuralı yapar.', screen: { title: 'Güney bölgesi planı', rows: [['Öncelik', 'Denemeden sonra arama', 'ok'], ['Fiyat', 'Değişmedi', 'plain']] } },
            ] },
            { label: 'Nedenini incelemeden indirim yapar', steps: [
              { who: 'Arda', does: 'Arda yeni müşterilere indirim duyurur. Deneme yapanları yine kimse aramaz.', screen: { title: 'Deneme ve sipariş', rows: [['Kuzey', '30 sipariş', 'plain'], ['Güney', '13 sipariş', 'stop'], ['Aranmayan iş yeri', 'Hâlâ 40', 'stop']] } },
              { who: 'corecore', does: 'Sistem indirimden sonra da aynı adımın durduğunu gösterir.', screen: { title: 'Güney bölgesi planı', rows: [['Öncelik', 'Deneme yapanları arayın', 'wait'], ['Fiyat', 'Düştü, sorun sürüyor', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bölge karşılaştırması', text: 'Sistem bölgeleri aynı ölçüyle yan yana koyar. Örneğin denemeden siparişe geçenleri sayar.' },
        { title: 'Durulan adım', text: 'Müdür bir rakamı açar ve arkasındaki müşterileri görür. Satışın nerede durduğunu böyle bulur.' },
        { title: 'Yüzde ve sayı birlikte', text: 'Sistem oranın yanında kaç müşteriye dayandığını yazar. Az müşteriye dayanan oran böylece fark edilir.' },
      ],
      limits: ['Ürün satışın neden düştüğünü kesin olarak bilemez. Nedeni müşterilerle konuşan ekibiniz doğrular.', 'Ürün fiyat veya indirim kararı vermez.'],
    },
    'en-GB': {
      what: 'This product is meant to compare sales figures region by region. It will show in which region and at which step sales drop.',
      who: [
        { role: 'Regional manager', gain: 'Compares their own region with the others.' },
        { role: 'Sales director', gain: 'Chooses which region to look at first.' },
      ],
      before: ['Figures from each region arrive in separate files.', 'The manager guesses why sales have dropped.', 'The team sees a percentage but not how many people it covers.'],
      after: ['All regions are in the same table.', 'The manager sees the step at which sales stop.', 'The number of people stands next to the percentage.'],
      flow: {
        title: 'Orders are dropping in the southern region',
        story: 'A coffee machine brand offers workplaces a free trial. In each region 100 workplaces tried it. Fewer orders come from the south.',
        steps: [
          { who: 'corecore', does: 'The system counts by region the workplaces that ordered after a trial.', screen: { title: 'Trials and orders', rows: [['North', '30 orders from 100 trials', 'ok'], ['South', '12 orders from 100 trials', 'stop'], ['Reason in the south', 'Unknown', 'wait']] } },
          { who: 'Arda', does: 'Arda, the southern manager, opens the list without orders. Some were never called after the trial.', screen: { title: 'Trials and orders', rows: [['North', 'All were called', 'ok'], ['South', '40 workplaces not called', 'stop'], ['Reason in the south', 'Calls may be missing', 'wait']] } },
        ],
        choice: {
          title: 'Arda chooses what to do first',
          options: [
            { label: 'Shares out the 40 uncalled workplaces among the team', steps: [
              { who: 'Sales team', does: 'The team calls the workplaces on the list. In this example 10 workplaces order.', screen: { title: 'Trials and orders', rows: [['North', '30 orders', 'plain'], ['South', '22 orders', 'ok'], ['Workplaces not called', 'None left', 'ok']] } },
              { who: 'Arda', does: 'Arda makes a call after every trial a team rule.', screen: { title: 'Plan for the southern region', rows: [['Priority', 'Call after the trial', 'ok'], ['Price', 'Unchanged', 'plain']] } },
            ] },
            { label: 'Gives a discount without looking into the reason', steps: [
              { who: 'Arda', does: 'Arda announces a discount for new customers. Still nobody calls those who had a trial.', screen: { title: 'Trials and orders', rows: [['North', '30 orders', 'plain'], ['South', '13 orders', 'stop'], ['Workplaces not called', 'Still 40', 'stop']] } },
              { who: 'corecore', does: 'The system shows that the same step is still stuck after the discount.', screen: { title: 'Plan for the southern region', rows: [['Priority', 'Call those who had a trial', 'wait'], ['Price', 'Lower, problem remains', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Comparing regions', text: 'The system puts regions side by side with the same measure. For example, it counts orders that follow a trial.' },
        { title: 'The step where sales stop', text: 'The manager opens a figure and sees the customers behind it. This shows where the sale stopped.' },
        { title: 'Percentage and number together', text: 'The system shows how many customers a percentage is based on. A rate based on few customers then stands out.' },
      ],
      limits: ['The product cannot know for certain why sales drop. Your team confirms the reason by talking to customers.', 'The product does not decide on prices or discounts.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Verkaufszahlen nach Regionen vergleichen. Es soll zeigen, in welcher Region und bei welchem Schritt der Verkauf nachlässt.',
      who: [
        { role: 'Regionalleitung', gain: 'Vergleicht die eigene Region mit den anderen.' },
        { role: 'Vertriebsleitung', gain: 'Wählt, welche Region sie zuerst ansieht.' },
      ],
      before: ['Die Zahlen der Regionen kommen in getrennten Dateien.', 'Die Leitung vermutet nur, warum der Verkauf nachlässt.', 'Das Team sieht Prozente, aber nicht die Zahl der Personen dahinter.'],
      after: ['Alle Regionen stehen in derselben Tabelle.', 'Die Leitung sieht, bei welchem Schritt der Verkauf stockt.', 'Neben dem Prozentwert steht auch die Zahl der Personen.'],
      flow: {
        title: 'In der Region Süd gehen die Bestellungen zurück',
        story: 'Eine Marke für Kaffeemaschinen bietet Betrieben einen kostenlosen Test an. In jeder Region haben 100 Betriebe getestet. Aus dem Süden kommen weniger Bestellungen.',
        steps: [
          { who: 'corecore', does: 'Das System zählt je Region die Betriebe, die nach dem Test bestellt haben.', screen: { title: 'Tests und Bestellungen', rows: [['Nord', '30 Bestellungen aus 100 Tests', 'ok'], ['Süd', '12 Bestellungen aus 100 Tests', 'stop'], ['Grund im Süden', 'Unbekannt', 'wait']] } },
          { who: 'Arda', does: 'Arda leitet die Region Süd und öffnet die Betriebe ohne Bestellung. Einige wurden nach dem Test nie angerufen.', screen: { title: 'Tests und Bestellungen', rows: [['Nord', 'Alle angerufen', 'ok'], ['Süd', '40 Betriebe nicht angerufen', 'stop'], ['Grund im Süden', 'Vielleicht fehlende Anrufe', 'wait']] } },
        ],
        choice: {
          title: 'Arda wählt den ersten Schritt',
          options: [
            { label: 'Verteilt die 40 nicht angerufenen Betriebe im Team', steps: [
              { who: 'Vertrieb', does: 'Das Team ruft die Betriebe auf der Liste an. Im Beispiel bestellen 10 Betriebe.', screen: { title: 'Tests und Bestellungen', rows: [['Nord', '30 Bestellungen', 'plain'], ['Süd', '22 Bestellungen', 'ok'], ['Nicht angerufene Betriebe', 'Keine mehr', 'ok']] } },
              { who: 'Arda', does: 'Arda macht den Anruf nach jedem Test zur Regel im Team.', screen: { title: 'Plan für die Region Süd', rows: [['Vorrang', 'Anruf nach dem Test', 'ok'], ['Preis', 'Unverändert', 'plain']] } },
            ] },
            { label: 'Gibt Rabatt, ohne den Grund zu prüfen', steps: [
              { who: 'Arda', does: 'Arda kündigt einen Rabatt für neue Kunden an. Die Testbetriebe ruft weiter niemand an.', screen: { title: 'Tests und Bestellungen', rows: [['Nord', '30 Bestellungen', 'plain'], ['Süd', '13 Bestellungen', 'stop'], ['Nicht angerufene Betriebe', 'Weiter 40', 'stop']] } },
              { who: 'corecore', does: 'Das System zeigt, dass derselbe Schritt auch nach dem Rabatt stockt.', screen: { title: 'Plan für die Region Süd', rows: [['Vorrang', 'Testbetriebe anrufen', 'wait'], ['Preis', 'Gesenkt, Problem bleibt', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Regionen vergleichen', text: 'Das System vergleicht Regionen mit demselben Maß. Es zählt zum Beispiel Bestellungen nach einem Test.' },
        { title: 'Der Schritt, der stockt', text: 'Die Leitung öffnet eine Zahl und sieht die Kunden dahinter. So findet sie die Stelle, an der es stockt.' },
        { title: 'Prozent und Anzahl zusammen', text: 'Das System zeigt, auf wie vielen Kunden ein Prozentwert beruht. Ein Wert aus wenigen Kunden fällt dadurch auf.' },
      ],
      limits: ['Das Produkt kennt den Grund für weniger Verkäufe nicht sicher. Ihr Team klärt ihn im Gespräch mit Kunden.', 'Das Produkt entscheidet nicht über Preise oder Rabatte.'],
    },
  },
  'service-automation': {
    'tr-TR': {
      what: 'Bu ürün, destek adresine gelen mesajları yazdığınız kurallara göre doğru ekibe göndermeyi hedefliyor. Konusu belli olmayan mesajı önce bir insan okuyacak.',
      who: [
        { role: 'Destek yöneticisi', gain: 'Hangi mesajın hangi ekibe gideceğini yazar.' },
        { role: 'Destek temsilcisi', gain: 'Zamanını düşünmesi gereken mesajlara ayırır.' },
        { role: 'Müşteri', gain: 'Basit isteğine daha az bekleyerek cevap alır.' },
      ],
      before: ['Temsilci her mesajı açıp elle yönlendiriyor.', 'Basit istekler zor mesajların arkasında bekliyor.', 'Yanlış ekibe giden mesaj geri dönüyor.'],
      after: ['Açık istekler doğrudan ilgili ekibe gidiyor.', 'Temsilci yalnız belirsiz mesajları okuyor.', 'Yönetici kuralın gönderdiği mesajları kontrol ediyor.'],
      flow: {
        title: 'Fatura isteyen mesajlar kendiliğinden ayrılıyor',
        story: 'Bir internet sağlayıcısının tek destek adresi var. Bu sabah iki mesaj geliyor. Birinci müşteri fatura kopyası istiyor. İkinci müşteri faturadaki tutara itiraz ediyor.',
        steps: [
          { who: 'corecore', does: 'Sistem iki mesajda da fatura kelimesini bulur.', screen: { title: 'Gelen mesajlar', rows: [['Birinci mesaj', 'Fatura kopyası istiyorum', 'plain'], ['İkinci mesaj', 'Faturamdaki tutar yanlış', 'plain'], ['Kural', 'Yazılmadı', 'wait']] } },
          { who: 'Filiz', does: 'Destek yöneticisi Filiz bu mesajlar için bir kural yazmaya başlar.', screen: { title: 'Gelen mesajlar', rows: [['Birinci mesaj', 'İsteği açık', 'wait'], ['İkinci mesaj', 'İnceleme istiyor', 'wait'], ['Kural', 'Yazılıyor', 'wait']] } },
        ],
        choice: {
          title: 'Filiz kuralın sınırını belirler',
          options: [
            { label: 'Yalnız fatura kopyası isteyenleri ayırır', steps: [
              { who: 'corecore', does: 'Sistem birinci mesajı fatura ekibine gönderir. İkinci mesajı temsilciye bırakır.', screen: { title: 'Gelen mesajlar', rows: [['Birinci mesaj', 'Fatura ekibinde', 'ok'], ['İkinci mesaj', 'Temsilci okuyor', 'ok'], ['Kural', 'Açık', 'ok']] } },
              { who: 'Destek temsilcisi', does: 'Temsilci itirazı okur ve müşteriden eksik bilgiyi ister.', screen: { title: 'Sabahın sonucu', rows: [['Fatura kopyası', 'Gönderildi', 'ok'], ['Tutar itirazı', 'Temsilci inceliyor', 'wait']] } },
            ] },
            { label: 'İçinde fatura geçen her mesajı ayırır', steps: [
              { who: 'corecore', does: 'Sistem iki mesaja da aynı hazır cevabı ve fatura kopyasını gönderir.', screen: { title: 'Gelen mesajlar', rows: [['Birinci mesaj', 'Kopya gönderildi', 'ok'], ['İkinci mesaj', 'Kopya gönderildi, itiraz okunmadı', 'stop'], ['Kural', 'Çok geniş', 'stop']] } },
              { who: 'Filiz', does: 'İkinci müşteri yeniden yazar. Filiz kuralı daraltır.', screen: { title: 'Sabahın sonucu', rows: [['Fatura kopyası', 'Gönderildi', 'ok'], ['Tutar itirazı', 'Cevapsız kaldı', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yönlendirme kuralı', text: 'Yönetici hangi isteğin hangi ekibe gideceğini yazar. Sistem uyan mesajı o ekibe gönderir.' },
        { title: 'İnsan incelemesi', text: 'Kurala uymayan mesaj temsilcinin listesinde kalır. Sistem bu mesaja hazır cevap göndermez.' },
        { title: 'Kural denemesi', text: 'Yönetici kuralı önce eski mesajlarda dener. Hangi mesajların ayrılacağını görüp kuralı açar.' },
      ],
      limits: ['Ürün itiraz veya şikâyet hakkında karar vermez. Bu mesajları ekibiniz inceler.', 'Ürün her mesajın konusunu doğru anlayacağını garanti etmez.'],
    },
    'en-GB': {
      what: 'This product is meant to send support messages to the right team by your rules. A person will first read any message with an unclear topic.',
      who: [
        { role: 'Support manager', gain: 'Writes down which message goes to which team.' },
        { role: 'Support agent', gain: 'Spends time on messages that need thought.' },
        { role: 'Customer', gain: 'Waits less for an answer to a simple request.' },
      ],
      before: ['The agent opens every message and passes it on by hand.', 'Simple requests wait behind difficult messages.', 'A message sent to the wrong team comes back.'],
      after: ['Clear requests go straight to the right team.', 'The agent reads only the unclear messages.', 'The manager checks the messages that the rule has sent.'],
      flow: {
        title: 'Messages asking for an invoice are sorted by themselves',
        story: 'An internet provider has one support address. Two messages arrive this morning. The first customer wants a copy of an invoice. The second customer disputes the amount on an invoice.',
        steps: [
          { who: 'corecore', does: 'The system finds the word invoice in both messages.', screen: { title: 'Incoming messages', rows: [['First message', 'I need a copy of my invoice', 'plain'], ['Second message', 'The amount on my invoice is wrong', 'plain'], ['Rule', 'Not written', 'wait']] } },
          { who: 'Filiz', does: 'Filiz, the support manager, starts writing a rule for these messages.', screen: { title: 'Incoming messages', rows: [['First message', 'Clear request', 'wait'], ['Second message', 'Needs a review', 'wait'], ['Rule', 'Being written', 'wait']] } },
        ],
        choice: {
          title: 'Filiz sets the limits of the rule',
          options: [
            { label: 'Sorts only messages that ask for a copy', steps: [
              { who: 'corecore', does: 'The system sends the first message to the billing team. It leaves the second to an agent.', screen: { title: 'Incoming messages', rows: [['First message', 'With the billing team', 'ok'], ['Second message', 'Agent is reading it', 'ok'], ['Rule', 'Turned on', 'ok']] } },
              { who: 'Support agent', does: 'The agent reads the dispute and asks the customer for the missing details.', screen: { title: 'Result of the morning', rows: [['Invoice copy', 'Sent', 'ok'], ['Dispute about the amount', 'Agent is looking into it', 'wait']] } },
            ] },
            { label: 'Sorts every message that contains the word invoice', steps: [
              { who: 'corecore', does: 'The system sends both customers the same ready-made answer and an invoice copy.', screen: { title: 'Incoming messages', rows: [['First message', 'Copy sent', 'ok'], ['Second message', 'Copy sent, dispute not read', 'stop'], ['Rule', 'Too broad', 'stop']] } },
              { who: 'Filiz', does: 'The second customer writes again. Filiz narrows the rule.', screen: { title: 'Result of the morning', rows: [['Invoice copy', 'Sent', 'ok'], ['Dispute about the amount', 'Left unanswered', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Sorting rule', text: 'The manager writes down which request goes to which team. The system sends matching messages to that team.' },
        { title: 'Review by a person', text: 'A message that fits no rule stays in the agent’s list. The system sends no ready-made answer to it.' },
        { title: 'Trying out a rule', text: 'The manager first tries the rule on old messages. They see what it would sort and then turn it on.' },
      ],
      limits: ['The product does not decide on disputes or complaints. Your team reviews these messages.', 'The product does not guarantee that it understands the topic of every message.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Nachrichten an den Kundenservice nach Ihren Regeln an das richtige Team senden. Nachrichten mit unklarem Thema soll zuerst ein Mensch lesen.',
      who: [
        { role: 'Leitung des Kundenservice', gain: 'Legt fest, welche Nachricht an welches Team geht.' },
        { role: 'Kundenservice', gain: 'Hat Zeit für Nachrichten, die Überlegung brauchen.' },
        { role: 'Kundin oder Kunde', gain: 'Wartet bei einfachen Bitten kürzer auf Antwort.' },
      ],
      before: ['Der Kundenservice öffnet jede Nachricht und leitet sie von Hand weiter.', 'Einfache Bitten warten hinter schwierigen Nachrichten.', 'Eine Nachricht an das falsche Team kommt zurück.'],
      after: ['Klare Bitten gehen direkt an das richtige Team.', 'Der Kundenservice liest nur die unklaren Nachrichten.', 'Die Leitung prüft, was die Regel weitergeleitet hat.'],
      flow: {
        title: 'Bitten um eine Rechnung werden von selbst sortiert',
        story: 'Ein Internetanbieter hat eine einzige Serviceadresse. Heute Morgen kommen zwei Nachrichten. Die erste Person möchte eine Rechnungskopie. Die zweite Person beanstandet den Betrag auf einer Rechnung.',
        steps: [
          { who: 'corecore', does: 'Das System findet in beiden Nachrichten das Wort Rechnung.', screen: { title: 'Neue Nachrichten', rows: [['Erste Nachricht', 'Ich brauche eine Rechnungskopie', 'plain'], ['Zweite Nachricht', 'Der Betrag auf meiner Rechnung ist falsch', 'plain'], ['Regel', 'Nicht geschrieben', 'wait']] } },
          { who: 'Filiz', does: 'Filiz leitet den Kundenservice und schreibt eine Regel für diese Nachrichten.', screen: { title: 'Neue Nachrichten', rows: [['Erste Nachricht', 'Klare Bitte', 'wait'], ['Zweite Nachricht', 'Muss geprüft werden', 'wait'], ['Regel', 'In Arbeit', 'wait']] } },
        ],
        choice: {
          title: 'Filiz legt die Grenzen der Regel fest',
          options: [
            { label: 'Sortiert nur Bitten um eine Rechnungskopie', steps: [
              { who: 'corecore', does: 'Die erste Nachricht geht an das Rechnungsteam. Die zweite bleibt beim Kundenservice.', screen: { title: 'Neue Nachrichten', rows: [['Erste Nachricht', 'Beim Rechnungsteam', 'ok'], ['Zweite Nachricht', 'Wird von einem Menschen gelesen', 'ok'], ['Regel', 'Eingeschaltet', 'ok']] } },
              { who: 'Kundenservice', does: 'Der Kundenservice liest die Beanstandung und bittet um die fehlenden Angaben.', screen: { title: 'Ergebnis des Morgens', rows: [['Rechnungskopie', 'Gesendet', 'ok'], ['Beanstandeter Betrag', 'Wird geprüft', 'wait']] } },
            ] },
            { label: 'Sortiert jede Nachricht mit dem Wort Rechnung', steps: [
              { who: 'corecore', does: 'Das System sendet beiden dieselbe fertige Antwort und eine Rechnungskopie.', screen: { title: 'Neue Nachrichten', rows: [['Erste Nachricht', 'Kopie gesendet', 'ok'], ['Zweite Nachricht', 'Kopie gesendet, Beanstandung ungelesen', 'stop'], ['Regel', 'Zu weit gefasst', 'stop']] } },
              { who: 'Filiz', does: 'Die zweite Person schreibt noch einmal. Filiz fasst die Regel enger.', screen: { title: 'Ergebnis des Morgens', rows: [['Rechnungskopie', 'Gesendet', 'ok'], ['Beanstandeter Betrag', 'Ohne Antwort', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Regel zum Sortieren', text: 'Die Leitung legt fest, welche Bitte an welches Team geht. Das System sendet passende Nachrichten dorthin.' },
        { title: 'Prüfung durch Menschen', text: 'Passt keine Regel, bleibt die Nachricht beim Kundenservice. Das System sendet darauf keine fertige Antwort.' },
        { title: 'Regel ausprobieren', text: 'Die Leitung testet die Regel zuerst an alten Nachrichten. Sie sieht das Ergebnis und schaltet die Regel dann ein.' },
      ],
      limits: ['Das Produkt entscheidet nicht über Beanstandungen oder Beschwerden. Diese Nachrichten prüft Ihr Team.', 'Das Produkt garantiert nicht, dass es das Thema jeder Nachricht richtig erkennt.'],
    },
  },
  'social-media': {
    'tr-TR': {
      what: 'Bu ürün, sosyal medya paylaşımlarınızı tek takvimde planlamayı hedefliyor. İnsanların farklı hesaplarınızda sorduğu aynı soruyu da bir araya getirecek.',
      who: [
        { role: 'Sosyal medya editörü', gain: 'Bütün hesapların paylaşımını tek takvimde görür.' },
        { role: 'İletişim müdürü', gain: 'Paylaşımı yayından önce okur.' },
        { role: 'Takipçi', gain: 'Hangi hesaba sorarsa sorsun aynı cevabı alır.' },
      ],
      before: ['Editör her hesabı ayrı ayrı açıp paylaşım yapıyor.', 'Aynı soru üç hesapta birden geliyor ve fark edilmiyor.', 'Paylaşımlar aynı güne yığılıyor.'],
      after: ['Paylaşımlar tek takvimde duruyor.', 'Sistem tekrarlanan soruyu sayısıyla gösteriyor.', 'Editör paylaşımları günlere dağıtıyor.'],
      flow: {
        title: 'Herkes konserin giriş kapısını soruyor',
        story: 'Bir kültür merkezi cumartesi günü konser düzenliyor. Merkezin üç sosyal medya hesabı var. Editör Yasemin yorumlarda aynı soruyu görmeye başlıyor.',
        steps: [
          { who: 'corecore', does: 'Sistem üç hesaptaki yorumları okur ve benzer soruları toplar.', screen: { title: 'Giriş kapısı sorusu', rows: [['Soran kişi', 'Üç hesapta 14 kişi', 'wait'], ['Takvimdeki bilgi', 'Kapı yazmıyor', 'stop'], ['Konser', 'Cumartesi', 'plain']] } },
          { who: 'Yasemin', does: 'Yasemin önceki cevaplara bakar. İki hesapta iki farklı kapı yazılmıştır.', screen: { title: 'Giriş kapısı sorusu', rows: [['Soran kişi', 'Üç hesapta 14 kişi', 'wait'], ['Takvimdeki bilgi', 'İki farklı kapı yazılmış', 'stop'], ['Konser', 'Cumartesi', 'plain']] } },
        ],
        choice: {
          title: 'Yasemin takipçilere cevap verir',
          options: [
            { label: 'Bir kroki hazırlar ve üç hesapta da paylaşır', steps: [
              { who: 'İletişim müdürü', does: 'Müdür doğru kapıyı kontrol eder ve krokiyi onaylar. Paylaşım perşembe günü yayımlanır.', screen: { title: 'Giriş kapısı sorusu', rows: [['Soran kişi', '14 kişiye kroki gönderildi', 'ok'], ['Takvimdeki bilgi', 'Kroki üç hesapta da var', 'ok'], ['Konser', 'Cumartesi', 'plain']] } },
              { who: 'Takipçi', does: 'Takipçi krokiyi açar ve cumartesi günü doğru kapıya gider.', screen: { title: 'Konser günü', rows: [['Giriş', 'Doğru kapıda', 'ok'], ['Yeni kapı sorusu', 'Gelmedi', 'ok']] } },
            ] },
            { label: 'Yalnız bir hesaptaki sorulara tek tek cevap yazar', steps: [
              { who: 'Yasemin', does: 'Yasemin 5 kişiye cevap yazar. Diğer iki hesaptaki soruları görmez.', screen: { title: 'Giriş kapısı sorusu', rows: [['Soran kişi', '9 kişi cevap bekliyor', 'stop'], ['Takvimdeki bilgi', 'Kapı hâlâ yazmıyor', 'stop'], ['Konser', 'Cumartesi', 'plain']] } },
              { who: 'Takipçi', does: 'Cevap alamayan takipçi cumartesi günü yanlış kapıda bekler.', screen: { title: 'Konser günü', rows: [['Giriş', 'Yanlış kapıda', 'stop'], ['Yapılacak iş', 'Krokiyi bütün hesaplarda paylaşın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek paylaşım takvimi', text: 'Editör bütün hesapların paylaşımını aynı takvime yazar. Her paylaşımın günü ve hesabı görünür.' },
        { title: 'Tekrarlanan sorular', text: 'Sistem hesaplarınıza gelen benzer yorumları toplar. Buna sosyal medya dinleme denir.' },
        { title: 'Yayından önce onay', text: 'Editör taslağı müdüre gönderir. Müdür onay verince paylaşım takvimdeki günde çıkar.' },
      ],
      limits: ['Ürün takipçi sayınızın artacağını garanti etmez.', 'Ürün kapalı hesapları ve özel mesajları okumaz. Yalnız sizin bağladığınız hesaplara bakar.'],
    },
    'en-GB': {
      what: 'This product is meant to plan your social media posts in one calendar. It will also bring together the same question asked on your different accounts.',
      who: [
        { role: 'Social media editor', gain: 'Sees the posts of all accounts in one calendar.' },
        { role: 'Communications manager', gain: 'Reads a post before it is published.' },
        { role: 'Follower', gain: 'Gets the same answer on every account.' },
      ],
      before: ['The editor opens each account separately to post.', 'The same question comes up on three accounts and nobody notices.', 'Posts pile up on the same day.'],
      after: ['Posts are in one calendar.', 'The system shows a repeated question and how often it came.', 'The editor spreads posts over several days.'],
      flow: {
        title: 'Everyone asks which entrance to use for the concert',
        story: 'A cultural centre holds a concert on Saturday. The centre has three social media accounts. Yasemin, the editor, starts to see the same question in the comments.',
        steps: [
          { who: 'corecore', does: 'The system reads comments on three accounts and groups similar questions.', screen: { title: 'Question about the entrance', rows: [['People asking', '14 people on three accounts', 'wait'], ['Information in the calendar', 'No entrance given', 'stop'], ['Concert', 'Saturday', 'plain']] } },
          { who: 'Yasemin', does: 'Yasemin looks at earlier answers. Two accounts have named two different entrances.', screen: { title: 'Question about the entrance', rows: [['People asking', '14 people on three accounts', 'wait'], ['Information in the calendar', 'Two different entrances given', 'stop'], ['Concert', 'Saturday', 'plain']] } },
        ],
        choice: {
          title: 'Yasemin answers the followers',
          options: [
            { label: 'Prepares a sketch map and posts it on all three accounts', steps: [
              { who: 'Communications manager', does: 'The manager checks the entrance and approves the map. The post appears on Thursday.', screen: { title: 'Question about the entrance', rows: [['People asking', 'Map sent to 14 people', 'ok'], ['Information in the calendar', 'Map is on all three accounts', 'ok'], ['Concert', 'Saturday', 'plain']] } },
              { who: 'Follower', does: 'A follower opens the map and goes to the right entrance on Saturday.', screen: { title: 'Concert day', rows: [['Entrance', 'At the right one', 'ok'], ['New questions about it', 'None came', 'ok']] } },
            ] },
            { label: 'Answers questions one by one on a single account', steps: [
              { who: 'Yasemin', does: 'Yasemin answers 5 people. She does not see the questions on the other two accounts.', screen: { title: 'Question about the entrance', rows: [['People asking', '9 people wait for an answer', 'stop'], ['Information in the calendar', 'Still no entrance given', 'stop'], ['Concert', 'Saturday', 'plain']] } },
              { who: 'Follower', does: 'A follower without an answer waits at the wrong entrance on Saturday.', screen: { title: 'Concert day', rows: [['Entrance', 'At the wrong one', 'stop'], ['Next task', 'Post the map on all accounts', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One calendar for posts', text: 'The editor enters posts for all accounts in the same calendar. Each post shows its day and account.' },
        { title: 'Repeated questions', text: 'The system groups similar comments on your accounts. This is called social listening.' },
        { title: 'Approval before publishing', text: 'The editor sends a draft to the manager. After approval, the post appears on the day in the calendar.' },
      ],
      limits: ['The product does not guarantee more followers.', 'The product does not read closed accounts or private messages. It looks only at accounts you connect.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Sie Ihre Beiträge in sozialen Medien in einem Kalender planen. Es soll auch gleiche Fragen aus Ihren verschiedenen Konten zusammenführen.',
      who: [
        { role: 'Redaktion für soziale Medien', gain: 'Sieht die Beiträge aller Konten in einem Kalender.' },
        { role: 'Leitung der Kommunikation', gain: 'Liest einen Beitrag vor der Veröffentlichung.' },
        { role: 'Followerin oder Follower', gain: 'Erhält auf jedem Konto dieselbe Antwort.' },
      ],
      before: ['Die Redaktion öffnet für Beiträge jedes Konto einzeln.', 'Dieselbe Frage kommt auf drei Konten und niemand bemerkt es.', 'Beiträge häufen sich am selben Tag.'],
      after: ['Beiträge stehen in einem Kalender.', 'Das System zeigt eine wiederholte Frage und ihre Häufigkeit.', 'Die Redaktion verteilt Beiträge auf mehrere Tage.'],
      flow: {
        title: 'Alle fragen nach dem Eingang zum Konzert',
        story: 'Ein Kulturzentrum veranstaltet am Samstag ein Konzert. Es hat drei Konten in sozialen Medien. Yasemin aus der Redaktion sieht in den Kommentaren immer dieselbe Frage.',
        steps: [
          { who: 'corecore', does: 'Das System liest Kommentare auf drei Konten und fasst ähnliche Fragen zusammen.', screen: { title: 'Frage nach dem Eingang', rows: [['Fragende Personen', '14 Personen auf drei Konten', 'wait'], ['Angabe im Kalender', 'Kein Eingang genannt', 'stop'], ['Konzert', 'Samstag', 'plain']] } },
          { who: 'Yasemin', does: 'Yasemin liest frühere Antworten. Zwei Konten haben zwei verschiedene Eingänge genannt.', screen: { title: 'Frage nach dem Eingang', rows: [['Fragende Personen', '14 Personen auf drei Konten', 'wait'], ['Angabe im Kalender', 'Zwei verschiedene Eingänge genannt', 'stop'], ['Konzert', 'Samstag', 'plain']] } },
        ],
        choice: {
          title: 'Yasemin antwortet den Followern',
          options: [
            { label: 'Zeichnet einen Lageplan und teilt ihn auf allen drei Konten', steps: [
              { who: 'Leitung der Kommunikation', does: 'Die Leitung prüft den Eingang und gibt den Lageplan frei. Am Donnerstag erscheint der Beitrag.', screen: { title: 'Frage nach dem Eingang', rows: [['Fragende Personen', 'Lageplan ging an 14 Personen', 'ok'], ['Angabe im Kalender', 'Lageplan auf allen drei Konten', 'ok'], ['Konzert', 'Samstag', 'plain']] } },
              { who: 'Follower', does: 'Ein Follower öffnet den Lageplan und geht am Samstag zum richtigen Eingang.', screen: { title: 'Tag des Konzerts', rows: [['Eingang', 'Am richtigen', 'ok'], ['Neue Fragen dazu', 'Keine', 'ok']] } },
            ] },
            { label: 'Beantwortet Fragen einzeln auf nur einem Konto', steps: [
              { who: 'Yasemin', does: 'Yasemin antwortet 5 Personen. Die Fragen auf den anderen zwei Konten sieht sie nicht.', screen: { title: 'Frage nach dem Eingang', rows: [['Fragende Personen', '9 Personen warten auf Antwort', 'stop'], ['Angabe im Kalender', 'Weiter kein Eingang genannt', 'stop'], ['Konzert', 'Samstag', 'plain']] } },
              { who: 'Follower', does: 'Ein Follower ohne Antwort wartet am Samstag am falschen Eingang.', screen: { title: 'Tag des Konzerts', rows: [['Eingang', 'Am falschen', 'stop'], ['Nächste Aufgabe', 'Lageplan auf allen Konten teilen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Kalender für Beiträge', text: 'Die Redaktion trägt Beiträge aller Konten in denselben Kalender ein. Tag und Konto sind bei jedem Beitrag sichtbar.' },
        { title: 'Wiederholte Fragen', text: 'Das System fasst ähnliche Kommentare auf Ihren Konten zusammen. Das nennt man Social Listening.' },
        { title: 'Freigabe vor der Veröffentlichung', text: 'Die Redaktion schickt den Entwurf an die Leitung. Nach der Freigabe erscheint der Beitrag am geplanten Tag.' },
      ],
      limits: ['Das Produkt garantiert keine höhere Zahl an Followern.', 'Das Produkt liest keine geschlossenen Konten oder privaten Nachrichten. Es sieht nur Konten, die Sie verbinden.'],
    },
  },
};
