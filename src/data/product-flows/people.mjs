/** Format and rules: ./README.md */
export const people = {
  'core-hr': {
    'tr-TR': {
      what: 'Bu ürün, her çalışanın görevini, bölümünü ve yöneticisini tek kayıtta tutmayı hedefliyor. Kayıt, bu bilgilerin hangi tarihte değiştiğini de gösterecek.',
      who: [
        { role: 'İnsan kaynakları uzmanı', gain: 'Çalışanın eski ve yeni görevini aynı kayıtta görür.' },
        { role: 'Çalışan', gain: 'İzin isteği o günkü yöneticisine gider.' },
        { role: 'Bölüm müdürü', gain: 'Ekibine kimin hangi gün katılacağını önceden görür.' },
      ],
      before: ['Görev değişikliği e-postalarda kalıyor.', 'Uzman eski görevi silip yenisini yazıyor.', 'Çalışan izin için kime başvuracağını bilmiyor.'],
      after: ['Görev değişikliği çalışanın kaydında duruyor.', 'Uzman eski görevi silmeden yenisini ekliyor.', 'Sistem izin isteğini doğru yöneticiye gönderiyor.'],
      flow: {
        title: 'Deniz depodan satın almaya geçiyor',
        story: 'Deniz depoda Ayla’nın ekibinde çalışıyor. Deniz 1 Mart’ta satın alma bölümüne, Can’ın ekibine geçecek. Bugün 10 Şubat.',
        steps: [
          { who: 'İnsan kaynakları uzmanı', does: 'Uzman, Deniz’in çalışan kaydını açar.', screen: { title: 'Deniz’in çalışan kaydı', rows: [['Şubat ayındaki görev', 'Depo, yönetici Ayla', 'ok'], ['Mart ayındaki görev', 'Henüz yazılmadı', 'plain']] } },
          { who: 'corecore', does: 'Sistem, yeni görevin hangi gün başlayacağını uzmandan ister.', screen: { title: 'Deniz’in çalışan kaydı', rows: [['Şubat ayındaki görev', 'Depo, yönetici Ayla', 'ok'], ['Mart ayındaki görev', 'Başlangıç günü bekleniyor', 'wait']] } },
        ],
        choice: {
          title: 'Uzman yeni görevi kaydeder',
          options: [
            { label: 'Yeni görevi 1 Mart tarihiyle ekler', steps: [
              { who: 'İnsan kaynakları uzmanı', does: 'Uzman eski görevi korur. Yeni görevi 1 Mart tarihiyle yazar.', screen: { title: 'Deniz’in çalışan kaydı', rows: [['Şubat ayındaki görev', 'Depo, yönetici Ayla', 'ok'], ['Mart ayındaki görev', 'Satın alma, yönetici Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz şubat ayı için izin ister. Sistem isteği Ayla’ya gönderir.', screen: { title: 'Deniz’in izin isteği', rows: [['İzin ayı', 'Şubat', 'plain'], ['Onaylayacak yönetici', 'Ayla', 'ok'], ['İsteğin durumu', 'Ayla’nın onayını bekliyor', 'wait']] } },
            ] },
            { label: 'Eski görevi silip yenisini bugün başlatır', steps: [
              { who: 'İnsan kaynakları uzmanı', does: 'Uzman eski görevin üstüne yenisini yazar. Depodaki görev kayıttan kaybolur.', screen: { title: 'Deniz’in çalışan kaydı', rows: [['Şubat ayındaki görev', 'Satın alma, yönetici Can', 'stop'], ['Mart ayındaki görev', 'Satın alma, yönetici Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz şubat ayı için izin ister. İstek, Deniz’in henüz çalışmadığı Can’a gider.', screen: { title: 'Deniz’in izin isteği', rows: [['İzin ayı', 'Şubat', 'plain'], ['Onaylayacak yönetici', 'Can', 'stop'], ['İsteğin durumu', 'Yanlış yöneticide bekliyor', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek çalışan kaydı', text: 'Görev, bölüm ve yönetici aynı sayfada durur. Uzman bilgiyi ayrı dosyalarda aramaz.' },
        { title: 'Tarihli görev değişikliği', text: 'Uzman yeni görevi başlayacağı günle yazar. O güne kadar eski görev geçerli kalır.' },
        { title: 'Görev geçmişi', text: 'Eski görevler kayıttan silinmez. Uzman, çalışanın geçen yıl hangi bölümde olduğunu görebilir.' },
      ],
      limits: ['Ürün kimin hangi göreve geçeceğine karar vermez. Bu kararı şirketiniz verir.', 'Ürün maaş hesaplamaz. Maaş hesabı bordro ürününün işidir.'],
    },
    'en-GB': {
      what: 'This product is meant to keep each employee’s job, department and manager in one record. The record will also show the date on which these details changed.',
      who: [
        { role: 'HR specialist', gain: 'Sees an employee’s old and new job in the same record.' },
        { role: 'Employee', gain: 'Leave requests go to the person who is their manager on that day.' },
        { role: 'Department manager', gain: 'Sees in advance who joins the team and on which day.' },
      ],
      before: ['Job changes stay in e-mails.', 'The specialist deletes the old job and writes the new one.', 'The employee does not know who approves leave.'],
      after: ['Job changes are kept in the employee’s record.', 'The specialist adds the new job without deleting the old one.', 'The system sends the leave request to the right manager.'],
      flow: {
        title: 'Deniz moves from the warehouse to purchasing',
        story: 'Deniz works in the warehouse and reports to Ayla. On 1 March Deniz moves to purchasing and will report to Can. Today is 10 February.',
        steps: [
          { who: 'HR specialist', does: 'The specialist opens Deniz’s employee record.', screen: { title: 'Deniz’s employee record', rows: [['Job in February', 'Warehouse, manager Ayla', 'ok'], ['Job in March', 'Not entered yet', 'plain']] } },
          { who: 'corecore', does: 'The system asks the specialist for the day the new job starts.', screen: { title: 'Deniz’s employee record', rows: [['Job in February', 'Warehouse, manager Ayla', 'ok'], ['Job in March', 'Waiting for a start date', 'wait']] } },
        ],
        choice: {
          title: 'The specialist records the new job',
          options: [
            { label: 'Adds the new job from 1 March', steps: [
              { who: 'HR specialist', does: 'The specialist keeps the old job. The new job is entered with the date 1 March.', screen: { title: 'Deniz’s employee record', rows: [['Job in February', 'Warehouse, manager Ayla', 'ok'], ['Job in March', 'Purchasing, manager Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz asks for leave in February. The system sends the request to Ayla.', screen: { title: 'Deniz’s leave request', rows: [['Month of leave', 'February', 'plain'], ['Approving manager', 'Ayla', 'ok'], ['Request status', 'Waiting for Ayla’s approval', 'wait']] } },
            ] },
            { label: 'Deletes the old job and starts the new one today', steps: [
              { who: 'HR specialist', does: 'The specialist writes the new job over the old one. The warehouse job disappears.', screen: { title: 'Deniz’s employee record', rows: [['Job in February', 'Purchasing, manager Can', 'stop'], ['Job in March', 'Purchasing, manager Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz asks for leave in February. The request goes to Can, who is not the manager yet.', screen: { title: 'Deniz’s leave request', rows: [['Month of leave', 'February', 'plain'], ['Approving manager', 'Can', 'stop'], ['Request status', 'Waiting with the wrong manager', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One employee record', text: 'Job, department and manager are on the same page. The specialist does not search through separate files.' },
        { title: 'Job changes with a date', text: 'The specialist enters a new job with its first day. The old job stays valid until then.' },
        { title: 'Job history', text: 'Old jobs are not deleted from the record. The specialist can see where someone worked last year.' },
      ],
      limits: ['The product does not decide who moves to which job. Your company makes that decision.', 'The product does not calculate pay. That is the job of the payroll product.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Stelle, Abteilung und Führungskraft jeder Person in einer Akte festhalten. Die Akte soll auch zeigen, wann sich diese Angaben geändert haben.',
      who: [
        { role: 'Personalabteilung', gain: 'Sieht die alte und die neue Stelle in derselben Akte.' },
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Der Urlaubsantrag geht an die Führungskraft, die an diesem Tag zuständig ist.' },
        { role: 'Abteilungsleitung', gain: 'Sieht im Voraus, wer an welchem Tag ins Team kommt.' },
      ],
      before: ['Stellenwechsel stehen nur in E-Mails.', 'Die Personalabteilung löscht die alte Stelle und trägt die neue ein.', 'Die Person weiß nicht, wer den Urlaub genehmigt.'],
      after: ['Stellenwechsel stehen in der Personalakte.', 'Die Personalabteilung ergänzt die neue Stelle und behält die alte.', 'Das System schickt den Urlaubsantrag an die richtige Führungskraft.'],
      flow: {
        title: 'Deniz wechselt vom Lager in den Einkauf',
        story: 'Deniz arbeitet im Lager, und Ayla leitet das Team. Am 1. März wechselt Deniz in den Einkauf zu Can. Heute ist der 10. Februar.',
        steps: [
          { who: 'Personalabteilung', does: 'Die Personalabteilung öffnet die Akte von Deniz.', screen: { title: 'Personalakte von Deniz', rows: [['Stelle im Februar', 'Lager, Leitung Ayla', 'ok'], ['Stelle im März', 'Noch nicht eingetragen', 'plain']] } },
          { who: 'corecore', does: 'Das System fragt nach dem ersten Tag der neuen Stelle.', screen: { title: 'Personalakte von Deniz', rows: [['Stelle im Februar', 'Lager, Leitung Ayla', 'ok'], ['Stelle im März', 'Erster Tag fehlt', 'wait']] } },
        ],
        choice: {
          title: 'Die Personalabteilung trägt die neue Stelle ein',
          options: [
            { label: 'Ergänzt die neue Stelle ab dem 1. März', steps: [
              { who: 'Personalabteilung', does: 'Die Personalabteilung behält die alte Stelle. Die neue Stelle beginnt am 1. März.', screen: { title: 'Personalakte von Deniz', rows: [['Stelle im Februar', 'Lager, Leitung Ayla', 'ok'], ['Stelle im März', 'Einkauf, Leitung Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz beantragt Urlaub im Februar. Das System schickt den Antrag an Ayla.', screen: { title: 'Urlaubsantrag von Deniz', rows: [['Urlaubsmonat', 'Februar', 'plain'], ['Genehmigung durch', 'Ayla', 'ok'], ['Stand des Antrags', 'Wartet auf Aylas Genehmigung', 'wait']] } },
            ] },
            { label: 'Löscht die alte Stelle und beginnt die neue heute', steps: [
              { who: 'Personalabteilung', does: 'Die Personalabteilung überschreibt die alte Stelle. Die Stelle im Lager verschwindet aus der Akte.', screen: { title: 'Personalakte von Deniz', rows: [['Stelle im Februar', 'Einkauf, Leitung Can', 'stop'], ['Stelle im März', 'Einkauf, Leitung Can', 'ok']] } },
              { who: 'Deniz', does: 'Deniz beantragt Urlaub im Februar. Der Antrag geht an Can, der noch nicht zuständig ist.', screen: { title: 'Urlaubsantrag von Deniz', rows: [['Urlaubsmonat', 'Februar', 'plain'], ['Genehmigung durch', 'Can', 'stop'], ['Stand des Antrags', 'Liegt bei der falschen Führungskraft', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Eine Personalakte', text: 'Stelle, Abteilung und Führungskraft stehen auf einer Seite. Niemand sucht in getrennten Dateien.' },
        { title: 'Stellenwechsel mit Datum', text: 'Die Personalabteilung trägt die neue Stelle mit ihrem ersten Tag ein. Bis dahin gilt die alte Stelle.' },
        { title: 'Frühere Stellen', text: 'Alte Stellen bleiben in der Akte. Die Personalabteilung sieht, wo jemand im letzten Jahr gearbeitet hat.' },
      ],
      limits: ['Das Produkt entscheidet nicht, wer welche Stelle bekommt. Das entscheidet Ihr Unternehmen.', 'Das Produkt berechnet keinen Lohn. Das ist die Aufgabe des Produkts für die Lohnabrechnung.'],
    },
  },
  ecommerce: {
    'tr-TR': {
      what: 'Bu ürün, şirketinizin internetten satış yapacağı mağazayı kurmayı hedefliyor. Müşteri ürünü seçecek, sepete koyacak ve siparişini aynı yerde verecek.',
      who: [
        { role: 'Mağaza sorumlusu', gain: 'Hangi bedenin satışta olduğunu tek ekranda belirler.' },
        { role: 'Müşteri', gain: 'Yalnız gönderilebilecek bedeni sepete koyar.' },
        { role: 'Müşteri hizmetleri', gain: 'Elde olmayan ürün için özür dilemek zorunda kalmaz.' },
      ],
      before: ['Mağaza, depoya gelmeyen bedeni de satışta gösteriyor.', 'Müşteri siparişten sonra ürünün olmadığını öğreniyor.', 'Çalışan iade tutarını elle hesaplıyor.'],
      after: ['Mağaza yalnız depoya gelen bedeni satışta gösteriyor.', 'Müşteri bedenin olmadığını siparişten önce görüyor.', 'Çalışan iade edilen ürünün tutarını siparişte görüyor.'],
      flow: {
        title: 'Yeni ceket internet mağazasında satışa çıkıyor',
        story: 'Mağaza yeni bir ceketi 60 avroya satacak. Depoya yalnız küçük ve büyük beden geldi. Orta beden yolda.',
        steps: [
          { who: 'Mağaza sorumlusu', does: 'Mağaza sorumlusu ceketin sayfasını üç bedenle hazırlar.', screen: { title: 'Ceketin mağaza sayfası', rows: [['Küçük beden', 'Satışa kapalı', 'plain'], ['Orta beden', 'Satışa kapalı', 'plain'], ['Büyük beden', 'Satışa kapalı', 'plain']] } },
          { who: 'corecore', does: 'Sistem, depoya gelen ceketleri her bedenin yanında gösterir.', screen: { title: 'Ceketin mağaza sayfası', rows: [['Küçük beden', '4 ceket geldi', 'ok'], ['Orta beden', 'Henüz gelmedi', 'wait'], ['Büyük beden', '2 ceket geldi', 'ok']] } },
        ],
        choice: {
          title: 'Mağaza sorumlusu bedenleri satışa açar',
          options: [
            { label: 'Yalnız gelen iki bedeni açar', steps: [
              { who: 'Mağaza sorumlusu', does: 'Mağaza sorumlusu küçük ve büyük bedeni açar. Orta bedeni kapalı tutar.', screen: { title: 'Ceketin mağaza sayfası', rows: [['Küçük beden', 'Satışta', 'ok'], ['Orta beden', 'Yakında gelecek', 'wait'], ['Büyük beden', 'Satışta', 'ok']] } },
              { who: 'Müşteri', does: 'Müşteri büyük bedeni sepete koyar ve siparişini verir.', screen: { title: 'Müşterinin siparişi', rows: [['Ürün', 'Ceket, büyük beden', 'ok'], ['Tutar', '60 avro', 'plain'], ['Siparişin durumu', 'Gönderilmeye hazır', 'ok']] } },
            ] },
            { label: 'Üç bedeni birden açar', steps: [
              { who: 'Müşteri', does: 'Müşteri orta bedeni görür ve satın alır.', screen: { title: 'Müşterinin siparişi', rows: [['Ürün', 'Ceket, orta beden', 'stop'], ['Tutar', '60 avro', 'plain'], ['Siparişin durumu', 'Gönderilecek ceket yok', 'stop']] } },
              { who: 'Mağaza sorumlusu', does: 'Mağaza sorumlusu müşteriden özür diler ve parasını geri verir.', screen: { title: 'Müşterinin siparişi', rows: [['Ürün', 'Ceket, orta beden', 'stop'], ['Geri verilecek tutar', '60 avro', 'wait'], ['Siparişin durumu', 'İptal edildi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ürün sayfası', text: 'Fotoğraf, fiyat ve bedenler aynı sayfada durur. Mağaza sorumlusu her bedeni ayrı açıp kapatır.' },
        { title: 'Sepet ve sipariş', text: 'Müşteri seçtiği ürünleri sepette görür. Siparişi vermeden önce toplam tutarı okur.' },
        { title: 'Siparişin bir bölümünü iade', text: 'Müşteri siparişteki tek bir ürünü geri gönderebilir. Ekran iade edilen ve kalan tutarı ayrı gösterir.' },
      ],
      limits: ['Ürün satış fiyatını ve iade koşullarını belirlemez. Bunları şirketiniz belirler.', 'Ürün kargoyu taşımaz. Paketi kargo şirketi götürür.'],
    },
    'en-GB': {
      what: 'This product is meant to set up the shop through which your company sells online. Customers will choose a product, fill a basket and order in one place.',
      who: [
        { role: 'Shop manager', gain: 'Decides on one screen which sizes are on sale.' },
        { role: 'Customer', gain: 'Only puts sizes in the basket that can be sent.' },
        { role: 'Customer service', gain: 'Does not have to apologise for products that are not there.' },
      ],
      before: ['The shop offers sizes that have not reached the warehouse.', 'The customer learns after ordering that the product is missing.', 'Staff work out refund amounts by hand.'],
      after: ['The shop only offers sizes that have reached the warehouse.', 'The customer sees before ordering that a size is missing.', 'Staff see the amount for the returned product in the order.'],
      flow: {
        title: 'A new jacket goes on sale in the online shop',
        story: 'The shop will sell a new jacket for €60. Only the small and large sizes have reached the warehouse. The medium size is still on its way.',
        steps: [
          { who: 'Shop manager', does: 'The shop manager prepares the jacket’s page with three sizes.', screen: { title: 'Shop page for the jacket', rows: [['Small', 'Not on sale', 'plain'], ['Medium', 'Not on sale', 'plain'], ['Large', 'Not on sale', 'plain']] } },
          { who: 'corecore', does: 'The system shows next to each size how many jackets have arrived.', screen: { title: 'Shop page for the jacket', rows: [['Small', '4 jackets arrived', 'ok'], ['Medium', 'Not here yet', 'wait'], ['Large', '2 jackets arrived', 'ok']] } },
        ],
        choice: {
          title: 'The shop manager puts sizes on sale',
          options: [
            { label: 'Only opens the two sizes that arrived', steps: [
              { who: 'Shop manager', does: 'The shop manager opens small and large. Medium stays closed.', screen: { title: 'Shop page for the jacket', rows: [['Small', 'On sale', 'ok'], ['Medium', 'Coming soon', 'wait'], ['Large', 'On sale', 'ok']] } },
              { who: 'Customer', does: 'A customer puts the large size in the basket and places the order.', screen: { title: 'The customer’s order', rows: [['Product', 'Jacket, large', 'ok'], ['Amount', '€60', 'plain'], ['Order status', 'Ready to send', 'ok']] } },
            ] },
            { label: 'Opens all three sizes at once', steps: [
              { who: 'Customer', does: 'A customer sees the medium size and buys it.', screen: { title: 'The customer’s order', rows: [['Product', 'Jacket, medium', 'stop'], ['Amount', '€60', 'plain'], ['Order status', 'No jacket to send', 'stop']] } },
              { who: 'Shop manager', does: 'The shop manager apologises to the customer and returns the money.', screen: { title: 'The customer’s order', rows: [['Product', 'Jacket, medium', 'stop'], ['Amount to return', '€60', 'wait'], ['Order status', 'Cancelled', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Product page', text: 'Photo, price and sizes are on the same page. The shop manager opens and closes each size separately.' },
        { title: 'Basket and order', text: 'Customers see their chosen products in the basket. They read the total before they order.' },
        { title: 'Returning part of an order', text: 'A customer can send back a single product. The screen shows the returned and remaining amounts separately.' },
      ],
      limits: ['The product does not set prices or return conditions. Your company sets them.', 'The product does not carry parcels. A delivery company takes them to the customer.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt soll Ihr Unternehmen einen eigenen Onlineshop aufbauen. Kundinnen und Kunden sollen dort Ware auswählen, in den Warenkorb legen und bestellen.',
      who: [
        { role: 'Shopleitung', gain: 'Legt auf einem Bildschirm fest, welche Größen im Verkauf sind.' },
        { role: 'Kundschaft', gain: 'Legt nur Größen in den Warenkorb, die verschickt werden können.' },
        { role: 'Kundenservice', gain: 'Muss sich nicht für fehlende Ware entschuldigen.' },
      ],
      before: ['Der Shop bietet Größen an, die noch nicht im Lager sind.', 'Die Kundin erfährt erst nach der Bestellung, dass die Ware fehlt.', 'Das Team berechnet Erstattungen von Hand.'],
      after: ['Der Shop bietet nur Größen an, die im Lager sind.', 'Die Kundin sieht vor der Bestellung, dass eine Größe fehlt.', 'Das Team sieht den Betrag der zurückgesandten Ware in der Bestellung.'],
      flow: {
        title: 'Eine neue Jacke kommt in den Onlineshop',
        story: 'Der Shop verkauft eine neue Jacke für 60 Euro. Nur die kleine und die große Größe sind im Lager. Die mittlere Größe ist noch unterwegs.',
        steps: [
          { who: 'Shopleitung', does: 'Die Shopleitung bereitet die Seite der Jacke mit drei Größen vor.', screen: { title: 'Shopseite der Jacke', rows: [['Größe klein', 'Nicht im Verkauf', 'plain'], ['Größe mittel', 'Nicht im Verkauf', 'plain'], ['Größe groß', 'Nicht im Verkauf', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt bei jeder Größe, wie viele Jacken angekommen sind.', screen: { title: 'Shopseite der Jacke', rows: [['Größe klein', '4 Jacken angekommen', 'ok'], ['Größe mittel', 'Noch nicht da', 'wait'], ['Größe groß', '2 Jacken angekommen', 'ok']] } },
        ],
        choice: {
          title: 'Die Shopleitung gibt Größen zum Verkauf frei',
          options: [
            { label: 'Gibt nur die zwei angekommenen Größen frei', steps: [
              { who: 'Shopleitung', does: 'Die Shopleitung gibt klein und groß frei. Die mittlere Größe bleibt gesperrt.', screen: { title: 'Shopseite der Jacke', rows: [['Größe klein', 'Im Verkauf', 'ok'], ['Größe mittel', 'Kommt bald', 'wait'], ['Größe groß', 'Im Verkauf', 'ok']] } },
              { who: 'Kundin', does: 'Eine Kundin legt die große Größe in den Warenkorb und bestellt.', screen: { title: 'Bestellung der Kundin', rows: [['Ware', 'Jacke, Größe groß', 'ok'], ['Betrag', '60 Euro', 'plain'], ['Stand der Bestellung', 'Bereit zum Versand', 'ok']] } },
            ] },
            { label: 'Gibt alle drei Größen auf einmal frei', steps: [
              { who: 'Kundin', does: 'Eine Kundin sieht die mittlere Größe und kauft sie.', screen: { title: 'Bestellung der Kundin', rows: [['Ware', 'Jacke, Größe mittel', 'stop'], ['Betrag', '60 Euro', 'plain'], ['Stand der Bestellung', 'Keine Jacke zum Versenden', 'stop']] } },
              { who: 'Shopleitung', does: 'Die Shopleitung entschuldigt sich bei der Kundin und erstattet das Geld.', screen: { title: 'Bestellung der Kundin', rows: [['Ware', 'Jacke, Größe mittel', 'stop'], ['Zu erstatten', '60 Euro', 'wait'], ['Stand der Bestellung', 'Storniert', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Produktseite', text: 'Foto, Preis und Größen stehen auf einer Seite. Die Shopleitung gibt jede Größe einzeln frei.' },
        { title: 'Warenkorb und Bestellung', text: 'Die Kundschaft sieht die gewählte Ware im Warenkorb. Den Gesamtbetrag liest sie vor der Bestellung.' },
        { title: 'Einen Teil der Bestellung zurückgeben', text: 'Ein einzelner Artikel kann zurückgehen. Der Bildschirm zeigt den erstatteten und den verbleibenden Betrag getrennt.' },
      ],
      limits: ['Das Produkt legt keine Preise und keine Rückgaberegeln fest. Das macht Ihr Unternehmen.', 'Das Produkt befördert keine Pakete. Das übernimmt ein Paketdienst.'],
    },
  },
  edi: {
    'tr-TR': {
      what: 'Bu ürün, bayinizin sipariş dosyasını bilgisayardan bilgisayara almayı hedefliyor. Böylece ekibiniz siparişi elle yeniden yazmayacak.',
      who: [
        { role: 'Sipariş sorumlusu', gain: 'Bayiden gelen siparişi elle yazmaz.' },
        { role: 'Bayi', gain: 'Siparişini kendi ürün koduyla gönderir.' },
        { role: 'Depo çalışanı', gain: 'Listede kendi bildiği ürün kodunu görür.' },
      ],
      before: ['Çalışan bayinin dosyasını açıp siparişi elle yazıyor.', 'Çalışan tanımadığı ürün kodunu tahmin ediyor.', 'Aynı dosya iki kez gelince sipariş iki kez açılıyor.'],
      after: ['Sistem siparişi bayinin dosyasından okuyor.', 'Sistem tanımadığı kodu ayırıp çalışana gösteriyor.', 'Sistem aynı belge numarasını ikinci kez görünce uyarıyor.'],
      flow: {
        title: 'Bayinin dosyasında tanınmayan bir kod var',
        story: 'Bir bayi 40 adet pompa sipariş ediyor. Dosyada pompanın kodu AX-12. Sizin şirketiniz aynı pompaya başka bir kod veriyor.',
        steps: [
          { who: 'Bayi', does: 'Bayinin bilgisayarı sipariş dosyasını gönderir.', screen: { title: 'Bayiden gelen sipariş', rows: [['Bayinin kodu', 'AX-12', 'plain'], ['Sizin kodunuz', 'Aranıyor', 'wait'], ['Adet', '40', 'plain'], ['Siparişin durumu', 'Dosya geldi', 'ok']] } },
          { who: 'corecore', does: 'Sistem kodun karşılığını bulamaz ve siparişi bekletir.', screen: { title: 'Bayiden gelen sipariş', rows: [['Bayinin kodu', 'AX-12', 'plain'], ['Sizin kodunuz', 'Bulunamadı', 'stop'], ['Adet', '40', 'plain'], ['Siparişin durumu', 'Kontrol bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Sipariş sorumlusu kodun karşılığını yazar',
          options: [
            { label: 'Bayiye sorar ve doğru kodu yazar', steps: [
              { who: 'Sipariş sorumlusu', does: 'Sorumlu bayiyi arar. Bayi, pompanın sizdeki P-72 olduğunu doğrular.', screen: { title: 'Bayiden gelen sipariş', rows: [['Bayinin kodu', 'AX-12', 'plain'], ['Sizin kodunuz', 'P-72', 'ok'], ['Adet', '40', 'plain'], ['Siparişin durumu', 'Siparişlere aktarıldı', 'ok']] } },
              { who: 'corecore', does: 'Sistem iki kodu birlikte saklar. Bayinin sonraki dosyasında bu kodu tanır.', screen: { title: 'Bayinin kod listesi', rows: [['Bayinin kodu', 'AX-12', 'plain'], ['Sizin kodunuz', 'P-72', 'ok'], ['Sonraki dosya', 'Kod tanınacak', 'ok']] } },
            ] },
            { label: 'Sormadan benzer bir kod seçer', steps: [
              { who: 'Sipariş sorumlusu', does: 'Sorumlu listeden P-27 kodunu seçer. Bu kod bir vanaya aittir.', screen: { title: 'Bayiden gelen sipariş', rows: [['Bayinin kodu', 'AX-12', 'plain'], ['Sizin kodunuz', 'P-27', 'stop'], ['Adet', '40', 'plain'], ['Siparişin durumu', 'Siparişlere aktarıldı', 'wait']] } },
              { who: 'Bayi', does: 'Bayiye pompa yerine 40 vana gider. Bayi hepsini geri gönderir.', screen: { title: 'Bayinin teslimatı', rows: [['İstenen ürün', 'Pompa', 'plain'], ['Giden ürün', 'Vana', 'stop'], ['Yapılacak iş', 'Kodu düzeltin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Dosyadan sipariş', text: 'Bayinin dosyası doğrudan sisteme gelir. Sistem ürünü, adedi ve teslim yerini dosyadan okur.' },
        { title: 'Kod eşleme listesi', text: 'Bayinin kodu ile sizin kodunuz yan yana durur. Ekip doğrulanan kodu bir kez yazar.' },
        { title: 'Tekrar gelen belge uyarısı', text: 'Her belgenin bir numarası olur. Aynı numara yeniden gelirse sistem belgeyi ayırır.' },
      ],
      limits: ['Ürün tanımadığı kodun karşılığını tahmin etmez. Doğru kodu ekibiniz bayiden öğrenir.', 'Bayinin bilgisayarı da dosya gönderebilmelidir. Ürün, kâğıt ya da telefonla gelen siparişi okumaz.'],
    },
    'en-GB': {
      what: 'This product is meant to receive your dealer’s order file from computer to computer. Your team will no longer type the order in again.',
      who: [
        { role: 'Order manager', gain: 'Does not type in orders from dealers.' },
        { role: 'Dealer', gain: 'Sends orders with their own product codes.' },
        { role: 'Warehouse worker', gain: 'Sees the familiar product code on the list.' },
      ],
      before: ['An employee opens the dealer’s file and types in the order.', 'The employee guesses what an unknown product code means.', 'When the same file arrives twice, two orders are opened.'],
      after: ['The system reads the order from the dealer’s file.', 'The system sets an unknown code aside and shows it.', 'The system warns when it sees the same document number twice.'],
      flow: {
        title: 'The dealer’s file contains an unknown code',
        story: 'A dealer orders 40 pumps. The code for the pump in the file is AX-12. Your company uses a different code for the same pump.',
        steps: [
          { who: 'Dealer', does: 'The dealer’s computer sends the order file.', screen: { title: 'Order from the dealer', rows: [['Dealer’s code', 'AX-12', 'plain'], ['Your code', 'Searching', 'wait'], ['Quantity', '40', 'plain'], ['Order status', 'File received', 'ok']] } },
          { who: 'corecore', does: 'The system finds no matching code and holds the order.', screen: { title: 'Order from the dealer', rows: [['Dealer’s code', 'AX-12', 'plain'], ['Your code', 'Not found', 'stop'], ['Quantity', '40', 'plain'], ['Order status', 'Waiting for a check', 'wait']] } },
        ],
        choice: {
          title: 'The order manager enters the matching code',
          options: [
            { label: 'Asks the dealer and enters the right code', steps: [
              { who: 'Order manager', does: 'The order manager calls the dealer. The dealer confirms that the pump is your P-72.', screen: { title: 'Order from the dealer', rows: [['Dealer’s code', 'AX-12', 'plain'], ['Your code', 'P-72', 'ok'], ['Quantity', '40', 'plain'], ['Order status', 'Moved to orders', 'ok']] } },
              { who: 'corecore', does: 'The system keeps both codes together. It will recognise the code in the next file.', screen: { title: 'The dealer’s code list', rows: [['Dealer’s code', 'AX-12', 'plain'], ['Your code', 'P-72', 'ok'], ['Next file', 'Code will be recognised', 'ok']] } },
            ] },
            { label: 'Picks a similar code without asking', steps: [
              { who: 'Order manager', does: 'The order manager picks P-27 from the list. That code belongs to a valve.', screen: { title: 'Order from the dealer', rows: [['Dealer’s code', 'AX-12', 'plain'], ['Your code', 'P-27', 'stop'], ['Quantity', '40', 'plain'], ['Order status', 'Moved to orders', 'wait']] } },
              { who: 'Dealer', does: 'The dealer receives 40 valves instead of pumps. The dealer sends them all back.', screen: { title: 'Delivery to the dealer', rows: [['Product ordered', 'Pump', 'plain'], ['Product sent', 'Valve', 'stop'], ['Next task', 'Correct the code', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Orders from a file', text: 'The dealer’s file goes straight into the system. The system reads the product, quantity and delivery address.' },
        { title: 'List of matching codes', text: 'The dealer’s code and your code stand side by side. Your team enters a confirmed code once.' },
        { title: 'Warning about repeated documents', text: 'Each document has a number. If the same number arrives again, the system sets the document aside.' },
      ],
      limits: ['The product does not guess what an unknown code means. Your team asks the dealer for the right code.', 'The dealer’s computer must be able to send files. The product does not read paper or telephone orders.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Bestelldateien Ihrer Händler von Computer zu Computer empfangen. Ihr Team soll die Bestellung dann nicht mehr abtippen.',
      who: [
        { role: 'Auftragsannahme', gain: 'Tippt Bestellungen von Händlern nicht mehr ab.' },
        { role: 'Händler', gain: 'Bestellt mit den eigenen Artikelnummern.' },
        { role: 'Lagerteam', gain: 'Sieht auf der Liste die gewohnte Artikelnummer.' },
      ],
      before: ['Eine Person öffnet die Datei des Händlers und tippt die Bestellung ab.', 'Die Person rät, was eine unbekannte Artikelnummer bedeutet.', 'Kommt eine Datei doppelt an, entstehen doppelte Bestellungen.'],
      after: ['Das System liest die Bestellung aus der Datei des Händlers.', 'Das System zeigt eine unbekannte Artikelnummer gesondert an.', 'Das System warnt, wenn dieselbe Belegnummer noch einmal ankommt.'],
      flow: {
        title: 'In der Händlerdatei steht eine unbekannte Nummer',
        story: 'Ein Händler bestellt 40 Pumpen. In der Datei hat die Pumpe die Nummer AX-12. Ihr Unternehmen verwendet für dieselbe Pumpe eine andere Nummer.',
        steps: [
          { who: 'Händler', does: 'Der Computer des Händlers schickt die Bestelldatei.', screen: { title: 'Bestellung vom Händler', rows: [['Nummer des Händlers', 'AX-12', 'plain'], ['Ihre Nummer', 'Wird gesucht', 'wait'], ['Menge', '40', 'plain'], ['Stand der Bestellung', 'Datei angekommen', 'ok']] } },
          { who: 'corecore', does: 'Das System findet keine passende Nummer und hält die Bestellung an.', screen: { title: 'Bestellung vom Händler', rows: [['Nummer des Händlers', 'AX-12', 'plain'], ['Ihre Nummer', 'Nicht gefunden', 'stop'], ['Menge', '40', 'plain'], ['Stand der Bestellung', 'Wartet auf Prüfung', 'wait']] } },
        ],
        choice: {
          title: 'Die Auftragsannahme trägt die passende Nummer ein',
          options: [
            { label: 'Fragt den Händler und trägt die richtige Nummer ein', steps: [
              { who: 'Auftragsannahme', does: 'Die Auftragsannahme ruft den Händler an. Er bestätigt, dass die Pumpe Ihre P-72 ist.', screen: { title: 'Bestellung vom Händler', rows: [['Nummer des Händlers', 'AX-12', 'plain'], ['Ihre Nummer', 'P-72', 'ok'], ['Menge', '40', 'plain'], ['Stand der Bestellung', 'In die Aufträge übernommen', 'ok']] } },
              { who: 'corecore', does: 'Das System speichert beide Nummern zusammen. In der nächsten Datei erkennt es die Nummer.', screen: { title: 'Nummernliste des Händlers', rows: [['Nummer des Händlers', 'AX-12', 'plain'], ['Ihre Nummer', 'P-72', 'ok'], ['Nächste Datei', 'Nummer wird erkannt', 'ok']] } },
            ] },
            { label: 'Wählt ohne Rückfrage eine ähnliche Nummer', steps: [
              { who: 'Auftragsannahme', does: 'Die Auftragsannahme wählt P-27 aus der Liste. Diese Nummer gehört zu einem Ventil.', screen: { title: 'Bestellung vom Händler', rows: [['Nummer des Händlers', 'AX-12', 'plain'], ['Ihre Nummer', 'P-27', 'stop'], ['Menge', '40', 'plain'], ['Stand der Bestellung', 'In die Aufträge übernommen', 'wait']] } },
              { who: 'Händler', does: 'Der Händler erhält 40 Ventile statt Pumpen. Er schickt alle zurück.', screen: { title: 'Lieferung an den Händler', rows: [['Bestellte Ware', 'Pumpe', 'plain'], ['Gelieferte Ware', 'Ventil', 'stop'], ['Nächste Aufgabe', 'Nummer berichtigen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bestellung aus der Datei', text: 'Die Datei des Händlers kommt direkt ins System. Es liest Ware, Menge und Lieferort daraus.' },
        { title: 'Liste passender Nummern', text: 'Die Nummer des Händlers steht neben Ihrer Nummer. Ihr Team trägt eine bestätigte Nummer einmal ein.' },
        { title: 'Warnung bei doppelten Belegen', text: 'Jeder Beleg hat eine Nummer. Kommt dieselbe Nummer erneut an, legt das System den Beleg beiseite.' },
      ],
      limits: ['Das Produkt rät nicht, was eine unbekannte Nummer bedeutet. Ihr Team fragt den Händler.', 'Der Computer des Händlers muss Dateien senden können. Bestellungen auf Papier oder am Telefon liest das Produkt nicht.'],
    },
  },
  'field-service': {
    'tr-TR': {
      what: 'Bu ürün, müşterinin yanına gidip tamir yapan ekiplerin işini planlamayı hedefliyor. Hangi teknisyenin aracında hangi parçanın olduğunu da gösterecek.',
      who: [
        { role: 'Servis sorumlusu', gain: 'İşe uygun teknisyeni ve parçayı aynı ekranda bulur.' },
        { role: 'Teknisyen', gain: 'Gideceği adresi ve arızayı telefonunda okur.' },
        { role: 'Müşteri', gain: 'Teknisyenin hangi saatte geleceğini bilir.' },
      ],
      before: ['Sorumlu parçayı kimin taşıdığını telefonla soruyor.', 'Teknisyen arızayı müşterinin yanında öğreniyor.', 'Müşteri bütün gün teknisyeni bekliyor.'],
      after: ['Sorumlu araçtaki parçaları listede görüyor.', 'Teknisyen arızayı yola çıkmadan okuyor.', 'Müşteri geliş saatini önceden biliyor.'],
      flow: {
        title: 'Lokantanın soğutma dolabı bozuldu',
        story: 'Bir lokantanın dolabı artık soğutmuyor. Tamir için yeni bir fan, yani pervane gerekiyor. Servis sorumlusu bugün bir teknisyen gönderecek.',
        steps: [
          { who: 'Servis sorumlusu', does: 'Sorumlu arızayı ve gereken parçayı iş kaydına yazar.', screen: { title: 'Lokantanın tamir işi', rows: [['Arıza', 'Dolap soğutmuyor', 'stop'], ['Gereken parça', 'Fan', 'plain'], ['Teknisyen', 'Seçilmedi', 'wait']] } },
          { who: 'corecore', does: 'Sistem iki teknisyenin uzaklığını ve aracındaki parçayı gösterir.', screen: { title: 'Uygun teknisyenler', rows: [['Can', '2 km uzakta, aracında fan yok', 'wait'], ['Ada', '7 km uzakta, aracında fan var', 'ok']] } },
        ],
        choice: {
          title: 'Servis sorumlusu teknisyeni seçer',
          options: [
            { label: 'Parçayı taşıyan Ada’yı gönderir', steps: [
              { who: 'Servis sorumlusu', does: 'Sorumlu işi Ada’ya verir. Müşteriye saat 14.00 için haber verir.', screen: { title: 'Lokantanın tamir işi', rows: [['Arıza', 'Dolap soğutmuyor', 'stop'], ['Gereken parça', 'Ada’nın aracında', 'ok'], ['Teknisyen', 'Ada, saat 14.00', 'ok']] } },
              { who: 'Ada', does: 'Ada fanı değiştirir. Taktığı parçayı telefonundan iş kaydına yazar.', screen: { title: 'Lokantanın tamir işi', rows: [['Arıza', 'Giderildi', 'ok'], ['Gereken parça', '1 fan takıldı', 'ok'], ['Teknisyen', 'Ada, işi bitirdi', 'ok']] } },
            ] },
            { label: 'Daha yakındaki Can’ı gönderir', steps: [
              { who: 'Can', does: 'Can lokantaya çabuk varır. Aracında fan olmadığı için tamiri yapamaz.', screen: { title: 'Lokantanın tamir işi', rows: [['Arıza', 'Dolap hâlâ soğutmuyor', 'stop'], ['Gereken parça', 'Can’ın aracında yok', 'stop'], ['Teknisyen', 'Can, lokantada', 'plain']] } },
              { who: 'Servis sorumlusu', does: 'Sorumlu yarın için ikinci bir ziyaret planlar. Lokanta bir gün daha bekler.', screen: { title: 'Lokantanın tamir işi', rows: [['Arıza', 'Dolap hâlâ soğutmuyor', 'stop'], ['Gereken parça', 'Yarın getirilecek', 'wait'], ['Teknisyen', 'Ada, yarın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ziyaret planı', text: 'Sorumlu bütün ziyaretleri günlük planda görür. Bir iş uzarsa sonraki ziyaretin saatini değiştirir.' },
        { title: 'Araçtaki parçalar', text: 'Her aracın parça listesi ayrı durur. Teknisyen parça takınca listeden düşer.' },
        { title: 'Telefonda iş kaydı', text: 'Teknisyen adresi, arızayı ve yapılan tamiri telefonunda tutar. İnternet yoksa kayıt bağlantı gelince gönderilir.' },
      ],
      limits: ['Ürün arızanın nedenini bulmaz. Arızayı teknisyen inceler.', 'Ürün gidecek teknisyeni kendi başına seçmez. Son kararı servis sorumlusu verir.'],
    },
    'en-GB': {
      what: 'This product is meant to plan work for teams that make repairs at customers’ sites. It will also show which technician has which part in the van.',
      who: [
        { role: 'Service manager', gain: 'Finds the right technician and part on the same screen.' },
        { role: 'Technician', gain: 'Reads the address and the fault on a phone.' },
        { role: 'Customer', gain: 'Knows what time the technician will arrive.' },
      ],
      before: ['The manager phones around to ask who has the part.', 'The technician only learns about the fault at the customer’s door.', 'The customer waits for the technician all day.'],
      after: ['The manager sees the parts in each van in a list.', 'The technician reads about the fault before setting off.', 'The customer knows the arrival time in advance.'],
      flow: {
        title: 'The restaurant’s refrigerator has broken down',
        story: 'A restaurant’s refrigerator no longer cools. The repair needs a new fan. The service manager will send a technician today.',
        steps: [
          { who: 'Service manager', does: 'The manager enters the fault and the part needed in the job record.', screen: { title: 'Repair job for the restaurant', rows: [['Fault', 'Refrigerator does not cool', 'stop'], ['Part needed', 'Fan', 'plain'], ['Technician', 'Not chosen', 'wait']] } },
          { who: 'corecore', does: 'The system shows how far away two technicians are and which parts they carry.', screen: { title: 'Available technicians', rows: [['Can', '2 km away, no fan in the van', 'wait'], ['Ada', '7 km away, fan in the van', 'ok']] } },
        ],
        choice: {
          title: 'The service manager chooses the technician',
          options: [
            { label: 'Sends Ada, who carries the part', steps: [
              { who: 'Service manager', does: 'The manager gives Ada the job. The customer is told to expect her at 14:00.', screen: { title: 'Repair job for the restaurant', rows: [['Fault', 'Refrigerator does not cool', 'stop'], ['Part needed', 'In Ada’s van', 'ok'], ['Technician', 'Ada, at 14:00', 'ok']] } },
              { who: 'Ada', does: 'Ada replaces the fan. She enters the part in the job record on her phone.', screen: { title: 'Repair job for the restaurant', rows: [['Fault', 'Repaired', 'ok'], ['Part needed', '1 fan fitted', 'ok'], ['Technician', 'Ada, job finished', 'ok']] } },
            ] },
            { label: 'Sends Can, who is closer', steps: [
              { who: 'Can', does: 'Can reaches the restaurant quickly. He has no fan in the van and cannot repair it.', screen: { title: 'Repair job for the restaurant', rows: [['Fault', 'Refrigerator still does not cool', 'stop'], ['Part needed', 'Not in Can’s van', 'stop'], ['Technician', 'Can, at the restaurant', 'plain']] } },
              { who: 'Service manager', does: 'The manager plans a second visit for tomorrow. The restaurant waits another day.', screen: { title: 'Repair job for the restaurant', rows: [['Fault', 'Refrigerator still does not cool', 'stop'], ['Part needed', 'Will be brought tomorrow', 'wait'], ['Technician', 'Ada, tomorrow', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Visit plan', text: 'The manager sees all visits in a daily plan. If a job takes longer, the manager moves the next visit.' },
        { title: 'Parts in the van', text: 'Each van has its own parts list. When a technician fits a part, it leaves the list.' },
        { title: 'Job record on the phone', text: 'The technician has the address, fault and repair on a phone. Without internet, the record is sent later.' },
      ],
      limits: ['The product does not find the cause of a fault. The technician examines the fault.', 'The product does not choose the technician by itself. The service manager makes the final decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll die Arbeit von Teams planen, die direkt bei der Kundschaft reparieren. Es soll auch zeigen, wer welches Ersatzteil im Wagen hat.',
      who: [
        { role: 'Serviceleitung', gain: 'Findet passende Fachkraft und Ersatzteil auf einem Bildschirm.' },
        { role: 'Technische Fachkraft', gain: 'Liest Adresse und Störung auf dem Telefon.' },
        { role: 'Kundschaft', gain: 'Weiß, um wie viel Uhr die Fachkraft kommt.' },
      ],
      before: ['Die Serviceleitung fragt am Telefon, wer das Ersatzteil hat.', 'Die Fachkraft erfährt erst vor Ort von der Störung.', 'Die Kundschaft wartet den ganzen Tag auf die Fachkraft.'],
      after: ['Die Serviceleitung sieht die Ersatzteile jedes Wagens in einer Liste.', 'Die Fachkraft liest vor der Abfahrt von der Störung.', 'Die Kundschaft kennt die Ankunftszeit vorher.'],
      flow: {
        title: 'Der Kühlschrank im Restaurant ist ausgefallen',
        story: 'Der Kühlschrank eines Restaurants kühlt nicht mehr. Für die Reparatur wird ein neuer Lüfter gebraucht. Die Serviceleitung schickt heute eine Fachkraft.',
        steps: [
          { who: 'Serviceleitung', does: 'Die Serviceleitung trägt Störung und Ersatzteil in den Auftrag ein.', screen: { title: 'Reparatur im Restaurant', rows: [['Störung', 'Kühlschrank kühlt nicht', 'stop'], ['Ersatzteil', 'Lüfter', 'plain'], ['Fachkraft', 'Nicht ausgewählt', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt Entfernung und Ersatzteile von zwei Fachkräften.', screen: { title: 'Verfügbare Fachkräfte', rows: [['Can', '2 km entfernt, kein Lüfter im Wagen', 'wait'], ['Ada', '7 km entfernt, Lüfter im Wagen', 'ok']] } },
        ],
        choice: {
          title: 'Die Serviceleitung wählt die Fachkraft aus',
          options: [
            { label: 'Schickt Ada mit dem passenden Ersatzteil', steps: [
              { who: 'Serviceleitung', does: 'Die Serviceleitung gibt Ada den Auftrag. Das Restaurant erfährt die Ankunftszeit 14:00 Uhr.', screen: { title: 'Reparatur im Restaurant', rows: [['Störung', 'Kühlschrank kühlt nicht', 'stop'], ['Ersatzteil', 'In Adas Wagen', 'ok'], ['Fachkraft', 'Ada, um 14:00 Uhr', 'ok']] } },
              { who: 'Ada', does: 'Ada tauscht den Lüfter aus. Das Ersatzteil trägt sie am Telefon in den Auftrag ein.', screen: { title: 'Reparatur im Restaurant', rows: [['Störung', 'Behoben', 'ok'], ['Ersatzteil', '1 Lüfter eingebaut', 'ok'], ['Fachkraft', 'Ada, Auftrag erledigt', 'ok']] } },
            ] },
            { label: 'Schickt Can, der näher ist', steps: [
              { who: 'Can', does: 'Can ist schnell im Restaurant. Ohne Lüfter im Wagen kann er nicht reparieren.', screen: { title: 'Reparatur im Restaurant', rows: [['Störung', 'Kühlschrank kühlt weiter nicht', 'stop'], ['Ersatzteil', 'Nicht in Cans Wagen', 'stop'], ['Fachkraft', 'Can, im Restaurant', 'plain']] } },
              { who: 'Serviceleitung', does: 'Die Serviceleitung plant für morgen einen zweiten Besuch. Das Restaurant wartet einen weiteren Tag.', screen: { title: 'Reparatur im Restaurant', rows: [['Störung', 'Kühlschrank kühlt weiter nicht', 'stop'], ['Ersatzteil', 'Kommt morgen mit', 'wait'], ['Fachkraft', 'Ada, morgen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Besuchsplan', text: 'Die Serviceleitung sieht alle Besuche im Tagesplan. Dauert ein Auftrag länger, verschiebt sie den nächsten Besuch.' },
        { title: 'Ersatzteile im Wagen', text: 'Jeder Wagen hat eine eigene Teileliste. Ein eingebautes Ersatzteil verschwindet aus der Liste.' },
        { title: 'Auftrag auf dem Telefon', text: 'Adresse, Störung und Reparatur stehen auf dem Telefon. Ohne Internet wird der Eintrag später gesendet.' },
      ],
      limits: ['Das Produkt findet die Ursache der Störung nicht. Das prüft die Fachkraft.', 'Das Produkt wählt die Fachkraft nicht selbst aus. Die Serviceleitung trifft die Entscheidung.'],
    },
  },
  'hr-analytics': {
    'tr-TR': {
      what: 'Bu ürün, çalışan ve işe alım kayıtlarından sayı çıkarmayı hedefliyor. Örneğin bir işe alımın hangi adımda kaç gün beklediğini gösterecek.',
      who: [
        { role: 'İnsan kaynakları yöneticisi', gain: 'İşe alımın nerede yavaşladığını görür.' },
        { role: 'Bölüm müdürü', gain: 'Kendi kararının kaç gün sürdüğünü görür.' },
        { role: 'Aday', gain: 'Görüşmeden sonra haber almak için daha az bekler.' },
      ],
      before: ['Yönetici günleri ayrı tablolardan elle sayıyor.', 'Ekip gecikmenin nedenini tahmin ediyor.', 'Toplantıya herkes farklı bir sayıyla geliyor.'],
      after: ['Yönetici her adımın süresini tek raporda görüyor.', 'Ekip en uzun süren adımı sayıyla buluyor.', 'Toplantıda herkes aynı rapora bakıyor.'],
      flow: {
        title: 'Satış bölümüne yeni çalışan geç bulunuyor',
        story: 'Satış bölümü bir çalışanı 30 günde işe aldı. Yönetici bu sürenin neden uzadığını anlamak istiyor.',
        steps: [
          { who: 'İnsan kaynakları yöneticisi', does: 'Yönetici satış bölümünün işe alım raporunu açar.', screen: { title: 'Satış bölümünde işe alım', rows: [['Toplam süre', '30 gün', 'wait'], ['En uzun adım', 'Henüz bakılmadı', 'plain']] } },
          { who: 'corecore', does: 'Sistem 30 günü üç adıma ayırır. En uzun adımı işaretler.', screen: { title: 'Satış bölümünde işe alım', rows: [['Başvuruları okuma', '5 gün', 'ok'], ['Görüşmeler', '7 gün', 'ok'], ['Görüşmeden sonra karar', '18 gün', 'stop'], ['Toplam süre', '30 gün', 'wait']] } },
        ],
        choice: {
          title: 'Yönetici süreyi kısaltmak için bir adım atar',
          options: [
            { label: 'Karar için bir son gün belirler', steps: [
              { who: 'İnsan kaynakları yöneticisi', does: 'Yönetici satış müdürüyle konuşur. Müdür kararı en geç 6 günde vermeyi kabul eder.', screen: { title: 'Alınan karar', rows: [['Değişecek adım', 'Görüşmeden sonra karar', 'ok'], ['Yeni sınır', '6 gün', 'ok']] } },
              { who: 'corecore', does: 'Sistem sonraki işe alımı aynı adımlarla ölçer. Toplam süre 18 güne iner.', screen: { title: 'Satış bölümünde işe alım', rows: [['Başvuruları okuma', '5 gün', 'ok'], ['Görüşmeler', '7 gün', 'ok'], ['Görüşmeden sonra karar', '6 gün', 'ok'], ['Toplam süre', '18 gün', 'ok']] } },
            ] },
            { label: 'Rapora bakmadan daha çok ilan verir', steps: [
              { who: 'İnsan kaynakları yöneticisi', does: 'Yönetici yeni ilanlar verir. Ekibin okuyacağı başvuru sayısı artar.', screen: { title: 'Alınan karar', rows: [['Değişecek adım', 'İlan sayısı', 'wait'], ['Yeni sınır', 'Belirlenmedi', 'stop']] } },
              { who: 'corecore', does: 'Sonraki rapor karar adımının değişmediğini gösterir. Toplam süre 34 güne çıkar.', screen: { title: 'Satış bölümünde işe alım', rows: [['Başvuruları okuma', '9 gün', 'stop'], ['Görüşmeler', '7 gün', 'ok'], ['Görüşmeden sonra karar', '18 gün', 'stop'], ['Toplam süre', '34 gün', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Adım adım süre', text: 'Rapor her işe alım adımının kaç gün sürdüğünü gösterir. En uzun adım işaretlenir.' },
        { title: 'Bölümleri karşılaştırma', text: 'Yönetici iki bölümün sürelerini yan yana görür. Her sayının hangi aya ait olduğu yazılıdır.' },
        { title: 'Çalışan sayısı', text: 'Rapor ayın son günündeki sayıyı gösterir. Ayın ortalamasını bu sayıdan ayrı yazar.' },
      ],
      limits: ['Ürün bekleme süresini gösterir ama nedenini bilemez. Nedeni ekibiniz konuşarak bulur.', 'Ürün kimin işe alınacağına karar vermez. Bu kararı şirketiniz verir.'],
    },
    'en-GB': {
      what: 'This product is meant to turn employee and hiring records into figures. For example, it will show how many days each step of hiring takes.',
      who: [
        { role: 'HR manager', gain: 'Sees where hiring slows down.' },
        { role: 'Department manager', gain: 'Sees how many days their own decision took.' },
        { role: 'Applicant', gain: 'Waits less for news after the interview.' },
      ],
      before: ['The manager counts days by hand in separate spreadsheets.', 'The team guesses why hiring is late.', 'Everyone brings a different figure to the meeting.'],
      after: ['The manager sees the length of each step in one report.', 'The team uses figures to find the longest step.', 'Everyone in the meeting looks at the same report.'],
      flow: {
        title: 'The sales department takes long to hire',
        story: 'The sales department took 30 days to hire one person. The HR manager wants to understand why it took so long.',
        steps: [
          { who: 'HR manager', does: 'The HR manager opens the hiring report for the sales department.', screen: { title: 'Hiring in the sales department', rows: [['Total time', '30 days', 'wait'], ['Longest step', 'Not checked yet', 'plain']] } },
          { who: 'corecore', does: 'The system splits the 30 days into three steps. It marks the longest one.', screen: { title: 'Hiring in the sales department', rows: [['Reading applications', '5 days', 'ok'], ['Interviews', '7 days', 'ok'], ['Decision after the interview', '18 days', 'stop'], ['Total time', '30 days', 'wait']] } },
        ],
        choice: {
          title: 'The HR manager acts to shorten the time',
          options: [
            { label: 'Sets a deadline for the decision', steps: [
              { who: 'HR manager', does: 'The HR manager talks to the sales manager. They agree on a decision within 6 days.', screen: { title: 'What was agreed', rows: [['Step to change', 'Decision after the interview', 'ok'], ['New limit', '6 days', 'ok']] } },
              { who: 'corecore', does: 'The system measures the next hiring in the same steps. The total falls to 18 days.', screen: { title: 'Hiring in the sales department', rows: [['Reading applications', '5 days', 'ok'], ['Interviews', '7 days', 'ok'], ['Decision after the interview', '6 days', 'ok'], ['Total time', '18 days', 'ok']] } },
            ] },
            { label: 'Places more job adverts without checking the report', steps: [
              { who: 'HR manager', does: 'The HR manager places new adverts. The team now has more applications to read.', screen: { title: 'What was agreed', rows: [['Step to change', 'Number of adverts', 'wait'], ['New limit', 'Not set', 'stop']] } },
              { who: 'corecore', does: 'The next report shows that the decision step has not changed. The total rises to 34 days.', screen: { title: 'Hiring in the sales department', rows: [['Reading applications', '9 days', 'stop'], ['Interviews', '7 days', 'ok'], ['Decision after the interview', '18 days', 'stop'], ['Total time', '34 days', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Time for each step', text: 'The report shows how many days each hiring step took. The longest step is marked.' },
        { title: 'Comparing departments', text: 'The HR manager sees the times of two departments side by side. Each figure names its month.' },
        { title: 'Number of employees', text: 'The report shows the number on the last day of the month. The monthly average is shown separately.' },
      ],
      limits: ['The product shows how long people wait but cannot know why. Your team finds the reason by talking.', 'The product does not decide who is hired. Your company makes that decision.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll aus Personal- und Einstellungsdaten Zahlen gewinnen. Es soll zum Beispiel zeigen, wie viele Tage jeder Schritt einer Einstellung dauert.',
      who: [
        { role: 'Personalleitung', gain: 'Sieht, wo sich Einstellungen verzögern.' },
        { role: 'Abteilungsleitung', gain: 'Sieht, wie viele Tage die eigene Entscheidung gedauert hat.' },
        { role: 'Bewerberin oder Bewerber', gain: 'Wartet nach dem Gespräch kürzer auf eine Antwort.' },
      ],
      before: ['Die Personalleitung zählt Tage von Hand in getrennten Tabellen.', 'Das Team rät, warum es so lange dauert.', 'Alle bringen andere Zahlen in die Besprechung mit.'],
      after: ['Die Personalleitung sieht die Dauer jedes Schritts in einem Bericht.', 'Das Team findet den längsten Schritt anhand von Zahlen.', 'In der Besprechung sehen alle denselben Bericht.'],
      flow: {
        title: 'Der Verkauf braucht lange für eine Einstellung',
        story: 'Der Verkauf hat 30 Tage gebraucht, um eine Person einzustellen. Die Personalleitung möchte wissen, warum das so lange gedauert hat.',
        steps: [
          { who: 'Personalleitung', does: 'Die Personalleitung öffnet den Einstellungsbericht des Verkaufs.', screen: { title: 'Einstellung im Verkauf', rows: [['Gesamtdauer', '30 Tage', 'wait'], ['Längster Schritt', 'Noch nicht geprüft', 'plain']] } },
          { who: 'corecore', does: 'Das System teilt die 30 Tage in drei Schritte auf. Es markiert den längsten.', screen: { title: 'Einstellung im Verkauf', rows: [['Bewerbungen lesen', '5 Tage', 'ok'], ['Gespräche', '7 Tage', 'ok'], ['Entscheidung nach dem Gespräch', '18 Tage', 'stop'], ['Gesamtdauer', '30 Tage', 'wait']] } },
        ],
        choice: {
          title: 'Die Personalleitung will die Dauer verkürzen',
          options: [
            { label: 'Setzt eine Frist für die Entscheidung', steps: [
              { who: 'Personalleitung', does: 'Die Personalleitung spricht mit der Verkaufsleitung. Diese will künftig innerhalb von 6 Tagen entscheiden.', screen: { title: 'Vereinbarung', rows: [['Schritt mit Änderung', 'Entscheidung nach dem Gespräch', 'ok'], ['Neue Frist', '6 Tage', 'ok']] } },
              { who: 'corecore', does: 'Das System misst die nächste Einstellung in denselben Schritten. Die Gesamtdauer sinkt auf 18 Tage.', screen: { title: 'Einstellung im Verkauf', rows: [['Bewerbungen lesen', '5 Tage', 'ok'], ['Gespräche', '7 Tage', 'ok'], ['Entscheidung nach dem Gespräch', '6 Tage', 'ok'], ['Gesamtdauer', '18 Tage', 'ok']] } },
            ] },
            { label: 'Schaltet mehr Anzeigen, ohne den Bericht zu prüfen', steps: [
              { who: 'Personalleitung', does: 'Die Personalleitung schaltet neue Anzeigen. Das Team muss nun mehr Bewerbungen lesen.', screen: { title: 'Vereinbarung', rows: [['Schritt mit Änderung', 'Anzahl der Anzeigen', 'wait'], ['Neue Frist', 'Nicht festgelegt', 'stop']] } },
              { who: 'corecore', does: 'Im nächsten Bericht dauert die Entscheidung genauso lange. Die Gesamtdauer steigt auf 34 Tage.', screen: { title: 'Einstellung im Verkauf', rows: [['Bewerbungen lesen', '9 Tage', 'stop'], ['Gespräche', '7 Tage', 'ok'], ['Entscheidung nach dem Gespräch', '18 Tage', 'stop'], ['Gesamtdauer', '34 Tage', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Dauer jedes Schritts', text: 'Der Bericht zeigt, wie viele Tage jeder Schritt gedauert hat. Der längste Schritt ist markiert.' },
        { title: 'Abteilungen vergleichen', text: 'Die Personalleitung sieht zwei Abteilungen nebeneinander. Bei jeder Zahl steht der Monat.' },
        { title: 'Zahl der Beschäftigten', text: 'Der Bericht zeigt die Zahl am letzten Tag des Monats. Der Monatsdurchschnitt steht getrennt daneben.' },
      ],
      limits: ['Das Produkt zeigt die Wartezeit, kennt aber den Grund nicht. Den Grund klärt Ihr Team im Gespräch.', 'Das Produkt entscheidet nicht, wer eingestellt wird. Das entscheidet Ihr Unternehmen.'],
    },
  },
  payroll: {
    'tr-TR': {
      what: 'Bu ürün, her ay bordro hazırlayan ekibe yardım etmeyi hedefliyor. Bordro, çalışanın o ay ne kadar kazandığını gösteren belgedir.',
      who: [
        { role: 'Bordro sorumlusu', gain: 'Her ülkenin son bilgi gününü aynı ekranda görür.' },
        { role: 'Çalışan', gain: 'Priminin hangi ay ödeneceğini bilir.' },
        { role: 'Bölüm müdürü', gain: 'Prim bilgisini en geç hangi gün göndereceğini görür.' },
      ],
      before: ['Sorumlu her ülkenin takvimini ayrı dosyada arıyor.', 'Geç gelen prim yanlış aya yazılıyor.', 'Fazla çalışmanın hangi kayda dayandığı bulunamıyor.'],
      after: ['Sorumlu ülke takvimlerini yan yana görüyor.', 'Sistem geç gelen primi ayrı gösteriyor.', 'Her fazla çalışma satırı onaylı saat kaydına bağlanıyor.'],
      flow: {
        title: 'Mert’in primi geç bildiriliyor',
        story: 'Mert Almanya ekibinde çalışıyor ve 500 avro prim alacak. Bu bilgi bordro ekibine 22 Mayıs’ta ulaşıyor. Tutarlar ve tarihler kurgudur.',
        steps: [
          { who: 'Bölüm müdürü', does: 'Müdür, Mert’in prim bilgisini 22 Mayıs’ta gönderir.', screen: { title: 'Mert’in bordrosu, kesintilerden önce', rows: [['Aylık maaş', '3.000 avro', 'ok'], ['Gelen prim', '500 avro', 'wait'], ['Primin ödeneceği ay', 'Seçilmedi', 'wait']] } },
          { who: 'corecore', does: 'Sistem iki ülkenin son bilgi gününü gösterir. Almanya’nın mayıs listesi artık kapalıdır.', screen: { title: 'Mayıs bordrosu için son bilgi günü', rows: [['Almanya', '20 Mayıs, liste kapandı', 'stop'], ['Türkiye', '25 Mayıs, liste açık', 'ok'], ['Mert’in ekibi', 'Almanya', 'plain']] } },
        ],
        choice: {
          title: 'Bordro sorumlusu primin ayını seçer',
          options: [
            { label: 'Almanya takvimine bakar ve haziranı seçer', steps: [
              { who: 'Bordro sorumlusu', does: 'Sorumlu primi haziran bordrosuna yazar. Mert’e primin haziranda ödeneceğini bildirir.', screen: { title: 'Mert’in bordrosu, kesintilerden önce', rows: [['Mayıs toplamı', '3.000 avro', 'ok'], ['Haziran maaşı', '3.000 avro', 'ok'], ['Haziran primi', '500 avro', 'ok'], ['Haziran toplamı', '3.500 avro', 'ok']] } },
            ] },
            { label: 'Türkiye takvimine bakar ve mayısı seçer', steps: [
              { who: 'Bordro sorumlusu', does: 'Sorumlu primi mayıs bordrosuna yazar. Almanya’nın ödeme listesi ise artık değişmez.', screen: { title: 'Mert’in mayıs ödemesi, kesintilerden önce', rows: [['Bordrodaki toplam', '3.500 avro', 'stop'], ['Ödeme listesindeki toplam', '3.000 avro', 'plain'], ['Aradaki fark', '500 avro', 'stop']] } },
              { who: 'Mert', does: 'Mert primi belgede görür ama parayı alamaz. Sorumlu bordroyu düzeltmek zorunda kalır.', screen: { title: 'Mert’in primi', rows: [['Bordroda yazan ay', 'Mayıs', 'stop'], ['Ödenen prim', 'Yok', 'stop'], ['Yapılacak iş', 'Primi hazirana taşıyın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ülke takvimleri', text: 'Her ülkenin son bilgi günü ve ödeme günü ayrı durur. Takvimdeki günleri şirketiniz yazar.' },
        { title: 'Geç gelen bilgi', text: 'Son günden sonra gelen prim ayrı listede bekler. Sorumlu primin hangi ay ödeneceğini seçer.' },
        { title: 'Fazla çalışmanın dayanağı', text: 'Fazla çalışma satırı onaylı saat kaydıyla birlikte açılır. Sorumlu iki sayıyı karşılaştırır.' },
      ],
      limits: ['Ürün vergi ya da hukuk danışmanının yerini almaz. Ülke kurallarını uzmanınız doğrular.', 'Ürün prim tutarına karar vermez. Tutarı şirketiniz belirler.'],
    },
    'en-GB': {
      what: 'This product is meant to help the team that prepares payslips every month. A payslip is the document that shows how much an employee earned that month.',
      who: [
        { role: 'Payroll officer', gain: 'Sees each country’s last day for information on the same screen.' },
        { role: 'Employee', gain: 'Knows in which month a bonus will be paid.' },
        { role: 'Department manager', gain: 'Sees the last day for sending bonus information.' },
      ],
      before: ['The officer looks for each country’s calendar in a separate file.', 'A late bonus is entered in the wrong month.', 'Nobody can find the record behind the overtime.'],
      after: ['The officer sees the country calendars side by side.', 'The system shows a late bonus separately.', 'Each overtime line is linked to an approved record of hours.'],
      flow: {
        title: 'Mert’s bonus is reported late',
        story: 'Mert works in the team in Germany and will receive a €500 bonus. This information reaches payroll on 22 May. The amounts and dates are made up.',
        steps: [
          { who: 'Department manager', does: 'The manager sends the information about Mert’s bonus on 22 May.', screen: { title: 'Mert’s payslip, before deductions', rows: [['Monthly pay', '€3,000', 'ok'], ['Bonus received', '€500', 'wait'], ['Month of payment', 'Not chosen', 'wait']] } },
          { who: 'corecore', does: 'The system shows both countries’ last day for information. Germany’s list for May is already closed.', screen: { title: 'Last day for information for May', rows: [['Germany', '20 May, list closed', 'stop'], ['Türkiye', '25 May, list open', 'ok'], ['Mert’s team', 'Germany', 'plain']] } },
        ],
        choice: {
          title: 'The payroll officer chooses the month for the bonus',
          options: [
            { label: 'Checks the German calendar and chooses June', steps: [
              { who: 'Payroll officer', does: 'The officer enters the bonus for June. Mert is told that it will be paid in June.', screen: { title: 'Mert’s payslip, before deductions', rows: [['Total for May', '€3,000', 'ok'], ['Pay for June', '€3,000', 'ok'], ['Bonus for June', '€500', 'ok'], ['Total for June', '€3,500', 'ok']] } },
            ] },
            { label: 'Checks the Turkish calendar and chooses May', steps: [
              { who: 'Payroll officer', does: 'The officer enters the bonus for May. However, Germany’s payment list can no longer change.', screen: { title: 'Mert’s payment for May, before deductions', rows: [['Total on the payslip', '€3,500', 'stop'], ['Total on the payment list', '€3,000', 'plain'], ['Difference', '€500', 'stop']] } },
              { who: 'Mert', does: 'Mert sees the bonus on paper but does not get the money. The officer must correct the payslip.', screen: { title: 'Mert’s bonus', rows: [['Month on the payslip', 'May', 'stop'], ['Bonus paid', 'None', 'stop'], ['Next task', 'Move the bonus to June', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Country calendars', text: 'Each country has its own last day for information and its own payday. Your company enters these days.' },
        { title: 'Late information', text: 'A bonus that arrives after the last day waits in a separate list. The officer chooses the month.' },
        { title: 'The record behind overtime', text: 'An overtime line opens together with the approved record of hours. The officer compares the two figures.' },
      ],
      limits: ['The product does not replace a tax or legal adviser. Your specialist confirms each country’s rules.', 'The product does not decide the amount of a bonus. Your company sets the amount.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll dem Team helfen, das jeden Monat die Lohnabrechnungen erstellt. Eine Lohnabrechnung zeigt, wie viel eine Person in diesem Monat verdient hat.',
      who: [
        { role: 'Lohnbuchhaltung', gain: 'Sieht den letzten Meldetag jedes Landes auf einem Bildschirm.' },
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Weiß, in welchem Monat die Prämie gezahlt wird.' },
        { role: 'Abteilungsleitung', gain: 'Sieht, bis wann sie eine Prämie melden muss.' },
      ],
      before: ['Die Lohnbuchhaltung sucht den Kalender jedes Landes in einer eigenen Datei.', 'Eine spät gemeldete Prämie landet im falschen Monat.', 'Niemand findet den Nachweis für die Überstunden.'],
      after: ['Die Lohnbuchhaltung sieht die Länderkalender nebeneinander.', 'Das System zeigt eine spät gemeldete Prämie gesondert an.', 'Jede Zeile mit Überstunden führt zu einem genehmigten Stundennachweis.'],
      flow: {
        title: 'Merts Prämie wird zu spät gemeldet',
        story: 'Mert arbeitet im Team in Deutschland und bekommt 500 Euro Prämie. Die Lohnbuchhaltung erfährt das am 22. Mai. Beträge und Termine sind erfunden.',
        steps: [
          { who: 'Abteilungsleitung', does: 'Die Abteilungsleitung meldet Merts Prämie am 22. Mai.', screen: { title: 'Merts Abrechnung, vor Abzügen', rows: [['Monatslohn', '3.000 Euro', 'ok'], ['Gemeldete Prämie', '500 Euro', 'wait'], ['Monat der Zahlung', 'Nicht ausgewählt', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt den letzten Meldetag beider Länder. Die deutsche Liste für Mai ist schon geschlossen.', screen: { title: 'Letzter Meldetag für Mai', rows: [['Deutschland', '20. Mai, Liste geschlossen', 'stop'], ['Türkei', '25. Mai, Liste offen', 'ok'], ['Merts Team', 'Deutschland', 'plain']] } },
        ],
        choice: {
          title: 'Die Lohnbuchhaltung wählt den Monat der Prämie',
          options: [
            { label: 'Prüft den deutschen Kalender und wählt Juni', steps: [
              { who: 'Lohnbuchhaltung', does: 'Die Lohnbuchhaltung trägt die Prämie für Juni ein. Mert erfährt, dass sie im Juni kommt.', screen: { title: 'Merts Abrechnung, vor Abzügen', rows: [['Summe im Mai', '3.000 Euro', 'ok'], ['Lohn im Juni', '3.000 Euro', 'ok'], ['Prämie im Juni', '500 Euro', 'ok'], ['Summe im Juni', '3.500 Euro', 'ok']] } },
            ] },
            { label: 'Prüft den türkischen Kalender und wählt Mai', steps: [
              { who: 'Lohnbuchhaltung', does: 'Die Lohnbuchhaltung trägt die Prämie für Mai ein. Die deutsche Zahlungsliste ändert sich aber nicht mehr.', screen: { title: 'Merts Zahlung für Mai, vor Abzügen', rows: [['Summe auf der Abrechnung', '3.500 Euro', 'stop'], ['Summe auf der Zahlungsliste', '3.000 Euro', 'plain'], ['Unterschied', '500 Euro', 'stop']] } },
              { who: 'Mert', does: 'Mert sieht die Prämie, bekommt aber kein Geld. Die Lohnbuchhaltung muss die Abrechnung berichtigen.', screen: { title: 'Merts Prämie', rows: [['Monat auf der Abrechnung', 'Mai', 'stop'], ['Gezahlte Prämie', 'Keine', 'stop'], ['Nächste Aufgabe', 'Prämie in den Juni verschieben', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kalender der Länder', text: 'Jedes Land hat einen eigenen letzten Meldetag und Zahltag. Ihr Unternehmen trägt diese Tage ein.' },
        { title: 'Späte Meldungen', text: 'Eine zu spät gemeldete Prämie wartet in einer eigenen Liste. Die Lohnbuchhaltung wählt den Monat.' },
        { title: 'Nachweis für Überstunden', text: 'Die Zeile mit Überstunden öffnet sich zusammen mit dem genehmigten Stundennachweis. Die Lohnbuchhaltung vergleicht beide Zahlen.' },
      ],
      limits: ['Das Produkt ersetzt keine Steuer- oder Rechtsberatung. Ihre Fachleute prüfen die Regeln jedes Landes.', 'Das Produkt entscheidet nicht über die Höhe einer Prämie. Das entscheidet Ihr Unternehmen.'],
    },
  },
  'supply-chain': {
    'tr-TR': {
      what: 'Bu ürün, malın depolar arasındaki yolunu ve müşteriye gidişini izlemeyi hedefliyor. Bir kamyon gecikince hangi deponun yardım edebileceğini gösterecek.',
      who: [
        { role: 'Sevkiyat planlamacısı', gain: 'Geciken kamyonun hangi siparişi etkilediğini görür.' },
        { role: 'Depo sorumlusu', gain: 'Hangi siparişin kendi deposundan çıkacağını öğrenir.' },
        { role: 'Müşteri', gain: 'Acil siparişinin hangi gün geleceğini bilir.' },
      ],
      before: ['Planlamacı kamyonun yerini telefonla soruyor.', 'Planlamacı her depoyu tek tek arıyor.', 'Müşteri gecikmeyi teslim günü öğreniyor.'],
      after: ['Planlamacı yeni varış gününü ekranda görüyor.', 'Planlamacı depolardaki malı yan yana görüyor.', 'Müşteri yeni planı teslim gününden önce öğreniyor.'],
      flow: {
        title: 'Kamyon gecikiyor, müşteri 12 koli bekliyor',
        story: 'Müşteriye çarşamba günü 12 koli söz verildi. Mal Ankara deposundan çıkacaktı. Ankara’ya mal getiren kamyon iki gün gecikti.',
        steps: [
          { who: 'Kamyon şoförü', does: 'Şoför, salı yerine perşembe günü varacağını bildirir.', screen: { title: 'Acil sipariş, 12 koli', rows: [['Kamyonun varışı', 'Perşembe', 'stop'], ['Çıkış deposu', 'Ankara', 'plain'], ['Müşteriye teslim', 'Çarşamba sözü tehlikede', 'wait']] } },
          { who: 'corecore', does: 'Sistem iki depodaki koli sayısını siparişle karşılaştırır.', screen: { title: 'Acil sipariş, 12 koli', rows: [['Kamyonun varışı', 'Perşembe', 'stop'], ['Ankara deposu', '4 koli, yetmiyor', 'stop'], ['İzmir deposu', '16 koli, yetiyor', 'ok']] } },
        ],
        choice: {
          title: 'Planlamacı siparişin yolunu seçer',
          options: [
            { label: 'Siparişi İzmir deposundan gönderir', steps: [
              { who: 'Sevkiyat planlamacısı', does: 'Planlamacı 12 koliyi İzmir’den yola çıkarır. İzmir deposunda 4 koli kalır.', screen: { title: 'Acil sipariş, 12 koli', rows: [['Çıkış deposu', 'İzmir', 'ok'], ['İzmir deposunda kalan', '4 koli', 'plain'], ['Müşteriye teslim', 'Çarşamba', 'ok']] } },
              { who: 'Müşteri', does: 'Müşteri kolileri söz verilen gün alır.', screen: { title: 'Müşterinin teslimatı', rows: [['Söz verilen gün', 'Çarşamba', 'plain'], ['Gelen koli', '12', 'ok'], ['Teslim günü', 'Çarşamba', 'ok']] } },
            ] },
            { label: 'Geciken kamyonu bekler', steps: [
              { who: 'Sevkiyat planlamacısı', does: 'Planlamacı siparişi Ankara’da bırakır. Koliler ancak perşembe günü yola çıkabilir.', screen: { title: 'Acil sipariş, 12 koli', rows: [['Çıkış deposu', 'Ankara', 'wait'], ['İzmir deposunda kalan', '16 koli', 'plain'], ['Müşteriye teslim', 'Cuma', 'stop']] } },
              { who: 'Müşteri', does: 'Müşteri kolileri iki gün geç alır. Mal İzmir’de boşuna bekler.', screen: { title: 'Müşterinin teslimatı', rows: [['Söz verilen gün', 'Çarşamba', 'plain'], ['Gelen koli', '12', 'ok'], ['Teslim günü', 'Cuma, iki gün geç', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yoldaki mal', text: 'Ekran her kamyonun nereden çıktığını ve ne zaman varacağını gösterir. Yeni varış günü aynı yere yazılır.' },
        { title: 'Depoları karşılaştırma', text: 'Planlamacı depolardaki malı sipariş miktarıyla yan yana görür. Yetmeyen depo ayrı işaretlenir.' },
        { title: 'Gecikmeden etkilenenler', text: 'Sistem aynı kamyonu bekleyen siparişleri listeler. Üretimde mal bekleyen işler de bu listede yer alır.' },
      ],
      limits: ['Ürün kamyonu hızlandırmaz ve trafiği bilemez. Yeni varış gününü taşıyan kişi bildirir.', 'Ürün siparişi kendi başına başka depoya taşımaz. Kararı planlamacı verir.'],
    },
    'en-GB': {
      what: 'This product is meant to follow goods between warehouses and on to the customer. When a truck is late, it will show which warehouse can help.',
      who: [
        { role: 'Shipping planner', gain: 'Sees which order a late truck affects.' },
        { role: 'Warehouse manager', gain: 'Learns which orders will leave from their warehouse.' },
        { role: 'Customer', gain: 'Knows on which day an urgent order will arrive.' },
      ],
      before: ['The planner phones to ask where the truck is.', 'The planner calls each warehouse one by one.', 'The customer hears about the delay on the delivery day.'],
      after: ['The planner sees the new arrival day on the screen.', 'The planner sees the goods in all warehouses side by side.', 'The customer hears about the new plan before the delivery day.'],
      flow: {
        title: 'The truck is late and a customer needs 12 boxes',
        story: 'A customer was promised 12 boxes on Wednesday. They were to leave from the Ankara warehouse. The truck bringing goods to Ankara is two days late.',
        steps: [
          { who: 'Truck driver', does: 'The driver reports arriving on Thursday instead of Tuesday.', screen: { title: 'Urgent order, 12 boxes', rows: [['Truck arrives', 'Thursday', 'stop'], ['Sent from', 'Ankara', 'plain'], ['Delivery to customer', 'Wednesday promise at risk', 'wait']] } },
          { who: 'corecore', does: 'The system compares the boxes in two warehouses with the order.', screen: { title: 'Urgent order, 12 boxes', rows: [['Truck arrives', 'Thursday', 'stop'], ['Ankara warehouse', '4 boxes, not enough', 'stop'], ['Izmir warehouse', '16 boxes, enough', 'ok']] } },
        ],
        choice: {
          title: 'The planner chooses the route for the order',
          options: [
            { label: 'Sends the order from the Izmir warehouse', steps: [
              { who: 'Shipping planner', does: 'The planner sends 12 boxes from Izmir. The Izmir warehouse keeps 4 boxes.', screen: { title: 'Urgent order, 12 boxes', rows: [['Sent from', 'Izmir', 'ok'], ['Left in Izmir', '4 boxes', 'plain'], ['Delivery to customer', 'Wednesday', 'ok']] } },
              { who: 'Customer', does: 'The customer receives the boxes on the promised day.', screen: { title: 'The customer’s delivery', rows: [['Promised day', 'Wednesday', 'plain'], ['Boxes received', '12', 'ok'], ['Delivery day', 'Wednesday', 'ok']] } },
            ] },
            { label: 'Waits for the late truck', steps: [
              { who: 'Shipping planner', does: 'The planner leaves the order in Ankara. The boxes cannot leave before Thursday.', screen: { title: 'Urgent order, 12 boxes', rows: [['Sent from', 'Ankara', 'wait'], ['Left in Izmir', '16 boxes', 'plain'], ['Delivery to customer', 'Friday', 'stop']] } },
              { who: 'Customer', does: 'The customer receives the boxes two days late. Meanwhile, goods stand unused in Izmir.', screen: { title: 'The customer’s delivery', rows: [['Promised day', 'Wednesday', 'plain'], ['Boxes received', '12', 'ok'], ['Delivery day', 'Friday, two days late', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Goods on the road', text: 'The screen shows where each truck left and when it will arrive. A new arrival day appears there too.' },
        { title: 'Comparing warehouses', text: 'The planner sees the goods in each warehouse next to the order quantity. Warehouses without enough goods are marked.' },
        { title: 'What a delay affects', text: 'The system lists the orders waiting for the same truck. Production jobs waiting for goods are listed too.' },
      ],
      limits: ['The product cannot speed up a truck or know the traffic. The carrier reports the new arrival day.', 'The product does not move an order to another warehouse by itself. The planner decides.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Ware zwischen Lagern und auf dem Weg zur Kundschaft verfolgen. Verspätet sich ein Lkw, soll es zeigen, welches Lager helfen kann.',
      who: [
        { role: 'Versandplanung', gain: 'Sieht, welche Bestellung ein verspäteter Lkw betrifft.' },
        { role: 'Lagerleitung', gain: 'Erfährt, welche Bestellungen ihr Lager verschickt.' },
        { role: 'Kundschaft', gain: 'Weiß, an welchem Tag die eilige Bestellung ankommt.' },
      ],
      before: ['Die Versandplanung fragt am Telefon, wo der Lkw ist.', 'Die Versandplanung ruft jedes Lager einzeln an.', 'Die Kundschaft erfährt erst am Liefertag von der Verspätung.'],
      after: ['Die Versandplanung sieht den neuen Ankunftstag auf dem Bildschirm.', 'Die Versandplanung sieht die Ware aller Lager nebeneinander.', 'Die Kundschaft erfährt den neuen Plan vor dem Liefertag.'],
      flow: {
        title: 'Der Lkw ist verspätet, eine Kundin braucht 12 Kartons',
        story: 'Einer Kundin wurden 12 Kartons für Mittwoch zugesagt. Sie sollten aus dem Lager Ankara kommen. Der Lkw nach Ankara hat zwei Tage Verspätung.',
        steps: [
          { who: 'Lkw-Fahrer', does: 'Der Fahrer meldet die Ankunft für Donnerstag statt Dienstag.', screen: { title: 'Eilige Bestellung, 12 Kartons', rows: [['Ankunft des Lkw', 'Donnerstag', 'stop'], ['Versand aus', 'Ankara', 'plain'], ['Lieferung an die Kundin', 'Zusage für Mittwoch gefährdet', 'wait']] } },
          { who: 'corecore', does: 'Das System vergleicht die Kartons in zwei Lagern mit der Bestellung.', screen: { title: 'Eilige Bestellung, 12 Kartons', rows: [['Ankunft des Lkw', 'Donnerstag', 'stop'], ['Lager Ankara', '4 Kartons, zu wenig', 'stop'], ['Lager Izmir', '16 Kartons, genug', 'ok']] } },
        ],
        choice: {
          title: 'Die Versandplanung wählt den Weg der Bestellung',
          options: [
            { label: 'Verschickt die Bestellung aus dem Lager Izmir', steps: [
              { who: 'Versandplanung', does: 'Die Versandplanung verschickt 12 Kartons aus Izmir. Im Lager Izmir bleiben 4 Kartons.', screen: { title: 'Eilige Bestellung, 12 Kartons', rows: [['Versand aus', 'Izmir', 'ok'], ['Rest in Izmir', '4 Kartons', 'plain'], ['Lieferung an die Kundin', 'Mittwoch', 'ok']] } },
              { who: 'Kundin', does: 'Die Kundin erhält die Kartons am zugesagten Tag.', screen: { title: 'Lieferung an die Kundin', rows: [['Zugesagter Tag', 'Mittwoch', 'plain'], ['Erhaltene Kartons', '12', 'ok'], ['Liefertag', 'Mittwoch', 'ok']] } },
            ] },
            { label: 'Wartet auf den verspäteten Lkw', steps: [
              { who: 'Versandplanung', does: 'Die Versandplanung lässt die Bestellung in Ankara. Die Kartons können erst am Donnerstag los.', screen: { title: 'Eilige Bestellung, 12 Kartons', rows: [['Versand aus', 'Ankara', 'wait'], ['Rest in Izmir', '16 Kartons', 'plain'], ['Lieferung an die Kundin', 'Freitag', 'stop']] } },
              { who: 'Kundin', does: 'Die Kundin erhält die Kartons zwei Tage zu spät. In Izmir steht die Ware ungenutzt.', screen: { title: 'Lieferung an die Kundin', rows: [['Zugesagter Tag', 'Mittwoch', 'plain'], ['Erhaltene Kartons', '12', 'ok'], ['Liefertag', 'Freitag, zwei Tage zu spät', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ware unterwegs', text: 'Der Bildschirm zeigt Abfahrtsort und Ankunft jedes Lkw. Auch ein neuer Ankunftstag steht dort.' },
        { title: 'Lager vergleichen', text: 'Die Versandplanung sieht die Ware jedes Lagers neben der bestellten Menge. Lager mit zu wenig Ware sind markiert.' },
        { title: 'Folgen einer Verspätung', text: 'Das System listet Bestellungen auf, die auf denselben Lkw warten. Auch wartende Aufträge der Fertigung stehen dort.' },
      ],
      limits: ['Das Produkt macht keinen Lkw schneller und kennt den Verkehr nicht. Den neuen Ankunftstag meldet der Transporteur.', 'Das Produkt verlegt keine Bestellung selbst in ein anderes Lager. Das entscheidet die Versandplanung.'],
    },
  },
  'workforce-management': {
    'tr-TR': {
      what: 'Bu ürün, kimin hangi gün ve hangi saatte çalışacağını planlamayı hedefliyor. Her çalışanın o hafta kaç saat çalıştığını da gösterecek.',
      who: [
        { role: 'Vardiya sorumlusu', gain: 'Boş vardiyaya kimin uygun olduğunu görür.' },
        { role: 'Çalışan', gain: 'Çalışma saatlerini telefonunda görür.' },
        { role: 'Mağaza müdürü', gain: 'Hangi akşam kaç kişinin çalışacağını bilir.' },
      ],
      before: ['Vardiya çizelgesi duvarda asılı duruyor.', 'Sorumlu boş vardiya için herkesi tek tek arıyor.', 'Haftalık saatler ay sonunda sayılıyor.'],
      after: ['Çalışan güncel çizelgeyi telefonunda görüyor.', 'Sorumlu uygun çalışanları listede görüyor.', 'Sistem haftalık saatleri her değişiklikte yeniden topluyor.'],
      flow: {
        title: 'Cuma akşamı vardiyasında bir kişi eksik',
        story: 'Bir çalışan hastalandı ve cuma akşamı gelemeyecek. Vardiya 16.00 ile 22.00 arasında, yani 6 saat. Şirkette haftalık sınır 40 saat.',
        steps: [
          { who: 'Vardiya sorumlusu', does: 'Sorumlu hastalanan çalışanı cuma vardiyasından çıkarır.', screen: { title: 'Cuma akşamı vardiyası', rows: [['Saat', '16.00 ile 22.00 arası', 'plain'], ['Çalışacak kişi', 'Boş', 'stop']] } },
          { who: 'corecore', does: 'Sistem cuma akşamı boş olan iki kişiyi haftalık saatleriyle gösterir.', screen: { title: 'Cuma akşamı boş olanlar', rows: [['Can', 'Bu hafta 30 saat', 'ok'], ['Ekin', 'Bu hafta 38 saat', 'wait'], ['Haftalık sınır', '40 saat', 'plain']] } },
        ],
        choice: {
          title: 'Vardiya sorumlusu boş vardiyayı doldurur',
          options: [
            { label: 'Can’a sorar ve onayını alır', steps: [
              { who: 'Can', does: 'Can telefonuna gelen soruyu okur ve vardiyayı kabul eder.', screen: { title: 'Can’a gelen soru', rows: [['Vardiya', 'Cuma, 6 saat', 'plain'], ['Can’ın yanıtı', 'Kabul etti', 'ok']] } },
              { who: 'corecore', does: 'Sistem çizelgeyi günceller. Can’ın haftası 36 saat olur ve sınırı aşmaz.', screen: { title: 'Cuma akşamı vardiyası', rows: [['Çalışacak kişi', 'Can', 'ok'], ['Haftalık toplam', '36 saat', 'ok'], ['Haftalık sınır', '40 saat', 'plain']] } },
            ] },
            { label: 'Sormadan Ekin’i yazar', steps: [
              { who: 'Vardiya sorumlusu', does: 'Sorumlu, saatlere bakmadan Ekin’i çizelgeye yazar. Ekin’e haber vermez.', screen: { title: 'Cuma akşamı vardiyası', rows: [['Çalışacak kişi', 'Ekin, onayı yok', 'stop'], ['Haftalık toplam', '44 saat', 'stop'], ['Haftalık sınır', '40 saat', 'plain']] } },
              { who: 'corecore', does: 'Sistem sınırın 4 saat aşıldığını gösterir. Sorumlu yeniden birini arar.', screen: { title: 'Çizelge uyarısı', rows: [['Ekin’in haftası', 'Sınırı 4 saat aşıyor', 'stop'], ['Yapılacak iş', 'Başka birini seçin', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Haftalık çizelge', text: 'Bütün vardiyalar tek çizelgede durur. Boş kalan vardiya ayrı işaretlenir.' },
        { title: 'Çalışma saati kaydı', text: 'Çalışan işe başladığı ve işten çıktığı saati kaydeder. Sistem bu saatleri haftalık toplar.' },
        { title: 'Vardiya değiştirme', text: 'İki çalışan vardiyalarını değiştirmek isteyebilir. Sorumlu onaydan önce ikisinin izinlerini ve saatlerini görür.' },
      ],
      limits: ['Ürün haftalık çalışma sınırını kendisi belirlemez. Sınırı şirketiniz yasalara göre yazar.', 'Ürün maaş hesaplamaz. Onaylanan saatleri bordro ekibiniz kullanır.'],
    },
    'en-GB': {
      what: 'This product is meant to plan who works on which day and at what time. It will also show how many hours each person has worked that week.',
      who: [
        { role: 'Shift manager', gain: 'Sees who can take an empty shift.' },
        { role: 'Employee', gain: 'Sees working hours on a phone.' },
        { role: 'Store manager', gain: 'Knows how many people will work each evening.' },
      ],
      before: ['The rota hangs on the wall.', 'The shift manager phones everyone to fill an empty shift.', 'Weekly hours are counted at the end of the month.'],
      after: ['Employees see the current rota on their phones.', 'The shift manager sees a list of people who are free.', 'The system adds up weekly hours after every change.'],
      flow: {
        title: 'One person is missing on Friday evening',
        story: 'An employee is ill and cannot work on Friday evening. The shift runs from 16:00 to 22:00, which is 6 hours. The company’s weekly limit is 40 hours.',
        steps: [
          { who: 'Shift manager', does: 'The shift manager takes the ill employee off the Friday shift.', screen: { title: 'Friday evening shift', rows: [['Time', 'From 16:00 to 22:00', 'plain'], ['Person working', 'Nobody', 'stop']] } },
          { who: 'corecore', does: 'The system shows two people who are free on Friday and their weekly hours.', screen: { title: 'Free on Friday evening', rows: [['Can', '30 hours this week', 'ok'], ['Ekin', '38 hours this week', 'wait'], ['Weekly limit', '40 hours', 'plain']] } },
        ],
        choice: {
          title: 'The shift manager fills the empty shift',
          options: [
            { label: 'Asks Can and waits for a yes', steps: [
              { who: 'Can', does: 'Can reads the question on the phone and accepts the shift.', screen: { title: 'Question to Can', rows: [['Shift', 'Friday, 6 hours', 'plain'], ['Can’s answer', 'Accepted', 'ok']] } },
              { who: 'corecore', does: 'The system updates the rota. Can’s week comes to 36 hours and stays within the limit.', screen: { title: 'Friday evening shift', rows: [['Person working', 'Can', 'ok'], ['Weekly total', '36 hours', 'ok'], ['Weekly limit', '40 hours', 'plain']] } },
            ] },
            { label: 'Enters Ekin without asking', steps: [
              { who: 'Shift manager', does: 'The shift manager enters Ekin without checking the hours. Nobody tells Ekin.', screen: { title: 'Friday evening shift', rows: [['Person working', 'Ekin, has not agreed', 'stop'], ['Weekly total', '44 hours', 'stop'], ['Weekly limit', '40 hours', 'plain']] } },
              { who: 'corecore', does: 'The system shows that the limit is exceeded by 4 hours. The manager must search again.', screen: { title: 'Rota warning', rows: [['Ekin’s week', '4 hours over the limit', 'stop'], ['Next task', 'Choose someone else', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Weekly rota', text: 'All shifts are in one rota. An empty shift is marked.' },
        { title: 'Record of working hours', text: 'Employees record when they start and finish work. The system adds up these hours for each week.' },
        { title: 'Swapping shifts', text: 'Two employees may want to swap shifts. Before approving, the manager sees leave and hours for both.' },
      ],
      limits: ['The product does not set the weekly limit itself. Your company enters the limit according to the law.', 'The product does not calculate pay. Your payroll team uses the approved hours.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll planen, wer an welchem Tag und zu welcher Uhrzeit arbeitet. Es soll auch die Arbeitsstunden jeder Person in der Woche zeigen.',
      who: [
        { role: 'Schichtleitung', gain: 'Sieht, wer eine offene Schicht übernehmen kann.' },
        { role: 'Mitarbeiterin oder Mitarbeiter', gain: 'Sieht die eigenen Arbeitszeiten auf dem Telefon.' },
        { role: 'Filialleitung', gain: 'Weiß, wie viele Personen an welchem Abend arbeiten.' },
      ],
      before: ['Der Schichtplan hängt an der Wand.', 'Die Schichtleitung ruft für eine offene Schicht alle einzeln an.', 'Die Wochenstunden werden erst am Monatsende gezählt.'],
      after: ['Das Team sieht den aktuellen Schichtplan auf dem Telefon.', 'Die Schichtleitung sieht freie Personen in einer Liste.', 'Das System zählt die Wochenstunden nach jeder Änderung neu.'],
      flow: {
        title: 'Am Freitagabend fehlt eine Person',
        story: 'Eine Person ist krank und fällt am Freitagabend aus. Die Schicht geht von 16:00 bis 22:00 Uhr, also 6 Stunden. Im Unternehmen gelten höchstens 40 Wochenstunden.',
        steps: [
          { who: 'Schichtleitung', does: 'Die Schichtleitung nimmt die kranke Person aus der Freitagsschicht.', screen: { title: 'Schicht am Freitagabend', rows: [['Uhrzeit', 'Von 16:00 bis 22:00 Uhr', 'plain'], ['Eingeteilte Person', 'Niemand', 'stop']] } },
          { who: 'corecore', does: 'Das System zeigt zwei freie Personen mit ihren Wochenstunden.', screen: { title: 'Am Freitagabend frei', rows: [['Can', 'Diese Woche 30 Stunden', 'ok'], ['Ekin', 'Diese Woche 38 Stunden', 'wait'], ['Wochengrenze', '40 Stunden', 'plain']] } },
        ],
        choice: {
          title: 'Die Schichtleitung besetzt die offene Schicht',
          options: [
            { label: 'Fragt Can und wartet auf die Zusage', steps: [
              { who: 'Can', does: 'Can liest die Anfrage auf dem Telefon und nimmt die Schicht an.', screen: { title: 'Anfrage an Can', rows: [['Schicht', 'Freitag, 6 Stunden', 'plain'], ['Cans Antwort', 'Angenommen', 'ok']] } },
              { who: 'corecore', does: 'Das System ändert den Schichtplan. Can kommt auf 36 Stunden und bleibt unter der Grenze.', screen: { title: 'Schicht am Freitagabend', rows: [['Eingeteilte Person', 'Can', 'ok'], ['Summe der Woche', '36 Stunden', 'ok'], ['Wochengrenze', '40 Stunden', 'plain']] } },
            ] },
            { label: 'Trägt Ekin ohne Rückfrage ein', steps: [
              { who: 'Schichtleitung', does: 'Die Schichtleitung trägt Ekin ein, ohne die Stunden zu prüfen. Ekin erfährt nichts davon.', screen: { title: 'Schicht am Freitagabend', rows: [['Eingeteilte Person', 'Ekin, ohne Zusage', 'stop'], ['Summe der Woche', '44 Stunden', 'stop'], ['Wochengrenze', '40 Stunden', 'plain']] } },
              { who: 'corecore', does: 'Das System zeigt, dass die Grenze um 4 Stunden überschritten ist. Die Suche beginnt von vorn.', screen: { title: 'Warnung im Schichtplan', rows: [['Ekins Woche', '4 Stunden über der Grenze', 'stop'], ['Nächste Aufgabe', 'Andere Person auswählen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Wochenplan', text: 'Alle Schichten stehen in einem Plan. Eine offene Schicht ist markiert.' },
        { title: 'Arbeitszeiten erfassen', text: 'Das Team hält Beginn und Ende der Arbeit fest. Das System zählt die Stunden jeder Woche zusammen.' },
        { title: 'Schichten tauschen', text: 'Zwei Personen möchten ihre Schichten tauschen. Die Schichtleitung sieht vorher Urlaub und Stunden von beiden.' },
      ],
      limits: ['Das Produkt legt die Wochengrenze nicht selbst fest. Ihr Unternehmen trägt sie nach den Gesetzen ein.', 'Das Produkt berechnet keinen Lohn. Ihre Lohnbuchhaltung verwendet die genehmigten Stunden.'],
    },
  },
};
