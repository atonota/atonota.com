type LocalText = [tr: string, en: string, de: string]
export type MarketReview = {
  question: LocalText
  stages: { titles: LocalText, texts: LocalText }[]
  capital: LocalText
  risk: LocalText
  applications: { sector: string, scenario: LocalText }[]
}

// Each scenario is shared by the field and the sector in which it applies.
export const reviews: Record<string, MarketReview> = {
  "focus_ai": {
    "question": [
      "Hangi işlem yükü yeni donanımı haklı çıkarır?",
      "Which workload warrants new hardware?",
      "Welche Rechenlast rechtfertigt neue Hardware?"
    ],
    "stages": [
      {
        "titles": [
          "Model derleyicisi",
          "Model compiler",
          "Modellcompiler"
        ],
        "texts": [
          "Derleyici, modelin işlemlerini çipin komutlarına dönüştürür. Desteklenmeyen adımlar başka işlemciye aktarılırsa bu geçişin süresini de ölçün.",
          "A compiler translates model operations into chip instructions. Time any handover to another processor for unsupported operations.",
          "Ein Compiler übersetzt Modelloperationen in Chipbefehle. Messen Sie auch die Übergabe an andere Prozessoren bei fehlender Unterstützung."
        ]
      },
      {
        "titles": [
          "Bellek düzeni",
          "Memory layout",
          "Speicherbelegung"
        ],
        "texts": [
          "Aynı anda çalışan oturumlar ara sonuçları saklar. Uzun konuşmalarda belleğin ne zaman dolduğunu ve hangi isteklerin beklediğini izleyin.",
          "Concurrent sessions retain intermediate results. Track when memory fills during long conversations and which requests have to wait.",
          "Parallele Sitzungen speichern Zwischenergebnisse. Beobachten Sie bei langen Dialogen, wann der Speicher voll ist und welche Anfragen warten."
        ]
      },
      {
        "titles": [
          "İstek dağıtımı",
          "Request routing",
          "Verteilung"
        ],
        "texts": [
          "Dağıtıcı kısa ve uzun işleri ayrı sıralara alabilir. Öncelik değişince en uzun bekleyen müşterinin deneyimini tekrar ölçün.",
          "A scheduler can separate short and long jobs. After changing priorities, check the experience of customers who wait longest.",
          "Die Steuerung kann kurze und lange Aufgaben getrennt einreihen. Prüfen Sie nach einer Änderung der Prioritäten die längsten Wartezeiten."
        ]
      }
    ],
    "capital": [
      "Yeni kartlar için peşin ödemeyi, yazılım uyarlama süresini ve eski sistemin geçiş giderini ayırın. Kiralık kapasitede aynı modeli deneyerek satın alma kararını ertelemek mümkün mü?",
      "Separate the upfront cost of boards, software adaptation and running the old system during migration. Could a trial on rented capacity defer the purchase?",
      "Trennen Sie den Kaufpreis der Karten, die Softwareanpassung und den Übergangsbetrieb des Altsystems. Kann ein Test auf gemieteter Kapazität den Kauf verschieben?"
    ],
    "risk": [
      "Model güncellemesi daha fazla belleğe ihtiyaç duyarsa tek karta sığan iş iki karta dağılabilir. Yeni maliyeti kartlar arasındaki aktarım süresiyle hesaplayın.",
      "A larger model update could split a job across two boards. Recalculate costs including time spent transferring data between them.",
      "Benötigt eine Modellversion mehr Speicher, verteilt sich eine Aufgabe womöglich auf zwei Karten. Berücksichtigen Sie den Datentransfer bei der Neuberechnung."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "Ürün aramasında, yazım hatası içeren sorguların kaçında doğru ürün ilk ekranda görünüyor? Kampanya saatlerinde kaliteyi ve beklemeyi birlikte izleyin.",
          "For mistyped searches, how often does the right product appear on the first screen? Track quality alongside delays during promotions.",
          "Wie oft erscheint bei Tippfehlern das richtige Produkt auf der ersten Seite? Prüfen Sie bei Aktionen Qualität und Wartezeit gemeinsam."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Bir dersin altyazılarını bütün sınıfa aynı anda sunmayı deneyin. Son cümlenin görünme gecikmesini hatalı terim sayısıyla birlikte kaydedin.",
          "Trial simultaneous captions for a class. Record how late the last sentence appears and count incorrect technical terms.",
          "Testen Sie gleichzeitige Untertitel für eine Klasse. Erfassen Sie die Verzögerung des letzten Satzes und fehlerhafte Fachbegriffe."
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Hat kamerası iki ürün arasında karar vermek zorunda. Görüntü işleme süresini parçanın ayırma noktasına ulaşma süresiyle karşılaştırın.",
          "A line camera must classify each part before sorting. Compare processing time with the journey to the sorting point.",
          "Eine Kamera muss jedes Teil vor der Sortierung einordnen. Vergleichen Sie die Bildverarbeitung mit der Fahrzeit zur Sortierstelle."
        ]
      }
    ]
  },
  "focus_chips": {
    "question": [
      "Bir kusur ne zaman maliyete dönüşür?",
      "When does a defect become expensive?",
      "Wann wird ein Fehler teuer?"
    ],
    "stages": [
      {
        "titles": [
          "Desen denetimi",
          "Pattern inspection",
          "Musterprüfung"
        ],
        "texts": [
          "Bir yüzey görüntüsündeki işaret her zaman işlev kaybı anlamına gelmez. Aynı konumdaki elektrik testiyle görüntü kaydını eşleştirin.",
          "A mark in an image need not impair function. Match the image to the electrical test at that location.",
          "Eine sichtbare Stelle muss die Funktion nicht beeinträchtigen. Ordnen Sie ihr den elektrischen Test derselben Position zu."
        ]
      },
      {
        "titles": [
          "Paketleme",
          "Packaging",
          "Gehäusemontage"
        ],
        "texts": [
          "Çipleri ortak bir gövdeye yerleştirmeden önce yapılan test ek süre alır. Bu süreyi hatalı bir bileşen yüzünden kaybedilen paketlerle karşılaştırın.",
          "Testing before combining chips in one package takes time. Weigh that time against complete packages lost to a single faulty component.",
          "Die Prüfung vor dem Einbau mehrerer Chips kostet Zeit. Vergleichen Sie diese mit dem Verlust ganzer Baugruppen durch ein defektes Teil."
        ]
      },
      {
        "titles": [
          "Son test",
          "Final test",
          "Endprüfung"
        ],
        "texts": [
          "Müşterilerin kabul koşulları değişebilir. Her ürün sınıfında ilk denemede geçenleri, tekrar ölçülenleri ve ayrılanları ayrı raporlayın.",
          "Acceptance criteria may vary by customer. Report first passes, retests and rejects separately for each product grade.",
          "Abnahmekriterien können je nach Kunde abweichen. Erfassen Sie je Produktklasse bestandene Erstprüfungen, Nachprüfungen und Ausschuss getrennt."
        ]
      }
    ],
    "capital": [
      "Ölçüm cihazının fiyatına kurulum sırasında duracak hattın maliyetini ekleyin. Birden çok ürün aynı cihazı kullanabilirse her geçişte gereken yeniden ayarı bütçeye alın.",
      "Add lost production during installation to the price of inspection equipment. Budget for recalibration whenever several products share a tool.",
      "Addieren Sie den Produktionsausfall beim Einbau zum Gerätepreis. Planen Sie bei gemeinsamer Nutzung die Kalibrierung für jeden Produktwechsel ein."
    ],
    "risk": [
      "Daha sıkı bir eşik kusuru erken yakalayabilir. Sağlam parçaları da eliyorsa satışa uygun çıktı azalır. Ayrılan örnekleri bağımsız bir ölçümle kontrol edin.",
      "A stricter threshold may catch defects earlier yet discard usable parts. Check a sample of rejects with an independent measurement.",
      "Ein strengerer Grenzwert kann Fehler früher erfassen und zugleich brauchbare Teile aussortieren. Prüfen Sie eine Stichprobe unabhängig nach."
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir sensör üreticisi, müşteriden dönen parçaları ilk üretim partisiyle eşleştirebilir mi? Tedarikçi değişiminin etkisini aynı ürün ailesinde inceleyin.",
          "Can a sensor maker trace returns to their original batch? Assess a supplier change within the same product family.",
          "Kann der Sensorhersteller Rückläufer dem Fertigungslos zuordnen? Prüfen Sie den Lieferantenwechsel innerhalb einer Produktfamilie."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Depo okuyucularındaki yeni çipi aynı etiketlerle sınayın. Tekrar okutma sayısının yanı sıra yükleme kapısındaki beklemeyi de kaydedin.",
          "Test a new warehouse reader chip on identical tags. Record repeated scans and time spent waiting at the loading bay.",
          "Testen Sie einen neuen Leserchip mit denselben Etiketten. Zählen Sie Mehrfachlesungen und messen Sie Wartezeiten am Ladetor."
        ]
      }
    ]
  },
  "focus_centres": {
    "question": [
      "Kapasite hangi gün kullanılabilir?",
      "When is capacity ready for use?",
      "Ab wann ist Kapazität nutzbar?"
    ],
    "stages": [
      {
        "titles": [
          "Bağlantı",
          "Connection",
          "Anschluss"
        ],
        "texts": [
          "Bir tesiste ayrılan elektrik gücünü fiilen devreye alınan güçten ayırın. Her bölüm için sayaç kaydının hangi tarihte başlayacağını belirleyin.",
          "Distinguish reserved power from energised capacity. Establish when metering starts for each part of the facility.",
          "Unterscheiden Sie reservierte und tatsächlich zugeschaltete Leistung. Klären Sie den Messbeginn je Abschnitt."
        ]
      },
      {
        "titles": [
          "Isı yönetimi",
          "Heat management",
          "Wärmemanagement"
        ],
        "texts": [
          "Yoğun sunucu kabinlerini tek sıraya yerleştirmek soğutma yükünü değiştirebilir. Bina ortalamasının yanında en sıcak sıranın ölçümünü isteyin.",
          "Clustering dense server cabinets can change cooling demand. Request readings for the hottest row alongside building averages.",
          "Dicht belegte Serverschränke können lokal die Kühllast erhöhen. Prüfen Sie neben dem Gebäudemittel auch die wärmste Reihe."
        ]
      },
      {
        "titles": [
          "Teslim",
          "Handover",
          "Übergabe"
        ],
        "texts": [
          "Müşteri ağ bağlantısını ve yedek sistemi hangi tarihte kabul ediyor? Kiraya hazır alan ile fatura kesilebilen alan arasındaki süreyi kaydedin.",
          "When does the customer accept networking and backup systems? Track the gap between space becoming available and billing starting.",
          "Wann nimmt der Kunde Netz und Ersatzsysteme ab? Erfassen Sie die Zeit zwischen Vermietbarkeit und Abrechnungsbeginn."
        ]
      }
    ],
    "capital": [
      "Trafo siparişi, bina teslimi ve müşteri ödemesi farklı tarihlere düşebilir. Her salon için bu tarihler arasındaki nakit ihtiyacını ayrı hesaplayın.",
      "Transformer orders, building handover and customer payments can fall months apart. Calculate the funding gap for each hall separately.",
      "Trafobestellung, Gebäudeübergabe und Zahlung können zeitlich auseinanderliegen. Ermitteln Sie den Finanzierungsbedarf für jede Halle einzeln."
    ],
    "risk": [
      "Tek kiracı ilk salonu doldurabilir. İkinci salonu aynı yoğunlukta kiralayabilecek müşteri bulunmazsa hangi donanım siparişi ötelenebilir?",
      "One tenant could fill the first hall. Which equipment orders could wait if no comparable tenant takes the next one?",
      "Ein Mieter könnte die erste Halle füllen. Welche Bestellungen lassen sich verschieben, falls ein ähnlicher Folgemieter ausbleibt?"
    ],
    "applications": [
      {
        "sector": "industry_property",
        "scenario": [
          "Bir bina sahibi teknik alanı kiraya vermeden önce enerji, bakım ve ortak alan giderlerini paylaştırır. Boş kalan kabinlerin sabit giderini kimin üstleneceğini netleştirin.",
          "Before leasing technical space, allocate power, maintenance and common costs. Agree who carries fixed charges for empty racks.",
          "Ordnen Sie vor der Vermietung Strom, Wartung und Gemeinschaftskosten zu. Klären Sie die Fixkosten leerer Racks."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Üniversitenin hesaplama salonu dönem sonunda yoğunlaşıyorsa boş haftalarda başka fakültelerin işlerini planlayın. Ertelenen araştırma işlerini ayrıca sayın.",
          "If demand peaks at term end, schedule other faculties during quiet weeks. Count deferred research jobs separately.",
          "Planen Sie bei Spitzen zum Semesterende andere Fakultäten für ruhige Wochen ein. Zählen Sie verschobene Forschungsaufträge getrennt."
        ]
      }
    ]
  },
  "focus_cloud": {
    "question": [
      "Hangi iş sürekli kapasite gerektirir?",
      "Which jobs need permanent capacity?",
      "Welche Aufgaben brauchen dauerhaft Kapazität?"
    ],
    "stages": [
      {
        "titles": [
          "Depolama",
          "Storage",
          "Speicher"
        ],
        "texts": [
          "Arşivdeki bir dosyanın saklama ücretine, gerektiğinde geri alma süresini ve bedelini ekleyin.",
          "Include retrieval fees and delays in the cost of keeping an archived file.",
          "Ergänzen Sie die Archivkosten um Gebühren und Dauer des Abrufs."
        ]
      },
      {
        "titles": [
          "İşlem",
          "Compute",
          "Berechnung"
        ],
        "texts": [
          "Gece raporlarını gündüz siparişlerinden ayırın. Ertelenebilen işlerin hangi saatte bitmesi gerektiğini belirleyin.",
          "Separate overnight reporting from daytime orders. Define a deadline for jobs that can wait.",
          "Trennen Sie Nachtberichte von Tagesbestellungen. Legen Sie Fristen für verschiebbare Aufgaben fest."
        ]
      },
      {
        "titles": [
          "Veri aktarımı",
          "Transfer",
          "Datentransfer"
        ],
        "texts": [
          "Birden fazla bölgede tutulan kopyaları izleyin. Her güncellemenin kaç kez ücretli veri aktarımı başlattığını sayın.",
          "Trace copies across regions. Count chargeable transfers per update.",
          "Verfolgen Sie Kopien über Regionen hinweg. Zählen Sie kostenpflichtige Übertragungen je Änderung."
        ]
      }
    ],
    "capital": [
      "Uzun süreli kapasite taahhüdünü en sakin ayın iş yüküyle karşılaştırın. Kullanılmayan saatler dahil işlem başına gideri hesaplayın.",
      "Compare a long reservation with the quietest month. Calculate cost per transaction including unused hours.",
      "Vergleichen Sie lange Reservierungen mit dem ruhigsten Monat. Berechnen Sie Kosten je Vorgang einschließlich ungenutzter Stunden."
    ],
    "risk": [
      "Taşınma sırasında iki hizmet birlikte çalışabilir. Eski kayıtların doğrulanması uzarsa çift fatura süresini yeniden hesaplayın.",
      "Two services may run during migration. Revisit overlapping bills if historical reconciliation slips.",
      "Während des Umzugs können zwei Dienste laufen. Prüfen Sie die doppelten Kosten bei verzögertem Datenabgleich."
    ],
    "applications": [
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir derneğin etkinlik kayıtları birkaç günde yoğunlaşıyorsa geçici kapasitenin ne zaman kapanacağını önceden belirleyin.",
          "For a charity event with a short registration rush, decide when temporary capacity will expire.",
          "Legen Sie bei kurzer Anmeldespitze einer Vereinsveranstaltung das Ende zusätzlicher Kapazität fest."
        ]
      },
      {
        "sector": "industry_retail",
        "scenario": [
          "Aynı katalog değişikliğini tüm mağazalara göndermekle yalnız ilgili şubelere göndermenin veri giderini karşılaştırın.",
          "Compare the cost of distributing catalogue updates to every shop with sending only relevant changes.",
          "Vergleichen Sie die Übertragungskosten für vollständige Kataloge und gezielte Filialänderungen."
        ]
      }
    ]
  },
  "focus_power": {
    "question": [
      "Bağlantının değeri hangi saatte ortaya çıkar?",
      "At what hour does a connection matter?",
      "Zu welcher Stunde zählt der Anschluss?"
    ],
    "stages": [
      {
        "titles": [
          "Üretim",
          "Generation",
          "Erzeugung"
        ],
        "texts": [
          "Üretim eğrisiyle tüketimi aynı saat diliminde karşılaştırın. Fazla üretimin alıcı bulamadığı aralıkları işaretleyin.",
          "Align supply and demand in one time zone. Mark intervals with no buyer for surplus output.",
          "Vergleichen Sie Angebot und Verbrauch in derselben Zeitzone. Markieren Sie Überschüsse ohne Abnehmer."
        ]
      },
      {
        "titles": [
          "Depolama",
          "Storage",
          "Speicherung"
        ],
        "texts": [
          "Pile giren elektriği daha sonra tüketiciye ulaşan miktarla karşılaştırın. Aradaki kaybı her kullanım için hesaba katın.",
          "Compare energy entering the battery with energy delivered later. Include losses on every cycle.",
          "Vergleichen Sie die geladene und später abgegebene Energie. Berücksichtigen Sie Verluste je Zyklus."
        ]
      },
      {
        "titles": [
          "Dağıtım",
          "Distribution",
          "Verteilung"
        ],
        "texts": [
          "Birden çok kullanıcının aynı anda çektiği gücü izleyin. Bağlantı sınırı hangi siparişin zamanını etkiliyor?",
          "Track simultaneous demand. Which order does the connection limit delay?",
          "Beobachten Sie gleichzeitige Lasten. Welcher Auftrag verzögert sich durch die Anschlussgrenze?"
        ]
      }
    ],
    "capital": [
      "Kapasite artışıyla vardiya değişiminin toplam giderini aynı dönemde karşılaştırın. Yeni bağlantıdan önce başlayan kira ödemelerini ekleyin.",
      "Compare expansion with revised shifts over the same period. Include rent due before the connection opens.",
      "Vergleichen Sie Ausbau und Schichtwechsel im selben Zeitraum. Rechnen Sie vor Anschlussbeginn fällige Miete ein."
    ],
    "risk": [
      "Tek bir yoğun günü yıl geneline taşımayın. Mevsimsel talep düşerse kullanılmayan kapasitenin sabit gideri kime kalıyor?",
      "Avoid extrapolating one peak day. Who carries fixed costs when seasonal demand subsides?",
      "Rechnen Sie einen Spitzentag nicht aufs Jahr hoch. Wer trägt Fixkosten bei saisonal sinkender Nachfrage?"
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Fırınların başlama saatlerini değiştirmek güç ihtiyacını azaltabilir. Teslim sırasının bozulup bozulmadığını kontrol edin.",
          "Staggering ovens may lower peak demand. Check that dispatch order still holds.",
          "Versetzte Ofenstarts könnten Spitzen senken. Prüfen Sie die Lieferreihenfolge."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Binadaki araç şarjını ortak alan tüketimiyle birlikte inceleyin. Kiracıların çıkış saatinde hazır araçları sayın.",
          "Review charging alongside shared building loads. Count vehicles ready when tenants leave.",
          "Prüfen Sie Ladestrom und Allgemeinverbrauch gemeinsam. Zählen Sie abfahrbereite Fahrzeuge."
        ]
      },
      {
        "sector": "industry_construction",
        "scenario": [
          "Şantiye elektriğinin kalıcı bağlantıya dönüşeceği tarihi ekipman kiralama takvimiyle eşleştirin.",
          "Match the permanent site connection date with the equipment hire schedule.",
          "Stimmen Sie den dauerhaften Baustromanschluss mit dem Mietplan der Geräte ab."
        ]
      }
    ]
  },
  "focus_security": {
    "question": [
      "Hangi uyarı bir karara dönüşüyor?",
      "Which alert leads to action?",
      "Welche Meldung löst eine Entscheidung aus?"
    ],
    "stages": [
      {
        "titles": [
          "Kapsam",
          "Coverage",
          "Umfang"
        ],
        "texts": [
          "Varlık listesinde son güncelleme tarihini görün. Denetim dışında kalan cihazları sonuçtan ayrı verin.",
          "Date the inventory. List devices excluded from review separately.",
          "Datieren Sie das Inventar. Weisen Sie ungeprüfte Geräte separat aus."
        ]
      },
      {
        "titles": [
          "Olay eşleştirme",
          "Correlation",
          "Zuordnung"
        ],
        "texts": [
          "Aynı kesintiye ait bildirimleri tek kayıtta toplayın. İlk bildirim saatini koruyun.",
          "Group reports of the same outage while retaining the earliest timestamp.",
          "Bündeln Sie Meldungen zum selben Ausfall. Behalten Sie den ersten Zeitpunkt bei."
        ]
      },
      {
        "titles": [
          "Takip",
          "Follow-up",
          "Nachkontrolle"
        ],
        "texts": [
          "Kapanan kaydın sahibini ve kontrol sonucunu eşleştirin. Yeniden açılan kayıtları ayrıca izleyin.",
          "Match each closure to its owner and verification result. Track reopened cases separately.",
          "Ordnen Sie Abschlüssen Verantwortliche und Prüfergebnis zu. Verfolgen Sie erneut geöffnete Fälle."
        ]
      }
    ],
    "capital": [
      "Lisansın yanında ilk kurulum, nöbet ve inceleme emeğini bütçeye ekleyin. Yeni bir birim katıldığında hangi işler tekrar ediyor?",
      "Budget for setup, on-call cover and review alongside licences. Which tasks recur for each new department?",
      "Planen Sie Einrichtung, Bereitschaft und Prüfung zusätzlich zur Lizenz ein. Welche Arbeiten wiederholen sich je Abteilung?"
    ],
    "risk": [
      "Düşen uyarı sayısı kapsam kaybından kaynaklanabilir. Karşılaştırmadan önce iki dönemde de izlenen cihazları belirleyin.",
      "Fewer alerts may reflect lost coverage. Identify assets monitored throughout both periods before comparing.",
      "Weniger Meldungen können auf Lücken beruhen. Vergleichen Sie Geräte, die in beiden Zeiträumen erfasst waren."
    ],
    "applications": [
      {
        "sector": "industry_health",
        "scenario": [
          "Klinik danışmasında görev değiştiren çalışanın eski takvim yetkisinin kapandığını kim doğruluyor?",
          "Who checks that reception staff lose previous calendar access after changing roles?",
          "Wer prüft nach Aufgabenwechsel den Entzug alter Kalenderrechte am Klinikempfang?"
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Gönüllülerin etkinlik sonrasında hangi ortak dosyalara erişmesi gerekiyor? Her dosyaya bir sorumlu ve gözden geçirme tarihi atayın.",
          "Which shared files do volunteers need after an event? Assign each an owner and review date.",
          "Welche Dateien brauchen Helfer nach dem Einsatz? Legen Sie Zuständigkeit und Prüftermin fest."
        ]
      }
    ]
  },
  "focus_robotics": {
    "question": [
      "Hattın en yavaş adımı değişiyor mu?",
      "Does the bottleneck move?",
      "Verschiebt sich der Engpass?"
    ],
    "stages": [
      {
        "titles": [
          "Görüntüleme",
          "Vision",
          "Bilderkennung"
        ],
        "texts": [
          "Parlak ambalaj ve farklı ışık koşullarında ayırt edilemeyen ürünleri sayın.",
          "Count unrecognised products under different lighting and reflective packaging.",
          "Zählen Sie nicht erkannte Produkte bei wechselndem Licht und glänzender Verpackung."
        ]
      },
      {
        "titles": [
          "Tutucu",
          "Gripper",
          "Greifer"
        ],
        "texts": [
          "Her ürün boyu için tutucu değişim süresini kaydedin. Düşen ürünlerin yeniden işlenmesini ekleyin.",
          "Time tool changes by product size. Include rework for dropped items.",
          "Messen Sie Wechselzeiten je Produktgröße. Berücksichtigen Sie Nacharbeit nach Fehlgriffen."
        ]
      },
      {
        "titles": [
          "Hat kontrolü",
          "Line control",
          "Liniensteuerung"
        ],
        "texts": [
          "Çıkış bandı dolduğunda robotun beklediği süreyi arızalardan ayrı gösterin.",
          "Separate waiting for a full conveyor to clear from equipment faults.",
          "Trennen Sie Wartezeit am vollen Förderband von Störungen."
        ]
      }
    ],
    "capital": [
      "İlk hücredeki tasarım maliyetini sonraki kurulumlardan ayırın. Her tesiste yeniden tasarlanan parçalar çoğalırsa çoğaltma bütçesi değişir.",
      "Separate initial cell engineering from later installations. Revisit rollout costs when each site needs redesigned parts.",
      "Trennen Sie die erste Konstruktion von Folgeinstallationen. Prüfen Sie Ausbaukosten bei standortspezifischen Anpassungen."
    ],
    "risk": [
      "Kolay ürünlerle yapılan gösteri vardiyayı temsil etmeyebilir. Küçük siparişleri ve sık boy değişimlerini denemeye katın.",
      "An easy demonstration may misrepresent a shift. Include short runs and frequent size changes.",
      "Eine einfache Vorführung kann täuschen. Testen Sie kleine Lose und häufige Größenwechsel."
    ],
    "applications": [
      {
        "sector": "industry_logistics",
        "scenario": [
          "Paket ayırma hızını kamyon kalkışına yetişen siparişlerle birlikte ölçün. Bekleme yalnızca yükleme kapısına mı taşındı?",
          "Measure sorting speed against orders meeting departures. Has the queue simply moved to loading?",
          "Vergleichen Sie Sortiertempo und pünktliche Verladung. Wandert die Schlange nur zum Tor?"
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Montaj istasyonunda yeni ürün boyuna geçerken ilk sağlam parçaya kadar geçen süreyi kaydedin.",
          "Time the first conforming assembly after a size change.",
          "Messen Sie nach einem Größenwechsel die Zeit bis zum ersten einwandfreien Teil."
        ]
      }
    ]
  },
  "focus_software": {
    "question": [
      "Bir iş kaç kez kayda giriyor?",
      "How many times is a job entered?",
      "Wie oft wird ein Vorgang erfasst?"
    ],
    "stages": [
      {
        "titles": [
          "Veri bağlantısı",
          "Data integration",
          "Datenanbindung"
        ],
        "texts": [
          "Talep numarasını siparişe ve faturaya taşıyın. Aynı satırın farklı birimlerle kaydedildiği noktaları belirleyin.",
          "Carry the request number into orders and invoices. Find lines recorded in different units.",
          "Übernehmen Sie die Anfragenummer in Bestellung und Rechnung. Suchen Sie Positionen mit unterschiedlichen Maßeinheiten."
        ]
      },
      {
        "titles": [
          "Yetki kuralları",
          "Permissions",
          "Berechtigungen"
        ],
        "texts": [
          "Onaylayan kişi izinliyken talebin hangi sıraya düştüğünü izleyin. Geçici yetkinin bitiş tarihi kimde kayıtlı?",
          "Trace the queue for a request when its approver is away. Who records the end of delegated authority?",
          "Verfolgen Sie Anträge während der Abwesenheit des Freigebenden. Wer erfasst das Ende der Vertretung?"
        ]
      },
      {
        "titles": [
          "İş geçmişi",
          "History",
          "Verlauf"
        ],
        "texts": [
          "Değişen tutarları ilk kaydın üzerine yazmadan saklayın. Yeni sürümü kim, hangi belgeye bakarak onayladı?",
          "Keep amended amounts alongside original entries. Who approved the revision and on what evidence?",
          "Bewahren Sie geänderte Beträge neben dem Original auf. Wer hat die Änderung anhand welcher Unterlage genehmigt?"
        ]
      }
    ],
    "capital": [
      "Abonelik geliriyle müşteriye özel geliştirme ücretini ayırın. Yeni birimler katıldıkça aynı ayarlardan kaçının yeniden kullanılabildiğini izleyin.",
      "Separate subscriptions from custom development fees. Track how much configuration carries over to each new department.",
      "Trennen Sie Abos von individueller Entwicklung. Prüfen Sie, wie viele Einstellungen weitere Abteilungen übernehmen können."
    ],
    "risk": [
      "Bir işlem ekrandan kalksa da çalışan aynı bilgiyi kişisel tabloda tutabilir. Ay sonundaki düzeltme süresini de ölçün.",
      "Staff might still keep private spreadsheets after a step disappears. Measure time spent correcting month-end records too.",
      "Nach Wegfall eines Schritts bleiben womöglich eigene Tabellen bestehen. Erfassen Sie Korrekturen zum Monatsende."
    ],
    "applications": [
      {
        "sector": "industry_construction",
        "scenario": [
          "Şantiye ekibi ek iş talebini hangi keşif satırına bağlıyor? Güncel miktarı eski onayla karıştırmamak için değişiklik tarihini gösterin.",
          "Which estimate line covers additional site work? Show the revision date to distinguish new quantities from previous approvals.",
          "Welche Position deckt zusätzliche Bauarbeiten ab? Zeigen Sie das Änderungsdatum neben früheren Freigaben."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Ders saatini değiştiren eğitmenin listesiyle kayıt ekibinin bekleme listesini eşleştirin. Yeni saati kabul etmeyenleri ayrı tutun.",
          "Match the tutor’s revised register to admissions’ waiting list. Identify people unable to attend at the new time.",
          "Gleichen Sie Kursliste und Warteliste ab. Erfassen Sie Absagen zum neuen Termin gesondert."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bakım ekibi parçayı değiştirdiğinde hangi bina kaydı güncelleniyor? Eski parçaya bağlı açık işleri yeni kayda aktarırken sorumlusunu koruyun.",
          "Which building record changes when a part is replaced? Preserve ownership when transferring open tasks.",
          "Welcher Gebäudeeintrag ändert sich beim Teiletausch? Behalten Sie Zuständigkeiten für offene Aufgaben bei."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir gönüllü vardiyasından ayrıldığında görev listesini yeniden dağıtın. Görevi devralan kişi tamamlanmış işlerle açık işleri ayırabiliyor mu?",
          "Reassign tasks when a volunteer leaves. Can the replacement distinguish completed work from outstanding requests?",
          "Verteilen Sie bei Schichtwechsel die Aufgaben neu. Erkennt die Vertretung, welche Arbeiten noch offen sind?"
        ]
      }
    ]
  },
  "focus_finance": {
    "question": [
      "Tahsilat hangi kaydı kapatır?",
      "Which entry does a payment settle?",
      "Welchen Posten gleicht eine Zahlung aus?"
    ],
    "stages": [
      {
        "titles": [
          "Ödeme talebi",
          "Payment request",
          "Zahlungsanfrage"
        ],
        "texts": [
          "Bir siparişe ikinci kez ödeme istendiğinde ilk denemenin durumunu koruyun. İki talebin tek satışa ait olduğunu gösterebiliyor musunuz?",
          "Keep the status of the first attempt when payment is requested again. Can both be traced to one sale?",
          "Bewahren Sie beim zweiten Versuch den Status des ersten. Lassen sich beide demselben Verkauf zuordnen?"
        ]
      },
      {
        "titles": [
          "Mutabakat",
          "Reconciliation",
          "Abgleich"
        ],
        "texts": [
          "Mutabakat, iki tarafın kayıtlarını karşılaştırır. Kesinti ve iadeleri toplu banka hareketinden ayırarak satıcıya düşen tutarı bulun.",
          "Reconciliation compares two parties’ records. Separate fees and refunds from a bulk bank entry to identify each seller’s share.",
          "Beim Abgleich werden zwei Buchungen verglichen. Trennen Sie Gebühren und Erstattungen von der Sammelzahlung je Verkäufer."
        ]
      },
      {
        "titles": [
          "İtiraz",
          "Disputes",
          "Reklamation"
        ],
        "texts": [
          "Alıcı işlemin yalnız bir kısmına itiraz edebilir. Satıcıya yapılacak sonraki ödemede düzeltmenin hangi siparişe ait olduğunu gösterin.",
          "A buyer might dispute part of a transaction. Identify the original order behind the adjustment on the next payout.",
          "Ein Käufer kann einen Teilbetrag beanstanden. Zeigen Sie bei der nächsten Auszahlung die Bestellung zur Korrektur an."
        ]
      }
    ],
    "capital": [
      "Satıcıya ödeme ile müşteriden tahsilat arasındaki günleri hesaplayın. İade yoğunlaştığında bekleyen tutarı işlem ücretlerinden ayrı izleyin.",
      "Count days between settlement and payment to sellers. Track outstanding refunds separately from fees during a surge in returns.",
      "Ermitteln Sie die Tage zwischen Zahlungseingang und Auszahlung. Beobachten Sie ausstehende Erstattungen getrennt von Gebühren."
    ],
    "risk": [
      "Aynı toplamın tutması her satıcının doğru ödeme aldığını göstermez. Ters yönlü iki fark birbirini kapatabilir. Satıcı düzeyinde kontrol gerekir.",
      "Matching totals can conceal two offsetting errors. Reconcile individual sellers before clearing aggregate balances.",
      "Gleiche Summen können gegenläufige Fehler verdecken. Prüfen Sie deshalb den Saldo jedes Verkäufers."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "Yurt dışındaki bir müşteri internetten aldığı iki çift ayakkabıdan birini iade ediyor. Satıcıya ödenen tutar neden değişti? Sipariş numarasıyla iade tutarını, kur farkını ve pazar yeri kesintilerini ayrı ayrı kontrol edin.",
          "An overseas customer returns one of two pairs of shoes bought online. Why has the seller’s payout changed? Use the order number to check the refund, exchange rate difference and marketplace fees separately.",
          "Ein Kunde im Ausland schickt eines von zwei online bestellten Paaren Schuhe zurück. Warum ändert sich die Auszahlung an den Händler? Prüfen Sie Erstattung, Kursdifferenz und Marktplatzgebühren einzeln anhand der Bestellnummer."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir etkinliğe ayrılmış bağışları toplu banka ödemesiyle eşleştirin. Adları göstermeden açıklanamayan fark tutarını raporlayın.",
          "Match designated donations to the combined bank payment. Report unresolved differences without donor names.",
          "Ordnen Sie zweckgebundene Spenden der Sammelzahlung zu. Melden Sie ungeklärte Differenzen ohne Namen."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Bir teslimat iki araç arasında paylaşıldığında taşıma ücretini hangi belge bölüştürüyor? Aynı mesafeyi ikinci kez ücretlendirmeyin.",
          "When two vehicles share a delivery, which document allocates charges? Check for duplicate mileage.",
          "Welcher Beleg verteilt die Kosten einer geteilten Lieferung? Prüfen Sie doppelt berechnete Strecken."
        ]
      }
    ]
  },
  "focus_ads": {
    "question": [
      "Reklam bütçesi hangi satışı değiştirdi?",
      "Which sale did advertising influence?",
      "Welchen Kauf hat Werbung beeinflusst?"
    ],
    "stages": [
      {
        "titles": [
          "Hedef kitle",
          "Audience",
          "Zielgruppe"
        ],
        "texts": [
          "Kampanyadan önce kimlerin değerlendirmeye gireceğini belirleyin. Önceki müşterileri ilk kez alışveriş yapanlardan ayırın.",
          "Define eligibility before launch. Separate returning customers from first-time buyers.",
          "Bestimmen Sie die Teilnahme vor dem Start. Trennen Sie Stammkunden und Erstkäufer."
        ]
      },
      {
        "titles": [
          "Karşılaştırma",
          "Comparison",
          "Vergleich"
        ],
        "texts": [
          "Reklam gösterilmeyen benzer bir grup belirleyin. İki grupta fiyatların, stokların ve teslim koşullarının aynı kalıp kalmadığını izleyin.",
          "Identify a similar group without ads. Monitor differences in price, availability and delivery between groups.",
          "Bestimmen Sie eine ähnliche Gruppe ohne Werbung. Prüfen Sie Preise, Bestände und Lieferbedingungen in beiden Gruppen."
        ]
      },
      {
        "titles": [
          "Sonuç ölçümü",
          "Measurement",
          "Auswertung"
        ],
        "texts": [
          "İade süresi bittikten sonra kalan siparişleri sayın. Kampanyanın öne çektiği alışverişleri görmek için sonraki dönemi de izleyin.",
          "Count retained orders after the returns window. Look for purchases brought forward from the following period.",
          "Zählen Sie Bestellungen nach Ablauf der Rückgabefrist. Prüfen Sie, ob Käufe aus der Folgeperiode vorgezogen wurden."
        ]
      }
    ],
    "capital": [
      "Reklam alanı, içerik üretimi ve indirim giderlerini ayrı tutun. Ek satıştan ürün ve teslim maliyetleri çıktıktan sonra hangi bütçe karşılanıyor?",
      "Separate media, creative and discount costs. How much budget can additional sales cover after product and delivery costs?",
      "Trennen Sie Schaltung, Gestaltung und Rabatte. Welchen Betrag decken zusätzliche Käufe nach Warenkosten und Versand?"
    ],
    "risk": [
      "Aynı siparişi birden çok yayıncı kendine yazabilir. Sipariş düzeyinde tekrarları ayırın ve açıklanamayan bölümü belirsiz bırakın.",
      "Several publishers might claim one order. Remove duplicates at order level and leave unresolved cases unassigned.",
      "Mehrere Anbieter könnten denselben Kauf beanspruchen. Entfernen Sie Doppelzählungen und lassen Sie unklare Fälle offen."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "İndirimle satılan ürün başka bir ürüne talebi kaydırdı mı? Mağaza toplamını ve ürün grubunu birlikte karşılaştırın.",
          "Did a discount divert demand from another item? Compare category and store totals together.",
          "Hat der Rabatt andere Käufe verdrängt? Vergleichen Sie Warengruppe und Gesamtgeschäft."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Kurs tanıtımını inceleyen ekip, ilk derse katılanlarla yalnızca bilgi formu dolduranları ayrı sayabilir.",
          "Course promoters can distinguish first-session attendance from enquiries alone.",
          "Bei Kurswerbung lassen sich Erstteilnahmen und reine Anfragen getrennt zählen."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Gönüllü çağrısında başvuru sayısını, ilk görevini tamamlayan kişi sayısıyla karşılaştırın. Uygun vardiya yokluğunu ayrıca kaydedin.",
          "Compare volunteer sign-ups with completed first shifts. Record unavailable shift times separately.",
          "Vergleichen Sie Anmeldungen mit geleisteten ersten Einsätzen. Erfassen Sie fehlende Schichtangebote separat."
        ]
      }
    ]
  },
  "focus_defence": {
    "question": [
      "Uzun süreli desteğin kapsamı nedir?",
      "What does long-term support include?",
      "Was umfasst langfristiger Service?"
    ],
    "stages": [
      {
        "titles": [
          "Belge yönetimi",
          "Documentation",
          "Dokumentation"
        ],
        "texts": [
          "Kamuya açık alım belgelerinde hangi ürün sürümü tanımlanıyor? Aynı adı taşıyan farklı sürümlerin yükümlülüklerini ayırın.",
          "Which product version appears in public procurement documents? Distinguish obligations for versions sharing a name.",
          "Welche Version nennen öffentliche Vergabeunterlagen? Trennen Sie Pflichten für gleichnamige Ausführungen."
        ]
      },
      {
        "titles": [
          "Eğitim",
          "Training",
          "Schulung"
        ],
        "texts": [
          "Teklifte ilk eğitim ile yenileme eğitimini ayırın. Personel değişirse yeni katılımcı için materyali kim günceller?",
          "Separate initial and refresher courses. Who updates materials when new staff join?",
          "Trennen Sie Einführung und Auffrischung. Wer aktualisiert die Unterlagen beim Personalwechsel?"
        ]
      },
      {
        "titles": [
          "Servis kaydı",
          "Service record",
          "Servicenachweis"
        ],
        "texts": [
          "Kapsamı kamuya açıklanmış bir destek takviminde başlangıç ve bitiş koşullarını karşılaştırın. Uzatma seçeneğini kesin siparişten ayırın.",
          "Compare start and end conditions in public support schedules. Distinguish extension options from confirmed orders.",
          "Vergleichen Sie Beginn und Ende öffentlich beschriebener Leistungen. Trennen Sie Optionen von festen Aufträgen."
        ]
      }
    ],
    "capital": [
      "Teslimata kadar gereken belge hazırlığını ve sonraki eğitim yükünü ayrı bütçeleyin. Sözleşme uzamazsa hangi destek giderleri devam ediyor?",
      "Budget separately for documentation before delivery and training afterwards. Which support costs remain if the contract ends?",
      "Planen Sie Dokumentation vor der Lieferung und spätere Schulung getrennt. Welche Kosten bleiben ohne Verlängerung?"
    ],
    "risk": [
      "Kamuya açıklanan ihale üst sınırı kesinleşmiş gelir sayılmaz. Alım miktarı açıklanmadığında gelir tahmini için bu tutarı kullanmayın.",
      "A public tender ceiling can exceed actual orders. Avoid using it as a revenue estimate when quantities remain undisclosed.",
      "Ein Ausschreibungshöchstwert kann Bestellungen übersteigen. Leiten Sie bei fehlenden Mengen daraus keinen Umsatz ab."
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir üreticinin kamuya açık servis kataloğunda eski ürünlerin destek bitiş tarihleri belirtiliyor mu? Teklif kapsamını bu tarihlerle karşılaştırın.",
          "Does the public service catalogue state support end dates for older products? Compare them with proposed coverage.",
          "Nennt der öffentliche Servicekatalog das Supportende älterer Produkte? Vergleichen Sie den Angebotszeitraum."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Bir eğitim kurumu açık ders materyallerini güncellerken eski sürümle eğitim alanlara hangi değişiklikleri duyuracağını belirleyebilir.",
          "A training provider updating public materials can identify changes relevant to earlier cohorts.",
          "Bei neuen öffentlichen Lehrmaterialien kann der Anbieter Änderungen für frühere Jahrgänge kennzeichnen."
        ]
      }
    ]
  },
  "focus_biotech": {
    "question": [
      "Bir bulgunun geçmişi izlenebiliyor mu?",
      "Can a finding be traced back?",
      "Lässt sich ein Befund zurückverfolgen?"
    ],
    "stages": [
      {
        "titles": [
          "Araştırma kaydı",
          "Study record",
          "Studieneintrag"
        ],
        "texts": [
          "Kamuya açık çalışmanın hangi soruyu ele aldığını ve hangi tarihte kayda geçtiğini belirleyin. Sonradan eklenen yorumları ayrı okuyun.",
          "Identify the question and registration date of a public study. Read later commentary separately.",
          "Bestimmen Sie Fragestellung und Registrierungsdatum der öffentlichen Studie. Lesen Sie spätere Kommentare getrennt."
        ]
      },
      {
        "titles": [
          "Sürüm takibi",
          "Version control",
          "Versionskontrolle"
        ],
        "texts": [
          "Ön rapor ile son yayının kapsamını karşılaştırın. Düzeltme yayımlandıysa arşivde hangi sürüme bağlandığını kontrol edin.",
          "Compare the scope of the initial report and final publication. Check which version any correction refers to.",
          "Vergleichen Sie Vorbericht und Veröffentlichung. Prüfen Sie, auf welche Fassung sich eine Korrektur bezieht."
        ]
      },
      {
        "titles": [
          "Kanıt arşivi",
          "Evidence archive",
          "Nachweisarchiv"
        ],
        "texts": [
          "Aynı çalışmadan üretilen özetleri tek bir kaynak altında gruplayın. Bağımsız bir değerlendirmeye ulaşılıp ulaşılmadığını ayrıca belirtin.",
          "Group summaries from one study under a common source. Record whether an independent assessment exists.",
          "Gruppieren Sie Zusammenfassungen derselben Studie. Vermerken Sie, ob eine unabhängige Bewertung vorliegt."
        ]
      }
    ],
    "capital": [
      "Bir sonraki raporun hazırlanması için gereken belge ve inceleme giderlerini ayırın. Yayın gecikirse kayıtların erişilebilir kalması ne kadar tutar?",
      "Separate documentation and review costs for the next report. What does continued access cost if publication is delayed?",
      "Trennen Sie Dokumentations- und Prüfkosten für den nächsten Bericht. Was kostet der weitere Zugang bei Verzögerung?"
    ],
    "risk": [
      "Birden çok yayın aynı araştırmayı anlatabilir. Yayın sayısı bağımsız doğrulama sayısını olduğundan yüksek gösterebilir.",
      "Several articles may describe one study. Counting publications can overstate independent confirmation.",
      "Mehrere Beiträge können dieselbe Studie beschreiben. Die Publikationszahl kann unabhängige Bestätigungen überschätzen."
    ],
    "applications": [
      {
        "sector": "industry_health",
        "scenario": [
          "Klinik kütüphanesinde düzeltilen bir yayının eski bağlantılarını bulun. Kullanıcılar güncel sürüme hangi kayıttan ulaşabiliyor?",
          "Locate outdated links to a corrected article in a clinic library. Which entry leads readers to the current version?",
          "Suchen Sie in der Klinikbibliothek alte Verweise auf korrigierte Artikel. Welcher Eintrag führt zur aktuellen Fassung?"
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Öğrenciler bir araştırma özetini ve kaynak makaleyi karşılaştırabilir. Özette yer almayan sınırları ders notuna ekleyin.",
          "Students can compare a research summary with its source. Add omitted limitations to course notes.",
          "Studierende vergleichen Kurzfassung und Quelle. Ergänzen Sie ausgelassene Einschränkungen im Lehrmaterial."
        ]
      }
    ]
  },
  "focus_space": {
    "question": [
      "Bir görüntü hangi karara yetişir?",
      "Which decision can an image inform in time?",
      "Für welche Entscheidung kommt ein Bild rechtzeitig?"
    ],
    "stages": [
      {
        "titles": [
          "Gözlem",
          "Observation",
          "Beobachtung"
        ],
        "texts": [
          "Uydunun bölgeden geçişiyle kullanılabilir görüntünün alındığı anı ayırın. İstenen alanın ne kadarı açıkça seçilebiliyor?",
          "Distinguish a satellite pass from usable image acquisition. How much of the requested area is clear?",
          "Unterscheiden Sie Überflug und nutzbare Aufnahme. Welcher Anteil der Fläche ist erkennbar?"
        ]
      },
      {
        "titles": [
          "Yer istasyonu",
          "Ground station",
          "Bodenstation"
        ],
        "texts": [
          "Aktarım için beklenen süreyi görüntü düzeltme süresinden ayrı ölçün. Birikmiş işler yeni talebin teslimini etkiliyor mu?",
          "Measure transfer queues separately from image correction. Does the backlog affect a new delivery?",
          "Messen Sie Wartezeit für die Übertragung und Bildkorrektur getrennt. Verzögert ein Rückstand neue Lieferungen?"
        ]
      },
      {
        "titles": [
          "Harita katmanı",
          "Map layer",
          "Kartenebene"
        ],
        "texts": [
          "Eski ve yeni görüntünün tarihini, sınırlarını ve kullanım hakkını eşleştirin. Değişen bölgeyi işaretlerken karşılaştırılamayan kısımları belirtin.",
          "Match dates, boundaries and usage rights for old and new imagery. Mark areas where comparison is impossible.",
          "Prüfen Sie Datum, Grenzen und Nutzungsrechte beider Aufnahmen. Kennzeichnen Sie nicht vergleichbare Bereiche."
        ]
      }
    ],
    "capital": [
      "Arşiv görüntüsü lisansını yeni çekim siparişiyle karşılaştırın. Düzenli alımda birim maliyeti, zamanında teslim edilen kullanılabilir alan üzerinden hesaplayın.",
      "Compare archive licences with commissioned imagery. For regular orders, calculate costs per usable area delivered on time.",
      "Vergleichen Sie Archivlizenzen und Neuaufnahmen. Berechnen Sie Kosten je pünktlich gelieferter nutzbarer Fläche."
    ],
    "risk": [
      "Daha sık gözlem, aynı sıklıkta güncel harita anlamına gelmeyebilir. Kullanıcı kabulünden önce geçen sürede hangi işler bekledi?",
      "More observations may yield fewer map updates than expected. Which tasks waited for user acceptance?",
      "Häufigere Beobachtung führt womöglich zu weniger Kartenständen als erwartet. Welche Aufgaben warteten auf die Abnahme?"
    ],
    "applications": [
      {
        "sector": "industry_construction",
        "scenario": [
          "Bir inşaat programında aylık görüntülerin tarihini saha raporlarıyla eşleştirin. Görüntüde seçilemeyen işler için ayrı doğrulama gerekir.",
          "Match monthly images to site reports. Work invisible in the image needs separate verification.",
          "Ordnen Sie Monatsaufnahmen den Bauberichten zu. Prüfen Sie unsichtbare Arbeiten gesondert."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Geniş bir arazi portföyünde aynı sınırların kullanılıp kullanılmadığını inceleyin. Sınır değişikliği yüzölçümü karşılaştırmasını bozabilir.",
          "Check whether a land portfolio uses consistent boundaries. A boundary change can distort area comparisons.",
          "Prüfen Sie einheitliche Flächengrenzen im Bestand. Geänderte Grenzen können Vergleiche verzerren."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Bir depo çevresindeki yol değişikliğinin haritaya ne zaman yansıdığını kaydedin. Yeni teslim planı hazırlanırken hangi sürüm kullanılabildi?",
          "Date a road update near a depot. Which map version was ready for delivery planning?",
          "Erfassen Sie Straßenänderungen am Lager. Welche Kartenversion lag bei der Tourenplanung vor?"
        ]
      }
    ]
  },
  "focus_mobility": {
    "question": [
      "Tarifedeki kaç sefer tamamlanıyor?",
      "How many scheduled trips run to completion?",
      "Wie viele Fahrten werden abgeschlossen?"
    ],
    "stages": [
      {
        "titles": [
          "Rota tanımı",
          "Route definition",
          "Streckenprofil"
        ],
        "texts": [
          "Durakları, hizmet saatlerini ve değerlendirme dışı kalan koşulları yazın. Talep bu sınırların hangi bölümünde yoğunlaşıyor?",
          "List stops, hours and excluded conditions. Where does demand concentrate within this scope?",
          "Erfassen Sie Haltestellen, Zeiten und ausgeschlossene Bedingungen. Wo konzentriert sich die Nachfrage?"
        ]
      },
      {
        "titles": [
          "Filo planlama",
          "Fleet planning",
          "Flottenplanung"
        ],
        "texts": [
          "Bakım, şarj ve temizlik için ayrılan zamanı aynı çizelgeye ekleyin. Yoğun saatte kaç araç hizmete hazır?",
          "Include maintenance, charging and cleaning in one timetable. How many vehicles are available at peak demand?",
          "Planen Sie Wartung, Laden und Reinigung gemeinsam. Wie viele Fahrzeuge sind zur Spitze verfügbar?"
        ]
      },
      {
        "titles": [
          "Hizmet kaydı",
          "Service log",
          "Fahrtenbuch"
        ],
        "texts": [
          "Yarım kalan yolculukları, iptal edilenleri ve yedek araçla tamamlananları ayırın. Bekleyen yolcunun süresini de kaydedin.",
          "Separate interrupted, cancelled and replacement trips. Record passenger waiting time too.",
          "Trennen Sie abgebrochene, ausgefallene und ersetzte Fahrten. Erfassen Sie auch Wartezeiten."
        ]
      }
    ],
    "capital": [
      "Araç satın alımıyla hizmet sözleşmesini karşılaştırırken yedek ulaşımı ve personel desteğini dahil edin. Boş dönüşleri yolcu taşınan saatlerden ayırın.",
      "Compare vehicle purchase and service contracts including backup transport and staffing. Separate empty returns from passenger hours.",
      "Vergleichen Sie Kauf und Dienstvertrag einschließlich Ersatzverkehr und Personal. Trennen Sie Leerfahrten von Fahrgastzeiten."
    ],
    "risk": [
      "Düz bir yerleşke rotasında alınan sonuç başka bir hatta taşınamayabilir. Farklı rotada yeniden değerlendirilmesi gereken koşulları açıklayın.",
      "Results on a level campus route may not transfer. Specify what a different route would require reassessing.",
      "Ergebnisse einer ebenen Campusstrecke sind begrenzt übertragbar. Welche Bedingungen erfordern eine neue Bewertung?"
    ],
    "applications": [
      {
        "sector": "industry_logistics",
        "scenario": [
          "Depolar arasındaki servis programını vardiya başlangıcıyla karşılaştırın. Erken gelen boş araçları zamanında gelen dolu araçlardan ayrı sayın.",
          "Compare depot shuttles with shift starts. Count early empty vehicles separately from timely occupied trips.",
          "Vergleichen Sie Pendelfahrten mit Schichtbeginn. Trennen Sie frühe Leerfahrten von pünktlichen Fahrten mit Fahrgästen."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bir iş merkezinin otopark servisi hangi saatlerde doluyor? Kiracıların gerçek çıkış saatlerini tarifeyle karşılaştırın.",
          "When does the office car park shuttle fill up? Compare actual departures with the timetable.",
          "Wann ist der Parkhausbus voll? Vergleichen Sie tatsächliche Feierabendzeiten und Fahrplan."
        ]
      },
      {
        "sector": "industry_health",
        "scenario": [
          "Hastane yerleşkesinde binalar arası servisin bekleme süresini durak bazında inceleyin. Kişisel randevu bilgisi kullanmadan yoğun saatleri belirleyin.",
          "Review waiting time by hospital campus stop. Identify peak periods without using appointment details.",
          "Prüfen Sie Wartezeiten je Haltestelle auf dem Klinikgelände. Ermitteln Sie Spitzen ohne Termindaten."
        ]
      }
    ]
  },
  "focus_quantum": {
    "question": [
      "Aynı alıştırma ne zaman tamamlanıyor?",
      "When does the same exercise finish?",
      "Wann ist dieselbe Aufgabe gelöst?"
    ],
    "stages": [
      {
        "titles": [
          "Benzetim",
          "Simulation",
          "Simulation"
        ],
        "texts": [
          "Benzetim, bir sistemin davranışını başka bir bilgisayarda canlandırır. Ders örneğini önce eldeki cihazda çalıştırarak karşılaştırma süresini kaydedin.",
          "A simulation models another system on a computer. Time the classroom exercise on existing equipment as a baseline.",
          "Eine Simulation bildet ein anderes System am Rechner nach. Messen Sie zunächst die Übungsdauer auf vorhandenen Geräten."
        ]
      },
      {
        "titles": [
          "Uzak erişim",
          "Remote access",
          "Fernzugriff"
        ],
        "texts": [
          "İşin gönderilmesiyle cihazda başlaması arasındaki süreyi ölçün. Ayrılan zaman aralığı biterse öğrencinin işi nereden devam eder?",
          "Measure time from submission to execution. Where can a student resume if the booked slot expires?",
          "Messen Sie die Zeit zwischen Abgabe und Ausführung. Wo geht die Übung nach Ablauf der Reservierung weiter?"
        ]
      },
      {
        "titles": [
          "Sonuç incelemesi",
          "Review",
          "Auswertung"
        ],
        "texts": [
          "Alıştırmanın öğrenme hedefini ve yeterli kabul edilen çıktıyı önceden yazın. Tekrar gerektiğinde bekleme ve yorumlama süresini ekleyin.",
          "Define learning goals and acceptable output in advance. Include waiting and interpretation time for repeat runs.",
          "Legen Sie Lernziel und erwartete Ausgabe vorher fest. Ergänzen Sie bei Wiederholungen Wartezeit und Auswertung."
        ]
      }
    ],
    "capital": [
      "Kurum içi eğitim altyapısıyla saatlik erişim paketlerini karşılaştırın. Dönem arasındaki boş kapasiteyi, eğitmen hazırlığını ve teknik desteği ayrı hesaplayın.",
      "Compare in-house teaching facilities with hourly access. Account for idle capacity between terms, tutor preparation and technical support.",
      "Vergleichen Sie eigene Lehrausstattung und Stundenzugang. Berücksichtigen Sie Semesterpausen, Vorbereitung und technische Betreuung."
    ],
    "risk": [
      "Dersin zamanında bitmesi ticari bir işlem üstünlüğü göstermez. Eğitim sonucuyla işletme performansına ilişkin iddiaları ayrı inceleyin.",
      "Finishing a lesson on time provides limited evidence about commercial performance. Evaluate educational and business claims separately.",
      "Ein pünktliches Unterrichtsende sagt wenig zur betrieblichen Leistung. Prüfen Sie Lernziele und wirtschaftliche Aussagen getrennt."
    ],
    "applications": [
      {
        "sector": "industry_education",
        "scenario": [
          "Laboratuvar dersi için ayrılan cihaz saatlerinde hangi gruplar alıştırmayı tamamladı? Ders sonrasına kalan çalışmaları ayrıca raporlayın.",
          "Which groups completed exercises during reserved lab hours? Report work spilling into private study separately.",
          "Welche Gruppen schlossen Übungen in der Laborzeit ab? Erfassen Sie spätere Eigenarbeit getrennt."
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir üreticinin araştırma ekibi eğitim bütçesini planlarken dışarıdan alınan cihaz erişimiyle kurum içi benzetim derslerini karşılaştırabilir.",
          "A manufacturer’s research team could compare external device access with in-house simulation courses when budgeting for training.",
          "Eine Forschungsabteilung kann für ihr Schulungsbudget externen Gerätezugang und interne Simulationskurse vergleichen."
        ]
      }
    ]
  },
  "industry_construction": {
    "question": [
      "Değişikliğin bedeli hangi işte ortaya çıkıyor?",
      "Where does a design change create cost?",
      "Wo entstehen Änderungskosten?"
    ],
    "stages": [
      {
        "titles": [
          "Keşif",
          "Estimate",
          "Leistungsverzeichnis"
        ],
        "texts": [
          "Keşif listesi, iş kalemlerini ve planlanan miktarları gösterir. Çizim değiştiğinde eski ve yeni miktarı yan yana getirin. Depoda hazır malzemeyi, sipariş verilmiş malzemeyi ve henüz alınmayanları ayırın.",
          "The estimate lists work items and quantities. Compare old and new quantities after a drawing changes. Distinguish materials already stored, ordered and still to buy.",
          "Das Verzeichnis führt Arbeiten und Mengen auf. Stellen Sie nach einer Planänderung alte und neue Mengen gegenüber. Trennen Sie Lagerbestand, Bestellungen und offenen Bedarf."
        ]
      },
      {
        "titles": [
          "Atölye",
          "Workshop",
          "Werkstatt"
        ],
        "texts": [
          "Kesilmiş parçaların başka bir katta kullanılıp kullanılamayacağını atölye sorumlusu değerlendirir. Kararı verirken yeni nakliye ve depolama giderlerini hesaba katın. Uygunluğu kesinleşmeyen parçaları yeni siparişten düşmeyin.",
          "The supervisor assesses whether pre-cut parts could serve another floor. Include additional transport and storage. Deduct parts from new orders only after their suitability is confirmed.",
          "Die Werkstattleitung prüft den Einsatz zugeschnittener Teile auf einer anderen Etage. Berücksichtigen Sie neuen Transport und Lagerung. Ziehen Sie Teile erst nach bestätigter Eignung von der Bestellung ab."
        ]
      },
      {
        "titles": [
          "Hakediş",
          "Payment claim",
          "Abschlag"
        ],
        "texts": [
          "Hakediş, tamamlanan iş için istenen bedeldir. Saha ekibi gerçekleşen miktarı son onaylı çizimle eşleştirir. Henüz onay bekleyen ek işleri ayrı tutarak ödemeye konu miktarı gösterir.",
          "A claim records the amount sought for completed work. Site staff match finished quantities to the approved drawing. Separate pending variations from work available for payment.",
          "Eine Abschlagsforderung betrifft erbrachte Arbeit. Die Bauleitung ordnet ausgeführte Mengen dem genehmigten Plan zu. Noch ungeklärte Nachträge bleiben vom abrechenbaren Umfang getrennt."
        ]
      }
    ],
    "capital": [
      "Yeni malzeme peşin alınırken ek iş onayı beklenebilir. Bu aralıkta gereken nakdi haftalara bölün. Malzemeyi erken almak teslim tarihini koruyabilir. İkinci bir değişiklik olursa kullanılmadan kalacak tutar nedir?",
      "Materials may require upfront payment while a variation awaits approval. Map weekly cash needs. Early ordering could protect handover. How much would be stranded by another change?",
      "Material kann vor Genehmigung des Nachtrags fällig sein. Planen Sie den wöchentlichen Bedarf. Frühe Beschaffung kann Termine sichern. Welcher Betrag wäre bei einer weiteren Änderung gebunden?"
    ],
    "risk": [
      "Güncel çizimin dağıtılması atölyenin eski sürümü bıraktığını göstermez. Değişiklikten sonraki ilk iş emrinin hangi ölçüyü kullandığını inceleyin. Düzeltme maliyetini ilk fark edildiği aşamaya bağlayın.",
      "Circulating a drawing may leave earlier copies in use. Check dimensions on the first subsequent work order. Assign correction costs to the stage where the discrepancy surfaced.",
      "Nach dem Versand können alte Pläne in Gebrauch bleiben. Prüfen Sie die Maße im ersten Folgeauftrag. Ordnen Sie Korrekturkosten der Phase zu, in der die Abweichung auffiel."
    ],
    "applications": []
  },
  "industry_education": {
    "question": [
      "Dolu görünen bir sınıfta kaç kişi derse başlıyor?",
      "How many booked learners actually start?",
      "Wie viele Angemeldete beginnen den Kurs?"
    ],
    "stages": [
      {
        "titles": [
          "Yer ayırma",
          "Reservation",
          "Reservierung"
        ],
        "texts": [
          "Bir katılımcı birden fazla saat seçebilir. Tercih sayısıyla kişi sayısını ayırın. Yedek listedeki kişiye yeni bir saat önerildiğinde ilk tercihini saklamak isteyip istemediğini sorun.",
          "A learner may select several times. Distinguish choices from people. When offering an alternative, ask whether the learner wishes to retain their first preference.",
          "Eine Person kann mehrere Zeiten wählen. Trennen Sie Wünsche und Personenzahl. Fragen Sie bei Alternativen, ob die erste Wahl bestehen bleiben soll."
        ]
      },
      {
        "titles": [
          "Grup oluşturma",
          "Group planning",
          "Kursplanung"
        ],
        "texts": [
          "Eğitmen, sınıf ve malzeme aynı saatte hazır mı? Ek bir grubun açılması için gereken süreyi kayıt dönemi bitmeden belirleyin. Yer açılamazsa adayın hangi seçeneği tercih ettiğini kaydedin.",
          "Are the tutor, room and materials available together? Establish setup time before enrolment closes. Record each applicant’s preference if another group cannot open.",
          "Sind Lehrkraft, Raum und Material gleichzeitig verfügbar? Ermitteln Sie die Vorlaufzeit vor Anmeldeschluss. Erfassen Sie Alternativen für den Fall, dass kein weiterer Kurs zustande kommt."
        ]
      },
      {
        "titles": [
          "Katılım",
          "Attendance",
          "Teilnahme"
        ],
        "texts": [
          "İlk derse gelenleri teyitli kayıtlarla karşılaştırın. Ders saati değişenlerin devamsızlığını ayrıca inceleyin. İkinci derse kalan boş yerler için son katılım tarihini eğitmenle netleştirin.",
          "Compare first-session attendance with confirmations. Examine absences after rescheduling separately. Agree with the tutor when it becomes too late to fill remaining places.",
          "Vergleichen Sie Erstanwesenheit und Bestätigungen. Untersuchen Sie Ausfälle nach Terminänderungen getrennt. Klären Sie mit der Lehrkraft den letztmöglichen Einstieg."
        ]
      }
    ],
    "capital": [
      "Yeni sınıf açma giderlerini ortak materyal ve kişi başına malzeme olarak bölün. Eğitmen hazırlığını da ekleyin. Boş kontenjanı doldurmakla ikinci bir sınıf açmanın gerektirdiği ek bütçeyi karşılaştırın.",
      "Split new course costs between shared and individual supplies. Include tutor preparation. Compare filling a spare place with the extra budget required to open a second class.",
      "Trennen Sie gemeinsame und persönliche Materialien. Berücksichtigen Sie die Vorbereitung der Lehrkraft. Vergleichen Sie die Besetzung freier Plätze mit dem Zusatzbudget für einen zweiten Kurs."
    ],
    "risk": [
      "Yalnız kayıt sayısını artırmak eğitmenin geri bildirim süresini azaltabilir. İki grup arasında katılımı, tamamlanan ödevleri ve yanıt bekleyen soruları birlikte inceleyin.",
      "Growing enrolment may reduce time for feedback. Compare attendance, completed assignments and unanswered questions across cohorts.",
      "Mehr Anmeldungen können Zeit für Rückmeldungen verringern. Vergleichen Sie Teilnahme, erledigte Aufgaben und offene Fragen zwischen Gruppen."
    ],
    "applications": []
  },
  "industry_health": {
    "question": [
      "Takvim değişikliği ne zaman tamamlanır?",
      "When is a timetable change complete?",
      "Wann ist eine Terminänderung abgeschlossen?"
    ],
    "stages": [
      {
        "titles": [
          "Kapasite",
          "Capacity",
          "Kapazität"
        ],
        "texts": [
          "Bir oda kapandığında danışma ekibi etkilenen saatleri belirler. Aynı saatte başka bir odanın boş olması tek başına yeterli olmayabilir. Kullanım uygunluğunu yetkili ekip doğrular.",
          "Reception identifies times affected by a room closure. A vacant room might still be unsuitable. The responsible team confirms whether it can be used.",
          "Der Empfang ermittelt betroffene Zeiten. Ein freier Raum kann ungeeignet sein. Das zuständige Team bestätigt die Nutzungsmöglichkeit."
        ]
      },
      {
        "titles": [
          "Koordinasyon",
          "Coordination",
          "Abstimmung"
        ],
        "texts": [
          "Danışma ekibi önerilen zamanı kesin randevudan ayrı işaretler. Başka bir görevli aynı saat için teklif hazırladığında bekleyen talebi görebilir mi? İki ayrı kaydı birleştirmeden çakışmayı gösterin.",
          "Reception distinguishes offers from confirmed bookings. Can a colleague see a pending proposal before offering the same slot? Flag conflicts without merging the records.",
          "Der Empfang unterscheidet Angebote von festen Terminen. Sieht eine Vertretung offene Vorschläge für dieselbe Zeit? Zeigen Sie Überschneidungen ohne Zusammenführung der Einträge."
        ]
      },
      {
        "titles": [
          "Devir",
          "Handover",
          "Übergabe"
        ],
        "texts": [
          "Vardiya sonunda henüz yanıt alınmayan talepleri sayın. Her birinin sonraki arama saatini ve görevli ekibi gösterin. Ortak vardiya özetine kişisel ayrıntıları taşımayın.",
          "Count unanswered requests at shift end. Show the next contact time and responsible team. Omit personal details from shared shift reports.",
          "Zählen Sie ausstehende Antworten zum Schichtende. Zeigen Sie den nächsten Kontaktzeitpunkt und das zuständige Team. Halten Sie gemeinsame Berichte frei von persönlichen Angaben."
        ]
      }
    ],
    "capital": [
      "Yazılım giderinin yanında eski çizelgeden aktarım, görevli eğitimi ve eş zamanlı kullanım maliyetini hesaplayın. Bir değişiklik için kaç görüşme gerektiğini ölçmek, ek personel ihtiyacını değerlendirmeye yardımcı olabilir.",
      "Include migration, training and parallel operation alongside software fees. Counting calls per change can help assess extra staffing needs.",
      "Ergänzen Sie Softwaregebühren um Übertragung, Schulung und Parallelbetrieb. Die Zahl der Anrufe je Änderung hilft bei der Einschätzung des Personalbedarfs."
    ],
    "risk": [
      "İptal olarak kapatılan bir kayıt başka odada gerçekleşen bir randevuya ait olabilir. Yeni ve eski kaydı tek değişiklik numarasıyla izleyin. Yanıtsız talebi iptal olarak saymayın.",
      "An apparent cancellation could be a completed appointment elsewhere. Link old and new entries with one change reference. Keep unanswered proposals separate from cancellations.",
      "Ein scheinbar abgesagter Termin kann anderswo stattgefunden haben. Verbinden Sie Einträge über eine Änderungsnummer. Zählen Sie offene Antworten getrennt von Absagen."
    ],
    "applications": []
  },
  "industry_logistics": {
    "question": [
      "Eksik koli hangi noktada fark ediliyor?",
      "Where does a missing parcel come to light?",
      "Wo fällt ein fehlendes Paket auf?"
    ],
    "stages": [
      {
        "titles": [
          "Yükleme",
          "Loading",
          "Beladung"
        ],
        "texts": [
          "Her koliye ait çıkış kaydını araç ve durakla eşleştirin. Son anda araç değişirse eski yükleme listesinin hangi satırları geçersiz kaldı? Depoda bekleyenleri yoldakilerden ayırın.",
          "Match each outgoing parcel to a vehicle and stop. If vehicles change, which lines are obsolete? Distinguish items still at the depot from those in transit.",
          "Ordnen Sie jedes Paket einem Fahrzeug und Halt zu. Welche Positionen entfallen beim Fahrzeugwechsel? Trennen Sie wartende und abgefahrene Sendungen."
        ]
      },
      {
        "titles": [
          "Aktarma",
          "Transfer",
          "Umschlag"
        ],
        "texts": [
          "İki merkez arasındaki taşıma kaydı, kolinin ikinci araca yüklendiğini kanıtlamayabilir. Varış ve sonraki çıkış arasında bekleyen kolileri listeleyin. Her gecikme için bir sonraki hareketi belirleyin.",
          "A transfer record may leave onward loading unconfirmed. List parcels waiting between arrival and departure. Identify a next action for each delay.",
          "Ein Transportbeleg kann die Weiterverladung offenlassen. Listen Sie Pakete zwischen Ankunft und Abfahrt auf. Bestimmen Sie den nächsten Schritt je Verzögerung."
        ]
      },
      {
        "titles": [
          "Teslim",
          "Delivery",
          "Zustellung"
        ],
        "texts": [
          "Alıcı hangi kolileri teslim aldığını doğrular. Eksik parça başka araçla gelirse ilk siparişin kaydına bağlayın. Son koli ulaşana kadar geçen zamanı ilk teslimden ayrı ölçün.",
          "The recipient confirms individual parcels. Link later deliveries to the original order. Measure time to the last parcel separately from first delivery.",
          "Der Empfänger bestätigt einzelne Pakete. Ordnen Sie Nachlieferungen der ursprünglichen Bestellung zu. Messen Sie Erstlieferung und vollständigen Eingang getrennt."
        ]
      }
    ],
    "capital": [
      "İkinci teslimatın sürücü süresini, ilave mesafesini ve araçta kapladığı yeri hesaplayın. Ertesi günkü düzenli sefere eklemek mümkünse müşterinin bekleyeceği süreyi de karşılaştırın.",
      "Calculate driver time, additional distance and vehicle space for a return trip. If a scheduled run could carry it tomorrow, compare the customer’s extra wait.",
      "Berechnen Sie Fahrzeit, Zusatzstrecke und Platz für die Nachlieferung. Vergleichen Sie bei einer regulären Folgetour auch die zusätzliche Wartezeit."
    ],
    "risk": [
      "Toplam koli sayısı tutsa bile iki alıcının paketleri yer değiştirmiş olabilir. Rastgele seçilen bir turda koli numarasını teslim belgesiyle karşılaştırın. Açıklanamayan farklar için kayıtları açık tutun.",
      "Correct totals could conceal swapped parcels. Sample a route and match parcel identifiers to receipts. Leave unexplained differences open.",
      "Trotz korrekter Summe können Pakete vertauscht sein. Vergleichen Sie bei einer Stichprobe Paketnummer und Beleg. Halten Sie ungeklärte Abweichungen offen."
    ],
    "applications": []
  },
  "industry_manufacturing": {
    "question": [
      "Hangi sipariş gerçekten üretime hazır?",
      "Which order can actually enter production?",
      "Welcher Auftrag ist produktionsbereit?"
    ],
    "stages": [
      {
        "titles": [
          "Malzeme listesi",
          "Bill of materials",
          "Stückliste"
        ],
        "texts": [
          "Siparişin gerektirdiği her parça için kullanılabilir miktarı gösterin. Kalite incelemesi süren malzemeyi ayrı tutun. Başka müşteriye ayrılmış parçaların iki iş emrinde birden görünmediğini kontrol edin.",
          "List available quantities for every part. Separate stock awaiting inspection. Check that parts reserved for another customer do not appear on two work orders.",
          "Zeigen Sie verfügbare Mengen je Teil. Trennen Sie Bestände in Prüfung. Prüfen Sie Doppelbelegungen bereits reservierter Teile."
        ]
      },
      {
        "titles": [
          "İş sırası",
          "Scheduling",
          "Reihenfolge"
        ],
        "texts": [
          "Eksik parça beklenirken ikinci siparişi öne almak mümkün olabilir. Kalıp değişiminin süresini ve ilk siparişe geri dönüş maliyetini ekleyin. Son teslim tarihlerini yeniden karşılaştırın.",
          "Another order might run while a part is missing. Include tool change time and the cost of switching back. Compare delivery commitments again.",
          "Bei Fehlteilen lässt sich womöglich ein anderer Auftrag vorziehen. Berücksichtigen Sie Werkzeugwechsel und Rückrüstung. Vergleichen Sie die Liefertermine erneut."
        ]
      },
      {
        "titles": [
          "Kalite kaydı",
          "Quality record",
          "Qualitätsnachweis"
        ],
        "texts": [
          "Tamamlanan, düzeltmeye dönen ve müşteriye ayrılan parçaları ayrı sayın. Düzeltmeden gelen bir parça aynı siparişe iki kez yazılırsa rapor bunu gösterebiliyor mu?",
          "Count finished, reworked and allocated parts separately. Can the report reveal when a reworked part appears twice on one order?",
          "Zählen Sie fertige, nachbearbeitete und zugeteilte Teile getrennt. Erkennt der Bericht doppelt gebuchte Nacharbeit?"
        ]
      }
    ],
    "capital": [
      "Yedek stok için bağlanan tutarı bekleme nedeniyle boş kalan makine saatleriyle karşılaştırın. Sipariş iptalinde başka üründe kullanılamayacak parçaları belirleyin. Bunların depoda kalma süresini maliyete ekleyin.",
      "Compare money tied up in spare stock with idle machine time. Identify parts that cannot be reused after a cancellation. Include their storage time.",
      "Vergleichen Sie die Kapitalbindung im Vorrat mit ungenutzten Maschinenstunden. Bestimmen Sie nach Stornierung nicht anderweitig nutzbare Teile. Rechnen Sie Lagerzeiten ein."
    ],
    "risk": [
      "Makine doluluğu yüksek görünürken tamamlanmamış işler birikebilir. Bir vardiya boyunca üretime giren siparişlerle sevke çıkanları eşleştirin. Sonraki vardiyaya kalan işlerin hangi aşamada durduğunu kaydedin.",
      "High machine utilisation can coexist with growing unfinished work. Match orders started and dispatched during a shift. Locate outstanding work at handover.",
      "Trotz hoher Auslastung können unfertige Aufträge zunehmen. Vergleichen Sie begonnene und versandte Aufträge einer Schicht. Wo warten die restlichen Arbeiten?"
    ],
    "applications": []
  },
  "industry_nonprofit": {
    "question": [
      "Proje için ne kadar kaynak kullanılabilir?",
      "How much funding remains available?",
      "Welche Mittel stehen noch zur Verfügung?"
    ],
    "stages": [
      {
        "titles": [
          "Kaynak ayırma",
          "Allocation",
          "Zuweisung"
        ],
        "texts": [
          "Bir bağış iki projeye bölünürse her payı ilk kayda bağlayın. Kurumun serbestçe kullanabildiği tutarı belirli bir amaç için ayrılan tutardan ayırın. Yuvarlama farkının nerede kaldığını gösterin.",
          "Link each project share to the original gift. Distinguish unrestricted funds from designated amounts. Show any rounding difference.",
          "Verbinden Sie jeden Projektanteil mit der ursprünglichen Spende. Trennen Sie freie und zweckgebundene Mittel. Zeigen Sie Rundungsdifferenzen."
        ]
      },
      {
        "titles": [
          "Taahhüt",
          "Commitments",
          "Mittelbindung"
        ],
        "texts": [
          "Bir etkinlik için yer ayrıldığında ödeme henüz çıkmamış olabilir. Onaylanmış giderlerle yalnızca önerilen harcamaları ayırın. Bir rezervasyon iptal olursa ayrılan bütçe hangi tarihte yeniden kullanılabilir?",
          "A venue may be booked before payment. Separate approved costs from proposals. When can reserved funds be reused after cancellation?",
          "Ein Raum kann vor der Zahlung gebucht sein. Trennen Sie freigegebene Kosten von Vorschlägen. Wann werden reservierte Mittel nach einer Absage wieder frei?"
        ]
      },
      {
        "titles": [
          "Proje özeti",
          "Project report",
          "Projektbericht"
        ],
        "texts": [
          "Çalışma sonunda harcama kayıtlarını ve tamamlanan faaliyetleri ayrı sunun. Hangi giderin birden çok projeyi desteklediğini açıklayın. Ortak gideri bölerken kullandığınız ölçüyü yazın.",
          "Report spending and completed activities separately. Identify costs supporting several projects. Explain the basis used to split common expenses.",
          "Stellen Sie Ausgaben und Aktivitäten getrennt dar. Kennzeichnen Sie Kosten für mehrere Projekte. Erläutern Sie den Verteilungsschlüssel."
        ]
      }
    ],
    "capital": [
      "Gelecek dönem için kesintisiz sürmesi gereken işleri listeleyin. Düzenli giderleri tek seferlik yardımlardan karşılamanın süresini hesaplayın. Bağış gecikirse hangi harcamanın tarihini değiştirmek mümkün?",
      "List work requiring continuity. Calculate how long one-off gifts could cover ongoing costs. Which payments could move if a donation arrives late?",
      "Erfassen Sie fortlaufende Aufgaben. Wie lange reichen einmalige Spenden für laufende Kosten? Welche Zahlungen lassen sich bei verspätetem Eingang verschieben?"
    ],
    "risk": [
      "Kullanılmayan bütçe her zaman serbest kaynak anlamına gelmez. Daha önce verilen sözlerle henüz ödenmemiş faturalar aynı harcamaya ait olabilir. Kalan tutarı hesaplarken gideri yalnız bir kez düşün.",
      "Unspent funds may already be committed. A promise and an unpaid invoice could represent the same expense. Deduct each cost once.",
      "Unverbrauchte Mittel können gebunden sein. Zusage und offene Rechnung können dieselbe Ausgabe betreffen. Ziehen Sie jeden Betrag einmal ab."
    ],
    "applications": []
  },
  "industry_property": {
    "question": [
      "Anahtar ne zaman teslim edilebilir?",
      "When can the keys change hands?",
      "Wann ist die Schlüsselübergabe möglich?"
    ],
    "stages": [
      {
        "titles": [
          "Uygunluk takvimi",
          "Availability",
          "Verfügbarkeit"
        ],
        "texts": [
          "Bir konutun beklenen boşalma tarihiyle kesinleşen çıkış gününü ayırın. Bakım için gereken süreyi ekleyin. İlan güncellenirken önceki tarihle görüşme planlamış kişiler nasıl bilgilendiriliyor?",
          "Distinguish a projected vacancy from confirmed departure. Add time for maintenance. How are visitors relying on the earlier listing informed?",
          "Trennen Sie erwarteten Leerstand und bestätigten Auszug. Ergänzen Sie Wartungszeit. Wie erhalten Interessenten mit älteren Terminen die Änderung?"
        ]
      },
      {
        "titles": [
          "Ziyaret",
          "Viewing",
          "Besichtigung"
        ],
        "texts": [
          "Aynı bölgede birden fazla konut gezen adayın tarih ve ulaşım tercihlerini karşılaştırın. Giriş izni beklenen konutu kesin ziyaret listesine eklemeyin. Erteleme nedenini randevuyla birlikte saklayın.",
          "Compare timing and travel preferences for several homes. Keep pending access requests off the confirmed itinerary. Record reasons for postponements.",
          "Vergleichen Sie Zeiten und Wege bei mehreren Wohnungen. Bestätigen Sie Besichtigungen erst nach Zugangszusage. Erfassen Sie Gründe für Verschiebungen."
        ]
      },
      {
        "titles": [
          "Teslim",
          "Handover",
          "Übergabe"
        ],
        "texts": [
          "Açık bakım işlerini ve teslim tutanağını aynı konuta bağlayın. Teslimden sonra sürecek işler için sorumluyu ve sonraki kontrol gününü belirtin. Tamamlanan işleri yeni taleplerden ayırın.",
          "Link pending repairs and the handover record to the same property. Assign ownership and follow-up dates for remaining tasks. Separate completed repairs from new requests.",
          "Verbinden Sie offene Reparaturen und Protokoll mit derselben Wohnung. Benennen Sie Zuständigkeiten und Prüftermine. Trennen Sie erledigte Arbeiten von neuen Meldungen."
        ]
      }
    ],
    "capital": [
      "Boş geçen günlerin giderini bakım maliyetiyle birlikte inceleyin. İki işi tek ziyarette tamamlamak ulaşım giderini düşürebilir. İkinci parçanın gelmesini beklemek teslimi kaç gün erteler?",
      "Review vacancy expenses alongside repairs. Combining jobs could reduce travel costs. How many days would waiting for another part delay handover?",
      "Prüfen Sie Leerstandskosten und Reparaturen gemeinsam. Ein Sammeltermin könnte Anfahrten sparen. Wie lange verzögert ein fehlendes Teil die Übergabe?"
    ],
    "risk": [
      "Aynı konutun iki ilanda görünmesi seçenek sayısını şişirebilir. Konut numarasını ve uygunluk dönemini eşleştirin. Farklı dönemlerde sunulan aynı konutu tek tarihte iki kez saymayın.",
      "Duplicate listings can inflate availability. Match unit references and dates. Count one unit only once for a given day.",
      "Doppelte Anzeigen können das Angebot verzerren. Gleichen Sie Einheit und Zeitraum ab. Zählen Sie jede Wohnung pro Tag nur einmal."
    ],
    "applications": []
  },
  "industry_retail": {
    "question": [
      "Müşteriye hangi ürünü ayırabilirsiniz?",
      "Which item can you reserve for a customer?",
      "Welchen Artikel können Sie reservieren?"
    ],
    "stages": [
      {
        "titles": [
          "Stok görünümü",
          "Stock view",
          "Bestandsübersicht"
        ],
        "texts": [
          "Raf, depo ve iade alanındaki aynı model farklı durumlarda olabilir. Siparişin istediği renk ve bedeni ayrı kontrol edin. İnceleme bekleyen ürünü satışa hazır toplamın dışında tutun.",
          "The same style may sit on shelves, in storage or in returns. Check colour and size separately. Exclude items awaiting inspection from available stock.",
          "Dasselbe Modell kann im Regal, Lager oder Rücklauf liegen. Prüfen Sie Farbe und Größe. Zählen Sie ungeprüfte Ware getrennt."
        ]
      },
      {
        "titles": [
          "Ayırma",
          "Reservation",
          "Reservierung"
        ],
        "texts": [
          "Son ürün için aynı anda iki sipariş gelirse hangisinin önce teyit edildiğini kaydedin. Görevli ürünü rafta bulamazsa müşteriye verilen saati değiştirmeden önce diğer şubelerin durumunu kontrol edin.",
          "When two orders compete for one item, record the first confirmation. If the shelf is empty, check other branches before revising the promised time.",
          "Erfassen Sie bei zwei Bestellungen die erste Bestätigung. Prüfen Sie bei leerem Regal weitere Filialen, bevor Sie die Abholzeit ändern."
        ]
      },
      {
        "titles": [
          "Teslim alınmayan ürün",
          "Uncollected items",
          "Nicht abgeholte Ware"
        ],
        "texts": [
          "Müşterinin ürünü alması için ayrılan süre dolduğunda görevli paketi kontrol eder. Satışa dönüş saatini kaydedin. Ürün rafta görünmeden gelen yeni siparişlerin nasıl karşılandığını inceleyin.",
          "When collection expires, staff check the parcel. Record when it becomes available again. Review orders placed before it returns to the shelf.",
          "Nach Fristablauf prüft das Team die Ware. Erfassen Sie die erneute Freigabe. Prüfen Sie Bestellungen vor Rückkehr ins Regal."
        ]
      }
    ],
    "capital": [
      "Şubeler arası taşıma ile kaybedilebilecek satışın katkısını karşılaştırın. Ürünün satış fiyatından alış, paketleme ve ödeme giderlerini çıkarın. Birden çok siparişi aynı araçta taşımanın farkını ayrıca hesaplayın.",
      "Compare transfer cost with the contribution at stake. Deduct purchase, packing and payment costs from price. Calculate the difference when several orders travel together.",
      "Vergleichen Sie Transportkosten und möglichen Deckungsbeitrag. Ziehen Sie Einkauf, Verpackung und Zahlungsgebühren vom Preis ab. Berechnen Sie den Effekt gemeinsamer Lieferungen."
    ],
    "risk": [
      "Hızlı hazırlanan paketler müşteriye zamanında ulaşmayabilir. Hazır bildirimi ile gerçek teslim arasındaki süreyi izleyin. Müşterinin seçtiği geç teslimi mağazadaki gecikmeden ayırın.",
      "Fast picking may still lead to late collection. Track time from notification to handover. Separate customer preferences from shop delays.",
      "Schnelles Packen kann dennoch zu später Abholung führen. Messen Sie die Zeit ab Benachrichtigung. Trennen Sie Kundenwunsch und Verzögerung im Geschäft."
    ],
    "applications": []
  }
}
