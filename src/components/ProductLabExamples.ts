import { spelling } from '../i18n/pick.mjs';
// Each example is compiled to localized, reversible states at build time.
// Only the current product's states are sent to the browser.
type Frame = { action: string; cells: string[] }
type Example = { layout: string; labels: string[]; frames: Frame[] }

export function productExample(slug: string, lang: string, locale: string): Example | undefined {
  const language = lang === 'de' ? 2 : lang === 'en' ? 1 : 0
  const spell = spelling(locale)
  const t = (value: string): string => spell(value.split('|')[language] ?? value.split('|')[0])
  const num = (n: number) => n.toLocaleString(lang, {maximumFractionDigits: 2})
  // The unbroken space keeps the amount and its sign on one line.
  const euro = (n: number) => language === 1 ? '€' + num(n) : num(n) + '\u00a0€'
  const percent = (n: number) => ['%' + num(n), num(n) + '%', num(n) + '\u00a0%'][language]
  const days = (n: number) => num(n) + t(n === 1 ? ' gün| day| Tag' : ' gün| days| Tage')
  const length = (n: number) => num(n) + t(' saat| hours| Stunden')
  const row = (action: string, ...cells: string[]): Frame => ({
    action: t(action),
    cells: cells.map(t)
  })
  const demo = (layout: string, labels: string, ...frames: Frame[]): Example => ({
    layout, labels: t(labels).split('/'), frames
  })
  const calc = (labels: string, values: number[], render: (n:number) => string[], layout = 'ledger') =>
    demo(layout, labels, ...values.map(n => { const [action, ...cells] = render(n); return row(action, ...cells) }))
  const MONTHS = ['Ocak|January|Januar', 'Şubat|February|Februar', 'Mart|March|März', 'Nisan|April|April', 'Mayıs|May|Mai', 'Haziran|June|Juni', 'Temmuz|July|Juli']
  const month = (m: number) => t(MONTHS[m - 1])
  // American readers get "June 15" from "15 June" (src/i18n/american.mjs).
  const date = (d: number, m: number) => spell(`${d}${language === 2 ? '.' : ''} ${month(m)}`)
  const two = (n: number) => String(n).padStart(2, '0')
  const time = (h: number, m = 0) => {
    const minutes = m ? ':' + two(m) : ''
    return `${two(h)}.${two(m)}|${(h + 11) % 12 + 1}${minutes} ${h < 12 ? 'am' : 'pm'}|${h}${minutes} Uhr`
  }
  // "9 am to 5 pm" in words: the plain-language rules allow no dash between two times.
  const hours = (from: number, to: number) => {
    const [tr, en] = time(from).split('|'), [trEnd, enEnd] = time(to).split('|')
    return `${tr} ile ${trEnd} arası|${en} to ${enEnd}|${from} bis ${to} Uhr`
  }
  const outOf = (n: number, total: number) => `${n} (toplam ${total})|${n} (of ${total})|${n} (von ${total})`
  const start = 'Başlangıç|Start|Start'
  const yes = 'Evet|Yes|Ja'
  const no = 'Hayır|No|Nein'
  // German says "none" by the gender of the missing thing.
  const none = 'Yok|None|Keine'
  const noneHe = 'Yok|None|Keiner'
  const open = 'Henüz belli değil|Not known yet|Noch offen'
  const unchosen = 'Henüz seçilmedi|Not chosen yet|Noch nicht gewählt'
  const unwritten = 'Henüz yazılmadı|Not entered yet|Noch nicht eingetragen'
  const missing = 'Bulunamadı|Not found|Nicht gefunden'
  const done = 'Tamamlandı|Complete|Erledigt'
  const waiting = 'Bekliyor|Pending|Ausstehend'
  const approved = 'Onaylandı|Approved|Genehmigt'
  switch (slug) {
    case 'accounts-payable':
      return calc('Sipariş/Teslim/Fatura/Fark/Onay/İncelenecek belge|Order/Delivery/Invoice/Discrepancy/Approval/Document to review|Bestellung/Lieferung/Rechnung/Differenz/Freigabe/Zu prüfender Beleg', [8,9,10],
        n => [String(n), '10 parça AX4|10 AX4 parts|10 Teile AX4', String(n), '10', String(10-n),
          n === 10 ? 'Onaya hazır|Ready for approval|Bereit zur Freigabe' : 'Bekliyor, teslimat eksik|On hold, delivery incomplete|Wartet, Lieferung unvollständig',
          n === 10 ? noneHe : '42 numaralı irsaliye|Delivery note 42|Lieferschein 42'], 'match')
    case 'construction':
      return calc('Pencere genişliği/Yatay parçaların her biri/Dikey parçaların her biri/Dört parçanın toplamı/Değişen iş/Şantiyeye sorulacak soru|Window width/Each horizontal piece/Each vertical piece/All four pieces/Work that changes/Question for the site|Fensterbreite/Jedes waagerechte Teil/Jedes senkrechte Teil/Alle vier Teile/Betroffene Arbeit/Frage an die Baustelle', [90,120,150],
        n => [n+' cm', n+' cm', n+' cm', '140 cm', (n+140)*2+' cm',
          n === 90 ? none : 'P-04 adlı kesim işi|Cutting job P-04|Zuschnitt P-04',
          n === 90 ? none : `Pencere boşluğu ${n} cm için uygun mu?|Does the opening fit ${n} cm?|Passt die Öffnung für ${n} cm?`], 'drawing')
    case 'digital-advertising':
      return calc('Kanal/Bütçe/Başvuru/Başvuru maliyeti|Channel/Budget/Leads/Cost per lead|Kanal/Budget/Anfragen/Kosten pro Anfrage', [20,30,12],
        n => [n===20?'Arama|Search|Suche':n===30?'Sosyal medya|Social media|Soziale Medien':'Video', n===20?'Arama|Search|Suche':n===30?'Sosyal medya|Social media|Soziale Medien':'Video',euro(600),String(n),euro(600/n)], 'bars')
    case 'revenue-operations':
      return calc('Kapanış/Ocak/Şubat/Mart|Closing/January/February/March|Abschluss/Januar/Februar/März',[1,2,3],
        n => [date(16,n),date(16,n),...[1,2,3].map(i=>euro(2000*i+(i===n?3000:0)))], 'calendar')
    case 'erp':
      return calc('Sipariş/Stok/Üretilebilir/Eksik parça|Order/Stock/Buildable/Missing parts|Auftrag/Bestand/Herstellbar/Fehlteile',[48,32,12],
        n=>[String(n),'40 ürün|40 products|40 Produkte',String(n),String(Math.min(n,40)),String(Math.max(40-n,0))], 'stock')
    case 'billing':
      return calc('Fatura/Tutar/Ödeme/Kalan|Invoice/Amount/Payment/Balance|Rechnung/Betrag/Zahlung/Restbetrag',[0,350,900],
        n=>[euro(n),'F-104',euro(900),euro(n),euro(900-n)])
    case 'project-management':
      return calc('Gecikme/Tasarım/Kesim/Teslim|Delay/Design/Cutting/Delivery|Verzögerung/Entwurf/Zuschnitt/Lieferung',[0,2,4],
        n=>['+'+days(n),days(n), ...[10,12,16].map(d=>date(d+n,4))], 'calendar')
    case 'live-chat':
      return demo('chat','İleti/Sorumlu/Yanıt|Message/Owner/Reply|Nachricht/Zuständig/Antwort',
        row(start,'Kargom nerede?|Where is my order?|Wo ist mein Paket?', 'Asistan|Assistant|Assistent', 'Sipariş numaranız nedir?|What is your order number?|Wie lautet Ihre Bestellnummer?'),
        row('Temsilciye aktar|Hand over to agent|An Team übergeben','Kargom nerede?|Where is my order?|Wo ist mein Paket?', 'Ada','Ben Ada. Gönderiyi kontrol ediyorum.|I’m Ada. I’ll check your shipment.|Hier ist Ada. Ich prüfe den Versand.'))
    case 'cloud-backup':
      return calc('Kesinti/Son yedek/Kayıp aralık|Outage/Last backup/Gap|Ausfall/Letzte Sicherung/Lücke',[9,11,14],
        n=>[time(n,30), time(n,30), time(n<12?8:12), (n%4*60+30)+t(' dakika| minutes| Minuten')], 'calendar')
    case 'contract-management':
      return calc('Eski süre/Yeni süre/Son teslim|Original term/New term/Delivery due|Bisherige Frist/Neue Frist/Lieferung',[10,15,20],
        n=>[days(n),days(10),days(n),date(1+n,6)], 'diff')
    case 'crm':
      return demo('board','Talep/Sorumlu/Son görüşme/Müşteriyi arama günü|Request/Owner/Last contact/Day of the call|Anfrage/Zuständig/Letzter Kontakt/Tag des Anrufs',
        row(start,'Numune talebi|Sample request|Musteranfrage','Ekin',date(10,6),unchosen),
        row('Takip görüşmesine taşı|Move to follow-up|Zum Folgegespräch verschieben','Numune talebi|Sample request|Musteranfrage','Ada',date(10,6),date(15,6)))
    case 'sales-intelligence':
      return demo('rank','Sıralama ölçütü/1. sıra/2. sıra/3. sıra|Sorted by/First place/Second place/Third place|Sortiert nach/Platz 1/Platz 2/Platz 3',
        row('Son görüşme|Last contact|Letzter Kontakt','Son görüşme|Last contact|Letzter Kontakt',`Ada (${date(15,7)})`,`Ekin (${date(12,7)})`,`Can (${date(10,7)})`),
        row('Yanıt oranı|Reply rate|Antwortquote','Yanıt oranı|Reply rate|Antwortquote',`Can (${percent(80)})`,`Ada (${percent(60)})`,`Ekin (${percent(15)})`))
    case 'sales-engagement':
      return demo('flow','Ada’nın yanıtı/İkinci e-posta/Görev|Reply from Ada/Second email/Task|Antwort von Ada/Zweite E-Mail/Aufgabe',
        row(start,waiting,date(14,6),'Yanıt bekle|Wait for reply|Antwort abwarten'),
        row('Yanıt geldi|Reply received|Antwort erhalten',date(13,6),'İptal|Cancelled|Storniert','Teklif hazırla|Prepare quote|Angebot erstellen'))
    case 'sales-enablement':
      return demo('library','Rol/Amaç/Belge|Role/Goal/Document|Rolle/Ziel/Dokument',
        row('Satın alma|Purchasing|Einkauf','Alıcı|Buyer|Einkäufer','Maliyet|Cost|Kosten','Fiyat tablosu|Price list|Preisliste'),
        row('Teknik ekip|Technical team|Technik','Mühendis|Engineer|Ingenieur','Uyumluluk|Compatibility|Kompatibilität','Bağlantı şeması|Connection diagram|Anschlussplan'))
    case 'marketing-automation':
      return demo('flow','Katılım/İzin/Sonraki adım|Attendance/Consent/Next step|Teilnahme/Einwilligung/Nächster Schritt',
        row('İzin yok|No consent|Keine Einwilligung',yes,no,'Gönderim yok|No email|Kein Versand'),
        row('Katıldı ve izin verdi|Attended and opted in|Teilnahme mit Einwilligung',yes,yes,'Teşekkür e-postası|Thank-you email|Dankesmail'),
        row('Katılmadı, izin var|Absent but opted in|Abwesend mit Einwilligung',no,yes,'Kayıt bağlantısı|Recording link|Link zur Aufnahme'))
    case 'email-marketing':
      return demo('mail','Gönderen/Konu/Önizleme/Görsel açıklaması|From/Subject/Preview/Image description|Absender/Betreff/Vorschau/Bildbeschreibung',
        row(start,'Luma','Atölye daveti|Workshop invitation|Workshop-Einladung','Cuma günü buluşalım.|Join us on Friday.|Wir treffen uns am Freitag.','Atölye takvimi|Workshop calendar|Workshop-Kalender'),
        row('Hatırlatma|Reminder|Erinnerung','Luma','Yarın tasarım atölyemizde görüşürüz|See you tomorrow at our design workshop|Bis morgen in unserem Designworkshop','Başlangıç 10.00|Starts at 10 am|Beginn um 10 Uhr',''))
    case 'social-media':
      return demo('board','Mesaj numaraları/Kayıt sayısı/Ekip|Message numbers/Number of tickets/Team|Nummern der Nachrichten/Anzahl der Tickets/Team',
        row(start,'41, 42, 50','3',waiting),
        row('Kargo şikâyetlerini birleştir|Merge shipping complaints|Versandbeschwerden bündeln','41 ve 42 birlikte, 50 ayrı|41 and 42 together, 50 separate|41 und 42 zusammen, 50 einzeln','2','Lojistik, Destek|Logistics, Support|Logistik, Support'))
    case 'local-seo':
      return demo('match','Şube/Site/Harita/Fark|Branch/Site/Map/Difference|Filiale/Website/Karte/Abweichung',
        row('Merkez|Central|Zentrale','Merkez|Central|Zentrale',hours(9,18),hours(9,18),length(0)),
        row('Liman|Harbour|Hafen','Liman|Harbour|Hafen',hours(9,19),hours(9,17),length(2)))
    case 'partner-marketing':
      return demo('links','Yönlendirme/Fırsat/Kaynak|Referral/Deal/Source|Empfehlung/Chance/Quelle',
        row(start,'R-41',none,'Kayıtta yok|Not recorded|Nicht erfasst'),row('F-18 ile bağla|Link to F-18|Mit F-18 verbinden','R-41','F-18','Luma'))
    case 'customer-data':
      return demo('match','Form/Mağaza/Profil|Form/Store/Profile|Formular/Shop/Profil',
        row('Ad|Name|Name','Ada','Ada S.','Ada'),row('Mağaza adını kullan|Use store record|Shopdaten übernehmen','Ada','Ada S.','Ada S.'))
    case 'online-reputation':
      return calc('Puan sınırı/Yorum sayısı/Görünen puanlar|Rating limit/Review count/Visible ratings|Bewertungsgrenze/Rezensionen/Sichtbare Bewertungen',[5,3,2],
        n=>[`En çok ${n} yıldız|Up to ${n} stars|Bis zu ${n} Sterne`,`En çok ${n} yıldız|Up to ${n} stars|Bis zu ${n} Sterne`,String(n),[1,2,3,4,5].filter(x=>x<=n).join(', ')], 'library')
    case 'help-desk':
      return demo('board','İstek numarası/Konu/Ekip|Request number/Topic/Team|Nummer der Anfrage/Thema/Team',
        row(start,'25',unchosen,waiting),row('Teslimat|Delivery|Lieferung','25','Teslimat|Delivery|Lieferung','Lojistik|Logistics|Logistik'),
        row('İade|Return|Rückgabe','25','İade|Return|Rückgabe','Satış sonrası|After-sales|Kundendienst'))
    case 'customer-success':
      return demo('flow','Hazırlık/Biten adımlar/Sıradaki iş|Setup/Steps done/Next task|Vorbereitung/Erledigte Schritte/Nächste Aufgabe',
        row(start,'Sürüyor|In progress|Läuft',outOf(2,3),'Üye ekle|Add member|Mitglied hinzufügen'),
        row('Ada’yı ekle|Add Ada|Ada hinzufügen',done,outOf(3,3),'İlk toplantı|First meeting|Erstes Treffen'))
    case 'service-automation':
      return demo('chat','İleti/Konu/Yönlendirme|Message/Topic/Routing|Nachricht/Thema/Weiterleitung',
        row('Açık talep|Clear request|Klare Anfrage','Fatura kopyası|Invoice copy|Rechnungskopie','Fatura|Invoice|Rechnung','Belge arşivi|Archive|Archiv'),
        row('Belirsiz talep|Unclear request|Unklare Anfrage','Çalışmıyor|It won’t work|Es geht nicht',missing,'Temsilci|Agent|Kundenservice'))
    case 'accounting':
      return calc('Tahsilat/F-21/F-22/Dağıtılmamış|Receipt/F-21/F-22/Unallocated|Eingang/F-21/F-22/Nicht zugeordnet',[0,200,400],
        n=>[n===0?start:'F-21, '+euro(n),euro(600),euro(n),euro(n?600-n:0),euro(n?0:600)])
    case 'expenses':
      return demo('receipt','Taksi/Fiş/İnceleme|Taxi/Receipt/Review|Taxi/Beleg/Prüfung',
        row(start,euro(32),noneHe,waiting),row('Fiş ekle|Attach receipt|Beleg hinzufügen',euro(32),'T-165 ('+euro(32)+')','Fiş eklendi|Receipt attached|Beleg hinzugefügt'))
    case 'subscription-revenue':
      return calc('Paket/Aylık/Yıllık|Plan/Monthly/Annual|Tarif/Monat/Jahr',[20,45,75],
        n=>[n===20?'Solo':n===45?'Plus':'Pro',n===20?'Solo':n===45?'Plus':'Pro',euro(n),euro(n*12)])
    case 'payment-gateways':
      return demo('flow','TX-91 numaralı ödeme/Gelen mesaj/Alınan para|Payment TX-91/Messages received/Amount charged|Zahlung TX-91/Eingegangene Nachrichten/Abgebuchter Betrag',
        row(start,waiting,none,euro(0)),row('Gecikmiş yanıt|Delayed response|Späte Antwort',approved,'1',euro(45)),
        row('Yinelenen yanıt|Duplicate response|Doppelte Antwort',approved,'2 (ikincisi dikkate alınmadı)|2 (the second was ignored)|2 (die zweite wurde ignoriert)',euro(45)))
    case 'sales-tax':
      return demo('receipt','Belge/Ülke/Durum|Document/Country/Status|Beleg/Land/Status',
        row(start,'S-82',unwritten,waiting),row('Ülke ekle|Add country|Land ergänzen','S-82','TR (Türkiye)|TR (Türkiye)|TR (Türkei)','Ülke eklendi|Country added|Land ergänzt'))
    case 'governance-risk-compliance':
      return demo('library','Kontrol/Kanıt/Tarih|Control/Evidence/Date|Kontrolle/Nachweis/Datum',
        row(start,'K-09',noneHe,'Yok|None|Keines'),row('Dayanağı aç|Show evidence|Nachweis öffnen','K-09','18 numaralı erişim kaydı|Access log 18|Zugriffsprotokoll 18',date(12,6)))
    case 'risk-audit':
      return calc('Olasılık/Etki/Risk puanı|Likelihood/Impact/Risk score|Wahrscheinlichkeit/Auswirkung/Risikowert',[1,3,5],
        n=>[String(n),'3',String(n),String(n*3)],'bars')
    case 'legal':
      return calc('Dosya/İnceleme/Son güne kalan|File/Review/Time until deadline|Akte/Prüfung/Restzeit',[12,16,19],
        n=>[date(n,5),'L-38',date(n,5),days(20-n)],'calendar')
    case 'core-hr':
      return demo('links','Personel numarası/Birim/Yönetici|Staff number/Department/Manager|Personalnummer/Abteilung/Leitung',
        row('Satış|Sales|Vertrieb','P-85','Satış|Sales|Vertrieb','Can'),row('Destek|Support|Support','P-85','Destek|Support|Support','Ekin'))
    case 'payroll':
      return demo('match','Kayıt/Fazla mesai/Durum|Record/Overtime/Status|Eintrag/Überstunden/Status',
        row(start,'P-85',unwritten,waiting),row('Mesai ekle|Add overtime|Überstunden ergänzen','P-85',length(4),'Süre eklendi|Hours added|Stunden erfasst'))
    case 'workforce-management':
      return demo('calendar','Ada’nın nöbeti/Ekin’in nöbeti/Üst üste gelen süre|Shifts for Ada/Shifts for Ekin/Overlap|Schichten von Ada/Schichten von Ekin/Überschneidung',
        row(start,[hours(8,16),hours(12,20)].map(t).join(t(' ve | and | und ')),'Nöbeti yok|No shift|Keine Schicht',length(4)),row('İkinci nöbeti Ekin’e verin|Assign second shift to Ekin|Zweite Schicht an Ekin geben',hours(8,16),hours(12,20),length(0)))
    case 'hr-analytics':
      return calc('Ön eleme/Görüşme/Toplam bekleme|Screening/Interview/Total wait|Vorauswahl/Gespräch/Wartezeit',[8,4,2],
        n=>[days(n),days(3),days(n),days(n+3)],'bars')
    case 'ecommerce':
      return demo('receipt','Beden/Stok/Teslim|Size/Stock/Delivery|Größe/Bestand/Lieferung',
        row('S','S','4',date(12,6)),row('M','M','0',none),row('L','L','2',date(14,6)))
    case 'supply-chain':
      return demo('stock','Depo/Stok/Talep/Açık|Depot/Stock/Demand/Shortfall|Lager/Bestand/Bedarf/Fehlmenge',
        row('A','A','8','12','4'),row('B','B','16','12','0'))
    case 'edi':
      return demo('match','Gelen kod/Ürün kodu/Sipariş|Incoming code/Product code/Order|Eingangscode/Produktcode/Bestellung',
        row(start,'AX-12','Henüz eşleşmedi|Not matched yet|Noch nicht zugeordnet',waiting),row('P-72 ile eşleştir|Match P-72|P-72 zuordnen','AX-12','P-72','Kod eşleşti|Code matched|Code zugeordnet'))
    case 'field-service':
      return demo('calendar','Teknisyen/Uzaklık/Varış|Technician/Distance/Arrival|Fachkraft/Entfernung/Ankunft',
        row(start,unchosen,open,open),row('Can','Can','7 km',time(10,15)),row('Ada','Ada','2 km',time(10,5)))
    case 'product-management':
      return demo('links','İstek numarası/Bağlı öneri/Koyu temanın oyları|Request number/Linked idea/Votes for dark mode|Nummer der Anfrage/Verknüpfte Idee/Stimmen für den dunklen Modus',
        row(start,'17',none,'8'),row('Öneriye bağla|Link to idea|Mit Idee verknüpfen','17','Koyu tema|Dark mode|Dunkler Modus','9'))
    case 'collaboration':
      return demo('board','Karar/Görev/Sorumlu|Decision/Task/Owner|Beschluss/Aufgabe/Zuständig',
        row(start,'Pilot',none,open),row('Görev oluştur|Create task|Aufgabe erstellen','Pilot','Katılımcıları çağır|Invite participants|Teilnehmer einladen',`Can (${date(12,6)})`))
    case 'webinars':
      return demo('calendar','Soru numarası/Bölüm/Saat|Question number/Part/Time|Nummer der Frage/Programmpunkt/Uhrzeit',
        row(start,'17','Sunum|Talk|Vortrag',time(11,20)),row('Kapanışa taşı|Move to closing|Zum Abschluss verschieben','17','Kapanış|Closing|Abschluss',time(11,45)))
    case 'business-telephony':
      return demo('flow','Çağrı/Mesai/Hedef|Call/Hours/Destination|Anruf/Öffnungszeit/Ziel',
        row(time(15),time(15),hours(9,17),'Destek|Support|Support'),row(time(18,30),time(18,30),hours(9,17),'Sesli mesaj|Voicemail|Mailbox'))
    case 'employee-intranet':
      return demo('calendar','Şube/Salon/Boş saat|Branch/Room/Free slot|Filiale/Raum/Freier Termin',
        row('A','A','Atlas',time(11)),row('B','B','Luna',time(13,30)))
    case 'shared-documents':
      return demo('diff','Önce/Öneri/Son metin|Original/Suggestion/Final text|Original/Vorschlag/Endfassung',
        row(start,date(12,6),date(15,6),waiting),row('Kabul et|Accept|Annehmen',date(12,6),date(15,6),date(15,6)),row('Reddet|Reject|Ablehnen',date(12,6),date(15,6),date(12,6)))
    case 'electronic-signatures':
      return demo('flow','İlk imza/İkinci imza/Belge|First signature/Second signature/Document|Erste Unterschrift/Zweite Unterschrift/Dokument',
        row(start,'Ada imzaladı|Ada has signed|Ada hat unterschrieben','Can henüz yanıt vermedi|Can has not answered yet|Can hat noch nicht geantwortet',waiting),row('Düzeltme iste|Request changes|Korrektur anfordern','Ada imzaladı|Ada has signed|Ada hat unterschrieben','Can düzeltme istedi|Can asked for changes|Can wünscht eine Korrektur','Taslak|Draft|Entwurf'))
    case 'surveys':
      return calc('Yanıtlar/Evet/Hayır/Evet oranı|Responses/Yes/No/Yes share|Antworten/Ja/Nein/Ja-Anteil',[10,11,15],
        n=>['+'+(n-10)+' '+t('Evet|Yes|Ja'),String(n),String(n-4),'4',percent(100*(n-4)/n)],'bars')
    case 'digital-adoption':
      return demo('flow','Adım/Rehber/İpucu|Step/Guide/Tip|Schritt/Anleitung/Hinweis',
        row(start,'1. adım|Step 1|Schritt 1','Açık|Active|Aktiv','Dosya seç|Select file|Datei wählen'),
        row('Duraklat|Pause|Pausieren','1. adım|Step 1|Schritt 1','Durdu|Paused|Pausiert',noneHe),
        row('Devam et|Resume|Fortsetzen','2. adım|Step 2|Schritt 2','Açık|Active|Aktiv','Önizle|Preview|Vorschau'))
    case 'graphic-design':
      return demo('poster','Mecra/Boyut/Başlık|Channel/Size/Headline|Medium/Größe/Titel',
        row('Kare|Square|Quadrat','Akış|Feed|Feed','1080 × 1080 piksel|1080 × 1080 pixels|1080 × 1080 Pixel','Yeni sezon|New season|Neue Saison'),
        row('Dikey|Portrait|Hochformat','Hikâye|Story|Story','1080 × 1920 piksel|1080 × 1920 pixels|1080 × 1920 Pixel','Yeni sezon|New season|Neue Saison'))
    case 'desktop-publishing':
      return demo('paper','Başlık/Başlığın satır sayısı/Alttaki yazının başladığı yer|Title/Lines in the title/Where the text below starts|Titel/Zeilen im Titel/Beginn des Textes darunter',
        row(start,'Kent|City|Stadt','1','24 mm'),row('Başlığı uzat|Extend title|Titel verlängern','Kentin yeni yüzü|A new face for the city|Das neue Gesicht der Stadt','2','36 mm'))
    case 'whiteboards':
      return demo('board','Arama/Ödeme/Diğer|Search/Payment/Other|Suche/Zahlung/Sonstiges',
        row(start,'Boş|Empty|Leer','Boş|Empty|Leer','A1, A2, B1'),row('Fikirleri grupla|Group ideas|Ideen gruppieren','A1, A2','B1','Boş|Empty|Leer'))
    case 'web-content':
      return demo('mail','Site/Menü/Başlık/Bağlantı/Görsel açıklaması|Site/Menu/Title/Link/Image description|Website/Menü/Titel/Link/Bildbeschreibung',
        row(start,'Luma','Ürünler|Products|Produkte','Katalog|Catalogue|Katalog','luma.example','Ürün kataloğu|Product catalogue|Produktkatalog'),
        row('Yeni koleksiyon|New collection|Neue Kollektion','Luma','Yeniler|New|Neu','Yaz koleksiyonu|Summer collection|Sommerkollektion','',''))
    case 'digital-assets':
      return demo('library','Mecra/Dosya/Boyut|Medium/File/Dimensions|Medium/Datei/Größe',
        row('Web','Web','atlas.webp','1280 × 720 piksel|1280 × 720 pixels|1280 × 720 Pixel'),row('Baskı|Print|Druck','A4','atlas.pdf','210 × 297 mm'))
    case 'business-intelligence':
      return demo('bars','Ay/Şube/Satış|Month/Branch/Sales|Monat/Filiale/Umsatz',
        row('Ocak, A şubesi|January, branch A|Januar, Filiale A',month(1),'A',euro(1200)),row('Ocak, B şubesi|January, branch B|Januar, Filiale B',month(1),'B',euro(900)),row('Şubat, A şubesi|February, branch A|Februar, Filiale A',month(2),'A',euro(1700)),row('Şubat, B şubesi|February, branch B|Februar, Filiale B',month(2),'B',euro(1350)))
    case 'product-analytics':
      return calc('Bu adıma gelen/Sonraki adıma geçen/Ayrılanların oranı|Reached this step/Went on/Share who left|In diesem Schritt/Weitergegangen/Anteil der Abbrüche',[100,80,40],
        n=>[n===100?'Ürün|Product|Produkt':n===80?'Sepet|Cart|Warenkorb':'Ödeme|Checkout|Kasse',String(n),String(n===100?80:n===80?40:32),percent(n===80?50:20)],'bars')
    case 'ai-chatbots':
      return demo('chat','Soru/Kaynak/Yanıt|Question/Source/Reply|Frage/Quelle/Antwort',
        row('Mesai|Hours|Öffnungszeiten','Ne zaman açık?|When are you open?|Wann ist geöffnet?','Kılavuz|Guide|Handbuch',hours(9,17)),
        row('Stok|Stock|Bestand','Stok var mı?|In stock?|Auf Lager?',missing,'Ekibe sorun.|Ask the team.|Bitte das Team fragen.'))
    case 'language-models':
      return demo('library','Kaynak/Alıntı/Taslak|Source/Excerpt/Draft|Quelle/Auszug/Entwurf',
        row('A','A, 2025',hours(9,17),'17.00’de kapanır.|Closes at 5 pm.|Schließt um 17 Uhr.'),
        row('B','B, 2026',hours(9,19),'19.00’da kapanır.|Closes at 7 pm.|Schließt um 19 Uhr.'))
    case 'ai-agents':
      return demo('flow','Yetki/Görev/Sonuç|Scope/Task/Result|Berechtigung/Aufgabe/Ergebnis',
        row('Taslak|Draft|Entwurf','Yazma|Write|Schreiben','Taslak|Draft|Entwurf','Taslak oluşturuldu|Draft created|Entwurf erstellt'),
        row('Gönderim iste|Request sending|Versand anfordern','Yazma|Write|Schreiben','Gönderim|Send|Versand','Reddedildi|Denied|Abgelehnt'))
    case 'ai-media':
      return calc('Süre/Sahne sayısı/Kare sayısı|Duration/Number of scenes/Number of frames|Dauer/Anzahl der Szenen/Anzahl der Bilder',[6,12],
        n=>[n+t(' saniye| seconds| Sekunden'),n+t(' saniye| seconds| Sekunden'),String(n/3),String(n*24)],'strip')
    case 'model-operations':
      return demo('match','Model/Doğru yanıt/Süre|Model/Correct answers/Time|Modell/Richtige Antworten/Dauer',
        row('A','A',outOf(8,10),250+t(' milisaniye| milliseconds| Millisekunden')),row('B','B',outOf(9,10),480+t(' milisaniye| milliseconds| Millisekunden')))
    case 'workflow-automation':
      return calc('Tutar/Eşik/Onay|Amount/Threshold/Approval|Betrag/Grenze/Freigabe',[350,500,700],
        n=>[euro(n),euro(n),euro(500),n>500?'Yönetici|Manager|Leitung':'Otomatik|Automatic|Automatisch'],'flow')
    case 'text-recognition':
      return demo('receipt','Fiş/Okunan toplam/Fark|Receipt/Extracted total/Difference|Beleg/Erkannte Summe/Differenz',
        row(start,euro(86),euro(36),euro(50)),row('Toplamı düzelt|Correct total|Summe korrigieren',euro(86),euro(86),euro(0)))
    case 'cybersecurity':
      return demo('calendar','Kontrol günü/Son gün/Durum|Day of the check/Last day/Status|Tag der Prüfung/Letzter Tag/Status',
        row(date(12,6),date(12,6),date(15,6),done),row(date(18,6),date(18,6),date(15,6),'3 gün geç|3 days late|3 Tage verspätet'))
    case 'identity-management':
      return demo('match','Rol/Okuma/Düzenleme|Role/Read/Edit|Rolle/Lesen/Bearbeiten',
        row('Okur|Reader|Leser','Okur|Reader|Leser',yes,no),row('Editör|Editor|Redaktion','Editör|Editor|Redaktion',yes,yes))
    case 'it-infrastructure':
      return demo('stock','Cihaz/Bakım/Çalışan cihaz sayısı|Device/Maintenance/Devices running|Gerät/Wartung/Laufende Geräte',
        row(start,'N-21',none,outOf(4,4)),row('Bakıma al|Start maintenance|Wartung starten','N-21',hours(14,16),outOf(3,4)))
    case 'cloud-hosting':
      return calc('Saniyedeki istek/Sunucu sayısı/Kullanılan güç|Requests per second/Servers/Utilisation|Anfragen pro Sekunde/Server/Auslastung',[60,120,280],
        n=>[String(n),String(n),String(Math.ceil(n/100)),percent(n/Math.ceil(n/100))],'bars')
    case 'relational-databases':
      return demo('links','Sipariş/Müşteri kodu/Müşteri|Order/Customer ID/Customer|Bestellung/Kundennummer/Kunde',
        row('S-72','S-72','M-18','Ada'),row('S-73','S-73','M-24','Can'),row('S-74','S-74','M-18','Ada'))
    case 'mobile-deployment':
      return demo('flow','Sürüm/Kontrol/Dağıtım|Version/Check/Rollout|Version/Prüfung/Verteilung',
        row(start,'A','Geçti|Passed|Bestanden',percent(100)),row('B','B','Hata|Failed|Fehler',percent(0)))
    case 'clinic-management':
      return demo('calendar','Randevu/Saat/Yer|Appointment/Time/Location|Termin/Uhrzeit/Ort',
        row('Yüz yüze|In person|Vor Ort','A-24',time(9),'2B numaralı oda|Room 2B|Raum 2B'),row('Çevrim içi|Online|Online','A-24',time(10,30),'Görüntülü görüşme|Video call|Videogespräch'))
    case 'education':
      return demo('library','Materyal/Sınıf/Öğrenci|Material/Class/Students|Material/Klasse/Lernende',
        row(start,'Atlas',unchosen,'0'),row('5A','Atlas','5A','24'),row('5B','Atlas','5B','21'))
    case 'real-estate':
      return demo('calendar','İlan numarası/Ziyaret zamanı/Evi gösteren|Listing number/Viewing time/Shown by|Nummer des Inserats/Besichtigung/Zuständig',
        row(start,'108',open,open),...([[11,14,'Ekin'],[12,10,'Ada']] as const).map(([day,hour,agent]) => {
          const visit = `${date(day,5)}, ${t(time(hour))}`
          return row(visit,'108',visit,agent)
        }))
    case 'non-profits':
      return calc('Fon/Harcama/Kalan/Atlas projesinin fondaki payı/Eksik belge|Fund/Expense/Balance/Atlas project share of fund/Missing document|Fonds/Ausgaben/Restbetrag/Anteil des Projekts Atlas am Fonds/Fehlender Beleg',[0,200,650],
        n=>[euro(n),euro(1000),euro(n),euro(1000-n),percent(n/10),
          n===0 ? noneHe : n===200 ? 'Ulaşım fişi|Travel receipt|Fahrtbeleg' : 'Malzeme faturası|Materials invoice|Materialrechnung'])
  }
}
