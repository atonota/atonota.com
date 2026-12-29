type Translate = (tr: string, en: string, de: string) => string
type Group = [string, string[]]
type Row = [string, string, string?]
interface Example {
  title: string
  layout: 'plan' | 'timeline' | 'comparison' | 'drawing' | 'stock' | 'ledger' | 'slides' | 'notes'
  controls: Group[]
  rows: Row[]
}

// Each row can depend on one or several choices. A dot means either value.
export function cases(t: Translate, money: (n:number) => string): Record<string, Example> {
  const room = t('Oda','Room','Raum')
  const library = t('Kütüphane','Library','Bibliothek')
  const depot = t('Depo','Depot','Lager')
  const ask = t('Teyit edin','Confirm','Bestätigen')
  const yes = t('Uygun','Matches','Passend')
  const no = t('Uymuyor','Mismatch','Unpassend')
  const evidence = t('Kanıt','Evidence','Beleg')
  const claim = t('İddia','Claim','Behauptung')
  const missing = t('Kaynak eksik','Source missing','Quelle fehlt')
  const open = t('Açık soru','Open question','Offene Frage')
  return {
    saglik: {
      layout:'plan', title:t('Klinikte bakım saati','Clinic maintenance','Wartung in der Praxis'),
      controls:[[t('Bakıma alınacak odayı seçin','Select a room to close','Wählen Sie den Raum für die Wartung'),
        [t('Tümü açık','All open','Alle offen'),room+' 1 · 14:00',room+' 2 · 13:00, 14:00, 15:00']]],
      rows:[
        [t('Dört randevu','Four appointments','Vier Termine'),t('Tüm odalar hazır.','All rooms are ready.','Alle Räume sind bereit.'),'0'],
        ['14:00', t('Oda 2 dolu. Danışma yeni saat önersin.','Room 2 is full. Reception should offer a new time.','Raum 2 ist belegt. Empfang schlägt einen neuen Termin vor.'),'1'],
        ['13:00 · 15:00', t('Danışma ve bakım ekibine bildirin. Oda 1 uygun.','Notify reception and maintenance. Room 1 is free.','Empfang und Haustechnik informieren. Raum 1 ist frei.'),'2'],
        ['14:00',t('Oda 1 dolu. Danışma ertesi sabahı teyit etsin.','Room 1 is booked. Reception should confirm tomorrow morning.','Raum 1 ist belegt. Empfang bestätigt morgen Vormittag als Ersatz.'),'2']
      ]
    },
    egitim:{
      layout:'timeline', title:t('Seramik kursunda bir yer boşaldı','One place opens in a pottery course','Ein Platz im Keramikkurs ist frei'),
      controls:[[t('Bekleme listesindeki ilk yanıt','First reply on the waiting list','Erste Rückmeldung auf der Warteliste'),
        [t('Yanıt bekleniyor','Awaiting reply','Antwort ausstehend'),t('Katılamıyor','Cannot attend','Teilnahme abgesagt'),t('Katılacak','Will attend','Teilnahme zugesagt')]]],
      rows:[
        [t('Açık yer','Vacancy','Freier Platz'),t('Kurs sorumlusu ilk adaya yanıt süresini bildirir.','The coordinator gives the first applicant a deadline to reply.','Die Kursleitung nennt der ersten Person die Antwortfrist.'),'0'],
        [t('Sıradaki aday','Next applicant','Nächste Person'),t('Kurs sorumlusu sıradaki adaya yer önerir.','The coordinator offers the place to the next applicant.','Die Kursleitung bietet der nächsten Person den Platz an.'),'1'],
        [t('Kayıt','Enrolment','Anmeldung'),t('Sorumlu katılımı doğrular ve grup listesini günceller.','The coordinator confirms attendance and updates the class list.','Die Kursleitung bestätigt die Teilnahme und aktualisiert die Gruppenliste.'),'2'],
        [t('Kontenjan','Capacity','Kapazität'),t('Boş yer kalmadı.','No places left.','Keine Plätze mehr frei.'),'2']
      ]
    },
    gayrimenkul:{
      layout:'comparison',title:t('İki daireyi karşılaştırın','Compare two flats','Zwei Wohnungen vergleichen'),
      controls:[
        [t('Konum','Location','Lage'),[t('İstasyon','Station','Bahnhof'),t('Park','Park','Park')]],
        [t('Aylık sınır','Monthly limit','Monatslimit'),[money(850),money(950)]],
        [t('Ziyaret','Viewing','Besichtigung'),['10:00','16:00']]
      ],
      rows:['A','B'].flatMap((name,i):Row[]=>{
        const area = i ? t('Park','Park','Park') : t('İstasyon','Station','Bahnhof')
        const time = i ? '16:00' : '10:00'
        const rent = money(i ? 800 : 920)
        return [[name+' · '+area,yes,String(i)],[name+' · '+area,no,String(1-i)],
          [name+' · '+rent,i ? yes : no,'.0'],[name+' · '+rent,yes,'.1'],
          [name+' · '+time,i ? ask : yes,'..'+i],[name+' · '+time,no,'..'+(1-i)]]
      })
    },
    insaat:{
      layout:'drawing',title:t('Otel kapıları · K01 / K02','Hotel doors · K01 / K02','Hoteltüren · K01 / K02'),
      controls:[[t('Çizim sürümü','Drawing revision','Planversion'),['R1 · 90 cm','R2 · 95 cm']]],
      rows:[
        ['K01 · R1',t('Atölye ilk kasayı 90 cm kesti.','The workshop cut the first frame at 90 cm.','Die Werkstatt hat den ersten Rahmen auf 90 cm zugeschnitten.'),'0'],
        ['K02 · R1',t('Sahadaki açıklık hâlâ 90 cm mi? Ölçüyü teyit edin.','Is the opening still 90 cm? Confirm on site.','Ist die Öffnung noch 90 cm breit? Vor Ort prüfen.'),'0'],
        ['K01 · +5 cm',t('Kesilmiş kasa kullanılabilir mi? Usta kontrol edecek.','Can the cut frame be reused? The foreman will check.','Ist der Rahmen noch verwendbar? Die Werkstatt prüft ihn.'),'1'],
        ['K02 · R2',t('95 cm için proje sorumlusunun onayını bekleyin. Atölyede hâlâ R1 var.','Await project approval for 95 cm. The workshop still has R1.','Freigabe für 95 cm abwarten. Die Werkstatt hat noch R1.'),'1']
      ]
    },
    'sivil-toplum':{
      layout:'ledger',title:t('900 avroluk kitap bağışı','A €900 book donation','900 Euro für Bücher'),
      controls:[[t('410 avroluk alımı eşleştirin','Assign the €410 purchase','Ordnen Sie den Einkauf über 410 Euro zu'),
        [t('Bekliyor','Unassigned','Offen'),library+' A', library+' B']]],
      rows:[
        [library+' A · 450 €','450 € − 0 € = 450 €','0'],
        [library+' A · 450 €','450 € − 410 € = 40 €','1'],
        [library+' B · 450 €','450 € − 380 € = 70 €','[01]'],
        [library+' B · 450 €','450 € − 380 € − 410 € = −340 €','2'],
        [t('Bütçe aşıldı','Over budget','Budget überschritten'),t('A projesinde 450 avro var. Faturanın ait olduğu projeyi kontrol edin.','Project A has €450. Check the project on the invoice.','Projekt A hat 450 Euro. Prüfen Sie die Zuordnung auf der Rechnung.'),'2'],
        [t('Muhasebe','Accounts','Buchhaltung'),t('410 avroluk alımın teslim belgesi eksik.','The €410 purchase needs a delivery note.','Der Lieferschein für 410 Euro fehlt.')]
      ]
    },
    perakende:{
      layout:'stock',title:t('Dört ürünlük sipariş','Four items on order','Auftrag über vier Stück'),
      controls:[[t('Ürün','Product','Produkt'),[t('Sandalye','Chair','Stuhl'),t('Masa','Table','Tisch')]],
        [t('Teslim','Delivery','Lieferung'),[depot,t('Mağazadan teslim','Shop pickup','Abholung im Laden')]]],
      rows:[...[ [3,8],[6,5] ].flatMap(([shelf,back],i):Row[]=>[0,1].flatMap((pickup):Row[]=>{
        const reserved = Math.min(4,pickup ? shelf : back)
        const key = String(i)+pickup
        return [[t('Rafta','Shelf','Regal'),String(shelf),key],[depot,String(back),key],
          [t('Ayrılan','Reserved','Reserviert'),String(reserved),key],
          [t('İnternette satılabilir','Available online','Online verfügbar'),String(shelf+back-reserved),key]]
      })),[t('Eksik','Shortfall','Fehlmenge'),t('Depodan bir sandalye isteyin.','Request one chair from the depot.','Einen Stuhl aus dem Lager anfordern.'),'01']]
    },
    uretim:{
      layout:'timeline',title:t('50 masa için üretim hattı','Production line for 50 tables','Produktion von 50 Tischen'),
      controls:[[t('Eksik parçayı işaretleyin','Mark the missing part','Fehlendes Teil markieren'),
        [t('Eksik yok','Complete','Vollständig'),t('40 ayak eksik','40 legs missing','40 Beine fehlen'),t('5 tabla eksik','5 tops missing','5 Platten fehlen')]]],
      rows:[
        ['01 · '+t('Malzeme','Materials','Material'),t('200 ayak · 50 tabla','200 legs · 50 tops','200 Beine · 50 Platten'),'0'],
        ['01 · '+t('Ayak','Legs','Beine'),'160 / 200','1'],
        ['01 · '+t('Tabla','Tops','Platten'),'45 / 50','2'],
        ['02 · '+t('Montaj','Assembly','Montage'),t('50 masa hazır.','50 tables ready.','50 Tische fertig.'),'0'],
        ['02 · '+t('Montaj','Assembly','Montage'),t('40 masa hazır. 10 masa ayak bekliyor.','40 ready. 10 await legs.','40 fertig. 10 warten auf Beine.'),'1'],
        ['02 · '+t('Montaj','Assembly','Montage'),t('45 masa hazır. 5 masa tabla bekliyor.','45 ready. 5 await tops.','45 fertig. 5 warten auf Platten.'),'2'],
        ['03 · '+t('Sevkiyat','Dispatch','Versand'),t('Sandalye siparişi zamanında çıkabilir.','The chair order can ship on time.','Die Stühle können pünktlich versendet werden.')]
      ]
    },
    lojistik:{
      layout:'timeline',title:t('Kısmi teslim · 7 / 8','Partial delivery · 7 / 8','Teillieferung · 7 / 8'),
      controls:[[t('Kolinin son kaydını açın','Open a parcel record','Letzten Paketeintrag öffnen'),
        Array.from({length:8},(_,i)=>t('Koli ','Parcel ','Paket ')+(i+1)+(i===7?t(' · Eksik',' · Missing',' · Fehlt'):''))]],
      rows:[
        ['08:10 · '+depot,t('Araç 4 yola çıktı.','Van 4 departed.','Fahrzeug 4 ist abgefahren.'),'[0-6]'],
        ['11:20',t('Mağaza teslim aldı.','Shop confirmed receipt.','Geschäft hat den Empfang bestätigt.'),'[0-6]'],
        ['08:05 · '+depot,t('Son kayıt araç 3 alanında. Sevkiyat ekibi bu alanı kontrol etsin.','Last scan at bay 3. Dispatch should check that bay.','Letzter Scan an Rampe 3. Versand prüft die Rampe.'),'7'],
        [t('Ertesi gün','Next day','Folgetag'),t('Yeni saati mağazayla teyit edin.','Confirm a new time with the shop.','Neue Uhrzeit mit dem Geschäft vereinbaren.'),'7'],
        [t('Kapanış','Closure','Abschluss'),t('Mağaza sekizinci koliyi teyit edince teslimi kapatın.','Close once the shop confirms parcel eight.','Erst nach Bestätigung von Paket acht abschließen.')]
      ]
    },
    'yatirim-sunumu':{
      layout:'slides',title:t('İddianızı ne destekliyor?','What supports your claim?','Was belegt Ihre Aussage?'),
      controls:[[t('Slayt','Slide','Folie'),['01 · '+t('Sorun','Problem','Problem'),'02 · '+t('Sonuç','Outcome','Ergebnis'),'03 · '+t('Hedef','Goal','Ziel')]],
        [evidence,[t('Kaynak yok','No source','Keine Quelle'),t('Görüşme notu','Interview note','Gesprächsnotiz'),t('Seçim kayıtları','Booking log','Terminprotokoll')]]],
      rows:[
        [claim,t('Servis randevuları telefonla teyit ediyor.','The workshop confirms bookings by phone.','Die Werkstatt bestätigt Termine telefonisch.'),'0'],
        [claim,t('30 müşteriden 18’i saat seçti.','18 of 30 customers chose a time.','18 von 30 Kunden wählten einen Termin.'),'1'],
        [claim,t('İki serviste daha deneme yapmak istiyoruz.','We want to test in two more workshops.','Wir wollen in zwei weiteren Werkstätten testen.'),'2'],
        [evidence,missing,'[01]0'],[evidence,t('Not, telefon kullanımını doğruluyor.','The note confirms phone use.','Die Notiz bestätigt den Telefonkontakt.'),'01'],
        [evidence,t('Saat seçimi telefon kullanımını göstermez.','Bookings do not show phone use.','Buchungen belegen keine Anrufe.'),'02'],
        [evidence,t('Not tek başına sayıyı doğrulamaz.','A note alone cannot verify the count.','Die Notiz allein belegt die Zahl nicht.'),'11'],
        [evidence,t('Kayıtlar 18 seçimi doğruluyor.','The log confirms 18 bookings.','Das Protokoll bestätigt 18 Buchungen.'),'12'],
        [evidence,t('Bu bir hedef. Henüz sonuç yok.','This is a target. No results yet.','Das ist ein Ziel. Ergebnisse stehen noch aus.'),'2'],
        [open,t('Kaç aramaya gerek kalmadı?','How many calls were avoided?','Wie viele Anrufe entfielen?'),'[01]'],
        [open,t('Hangi servisler katılacak?','Which workshops will join?','Welche Werkstätten nehmen teil?'),'2']
      ]
    },
    'musteri-gorusmeleri':{
      layout:'notes',title:t('Son iadeyi araştırın','Explore the last return','Die letzte Rückgabe'),
      controls:[[t('Soruyu seçin','Choose a question','Frage auswählen'),
        [t('İadeler çok yavaş, değil mi?','Returns are slow, right?','Rückgaben dauern zu lange, oder?'),t('Son iadede hangi adım sizi bekletti?','What held up the last return?','Was verzögerte die letzte Rückgabe?')]]],
      rows:[
        [t('Son olay','Last event','Letzter Vorgang'),t('Belirtilmedi','Not specified','Keine Angabe'),'0'],
        [evidence,t('“Evet.” Süreyi bilmiyoruz.','“Yes.” Duration unknown.','„Ja.“ Dauer unbekannt.'),'0'],
        [t('Son olay','Last event','Letzter Vorgang'),t('Mağazada son iade','Last return in store','Letzte Rückgabe im Geschäft'),'1'],
        [evidence,t('“Fişi bulmam on dakika sürdü.”','“Finding the receipt took ten minutes.”','„Ich habe zehn Minuten nach dem Beleg gesucht.“'),'1'],
        [t('Doğrulanmamış yorum','Unverified interpretation','Unbestätigte Annahme'),t('Her iadede aynı sorun yaşanıyor.','Every return has this problem.','Das passiert bei jeder Rückgabe.')]
      ]
    }
  }
}
