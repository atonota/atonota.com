type LocalText = [tr: string, en: string, de: string]

// Fictional euro budgets and output counts for a common period.
// The alternative has a fixed budget across both selectable scenarios.
// MarketCost.astro puts the short names into whole sentences. Every form below is written out for
// each language, so the component never adds a case ending. Short names start in lower case.
export interface CostModel {
  base: number
  count: number
  cost: number
  planned: number
  limited: number
  /** Stands above the calculation in MarketReview.astro. */
  idea: LocalText
  /** Names of the two options, as the subject of a sentence. */
  now: LocalText
  next: LocalText
  /** "With the new plan": opens the result sentence. */
  withNext: LocalText
  /** What one result is called, as a subject, and the form that follows a number. */
  one: LocalText
  many: LocalText
  /** What the budget pays for. Turkish: "bir günün gideri", others: "one day", "ein Tag". */
  period: LocalText
  /** What the first option achieves. {n} is the count. */
  yields: LocalText
  /** Who compares what and what the costs cover. */
  story: LocalText
  /** Which results count. */
  counted: LocalText
  /** Why the number could fall. */
  drop: LocalText
}
export const costs: Record<string, CostModel> = {
  "focus_ai": {
    "base": 400,
    "count": 8000,
    "cost": 540,
    "planned": 13500,
    "limited": 9000,
    "idea": [
      "İşlemci, hesap yapan parçadır. Model, sorulara yanıt üreten yapay zekâ programıdır. İyi bir işlemci, aynı modelle daha çok kişiye hizmet verebilir. Yazılım ekibi her yeni sürümde işe baştan başlarsa bu kazancın bir bölümü kaybolur. Aynı araçlar farklı modellerde çalışırsa satıcı bu gideri daha çok müşteriye bölebilir.",
      "A processor is the part that does the calculations. A model is the AI program that produces answers. A good processor may serve more people with the same model. If the software team starts again with each version, part of that gain is lost. If the same tools work with different models, the supplier can spread this cost over more customers.",
      "Ein Prozessor ist das Bauteil, das rechnet. Ein Modell ist das KI-Programm, das Antworten erzeugt. Ein guter Prozessor kann mit demselben Modell mehr Menschen bedienen. Beginnt das Softwareteam bei jeder Version von vorn, geht ein Teil des Gewinns verloren. Funktionieren dieselben Werkzeuge mit verschiedenen Modellen, verteilt der Anbieter die Kosten auf mehr Kunden."
    ],
    "now": [
      "bugünkü sunucu düzeni",
      "the current server setup",
      "die bisherige Serverlösung"
    ],
    "next": [
      "yeni sunucu düzeni",
      "the new server setup",
      "die neue Serverlösung"
    ],
    "withNext": [
      "yeni sunucu düzeniyle",
      "with the new server setup",
      "mit der neuen Serverlösung"
    ],
    "one": [
      "bir yanıt",
      "one answer",
      "eine Antwort"
    ],
    "many": [
      "yanıt",
      "answers",
      "Antworten"
    ],
    "period": [
      "bir günün gideri",
      "one day",
      "ein Tag"
    ],
    "yields": [
      "{n} yanıt doğru ve zamanında ulaşıyor.",
      "{n} answers arrive correct and on time.",
      "{n} Antworten kommen richtig und pünktlich an."
    ],
    "story": [
      "Bir çeviri hizmeti iki sunucu düzenini karşılaştırıyor. Sunucu, hizmeti çalıştıran güçlü bilgisayardır. Gidere kira, elektrik ve yazılım desteği giriyor.",
      "A translation service compares two server setups. Servers are the powerful computers that run the service. Costs cover rental, electricity and software support.",
      "Ein Übersetzungsdienst vergleicht zwei Serverlösungen. Server sind die leistungsstarken Computer, auf denen der Dienst läuft. Die Kosten umfassen Miete, Strom und Softwarebetreuung."
    ],
    "counted": [
      "Yalnız doğru ve zamanında gelen yanıtlar sayılıyor.",
      "Only answers that are correct and on time count.",
      "Es zählen nur richtige und pünktliche Antworten."
    ],
    "drop": [
      "Çok sayıda uzun metin aynı anda gelebilir. O zaman bilgisayarların belleği daha erken dolar. Bazı yanıtlar doğru olsa da geç kalır. Yalnız kısa metinlerle yapılan deneme bu sorunu göstermez.",
      "Many long texts may arrive at once. The computers’ memory then fills up sooner. Some answers are correct but late. A trial with short texts alone would not show this.",
      "Viele lange Texte können gleichzeitig eintreffen. Dann ist der Arbeitsspeicher früher voll. Manche Antworten sind richtig, kommen aber zu spät. Ein Test nur mit kurzen Texten zeigt das nicht."
    ]
  },
  "focus_chips": {
    "base": 12000,
    "count": 600,
    "cost": 14400,
    "planned": 900,
    "limited": 640,
    "idea": [
      "Ölçüm cihazı, bozuk çipi erken bulursa işe yarar. Bozuk çip erken ayrılırsa üretici sonraki işlemleri boşuna yapmaz. Ölçüm bütün hattı bekletirse günlük teslimat düşebilir. Bu yüzden önce şunu sorun. Bu test hangi adımda zaman kazandırıyor?",
      "A measuring tool is useful when it finds a faulty chip early. If the chip is removed early, the maker avoids wasted work later. If measuring holds up the whole line, daily deliveries may fall. So ask this first. At which step does this test save time?",
      "Ein Messgerät hilft, wenn es einen fehlerhaften Chip früh findet. Wird der Chip früh aussortiert, spart der Hersteller unnötige Arbeit. Hält das Messen die ganze Linie auf, kann die Tageslieferung sinken. Fragen Sie deshalb zuerst: An welchem Schritt spart dieser Test Zeit?"
    ],
    "now": [
      "bugünkü kontrol düzeni",
      "the current inspection process",
      "das bisherige Prüfverfahren"
    ],
    "next": [
      "yeni ölçüm hizmeti",
      "the new inspection service",
      "der neue Prüfdienst"
    ],
    "withNext": [
      "yeni ölçüm hizmetiyle",
      "with the new inspection service",
      "mit dem neuen Prüfdienst"
    ],
    "one": [
      "bir çip",
      "one chip",
      "ein Chip"
    ],
    "many": [
      "çip",
      "chips",
      "Chips"
    ],
    "period": [
      "bir partinin gideri",
      "one batch",
      "ein Los"
    ],
    "yields": [
      "{n} çip teslim gününe kadar kabul ediliyor.",
      "{n} chips are accepted by delivery day.",
      "{n} Chips sind bis zum Liefertag abgenommen."
    ],
    "story": [
      "Bir üretici iki çip partisi planlıyor. Parti, birlikte üretilen ürün grubudur. İkinci partide yeni bir ölçüm hizmeti kullanılıyor. Malzeme miktarı iki partide de aynı. Gidere paketleme ve son test de giriyor.",
      "A manufacturer plans two batches of chips. The second batch uses a new inspection service. Both batches start with the same amount of material. Costs include packaging and final tests.",
      "Ein Hersteller plant zwei Lose mit Chips. Ein Los ist eine gemeinsam gefertigte Menge. Beim zweiten Los kommt ein neuer Prüfdienst zum Einsatz. Die Materialmenge ist gleich. Montage und Endtest sind in den Kosten enthalten."
    ],
    "counted": [
      "Yalnız teslim gününe kadar kabul edilen çipler sayılıyor.",
      "Only chips accepted by delivery day count.",
      "Es zählen nur Chips, die bis zum Liefertag abgenommen sind."
    ],
    "drop": [
      "Birçok çipin yeniden ölçülmesi gerekebilir. Teslim gününe kadar sonucu çıkmayan çipler sayılmaz. Bu çiplerin bir bölümü sonradan kabul edilebilir. Geciken çiple bozuk çipi ayrı yazın.",
      "Many chips may need testing again. Chips still waiting on delivery day do not count. Some of them may be accepted later. Record late chips and faulty chips separately.",
      "Viele Chips müssen vielleicht noch einmal geprüft werden. Am Liefertag noch offene Chips zählen nicht. Einige davon können später abgenommen werden. Erfassen Sie verspätete und fehlerhafte Chips getrennt."
    ]
  },
  "focus_centres": {
    "base": 90000,
    "count": 60,
    "cost": 112000,
    "planned": 100,
    "limited": 70,
    "idea": [
      "Veri merkezi, çok sayıda bilgisayarın çalıştığı binadır. Yeni bir salon, müşteri bilgisayarlarını çalıştırınca para kazandırır. Daha büyük bina her zaman daha erken gelir getirmez. Salonlar tek tek teslim edilebilir. O zaman işletmeci ilk müşterinin elektrik ve soğutma ihtiyacını görür. Sonraki salonları buna göre hazırlar.",
      "A data centre is a building where many computers run. A new hall earns money once customers run their computers there. A larger building does not always bring income sooner. Halls can be finished one by one. The operator then sees how much power and cooling the first customer needs. The next halls can be prepared to match.",
      "Ein Rechenzentrum ist ein Gebäude, in dem viele Computer laufen. Ein neuer Raum bringt Geld, sobald Kunden dort ihre Computer betreiben. Ein größeres Gebäude bringt nicht immer früher Einnahmen. Räume lassen sich einzeln fertigstellen. Dann sieht der Betreiber, wie viel Strom und Kühlung der erste Kunde braucht. Die nächsten Räume richtet er danach ein."
    ],
    "now": [
      "bugünkü salon yerleşimi",
      "the current hall layout",
      "die bisherige Raumaufteilung"
    ],
    "next": [
      "yeni salon yerleşimi",
      "the new hall layout",
      "die neue Raumaufteilung"
    ],
    "withNext": [
      "yeni salon yerleşimiyle",
      "with the new hall layout",
      "mit der neuen Raumaufteilung"
    ],
    "one": [
      "dolu bir kabin",
      "one occupied rack",
      "ein belegtes Rack"
    ],
    "many": [
      "dolu kabin",
      "occupied racks",
      "belegte Racks"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} kabin bütün ay kullanılıyor.",
      "{n} racks are in use all month.",
      "{n} Racks sind den ganzen Monat belegt."
    ],
    "story": [
      "Bir veri merkezi iki salon yerleşimini karşılaştırıyor. Kabin, müşterinin bilgisayarlarını koyduğu dolaptır. Gidere bina, soğutma ve bakım giriyor. Müşteri kendi elektriğini ayrıca ödüyor.",
      "A data centre compares two hall layouts. A rack is the cabinet that holds a customer’s computers. Costs cover the building, cooling and maintenance. Customers pay for their own power separately.",
      "Ein Rechenzentrum vergleicht zwei Raumaufteilungen. Ein Rack ist der Schrank für die Computer der Kunden. Die Kosten umfassen Gebäude, Kühlung und Wartung. Ihren Strom zahlen die Kunden separat."
    ],
    "counted": [
      "Bütün ay kullanılan ve faturası kesilen kabinler sayılıyor.",
      "Racks count when they are used and billed for the full month.",
      "Es zählen Racks, die den ganzen Monat belegt und abgerechnet sind."
    ],
    "drop": [
      "Bir müşterinin ağ bağlantısı gecikebilir. O zaman hazır kabinlerin bir bölümü için fatura kesilemez. Bina ve bakım gideri yine ödenir. Sözleşmedeki başlangıç koşulu farklıysa sonuç da değişir.",
      "A customer’s network connection may be late. Some ready racks then cannot be billed. The building and maintenance still have to be paid for. Different start terms in the contract would change the result.",
      "Der Netzanschluss eines Kunden kann sich verspäten. Dann lassen sich einige fertige Racks nicht abrechnen. Gebäude und Wartung kosten trotzdem Geld. Eine andere Startbedingung im Vertrag würde das Ergebnis ändern."
    ]
  },
  "focus_cloud": {
    "base": 720,
    "count": 6000,
    "cost": 900,
    "planned": 10000,
    "limited": 6000,
    "idea": [
      "Bulut, bilgisayar gücünü internetten kiralamaktır. İş azalıp çoğalıyorsa bu gücü doğru saatte açıp kapatmak gerekir. Kampanya için açılan güç ertesi gün açık kalabilir. O zaman sipariş azalır ama fatura yüksek kalır. Kullanım kayıtlarını satış takvimiyle karşılaştırın. Böylece hangi saatlere para ayıracağınızı görürsünüz.",
      "Cloud means renting computing power over the internet. If demand goes up and down, this power must be switched on and off at the right time. Power added for a promotion may stay on the next day. Orders then fall but the bill stays high. Compare usage records with the sales calendar. You can then see which hours to pay for.",
      "Cloud bedeutet, Rechenleistung über das Internet zu mieten. Schwankt der Bedarf, muss man sie zur richtigen Zeit ein- und ausschalten. Leistung für eine Aktion bleibt vielleicht am nächsten Tag an. Dann sinken die Bestellungen, aber die Rechnung bleibt hoch. Vergleichen Sie Nutzungsdaten mit dem Verkaufskalender. So sehen Sie, für welche Stunden sich Ausgaben lohnen."
    ],
    "now": [
      "küçük paket",
      "the smaller package",
      "das kleinere Paket"
    ],
    "next": [
      "büyük paket",
      "the larger package",
      "das größere Paket"
    ],
    "withNext": [
      "büyük paketle",
      "with the larger package",
      "mit dem größeren Paket"
    ],
    "one": [
      "bir siparişin işlenmesi",
      "processing one order",
      "die Verarbeitung einer Bestellung"
    ],
    "many": [
      "sipariş",
      "orders",
      "Bestellungen"
    ],
    "period": [
      "bir günün gideri",
      "one day",
      "ein Tag"
    ],
    "yields": [
      "{n} sipariş tamamlanıyor.",
      "{n} orders are completed.",
      "{n} Bestellungen werden abgeschlossen."
    ],
    "story": [
      "Bir internet mağazası iki hizmet paketini karşılaştırıyor. Paket, mağazanın bir gün kullanacağı bilgisayar gücüdür. Fiyata veri aktarımı ve günlük kayıtların saklanması da giriyor.",
      "An online shop compares two service packages. A package is the computing power the shop can use in one day. The price includes data transfer and log storage.",
      "Ein Onlineshop vergleicht zwei Dienstpakete. Ein Paket ist die Rechenleistung für einen Tag. Datenübertragung und Protokollspeicher sind im Preis enthalten."
    ],
    "counted": [
      "Yalnız tamamlanan siparişler sayılıyor. Müşteri aynı siparişi yeniden denerse sipariş bir kez sayılıyor.",
      "Only completed orders count. Repeated attempts at the same order count once.",
      "Es zählen nur abgeschlossene Bestellungen. Wiederholte Versuche derselben Bestellung zählen einmal."
    ],
    "drop": [
      "Mağazanın kampanyası geç başlayabilir. O zaman parası ödenen saatlerin bir bölümü boş geçer. Boş saatler ertesi güne aktarılmaz. Böyle günler için kısa süreli kiralamanın fiyatını da sorun.",
      "The shop’s promotion may start late. Some of the paid hours then go unused. Unused hours do not carry over to the next day. Ask about short-term rental for days like this.",
      "Die Aktion des Shops kann später starten. Dann bleiben einige bezahlte Stunden ungenutzt. Sie lassen sich nicht auf den nächsten Tag übertragen. Fragen Sie für solche Tage auch nach kurzfristiger Miete."
    ]
  },
  "focus_power": {
    "base": 6000,
    "count": 50000,
    "cost": 7500,
    "planned": 75000,
    "limited": 50000,
    "idea": [
      "Yeni elektrik, fabrika çalışırken gelirse işe yarar. Elektrik başka saatte üretiliyorsa iki yol var. Fabrika elektriği depolayabilir ya da çalışma saatini değiştirebilir. İki yolun giderini karşılaştırın. Hesaba yalnız fabrikaya ulaşan ve kullanılan elektriği katın.",
      "New power helps if it arrives while the factory is working. If it is produced at other hours, there are two ways forward. The factory can store the power or change its working hours. Compare the cost of both. Count only power that reaches the factory and is used.",
      "Neuer Strom hilft, wenn er während der Arbeitszeit der Fabrik kommt. Entsteht er zu anderen Zeiten, gibt es zwei Wege. Die Fabrik kann Strom speichern oder ihre Arbeitszeit ändern. Vergleichen Sie die Kosten beider Wege. Zählen Sie nur Strom, der ankommt und genutzt wird."
    ],
    "now": [
      "küçük elektrik teklifi",
      "the smaller power offer",
      "das kleinere Stromangebot"
    ],
    "next": [
      "büyük elektrik teklifi",
      "the larger power offer",
      "das größere Stromangebot"
    ],
    "withNext": [
      "büyük elektrik teklifiyle",
      "with the larger power offer",
      "mit dem größeren Stromangebot"
    ],
    "one": [
      "bir kilovatsaat",
      "one kilowatt-hour",
      "eine Kilowattstunde"
    ],
    "many": [
      "kilovatsaat",
      "kilowatt-hours",
      "Kilowattstunden"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "Fabrika {n} kilovatsaat elektrik kullanıyor.",
      "The factory uses {n} kilowatt-hours.",
      "Die Fabrik verbraucht {n} Kilowattstunden."
    ],
    "story": [
      "Bir fabrika aylık iki elektrik teklifini karşılaştırıyor. Kilovatsaat, elektrik faturasındaki ölçü birimidir. Fiyata bağlantı, bakım ve elektrik üretimi giriyor.",
      "A factory compares two monthly power offers. A kilowatt-hour is the unit shown on an electricity bill. The price covers connection, maintenance and generation.",
      "Eine Fabrik vergleicht zwei monatliche Stromangebote. Die Kilowattstunde ist die Einheit auf der Stromrechnung. Der Preis umfasst Anschluss, Wartung und Erzeugung."
    ],
    "counted": [
      "Fabrikanın girişindeki sayaçtan geçen elektrik sayılıyor. Fazla elektriğin satılmadığını varsayıyoruz.",
      "Electricity passing through the meter at the factory entrance counts. We assume no surplus power is sold.",
      "Es zählt der Strom, der durch den Zähler am Werkseingang fließt. Wir nehmen an, dass kein überschüssiger Strom verkauft wird."
    ],
    "drop": [
      "Fabrikanın yeni vardiyası geç başlayabilir. O zaman elektriğin bir bölümü kullanılmaz. Aylık fiyat yine aynı kalır. Fazla elektriği başka birine verme koşullarını ayrıca sorun.",
      "The factory’s new shift may start late. Some of the power then goes unused. The monthly price stays the same. Ask separately about passing surplus power to someone else.",
      "Die neue Schicht der Fabrik kann später starten. Dann bleibt ein Teil des Stroms ungenutzt. Der Monatspreis bleibt gleich. Fragen Sie gesondert, ob andere den übrigen Strom nutzen können."
    ]
  },
  "focus_security": {
    "base": 4800,
    "count": 120,
    "cost": 6000,
    "planned": 200,
    "limited": 125,
    "idea": [
      "Güvenlik sistemi, şüpheli bir durum görünce uyarı gönderir. Aynı olay için birçok uyarı gelebilir. Bunlar tek kayıtta toplanırsa uzman aynı şeyi yeniden okumaz. Uzman, uyarıların neden birleştirildiğini görebilmeli. Gerekirse uyarıları ayrı ayrı incelemeyi isteyebilmeli.",
      "A security system sends an alert when it sees something suspicious. One event may cause many alerts. If they are kept in one record, specialists do not read the same thing again. Specialists should see why alerts were grouped. They should also be able to ask for a separate review.",
      "Ein Sicherheitssystem meldet sich, wenn es etwas Verdächtiges sieht. Ein Vorfall kann viele Warnungen auslösen. Stehen sie in einem Eintrag, lesen Fachkräfte nicht alles doppelt. Fachkräfte sollten sehen, warum Warnungen gebündelt wurden. Bei Bedarf sollten sie eine getrennte Prüfung verlangen können."
    ],
    "now": [
      "bugünkü inceleme düzeni",
      "the current review process",
      "das bisherige Prüfverfahren"
    ],
    "next": [
      "yeni inceleme düzeni",
      "the new review process",
      "das neue Prüfverfahren"
    ],
    "withNext": [
      "yeni inceleme düzeniyle",
      "with the new review process",
      "mit dem neuen Prüfverfahren"
    ],
    "one": [
      "bir olay incelemesi",
      "one case review",
      "eine Fallprüfung"
    ],
    "many": [
      "olay incelemesi",
      "case reviews",
      "Fallprüfungen"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} olayın incelemesi bitiyor.",
      "{n} case reviews are finished.",
      "{n} Fallprüfungen werden abgeschlossen."
    ],
    "story": [
      "İki ekip bir ay boyunca benzer güvenlik olaylarını inceliyor. Yeni düzen, birbirine benzeyen bildirimleri bir araya getiriyor. Gidere yazılım ücreti ve çalışanların zamanı giriyor.",
      "Two teams review similar security cases for one month. The new process groups related alerts together. Costs cover software licences and staff time.",
      "Zwei Teams prüfen einen Monat lang ähnliche Sicherheitsfälle. Das neue Verfahren fasst zusammengehörige Meldungen zusammen. Die Kosten umfassen Softwarelizenzen und Arbeitszeit."
    ],
    "counted": [
      "İkinci bir görevlinin de kontrol ettiği incelemeler sayılıyor.",
      "A review counts once a second person has checked it.",
      "Eine Prüfung zählt, wenn eine zweite Person sie kontrolliert hat."
    ],
    "drop": [
      "Yeni düzen bazı bildirimleri yanlış gruba koyabilir. O zaman uzmanlar bu bildirimleri elle ayırır. Aynı ayda daha az inceleme biter. Önce en çok zaman alan olay türünü bulun.",
      "The new process may put some alerts in the wrong group. Specialists then separate them by hand. Fewer reviews are finished in the same month. First find out which type of case takes the most time.",
      "Das neue Verfahren kann Meldungen falsch zuordnen. Dann trennen Fachkräfte sie von Hand. Im selben Monat werden weniger Prüfungen fertig. Klären Sie zuerst, welche Fälle am meisten Zeit brauchen."
    ]
  },
  "focus_robotics": {
    "base": 3600,
    "count": 1800,
    "cost": 4800,
    "planned": 3200,
    "limited": 2000,
    "idea": [
      "Robotu ikinci bir hatta kurmak kolay olabilir ya da çok iş çıkarabilir. Aynı robot farklı boydaki ürünleri tutabiliyorsa hazırlık kısalır. Bunu yeni bir ürünle deneyin. Ayarı kim yaptı? Hat ne kadar bekledi? Bu iki soru size gerçek durumu gösterir.",
      "Setting up a robot on a second line may be easy or may take a lot of work. If the same robot can hold products of different sizes, preparation is shorter. Try this with a new product. Who made the adjustments? How long did the line wait? These two questions show you the real picture.",
      "Einen Roboter an einer zweiten Linie aufzubauen kann leicht oder aufwendig sein. Kann derselbe Roboter verschieden große Produkte greifen, wird die Vorbereitung kürzer. Testen Sie das mit einem neuen Produkt. Wer hat die Einstellungen gemacht? Wie lange hat die Linie gewartet? Diese beiden Fragen zeigen, wie es wirklich ist."
    ],
    "now": [
      "bugünkü vardiya",
      "the current shift",
      "die bisherige Schicht"
    ],
    "next": [
      "robotlu vardiya",
      "the shift with a robot",
      "die Schicht mit Roboter"
    ],
    "withNext": [
      "robotlu vardiyayla",
      "with a robot on the shift",
      "mit Roboter in der Schicht"
    ],
    "one": [
      "bir paket",
      "one parcel",
      "ein Paket"
    ],
    "many": [
      "paket",
      "parcels",
      "Pakete"
    ],
    "period": [
      "bir vardiyanın gideri",
      "one shift",
      "eine Schicht"
    ],
    "yields": [
      "{n} paket yola çıkmaya hazır oluyor.",
      "{n} parcels are ready to leave.",
      "{n} Pakete sind versandfertig."
    ],
    "story": [
      "Bir paketleme işletmesi aynı uzunlukta iki vardiyayı karşılaştırıyor. İkinci vardiyada robot da çalışıyor. Gidere makine kirası, çalışanlar ve bakım giriyor. Ambalajın birim fiyatı iki vardiyada da aynı. Bu yüzden ambalaj hesaba girmiyor.",
      "A packing business compares two shifts of equal length. The second shift also uses a robot. Costs cover machine rental, staff and maintenance. Packaging costs the same per parcel either way, so it is left out.",
      "Ein Verpackungsbetrieb vergleicht zwei gleich lange Schichten. In der zweiten arbeitet auch ein Roboter. Die Kosten umfassen Maschinenmiete, Personal und Wartung. Verpackungsmaterial kostet je Paket gleich viel und bleibt deshalb außen vor."
    ],
    "counted": [
      "Etiketi ve ağırlığı kontrol edilen paketler sayılıyor.",
      "Parcels count after their label and weight have been checked.",
      "Pakete zählen, wenn Etikett und Gewicht geprüft sind."
    ],
    "drop": [
      "Küçük siparişler artabilir. O zaman çalışanlar ürün değiştirmek için hattı daha sık durdurur. Robotun hızı aynı kalır. Yine de vardiyadan daha az paket çıkar.",
      "There may be more small orders. Staff then stop the line more often to change products. The robot works at the same speed. Even so, fewer parcels leave the shift.",
      "Es können mehr kleine Aufträge eingehen. Dann hält das Team die Linie öfter für Produktwechsel an. Der Roboter arbeitet gleich schnell. Trotzdem werden je Schicht weniger Pakete fertig."
    ]
  },
  "focus_software": {
    "base": 3200,
    "count": 400,
    "cost": 4200,
    "planned": 700,
    "limited": 420,
    "idea": [
      "Bir program ilk birimde işe yarayabilir. İkinci birim aynı kuralları kullanabiliyor mu? Her müşteriye ayrı sürüm gerekiyorsa güncelleme pahalı olabilir. Ortak bir programda yönetici küçük ayarları kendisi değiştirebilir. Örneğin onay sınırını değiştirir. O zaman çalışanlar yazılımcıyı daha az bekler.",
      "A program may work well in the first department. Can a second one use the same rules? If every customer needs a separate version, updates can be expensive. In a shared program, managers can change small settings themselves. For example, they can change an approval limit. Staff then wait less for developers.",
      "Ein Programm kann in der ersten Abteilung gut funktionieren. Kann eine zweite dieselben Regeln nutzen? Braucht jeder Kunde eine eigene Version, können Aktualisierungen teuer werden. In einem gemeinsamen Programm ändert die Leitung kleine Einstellungen selbst. Zum Beispiel ändert sie eine Freigabegrenze. Dann wartet das Team seltener auf Entwickler."
    ],
    "now": [
      "bugünkü uygulama",
      "the current application",
      "die bisherige Anwendung"
    ],
    "next": [
      "yeni abonelik",
      "the new subscription",
      "das neue Abo"
    ],
    "withNext": [
      "yeni abonelikle",
      "with the new subscription",
      "mit dem neuen Abo"
    ],
    "one": [
      "bir talep",
      "one request",
      "ein Antrag"
    ],
    "many": [
      "talep",
      "requests",
      "Anträge"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} talep ilk seferde tamamlanıyor.",
      "{n} requests are completed first time.",
      "{n} Anträge werden beim ersten Mal erledigt."
    ],
    "story": [
      "Bir satın alma ekibi bugünkü uygulamasını yeni bir abonelikle karşılaştırıyor. Çalışanlar satın alma taleplerini bu uygulamaya yazıyor. Gidere destek ve yönetim işi de giriyor.",
      "A purchasing team compares its current application with a new subscription. Staff enter their purchase requests in it. Costs include support and administration.",
      "Ein Einkaufsteam vergleicht seine bisherige Anwendung mit einem neuen Abo. Beschäftigte geben dort ihre Kaufanträge ein. Betreuung und Verwaltung sind in den Kosten enthalten."
    ],
    "counted": [
      "Düzeltme gerekmeden kapanan talepler sayılıyor. Yanlış birime gidip dönen talep sayılmıyor.",
      "Requests count when they close without correction. A request returned by the wrong department does not count.",
      "Es zählen Anträge, die ohne Korrektur abgeschlossen werden. Rückläufer aus der falschen Abteilung zählen nicht."
    ],
    "drop": [
      "Yeni şubenin onay kuralları uygulamaya girilmemiş olabilir. O zaman çalışanlar aynı talebi yeniden yazar. Kurallar düzelince sayı değişebilir. Bu yüzden yalnız ilk aya bakmayın.",
      "The new branch’s approval rules may be missing. Staff then enter the same request again. The number may change once the rules are fixed. So do not judge by the first month alone.",
      "Die Freigaberegeln der neuen Filiale können fehlen. Dann geben Beschäftigte denselben Antrag noch einmal ein. Nach der Korrektur kann sich die Zahl ändern. Urteilen Sie deshalb nicht nur nach dem ersten Monat."
    ]
  },
  "focus_finance": {
    "base": 1500,
    "count": 5000,
    "cost": 2000,
    "planned": 10000,
    "limited": 5000,
    "idea": [
      "Ödemede hata çıkınca düzeltmek için kaç kurumu aramak gerekiyor? Pazaryeri, birçok satıcının ürününü satan sitedir. Pazaryeri, banka ve satıcı aynı işlem numarasını görebilir. O zaman hatanın nedeni daha çabuk bulunabilir. Müşteri siparişin yalnız bir bölümünü iade edebilir. Kalan bölümü görebilmek de önemlidir.",
      "When a payment goes wrong, how many organisations must you call? A marketplace is a site that sells products from many sellers. The marketplace, the bank and the seller may all see the same transaction number. The cause of an error can then be found sooner. A customer may return only part of an order. It is also important to see what remains.",
      "Wie viele Stellen müssen Sie bei einem Zahlungsfehler anrufen? Ein Marktplatz ist eine Website mit Artikeln vieler Händler. Marktplatz, Bank und Händler können dieselbe Vorgangsnummer sehen. Dann lässt sich die Ursache schneller finden. Manche Kunden geben nur einen Teil der Bestellung zurück. Auch der offene Rest sollte sichtbar sein."
    ],
    "now": [
      "bugünkü ödeme paketi",
      "the current payment package",
      "das bisherige Zahlungspaket"
    ],
    "next": [
      "yeni ödeme paketi",
      "the new payment package",
      "das neue Zahlungspaket"
    ],
    "withNext": [
      "yeni ödeme paketiyle",
      "with the new payment package",
      "mit dem neuen Zahlungspaket"
    ],
    "one": [
      "bir ödemenin işlenmesi",
      "processing one payout",
      "die Abwicklung einer Auszahlung"
    ],
    "many": [
      "ödeme",
      "payouts",
      "Auszahlungen"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} ödeme doğru siparişle eşleşiyor.",
      "{n} payouts are matched to the right order.",
      "{n} Auszahlungen sind der richtigen Bestellung zugeordnet."
    ],
    "story": [
      "Bir pazaryeri, satıcılara yaptığı ödemeler için iki paketi karşılaştırıyor. Gidere teknik sistem ve kontrol ekibi giriyor. Bankanın işlem ücreti bu hesapta yok.",
      "A marketplace compares two packages for paying its sellers. Costs cover the technical system and the team that checks payouts. Bank transaction fees are left out.",
      "Ein Marktplatz vergleicht zwei Pakete für Auszahlungen an seine Händler. Die Kosten umfassen das technische System und das Prüfteam. Bankgebühren sind nicht enthalten."
    ],
    "counted": [
      "Ay sonuna kadar siparişiyle eşleşen ödemeler sayılıyor. Her ödeme bir kez sayılıyor.",
      "Payouts count when matched to an order by month end. Each payout counts once.",
      "Es zählen Auszahlungen, die bis Monatsende einer Bestellung zugeordnet sind. Jede Auszahlung zählt einmal."
    ],
    "drop": [
      "Bazı iade kayıtlarında sipariş numarası eksik olabilir. O zaman bu ödemeler ay sonuna kadar eşleşmez. Bir bölümü ertesi ay eşleşebilir. Geç eşleşen ödemeleri yeni ödemelerden ayrı yazın.",
      "Some refund records may lack an order number. Those payouts then stay unmatched at month end. Some may be matched the following month. Record late matches separately from new payouts.",
      "Bei manchen Erstattungen kann die Bestellnummer fehlen. Diese Auszahlungen bleiben dann zum Monatsende offen. Einige lassen sich im Folgemonat zuordnen. Erfassen Sie späte Zuordnungen getrennt von neuen Auszahlungen."
    ]
  },
  "focus_ads": {
    "base": 1200,
    "count": 80,
    "cost": 1650,
    "planned": 150,
    "limited": 100,
    "idea": [
      "Reklamı ölçmek, parayı nereye harcayacağınızı gösterirse işe yarar. Müşteri aynı ürünün birkaç reklamını görebilir. Yalnız son tıklamaya bakan rapor, önceki reklamları saymaz. Reklamı görmeyen bir müşteri grubunu baştan belirleyin. Böylece reklam olmadan kaç sipariş geleceğini tahmin edebilirsiniz.",
      "Measuring advertising helps if it shows where to spend your money. A customer may see several ads for the same product. A report that looks only at the last click ignores the earlier ads. Choose a group of customers who will not see the ads at the start. You can then estimate how many orders would come without them.",
      "Werbung zu messen hilft, wenn es zeigt, wo Sie Geld ausgeben sollten. Ein Kunde kann mehrere Anzeigen für denselben Artikel sehen. Ein Bericht nur über den letzten Klick übergeht die früheren Anzeigen. Bestimmen Sie vorab eine Kundengruppe, die keine Werbung sieht. So können Sie schätzen, wie viele Bestellungen ohne Werbung kämen."
    ],
    "now": [
      "bugünkü kampanya",
      "the current campaign",
      "die bisherige Kampagne"
    ],
    "next": [
      "yeni kampanya",
      "the new campaign",
      "die neue Kampagne"
    ],
    "withNext": [
      "yeni kampanyayla",
      "with the new campaign",
      "mit der neuen Kampagne"
    ],
    "one": [
      "bir ek siparişin reklamı",
      "advertising for one extra order",
      "die Werbung für eine zusätzliche Bestellung"
    ],
    "many": [
      "ek sipariş",
      "extra orders",
      "zusätzliche Bestellungen"
    ],
    "period": [
      "bir kampanyanın gideri",
      "one campaign",
      "eine Kampagne"
    ],
    "yields": [
      "Kampanyanın {n} ek sipariş getirdiği tahmin ediliyor.",
      "The campaign brings an estimated {n} extra orders.",
      "Die Kampagne bringt geschätzt {n} zusätzliche Bestellungen."
    ],
    "story": [
      "Bir mağaza aynı uzunlukta iki reklam kampanyasını karşılaştırıyor. Gidere reklamın hazırlanması ve yayımlanması giriyor.",
      "A shop compares two advertising campaigns of equal length. Costs cover making and placing the ads.",
      "Ein Geschäft vergleicht zwei gleich lange Werbekampagnen. Die Kosten umfassen Gestaltung und Schaltung der Anzeigen."
    ],
    "counted": [
      "Ek sipariş, reklam olmasaydı gelmeyecek sipariştir. Mağaza eşit büyüklükte iki müşteri grubunu karşılaştırıyor. Gruplardan biri reklamı görmüyor. İki grubun sipariş farkı ek sipariş sayılıyor. İade edilen siparişler düşülüyor.",
      "An extra order is one that would not have come without the campaign. The shop compares two customer groups of equal size. One group does not see the ads. The difference in their orders, after returns, gives the estimate.",
      "Eine zusätzliche Bestellung wäre ohne Werbung nicht eingegangen. Das Geschäft vergleicht zwei gleich große Kundengruppen. Eine Gruppe sieht die Werbung nicht. Die Differenz der Bestellungen nach Retouren ergibt die Schätzung."
    ],
    "drop": [
      "Reklamı görmeyen grup da o hafta daha çok alışveriş yapabilir. O zaman iki grup arasındaki fark azalır. Ek sipariş sayısı da düşer. Tek deneme kesin sonuç vermez.",
      "The group that sees no ads may also buy more that week. The gap between the two groups then shrinks. The number of extra orders falls too. One trial does not give a certain answer.",
      "Auch die Gruppe ohne Werbung kann in dieser Woche mehr kaufen. Dann wird der Unterschied zwischen den Gruppen kleiner. Die Zahl zusätzlicher Bestellungen sinkt. Ein einzelner Test liefert kein sicheres Ergebnis."
    ]
  },
  "focus_defence": {
    "base": 18000,
    "count": 60,
    "cost": 24000,
    "planned": 100,
    "limited": 75,
    "idea": [
      "Bazı araç ve cihazlar yıllarca kullanılır. Bu yüzden eğitim belgeleri de güncel kalmalı. Ürünün farklı sürümleri aynı kitapta karışabilir. O zaman eğitimi veren şirket her grup için yeniden hazırlık yapar. Bu inceleme yalnız herkese açık bilgilere dayanabilir.",
      "Some vehicles and devices are used for many years. So training documents have to stay up to date too. Different versions of a product may be mixed in one manual. The training company then has to prepare again for each group. This review can rely on public information alone.",
      "Manche Fahrzeuge und Geräte sind viele Jahre im Einsatz. Deshalb müssen auch Schulungsunterlagen aktuell bleiben. In einem Handbuch können verschiedene Versionen vermischt sein. Dann muss der Anbieter jeden Kurs neu vorbereiten. Diese Betrachtung kann sich auf öffentliche Angaben beschränken."
    ],
    "now": [
      "küçük eğitim teklifi",
      "the smaller training offer",
      "das kleinere Schulungsangebot"
    ],
    "next": [
      "büyük eğitim teklifi",
      "the larger training offer",
      "das größere Schulungsangebot"
    ],
    "withNext": [
      "büyük eğitim teklifiyle",
      "with the larger training offer",
      "mit dem größeren Schulungsangebot"
    ],
    "one": [
      "bir kişinin eğitimi",
      "one person’s training",
      "die Schulung einer Person"
    ],
    "many": [
      "kişi",
      "people",
      "Personen"
    ],
    "period": [
      "bir yılın gideri",
      "one year",
      "ein Jahr"
    ],
    "yields": [
      "{n} kişi eğitimi tamamlıyor.",
      "{n} people complete the training.",
      "{n} Personen schließen die Schulung ab."
    ],
    "story": [
      "Kurgusal bir kamu kurumu yıllık iki eğitim teklifini karşılaştırıyor. Fiyata eğitmen, sınıf ve ders belgelerinin güncellenmesi giriyor.",
      "A fictional public body compares two yearly training offers. The price covers tutors, classrooms and updated course documents.",
      "Eine fiktive Behörde vergleicht zwei jährliche Schulungsangebote. Der Preis umfasst Lehrkräfte, Räume und aktualisierte Unterlagen."
    ],
    "counted": [
      "Katılım kaydı tamamlanan her kişi bir kez sayılıyor.",
      "Each person with a complete attendance record counts once.",
      "Jede Person mit vollständigem Teilnahmenachweis zählt einmal."
    ],
    "drop": [
      "Eğitim tarihleri değişebilir. O zaman bazı kişiler gelemez ve yerleri boş kalır. Yıllık fiyat yine aynı kalır. Boş yerlerin sonraki yıla aktarılıp aktarılmadığını sorun.",
      "Training dates may change. Some people then cannot attend and their places stay empty. The yearly price stays the same. Ask whether empty places carry over to the next year.",
      "Schulungstermine können sich ändern. Dann können einige Personen nicht kommen und Plätze bleiben leer. Der Jahrespreis bleibt gleich. Fragen Sie, ob freie Plätze ins nächste Jahr übertragbar sind."
    ]
  },
  "focus_biotech": {
    "base": 6400,
    "count": 160,
    "cost": 8400,
    "planned": 280,
    "limited": 175,
    "idea": [
      "Araştırma ekipleri çok sayıda belgeyle çalışır. İyi bir arşiv, aynı sorunun yeniden araştırılmasını kısaltabilir. Bir yayında düzeltme çıkabilir. Belge çoğaldıkça etkilenen raporları bulmak zorlaşır. Arşivi herkese açık tek bir belgeyle deneyin. İlk sürümden güncel özete kadar her adımı bulabiliyor musunuz?",
      "Research teams work with many documents. A good archive can shorten repeated work on the same question. A publication may be corrected. The more documents there are, the harder it is to find the reports affected. Try the archive with one public document. Can you find every step from the first version to the current summary?",
      "Forschungsteams arbeiten mit vielen Dokumenten. Ein gutes Archiv kann wiederholte Arbeit an derselben Frage verkürzen. Eine Veröffentlichung kann korrigiert werden. Je mehr Dokumente es gibt, desto schwerer findet man betroffene Berichte. Testen Sie das Archiv mit einem öffentlichen Dokument. Finden Sie jeden Schritt von der ersten Fassung bis zur aktuellen Zusammenfassung?"
    ],
    "now": [
      "bugünkü arşiv hizmeti",
      "the current archive service",
      "der bisherige Archivdienst"
    ],
    "next": [
      "yeni arşiv hizmeti",
      "the new archive service",
      "der neue Archivdienst"
    ],
    "withNext": [
      "yeni arşiv hizmetiyle",
      "with the new archive service",
      "mit dem neuen Archivdienst"
    ],
    "one": [
      "bir kaydın kontrolü",
      "checking one record",
      "die Prüfung eines Eintrags"
    ],
    "many": [
      "kayıt",
      "records",
      "Einträge"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} kaydın kaynağı doğrulanıyor.",
      "{n} records have their source checked.",
      "{n} Einträge sind mit Quelle geprüft."
    ],
    "story": [
      "Bir arşiv ekibi araştırma belgeleri için iki hizmeti karşılaştırıyor. Gidere belgelere erişim, düzenleme ve kontrol işi giriyor. Hesap, araştırmaların bilimsel sonucunu değerlendirmiyor.",
      "An archive team compares two services for research documents. Costs cover access, sorting and checking. The calculation does not judge the scientific results.",
      "Ein Archivteam vergleicht zwei Dienste für Forschungsdokumente. Die Kosten umfassen Zugang, Katalogisierung und Prüfung. Wissenschaftliche Ergebnisse bewertet die Rechnung nicht."
    ],
    "counted": [
      "Kaynak belgesi ve tarihi doğrulanan kayıtlar sayılıyor.",
      "Records count once their source and version date are verified.",
      "Einträge zählen, wenn Quelle und Versionsdatum geprüft sind."
    ],
    "drop": [
      "Eski belgelerde tarih eksik olabilir. O zaman ekip daha çok kaydı elle kontrol eder. Aynı ayda daha az kayıt biter. Eski belgeleri yeni yayınlardan ayrı sayın.",
      "Older documents may lack a date. The team then checks more records by hand. Fewer records are finished in the same month. Count older documents separately from new publications.",
      "Bei alten Dokumenten kann das Datum fehlen. Dann prüft das Team mehr Einträge von Hand. Im selben Monat werden weniger Einträge fertig. Zählen Sie alte Dokumente getrennt von neuen Veröffentlichungen."
    ]
  },
  "focus_space": {
    "base": 2400,
    "count": 600,
    "cost": 3000,
    "planned": 1000,
    "limited": 500,
    "idea": [
      "Uydu, yeri uzaydan görüntüleyen araçtır. Müşteri için çok sayıda dosya almak yeterli değildir. Gereken alanın görüntüsü karar gününe yetişmeli. Şirket aynı görüntüyü birkaç müşteriye satabilir. O zaman çekimin gideri müşteriler arasında bölünür. Bunun için müşterilerin istediği tarihler ve kullanım koşulları uyuşmalı.",
      "A satellite takes pictures of the ground from space. For a customer, receiving many files is not enough. The image of the right area has to arrive by the day of the decision. The company can sell the same image to several customers. The cost of taking it is then shared between them. For this, the dates and usage terms they need must match.",
      "Ein Satellit nimmt die Erde aus dem Weltraum auf. Viele Dateien allein reichen Kunden nicht. Das Bild der richtigen Fläche muss bis zum Tag der Entscheidung da sein. Das Unternehmen kann dasselbe Bild an mehrere Kunden verkaufen. Dann verteilen sich die Kosten der Aufnahme. Dafür müssen gewünschte Zeiten und Nutzungsbedingungen zusammenpassen."
    ],
    "now": [
      "küçük çekim paketi",
      "the smaller image package",
      "das kleinere Bildpaket"
    ],
    "next": [
      "büyük çekim paketi",
      "the larger image package",
      "das größere Bildpaket"
    ],
    "withNext": [
      "büyük çekim paketiyle",
      "with the larger image package",
      "mit dem größeren Bildpaket"
    ],
    "one": [
      "bir kilometrekare",
      "one square kilometre",
      "ein Quadratkilometer"
    ],
    "many": [
      "kilometrekare",
      "square kilometres",
      "Quadratkilometer"
    ],
    "period": [
      "bir paketin fiyatı",
      "one package",
      "ein Paket"
    ],
    "yields": [
      "{n} kilometrekare alan haritada kullanılabiliyor.",
      "{n} square kilometres can be used for the map.",
      "{n} Quadratkilometer sind für die Karte nutzbar."
    ],
    "story": [
      "Bir harita ekibi aynı bölge için iki uydu görüntüsü paketini karşılaştırıyor. Fiyata görüntünün işlenmesi ve kullanım izni giriyor.",
      "A map team compares two satellite image packages for the same region. The price covers image processing and usage rights.",
      "Ein Kartenteam vergleicht zwei Satellitenbildpakete für dieselbe Region. Der Preis umfasst Bildbearbeitung und Nutzungsrechte."
    ],
    "counted": [
      "Harita gününe yetişen ve net görünen alan sayılıyor. Üst üste gelen alan bir kez sayılıyor.",
      "Areas count when they are clearly visible and arrive by the map deadline. Overlapping areas count once.",
      "Es zählen klar erkennbare Flächen, die bis zum Kartentermin vorliegen. Überlappungen zählen einmal."
    ],
    "drop": [
      "Bulutlar bölgenin bir kısmını kapatabilir. Şirket o alanı yeniden çeker. Yeni görüntü harita gününden sonra gelirse sayılmaz. O alan ancak sonraki haritada kullanılır.",
      "Clouds may hide part of the region. That area has to be imaged again. A new image arriving after the deadline does not count. It can only be used for the next map.",
      "Wolken können einen Teil der Region verdecken. Diese Fläche muss neu aufgenommen werden. Kommt das neue Bild nach dem Termin, zählt es nicht. Es ist erst für die nächste Karte nutzbar."
    ]
  },
  "focus_mobility": {
    "base": 8500,
    "count": 1700,
    "cost": 10800,
    "planned": 2700,
    "limited": 1800,
    "idea": [
      "Bir üniversitenin ya da iş yerinin servisi olduğunu düşünün. Herkes aynı saatte çıkarsa kısa bir süre için ek araç gerekir. Çıkış saatleri farklıysa aynı araçlar yeni duraklara da gidebilir. İki durumda sürücü ve bekleme gideri farklıdır.",
      "Think of a shuttle service at a university or a workplace. If everyone leaves at the same time, extra vehicles are needed for a short while. If leaving times differ, the same vehicles can serve new stops too. Driver and waiting costs differ between the two cases.",
      "Denken Sie an einen Fahrdienst einer Universität oder eines Betriebs. Gehen alle zur selben Zeit, braucht man kurz zusätzliche Fahrzeuge. Gehen sie zu verschiedenen Zeiten, können dieselben Fahrzeuge weitere Halte anfahren. Personal- und Wartekosten sind in beiden Fällen verschieden."
    ],
    "now": [
      "bugünkü servis",
      "the current shuttle service",
      "der bisherige Fahrdienst"
    ],
    "next": [
      "yeni servis teklifi",
      "the new shuttle offer",
      "das neue Fahrdienstangebot"
    ],
    "withNext": [
      "yeni servis teklifiyle",
      "with the new shuttle offer",
      "mit dem neuen Fahrdienstangebot"
    ],
    "one": [
      "bir yolculuk",
      "one journey",
      "eine Fahrt"
    ],
    "many": [
      "yolculuk",
      "journeys",
      "Fahrten"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} yolculuk tamamlanıyor.",
      "{n} journeys are completed.",
      "{n} Fahrten werden abgeschlossen."
    ],
    "story": [
      "Bir işletme iki servis aracı hizmetini karşılaştırıyor. Gidere araç, çalışanlar, enerji ve yedek araç hizmeti giriyor. Boş dönen araçların gideri de hesapta.",
      "An operator compares two shuttle services. Costs cover vehicles, staff, energy and a backup service. Empty return trips are included in the costs.",
      "Ein Betreiber vergleicht zwei Fahrdienste. Die Kosten umfassen Fahrzeuge, Personal, Energie und Ersatzdienst. Auch leere Rückfahrten sind eingerechnet."
    ],
    "counted": [
      "Gideceği durağa ulaşan her yolcu bir yolculuk sayılıyor.",
      "Each passenger who reaches their stop counts as one journey.",
      "Jeder Fahrgast, der sein Ziel erreicht, zählt als eine Fahrt."
    ],
    "drop": [
      "Bütün dersler aynı saatte bitebilir. O zaman araçlar kısa sürede dolar. Günün kalanında daha az kişi biner. Gün sonunda boş koltuk kalsa bile bazı yolcular beklemiş olabilir.",
      "All classes may end at the same time. The vehicles then fill up quickly. Fewer people ride during the rest of the day. Some passengers may have waited even if seats were empty later.",
      "Alle Kurse können zur selben Zeit enden. Dann sind die Fahrzeuge schnell voll. Im Rest des Tages fahren weniger Personen mit. Trotz freier Plätze am Tagesende haben manche vielleicht gewartet."
    ]
  },
  "focus_quantum": {
    "base": 3000,
    "count": 100,
    "cost": 3800,
    "planned": 190,
    "limited": 95,
    "idea": [
      "Kuantum bilgisayarı, özel hesaplar için yapılan yeni tür bir bilgisayardır. Bu bilgisayarın kullanım saati sınırlıdır. Birkaç sınıf aynı saatleri paylaşabilir. Öğretmen hazırlığı ve not vermeyi başka saatte yapabilir. Böylece öğrenciler bilgisayarı daha çok kullanır. Bunu belirli bir dersle deneyebilirsiniz.",
      "A quantum computer is a new type of computer built for special calculations. The hours available on it are limited. Several classes can share these hours. Teachers can prepare and mark work at other times. Students then get more time on the computer. You can test this with one particular lesson.",
      "Ein Quantencomputer ist ein neuartiger Computer für besondere Berechnungen. Seine Nutzungszeit ist begrenzt. Mehrere Klassen können sich diese Zeit teilen. Lehrkräfte können zu anderen Zeiten vorbereiten und bewerten. Dann haben Lernende mehr Zeit am Computer. Das können Sie mit einer bestimmten Stunde testen."
    ],
    "now": [
      "küçük laboratuvar paketi",
      "the smaller lab package",
      "das kleinere Laborpaket"
    ],
    "next": [
      "büyük laboratuvar paketi",
      "the larger lab package",
      "das größere Laborpaket"
    ],
    "withNext": [
      "büyük laboratuvar paketiyle",
      "with the larger lab package",
      "mit dem größeren Laborpaket"
    ],
    "one": [
      "bir alıştırma",
      "one exercise",
      "eine Übung"
    ],
    "many": [
      "alıştırma",
      "exercises",
      "Übungen"
    ],
    "period": [
      "bir dönemin gideri",
      "one term",
      "ein Semester"
    ],
    "yields": [
      "{n} alıştırma ders içinde bitiyor.",
      "{n} exercises are finished in class.",
      "{n} Übungen werden im Unterricht fertig."
    ],
    "story": [
      "Bir okul iki laboratuvar paketini karşılaştırıyor. Öğrenciler alıştırmalarını ortak bir kuantum bilgisayarında çalıştırıyor. Bu, özel işler için yapılmış yeni tür bir bilgisayardır. Gidere erişim, ders hazırlığı ve destek giriyor.",
      "A school compares two lab packages. Students run their exercises on a shared quantum computer. This is a new type of computer built for special tasks. Costs cover access, lesson preparation and support.",
      "Eine Schule vergleicht zwei Laborpakete. Lernende führen ihre Übungen auf einem gemeinsam genutzten Quantencomputer aus. Das ist ein neuartiger Computer für besondere Aufgaben. Die Kosten umfassen Zugang, Unterrichtsvorbereitung und Betreuung."
    ],
    "counted": [
      "Alıştırma dersin hedefine uymalı ve ders bitmeden sonuçlanmalı. Her alıştırma bir kez sayılıyor.",
      "Exercises count when they meet the learning goal and finish before class ends. Each exercise counts once.",
      "Übungen zählen, wenn sie das Lernziel erfüllen und vor Unterrichtsende fertig sind. Jede Übung zählt einmal."
    ],
    "drop": [
      "Bilgisayarı aynı anda çok kişi kullanmak isteyebilir. O zaman sıra uzar ve bazı sonuçlar dersten sonra gelir. Öğrenci alıştırmayı evde bitirebilir. Evde biten alıştırmaları ayrı sayın.",
      "Many people may want the computer at once. The queue then grows and some results arrive after class. Students can still finish at home. Count work finished at home separately.",
      "Viele Personen können den Computer gleichzeitig nutzen wollen. Dann wird die Warteschlange länger und manche Ergebnisse kommen nach dem Unterricht. Die Übung lässt sich zu Hause beenden. Zählen Sie solche Übungen getrennt."
    ]
  },
  "industry_construction": {
    "base": 9000,
    "count": 120,
    "cost": 11200,
    "planned": 175,
    "limited": 125,
    "idea": [
      "Atölye, parçayı kesmeden önce çizimin güncel olup olmadığına bakabilir. Böylece daha az parça yeniden kesilir. Bu kontrolü beklerken makine boş kalabilir. Bu boş saatler de giderdir. İki etkiyi aynı dönem için ölçün.",
      "A workshop can check that the drawing is current before cutting. Fewer parts then need to be cut again. The machine may stand idle while waiting for this check. Those idle hours cost money too. Measure both effects over the same period.",
      "Eine Werkstatt kann vor dem Zuschnitt prüfen, ob die Zeichnung aktuell ist. Dann müssen weniger Teile neu geschnitten werden. Während der Prüfung steht die Maschine vielleicht still. Auch diese Stunden kosten Geld. Messen Sie beide Wirkungen im selben Zeitraum."
    ],
    "now": [
      "bugünkü üretim planı",
      "the current production plan",
      "der bisherige Fertigungsplan"
    ],
    "next": [
      "yeni üretim planı",
      "the new production plan",
      "der neue Fertigungsplan"
    ],
    "withNext": [
      "yeni üretim planıyla",
      "with the new production plan",
      "mit dem neuen Fertigungsplan"
    ],
    "one": [
      "bir panel",
      "one panel",
      "eine Platte"
    ],
    "many": [
      "panel",
      "panels",
      "Platten"
    ],
    "period": [
      "bir haftanın gideri",
      "one week",
      "eine Woche"
    ],
    "yields": [
      "{n} panelin ölçüsü onaylanıyor.",
      "{n} panels pass the size check.",
      "{n} Platten bestehen die Maßprüfung."
    ],
    "story": [
      "Bir atölye, bina cephesi için panel üretiyor. Cephe, binanın dış yüzüdür. Atölye haftalık iki üretim planını karşılaştırıyor. Gidere ekip, makine ve kontrol giriyor. Malzemeyi proje sahibi veriyor.",
      "A workshop makes panels for the outside of a building. It compares two weekly production plans. Costs cover staff, machinery and inspection. The client supplies the materials.",
      "Eine Werkstatt fertigt Platten für die Außenseite eines Gebäudes. Sie vergleicht zwei Wochenpläne. Die Kosten umfassen Team, Maschinen und Kontrolle. Das Material stellt der Auftraggeber."
    ],
    "counted": [
      "Ölçüsü onaylanan ve teslim edilen paneller sayılıyor.",
      "Panels count once they are delivered and their size is accepted.",
      "Es zählen gelieferte Platten, deren Maße abgenommen sind."
    ],
    "drop": [
      "Bir katın çizimi geç onaylanabilir. O zaman ekip başka katın işine geçer. Makineler yeniden hazırlanır ve zaman kaybolur. Aynı parayla daha az panel biter.",
      "The drawing for one floor may be approved late. The team then switches to another floor. The machines have to be set up again, which takes time. Fewer panels are finished for the same money.",
      "Die Zeichnung für eine Etage kann spät freigegeben werden. Dann wechselt das Team zu einer anderen Etage. Die Maschinen müssen neu eingerichtet werden, und das kostet Zeit. Für dasselbe Geld werden weniger Platten fertig."
    ]
  },
  "industry_education": {
    "base": 2400,
    "count": 30,
    "cost": 3150,
    "planned": 45,
    "limited": 35,
    "idea": [
      "Bir okul, kayıt süresini uzatmadan daha çok öğrenci almak isteyebilir. Bekleme listesindeki kişilere hangi saatte gelebileceklerini sorun. Böylece boşalan yeri daha kolay doldurursunuz. Bu bilginin tarihini de yazın. Bilgi eskiyse kayıt ekibi boşuna arama yapar.",
      "A school may want more learners without extending the sign-up period. Ask people on the waiting list which times suit them. You can then fill an empty place more easily. Write down the date of this information too. If it is old, the admissions team makes calls for nothing.",
      "Eine Schule möchte vielleicht mehr Lernende, ohne die Anmeldezeit zu verlängern. Fragen Sie Personen auf der Warteliste nach passenden Zeiten. So füllen Sie freie Plätze leichter. Notieren Sie auch das Datum dieser Angabe. Ist sie veraltet, ruft das Team vergeblich an."
    ],
    "now": [
      "bugünkü ders programı",
      "the current timetable",
      "der bisherige Stundenplan"
    ],
    "next": [
      "akşam grubu eklenen program",
      "the timetable with an evening group",
      "der Stundenplan mit Abendgruppe"
    ],
    "withNext": [
      "akşam grubu eklenen programla",
      "with the added evening group",
      "mit der zusätzlichen Abendgruppe"
    ],
    "one": [
      "bir öğrencinin kursu",
      "one learner’s course",
      "der Kurs für eine Person"
    ],
    "many": [
      "öğrenci",
      "learners",
      "Personen"
    ],
    "period": [
      "bir dönemin gideri",
      "one term",
      "ein Semester"
    ],
    "yields": [
      "{n} öğrenci kursa başlıyor.",
      "{n} learners start a course.",
      "{n} Personen beginnen einen Kurs."
    ],
    "story": [
      "Bir okul bugünkü ders programına akşam grubu eklemeyi düşünüyor. Gidere eğitmen ve sınıf ücreti giriyor.",
      "A school is thinking of adding an evening group to its timetable. Costs cover tutors and rooms.",
      "Eine Schule möchte ihren Stundenplan vielleicht um eine Abendgruppe ergänzen. Die Kosten umfassen Lehrkräfte und Räume."
    ],
    "counted": [
      "İlk dersine gelen her öğrenci bir kez sayılıyor.",
      "Each learner counts once, when they attend their first class.",
      "Jede Person zählt einmal, sobald sie zur ersten Stunde kommt."
    ],
    "drop": [
      "Gündüz grubundaki bazı öğrenciler akşam grubuna geçebilir. Gündüz grubunda boşalan yerler dolmayabilir. O zaman okulun toplam öğrenci sayısı beklenenden az artar.",
      "Some daytime learners may move to the evening group. Their daytime places may stay empty. The school’s total then grows less than expected.",
      "Einige Personen können vom Tageskurs in die Abendgruppe wechseln. Ihre Plätze am Tag bleiben vielleicht leer. Dann wächst die Gesamtzahl der Schule weniger als erwartet."
    ]
  },
  "industry_health": {
    "base": 1600,
    "count": 200,
    "cost": 2100,
    "planned": 350,
    "limited": 210,
    "idea": [
      "Bir kliniğin birkaç şubesi olabilir. Klinik bütün odaların takvimini tek yerden yönetebilir. Böylece aynı kişiyi yeniden aramak daha az gerekebilir. Ama odanın boş olduğunu önce o şube doğrulamalı. Doğrulamadan saat önerilirse danışma ekibinin işi artabilir. Bu örnek yalnız randevu düzenini anlatıyor.",
      "A clinic may have several sites. It can manage the calendar for all rooms in one place. Staff may then need to call the same person again less often. But the site has to confirm first that the room is free. If times are offered without this, reception may have more work. This example covers only how appointments are arranged.",
      "Eine Klinik kann mehrere Standorte haben. Sie kann alle Raumkalender an einer Stelle verwalten. Dann sind vielleicht weniger wiederholte Anrufe nötig. Der Standort muss aber zuerst bestätigen, dass der Raum frei ist. Ohne diese Bestätigung kann der Empfang mehr Arbeit haben. Dieses Beispiel betrifft nur die Terminorganisation."
    ],
    "now": [
      "bugünkü danışma planı",
      "the current reception plan",
      "der bisherige Empfangsplan"
    ],
    "next": [
      "yeni danışma planı",
      "the new reception plan",
      "der neue Empfangsplan"
    ],
    "withNext": [
      "yeni danışma planıyla",
      "with the new reception plan",
      "mit dem neuen Empfangsplan"
    ],
    "one": [
      "bir randevu değişikliği",
      "one appointment change",
      "eine Terminänderung"
    ],
    "many": [
      "randevu değişikliği",
      "appointment changes",
      "Terminänderungen"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} randevu değişikliği kesinleşiyor.",
      "{n} appointment changes are confirmed.",
      "{n} Terminänderungen werden bestätigt."
    ],
    "story": [
      "Bir klinik, danışma ekibi için aylık iki planı karşılaştırıyor. Bu ekip randevu saatlerini değiştiriyor. Gidere çalışanların zamanı ve takvim yazılımı giriyor.",
      "A clinic compares two monthly plans for its reception team. This team changes appointment times. Costs cover staff time and scheduling software.",
      "Eine Klinik vergleicht zwei Monatspläne für ihr Empfangsteam. Dieses Team ändert Termine. Die Kosten umfassen Arbeitszeit und Kalendersoftware."
    ],
    "counted": [
      "Görevli ve başvuran aynı saatte anlaşırsa değişiklik sayılıyor. Aynı değişiklik için yapılan bütün aramalar bir kez sayılıyor.",
      "A change counts when both sides agree on a time. Several calls about one change count once.",
      "Eine Änderung zählt, wenn beide Seiten dem Termin zustimmen. Mehrere Anrufe zu einer Änderung zählen einmal."
    ],
    "drop": [
      "Kliniğin ikinci şubesi boş odasını geç bildirebilir. O zaman görevli aynı kişiyi yeniden arar. Ay sonunda daha az değişiklik kesinleşir. Hangi şubenin hangi bilgiyi beklediğini bulun.",
      "The clinic’s second site may be late to confirm a free room. Staff then have to call the same person again. Fewer changes are confirmed by month end. Find out which site is waiting for which information.",
      "Der zweite Standort kann freie Räume spät melden. Dann muss das Team dieselbe Person noch einmal anrufen. Bis Monatsende werden weniger Änderungen bestätigt. Klären Sie, welcher Standort auf welche Angabe wartet."
    ]
  },
  "industry_logistics": {
    "base": 1200,
    "count": 240,
    "cost": 1530,
    "planned": 360,
    "limited": 255,
    "idea": [
      "Depo, araç çıkmadan önce siparişin tam olup olmadığına bakabilir. Bu kontrol aracı biraz bekletebilir. Yine de aynı adrese ikinci kez gitmek daha az gerekebilir. İki sayıyı birlikte izleyin. Yükleme ne kadar sürdü? Gün sonunda kaç adreste eksik kaldı?",
      "The depot can check that an order is complete before the vehicle leaves. This check may hold the vehicle up a little. Even so, fewer second trips to the same address may be needed. Watch two numbers together. How long did loading take? At how many addresses was something still missing at the end of the day?",
      "Das Lager kann vor der Abfahrt prüfen, ob eine Bestellung vollständig ist. Das hält das Fahrzeug vielleicht etwas auf. Dafür sind vielleicht weniger Zweitfahrten zur selben Adresse nötig. Beobachten Sie zwei Zahlen zusammen. Wie lange dauerte das Beladen? An wie vielen Adressen fehlte am Tagesende noch etwas?"
    ],
    "now": [
      "bugünkü dağıtım planı",
      "the current delivery plan",
      "der bisherige Lieferplan"
    ],
    "next": [
      "yeni dağıtım planı",
      "the new delivery plan",
      "der neue Lieferplan"
    ],
    "withNext": [
      "yeni dağıtım planıyla",
      "with the new delivery plan",
      "mit dem neuen Lieferplan"
    ],
    "one": [
      "bir teslimat",
      "one delivery",
      "eine Zustellung"
    ],
    "many": [
      "teslimat",
      "deliveries",
      "Zustellungen"
    ],
    "period": [
      "bir günün gideri",
      "one day",
      "ein Tag"
    ],
    "yields": [
      "{n} sipariş ilk gidişte eksiksiz teslim ediliyor.",
      "{n} orders are delivered complete on the first visit.",
      "{n} Bestellungen werden beim ersten Besuch vollständig zugestellt."
    ],
    "story": [
      "Bir dağıtım şirketi aynı bölge için iki günlük planı karşılaştırıyor. Gidere araç, sürücü ve depo kontrolü giriyor.",
      "A delivery company compares two daily plans for the same area. Costs cover vehicles, drivers and depot checks.",
      "Ein Lieferdienst vergleicht zwei Tagespläne für dasselbe Gebiet. Die Kosten umfassen Fahrzeuge, Fahrer und Lagerkontrollen."
    ],
    "counted": [
      "İlk gidişte eksiksiz verilen sipariş bir teslimat sayılıyor. Örneğin aynı siparişin üç kolisi birlikte verilmeli.",
      "An order delivered complete on the first visit counts as one delivery. For example, all three parcels of an order must arrive together.",
      "Eine beim ersten Besuch vollständig übergebene Bestellung zählt als eine Zustellung. Zum Beispiel müssen alle drei Pakete einer Bestellung zusammen ankommen."
    ],
    "drop": [
      "Araç depodan geç çıkabilir. O zaman sürücü bazı teslim saatlerini kaçırır. Sürücü bu adreslere ertesi gün yeniden gider. İkinci gidişte verilen sipariş bu hesapta sayılmaz.",
      "The vehicle may leave the depot late. The driver then misses some delivery times. The driver visits those addresses again the next day. Orders handed over on a second visit do not count here.",
      "Das Fahrzeug kann das Lager zu spät verlassen. Dann verpasst der Fahrer einige Lieferzeiten. Am nächsten Tag fährt er diese Adressen noch einmal an. Beim zweiten Besuch übergebene Bestellungen zählen hier nicht."
    ]
  },
  "industry_manufacturing": {
    "base": 4500,
    "count": 750,
    "cost": 5600,
    "planned": 1120,
    "limited": 800,
    "idea": [
      "Fabrika küçük siparişleri arka arkaya üretebilir. Böylece makineyi daha az kez hazırlar. Bu sıra depoda gereken yeri ve teslim günlerini de değiştirir. Bir hat hızlanırken başka müşterinin parçaları bekleyebilir. Acil siparişlerin teslimini ayrı izleyin.",
      "A factory can make small orders one after another. It then sets up the machine fewer times. This sequence also changes storage space and delivery dates. One line may speed up while another customer’s parts wait. Track deliveries of urgent orders separately.",
      "Eine Fabrik kann kleine Aufträge hintereinander fertigen. Dann richtet sie die Maschine seltener ein. Diese Reihenfolge verändert auch Lagerplatz und Liefertermine. Eine Linie wird schneller, während Teile anderer Kunden vielleicht warten. Verfolgen Sie dringende Aufträge getrennt."
    ],
    "now": [
      "bugünkü vardiya planı",
      "the current shift plan",
      "der bisherige Schichtplan"
    ],
    "next": [
      "yeni vardiya planı",
      "the new shift plan",
      "der neue Schichtplan"
    ],
    "withNext": [
      "yeni vardiya planıyla",
      "with the new shift plan",
      "mit dem neuen Schichtplan"
    ],
    "one": [
      "bir parça",
      "one part",
      "ein Teil"
    ],
    "many": [
      "parça",
      "parts",
      "Teile"
    ],
    "period": [
      "bir vardiyanın gideri",
      "one shift",
      "eine Schicht"
    ],
    "yields": [
      "{n} parça ilk kontrolden geçiyor.",
      "{n} parts pass the first inspection.",
      "{n} Teile bestehen die erste Prüfung."
    ],
    "story": [
      "Bir fabrika benzer ürünler için iki vardiya planını karşılaştırıyor. Gidere ekip, kontrol ve makineler giriyor. Malzeme iki planda da hesaba girmiyor.",
      "A factory compares two shift plans for similar products. Costs cover staff, inspection and machinery. Materials are left out of both plans.",
      "Eine Fabrik vergleicht zwei Schichtpläne für ähnliche Produkte. Die Kosten umfassen Personal, Prüfung und Maschinen. Material bleibt in beiden Plänen außen vor."
    ],
    "counted": [
      "İlk kontrolde kabul edilen parçalar sayılıyor. Düzeltmeye dönen parça sayılmıyor.",
      "Parts count when accepted at the first inspection. Parts sent back for rework do not count.",
      "Es zählen Teile, die bei der ersten Prüfung angenommen werden. Teile mit Nacharbeit zählen nicht."
    ],
    "drop": [
      "Acil siparişler işin sırasını bozabilir. O zaman ekip makinenin kalıbını daha sık değiştirir. Her değişim zaman alır ve daha az parça çıkar. Kontrolden geçmeyen parçaları ayrıca sayın.",
      "Urgent orders may upset the planned sequence. The team then changes the machine tools more often. Each change takes time and fewer parts are made. Count parts that fail inspection separately.",
      "Eilaufträge können die geplante Reihenfolge stören. Dann wechselt das Team öfter die Werkzeuge der Maschine. Jeder Wechsel kostet Zeit, und es entstehen weniger Teile. Zählen Sie nicht bestandene Teile getrennt."
    ]
  },
  "industry_nonprofit": {
    "base": 900,
    "count": 60,
    "cost": 1200,
    "planned": 100,
    "limited": 75,
    "idea": [
      "Bir dernek görevleri mahallelere dağıtmayı deneyebilir. Gönüllülerin yolu kısalırsa daha çok kişi gelebilir. Her mahallede ek görevli ve malzeme de gerekebilir. Biten vardiyaları saymak planlamaya yardım eder. Bu sayı, çalışmanın insanlara ne kadar yararlı olduğunu göstermez. Yararı ayrıca inceleyin.",
      "A charity may try sharing out tasks between local areas. If volunteers travel less, more of them may come. Each area may also need an extra coordinator and supplies. Counting finished shifts helps with planning. This number does not show how much the work helped people. Look at that separately.",
      "Ein Verein kann Aufgaben testweise auf Stadtteile verteilen. Ist der Weg kürzer, kommen vielleicht mehr Freiwillige. Jeder Stadtteil braucht vielleicht auch zusätzliche Betreuung und Material. Abgeschlossene Schichten zu zählen hilft bei der Planung. Die Zahl zeigt nicht, wie sehr die Arbeit Menschen geholfen hat. Prüfen Sie das gesondert."
    ],
    "now": [
      "tek merkezli düzen",
      "the single-centre arrangement",
      "die zentrale Organisation"
    ],
    "next": [
      "mahallelere dağılan düzen",
      "the local arrangement",
      "die Organisation in Stadtteilen"
    ],
    "withNext": [
      "mahallelere dağılan düzenle",
      "with the local arrangement",
      "mit der Organisation in Stadtteilen"
    ],
    "one": [
      "bir gönüllü vardiyası",
      "one volunteer shift",
      "eine Schicht von Freiwilligen"
    ],
    "many": [
      "gönüllü vardiyası",
      "volunteer shifts",
      "Schichten von Freiwilligen"
    ],
    "period": [
      "bir etkinliğin gideri",
      "one event",
      "eine Veranstaltung"
    ],
    "yields": [
      "{n} gönüllü vardiyası tamamlanıyor.",
      "{n} volunteer shifts are completed.",
      "{n} Schichten von Freiwilligen werden abgeschlossen."
    ],
    "story": [
      "Bir dernek aynı etkinlik için iki düzeni karşılaştırıyor. Gönüllüler tek merkezde ya da kendi mahallelerinde çalışabilir. Gidere planlama, yol ve malzeme giriyor. Gönüllülerin emeği için para hesaplanmıyor.",
      "A charity compares two arrangements for the same event. Volunteers can work at one centre or in their own part of town. Costs cover coordination, travel and supplies. Volunteers’ time is not given a price.",
      "Ein Verein vergleicht zwei Formen für dieselbe Veranstaltung. Freiwillige arbeiten an einem zentralen Ort oder in ihrem Stadtteil. Die Kosten umfassen Koordination, Fahrt und Material. Die Zeit der Freiwilligen wird nicht in Geld bewertet."
    ],
    "counted": [
      "Tamamlanan vardiyalar sayılıyor. Bütün vardiyalar aynı uzunlukta.",
      "Completed shifts count. All shifts are the same length.",
      "Es zählen abgeschlossene Schichten. Alle Schichten sind gleich lang."
    ],
    "drop": [
      "Bazı mahallelerde yeterli gönüllü bulunmayabilir. O zaman hazırlanan malzemenin bir bölümü kullanılmaz. Hangi malzemenin sonraki etkinlikte kullanılacağını yazın. Bu hesap, kalan malzemeden para kazanıldığını varsaymıyor.",
      "Some areas may not find enough volunteers. Some of the supplies then go unused. Note which supplies can be used at the next event. This example assumes no money comes back from leftovers.",
      "In manchen Stadtteilen finden sich vielleicht nicht genug Freiwillige. Dann bleibt ein Teil des Materials ungenutzt. Notieren Sie, was sich bei der nächsten Veranstaltung verwenden lässt. Ein Erlös aus Restmaterial ist hier nicht eingerechnet."
    ]
  },
  "industry_property": {
    "base": 2800,
    "count": 40,
    "cost": 3600,
    "planned": 60,
    "limited": 45,
    "idea": [
      "Bir bina yönetimi aynı binadaki bakım işlerini tek ziyarette toplayabilir. Gereken parçalar baştan biliniyorsa ekip daha az kez gelir. Bazı işler bekleyemez. Böyle işler için ayrı ziyaret gerekebilir. Her işin ne kadar beklediğini ayrı yazın.",
      "A property manager can combine repairs in one building into a single visit. If the parts needed are known at the start, the team comes fewer times. Some jobs cannot wait. They may need a separate visit. Record how long each job waited separately.",
      "Eine Hausverwaltung kann Reparaturen in einem Gebäude in einem Besuch erledigen lassen. Sind die nötigen Teile vorab bekannt, kommt das Team seltener. Manche Arbeiten können nicht warten. Sie brauchen vielleicht einen eigenen Besuch. Notieren Sie für jede Arbeit die Wartezeit getrennt."
    ],
    "now": [
      "bugünkü bakım planı",
      "the current maintenance plan",
      "der bisherige Wartungsplan"
    ],
    "next": [
      "yeni bakım planı",
      "the new maintenance plan",
      "der neue Wartungsplan"
    ],
    "withNext": [
      "yeni bakım planıyla",
      "with the new maintenance plan",
      "mit dem neuen Wartungsplan"
    ],
    "one": [
      "bir bakım işi",
      "one repair",
      "eine Reparatur"
    ],
    "many": [
      "bakım işi",
      "repairs",
      "Reparaturen"
    ],
    "period": [
      "bir ayın gideri",
      "one month",
      "ein Monat"
    ],
    "yields": [
      "{n} bakım işi ilk ziyarette bitiyor.",
      "{n} repairs are finished on the first visit.",
      "{n} Reparaturen sind beim ersten Besuch erledigt."
    ],
    "story": [
      "Bir bina yönetimi aylık iki bakım planını karşılaştırıyor. Gidere ekip ve yol giriyor. Yedek parçaların parasını bina sahibi ayrıca ödüyor.",
      "A property manager compares two monthly maintenance plans. Costs cover labour and travel. The owner pays for spare parts separately.",
      "Eine Hausverwaltung vergleicht zwei monatliche Wartungspläne. Die Kosten umfassen Arbeit und Anfahrt. Ersatzteile bezahlt der Eigentümer separat."
    ],
    "counted": [
      "İlk ziyarette biten işler sayılıyor. Aynı arıza için gelen bütün bildirimler tek iş sayılıyor.",
      "Repairs count when finished on the first visit. Several reports of the same fault count as one repair.",
      "Es zählen Reparaturen, die beim ersten Besuch fertig werden. Mehrere Meldungen derselben Störung zählen als eine Reparatur."
    ],
    "drop": [
      "Bazı daireler için giriş izni geç çıkabilir. O zaman ekip binaya gelse de işi yapamaz. Ekip başka bir gün yeniden gelir. Bu işleri ilk ziyarette bitenlerden ayrı yazın.",
      "Permission to enter some flats may come late. The team then reaches the building but cannot do the work. The team has to return another day. Record these jobs separately from first-visit repairs.",
      "Für einige Wohnungen kann die Zugangserlaubnis spät kommen. Dann ist das Team im Gebäude, kann aber nicht arbeiten. Es muss an einem anderen Tag wiederkommen. Erfassen Sie diese Fälle getrennt."
    ]
  },
  "industry_retail": {
    "base": 840,
    "count": 420,
    "cost": 1080,
    "planned": 720,
    "limited": 480,
    "idea": [
      "Bir mağaza zinciri, siparişi müşteriye en yakın şubeye gönderebilir. O şubede son ürün az önce satılmış olabilir. O zaman siparişi başka bir şube hazırlar. Ürün sayısının en son ne zaman kontrol edildiğini yazın. Böylece bu sorunu erken görürsünüz. Söz verilen saati gerçek hazırlık saatiyle karşılaştırın.",
      "A retail chain can send an order to the branch nearest to the customer. That branch may just have sold its last item. Another branch then prepares the order. Write down when the number of items was last checked. You can then spot this problem early. Compare the promised time with the time the order was really ready.",
      "Eine Ladenkette kann eine Bestellung an die nächste Filiale geben. Dort wurde vielleicht gerade das letzte Stück verkauft. Dann bereitet eine andere Filiale die Bestellung vor. Notieren Sie, wann der Bestand zuletzt geprüft wurde. So erkennen Sie das Problem früh. Vergleichen Sie die zugesagte Zeit mit der tatsächlichen."
    ],
    "now": [
      "bugünkü hazırlık planı",
      "the current preparation plan",
      "der bisherige Bereitstellungsplan"
    ],
    "next": [
      "yeni hazırlık planı",
      "the new preparation plan",
      "der neue Bereitstellungsplan"
    ],
    "withNext": [
      "yeni hazırlık planıyla",
      "with the new preparation plan",
      "mit dem neuen Bereitstellungsplan"
    ],
    "one": [
      "bir siparişin hazırlanması",
      "preparing one order",
      "die Bereitstellung einer Bestellung"
    ],
    "many": [
      "sipariş",
      "orders",
      "Bestellungen"
    ],
    "period": [
      "bir günün gideri",
      "one day",
      "ein Tag"
    ],
    "yields": [
      "{n} sipariş zamanında hazır oluyor.",
      "{n} orders are ready on time.",
      "{n} Bestellungen sind pünktlich bereit."
    ],
    "story": [
      "Bir mağaza zinciri, kampanya günü için iki planı karşılaştırıyor. Müşteriler siparişlerini teslim noktasından alıyor. Gidere çalışanlar ve şubeler arasındaki taşıma giriyor.",
      "A retail chain compares two plans for a promotion day. Customers collect their orders from a pickup point. Costs cover staff and transfers between branches.",
      "Eine Ladenkette vergleicht zwei Pläne für einen Aktionstag. Die Kundschaft holt Bestellungen an einer Abholstelle ab. Die Kosten umfassen Personal und Transporte zwischen Filialen."
    ],
    "counted": [
      "Siparişin bütün ürünleri söz verilen saate kadar teslim noktasına gelmeli. Yalnız bu siparişler sayılıyor.",
      "Orders count when every item reaches the pickup point on time.",
      "Bestellungen zählen, wenn alle Artikel pünktlich an der Abholstelle sind."
    ],
    "drop": [
      "Stok, satışa hazır ürün sayısıdır. Şubeler stok bilgisini geç yenileyebilir. O zaman çalışanlar ürünü daha uzun süre arar. Bazı siparişler geç hazırlanır. Müşterinin geç aldığı hazır siparişi bunlardan ayırın.",
      "Branches may update their stock figures late. Staff then spend longer looking for items. Some orders are ready late. Keep these apart from ready orders that customers collect late.",
      "Filialen können ihre Bestände zu spät aktualisieren. Dann sucht das Personal länger nach Artikeln. Manche Bestellungen werden zu spät fertig. Trennen Sie diese von fertigen Bestellungen, die später abgeholt werden."
    ]
  }
}
