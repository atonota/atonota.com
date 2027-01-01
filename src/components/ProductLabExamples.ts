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
  const euro = (n: number) => num(n) + ' €'
  const days = (n: number) => num(n) + t(' gün| days| Tage')
  const row = (action: string, ...cells: string[]): Frame => ({
    action: t(action),
    cells: cells.map(value => t(value === '—' ? 'Yok|None|Keine Angabe' : value))
  })
  const demo = (layout: string, labels: string, ...frames: Frame[]): Example => ({
    layout, labels: t(labels).split('/'), frames
  })
  const calc = (labels: string, values: number[], render: (n:number) => string[], layout = 'ledger') =>
    demo(layout, labels, ...values.map(n => { const [action, ...cells] = render(n); return row(action, ...cells) }))
  // "9 am to 5 pm" in words: the plain-language rules allow no dash between two times.
  const clock = (h: number) => `${(h + 11) % 12 + 1} ${h < 12 ? 'am' : 'pm'}`
  const hours = (from: number, to: number) =>
    `${String(from).padStart(2, '0')}.00 ile ${to}.00 arası|${clock(from)} to ${clock(to)}|${from} bis ${to} Uhr`
  const start = 'Başlangıç|Start|Start'
  const done = 'Tamamlandı|Complete|Erledigt'
  const waiting = 'Bekliyor|Pending|Ausstehend'
  const approved = 'Onaylandı|Approved|Genehmigt'
  switch (slug) {
    case 'accounts-payable':
      return calc('Sipariş/Teslim/Fatura/Fark/Onay/İncelenecek belge|Order/Delivery/Invoice/Discrepancy/Approval/Document to review|Bestellung/Lieferung/Rechnung/Differenz/Freigabe/Zu prüfender Beleg', [8,9,10],
        n => [n + ' × AX4', '10 × AX4', String(n), '10', String(10-n),
          n === 10 ? 'Teslimat tam|Delivered in full|Vollständig geliefert' : 'Eksik teslim nedeniyle bekliyor|On hold due to incomplete delivery|Gesperrt wegen unvollständiger Lieferung',
          n === 10 ? '—' : 'İrsaliye #42|Delivery note #42|Lieferschein #42'], 'match')
    case 'construction':
      return calc('Pencere genişliği/Yatay profil × 2/Dikey profil × 2/Toplam kesim/Etkilenen iş paketi/Açık saha sorusu|Window width/Horizontal × 2/Vertical × 2/Total cut length/Affected work package/Open site question|Fensterbreite/Querprofil × 2/Längsprofil × 2/Zuschnitt gesamt/Betroffenes Arbeitspaket/Offene Baustellenfrage', [90,120,150],
        n => [n+' cm', n+' cm', n+' cm', '140 cm', (n+140)*2+' cm',
          n === 90 ? '—' : 'P-04 (doğrama kesimi)|P-04 (frame cutting)|P-04 (Rahmenzuschnitt)',
          n === 90 ? '—' : `Açıklık ${n} cm için uygun mu?|Does the opening fit ${n} cm?|Passt die Öffnung für ${n} cm?`], 'drawing')
    case 'digital-advertising':
      return calc('Kanal/Bütçe/Başvuru/Başvuru maliyeti|Channel/Budget/Leads/Cost per lead|Kanal/Budget/Anfragen/Kosten pro Anfrage', [20,30,12],
        n => [n===20?'Arama|Search|Suche':n===30?'Sosyal medya|Social media|Soziale Medien':'Video', n===20?'Arama|Search|Suche':n===30?'Sosyal medya|Social media|Soziale Medien':'Video',euro(600),String(n),euro(600/n)], 'bars')
    case 'revenue-operations':
      return calc('Kapanış/Ocak/Şubat/Mart|Closing/January/February/March|Abschluss/Januar/Februar/März',[1,2,3],
        n => ['16.0'+n,'16.0'+n,...[1,2,3].map(i=>euro(2000*i+(i===n?3000:0)))], 'calendar')
    case 'erp':
      return calc('Sipariş/Stok/Üretilebilir/Eksik parça|Order/Stock/Buildable/Missing parts|Auftrag/Bestand/Herstellbar/Fehlteile',[48,32,12],
        n=>[n+' × P8','40 × P8',String(n),String(Math.min(n,40)),String(Math.max(40-n,0))], 'stock')
    case 'billing':
      return calc('Fatura/Tutar/Ödeme/Kalan|Invoice/Amount/Payment/Balance|Rechnung/Betrag/Zahlung/Restbetrag',[0,350,900],
        n=>[euro(n),'F-104',euro(900),euro(n),euro(900-n)])
    case 'project-management':
      return calc('Gecikme/Tasarım/Kesim/Teslim|Delay/Design/Cutting/Delivery|Verzögerung/Entwurf/Zuschnitt/Lieferung',[0,2,4],
        n=>['+'+days(n),days(n), ...[10,12,16].map(d=>String(d+n)+'.04')], 'calendar')
    case 'live-chat':
      return demo('chat','İleti/Sorumlu/Yanıt|Message/Owner/Reply|Nachricht/Zuständig/Antwort',
        row(start,'Kargom nerede?|Where is my order?|Wo ist mein Paket?', 'Asistan|Assistant|Assistent', 'Sipariş no.?|Order no.?|Bestellnummer?'),
        row('Temsilciye aktar|Hand over to agent|An Team übergeben','Kargom nerede?|Where is my order?|Wo ist mein Paket?', 'Ada','Ben Ada. Gönderiyi kontrol ediyorum.|I’m Ada. I’ll check your shipment.|Hier ist Ada. Ich prüfe den Versand.'))
    case 'cloud-backup':
      return calc('Kesinti/Son yedek/Kayıp aralık|Outage/Last backup/Gap|Ausfall/Letzte Sicherung/Lücke',[9,11,14],
        n=>[n+':30', n+':30', (n<12?'08':'12')+':00', (n%4*60+30)+t(' dk.| min| Min.')], 'calendar')
    case 'contract-management':
      return calc('Eski süre/Yeni süre/Son teslim|Original term/New term/Delivery due|Bisherige Frist/Neue Frist/Lieferung',[10,15,20],
        n=>[days(n),days(10),days(n),String(1+n)+'.06'], 'diff')
    case 'crm':
      return demo('board','Fırsat/Sorumlu/Son temas/Arama|Opportunity/Owner/Last contact/Call|Verkaufschance/Zuständig/Letzter Kontakt/Anruf',
        row(start,'Numune talebi|Sample request|Musteranfrage','Ekin','10.06','—'),
        row('Takip görüşmesine taşı|Move to follow-up|Zum Folgegespräch verschieben','Takip görüşmesi|Follow-up|Folgegespräch','Ada','12.06','15.06'))
    case 'sales-intelligence':
      return demo('rank','Ölçüt/1/2/3|Metric/1/2/3|Kriterium/1/2/3',
        row('Son temas|Last contact|Letzter Kontakt','Tarih|Date|Datum','Ada (15.07)','Ekin (12.07)','Can (10.07)'),
        row('Yanıt oranı|Reply rate|Antwortquote','%','Can (80%)','Ada (60%)','Ekin (15%)'))
    case 'sales-engagement':
      return demo('flow','Ada/İkinci e-posta/Görev|Ada/Second email/Task|Ada/Zweite E-Mail/Aufgabe',
        row(start,waiting,'14.06','Yanıt bekle|Wait for reply|Antwort abwarten'),
        row('Yanıt geldi|Reply received|Antwort erhalten','13.06','İptal|Cancelled|Storniert','Teklif hazırla|Prepare quote|Angebot erstellen'))
    case 'sales-enablement':
      return demo('library','Rol/Amaç/Belge|Role/Goal/Document|Rolle/Ziel/Dokument',
        row('Satın alma|Purchasing|Einkauf','Alıcı|Buyer|Einkäufer','Maliyet|Cost|Kosten','Fiyat tablosu|Price list|Preisliste'),
        row('Teknik ekip|Technical team|Technik','Mühendis|Engineer|Ingenieur','Uyumluluk|Compatibility|Kompatibilität','Bağlantı şeması|Connection diagram|Anschlussplan'))
    case 'marketing-automation':
      return demo('flow','Katılım/İzin/Sonraki adım|Attendance/Consent/Next step|Teilnahme/Einwilligung/Nächster Schritt',
        row('İzin yok|No consent|Keine Einwilligung','✓','—','Gönderim yok|No email|Kein Versand'),
        row('Katıldı ve izin verdi|Attended and opted in|Teilnahme mit Einwilligung','✓','✓','Teşekkür e-postası|Thank-you email|Dankesmail'),
        row('Katılmadı, izin var|Absent but opted in|Abwesend mit Einwilligung','—','✓','Kayıt bağlantısı|Recording link|Link zur Aufnahme'))
    case 'email-marketing':
      return demo('mail','Gönderen/Konu/Önizleme/Görsel açıklaması|From/Subject/Preview/Alt text|Absender/Betreff/Vorschau/Alternativtext',
        row(start,'Luma','Atölye daveti|Workshop invitation|Workshop-Einladung','Cuma günü buluşalım.|Join us on Friday.|Wir treffen uns am Freitag.','Atölye takvimi|Workshop calendar|Workshop-Kalender'),
        row('Hatırlatma|Reminder|Erinnerung','Luma','Yarın tasarım atölyemizde görüşürüz|See you tomorrow at our design workshop|Bis morgen in unserem Designworkshop','Başlangıç 10.00|Starts at 10 am|Beginn um 10 Uhr',''))
    case 'social-media':
      return demo('board','İletiler/Kayıtlar/Ekip|Messages/Tickets/Team|Nachrichten/Tickets/Team',
        row(start,'#41, #42, #50','3',waiting),
        row('Kargo şikâyetlerini birleştir|Merge shipping complaints|Versandbeschwerden bündeln','#41 + #42, #50','2','Lojistik, Destek|Logistics, Support|Logistik, Support'))
    case 'local-seo':
      return demo('match','Şube/Site/Harita/Fark|Branch/Site/Map/Difference|Filiale/Website/Karte/Abweichung',
        row('Merkez|Central|Zentrale','A',hours(9,18),hours(9,18),'0'),
        row('Liman|Harbour|Hafen','B',hours(9,19),hours(9,17),'2 h'))
    case 'partner-marketing':
      return demo('links','Yönlendirme/Fırsat/Kaynak|Referral/Deal/Source|Empfehlung/Chance/Quelle',
        row(start,'R-41','—','—'),row('F-18 ile bağla|Link to F-18|Mit F-18 verbinden','R-41','F-18','Luma'))
    case 'customer-data':
      return demo('match','Form/Mağaza/Profil|Form/Store/Profile|Formular/Shop/Profil',
        row('Ad|Name|Name','Ada','Ada S.','Ada'),row('Mağaza adını kullan|Use store record|Shopdaten übernehmen','Ada','Ada S.','Ada S.'))
    case 'online-reputation':
      return calc('Puan sınırı/Yorum sayısı/Görünen puanlar|Rating limit/Review count/Visible ratings|Bewertungsgrenze/Rezensionen/Sichtbare Bewertungen',[5,3,2],
        n=>['≤ '+n+' ★','≤ '+n,String(n),[1,2,3,4,5].filter(x=>x<=n).join(', ')], 'library')
    case 'help-desk':
      return demo('board','Talep/Kategori/Ekip|Ticket/Category/Team|Ticket/Kategorie/Team',
        row(start,'#25','—',waiting),row('Teslimat|Delivery|Lieferung','#25','Kargo|Shipping|Versand','Lojistik|Logistics|Logistik'),
        row('İade|Return|Rückgabe','#25','İade|Return|Rückgabe','Satış sonrası|After-sales|Kundendienst'))
    case 'customer-success':
      return demo('flow','Kurulum/İlerleme/Görev|Setup/Progress/Task|Einrichtung/Fortschritt/Aufgabe',
        row(start,'Ekibim|My team|Mein Team','2/3','Üye ekle|Add member|Mitglied hinzufügen'),
        row('Ada’yı ekle|Add Ada|Ada hinzufügen','Kurulum tamamlandı|Setup complete|Einrichtung abgeschlossen','3/3','İlk toplantı|First meeting|Erstes Treffen'))
    case 'service-automation':
      return demo('chat','İleti/Konu/Yönlendirme|Message/Topic/Routing|Nachricht/Thema/Weiterleitung',
        row('Açık talep|Clear request|Klare Anfrage','Fatura kopyası|Invoice copy|Rechnungskopie','Fatura|Invoice|Rechnung','Belge arşivi|Archive|Archiv'),
        row('Belirsiz talep|Unclear request|Unklare Anfrage','Çalışmıyor|It won’t work|Es geht nicht','—','Temsilci|Agent|Kundenservice'))
    case 'accounting':
      return calc('Tahsilat/F-21/F-22/Dağıtılmamış|Receipt/F-21/F-22/Unallocated|Eingang/F-21/F-22/Nicht zugeordnet',[0,200,400],
        n=>[n===0?start:'F-21, '+euro(n),euro(600),euro(n),euro(n?600-n:0),euro(n?0:600)])
    case 'expenses':
      return demo('receipt','Taksi/Fiş/İnceleme|Taxi/Receipt/Review|Taxi/Beleg/Prüfung',
        row(start,euro(32),'—',waiting),row('Fiş ekle|Attach receipt|Beleg hinzufügen',euro(32),'T-165 ('+euro(32)+')','Fiş eklendi|Receipt attached|Beleg hinzugefügt'))
    case 'subscription-revenue':
      return calc('Paket/Aylık/Yıllık|Plan/Monthly/Annual|Tarif/Monat/Jahr',[20,45,75],
        n=>[n===20?'Solo':n===45?'Plus':'Pro',n===20?'Solo':n===45?'Plus':'Pro',euro(n),euro(n*12)])
    case 'payment-gateways':
      return demo('flow','TX-91/Yanıt/Tahsilat|TX-91/Response/Charge|TX-91/Antwort/Abbuchung',
        row(start,waiting,'—',euro(0)),row('Gecikmiş yanıt|Delayed response|Späte Antwort',approved,'1',euro(45)),
        row('Yinelenen yanıt|Duplicate response|Doppelte Antwort',approved,'2 (atlandı)|2 (skipped)|2 (ignoriert)',euro(45)))
    case 'sales-tax':
      return demo('receipt','Belge/Ülke/Durum|Document/Country/Status|Beleg/Land/Status',
        row(start,'S-82','—',waiting),row('Ülke ekle|Add country|Land ergänzen','S-82','TR','Ülke eklendi|Country added|Land ergänzt'))
    case 'governance-risk-compliance':
      return demo('library','Kontrol/Kanıt/Tarih|Control/Evidence/Date|Kontrolle/Nachweis/Datum',
        row(start,'K-09','—','—'),row('Dayanağı aç|Show evidence|Nachweis öffnen','K-09','Erişim kaydı #18|Access log #18|Zugriffsprotokoll #18','12.06'))
    case 'risk-audit':
      return calc('Olasılık/Etki/Risk puanı|Likelihood/Impact/Risk score|Wahrscheinlichkeit/Auswirkung/Risikowert',[1,3,5],
        n=>['× '+n,'3',String(n),String(n*3)],'bars')
    case 'legal':
      return calc('Dosya/İnceleme/Son güne kalan|File/Review/Time until deadline|Akte/Prüfung/Restzeit',[12,16,19],
        n=>[n+'.05','L-38',n+'.05',days(20-n)],'calendar')
    case 'core-hr':
      return demo('links','Ada/Birim/Yönetici|Ada/Department/Manager|Ada/Abteilung/Leitung',
        row('Satış|Sales|Vertrieb','P-85','Satış|Sales|Vertrieb','Can'),row('Destek|Support|Support','P-85','Destek|Support|Support','Ekin'))
    case 'payroll':
      return demo('match','Kayıt/Fazla mesai/Durum|Record/Overtime/Status|Eintrag/Überstunden/Status',
        row(start,'P-85','—',waiting),row('Mesai ekle|Add overtime|Überstunden ergänzen','P-85','4 h','Süre eklendi|Hours added|Stunden erfasst'))
    case 'workforce-management':
      return demo('calendar','Ada/Ekin/Çakışma|Ada/Ekin/Overlap|Ada/Ekin/Überschneidung',
        row(start,`${t(hours(8,16))}, ${t(hours(12,20))}`,'—','4 h'),row('İkinci nöbeti Ekin’e ver|Assign second shift to Ekin|Zweite Schicht an Ekin geben',hours(8,16),hours(12,20),'0 h'))
    case 'hr-analytics':
      return calc('Ön eleme/Görüşme/Toplam bekleme|Screening/Interview/Total wait|Vorauswahl/Gespräch/Wartezeit',[8,4,2],
        n=>[days(n),days(3),days(n),days(n+3)],'bars')
    case 'ecommerce':
      return demo('receipt','Beden/Stok/Teslim|Size/Stock/Delivery|Größe/Bestand/Lieferung',
        row('S','S','4','12.06'),row('M','M','0','—'),row('L','L','2','14.06'))
    case 'supply-chain':
      return demo('stock','Depo/Stok/Talep/Açık|Depot/Stock/Demand/Shortfall|Lager/Bestand/Bedarf/Fehlmenge',
        row('A','A','8','12','4'),row('B','B','16','12','0'))
    case 'edi':
      return demo('match','Gelen kod/Ürün kodu/Sipariş|Incoming code/Product code/Order|Eingangscode/Produktcode/Bestellung',
        row(start,'AX-12','—',waiting),row('P-72 ile eşleştir|Match P-72|P-72 zuordnen','AX-12','P-72','Kod eşleşti|Code matched|Code zugeordnet'))
    case 'field-service':
      return demo('calendar','Teknisyen/Uzaklık/Varış|Technician/Distance/Arrival|Fachkraft/Entfernung/Ankunft',
        row(start,'—','—',waiting),row('Can','Can','7 km','10:15'),row('Ada','Ada','2 km','10:05'))
    case 'product-management':
      return demo('links','Talep/Öneri/Oylar|Request/Idea/Votes|Anfrage/Idee/Stimmen',
        row(start,'#17','—','8'),row('Öneriye bağla|Link to idea|Mit Idee verknüpfen','#17','Koyu tema|Dark mode|Dunkler Modus','9'))
    case 'collaboration':
      return demo('board','Karar/Görev/Sorumlu|Decision/Task/Owner|Beschluss/Aufgabe/Zuständig',
        row(start,'Pilot','—','—'),row('Görev oluştur|Create task|Aufgabe erstellen','Pilot','Katılımcıları çağır|Invite participants|Teilnehmer einladen','Can (12.06)'))
    case 'webinars':
      return demo('calendar','Soru/Gündem/Saat|Question/Agenda/Time|Frage/Programm/Uhrzeit',
        row(start,'#17','Sunum|Talk|Vortrag','11:20'),row('Kapanışa taşı|Move to closing|Zum Abschluss verschieben','#17','Kapanış|Closing|Abschluss','11:45'))
    case 'business-telephony':
      return demo('flow','Çağrı/Mesai/Hedef|Call/Hours/Destination|Anruf/Öffnungszeit/Ziel',
        row('15:00','15:00',hours(9,17),'Destek|Support|Support'),row('18:30','18:30',hours(9,17),'Sesli mesaj|Voicemail|Mailbox'))
    case 'employee-intranet':
      return demo('calendar','Şube/Salon/Boş saat|Branch/Room/Free slot|Filiale/Raum/Freier Termin',
        row('A','A','Atlas','11:00'),row('B','B','Luna','13:30'))
    case 'shared-documents':
      return demo('diff','Önce/Öneri/Son metin|Original/Suggestion/Final text|Original/Vorschlag/Endfassung',
        row(start,'12.06','15.06',waiting),row('Kabul et|Accept|Annehmen','12.06','15.06','15.06'),row('Reddet|Reject|Ablehnen','12.06','15.06','12.06'))
    case 'electronic-signatures':
      return demo('flow','İlk imza/İkinci imza/Belge|First signature/Second signature/Document|Erste Unterschrift/Zweite Unterschrift/Dokument',
        row(start,'Ada ✓','—',waiting),row('Düzeltme iste|Request changes|Korrektur anfordern','Ada ✓','Can ↩','Taslak|Draft|Entwurf'))
    case 'surveys':
      return calc('Yanıtlar/Evet/Hayır/Evet oranı|Responses/Yes/No/Yes share|Antworten/Ja/Nein/Ja-Anteil',[10,11,15],
        n=>['+'+(n-10)+' '+t('Evet|Yes|Ja'),String(n),String(n-4),'4',num(100*(n-4)/n)+'%'],'bars')
    case 'digital-adoption':
      return demo('flow','Adım/Rehber/İpucu|Step/Guide/Tip|Schritt/Anleitung/Hinweis',
        row(start,'1/2','Açık|Active|Aktiv','Dosya seç|Select file|Datei wählen'),
        row('Duraklat|Pause|Pausieren','1/2','Durdu|Paused|Pausiert','—'),
        row('Devam et|Resume|Fortsetzen','2/2','Açık|Active|Aktiv','Önizle|Preview|Vorschau'))
    case 'graphic-design':
      return demo('poster','Mecra/Boyut/Başlık|Channel/Size/Headline|Medium/Größe/Titel',
        row('Kare|Square|Quadrat','Akış|Feed|Feed','1080 × 1080','Yeni sezon|New season|Neue Saison'),
        row('Dikey|Portrait|Hochformat','Hikâye|Story|Story','1080 × 1920','Yeni sezon|New season|Neue Saison'))
    case 'desktop-publishing':
      return demo('paper','Başlık/Satır/Gövde başlangıcı|Title/Lines/Body starts|Titel/Zeilen/Textbeginn',
        row(start,'Kent|City|Stadt','1','24 mm'),row('Başlığı uzat|Extend title|Titel verlängern','Kentin yeni yüzü|A new face for the city|Das neue Gesicht der Stadt','2','36 mm'))
    case 'whiteboards':
      return demo('board','Arama/Ödeme/Diğer|Search/Payment/Other|Suche/Zahlung/Sonstiges',
        row(start,'—','—','A1, A2, B1'),row('Fikirleri grupla|Group ideas|Ideen gruppieren','A1, A2','B1','—'))
    case 'web-content':
      return demo('mail','Site/Menü/Başlık/Bağlantı/Görsel açıklaması|Site/Menu/Title/Link/Alt text|Website/Menü/Titel/Link/Alternativtext',
        row(start,'Luma','Ürünler|Products|Produkte','Katalog|Catalogue|Katalog','luma.example','Ürün kataloğu|Product catalogue|Produktkatalog'),
        row('Yeni koleksiyon|New collection|Neue Kollektion','Luma','Yeniler|New|Neu','Yaz koleksiyonu|Summer collection|Sommerkollektion','',''))
    case 'digital-assets':
      return demo('library','Mecra/Dosya/Boyut|Medium/File/Dimensions|Medium/Datei/Größe',
        row('Web','Web','atlas.webp','1280 × 720'),row('Baskı|Print|Druck','A4','atlas.pdf','210 × 297 mm'))
    case 'business-intelligence':
      return demo('bars','Ay/Şube/Satış|Month/Branch/Sales|Monat/Filiale/Umsatz',
        row('Ocak, A şubesi|January, branch A|Januar, Filiale A','01','A',euro(1200)),row('Ocak, B şubesi|January, branch B|Januar, Filiale B','01','B',euro(900)),row('Şubat, A şubesi|February, branch A|Februar, Filiale A','02','A',euro(1700)),row('Şubat, B şubesi|February, branch B|Februar, Filiale B','02','B',euro(1350)))
    case 'product-analytics':
      return calc('Giriş/Çıkış/Kayıp|Started/Finished/Drop-off|Beginn/Abschluss/Abbruch',[100,80,40],
        n=>[n===100?'Ürün|Product|Produkt':n===80?'Sepet|Cart|Warenkorb':'Ödeme|Checkout|Kasse',String(n),String(n===100?80:n===80?40:32),n===80?'50%':'20%'],'bars')
    case 'ai-chatbots':
      return demo('chat','Soru/Kaynak/Yanıt|Question/Source/Reply|Frage/Quelle/Antwort',
        row('Mesai|Hours|Öffnungszeiten','Ne zaman açık?|When are you open?|Wann ist geöffnet?','Kılavuz|Guide|Handbuch',hours(9,17)),
        row('Stok|Stock|Bestand','Stok var mı?|In stock?|Auf Lager?','—','Ekibe sorun.|Ask the team.|Bitte das Team fragen.'))
    case 'language-models':
      return demo('library','Kaynak/Alıntı/Taslak|Source/Excerpt/Draft|Quelle/Auszug/Entwurf',
        row('A','A, 2025',hours(9,17),'17.00’de kapanır.|Closes at 5 pm.|Schließt um 17 Uhr.'),
        row('B','B, 2026',hours(9,19),'19.00’da kapanır.|Closes at 7 pm.|Schließt um 19 Uhr.'))
    case 'ai-agents':
      return demo('flow','Yetki/Görev/Sonuç|Scope/Task/Result|Berechtigung/Aufgabe/Ergebnis',
        row('Taslak|Draft|Entwurf','Yazma|Write|Schreiben','Taslak|Draft|Entwurf','Taslak oluşturuldu|Draft created|Entwurf erstellt'),
        row('Gönderim iste|Request sending|Versand anfordern','Yazma|Write|Schreiben','Gönderim|Send|Versand','Reddedildi|Denied|Abgelehnt'))
    case 'ai-media':
      return calc('Süre/Sahne/Kare (24 fps)|Duration/Scenes/Frames (24 fps)|Dauer/Szenen/Bilder (24 fps)',[6,12],
        n=>[n+' s',n+' s',String(n/3),String(n*24)],'strip')
    case 'model-operations':
      return demo('match','Model/Doğru yanıt/Süre|Model/Correct answers/Time|Modell/Richtige Antworten/Dauer',
        row('A','A','8/10','250 ms'),row('B','B','9/10','480 ms'))
    case 'workflow-automation':
      return calc('Tutar/Eşik/Onay|Amount/Threshold/Approval|Betrag/Grenze/Freigabe',[350,500,700],
        n=>[euro(n),euro(n),euro(500),n>500?'Yönetici|Manager|Leitung':'Otomatik|Automatic|Automatisch'],'flow')
    case 'text-recognition':
      return demo('receipt','Fiş/Okunan toplam/Fark|Receipt/Extracted total/Difference|Beleg/Erkannte Summe/Differenz',
        row(start,euro(86),euro(36),euro(50)),row('Toplamı düzelt|Correct total|Summe korrigieren',euro(86),euro(86),euro(0)))
    case 'cybersecurity':
      return demo('calendar','Kontrol/Son tarih/Durum|Check/Due date/Status|Prüfung/Frist/Status',
        row('12.06','12.06','15.06',done),row('18.06','18.06','15.06','3 gün geç|3 days late|3 Tage verspätet'))
    case 'identity-management':
      return demo('match','Rol/Okuma/Düzenleme|Role/Read/Edit|Rolle/Lesen/Bearbeiten',
        row('Okur|Reader|Leser','Okur|Reader|Leser','✓','—'),row('Editör|Editor|Redaktion','Editör|Editor|Redaktion','✓','✓'))
    case 'it-infrastructure':
      return demo('stock','Cihaz/Bakım/Aktif cihaz|Device/Maintenance/Online devices|Gerät/Wartung/Aktive Geräte',
        row(start,'N-21','—','4/4'),row('Bakıma al|Start maintenance|Wartung starten','N-21',hours(14,16),'3/4'))
    case 'cloud-hosting':
      return calc('İstek (sn.)/Sunucu/Kullanım|Requests per second/Servers/Utilisation|Anfragen pro Sekunde/Server/Auslastung',[60,120,280],
        n=>[String(n),String(n),String(Math.ceil(n/100)),num(n/Math.ceil(n/100))+'%'],'bars')
    case 'relational-databases':
      return demo('links','Sipariş/Müşteri kodu/Müşteri|Order/Customer ID/Customer|Bestellung/Kundennummer/Kunde',
        row('S-72','S-72','M-18','Ada'),row('S-73','S-73','M-24','Can'),row('S-74','S-74','M-18','Ada'))
    case 'mobile-deployment':
      return demo('flow','Sürüm/Kontrol/Dağıtım|Version/Check/Rollout|Version/Prüfung/Verteilung',
        row(start,'A','✓','100%'),row('B','B','Hata|Failed|Fehler','0%'),row('A’ya dön|Restore A|Zurück zu A','A ↩','✓','100%'))
    case 'clinic-management':
      return demo('calendar','Randevu/Saat/Yer|Appointment/Time/Location|Termin/Uhrzeit/Ort',
        row('Yüz yüze|In person|Vor Ort','A-24','09:00','2B'),row('Çevrim içi|Online|Online','A-24','10:30','Video'))
    case 'education':
      return demo('library','Materyal/Sınıf/Öğrenci|Material/Class/Students|Material/Klasse/Lernende',
        row(start,'Atlas','—','0'),row('5A','Atlas','5A','24'),row('5B','Atlas','5B','21'))
    case 'real-estate':
      return demo('calendar','İlan/Ziyaret/Sorumlu|Listing/Viewing/Agent|Inserat/Besichtigung/Makler',
        row(start,'#108','—','—'),row('11.05, 14:00','#108','11.05, 14:00','Ekin'),row('12.05, 10:00','#108','12.05, 10:00','Ada'))
    case 'non-profits':
      return calc('Fon/Harcama/Kalan/Atlas projesinin fondaki payı/Eksik belge|Fund/Expense/Balance/Atlas project share of fund/Missing document|Fonds/Ausgaben/Restbetrag/Anteil des Projekts Atlas am Fonds/Fehlender Beleg',[0,200,650],
        n=>[euro(n),euro(1000),euro(n),euro(1000-n),num(n/10)+'%',
          n===0 ? '—' : n===200 ? 'Ulaşım fişi|Travel receipt|Fahrtbeleg' : 'Malzeme faturası|Materials invoice|Materialrechnung'])
  }
}
