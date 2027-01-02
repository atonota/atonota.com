/** Format and rules: ./README.md */
export const design = {
  'desktop-publishing': {
    'tr-TR': {
      what: 'Bu ürün, katalog ve kitap gibi çok sayfalı işleri baskıya hazırlamayı hedefliyor. Editör metinleri, resimleri ve sayfa numaralarını aynı dosyada düzenleyecek.',
      who: [
        { role: 'Editör', gain: 'Yeni metin ekleyince hangi sayfaların değiştiğini görür.' },
        { role: 'Sayfa tasarımcısı', gain: 'Kutuya sığmayan yazıyı baskıdan önce bulur.' },
        { role: 'Baskı sorumlusu', gain: 'Matbaaya yalnız kontrol edilmiş dosyayı gönderir.' },
      ],
      before: ['Yeni ürün eklenince sonraki sayfalar elle kaydırılıyor.', 'İçindekiler sayfasında eski numaralar kalıyor.', 'Kesilen yazı ancak basılı katalogda fark ediliyor.'],
      after: ['Sonraki sayfalar yeni yerlerine birlikte kayıyor.', 'Sistem değişen sayfa numaralarını gösteriyor.', 'Sığmayan yazı, sayfa numarasıyla listede duruyor.'],
      flow: {
        title: 'Kataloğa son gün iki lamba ekleniyor',
        story: 'Ahmet bir mobilya kataloğunun editörü. Baskıdan bir gün önce kataloğa iki yeni lamba ekleniyor. Lambalar için 9. sayfaya yeni bir sayfa açılıyor.',
        steps: [
          { who: 'Ahmet', does: 'Ahmet lambaların resimlerini ve metinlerini yeni sayfaya yerleştirir.', screen: { title: 'Mobilya kataloğu', rows: [['Lambalar', '9. sayfa', 'ok'], ['Sandalyeler', '13. sayfaya kaydı', 'plain'], ['İçindekiler', 'Sandalyeler, 12', 'wait']] } },
          { who: 'corecore', does: 'Sistem baskı öncesi kontrolde iki sorunu sayfa numarasıyla gösterir.', screen: { title: 'Baskı öncesi kontrol', rows: [['9. sayfadaki metin', 'Son satır sığmıyor', 'stop'], ['İçindekiler', 'Eski numara var', 'stop'], ['Baskı dosyası', 'Hazır değil', 'wait']] } },
        ],
        choice: {
          title: 'Ahmet baskı dosyasını hazırlar',
          options: [
            { label: 'Önce iki sorunu düzeltir', steps: [
              { who: 'Ahmet', does: 'Ahmet lamba metnini kısaltır ve içindekiler sayfasını yeniler.', screen: { title: 'Baskı öncesi kontrol', rows: [['9. sayfadaki metin', 'Sığıyor', 'ok'], ['İçindekiler', 'Sandalyeler, 13', 'ok'], ['Baskı dosyası', 'Hazır', 'ok']] } },
              { who: 'Baskı sorumlusu', does: 'Baskı sorumlusu temiz kontrol listesini görür ve dosyayı matbaaya gönderir.', screen: { title: 'Matbaaya giden dosya', rows: [['Kontrol', 'Sorun yok', 'ok'], ['Dosya', 'Gönderildi', 'ok']] } },
            ] },
            { label: 'Dosyayı hemen matbaaya gönderir', steps: [
              { who: 'Ahmet', does: 'Ahmet kontrol listesini okumaz. Matbaa kataloğu bu haliyle basar.', screen: { title: 'Baskı öncesi kontrol', rows: [['9. sayfadaki metin', 'Son satır kesildi', 'stop'], ['İçindekiler', 'Sandalyeler, 12', 'stop'], ['Baskı dosyası', 'Gönderildi', 'stop']] } },
              { who: 'Okur', does: 'Okur sandalyeler için 12. sayfayı açar, ama orada başka ürünler görür.', screen: { title: 'Basılı katalog', rows: [['İçindekiler', 'Sandalyeler, 12', 'stop'], ['Sandalyelerin yeri', '13. sayfa', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kayan sayfalar', text: 'Araya sayfa girince sonraki bölümler birlikte kayar. Editör her bölümün yeni yerini listede görür.' },
        { title: 'İçindekiler sayfası', text: 'Sistem başlıkları ve sayfa numaralarını karşılaştırır. Uymayan satırı editöre gösterir.' },
        { title: 'Sığmayan yazı', text: 'Kutudan taşan yazı, sayfa numarasıyla listelenir. Editör satıra dokununca o sayfa açılır.' },
      ],
      limits: ['Ürün baskı yapmaz. Baskıyı, seçtiğiniz matbaa yapar.', 'Ürün metindeki bilginin doğru olduğunu bilemez. Fiyatları ve ölçüleri editör kontrol eder.'],
    },
    'en-GB': {
      what: 'This product is meant to prepare long documents, such as catalogues and books, for printing. The editor will arrange text, pictures and page numbers in the same file.',
      who: [
        { role: 'Editor', gain: 'Sees which pages change after adding new text.' },
        { role: 'Page designer', gain: 'Finds text that does not fit its box before printing.' },
        { role: 'Print manager', gain: 'Sends only a checked file to the printer.' },
      ],
      before: ['After a new product is added, the following pages are moved by hand.', 'Old numbers remain on the contents page.', 'Cut-off text is only noticed in the printed catalogue.'],
      after: ['The following pages move to their new places together.', 'The system shows the page numbers that changed.', 'Text that does not fit is listed with its page number.'],
      flow: {
        title: 'Two lamps join the catalogue on the last day',
        story: 'Ahmet edits a furniture catalogue. One day before printing, two new lamps are added. A new page 9 is inserted for the lamps.',
        steps: [
          { who: 'Ahmet', does: 'Ahmet places the pictures and texts of the lamps on the new page.', screen: { title: 'Furniture catalogue', rows: [['Lamps', 'Page 9', 'ok'], ['Chairs', 'Moved to page 13', 'plain'], ['Contents', 'Chairs, 12', 'wait']] } },
          { who: 'corecore', does: 'In the check before printing, the system shows two problems with their page numbers.', screen: { title: 'Check before printing', rows: [['Text on page 9', 'Last line does not fit', 'stop'], ['Contents', 'Has an old number', 'stop'], ['Print file', 'Not ready', 'wait']] } },
        ],
        choice: {
          title: 'Ahmet prepares the print file',
          options: [
            { label: 'First fixes the two problems', steps: [
              { who: 'Ahmet', does: 'Ahmet shortens the lamp text and updates the contents page.', screen: { title: 'Check before printing', rows: [['Text on page 9', 'Fits', 'ok'], ['Contents', 'Chairs, 13', 'ok'], ['Print file', 'Ready', 'ok']] } },
              { who: 'Print manager', does: 'The print manager sees a clean checklist and sends the file to the printer.', screen: { title: 'File for the printer', rows: [['Check', 'No problems', 'ok'], ['File', 'Sent', 'ok']] } },
            ] },
            { label: 'Sends the file to the printer straight away', steps: [
              { who: 'Ahmet', does: 'Ahmet does not read the checklist. The printer prints the catalogue as it is.', screen: { title: 'Check before printing', rows: [['Text on page 9', 'Last line cut off', 'stop'], ['Contents', 'Chairs, 12', 'stop'], ['Print file', 'Sent', 'stop']] } },
              { who: 'Reader', does: 'The reader opens page 12 to find chairs but sees other products there.', screen: { title: 'Printed catalogue', rows: [['Contents', 'Chairs, 12', 'stop'], ['Where the chairs are', 'Page 13', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Moving pages', text: 'When a page is inserted, the following sections move together. The editor sees the new place of each section in a list.' },
        { title: 'Contents page', text: 'The system compares headings with page numbers. It shows the editor any line that does not match.' },
        { title: 'Text that does not fit', text: 'Text that runs out of its box is listed with its page number. Selecting a line opens that page.' },
      ],
      limits: ['The product does not print. The printing company you choose does that.', 'The product cannot know whether the text is correct. The editor checks prices and sizes.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Arbeiten mit vielen Seiten, etwa Kataloge und Bücher, für den Druck vorbereiten. Die Redaktion soll Texte, Bilder und Seitenzahlen in derselben Datei bearbeiten.',
      who: [
        { role: 'Redaktion', gain: 'Sieht, welche Seiten sich durch neuen Text ändern.' },
        { role: 'Seitengestaltung', gain: 'Findet Text, der nicht in sein Feld passt, vor dem Druck.' },
        { role: 'Zuständige Person für den Druck', gain: 'Schickt nur eine geprüfte Datei an die Druckerei.' },
      ],
      before: ['Nach einem neuen Produkt werden die folgenden Seiten von Hand verschoben.', 'Im Inhaltsverzeichnis bleiben alte Zahlen stehen.', 'Abgeschnittener Text fällt erst im gedruckten Katalog auf.'],
      after: ['Die folgenden Seiten rücken gemeinsam an ihren neuen Platz.', 'Das System zeigt die geänderten Seitenzahlen.', 'Text ohne genug Platz steht mit Seitenzahl in einer Liste.'],
      flow: {
        title: 'Am letzten Tag kommen zwei Lampen in den Katalog',
        story: 'Ahmet betreut als Redakteur einen Möbelkatalog. Einen Tag vor dem Druck kommen zwei neue Lampen dazu. Für die Lampen wird eine neue Seite 9 eingefügt.',
        steps: [
          { who: 'Ahmet', does: 'Ahmet setzt die Bilder und Texte der Lampen auf die neue Seite.', screen: { title: 'Möbelkatalog', rows: [['Lampen', 'Seite 9', 'ok'], ['Stühle', 'Auf Seite 13 verschoben', 'plain'], ['Inhaltsverzeichnis', 'Stühle, 12', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt bei der Prüfung vor dem Druck zwei Probleme mit Seitenzahl.', screen: { title: 'Prüfung vor dem Druck', rows: [['Text auf Seite 9', 'Letzte Zeile passt nicht', 'stop'], ['Inhaltsverzeichnis', 'Enthält eine alte Zahl', 'stop'], ['Druckdatei', 'Nicht fertig', 'wait']] } },
        ],
        choice: {
          title: 'Ahmet bereitet die Druckdatei vor',
          options: [
            { label: 'Behebt zuerst die zwei Probleme', steps: [
              { who: 'Ahmet', does: 'Ahmet kürzt den Text zu den Lampen und aktualisiert das Inhaltsverzeichnis.', screen: { title: 'Prüfung vor dem Druck', rows: [['Text auf Seite 9', 'Passt', 'ok'], ['Inhaltsverzeichnis', 'Stühle, 13', 'ok'], ['Druckdatei', 'Fertig', 'ok']] } },
              { who: 'Zuständige Person für den Druck', does: 'Die zuständige Person sieht eine Prüfliste ohne Probleme und schickt die Datei an die Druckerei.', screen: { title: 'Datei für die Druckerei', rows: [['Prüfung', 'Keine Probleme', 'ok'], ['Datei', 'Verschickt', 'ok']] } },
            ] },
            { label: 'Schickt die Datei sofort an die Druckerei', steps: [
              { who: 'Ahmet', does: 'Ahmet liest die Prüfliste nicht. Die Druckerei druckt den Katalog so, wie er ist.', screen: { title: 'Prüfung vor dem Druck', rows: [['Text auf Seite 9', 'Letzte Zeile abgeschnitten', 'stop'], ['Inhaltsverzeichnis', 'Stühle, 12', 'stop'], ['Druckdatei', 'Verschickt', 'stop']] } },
              { who: 'Leserin', does: 'Die Leserin sucht auf Seite 12 Stühle, sieht dort aber andere Produkte.', screen: { title: 'Gedruckter Katalog', rows: [['Inhaltsverzeichnis', 'Stühle, 12', 'stop'], ['Platz der Stühle', 'Seite 13', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Seiten rücken mit', text: 'Kommt eine Seite dazu, rücken die folgenden Abschnitte gemeinsam weiter. Die Redaktion sieht ihren neuen Platz in einer Liste.' },
        { title: 'Inhaltsverzeichnis', text: 'Das System vergleicht Überschriften und Seitenzahlen. Es zeigt der Redaktion jede Zeile, die nicht stimmt.' },
        { title: 'Text ohne genug Platz', text: 'Text, der über sein Feld hinausläuft, steht mit Seitenzahl in einer Liste. Ein Klick öffnet die Seite.' },
      ],
      limits: ['Das Produkt druckt nicht. Das übernimmt die Druckerei Ihrer Wahl.', 'Das Produkt weiß nicht, ob der Text stimmt. Die Redaktion prüft Preise und Maße.'],
    },
  },
  'digital-assets': {
    'tr-TR': {
      what: 'Bu ürün, şirketin logolarını, fotoğraflarını ve videolarını tek arşivde toplamayı hedefliyor. Her dosyanın yanında nerede ve ne zamana kadar kullanılabileceği yazacak.',
      who: [
        { role: 'Marka sorumlusu', gain: 'Hangi dosyanın güncel olduğunu bir kez işaretler.' },
        { role: 'Mağaza müdürü', gain: 'Baskıya uygun logoyu başkasına sormadan bulur.' },
        { role: 'Reklam ajansı', gain: 'Yalnız kendisine açılan dosyaları görür.' },
      ],
      before: ['Logolar e-postalarda ve kişisel klasörlerde duruyor.', 'Mağaza eski logoyu yeni sanıp kullanıyor.', 'Fotoğrafın kullanım süresi bitince kimse fark etmiyor.'],
      after: ['Bütün görseller tek arşivde duruyor.', 'Eski logonun üstünde kullanılmaz işareti görünüyor.', 'Süresi biten fotoğraf listede uyarıyla görünüyor.'],
      flow: {
        title: 'Bir mağaza vitrini için logo istiyor',
        story: 'Şirket geçen yıl logosunu değiştirdi. İzmir mağazası vitrine 2 metrelik bir baskı yaptıracak. Mağaza müdürü, marka sorumlusu Elif’ten logoyu istiyor.',
        steps: [
          { who: 'Mağaza müdürü', does: 'Mağaza müdürü arşive kullanım yerini ve baskı boyunu yazar.', screen: { title: 'Mağazanın isteği', rows: [['Dosya', 'Şirket logosu', 'plain'], ['Kullanım yeri', 'Vitrin baskısı', 'ok'], ['Boy', '2 metre', 'ok']] } },
          { who: 'corecore', does: 'Sistem arşivdeki üç logoyu kullanım yerleriyle birlikte gösterir.', screen: { title: 'Logo arşivi', rows: [['Eski logo', 'Kullanılmaz', 'stop'], ['Yeni logo, internet', 'Küçük dosya', 'plain'], ['Yeni logo, baskı', 'Her boya uygun', 'ok'], ['Mağazaya giden', 'Seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Elif mağazaya dosya gönderir',
          options: [
            { label: 'Baskı için hazırlanan logoyu seçer', steps: [
              { who: 'Elif', does: 'Elif baskı dosyasını mağazayla paylaşır. Mağaza yalnız bu dosyayı indirir.', screen: { title: 'Logo arşivi', rows: [['Eski logo', 'Kullanılmaz', 'stop'], ['Yeni logo, internet', 'Küçük dosya', 'plain'], ['Yeni logo, baskı', 'Paylaşıldı', 'ok'], ['Mağazaya giden', 'Baskı dosyası', 'ok']] } },
              { who: 'Mağaza müdürü', does: 'Mağaza müdürü baskıyı vitrine asar. Logo büyük boyda da net görünür.', screen: { title: 'Mağazanın isteği', rows: [['Vitrin baskısı', 'Net', 'ok'], ['İstek', 'Kapandı', 'ok']] } },
            ] },
            { label: 'İnternet için hazırlanan logoyu seçer', steps: [
              { who: 'Elif', does: 'Elif listedeki kullanım yerini okumaz ve küçük dosyayı gönderir.', screen: { title: 'Logo arşivi', rows: [['Eski logo', 'Kullanılmaz', 'stop'], ['Yeni logo, internet', 'Paylaşıldı', 'stop'], ['Yeni logo, baskı', 'Her boya uygun', 'plain'], ['Mağazaya giden', 'Küçük dosya', 'stop']] } },
              { who: 'Mağaza müdürü', does: 'Küçük dosya büyüyünce logo bulanık çıkar. Mağaza baskıyı yeniden yaptırır.', screen: { title: 'Mağazanın isteği', rows: [['Vitrin baskısı', 'Bulanık', 'stop'], ['İstek', 'Baskı dosyasını bekliyor', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek görsel arşivi', text: 'Logo, fotoğraf ve video aynı arşivde durur. Ekip dosyayı adına, konusuna veya kullanım yerine göre arar.' },
        { title: 'Güncel dosya işareti', text: 'Marka sorumlusu güncel dosyayı onaylar. Eski dosya silinmez, ama kullanılmaz diye işaretlenir.' },
        { title: 'Kullanım süresi', text: 'Fotoğrafın ne zamana kadar kullanılabileceği yanında yazar. Süre bitince sistem fotoğrafın kullanıldığı yerleri listeler.' },
        { title: 'Ekibe göre paylaşım', text: 'Marka sorumlusu dosyayı seçtiği mağazaya veya ajansa açar. Diğer dosyalar onlara görünmez.' },
      ],
      limits: ['Ürün bir fotoğrafın kullanım hakkını satın almaz. Hakkı şirketiniz alır ve süresini yazar.', 'Ürün küçük bir resmi baskıya uygun hale getirmez.'],
    },
    'en-GB': {
      what: 'This product is meant to collect the company’s logos, photos and videos in one archive. Each file will state where it may be used and until when.',
      who: [
        { role: 'Brand manager', gain: 'Marks the current file once for everyone.' },
        { role: 'Shop manager', gain: 'Finds a logo fit for printing without asking anyone.' },
        { role: 'Advertising agency', gain: 'Sees only the files opened to the agency.' },
      ],
      before: ['Logos are in emails and personal folders.', 'A shop uses the old logo and thinks it is new.', 'Nobody notices when the right to use a photo ends.'],
      after: ['All pictures are in one archive.', 'The old logo carries a mark saying not to use it.', 'A photo with an expired right shows a warning in the list.'],
      flow: {
        title: 'A shop asks for a logo for its window',
        story: 'The company changed its logo last year. The shop in Izmir will have a 2 metre print made for its window. The shop manager asks brand manager Elif for the logo.',
        steps: [
          { who: 'Shop manager', does: 'The shop manager enters the place of use and the print size in the archive.', screen: { title: 'The shop’s request', rows: [['File', 'Company logo', 'plain'], ['Place of use', 'Window print', 'ok'], ['Size', '2 metres', 'ok']] } },
          { who: 'corecore', does: 'The system shows three logos from the archive with their places of use.', screen: { title: 'Logo archive', rows: [['Old logo', 'Do not use', 'stop'], ['New logo, internet', 'Small file', 'plain'], ['New logo, print', 'Fits every size', 'ok'], ['Sent to the shop', 'Not chosen', 'wait']] } },
        ],
        choice: {
          title: 'Elif sends a file to the shop',
          options: [
            { label: 'Chooses the logo made for printing', steps: [
              { who: 'Elif', does: 'Elif shares the print file with the shop. The shop downloads only this file.', screen: { title: 'Logo archive', rows: [['Old logo', 'Do not use', 'stop'], ['New logo, internet', 'Small file', 'plain'], ['New logo, print', 'Shared', 'ok'], ['Sent to the shop', 'Print file', 'ok']] } },
              { who: 'Shop manager', does: 'The shop manager hangs the print in the window. The logo is sharp at the large size.', screen: { title: 'The shop’s request', rows: [['Window print', 'Sharp', 'ok'], ['Request', 'Closed', 'ok']] } },
            ] },
            { label: 'Chooses the logo made for the internet', steps: [
              { who: 'Elif', does: 'Elif does not read the place of use and sends the small file.', screen: { title: 'Logo archive', rows: [['Old logo', 'Do not use', 'stop'], ['New logo, internet', 'Shared', 'stop'], ['New logo, print', 'Fits every size', 'plain'], ['Sent to the shop', 'Small file', 'stop']] } },
              { who: 'Shop manager', does: 'Enlarged from the small file, the logo is blurred. The shop has to print it again.', screen: { title: 'The shop’s request', rows: [['Window print', 'Blurred', 'stop'], ['Request', 'Waiting for the print file', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One archive for pictures', text: 'Logos, photos and videos are in the same archive. The team searches by name, subject or place of use.' },
        { title: 'Mark for the current file', text: 'The brand manager approves the current file. The old file is not deleted but is marked as not for use.' },
        { title: 'Right to use a photo', text: 'The last day for using a photo appears next to it. After that, the system lists where the photo is used.' },
        { title: 'Sharing by team', text: 'The brand manager opens a file to a chosen shop or agency. They do not see the other files.' },
      ],
      limits: ['The product does not buy the right to use a photo. Your company buys it and enters the last day.', 'The product does not make a small picture fit for printing.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Logos, Fotos und Videos des Unternehmens in einem Archiv sammeln. Bei jeder Datei soll stehen, wo und bis wann sie verwendet werden darf.',
      who: [
        { role: 'Markenverantwortliche', gain: 'Kennzeichnen die aktuelle Datei einmal für alle.' },
        { role: 'Filialleitung', gain: 'Findet ein Logo für den Druck, ohne jemanden zu fragen.' },
        { role: 'Werbeagentur', gain: 'Sieht nur die Dateien, die für sie geöffnet sind.' },
      ],
      before: ['Logos liegen in E-Mails und persönlichen Ordnern.', 'Eine Filiale verwendet das alte Logo und hält es für neu.', 'Niemand bemerkt, wann das Nutzungsrecht für ein Foto endet.'],
      after: ['Alle Bilder liegen in einem Archiv.', 'Das alte Logo trägt den Hinweis, es nicht zu verwenden.', 'Ein Foto mit abgelaufenem Recht trägt in der Liste eine Warnung.'],
      flow: {
        title: 'Eine Filiale braucht ein Logo für ihr Schaufenster',
        story: 'Das Unternehmen hat letztes Jahr sein Logo geändert. Die Filiale in Izmir lässt einen 2 Meter großen Druck für das Schaufenster machen. Die Filialleitung bittet Elif, die Markenverantwortliche, um das Logo.',
        steps: [
          { who: 'Filialleitung', does: 'Die Filialleitung trägt im Archiv den Verwendungsort und die Druckgröße ein.', screen: { title: 'Anfrage der Filiale', rows: [['Datei', 'Firmenlogo', 'plain'], ['Verwendungsort', 'Druck im Schaufenster', 'ok'], ['Größe', '2 Meter', 'ok']] } },
          { who: 'corecore', does: 'Das System zeigt drei Logos aus dem Archiv mit ihrem Verwendungsort.', screen: { title: 'Logoarchiv', rows: [['Altes Logo', 'Nicht verwenden', 'stop'], ['Neues Logo, Internet', 'Kleine Datei', 'plain'], ['Neues Logo, Druck', 'Passt für jede Größe', 'ok'], ['An die Filiale', 'Nicht gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Elif schickt der Filiale eine Datei',
          options: [
            { label: 'Wählt das Logo für den Druck', steps: [
              { who: 'Elif', does: 'Elif teilt die Druckdatei mit der Filiale. Die Filiale lädt nur diese Datei herunter.', screen: { title: 'Logoarchiv', rows: [['Altes Logo', 'Nicht verwenden', 'stop'], ['Neues Logo, Internet', 'Kleine Datei', 'plain'], ['Neues Logo, Druck', 'Geteilt', 'ok'], ['An die Filiale', 'Druckdatei', 'ok']] } },
              { who: 'Filialleitung', does: 'Die Filialleitung hängt den Druck ins Schaufenster. Das Logo ist auch groß scharf.', screen: { title: 'Anfrage der Filiale', rows: [['Druck im Schaufenster', 'Scharf', 'ok'], ['Anfrage', 'Geschlossen', 'ok']] } },
            ] },
            { label: 'Wählt das Logo für das Internet', steps: [
              { who: 'Elif', does: 'Elif liest den Verwendungsort nicht und schickt die kleine Datei.', screen: { title: 'Logoarchiv', rows: [['Altes Logo', 'Nicht verwenden', 'stop'], ['Neues Logo, Internet', 'Geteilt', 'stop'], ['Neues Logo, Druck', 'Passt für jede Größe', 'plain'], ['An die Filiale', 'Kleine Datei', 'stop']] } },
              { who: 'Filialleitung', does: 'Aus der kleinen Datei wird ein unscharfes großes Logo. Die Filiale muss neu drucken lassen.', screen: { title: 'Anfrage der Filiale', rows: [['Druck im Schaufenster', 'Unscharf', 'stop'], ['Anfrage', 'Wartet auf die Druckdatei', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Archiv für Bilder', text: 'Logos, Fotos und Videos liegen im selben Archiv. Das Team sucht nach Name, Thema oder Verwendungsort.' },
        { title: 'Kennzeichen für die aktuelle Datei', text: 'Markenverantwortliche geben die aktuelle Datei frei. Die alte Datei bleibt erhalten, ist aber als nicht verwendbar gekennzeichnet.' },
        { title: 'Nutzungsrecht', text: 'Neben einem Foto steht der letzte Nutzungstag. Danach listet das System auf, wo das Foto verwendet wird.' },
        { title: 'Teilen nach Team', text: 'Markenverantwortliche öffnen eine Datei für eine Filiale oder Agentur. Andere Dateien bleiben dort unsichtbar.' },
      ],
      limits: ['Das Produkt kauft kein Nutzungsrecht für Fotos. Ihr Unternehmen kauft es und trägt den letzten Tag ein.', 'Das Produkt macht ein kleines Bild nicht druckfähig.'],
    },
  },
  'graphic-design': {
    'tr-TR': {
      what: 'Bu ürün, afiş ve reklam görsellerini düzenlemeyi hedefliyor. Tasarımcı aynı görselin telefon, internet ve baskı boylarını yan yana hazırlayacak.',
      who: [
        { role: 'Grafik tasarımcı', gain: 'Bir görselin bütün boylarını aynı anda görür.' },
        { role: 'Pazarlama sorumlusu', gain: 'Yazısı kesilen görseli yayından önce fark eder.' },
        { role: 'Çevirmen', gain: 'Uzun çevirinin görsele sığıp sığmadığını görür.' },
      ],
      before: ['Tasarımcı her boy için ayrı dosya açıyor.', 'Telefonda ürün adının sonu kesiliyor.', 'Logo bir görselde kenara yapışık kalıyor.'],
      after: ['Bütün boylar aynı çalışma ekranında duruyor.', 'Kesilen yazı, görselin üstünde işaretleniyor.', 'Logonun kenara uzaklığı her boyda ölçülüyor.'],
      flow: {
        title: 'Kare afiş telefon ekranına uyarlanıyor',
        story: 'Tasarımcı Defne, “Limonlu Soda” için kare bir afiş hazırladı. Aynı afiş telefonda dikey gösterilecek. Dikey ekran kare afişten daha dar.',
        steps: [
          { who: 'Defne', does: 'Defne kare afişi açar ve dikey telefon boyunu ekler.', screen: { title: 'Limonlu Soda afişi', rows: [['Kare afiş', 'Hazır', 'ok'], ['Telefon afişi', 'Yeni eklendi', 'wait'], ['Ürün adı', 'Kontrol edilmedi', 'plain']] } },
          { who: 'corecore', does: 'Sistem telefon boyunda dışarıda kalan yazıyı gösterir.', screen: { title: 'Limonlu Soda afişi', rows: [['Kare afiş', 'Hazır', 'ok'], ['Telefon afişi', 'Yazı sığmıyor', 'stop'], ['Ürün adı', '“Limonlu So” görünüyor', 'stop'], ['Logo', 'Kenara çok yakın', 'wait']] } },
        ],
        choice: {
          title: 'Defne telefon afişini hazırlar',
          options: [
            { label: 'Yazıyı ve fotoğrafı yeniden yerleştirir', steps: [
              { who: 'Defne', does: 'Defne ürün adını iki satıra böler. Fotoğrafı şişe ortada kalacak biçimde keser.', screen: { title: 'Limonlu Soda afişi', rows: [['Kare afiş', 'Aynı kaldı', 'ok'], ['Telefon afişi', 'Hazır', 'ok'], ['Ürün adı', '“Limonlu Soda” görünüyor', 'ok'], ['Logo', 'Kenardan uzak', 'ok']] } },
              { who: 'Pazarlama sorumlusu', does: 'Pazarlama sorumlusu iki boyu yan yana görür ve ikisini de onaylar.', screen: { title: 'Afiş onayı', rows: [['Kare afiş', 'Onaylandı', 'ok'], ['Telefon afişi', 'Onaylandı', 'ok']] } },
            ] },
            { label: 'Kare afişin yanlarını keser', steps: [
              { who: 'Defne', does: 'Defne afişi dar ekrana sığdırmak için iki yanından keser.', screen: { title: 'Limonlu Soda afişi', rows: [['Kare afiş', 'Aynı kaldı', 'ok'], ['Telefon afişi', 'Yanlar kesildi', 'stop'], ['Ürün adı', '“Limonlu So” görünüyor', 'stop'], ['Logo', 'Yarısı kesildi', 'stop']] } },
              { who: 'Pazarlama sorumlusu', does: 'Pazarlama sorumlusu ürün adını okuyamaz ve afişi geri gönderir.', screen: { title: 'Afiş onayı', rows: [['Kare afiş', 'Onaylandı', 'ok'], ['Telefon afişi', 'Geri gönderildi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bir görsel, birçok boy', text: 'Kare, dikey ve yatay boylar yan yana durur. Tasarımcı her boyu ayrı düzenleyebilir.' },
        { title: 'Kesilen yazı uyarısı', text: 'Yazı görselin dışına taşarsa sistem o yeri işaretler. Tasarımcı yazıyı böler veya kısaltır.' },
        { title: 'Çeviriyle deneme', text: 'Tasarımcı başlığın başka dildeki halini aynı görselde dener. Uzun başlığın yeni satıra geçişini görür.' },
      ],
      limits: ['Ürün tasarımın güzel olup olmadığına karar vermez. Onayı ekibiniz verir.', 'Ürün, kullandığınız fotoğrafın iznini sizin yerinize almaz.'],
    },
    'en-GB': {
      what: 'This product is meant to edit posters and advertising pictures. Designers will prepare the phone, internet and print sizes of one picture side by side.',
      who: [
        { role: 'Graphic designer', gain: 'Sees all sizes of a picture at the same time.' },
        { role: 'Marketing manager', gain: 'Notices a picture with cut-off text before it is published.' },
        { role: 'Translator', gain: 'Sees whether a long translation fits the picture.' },
      ],
      before: ['The designer opens a separate file for each size.', 'The end of the product name is cut off on a phone.', 'In one picture the logo touches the edge.'],
      after: ['All sizes are on the same work screen.', 'Cut-off text is marked on the picture.', 'The distance from logo to edge is measured in every size.'],
      flow: {
        title: 'A square poster is adapted for a phone screen',
        story: 'Designer Defne made a square poster for “Lemon Soda”. The same poster will appear upright on phones. The upright screen is narrower than the square poster.',
        steps: [
          { who: 'Defne', does: 'Defne opens the square poster and adds the upright phone size.', screen: { title: 'Lemon Soda poster', rows: [['Square poster', 'Ready', 'ok'], ['Phone poster', 'Just added', 'wait'], ['Product name', 'Not checked', 'plain']] } },
          { who: 'corecore', does: 'The system shows the text that falls outside the phone size.', screen: { title: 'Lemon Soda poster', rows: [['Square poster', 'Ready', 'ok'], ['Phone poster', 'Text does not fit', 'stop'], ['Product name', 'Reads “Lemon So”', 'stop'], ['Logo', 'Too close to the edge', 'wait']] } },
        ],
        choice: {
          title: 'Defne prepares the phone poster',
          options: [
            { label: 'Rearranges the text and the photo', steps: [
              { who: 'Defne', does: 'Defne splits the product name into two lines. She crops the photo with the bottle in the middle.', screen: { title: 'Lemon Soda poster', rows: [['Square poster', 'Unchanged', 'ok'], ['Phone poster', 'Ready', 'ok'], ['Product name', 'Reads “Lemon Soda”', 'ok'], ['Logo', 'Clear of the edge', 'ok']] } },
              { who: 'Marketing manager', does: 'The marketing manager sees both sizes side by side and approves them.', screen: { title: 'Poster approval', rows: [['Square poster', 'Approved', 'ok'], ['Phone poster', 'Approved', 'ok']] } },
            ] },
            { label: 'Cuts off the sides of the square poster', steps: [
              { who: 'Defne', does: 'Defne cuts both sides off the poster to fit the narrow screen.', screen: { title: 'Lemon Soda poster', rows: [['Square poster', 'Unchanged', 'ok'], ['Phone poster', 'Sides cut off', 'stop'], ['Product name', 'Reads “Lemon So”', 'stop'], ['Logo', 'Half cut off', 'stop']] } },
              { who: 'Marketing manager', does: 'The marketing manager cannot read the product name and sends the poster back.', screen: { title: 'Poster approval', rows: [['Square poster', 'Approved', 'ok'], ['Phone poster', 'Sent back', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One picture, many sizes', text: 'Square, upright and wide sizes are side by side. The designer can edit each size separately.' },
        { title: 'Warning for cut-off text', text: 'If text runs outside the picture, the system marks the place. The designer splits or shortens the text.' },
        { title: 'Trying a translation', text: 'The designer tries the headline in another language on the same picture. A long headline shows where it wraps.' },
      ],
      limits: ['The product does not decide whether a design is beautiful. Your team approves it.', 'The product does not obtain permission for the photos you use.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Plakate und Werbebilder bearbeitet werden. Das Designteam soll ein Bild nebeneinander für Telefon, Internet und Druck vorbereiten.',
      who: [
        { role: 'Grafikdesign', gain: 'Sieht alle Größen eines Bildes gleichzeitig.' },
        { role: 'Marketing', gain: 'Bemerkt abgeschnittenen Text im Bild vor der Veröffentlichung.' },
        { role: 'Übersetzung', gain: 'Sieht, ob eine lange Übersetzung ins Bild passt.' },
      ],
      before: ['Das Design öffnet für jede Größe eine eigene Datei.', 'Auf dem Telefon fehlt das Ende des Produktnamens.', 'Auf einem Bild klebt das Logo am Rand.'],
      after: ['Alle Größen stehen auf demselben Arbeitsbildschirm.', 'Abgeschnittener Text ist im Bild markiert.', 'Der Abstand vom Logo zum Rand wird in jeder Größe gemessen.'],
      flow: {
        title: 'Ein quadratisches Plakat wird an das Telefon angepasst',
        story: 'Designerin Defne hat ein quadratisches Plakat für „Zitronensoda“ gestaltet. Auf Telefonen soll dasselbe Plakat im Hochformat erscheinen. Das Hochformat ist schmaler als das quadratische Plakat.',
        steps: [
          { who: 'Defne', does: 'Defne öffnet das quadratische Plakat und fügt das Hochformat für Telefone hinzu.', screen: { title: 'Plakat für Zitronensoda', rows: [['Quadratisches Plakat', 'Fertig', 'ok'], ['Plakat für Telefone', 'Neu hinzugefügt', 'wait'], ['Produktname', 'Nicht geprüft', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt den Text, der im Telefonformat außerhalb liegt.', screen: { title: 'Plakat für Zitronensoda', rows: [['Quadratisches Plakat', 'Fertig', 'ok'], ['Plakat für Telefone', 'Text passt nicht', 'stop'], ['Produktname', 'Lautet „Zitronenso“', 'stop'], ['Logo', 'Zu nah am Rand', 'wait']] } },
        ],
        choice: {
          title: 'Defne bereitet das Plakat für Telefone vor',
          options: [
            { label: 'Ordnet Text und Foto neu an', steps: [
              { who: 'Defne', does: 'Defne teilt den Produktnamen auf zwei Zeilen auf. Im neuen Fotoausschnitt steht die Flasche in der Mitte.', screen: { title: 'Plakat für Zitronensoda', rows: [['Quadratisches Plakat', 'Unverändert', 'ok'], ['Plakat für Telefone', 'Fertig', 'ok'], ['Produktname', 'Lautet „Zitronensoda“', 'ok'], ['Logo', 'Mit Abstand zum Rand', 'ok']] } },
              { who: 'Marketing', does: 'Das Marketing sieht beide Größen nebeneinander und gibt sie frei.', screen: { title: 'Freigabe der Plakate', rows: [['Quadratisches Plakat', 'Freigegeben', 'ok'], ['Plakat für Telefone', 'Freigegeben', 'ok']] } },
            ] },
            { label: 'Schneidet die Seiten des quadratischen Plakats ab', steps: [
              { who: 'Defne', does: 'Defne schneidet das Plakat für den schmalen Bildschirm an beiden Seiten ab.', screen: { title: 'Plakat für Zitronensoda', rows: [['Quadratisches Plakat', 'Unverändert', 'ok'], ['Plakat für Telefone', 'Seiten abgeschnitten', 'stop'], ['Produktname', 'Lautet „Zitronenso“', 'stop'], ['Logo', 'Zur Hälfte abgeschnitten', 'stop']] } },
              { who: 'Marketing', does: 'Das Marketing kann den Produktnamen nicht lesen und schickt das Plakat zurück.', screen: { title: 'Freigabe der Plakate', rows: [['Quadratisches Plakat', 'Freigegeben', 'ok'], ['Plakat für Telefone', 'Zurückgeschickt', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Bild, viele Größen', text: 'Quadrat, Hochformat und Querformat stehen nebeneinander. Jede Größe lässt sich einzeln bearbeiten.' },
        { title: 'Warnung bei abgeschnittenem Text', text: 'Läuft Text aus dem Bild hinaus, markiert das System die Stelle. Das Design teilt oder kürzt den Text.' },
        { title: 'Übersetzung ausprobieren', text: 'Das Design probiert die Überschrift in einer anderen Sprache im selben Bild aus. Eine lange Überschrift zeigt ihren Zeilenumbruch.' },
      ],
      limits: ['Das Produkt entscheidet nicht, ob ein Entwurf schön ist. Die Freigabe erteilt Ihr Team.', 'Das Produkt holt keine Erlaubnis für Ihre Fotos ein.'],
    },
  },
  'web-content': {
    'tr-TR': {
      what: 'Bu ürün, internet sitesindeki yazı ve resimleri yazılım bilmeden değiştirmeyi hedefliyor. Editör değişikliği önce kendisi görecek, sonra seçtiği saatte yayımlayacak.',
      who: [
        { role: 'Editör', gain: 'Sayfayı yayımlamadan önce ziyaretçinin göreceği haliyle okur.' },
        { role: 'Yayın sorumlusu', gain: 'Hangi sayfanın ne zaman yayına gireceğini bilir.' },
        { role: 'Çevirmen', gain: 'Çevirisi eskiyen bölümü hemen görür.' },
      ],
      before: ['Editör küçük bir tarih için yazılımcıyı bekliyor.', 'Sayfa, duyurudan önce veya sonra değişiyor.', 'Çevrilmiş sayfada eski bilgi kalıyor.'],
      after: ['Editör tarihi kendisi değiştiriyor.', 'Sayfa, seçilen saatte kendiliğinden yenileniyor.', 'Sistem, yenilenmesi gereken çeviriyi listeliyor.'],
      flow: {
        title: 'Bir müze serginin açılışını erteliyor',
        story: 'Bir müze, açılışı 5 Mayıs’tan 12 Mayıs’a erteledi. Müze bu haberi cuma günü saat 10.00’da duyuracak. Editör Lale sergi sayfasını değiştiriyor.',
        steps: [
          { who: 'Lale', does: 'Lale yeni tarihi yazar ve sayfayı yalnız kendi ekranında açar.', screen: { title: 'Sergi sayfası', rows: [['Yayındaki tarih', '5 Mayıs', 'plain'], ['Yeni tarih', '12 Mayıs', 'wait'], ['Yayın zamanı', 'Seçilmedi', 'wait']] } },
          { who: 'corecore', does: 'Sistem aynı tarihin İngilizce sayfada da eski kaldığını gösterir. Lale o sayfayı da düzeltir.', screen: { title: 'Sergi sayfası', rows: [['Yayındaki tarih', '5 Mayıs', 'plain'], ['Yeni tarih', '12 Mayıs', 'ok'], ['İngilizce sayfa', 'Yeni tarih yazıldı', 'ok'], ['Yayın zamanı', 'Seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Lale yayın zamanını seçer',
          options: [
            { label: 'Sayfayı duyuru saatine ayarlar', steps: [
              { who: 'Lale', does: 'Lale cuma 10.00’u seçer. Yayın sorumlusu sayfayı okur ve onaylar.', screen: { title: 'Sergi sayfası', rows: [['Yayındaki tarih', '5 Mayıs', 'plain'], ['Yeni tarih', '12 Mayıs', 'ok'], ['İngilizce sayfa', 'Hazır', 'ok'], ['Yayın zamanı', 'Cuma 10.00', 'ok']] } },
              { who: 'Ziyaretçi', does: 'Ziyaretçi duyuruyu okur ve siteye girer. Sitede de aynı tarihi görür.', screen: { title: 'Müzenin sitesi', rows: [['Duyuru', '12 Mayıs', 'ok'], ['Sergi sayfası', '12 Mayıs', 'ok']] } },
            ] },
            { label: 'Sayfayı hemen yayımlar', steps: [
              { who: 'Lale', does: 'Lale çarşamba günü yayımlar. Duyuru henüz yapılmamıştır.', screen: { title: 'Sergi sayfası', rows: [['Yayındaki tarih', '12 Mayıs', 'stop'], ['Yeni tarih', '12 Mayıs', 'plain'], ['İngilizce sayfa', 'Yayında', 'plain'], ['Yayın zamanı', 'Duyurudan iki gün önce', 'stop']] } },
              { who: 'Ziyaretçi', does: 'Biletli ziyaretçi haberi olmadan yeni tarihi görür ve müzeyi arar.', screen: { title: 'Müzenin sitesi', rows: [['Duyuru', 'Henüz yok', 'stop'], ['Sergi sayfası', '12 Mayıs', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Yayından önce görme', text: 'Editör sayfayı ziyaretçinin göreceği haliyle açar. Yayımlanana kadar değişikliği yalnız ekip görür.' },
        { title: 'Yayın saati', text: 'Editör sayfanın gününü ve saatini seçer. Sayfa o saatte yenilenir.' },
        { title: 'Çeviri kontrolü', text: 'Asıl sayfa değişince sistem eski kalan çeviriyi gösterir. Çevirmen yalnız değişen bölüme bakar.' },
        { title: 'Yazma ve yayımlama ayrı', text: 'Bir kişi metni yazar, başka bir kişi yayımlar. Şirket bu izinleri kişilere ayrı verir.' },
      ],
      limits: ['Ürün yazdığınız bilginin doğruluğunu bilemez. Metni ekibiniz kontrol eder.', 'Ürün basın duyurusunu sizin yerinize göndermez. Yalnız internet sitesini değiştirir.'],
    },
    'en-GB': {
      what: 'This product is meant to let people change website text and pictures without programming. Editors will see the change first and then publish it at a chosen time.',
      who: [
        { role: 'Editor', gain: 'Reads the page as visitors will see it before publishing.' },
        { role: 'Publishing manager', gain: 'Knows which page goes live and when.' },
        { role: 'Translator', gain: 'Sees at once which translated section is out of date.' },
      ],
      before: ['The editor waits for a programmer to change a date.', 'The page changes before or after the announcement.', 'Old information stays on the translated page.'],
      after: ['The editor changes the date without help.', 'The page updates by itself at the chosen time.', 'The system lists the translation that needs an update.'],
      flow: {
        title: 'A museum postpones the opening of an exhibition',
        story: 'A museum moved an opening from 5 May to 12 May. It will announce this on Friday at 10:00. Editor Lale is changing the exhibition page.',
        steps: [
          { who: 'Lale', does: 'Lale enters the new date and opens the page on her own screen only.', screen: { title: 'Exhibition page', rows: [['Date on the site', '5 May', 'plain'], ['New date', '12 May', 'wait'], ['Publishing time', 'Not chosen', 'wait']] } },
          { who: 'corecore', does: 'The system shows that the English page still has the old date. Lale corrects that page too.', screen: { title: 'Exhibition page', rows: [['Date on the site', '5 May', 'plain'], ['New date', '12 May', 'ok'], ['English page', 'New date entered', 'ok'], ['Publishing time', 'Not chosen', 'wait']] } },
        ],
        choice: {
          title: 'Lale chooses the publishing time',
          options: [
            { label: 'Sets the page to the time of the announcement', steps: [
              { who: 'Lale', does: 'Lale chooses Friday at 10:00. The publishing manager reads and approves the page.', screen: { title: 'Exhibition page', rows: [['Date on the site', '5 May', 'plain'], ['New date', '12 May', 'ok'], ['English page', 'Ready', 'ok'], ['Publishing time', 'Friday 10:00', 'ok']] } },
              { who: 'Visitor', does: 'A visitor reads the announcement and opens the site. The site shows the same date.', screen: { title: 'The museum’s site', rows: [['Announcement', '12 May', 'ok'], ['Exhibition page', '12 May', 'ok']] } },
            ] },
            { label: 'Publishes the page straight away', steps: [
              { who: 'Lale', does: 'Lale publishes on Wednesday. The museum has not made the announcement yet.', screen: { title: 'Exhibition page', rows: [['Date on the site', '12 May', 'stop'], ['New date', '12 May', 'plain'], ['English page', 'Live', 'plain'], ['Publishing time', 'Two days before the announcement', 'stop']] } },
              { who: 'Visitor', does: 'A visitor with a ticket sees the new date without warning and phones the museum.', screen: { title: 'The museum’s site', rows: [['Announcement', 'None yet', 'stop'], ['Exhibition page', '12 May', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Seeing a page before publishing', text: 'The editor opens the page as visitors will see it. Until publication, only the team sees the change.' },
        { title: 'Publishing time', text: 'The editor chooses the day and time for the page. The page updates at that time.' },
        { title: 'Translation check', text: 'When the original page changes, the system shows the outdated translation. The translator looks only at the changed section.' },
        { title: 'Writing and publishing kept apart', text: 'One person writes the text and another publishes it. The company gives these permissions separately.' },
      ],
      limits: ['The product cannot know whether your information is correct. Your team checks the text.', 'The product does not send the press announcement for you. It only changes the website.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen sich Texte und Bilder einer Website ohne Programmieren ändern lassen. Die Redaktion soll die Änderung zuerst sehen und dann zur gewählten Zeit veröffentlichen.',
      who: [
        { role: 'Redaktion', gain: 'Liest die Seite vor der Veröffentlichung so, wie Gäste sie sehen.' },
        { role: 'Zuständige Person für Veröffentlichungen', gain: 'Weiß, welche Seite wann online geht.' },
        { role: 'Übersetzung', gain: 'Sieht sofort, welcher übersetzte Abschnitt veraltet ist.' },
      ],
      before: ['Die Redaktion wartet für ein kleines Datum auf die Programmierung.', 'Die Seite ändert sich vor oder nach der Ankündigung.', 'Auf der übersetzten Seite bleiben alte Angaben stehen.'],
      after: ['Die Redaktion ändert das Datum selbst.', 'Die Seite erneuert sich zur gewählten Zeit von selbst.', 'Das System listet die Übersetzung auf, die zu erneuern ist.'],
      flow: {
        title: 'Ein Museum verschiebt die Eröffnung einer Ausstellung',
        story: 'Ein Museum hat eine Eröffnung vom 5. Mai auf den 12. Mai verschoben. Es kündigt das am Freitag um 10:00 Uhr an. Redakteurin Lale ändert die Seite der Ausstellung.',
        steps: [
          { who: 'Lale', does: 'Lale trägt das neue Datum ein und öffnet die Seite nur auf ihrem Bildschirm.', screen: { title: 'Seite der Ausstellung', rows: [['Datum auf der Website', '5. Mai', 'plain'], ['Neues Datum', '12. Mai', 'wait'], ['Veröffentlichung', 'Nicht gewählt', 'wait']] } },
          { who: 'corecore', does: 'Das System zeigt, dass die englische Seite noch das alte Datum hat. Lale ändert auch diese Seite.', screen: { title: 'Seite der Ausstellung', rows: [['Datum auf der Website', '5. Mai', 'plain'], ['Neues Datum', '12. Mai', 'ok'], ['Englische Seite', 'Neues Datum eingetragen', 'ok'], ['Veröffentlichung', 'Nicht gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Lale wählt die Zeit der Veröffentlichung',
          options: [
            { label: 'Stellt die Seite auf die Zeit der Ankündigung ein', steps: [
              { who: 'Lale', does: 'Lale wählt Freitag um 10:00 Uhr. Die zuständige Person liest die Seite und gibt sie frei.', screen: { title: 'Seite der Ausstellung', rows: [['Datum auf der Website', '5. Mai', 'plain'], ['Neues Datum', '12. Mai', 'ok'], ['Englische Seite', 'Fertig', 'ok'], ['Veröffentlichung', 'Freitag 10:00 Uhr', 'ok']] } },
              { who: 'Gast', does: 'Ein Gast liest die Ankündigung und öffnet die Website. Dort steht dasselbe Datum.', screen: { title: 'Website des Museums', rows: [['Ankündigung', '12. Mai', 'ok'], ['Seite der Ausstellung', '12. Mai', 'ok']] } },
            ] },
            { label: 'Veröffentlicht die Seite sofort', steps: [
              { who: 'Lale', does: 'Lale veröffentlicht am Mittwoch. Das Museum hat die Verschiebung noch nicht angekündigt.', screen: { title: 'Seite der Ausstellung', rows: [['Datum auf der Website', '12. Mai', 'stop'], ['Neues Datum', '12. Mai', 'plain'], ['Englische Seite', 'Online', 'plain'], ['Veröffentlichung', 'Zwei Tage vor der Ankündigung', 'stop']] } },
              { who: 'Gast', does: 'Ein Gast mit Eintrittskarte sieht unerwartet das neue Datum und ruft das Museum an.', screen: { title: 'Website des Museums', rows: [['Ankündigung', 'Noch keine', 'stop'], ['Seite der Ausstellung', '12. Mai', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ansicht vor der Veröffentlichung', text: 'Die Redaktion öffnet die Seite so, wie Gäste sie sehen werden. Bis dahin sieht nur das Team die Änderung.' },
        { title: 'Zeit der Veröffentlichung', text: 'Die Redaktion wählt Tag und Uhrzeit für die Seite. Zu dieser Zeit erneuert sich die Seite.' },
        { title: 'Prüfung der Übersetzung', text: 'Ändert sich die Originalseite, zeigt das System die veraltete Übersetzung. Die Übersetzung prüft nur den geänderten Abschnitt.' },
        { title: 'Schreiben und Veröffentlichen getrennt', text: 'Eine Person schreibt den Text, eine andere veröffentlicht ihn. Das Unternehmen vergibt diese Rechte einzeln.' },
      ],
      limits: ['Das Produkt weiß nicht, ob Ihre Angaben stimmen. Ihr Team prüft den Text.', 'Das Produkt verschickt keine Pressemitteilung für Sie. Es ändert nur die Website.'],
    },
  },
  whiteboards: {
    'tr-TR': {
      what: 'Bu ürün, ekibin aynı anda not yazıp çizim yapabildiği ortak bir ekran olmayı hedefliyor. Ekip fikirleri bu ekranda toplayacak, gruplayacak ve oylayacak.',
      who: [
        { role: 'Toplantıyı yöneten kişi', gain: 'Herkesin fikrini aynı ekranda toplar.' },
        { role: 'Ekip üyesi', gain: 'Uzaktan katılsa da kendi notunu yazar.' },
        { role: 'Toplantıya gelemeyen kişi', gain: 'Kararın hangi nottan çıktığını sonradan görür.' },
      ],
      before: ['Kâğıt notlar toplantıdan sonra kayboluyor.', 'Uzaktan katılan kişi duvardaki notları göremiyor.', 'Aynı fikir iki kez yazılıyor ve oylar bölünüyor.'],
      after: ['Notlar toplantıdan sonra da ekranda kalıyor.', 'Herkes aynı ekrana kendi cihazından yazıyor.', 'Ekip aynı fikirleri oylamadan önce gruplayabiliyor.'],
      flow: {
        title: 'On kişi iade işini kısaltmak için toplanıyor',
        story: 'Bir mağazada geri gelen paketler geç işleniyor. Canan 10 kişilik ekibi ortak ekranda topluyor. Herkesin bir oyu var.',
        steps: [
          { who: 'Ekip', does: 'Ekip iade işinin adımlarını çizer ve fikirlerini not olarak yazar.', screen: { title: 'İade toplantısı', rows: [['Birinci not', 'Paketi bir kez kontrol edelim', 'plain'], ['İkinci not', 'İkinci kontrolü kaldıralım', 'plain'], ['Üçüncü not', 'Daha büyük masa alalım', 'plain']] } },
          { who: 'corecore', does: 'Sistem notları yazan kişilerin adıyla gösterir. Oylama henüz başlamadı.', screen: { title: 'İade toplantısı', rows: [['Birinci not', 'Paketi bir kez kontrol edelim', 'plain'], ['İkinci not', 'İkinci kontrolü kaldıralım', 'plain'], ['Üçüncü not', 'Daha büyük masa alalım', 'plain'], ['Oylama', 'Başlamadı', 'wait']] } },
        ],
        choice: {
          title: 'Canan oylamayı hazırlar',
          options: [
            { label: 'Aynı anlama gelen notları gruplar', steps: [
              { who: 'Canan', does: 'Canan ilk iki notu “Tek kontrol” adıyla bir araya getirir. Ekip sonra oy verir.', screen: { title: 'İade toplantısı', rows: [['Tek kontrol, iki not', '6 oy', 'ok'], ['Daha büyük masa', '4 oy', 'plain'], ['Seçilen fikir', 'Tek kontrol', 'ok']] } },
              { who: 'Ekip', does: 'Ekip çizimden ikinci kontrolü çıkarır. İki özgün not kararın yanında kalır.', screen: { title: 'Yeni iade yolu', rows: [['Paket kontrolü', 'Bir kez', 'ok'], ['Kararın kaynağı', 'İki not', 'ok']] } },
            ] },
            { label: 'Oylamayı notları gruplamadan başlatır', steps: [
              { who: 'Canan', does: 'Canan üç notu ayrı ayrı oylatır. Aynı fikrin oyları ikiye bölünür.', screen: { title: 'İade toplantısı', rows: [['Birinci not', '3 oy', 'plain'], ['İkinci not', '3 oy', 'plain'], ['Üçüncü not', '4 oy', 'stop'], ['Seçilen fikir', 'Daha büyük masa', 'stop']] } },
              { who: 'Ekip', does: 'Altı kişi tek kontrol istedi, ama masa fikri seçildi. Paketler hâlâ iki kez kontrol ediliyor.', screen: { title: 'Yeni iade yolu', rows: [['Paket kontrolü', 'Hâlâ iki kez', 'stop'], ['Yapılacak iş', 'Notları gruplayıp yeniden oylayın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Birlikte yazma ve çizme', text: 'Ekip üyeleri aynı ekrana aynı anda not ekler. Herkes diğerinin yazdığını hemen görür.' },
        { title: 'Notları gruplama', text: 'Toplantıyı yöneten kişi benzer notları bir başlık altına toplar. İlk notlar silinmez.' },
        { title: 'Oylama', text: 'Herkes kendi oyunu ekranda verir. Seçilen fikirden ilk nota geri dönebilirsiniz.' },
        { title: 'Katılım izni', text: 'Toplantıyı yöneten kişi kimin yazabileceğini seçer. Diğerleri ekranı yalnız okuyabilir.' },
      ],
      limits: ['Ürün hangi fikrin daha iyi olduğuna karar vermez. Kararı ekibiniz verir.', 'Ürün seçilen fikri sizin yerinize uygulamaz. Yapılacak işi bir kişiye vermeniz gerekir.'],
    },
    'en-GB': {
      what: 'This product is meant to be a shared screen for writing notes and drawing together. The team will collect ideas on this screen, group them and vote.',
      who: [
        { role: 'Person leading the meeting', gain: 'Collects everyone’s ideas on the same screen.' },
        { role: 'Team member', gain: 'Writes a note even when joining from elsewhere.' },
        { role: 'Person who missed the meeting', gain: 'Sees later which note led to the decision.' },
      ],
      before: ['Paper notes get lost after the meeting.', 'Someone joining from elsewhere cannot see the notes on the wall.', 'The same idea is written twice and the votes are split.'],
      after: ['The notes stay on the screen after the meeting.', 'Everyone writes on the same screen from their own device.', 'The team can group matching ideas before the vote.'],
      flow: {
        title: 'Ten people meet to make returns quicker',
        story: 'A shop is slow to process returned parcels. Canan brings the team of 10 together on a shared screen. Each person has one vote.',
        steps: [
          { who: 'Team', does: 'The team draws the steps of a return and writes ideas as notes.', screen: { title: 'Meeting about returns', rows: [['First note', 'Check the parcel once', 'plain'], ['Second note', 'Drop the second check', 'plain'], ['Third note', 'Buy a bigger table', 'plain']] } },
          { who: 'corecore', does: 'The system shows the notes with the names of their writers. Voting has not started yet.', screen: { title: 'Meeting about returns', rows: [['First note', 'Check the parcel once', 'plain'], ['Second note', 'Drop the second check', 'plain'], ['Third note', 'Buy a bigger table', 'plain'], ['Vote', 'Not started', 'wait']] } },
        ],
        choice: {
          title: 'Canan prepares the vote',
          options: [
            { label: 'Groups the notes that mean the same', steps: [
              { who: 'Canan', does: 'Canan puts the first two notes together as “One check”. Then the team votes.', screen: { title: 'Meeting about returns', rows: [['One check, two notes', '6 votes', 'ok'], ['Bigger table', '4 votes', 'plain'], ['Chosen idea', 'One check', 'ok']] } },
              { who: 'Team', does: 'The team removes the second check from the drawing. Both original notes stay with the decision.', screen: { title: 'New way to handle returns', rows: [['Parcel check', 'Once', 'ok'], ['Source of the decision', 'Two notes', 'ok']] } },
            ] },
            { label: 'Starts the vote without grouping the notes', steps: [
              { who: 'Canan', does: 'Canan has the team vote on three separate notes. The votes for one idea are split.', screen: { title: 'Meeting about returns', rows: [['First note', '3 votes', 'plain'], ['Second note', '3 votes', 'plain'], ['Third note', '4 votes', 'stop'], ['Chosen idea', 'Bigger table', 'stop']] } },
              { who: 'Team', does: 'Six people wanted one check, but the table won. Parcels are still checked twice.', screen: { title: 'New way to handle returns', rows: [['Parcel check', 'Still twice', 'stop'], ['Next task', 'Group the notes and vote again', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Writing and drawing together', text: 'Team members add notes to the same screen at the same time. Everyone sees at once what the others write.' },
        { title: 'Grouping notes', text: 'The person leading the meeting collects similar notes under one heading. The first notes are not deleted.' },
        { title: 'Voting', text: 'Everyone votes on the screen. You can go back from the chosen idea to the first note.' },
        { title: 'Permission to take part', text: 'The person leading the meeting chooses who may write. Everyone else can only read the screen.' },
      ],
      limits: ['The product does not decide which idea is better. Your team makes the decision.', 'The product does not carry out the chosen idea for you. You need to give the task to someone.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll ein gemeinsamer Bildschirm sein, auf dem ein Team gleichzeitig schreibt und zeichnet. Das Team soll dort Ideen sammeln, gruppieren und darüber abstimmen.',
      who: [
        { role: 'Leitung der Besprechung', gain: 'Sammelt die Ideen aller auf demselben Bildschirm.' },
        { role: 'Teammitglied', gain: 'Schreibt auch aus der Ferne eine eigene Notiz.' },
        { role: 'Person, die nicht dabei war', gain: 'Sieht später, aus welcher Notiz die Entscheidung entstand.' },
      ],
      before: ['Notizen auf Papier gehen nach der Besprechung verloren.', 'Wer aus der Ferne teilnimmt, sieht die Notizen an der Wand nicht.', 'Dieselbe Idee steht zweimal da, und die Stimmen teilen sich auf.'],
      after: ['Die Notizen bleiben nach der Besprechung auf dem Bildschirm.', 'Alle schreiben vom eigenen Gerät auf denselben Bildschirm.', 'Das Team kann gleiche Ideen vor der Abstimmung gruppieren.'],
      flow: {
        title: 'Zehn Personen wollen Rücksendungen schneller bearbeiten',
        story: 'Ein Geschäft bearbeitet zurückgeschickte Pakete zu langsam. Canan holt das Team aus 10 Personen auf einen gemeinsamen Bildschirm. Jede Person hat eine Stimme.',
        steps: [
          { who: 'Team', does: 'Das Team zeichnet die Schritte einer Rücksendung und schreibt Ideen als Notizen auf.', screen: { title: 'Besprechung zu Rücksendungen', rows: [['Erste Notiz', 'Das Paket einmal prüfen', 'plain'], ['Zweite Notiz', 'Die zweite Prüfung streichen', 'plain'], ['Dritte Notiz', 'Einen größeren Tisch kaufen', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt die Notizen mit den Namen der Verfasser. Die Abstimmung hat noch nicht begonnen.', screen: { title: 'Besprechung zu Rücksendungen', rows: [['Erste Notiz', 'Das Paket einmal prüfen', 'plain'], ['Zweite Notiz', 'Die zweite Prüfung streichen', 'plain'], ['Dritte Notiz', 'Einen größeren Tisch kaufen', 'plain'], ['Abstimmung', 'Nicht begonnen', 'wait']] } },
        ],
        choice: {
          title: 'Canan bereitet die Abstimmung vor',
          options: [
            { label: 'Gruppiert Notizen mit gleicher Bedeutung', steps: [
              { who: 'Canan', does: 'Canan fasst die ersten zwei Notizen als „Eine Prüfung“ zusammen. Danach stimmt das Team ab.', screen: { title: 'Besprechung zu Rücksendungen', rows: [['Eine Prüfung, zwei Notizen', '6 Stimmen', 'ok'], ['Größerer Tisch', '4 Stimmen', 'plain'], ['Gewählte Idee', 'Eine Prüfung', 'ok']] } },
              { who: 'Team', does: 'Das Team streicht die zweite Prüfung aus der Zeichnung. Beide ersten Notizen bleiben bei der Entscheidung.', screen: { title: 'Neuer Weg für Rücksendungen', rows: [['Prüfung des Pakets', 'Einmal', 'ok'], ['Quelle der Entscheidung', 'Zwei Notizen', 'ok']] } },
            ] },
            { label: 'Beginnt die Abstimmung, ohne zu gruppieren', steps: [
              { who: 'Canan', does: 'Canan lässt über drei einzelne Notizen abstimmen. Die Stimmen für eine Idee teilen sich auf.', screen: { title: 'Besprechung zu Rücksendungen', rows: [['Erste Notiz', '3 Stimmen', 'plain'], ['Zweite Notiz', '3 Stimmen', 'plain'], ['Dritte Notiz', '4 Stimmen', 'stop'], ['Gewählte Idee', 'Größerer Tisch', 'stop']] } },
              { who: 'Team', does: 'Sechs Personen wollten eine Prüfung, aber der Tisch gewann. Pakete werden weiter zweimal geprüft.', screen: { title: 'Neuer Weg für Rücksendungen', rows: [['Prüfung des Pakets', 'Weiter zweimal', 'stop'], ['Nächste Aufgabe', 'Notizen gruppieren und neu abstimmen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Gemeinsam schreiben und zeichnen', text: 'Teammitglieder fügen gleichzeitig Notizen auf demselben Bildschirm hinzu. Alle sehen sofort, was die anderen schreiben.' },
        { title: 'Notizen gruppieren', text: 'Die Leitung sammelt ähnliche Notizen unter einer Überschrift. Die ersten Notizen werden nicht gelöscht.' },
        { title: 'Abstimmung', text: 'Alle stimmen auf dem Bildschirm ab. Von der gewählten Idee kommen Sie zur ersten Notiz zurück.' },
        { title: 'Recht zur Teilnahme', text: 'Die Leitung wählt aus, wer schreiben darf. Alle anderen können den Bildschirm nur lesen.' },
      ],
      limits: ['Das Produkt entscheidet nicht, welche Idee besser ist. Das entscheidet Ihr Team.', 'Das Produkt setzt die gewählte Idee nicht für Sie um. Sie müssen die Aufgabe einer Person geben.'],
    },
  },
};
