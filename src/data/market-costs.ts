type LocalText = [tr: string, en: string, de: string]

// Fictional euro budgets and output counts for a common period.
// The alternative has a fixed budget across both selectable scenarios.
export interface CostModel {
  base: number
  count: number
  cost: number
  planned: number
  limited: number
  unit: LocalText
  idea: LocalText
  setting: LocalText
  delay: LocalText
}
export const costs: Record<string, CostModel> = {
  "focus_ai": {
    "base": 400,
    "count": 8000,
    "cost": 540,
    "planned": 13500,
    "limited": 9000,
    "unit": [
      "Zamanında kabul edilen yanıt",
      "Accepted response within deadline",
      "Pünktliche, akzeptierte Antwort"
    ],
    "idea": [
      "Bir işlemcinin ticari değeri, müşterinin mevcut modeliyle kaç ek kullanıcıya hizmet verebildiğine bağlı olabilir. Yazılım ekibi her yeni sürüm için baştan uyarlama yapıyorsa hız avantajının bir kısmını bu çalışma tüketir. Farklı modellerde aynı araçları kullanabilen bir sağlayıcı, uyarlama giderini daha geniş bir müşteri tabanına yayabilir.",
      "The commercial case rests on serving additional users with a customer’s existing model. Reworking software for each release consumes part of any speed advantage. A supplier whose tools work across several models could spread adaptation costs across more customers.",
      "Entscheidend ist, wie viele weitere Nutzer sich mit dem vorhandenen Modell bedienen lassen. Wiederholte Softwareanpassungen je Version verbrauchen einen Teil des Geschwindigkeitsvorteils. Ein Anbieter mit modellübergreifenden Werkzeugen könnte den Aufwand auf mehr Kunden verteilen."
    ],
    "setting": [
      "Bir çeviri hizmeti iki sunucu düzenini aynı günün istekleriyle karşılaştırıyor. Günlük gider donanım kirasını, elektriği ve yazılım desteğini kapsıyor. Yalnız dil denetiminden geçen ve zamanında dönen yanıtlar sayılıyor.",
      "A translation service compares two server configurations against one day of requests. Daily spending covers equipment rental, electricity and software support. Only responses delivered on time and passing language checks count.",
      "Ein Übersetzungsdienst vergleicht zwei Servervarianten mit den Anfragen eines Tages. Tageskosten umfassen Miete, Strom und Softwarebetreuung. Nur pünktliche Antworten mit bestandener Sprachprüfung zählen."
    ],
    "delay": [
      "Uzun metinler aynı anda geldiğinde bellek daha erken doluyor. Bazı yanıtlar doğru olduğu hâlde geç kalıyor. Bu dağılım her gün görülüyorsa kapasite hesabında kısa örneklerle ölçülen hızı kullanmak yanıltıcı olur.",
      "Concurrent long texts fill memory sooner. Some correct answers miss the deadline. If this mix is typical, short sample texts would give a misleading capacity estimate.",
      "Gleichzeitig eintreffende lange Texte belegen den Speicher früher. Einige korrekte Antworten kommen zu spät. Bei dieser typischen Last würden kurze Testtexte die Kapazität überschätzen."
    ]
  },
  "focus_chips": {
    "base": 12000,
    "count": 600,
    "cost": 14400,
    "planned": 900,
    "limited": 640,
    "unit": [
      "Kabul edilen yonga",
      "Accepted chip",
      "Abgenommener Chip"
    ],
    "idea": [
      "Bir ölçüm aracının değeri, üreticinin hangi hatayı ne kadar erken fark edebildiğinde ortaya çıkabilir. Pakete girmeden ayrılan kusurlu bir parça, sonraki işlemlerin boşuna yapılmasını önleyebilir. Ancak ölçüm bütün hattı bekletiyorsa aynı araç günlük teslimatı düşürebilir. Alıcının ilk sorusu, testin hangi aşamada zaman kazandırdığıdır.",
      "Inspection tools create value when they catch defects early enough to avoid wasted processing. Rejecting a component before packaging can save downstream work. If testing holds up the line, the same tool can reduce daily deliveries. A buyer needs to know where the time saving occurs.",
      "Der Wert eines Prüfgeräts hängt vom Zeitpunkt der Fehlererkennung ab. Frühes Aussortieren vor der Montage erspart weitere Arbeit. Bremst die Prüfung die gesamte Linie, sinkt möglicherweise die Tageslieferung. Für Käufer zählt, an welcher Stelle Zeit gewonnen wird."
    ],
    "setting": [
      "Bir üretici aynı miktarda başlangıç malzemesiyle iki parti planlıyor. İkinci partinin bütçesinde yeni ölçüm hizmeti var. Ürün sınıfı ve kabul ölçütleri sabit kalıyor. Toplamlar paketleme ile son testi de içeriyor.",
      "A manufacturer plans two lots using equal input quantities. The second includes a new inspection service. Product grade and acceptance criteria remain fixed. Totals include packaging and final tests.",
      "Ein Hersteller plant zwei Lose mit gleicher Materialmenge. Das zweite enthält eine neue Prüfung. Produktklasse und Abnahmekriterien bleiben gleich. Die Summen enthalten Montage und Endtest."
    ],
    "delay": [
      "İkinci partide çok sayıda parça yeniden ölçüm bekliyor. Teslim gününe kadar kararı çıkmayan parçalar bu hesapta yer almıyor. Sonradan kabul edilenleri ayrı bir dönemde izlemek, gecikmeyle gerçek kaybı ayırır.",
      "Many parts in the second lot await retesting. Parts pending on delivery day are excluded. Recording later acceptances separately distinguishes delay from permanent loss.",
      "Viele Teile im zweiten Los warten auf Nachprüfung. Am Liefertag offene Teile zählen hier nicht. Spätere Freigaben separat zu erfassen trennt Verzögerung von endgültigem Verlust."
    ]
  },
  "focus_centres": {
    "base": 90000,
    "count": 60,
    "cost": 112000,
    "planned": 100,
    "limited": 70,
    "unit": [
      "Faturalanan kabin ayı",
      "Billed rack-month",
      "Abgerechneter Rackmonat"
    ],
    "idea": [
      "Bir veri merkezinin yeni salonuna ayrılan kaynak, müşteri ekipmanını çalıştırmaya başladığında karşılık bulur. Daha büyük bir bina her durumda daha erken gelir sağlamaz. Birbirinden bağımsız teslim edilebilen salonlar, işletmecinin ilk müşteriden öğrendiği güç ve soğutma ihtiyacını sonraki bölümlere yansıtmasına olanak verebilir.",
      "Investment in a data hall starts to earn revenue as customers bring equipment online under usage contracts. A larger building does not guarantee earlier income. Independently commissioned halls let operators adapt later sections to the power and cooling needs revealed by initial customers.",
      "Bei nutzungsabhängigen Verträgen entstehen Erlöse mit der Inbetriebnahme der Kundengeräte. Mehr Fläche garantiert keinen früheren Umsatz. Getrennt übergebene Hallen erlauben es, den tatsächlichen Strom- und Kühlbedarf erster Kunden beim weiteren Ausbau zu berücksichtigen."
    ],
    "setting": [
      "İki yerleşim seçeneğinde bir ay boyunca kullanılan kabinleri karşılaştırın. Tam ay kullanılan bir kabin bir birim sayılır. Sabit bina gideri, soğutma ve bakım bütçesi aynı döneme ait. Müşteri elektriği ayrıca ödeniyor.",
      "Compare two layouts for a month. One rack occupied for the full month counts as one unit. Building, cooling and maintenance costs cover the same period. Customers pay for their own power separately.",
      "Vergleichen Sie zwei Anordnungen für einen Monat. Ein durchgehend belegtes Rack zählt als Einheit. Gebäude, Kühlung und Wartung betreffen denselben Zeitraum. Kunden zahlen Strom separat."
    ],
    "delay": [
      "Bir müşterinin ağ bağlantısı sonraki aya kalırsa hazır kabinlerin bir bölümü faturalanamıyor. Bina ve bakım giderleri devam ediyor. Sözleşmedeki başlangıç koşulu değişirse bu senaryonun sonucu da değişir.",
      "A customer’s network delay leaves some ready racks unbilled. Building and maintenance expenses continue. A different contractual start condition would change this result.",
      "Ein verspäteter Netzanschluss lässt fertige Racks unberechnet. Gebäude- und Wartungskosten laufen weiter. Eine andere vertragliche Startbedingung würde das Ergebnis verändern."
    ]
  },
  "focus_cloud": {
    "base": 720,
    "count": 6000,
    "cost": 900,
    "planned": 10000,
    "limited": 6000,
    "unit": [
      "Tamamlanan sipariş",
      "Completed order",
      "Abgeschlossene Bestellung"
    ],
    "idea": [
      "Değişken talepte kaynakları zamanında açıp kapatabilmek maliyeti etkiler. Kampanya için ayrılan kapasite ertesi gün de açık kalırsa sipariş sayısı düşerken fatura yüksek kalabilir. Bu nedenle kullanım kayıtlarını satış takvimiyle eşleştirebilen bir hizmet, satın alma ekibinin hangi saatlere bütçe ayıracağını görmesine yardımcı olabilir.",
      "When demand varies, timing capacity changes matters. Leaving promotional capacity running after a sale can keep bills high as orders fall. A service that connects usage logs to the sales calendar could help purchasing teams decide which hours to reserve.",
      "Bei wechselnder Nachfrage zählt der Zeitpunkt der Bereitstellung. Bleibt Aktionskapazität danach bestehen, sinken Bestellungen bei hohen Kosten. Ein Abgleich von Nutzung und Verkaufskalender könnte dem Einkauf bei der Auswahl von Reservierungszeiten helfen."
    ],
    "setting": [
      "Mağaza iki farklı kapasite paketi için günlük bütçe ayırıyor. Her iki pakette de işlem, veri aktarımı ve günlük kayıt saklama giderleri sabit bir sınıra kadar dahil. Aynı müşterinin yeniden denemeleri tek sipariş sayılıyor.",
      "A shop budgets for two daily capacity packages. Both include processing, transfers and log storage up to fixed limits. Repeated attempts for the same order count once.",
      "Ein Geschäft kalkuliert zwei Tagespakete. Beide enthalten Verarbeitung, Übertragung und Protokollspeicher innerhalb fester Grenzen. Wiederholte Versuche derselben Bestellung zählen einmal."
    ],
    "delay": [
      "Kampanya geç başlarsa ayrılan saatlerin bir bölümü boş kalıyor. Kullanılmayan saatler sonraki güne aktarılamıyor. Kısa süreli kapasite kiralamak hangi sipariş düzeyinde daha uygun olur?",
      "A late launch leaves prepaid hours unused. They cannot roll over to tomorrow. At what volume would short-term capacity be cheaper?",
      "Ein später Start lässt bezahlte Stunden ungenutzt. Sie verfallen am Tagesende. Ab welcher Bestellmenge wäre eine kurzfristige Buchung günstiger?"
    ]
  },
  "focus_power": {
    "base": 6000,
    "count": 50000,
    "cost": 7500,
    "planned": 75000,
    "limited": 50000,
    "unit": [
      "Teslim edilen kilovatsaat",
      "Kilowatt-hour delivered",
      "Gelieferte Kilowattstunde"
    ],
    "idea": [
      "Bir sanayi müşterisi için yeni üretimin değeri, vardiya sırasında karşılayabildiği ihtiyaca bağlıdır. Tüketim saatleri ile üretim saatleri örtüşmüyorsa depolama ya da iş planının değişmesi gündeme gelir. İki seçenek için de maliyeti, aynı noktaya ulaşan ve işletmenin gerçekten kullandığı elektrik üzerinden karşılaştırmak gerekir.",
      "For an industrial buyer, generation matters when it meets a shift’s demand. A timing mismatch raises the choice between storage and rescheduling production. Compare both options at one delivery point using electricity the facility actually consumes.",
      "Für industrielle Abnehmer zählt die Deckung des Schichtbedarfs. Bei zeitlichen Lücken kommen Speicherung oder geänderte Arbeitszeiten infrage. Vergleichen Sie beide anhand des tatsächlich verbrauchten Stroms am selben Übergabepunkt."
    ],
    "setting": [
      "Bir tesis aylık iki sabit kapasite teklifini inceliyor. Tutarlar bağlantı, bakım ve üretim hizmetini kapsıyor. Ölçüm noktası fabrika girişindeki sayaç. Fazla üretimin satışından gelir varsayılmıyor.",
      "A plant compares two fixed monthly capacity offers. Fees cover connection, maintenance and generation services. Measurement takes place at the factory meter. The example assumes no income from selling surplus power.",
      "Ein Betrieb vergleicht zwei monatliche Festangebote für Anschluss, Wartung und Erzeugung. Gemessen wird am Werkseingang. Für überschüssigen Strom wird kein Verkaufserlös angenommen."
    ],
    "delay": [
      "Yeni vardiya geç başlarsa ek kapasitenin bir bölümü kullanılmıyor. Aylık sözleşme bedeli değişmiyor. Fazlayı başka bir tüketiciye yönlendirme olanağı varsa bunun koşulları ayrı incelenmeli.",
      "If a new shift starts late, some capacity goes unused. The monthly fee remains fixed. Assess any option to redirect the surplus separately.",
      "Ein späterer Schichtbeginn lässt Kapazität ungenutzt. Der Monatspreis bleibt gleich. Prüfen Sie die Bedingungen einer anderweitigen Nutzung gesondert."
    ]
  },
  "focus_security": {
    "base": 4800,
    "count": 120,
    "cost": 6000,
    "planned": 200,
    "limited": 125,
    "unit": [
      "İncelemesi doğrulanan olay",
      "Verified case review",
      "Bestätigte Fallprüfung"
    ],
    "idea": [
      "Bir kurum, güvenlik hizmeti alırken uzmanların hangi işi daha kısa sürede tamamlayabildiğini görmek ister. Birbiriyle ilişkili bildirimlerin aynı kayıtta toplanması tekrar okumayı azaltabilir. Bunun karşılığında inceleyen kişi, farklı bildirimlerin neden birleştirildiğini görebilmeli ve gerekirse ayrı değerlendirme isteyebilmelidir.",
      "A security buyer needs to understand which tasks specialists can finish sooner. Combining related notices could reduce repeated reading. Reviewers need to see why notices were grouped and request a separate assessment where needed.",
      "Beim Einkauf von Sicherheitsdiensten zählt, welche Aufgaben Fachkräfte schneller abschließen. Gebündelte Meldungen können doppelte Arbeit reduzieren. Prüfende brauchen nachvollziehbare Gründe und die Möglichkeit, getrennte Bewertungen anzufordern."
    ],
    "setting": [
      "İki ekip aynı kapsamda ve benzer zorluktaki kayıtları bir ay boyunca inceliyor. Giderler lisans ve ekip süresini kapsıyor. İkinci bir görevlinin kontrol etmediği kapanışlar sayıya girmiyor.",
      "Two teams review comparable cases for one month with the same scope. Costs include licences and staff time. Closures without a second check do not count.",
      "Zwei Teams prüfen einen Monat lang vergleichbare Fälle im selben Umfang. Die Kosten umfassen Lizenzen und Arbeitszeit. Abschlüsse ohne zweite Prüfung zählen nicht."
    ],
    "delay": [
      "Bazı bildirimler yanlış gruplandığı için uzmanlar kayıtları elle ayırıyor. Aynı aylık kaynakla daha az inceleme tamamlanıyor. Önce hangi tür kayıtların fazladan zaman gerektirdiğini araştırın.",
      "Reviewers manually separate incorrectly grouped reports. The same monthly resources cover fewer cases. Identify the types that require additional work first.",
      "Fachkräfte trennen falsch zugeordnete Meldungen von Hand. Das Monatsbudget reicht für weniger Fälle. Prüfen Sie zuerst, welche Vorgänge mehr Zeit benötigen."
    ]
  },
  "focus_robotics": {
    "base": 3600,
    "count": 1800,
    "cost": 4800,
    "planned": 3200,
    "limited": 2000,
    "unit": [
      "Sevke hazır paket",
      "Parcel ready for dispatch",
      "Versandfertiges Paket"
    ],
    "idea": [
      "Bir robot hücresinin başka bir hatta kurulabilmesi, satış sonrasında ne kadar özel mühendislik gerektirdiğine bağlıdır. Aynı tutucu ve görüntüleme düzeni farklı ürün boyutlarına uyum sağlıyorsa ikinci kurulum daha az hazırlık gerektirebilir. Bu iddiayı sınamak için yeni bir ürün geldiğinde ayarlamayı kimin yaptığını ve hattın ne kadar beklediğini inceleyin.",
      "The effort to replicate a robotic cell depends on custom engineering after sale. A gripper and camera arrangement covering several sizes could shorten preparation. To test that proposition, observe who adapts the system to a new product and how long the line waits.",
      "Die Übertragung einer Roboterzelle hängt vom Aufwand nach dem Verkauf ab. Greifer und Kameras für mehrere Größen könnten die Einrichtung verkürzen. Prüfen Sie bei einem neuen Produkt, wer die Anpassung übernimmt und wie lange die Linie wartet."
    ],
    "setting": [
      "Bir paketleme işletmesi aynı uzunluktaki iki vardiyayı karşılaştırıyor. Bütçe makine kirasını, ekibi ve bakım payını içeriyor. Paketler etiket ve ağırlık denetiminden sonra sayılıyor. Ambalaj malzemesi iki seçenekte aynı birim fiyattan alınıyor ve hesaba katılmıyor.",
      "A packing business compares equal shifts. Budgets include rental, staffing and maintenance. Parcels count after label and weight checks. Packaging materials cost the same per unit and are excluded.",
      "Ein Verpackungsbetrieb vergleicht gleich lange Schichten. Miete, Personal und Wartung sind enthalten. Pakete zählen nach Etiketten- und Gewichtskontrolle. Preisgleiches Verpackungsmaterial bleibt außen vor."
    ],
    "delay": [
      "Kısa siparişler arttığında ürün değişimi için daha sık duruş gerekiyor. Robot hareket hâlindeyken aynı hızda çalışıyor. Vardiya toplamında ise daha az paket çıkıyor.",
      "Small orders require more changeovers. The robot still moves at the same speed, yet fewer parcels leave the shift.",
      "Kleine Aufträge erfordern mehr Umrüstungen. Der Roboter arbeitet gleich schnell, doch je Schicht werden weniger Pakete fertig."
    ]
  },
  "focus_software": {
    "base": 3200,
    "count": 400,
    "cost": 4200,
    "planned": 700,
    "limited": 420,
    "unit": [
      "Düzeltmesiz kapanan talep",
      "Request closed without correction",
      "Abschluss ohne Korrektur"
    ],
    "idea": [
      "Bir yazılımın ikinci birime yayılması, ilk kurulumda tanımlanan kuralların ne kadarının paylaşılabildiğini gösterir. Her yeni müşteri için ayrı bir sürüm gerekiyorsa güncellemelerin maliyeti artabilir. Ortak bir üründe onay sınırını yönetici değiştirebiliyorsa küçük ayarlar için geliştirici bekleme süresi azalabilir.",
      "A second deployment reveals how many rules can be shared. Maintaining separate versions for every customer could make updates costly. Letting managers adjust approval limits in one shared product could reduce waits for minor changes.",
      "Eine zweite Einführung zeigt, welche Regeln übertragbar sind. Eigene Versionen je Kunde könnten Aktualisierungen verteuern. Kann die Leitung Freigabegrenzen selbst anpassen, sinkt möglicherweise die Wartezeit auf kleinere Änderungen."
    ],
    "setting": [
      "Satın alma ekibi mevcut uygulamayla yeni aboneliği karşılaştırıyor. Aylık tutarlara destek ve yönetim emeği dahil. Yanlış birime gidip geri dönen talepler ilk seferde tamamlanmış sayılmıyor.",
      "A purchasing team compares its existing tool with a new subscription. Monthly costs include support and administration. Requests returned by the wrong department count as rework.",
      "Der Einkauf vergleicht die bisherige Anwendung mit einem neuen Abo. Monatssummen enthalten Betreuung und Verwaltung. Rückläufer aus der falschen Abteilung gelten als Nacharbeit."
    ],
    "delay": [
      "Yeni şubenin onay kuralları aktarılmadığı için çalışanlar talepleri tekrar giriyor. İlk ayın sayısını kalıcı sonuç saymadan önce kurallar düzeltildikten sonraki ayı inceleyin.",
      "Missing branch rules force staff to re-enter requests. Check the month after correction before treating first-month performance as typical.",
      "Fehlende Filialregeln erzwingen neue Eingaben. Prüfen Sie den Monat nach der Korrektur, bevor Sie den ersten Monat als typisch einstufen."
    ]
  },
  "focus_finance": {
    "base": 1500,
    "count": 5000,
    "cost": 2000,
    "planned": 10000,
    "limited": 5000,
    "unit": [
      "Eşleşen satıcı ödemesi",
      "Reconciled seller payout",
      "Zugeordnete Händlerauszahlung"
    ],
    "idea": [
      "Bir ödeme altyapısının değeri, hatalı kayda rastlandığında düzeltmenin kaç kurum arasında dolaştığında görülebilir. Pazaryeri, banka ve satıcı aynı işlem numarasına ulaşabiliyorsa açıklama istemek için gereken süre kısalabilir. Özellikle kısmi iadelerde ilk siparişin hangi kısmının açık kaldığını görebilmek önemlidir.",
      "The value of payments infrastructure becomes clearer when an error crosses organisational boundaries. A shared reference across marketplace, bank and seller could shorten investigations. For partial refunds, identifying the outstanding part of the order is particularly useful.",
      "Bei Fehlern zeigt sich, wie viele Stellen eine Korrektur durchläuft. Eine gemeinsame Referenz für Marktplatz, Bank und Händler könnte Rückfragen verkürzen. Bei Teilerstattungen zählt die Zuordnung zum offenen Bestellanteil."
    ],
    "setting": [
      "İki aylık hizmet paketini aynı satıcı grubu için karşılaştırın. Bedel, sabit altyapı ve kontrol ekibi giderini kapsıyor. Bankanın tutara bağlı işlem ücreti bu örneğin dışında. Her ödeme yalnız bir kez sayılıyor.",
      "Compare two monthly packages for the same seller group. The fee includes infrastructure and review staff. Variable bank fees are excluded. Each payout counts once.",
      "Vergleichen Sie zwei Monatspakete für dieselbe Händlergruppe. Infrastruktur und Prüfteam sind enthalten. Variable Bankgebühren bleiben außen vor. Jede Auszahlung zählt einmal."
    ],
    "delay": [
      "İade kayıtlarında sipariş numarası eksikse bazı ödemeler ay sonuna kadar eşleşmiyor. Ertesi ay kapanan farkları yeni ödemelerden ayırarak gecikmenin etkisini ölçün.",
      "Missing order references leave some payouts unmatched at month end. Separate later corrections from new payouts to measure the delay.",
      "Fehlende Bestellnummern lassen Zahlungen zum Monatsende offen. Trennen Sie spätere Korrekturen von neuen Auszahlungen, um die Verzögerung zu messen."
    ]
  },
  "focus_ads": {
    "base": 1200,
    "count": 80,
    "cost": 1650,
    "planned": 150,
    "limited": 100,
    "unit": [
      "Tahmini ek sipariş",
      "Estimated incremental order",
      "Geschätzte Zusatzbestellung"
    ],
    "idea": [
      "Bir ölçüm hizmetinin alıcıya katkısı, bütçenin hangi kısmını yeniden dağıtabildiğiyle değerlendirilebilir. Aynı kullanıcı birkaç ilanda görünüyorsa son tıklamaya bakan bir rapor önceki etkileşimleri dışarıda bırakabilir. Karşılaştırma grubunu baştan tanımlayan bir ölçüm, kampanya olmadan gerçekleşebilecek siparişleri hesaba katmayı kolaylaştırır.",
      "Measurement is useful when it informs budget allocation. A last-click report can miss earlier interactions across several ads. Defining a comparison group upfront helps estimate how many orders might have happened without the campaign.",
      "Messung hilft bei der Verteilung des Budgets. Ein Bericht zum letzten Klick kann frühere Kontakte übersehen. Eine vorab definierte Vergleichsgruppe erleichtert die Schätzung der Käufe ohne Kampagne."
    ],
    "setting": [
      "Bir mağaza eşit süreli iki kampanya düşünüyor. Bütçeler içerik ve reklam alanını kapsıyor. Ek sipariş, eşit büyüklükteki iki grupta iade sonrası kalan sipariş sayılarının farkı olarak tahmin ediliyor.",
      "A shop considers campaigns of equal duration. Budgets cover creative and placement. Incremental orders are estimated from the difference in retained orders between equally sized groups.",
      "Ein Geschäft erwägt gleich lange Kampagnen. Gestaltung und Schaltung sind enthalten. Die Differenz nach Retouren zwischen gleich großen Gruppen dient als Schätzung zusätzlicher Käufe."
    ],
    "delay": [
      "Karşılaştırma grubunun da aynı hafta daha fazla alışveriş yaptığını varsayın. Bu durumda kampanyaya bağlanabilecek fark küçülür. Tek bir denemeden kesin satış etkisi çıkarılamaz.",
      "Assume the comparison group also shops more that week. The estimated difference shrinks. One trial cannot establish a precise sales effect.",
      "Kauft auch die Vergleichsgruppe mehr, sinkt die geschätzte Differenz. Ein einzelner Test erlaubt keine genaue Aussage zum Verkaufseffekt."
    ]
  },
  "focus_defence": {
    "base": 18000,
    "count": 60,
    "cost": 24000,
    "planned": 100,
    "limited": 75,
    "unit": [
      "Eğitimi tamamlayan kişi",
      "Participant completing training",
      "Person mit Schulungsabschluss"
    ],
    "idea": [
      "Uzun ömürlü ekipmanlarda eğitim materyalinin güncel kalması, destek hizmetinin sürekliliği açısından önem taşıyabilir. Farklı sürümlere ait belgeler aynı kılavuzda karışıyorsa eğitim sağlayıcısı her yeni grupta ek hazırlık yapar. İnceleme, kamuya açık hizmet kapsamıyla sınırlı tutulabilir.",
      "Current training materials can help sustain support for long-lived equipment. If one manual mixes product versions, the provider may need extra preparation for every cohort. A review can stay within the public description of services.",
      "Aktuelles Lehrmaterial kann den langfristigen Service unterstützen. Vermischt ein Handbuch mehrere Versionen, kann jeder Kurs neue Vorbereitung erfordern. Die Betrachtung lässt sich auf öffentlich beschriebene Leistungen begrenzen."
    ],
    "setting": [
      "Kurgusal bir kamu kurumu iki eğitim teklifinin yıllık giderini inceliyor. Tutarlar eğitmen, sınıf ve belge güncellemesini içeriyor. Katılım kaydı tamamlanan her kişi bir kez sayılıyor.",
      "A fictional public body reviews annual costs for two training options. Fees include tutors, classrooms and documentation updates. Each participant with a complete attendance record counts once.",
      "Eine fiktive Behörde prüft die Jahreskosten zweier Schulungsangebote. Lehrkräfte, Räume und aktualisierte Unterlagen sind enthalten. Jede Person mit vollständiger Teilnahme zählt einmal."
    ],
    "delay": [
      "Eğitim takvimi değiştiğinde bazı koltuklar boş kalıyor. Sabit yıllık bedel aynı kalıyor. Kullanılmayan hakların devri tekliflerde yer alıyorsa sonraki yılın bütçesini ayrıca inceleyin.",
      "Rescheduling leaves places empty at a fixed annual fee. If unused places carry over, examine next year’s budget separately.",
      "Terminverschiebungen lassen Plätze zum festen Jahrespreis frei. Bei Übertragbarkeit prüfen Sie das Folgejahr gesondert."
    ]
  },
  "focus_biotech": {
    "base": 6400,
    "count": 160,
    "cost": 8400,
    "planned": 280,
    "limited": 175,
    "unit": [
      "Kaynağı doğrulanan kayıt",
      "Source-verified record",
      "Eintrag mit geprüfter Quelle"
    ],
    "idea": [
      "Araştırma belgelerini yöneten bir hizmet, daha önce yanıtlanmış bir soruyu yeniden incelemek için gereken zamanı kısaltabilir. Bir düzeltme yayınlandığında hangi raporların etkilendiğini bulmak, belge sayısı arttıkça önem kazanır. Bu hizmeti değerlendirmek için örnek bir kaynağın ilk sürümünden güncel özetine kadar izlenebildiğine bakılabilir.",
      "A documentation service could shorten repeated reviews of research questions. Finding reports affected by corrections matters as collections grow. One way to assess the service is to trace a public source from its first version to the current summary.",
      "Ein Dokumentendienst könnte wiederholte Prüfungen verkürzen. Bei wachsenden Beständen wird die Zuordnung von Korrekturen wichtiger. Verfolgen Sie dafür eine öffentliche Quelle von der Erstfassung bis zur aktuellen Zusammenfassung."
    ],
    "setting": [
      "Bir arşiv ekibi iki erişim seçeneğinin aylık giderini karşılaştırıyor. Tutarlar erişim, katalog düzenleme ve gözden geçirme emeğini içeriyor. Kaynak belgesi ve sürüm tarihi doğrulanmış kayıtlar sayılıyor. Bilimsel sonuçlar bu hesapta değerlendirilmiyor.",
      "An archive team compares two monthly access options. Costs include access, cataloguing and review. Records count once source and version dates are verified. The calculation does not assess scientific outcomes.",
      "Ein Archivteam vergleicht zwei Monatspakete für Zugang, Katalogisierung und Prüfung. Einträge zählen nach Prüfung von Quelle und Versionsdatum. Wissenschaftliche Ergebnisse bleiben außerhalb der Rechnung."
    ],
    "delay": [
      "Eski belgelerin sürüm tarihleri eksikse daha çok kaydın elle incelenmesi gerekiyor. Bu durumda yeni yayınlarla eski koleksiyonları ayrı değerlendirmek arşiv yükünü açıklamaya yardımcı olabilir.",
      "Missing version dates require more manual checks. Separating older collections from recent publications could help explain the workload.",
      "Fehlende Versionsdaten erfordern mehr Handarbeit. Eine Trennung älterer Bestände und neuer Veröffentlichungen hilft bei der Einordnung des Aufwands."
    ]
  },
  "focus_space": {
    "base": 2400,
    "count": 600,
    "cost": 3000,
    "planned": 1000,
    "limited": 500,
    "unit": [
      "Kullanılabilir kilometrekare",
      "Usable square kilometre",
      "Nutzbarer Quadratkilometer"
    ],
    "idea": [
      "Bir uydu hizmetinin müşteri için değeri teslim edilen dosya miktarından çok karar tarihine yetişen kapsama bağlı olabilir. Aynı görüntünün birden fazla müşteriye lisanslanabilmesi, tek çekim için gereken kaynağın paylaşılmasını sağlayabilir. Bunun için müşterilerin istediği zaman aralıkları ve kullanım koşulları birbiriyle uyumlu olmalıdır.",
      "For an imagery buyer, useful coverage by a deadline may matter more than file volume. Licensing one image to multiple users could spread acquisition costs if time windows and usage terms align.",
      "Für Bildkunden kann rechtzeitige Abdeckung wichtiger sein als Datenmenge. Mehrfache Lizenzierung einer Aufnahme könnte Kosten verteilen, sofern Zeitfenster und Nutzungsrechte zusammenpassen."
    ],
    "setting": [
      "Bir harita ekibi aynı bölgeyi kapsayan iki çekim paketi değerlendiriyor. Fiyatlar işlenmiş görüntüyü ve kullanım iznini içeriyor. Yalnız harita gününe yetişen, ayrıntıları seçilebilen alan sayılıyor. Örtüşen alanlar bir kez hesaba giriyor.",
      "A map team evaluates two packages for one region. Prices include processing and rights. Only distinct areas clearly visible by the update deadline count. Overlap counts once.",
      "Ein Kartenteam vergleicht zwei Pakete derselben Region samt Bearbeitung und Rechten. Nur bis zum Stichtag erkennbare Flächen zählen. Überlappungen zählen einmal."
    ],
    "delay": [
      "İstenen bölgede bulut örtüsü görüntünün bir kısmını kapatıyor. Yeni çekim harita gününden sonra teslim ediliyor. Sonraki güncelleme için saklanan alan bu dönemin maliyetini düşürmüyor.",
      "Cloud cover obscures part of the region. A replacement arrives after publication. Coverage held for a later update does not reduce this period’s costs.",
      "Wolken verdecken einen Teil der Region. Ersatz kommt nach Veröffentlichung. Für später vorgemerkte Flächen senken die aktuellen Kosten nicht."
    ]
  },
  "focus_mobility": {
    "base": 8500,
    "count": 1700,
    "cost": 10800,
    "planned": 2700,
    "limited": 1800,
    "unit": [
      "Tamamlanan yolculuk",
      "Completed passenger journey",
      "Abgeschlossene Personenfahrt"
    ],
    "idea": [
      "Bir yerleşkede ulaşım hizmetinin genişlemesi, araçların gün boyunca farklı yolcu gruplarına hizmet verebilmesine bağlı olabilir. Öğrenciler ve çalışanlar aynı saatte yola çıkıyorsa ek araçlar kısa bir süre için gerekli olur. Saatler ayrışıyorsa aynı filo yeni duraklara ulaşabilir. Bu iki durumun personel ve bekleme maliyeti farklıdır.",
      "A campus shuttle could expand by serving different groups throughout the day. Simultaneous staff and student departures may require extra vehicles briefly. Staggered travel might let the same fleet cover new stops. Staffing and waiting costs differ.",
      "Ein Campusdienst könnte über den Tag verschiedene Gruppen bedienen. Gleichzeitige Abfahrten erfordern eventuell kurzzeitig mehr Fahrzeuge. Versetzte Zeiten könnten weitere Halte ermöglichen. Personalaufwand und Wartezeiten unterscheiden sich."
    ],
    "setting": [
      "Bir işletme iki servis teklifinin aylık bedelini inceliyor. Her teklif araç, personel, enerji ve sözleşmedeki yedek hizmeti içeriyor. Başlangıç ve varış durağı arasında taşınan her yolcu bir yolculuk sayılıyor. Boş dönüşler gider içinde kalıyor.",
      "An operator compares two monthly shuttle offers covering vehicles, staff, energy and backup. Each passenger reaching their destination counts as one journey. Costs include empty returns.",
      "Ein Betreiber vergleicht zwei Monatspakete mit Fahrzeugen, Personal, Energie und Ersatzdienst. Jeder Fahrgast am Ziel zählt als eine Fahrt. Leerfahrten sind eingerechnet."
    ],
    "delay": [
      "Dersler aynı anda bittiğinde araçlar kısa sürede doluyor. Günün kalanında daha az yolcu taşınıyor. Toplam boş koltuk sayısı, yoğun saatte araç bekleyen yolcuyu göstermeyebilir.",
      "Classes end together and vehicles fill quickly. Fewer people travel during the rest of the day. Spare seats overall may conceal waiting passengers at peak times.",
      "Gleichzeitiges Unterrichtsende füllt Fahrzeuge schnell. Später fahren weniger Personen. Freie Plätze im Tagesmittel können wartende Fahrgäste zur Spitze verdecken."
    ]
  },
  "focus_quantum": {
    "base": 3000,
    "count": 100,
    "cost": 3800,
    "planned": 190,
    "limited": 95,
    "unit": [
      "Ders içinde biten alıştırma",
      "Exercise finished during class",
      "Im Unterricht beendete Übung"
    ],
    "idea": [
      "Kuantum bilişim hizmetinin eğitim pazarındaki değeri, sınırlı cihaz süresinin birden çok sınıfa nasıl paylaştırılabildiğinde görülebilir. Öğretmen hazırlık ve değerlendirme işlerini cihaz rezervasyonundan ayırabilirse öğrenciler ayrılan zamanı daha verimli kullanabilir. Bu öneri, belirli bir eğitim ihtiyacı üzerinden sınanabilir.",
      "For teaching, a service could create value by sharing limited device time across classes. Separating preparation and marking from the reservation might give students more productive access. This proposition can be tested against a specific teaching requirement.",
      "Im Unterricht kann die Aufteilung begrenzter Gerätezeit auf mehrere Kurse wertvoll sein. Getrennte Vorbereitung und Bewertung könnten mehr Übungszeit ermöglichen. Das lässt sich an einem konkreten Lehrbedarf prüfen."
    ],
    "setting": [
      "Bir kurum dönemlik iki laboratuvar paketi inceliyor. Ücrete erişim, eğitmen hazırlığı ve destek dahil. Aynı öğrenme hedefini karşılayan, ders sırasında sonuçlanan her çalışma bir kez sayılıyor.",
      "An institution compares two laboratory packages for a term. Fees include access, preparation and support. Each exercise meeting the same learning goal within class time counts once.",
      "Eine Einrichtung vergleicht zwei Semesterpakete für Zugang, Vorbereitung und Betreuung. Jede fristgerecht beendete Übung mit demselben Lernziel zählt einmal."
    ],
    "delay": [
      "Cihaz kuyruğu uzayınca bazı sonuçlar ders sonrasında geliyor. Öğrenciler daha sonra çalışmayı bitirebilse de sınıf içi hedefe ulaşılmıyor. Evde tamamlanan alıştırmalar ayrıca değerlendirilebilir.",
      "A longer queue pushes results past class time. Students may finish later, missing the classroom goal. Assess work completed at home separately.",
      "Eine längere Warteschlange verschiebt Ergebnisse über die Unterrichtszeit hinaus. Später abgeschlossene Übungen lassen sich als Eigenarbeit gesondert bewerten."
    ]
  },
  "industry_construction": {
    "base": 9000,
    "count": 120,
    "cost": 11200,
    "planned": 175,
    "limited": 125,
    "unit": [
      "Kabul edilen panel",
      "Accepted panel",
      "Abgenommene Platte"
    ],
    "idea": [
      "Bir atölye, kesim öncesinde çizim sürümünü doğrulayan bir kontrol noktası kurmayı değerlendirebilir. Bu kontrolün yararı, tekrar kesilmesi gereken parça sayısı düştüğünde ortaya çıkar. Belgeleri beklerken boş kalan makine saatleri ise aynı kararın maliyetidir. İki etkiyi aynı imalat dönemi içinde ölçmek gerekir.",
      "A workshop might check drawing versions before cutting. Fewer replacement cuts could justify the check. Machine time lost waiting for confirmation belongs to the same decision. Measure both effects within one production period.",
      "Eine Werkstatt könnte vor dem Zuschnitt die Planversion prüfen. Weniger Neuzuschnitte wären ein Vorteil. Maschinenstillstand bis zur Bestätigung gehört zu derselben Entscheidung. Messen Sie beides im selben Zeitraum."
    ],
    "setting": [
      "Cephe işi için iki alternatif üretim planını karşılaştırın. Her seçeneğin bir haftalık gideri ekip, makine ve kontrol ücretini içeriyor. Malzeme proje sahibi tarafından sağlanıyor. Ölçüsü onaylanmış teslimatlar sayılıyor.",
      "Compare two alternative weekly plans for façade work. Each week includes staff, machinery and inspection costs. The client supplies materials. Deliveries count once dimensions are accepted.",
      "Vergleichen Sie zwei Wochenpläne für Fassadenarbeiten. Die Wochenkosten enthalten Team, Maschinen und Kontrolle. Der Auftraggeber stellt Material. Nur maßlich abgenommene Lieferungen zählen."
    ],
    "delay": [
      "Bir kat için çizim onayı gecikirse ekip diğer katların işlerine geçiyor. Hazırlık tekrarı nedeniyle aynı bütçeyle daha az panel tamamlanıyor. Yeni sıraya geçiş süresini inceleyin.",
      "Delayed approval on one floor forces a switch to others. Repeated setup reduces output within budget. Check time spent switching plans.",
      "Späte Freigabe einer Etage erzwingt einen Wechsel. Erneute Einrichtung senkt die Stückzahl im Budget. Prüfen Sie die Umstellungszeit."
    ]
  },
  "industry_education": {
    "base": 2400,
    "count": 30,
    "cost": 3150,
    "planned": 45,
    "limited": 35,
    "unit": [
      "Kursa başlayan katılımcı",
      "Learner starting a course",
      "Person mit Kursbeginn"
    ],
    "idea": [
      "Bir eğitim kurumu kayıt dönemini uzatmadan daha fazla kişiye ulaşmak isteyebilir. Bekleme listesinde saat tercihini toplamak, boşalan yeri kabul edebilecek kişileri bulmayı kolaylaştırabilir. Bu tercihin ne zaman güncellendiği önemlidir. Eski bir tercih için yapılan aramalar kayıt ekibinin süresini tüketebilir.",
      "A provider may want to reach more learners within enrolment dates. Recording preferred times can help identify who can fill a vacancy. The update date matters because calls based on stale preferences consume staff time.",
      "Ein Anbieter möchte während der Anmeldung mehr Personen erreichen. Zeitwünsche können die Nachbesetzung erleichtern. Veraltete Angaben kosten jedoch Arbeitszeit für erfolglose Rückfragen."
    ],
    "setting": [
      "Bir okul mevcut ders saatleriyle ek akşam grubu içeren programı karşılaştırıyor. Bir dönemlik bütçe, eğitmen ve sınıf ücretini kapsıyor. İki ayrı tercih yapan öğrenci, ilk dersine geldiğinde yalnız bir kez sayılıyor.",
      "A school compares its timetable with an extra evening group. The term budget includes tutors and rooms. Learners listing several preferences count once when they first attend.",
      "Eine Schule vergleicht den Stundenplan mit einer zusätzlichen Abendgruppe. Das Semesterbudget umfasst Lehrkräfte und Räume. Personen mit mehreren Wünschen zählen beim ersten Besuch einmal."
    ],
    "delay": [
      "Akşam grubunu seçen bazı katılımcılar gündüz listesinden geçiyor. Geçiş yapanların yerleri dolmazsa yeni sınıfın toplam katılıma katkısı düşüyor.",
      "Some evening learners transfer from daytime classes. Unless their places are filled, the new class adds fewer learners overall.",
      "Einige wechseln vom Tageskurs zum Abendkurs. Bleiben ihre Plätze leer, wächst die Gesamtteilnahme weniger als erwartet."
    ]
  },
  "industry_health": {
    "base": 1600,
    "count": 200,
    "cost": 2100,
    "planned": 350,
    "limited": 210,
    "unit": [
      "Teyit edilen takvim değişikliği",
      "Confirmed schedule change",
      "Bestätigte Terminänderung"
    ],
    "idea": [
      "Birden çok şubesi olan bir klinik, oda takvimlerini tek yerden koordine etmeyi düşünebilir. Bu düzenleme tekrar aramaları azaltabilir. Ancak bir şubede uygun görünen saat diğer şubedeki görevli tarafından doğrulanmadan teklif edilirse danışma ekibinin yükü artabilir. İnceleme idari süreçle sınırlıdır.",
      "A multi-site clinic could centralise room coordination to reduce repeat calls. Offering slots before the receiving site confirms availability might increase workload. This example covers administration alone.",
      "Eine Klinik mit mehreren Standorten könnte Räume zentral koordinieren, um Rückfragen zu verringern. Vorzeitige Angebote ohne örtliche Bestätigung könnten Mehrarbeit verursachen. Das Beispiel betrifft die Verwaltung."
    ],
    "setting": [
      "Aylık iki danışma planında personel zamanı ve takvim yazılımı gideri karşılaştırılıyor. Görevli ile başvuranın aynı saat üzerinde anlaştığı değişiklikler sayılıyor. Birden çok arama tek değişikliğe bağlı kalıyor.",
      "Two monthly reception plans include staff and scheduling software. Changes count when both parties agree on a time. Multiple calls for one change count once.",
      "Zwei Monatspläne enthalten Personal und Kalendersoftware. Änderungen zählen bei beidseitiger Terminbestätigung. Mehrere Anrufe für eine Änderung zählen einmal."
    ],
    "delay": [
      "İkinci şube oda uygunluğunu geç bildirirse aynı talep için ek görüşmeler gerekebilir. Sonuçlanan değişiklik sayısı azalıyor. Hangi şubenin hangi bilgiyi beklediğini belirleyin.",
      "Late room confirmation at another site requires further calls. Fewer changes are finalised. Identify which information each site is waiting for.",
      "Späte Raumbestätigung führt zu Rückfragen. Weniger Änderungen werden abgeschlossen. Klären Sie, worauf jeder Standort wartet."
    ]
  },
  "industry_logistics": {
    "base": 1200,
    "count": 240,
    "cost": 1530,
    "planned": 360,
    "limited": 255,
    "unit": [
      "İlk denemede tam teslimat",
      "Complete first-attempt delivery",
      "Vollständige Erstzustellung"
    ],
    "idea": [
      "Bir dağıtım merkezi ikinci seferleri azaltmak için çıkışta sipariş bütünlüğünü kontrol edebilir. Ek kontrol, araç kapısında beklemeyi artırabilir. Buna karşılık müşterinin adresine yeniden gitme ihtiyacı azalabilir. Değişikliği değerlendirirken hem yükleme süresini hem gün sonunda eksik kalan adresleri takip edin.",
      "Checking orders before departure could reduce repeat trips while increasing loading delays. Track both loading time and addresses still missing deliveries at day end.",
      "Eine Vollständigkeitsprüfung vor Abfahrt könnte Zweitfahrten senken und Ladezeiten verlängern. Beobachten Sie Ladezeit und am Tagesende unvollständig belieferte Adressen gemeinsam."
    ],
    "setting": [
      "Aynı bölge için iki farklı dağıtım planı inceleniyor. Her seçeneğin tek günlük gideri araç, sürücü ve depo kontrolünü içeriyor. Aynı adrese ait üç koli birlikte teslim edilirse bir sipariş tamamlanıyor.",
      "Two daily delivery options cover the same area. Each includes vehicles, drivers and depot checks. Three parcels forming one order at one address count as a single completed delivery.",
      "Zwei Tagespläne betreffen dasselbe Gebiet. Jeder enthält Fahrzeuge, Fahrer und Lagerkontrollen. Drei Pakete einer Bestellung an derselben Adresse zählen als eine vollständige Zustellung."
    ],
    "delay": [
      "Araç çıkışının gecikmesi bazı teslim saatlerinin kaçmasına neden oluyor. Koliler tam olsa da ertesi gün yeniden gidilen adresler ilk deneme sayısına girmiyor.",
      "Late departure misses some delivery windows. Complete orders requiring a second visit are excluded from first-attempt totals.",
      "Späte Abfahrt verpasst einige Zeitfenster. Vollständige Bestellungen mit Zweitfahrt zählen nicht als Erstzustellung."
    ]
  },
  "industry_manufacturing": {
    "base": 4500,
    "count": 750,
    "cost": 5600,
    "planned": 1120,
    "limited": 800,
    "unit": [
      "İlk kontrolde kabul edilen parça",
      "Part accepted at first inspection",
      "Teil mit bestandener Erstprüfung"
    ],
    "idea": [
      "Bir üretim ekibi küçük partileri ortak bir sıraya alarak hazırlık sayısını azaltabilir. Bu tercih depo alanı ve teslim sırasını da etkiler. Başka müşteriye ait parçalar beklerken bir hattın hızlanması, işletmenin bütününde aynı iyileşmeyi getirmeyebilir. Öncelikli siparişlerin teslimini ayrı izleyin.",
      "Grouping small batches can reduce setup work and change storage needs. Faster production on one line may leave other customers waiting. Monitor priority deliveries separately.",
      "Gemeinsame Lose können Rüstaufwand und Lagerbedarf verändern. Eine schnellere Linie kann andere Kunden warten lassen. Beobachten Sie die Lieferung vorrangiger Aufträge gesondert."
    ],
    "setting": [
      "İki vardiya planında ekip, kontrol ve makine giderleri karşılaştırılıyor. Aynı ürün ailesi kullanılıyor. Düzeltmeye dönen parçalar ilk kontrolden geçmiş sayılmıyor. Malzeme iki planın da dışında tutuluyor.",
      "Two shift plans cover staff, inspection and machinery for the same product family. Reworked parts fail the first-pass criterion. Both plans exclude materials.",
      "Zwei Schichtpläne enthalten Personal, Prüfung und Maschinen für dieselbe Produktfamilie. Nacharbeit zählt nicht als bestandene Erstprüfung. Material bleibt jeweils außen vor."
    ],
    "delay": [
      "Acil siparişler planlanan sırayı bozarsa kalıp değişimi artıyor. Ek hazırlık için harcanan süreyle ilk kontrolde elenen parçaların etkisini ayrı ölçün.",
      "Urgent orders force extra tool changes. Measure the effects of setup time and rejected parts separately.",
      "Eilaufträge erfordern zusätzliche Werkzeugwechsel. Messen Sie die Folgen von Rüstzeit und Ausschuss getrennt."
    ]
  },
  "industry_nonprofit": {
    "base": 900,
    "count": 60,
    "cost": 1200,
    "planned": 100,
    "limited": 75,
    "unit": [
      "Tamamlanan gönüllü vardiyası",
      "Completed volunteer shift",
      "Abgeschlossene freiwillige Schicht"
    ],
    "idea": [
      "Bir kuruluş daha fazla gönüllüye ulaşmak için mahallelerde görev dağıtımını deneyebilir. Daha kısa yolculuklar katılımı kolaylaştırabilir. Buna karşılık her noktada ek görevli ve malzeme gerekebilir. Tamamlanan vardiya sayısı planlamaya yardımcı olur. Toplumsal etkiyi değerlendirmek için ayrıca faaliyet sonucuna bakmak gerekir.",
      "A charity might try local coordination. Shorter journeys could make attendance easier while adding supervision and supplies at each site. Shift counts aid planning. Community impact requires a separate review of outcomes.",
      "Lokale Koordination könnte Wege verkürzen und zugleich zusätzlichen Betreuungsaufwand schaffen. Schichtzahlen helfen bei der Planung. Für gesellschaftliche Wirkung sind die Ergebnisse der Tätigkeit gesondert zu betrachten."
    ],
    "setting": [
      "Aynı etkinlik için tek merkezli ve mahallelere dağıtılmış iki düzen düşünün. Giderler koordinasyon, ulaşım ve malzemeyi kapsıyor. Gönüllü emeğine parasal değer verilmiyor. Eşit süreli vardiyalar karşılaştırılıyor.",
      "Compare central and local arrangements for one event. Costs cover coordination, travel and materials. Volunteer time carries no monetary value in this calculation. Shifts are equally long.",
      "Vergleichen Sie zentrale und lokale Organisation einer Veranstaltung. Koordination, Fahrt und Material sind enthalten. Ehrenamtliche Zeit bleibt unbewertet. Schichten sind gleich lang."
    ],
    "delay": [
      "Bazı mahallelerde görevler dolmazsa hazırlanan malzeme kullanılmadan kalıyor. Bir sonraki etkinliğe aktarılabilecek malzemeyi belirleyin. Bu örnekte geri kazanım tutarı varsayılmıyor.",
      "Unfilled local shifts leave supplies unused. Identify items suitable for the next event. No recovery value is assumed here.",
      "Unbesetzte Schichten lassen Material übrig. Prüfen Sie eine weitere Verwendung. Ein Restwert wird hier nicht angesetzt."
    ]
  },
  "industry_property": {
    "base": 2800,
    "count": 40,
    "cost": 3600,
    "planned": 60,
    "limited": 45,
    "unit": [
      "İlk ziyarette tamamlanan bakım işi",
      "Repair completed on first visit",
      "Reparatur beim ersten Besuch"
    ],
    "idea": [
      "Bir yönetim şirketi aynı binadaki talepleri tek ekip ziyaretinde birleştirebilir. Parça ihtiyacı önceden biliniyorsa tekrar yolculuklar azalabilir. Bir işi diğerini bekletmeden tamamlamak gereken durumlarda ortak ziyaret tarihi işe yaramayabilir. Bu kararı değerlendirirken bekleme süresini ayrıca kaydedin.",
      "A manager could combine repairs in one building. Knowing parts requirements beforehand may reduce return trips. Jobs that cannot wait for others may require separate visits. Record waiting times independently.",
      "Eine Verwaltung kann Aufträge je Gebäude bündeln. Bekannter Teilebedarf könnte Folgefahrten sparen. Dringende Aufgaben brauchen womöglich eigene Termine. Erfassen Sie Wartezeiten getrennt."
    ],
    "setting": [
      "Bir aylık iki bakım planı karşılaştırılıyor. Ekip ve yol giderleri dahil. Yedek parçaları bina sahibi ayrıca karşılıyor. Aynı arızaya gelen birden çok bildirim tek bakım işi olarak sayılıyor.",
      "Two monthly plans include labour and travel. The owner pays separately for parts. Multiple reports of the same fault count as one repair.",
      "Zwei Monatspläne enthalten Arbeit und Anfahrt. Ersatzteile bezahlt der Eigentümer separat. Mehrere Meldungen derselben Störung zählen als ein Auftrag."
    ],
    "delay": [
      "Giriş izni bazı daireler için zamanında çıkmıyor. Ekip binaya ulaşsa bile başka gün tekrar gelmesi gerekiyor. Bu işleri ilk ziyarette tamamlananlardan ayırın.",
      "Some flats lack timely access approval. Staff reach the building but must return another day. Separate these tasks from first-visit completions.",
      "Für einige Wohnungen fehlt die Zugangszusage. Das Team erreicht das Gebäude, muss aber wiederkommen. Trennen Sie diese Fälle von Erstabschlüssen."
    ]
  },
  "industry_retail": {
    "base": 840,
    "count": 420,
    "cost": 1080,
    "planned": 720,
    "limited": 480,
    "unit": [
      "Zamanında hazırlanan sipariş",
      "Order ready on time",
      "Pünktlich vorbereitete Bestellung"
    ],
    "idea": [
      "Bir zincir mağaza, müşteriye yakın şubeyi otomatik olarak seçmek isteyebilir. Ancak şubedeki son ürün raftan satılmışsa yeni sipariş başka bir noktaya yönlendirilir. Şube seçimine son stok kontrolünün saatini eklemek bu riski görünür kılabilir. İyileştirmeyi değerlendirirken verilen sözü ve gerçekleşen hazırlık saatini karşılaştırın.",
      "A retailer might route orders to the nearest branch automatically. If the last item has sold, another branch must take over. Including the time of the last stock check could expose this risk. Compare promised and actual readiness.",
      "Eine Kette könnte die nächste Filiale automatisch auswählen. Ist das letzte Stück verkauft, muss eine andere übernehmen. Die Zeit der letzten Bestandsprüfung kann dieses Risiko sichtbar machen. Vergleichen Sie zugesagte und tatsächliche Bereitstellung."
    ],
    "setting": [
      "Aynı kampanya günü için iki hazırlık planı değerlendiriliyor. Personel ve şubeler arası taşıma paketi sabit. Sipariş, tüm ürünleri belirtilen saate kadar teslim noktasına ulaşırsa sayılıyor.",
      "Two fulfilment plans cover one promotion day. Staffing and transfer packages are fixed. Orders count only when all items reach the pickup point on time.",
      "Zwei Pläne betreffen einen Aktionstag. Personal und Transportpakete sind fest. Nur vollständig und pünktlich am Abholort eingetroffene Bestellungen zählen."
    ],
    "delay": [
      "Şubelerin stok güncellemeleri gecikirse ürün arama süresi uzuyor. Geç hazırlanan siparişleri, hazır olduğu hâlde müşterinin daha sonra aldığı siparişlerden ayırın.",
      "Delayed stock updates lengthen searches. Distinguish late preparation from customers collecting ready orders later.",
      "Verspätete Bestandsmeldungen verlängern die Suche. Trennen Sie späte Bereitstellung von später Abholung fertiger Bestellungen."
    ]
  }
}
