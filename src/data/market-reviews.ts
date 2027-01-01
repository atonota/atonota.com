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
      "Yeni donanım hangi iş için gerçekten gerekir?",
      "Which work really needs new hardware?",
      "Für welche Arbeit ist neue Hardware wirklich nötig?"
    ],
    "stages": [
      {
        "titles": [
          "Modeli çipe uyarlama",
          "Fitting the model to the chip",
          "Das Modell an den Chip anpassen"
        ],
        "texts": [
          "Derleyici adlı program, modeli çipin anlayacağı komutlara çevirir. Çip bazı adımları yapamayabilir. O adımlar başka bir işlemciye gider. Bu geçişin ne kadar sürdüğünü de ölçün.",
          "A program called a compiler turns the model into commands the chip understands. The chip may not support some steps. Those steps go to another processor. Measure how long this handover takes too.",
          "Ein Programm namens Compiler übersetzt das Modell in Befehle für den Chip. Manche Schritte kann der Chip vielleicht nicht ausführen. Diese Schritte übernimmt ein anderer Prozessor. Messen Sie auch, wie lange diese Übergabe dauert."
        ]
      },
      {
        "titles": [
          "Bellek kullanımı",
          "Memory use",
          "Speichernutzung"
        ],
        "texts": [
          "Bellek, çipin çalışırken bilgi tuttuğu yerdir. Aynı anda süren her konuşma bellekte yer kaplar. Uzun konuşmalarda belleğin ne zaman dolduğunu izleyin. Hangi isteklerin beklediğini de yazın.",
          "Memory is where the chip keeps information while it works. Every conversation under way takes up memory. Watch when memory fills up during long conversations. Note which requests have to wait as well.",
          "Im Speicher hält der Chip Informationen während der Arbeit. Jedes laufende Gespräch belegt Speicher. Beobachten Sie, wann der Speicher bei langen Gesprächen voll ist. Notieren Sie auch, welche Anfragen warten müssen."
        ]
      },
      {
        "titles": [
          "İstekleri sıraya koyma",
          "Putting requests in order",
          "Anfragen ordnen"
        ],
        "texts": [
          "Sistem kısa ve uzun işleri ayrı sıralara koyabilir. Sırayı değiştirirseniz bekleme sürelerini yeniden ölçün. En uzun bekleyen müşterinin ne yaşadığına bakın.",
          "The system can put short and long jobs in separate queues. If you change the order, measure waiting times again. Look at what the customer who waits longest experiences.",
          "Das System kann kurze und lange Aufgaben getrennt einreihen. Wenn Sie die Reihenfolge ändern, messen Sie die Wartezeiten neu. Achten Sie auf den Kunden, der am längsten wartet."
        ]
      }
    ],
    "capital": [
      "Üç gideri ayrı yazın. Bunlar yeni donanımın peşin fiyatı, yazılımı uyarlama süresi ve geçişte eski sistemin gideridir. Aynı modeli önce kiralık donanımda deneyebilir misiniz? Denerseniz satın almaya daha sonra karar verebilirsiniz.",
      "Write down three costs separately. They are the upfront price of the hardware, the time to adapt software and the old system’s costs during the move. Could you try the same model on rented hardware first? You could then decide about buying later.",
      "Notieren Sie drei Kosten getrennt. Das sind der Kaufpreis der Hardware, die Zeit für Softwareanpassung und die Kosten des alten Systems während der Umstellung. Können Sie dasselbe Modell zuerst auf gemieteter Hardware testen? Dann können Sie später über den Kauf entscheiden."
    ],
    "risk": [
      "Modelin yeni sürümü daha çok bellek isteyebilir. O zaman bir karta sığan iş iki karta bölünür. Kart, işlemciyi taşıyan parçadır. Kartlar arasında bilgi taşımak da zaman alır. Gideri bu süreyle birlikte yeniden hesaplayın.",
      "A new version of the model may need more memory. A job that fitted on one card is then split across two. A card is the board that holds the processor. Moving information between cards takes time too. Work out the cost again with this time included.",
      "Eine neue Version des Modells kann mehr Speicher brauchen. Dann verteilt sich eine Aufgabe von einer Karte auf zwei. Eine Karte ist die Platine mit dem Prozessor. Auch der Datentransport zwischen den Karten kostet Zeit. Berechnen Sie die Kosten mit dieser Zeit neu."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "Müşteri, aradığı ürünün adını yanlış yazabilir. Doğru ürün kaç aramada ilk ekranda çıkıyor? Kampanya saatlerinde hem doğru sonuçları hem beklemeyi izleyin.",
          "Customers may misspell the product they are looking for. In how many searches does the right product appear on the first screen? During promotions, watch both correct results and waiting times.",
          "Kunden schreiben den gesuchten Artikel vielleicht falsch. Bei wie vielen Suchen erscheint der richtige Artikel auf dem ersten Bildschirm? Beobachten Sie in Aktionszeiten richtige Treffer und Wartezeiten."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Bir dersin altyazısını bütün sınıfa aynı anda göstermeyi deneyin. Son cümlenin ne kadar geç çıktığını yazın. Yanlış yazılan terimleri de sayın.",
          "Try showing subtitles for a lesson to the whole class at once. Note how late the last sentence appears. Count the terms that are written wrongly too.",
          "Zeigen Sie die Untertitel einer Stunde testweise der ganzen Klasse gleichzeitig. Notieren Sie, wie spät der letzte Satz erscheint. Zählen Sie auch falsch geschriebene Fachwörter."
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Üretim hattındaki kamera, geçen parçanın hangi ürün olduğuna karar veriyor. Kamera bu kararı parça ayırma noktasına varmadan vermeli. Karar süresini parçanın yol süresiyle karşılaştırın.",
          "A camera on the production line decides which product is passing. It has to decide before the part reaches the sorting point. Compare the decision time with the part’s travel time.",
          "Eine Kamera an der Fertigungslinie erkennt, welches Produkt vorbeikommt. Sie muss entscheiden, bevor das Teil die Sortierstelle erreicht. Vergleichen Sie die Entscheidungszeit mit der Laufzeit des Teils."
        ]
      }
    ]
  },
  "focus_chips": {
    "question": [
      "Bozuk bir parça ne zaman pahalıya gelir?",
      "When does a faulty part become expensive?",
      "Wann wird ein fehlerhaftes Teil teuer?"
    ],
    "stages": [
      {
        "titles": [
          "Yüzeyi kontrol etme",
          "Checking the surface",
          "Die Oberfläche prüfen"
        ],
        "texts": [
          "Kamera, çipin yüzeyinde bir iz bulabilir. Her iz çipin bozuk olduğunu göstermez. Aynı noktada yapılan elektrik testine de bakın.",
          "A camera may find a mark on the chip’s surface. Not every mark means the chip is faulty. Look at the electrical test at the same spot too.",
          "Eine Kamera kann eine Spur auf der Chipoberfläche finden. Nicht jede Spur bedeutet einen Fehler. Sehen Sie sich auch den elektrischen Test an derselben Stelle an."
        ]
      },
      {
        "titles": [
          "Paketleme",
          "Packaging",
          "Verpackung im Gehäuse"
        ],
        "texts": [
          "Birkaç çip tek bir gövdeye yerleştirilir. Çipleri bundan önce test etmek ek süre alır. Tek bir bozuk çip ise bütün paketi kullanılmaz yapabilir. Ek süreyi böyle kaybedilen paketlerle karşılaştırın.",
          "Several chips are placed in one housing. Testing them before this takes extra time. But one faulty chip can make the whole package unusable. Compare the extra time with the packages lost this way.",
          "Mehrere Chips kommen in ein gemeinsames Gehäuse. Ein Test davor kostet zusätzliche Zeit. Ein einziger fehlerhafter Chip kann aber das ganze Paket unbrauchbar machen. Vergleichen Sie die Zusatzzeit mit den so verlorenen Paketen."
        ]
      },
      {
        "titles": [
          "Son test",
          "Final test",
          "Endtest"
        ],
        "texts": [
          "Her müşterinin kabul koşulu farklı olabilir. Her ürün türü için üç sayıyı ayrı yazın. Bunlar ilk testte geçenler, yeniden ölçülenler ve ayrılanlardır.",
          "Each customer may have different acceptance rules. Record three numbers separately for each product type. They are parts that pass first time, parts measured again and parts removed.",
          "Jeder Kunde kann andere Abnahmeregeln haben. Notieren Sie für jede Produktart drei Zahlen getrennt. Das sind sofort bestandene, erneut gemessene und aussortierte Teile."
        ]
      }
    ],
    "capital": [
      "Cihaz kurulurken üretim hattı durur. Bu duruşun giderini cihazın fiyatına ekleyin. Aynı cihazı birkaç ürün için kullanabilirsiniz. O zaman her ürün değişiminde cihaz yeniden ayarlanır. Bu ayarı da bütçeye yazın.",
      "The production line stops while the tool is installed. Add the cost of this stop to the price of the tool. You may use one tool for several products. It then needs adjusting at every product change. Put this work in the budget too.",
      "Während der Installation steht die Fertigungslinie still. Rechnen Sie diesen Stillstand zum Gerätepreis hinzu. Vielleicht nutzen Sie ein Gerät für mehrere Produkte. Dann muss es bei jedem Produktwechsel neu eingestellt werden. Planen Sie auch dafür Geld ein."
    ],
    "risk": [
      "Daha sıkı bir test bozuk çipi erken bulabilir. Aynı test sağlam çipleri de ayırabilir. O zaman satılacak çip azalır. Ayrılan çiplerden birkaçını başka bir ölçümle yeniden kontrol edin.",
      "A stricter test may find faulty chips earlier. The same test may also remove good chips. There are then fewer chips to sell. Check a few of the removed chips again with a different measurement.",
      "Ein strengerer Test kann fehlerhafte Chips früher finden. Derselbe Test kann auch gute Chips aussortieren. Dann gibt es weniger Chips zu verkaufen. Prüfen Sie einige aussortierte Chips mit einer anderen Messung nach."
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir üretici sensör yapıyor. Sensör, sıcaklık gibi bir bilgiyi ölçen parçadır. Üretici, müşteriden dönen sensörün hangi partide üretildiğini bulabiliyor mu? Parça satıcısı değişirse etkisini aynı ürün türünde inceleyin.",
          "A company makes sensors. A sensor is a part that measures something such as temperature. Can the company find which batch a returned sensor came from? If a supplier changes, study the effect within the same product type.",
          "Ein Hersteller fertigt Sensoren. Ein Sensor misst zum Beispiel die Temperatur. Kann der Hersteller erkennen, aus welchem Los ein zurückgesandter Sensor stammt? Wechselt ein Lieferant, prüfen Sie die Wirkung bei derselben Produktart."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Depodaki etiket okuyucuya yeni bir çip takılıyor. Yeni çipi aynı etiketlerle deneyin. Kaç etiketin yeniden okutulduğunu yazın. Yükleme kapısındaki beklemeyi de ölçün.",
          "A warehouse label reader gets a new chip. Test the new chip on the same labels. Record how many labels have to be scanned again. Measure the wait at the loading door too.",
          "Ein Etikettenleser im Lager bekommt einen neuen Chip. Testen Sie den Chip mit denselben Etiketten. Notieren Sie, wie viele Etiketten erneut gescannt werden. Messen Sie auch die Wartezeit am Ladetor."
        ]
      }
    ]
  },
  "focus_centres": {
    "question": [
      "Veri merkezi hangi gün kullanılmaya başlar?",
      "On which day can the data centre be used?",
      "Ab welchem Tag ist das Rechenzentrum nutzbar?"
    ],
    "stages": [
      {
        "titles": [
          "Elektrik bağlantısı",
          "Power connection",
          "Stromanschluss"
        ],
        "texts": [
          "Binaya ayrılan elektrik, hemen kullanılabilen elektrik olmayabilir. Bu iki miktarı ayrı yazın. Her bölümde sayacın hangi gün çalışmaya başlayacağını belirleyin.",
          "Power reserved for the building may not be ready to use yet. Write down these two amounts separately. Decide on which day the meter starts in each section.",
          "Für das Gebäude reservierter Strom ist vielleicht noch nicht nutzbar. Notieren Sie beide Mengen getrennt. Legen Sie fest, an welchem Tag der Zähler in jedem Bereich startet."
        ]
      },
      {
        "titles": [
          "Soğutma",
          "Cooling",
          "Kühlung"
        ],
        "texts": [
          "Çalışan bilgisayarlar ısınır. Çok ısınan bilgisayarlar tek sırada toplanırsa soğutma ihtiyacı değişebilir. Yalnız binanın ortalama sıcaklığına bakmayın. En sıcak sıranın ölçümünü de isteyin.",
          "Running computers get hot. Putting the hottest ones in a single row may change the cooling needed. Do not look only at the building’s average temperature. Ask for readings from the hottest row too.",
          "Laufende Computer werden heiß. Stehen die heißesten in einer Reihe, kann sich der Kühlbedarf ändern. Achten Sie nicht nur auf die Durchschnittstemperatur des Gebäudes. Verlangen Sie auch Messwerte der heißesten Reihe."
        ]
      },
      {
        "titles": [
          "Müşteriye teslim",
          "Handover to the customer",
          "Übergabe an den Kunden"
        ],
        "texts": [
          "Müşteri, ağ bağlantısını ve yedek sistemi hangi gün kabul ediyor? Salon hazır olsa bile fatura daha sonra başlayabilir. Bu iki tarih arasındaki günleri sayın.",
          "On which day does the customer accept the network connection and the backup system? Billing may start later even if the hall is ready. Count the days between these two dates.",
          "An welchem Tag nimmt der Kunde Netzanschluss und Ersatzsystem ab? Die Abrechnung kann später beginnen, auch wenn der Raum fertig ist. Zählen Sie die Tage zwischen beiden Terminen."
        ]
      }
    ],
    "capital": [
      "Trafo, elektriği binanın kullanacağı düzeye getiren cihazdır. Trafo siparişi, binanın teslimi ve müşterinin ödemesi ayrı tarihlerde olabilir. Bu tarihler arasında ne kadar para gerekir? Hesabı her salon için ayrı yapın.",
      "A transformer turns electricity into the level the building can use. Its order, the building’s handover and the customer’s payment may fall on different dates. How much money is needed between these dates? Work this out for each hall separately.",
      "Ein Transformator bringt den Strom auf die Spannung, die das Gebäude braucht. Bestellung, Gebäudeübergabe und Kundenzahlung können an verschiedenen Tagen liegen. Wie viel Geld ist dazwischen nötig? Rechnen Sie das für jeden Raum einzeln aus."
    ],
    "risk": [
      "Tek bir müşteri ilk salonu doldurabilir. İkinci salon için benzer bir müşteri bulunmayabilir. O zaman hangi donanım siparişini erteleyebilirsiniz? Bunu baştan belirleyin.",
      "One customer may fill the first hall. A similar customer may not appear for the second. Which equipment orders could you then postpone? Decide this at the start.",
      "Ein einziger Kunde kann den ersten Raum füllen. Für den zweiten findet sich vielleicht kein ähnlicher Kunde. Welche Gerätebestellungen könnten Sie dann verschieben? Klären Sie das am Anfang."
    ],
    "applications": [
      {
        "sector": "industry_property",
        "scenario": [
          "Bir bina sahibi, bilgisayarlar için ayrılan alanı kiraya vermek istiyor. Önce elektrik, bakım ve ortak alan giderlerini paylaştırmalı. Boş kalan dolapların giderini kimin ödeyeceğini de yazmalı.",
          "A building owner wants to rent out space for computers. The owner should first divide the costs of power, maintenance and shared areas. The contract should also say who pays for empty racks.",
          "Ein Eigentümer möchte Fläche für Computer vermieten. Zuerst sollte er Strom, Wartung und Gemeinschaftsflächen aufteilen. Er sollte auch festhalten, wer für leere Schränke zahlt."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Üniversitenin bilgisayar salonu dönem sonunda dolabilir. Boş haftalarda başka fakültelerin işlerini planlayın. Ertelenen araştırma işlerini ayrı sayın.",
          "A university’s computer hall may be full at the end of term. Plan work from other faculties in the quiet weeks. Count postponed research jobs separately.",
          "Der Rechnerraum einer Universität kann am Semesterende voll sein. Planen Sie in ruhigen Wochen Aufgaben anderer Fakultäten ein. Zählen Sie verschobene Forschungsaufgaben getrennt."
        ]
      }
    ]
  },
  "focus_cloud": {
    "question": [
      "Hangi işin her an hazır bilgisayara ihtiyacı var?",
      "Which jobs need a computer ready at all times?",
      "Welche Aufgaben brauchen jederzeit einen bereiten Computer?"
    ],
    "stages": [
      {
        "titles": [
          "Dosya saklama",
          "Keeping files",
          "Dateien aufbewahren"
        ],
        "texts": [
          "Eski dosyaları saklamak için ücret ödersiniz. Dosyayı geri almak da ücretli olabilir ve zaman alabilir. Hesaba bu bedeli ve süreyi de ekleyin.",
          "You pay to keep old files. Getting a file back may also cost money and take time. Include this fee and this delay in your calculation.",
          "Für das Aufbewahren alter Dateien zahlen Sie. Auch das Zurückholen kann Geld und Zeit kosten. Rechnen Sie Gebühr und Dauer mit ein."
        ]
      },
      {
        "titles": [
          "İşleri saate göre ayırma",
          "Sorting jobs by time of day",
          "Aufgaben nach Uhrzeit trennen"
        ],
        "texts": [
          "Gece hazırlanan raporları gündüz gelen siparişlerden ayırın. Bazı işler bekleyebilir. Bekleyen işin en geç saat kaçta bitmesi gerektiğini yazın.",
          "Separate reports prepared at night from orders that come in by day. Some jobs can wait. Write down the latest time by which a waiting job must finish.",
          "Trennen Sie nächtliche Berichte von Bestellungen am Tag. Manche Aufgaben können warten. Notieren Sie, bis wann eine wartende Aufgabe spätestens fertig sein muss."
        ]
      },
      {
        "titles": [
          "Bilgi taşıma",
          "Moving data",
          "Daten übertragen"
        ],
        "texts": [
          "Aynı bilginin kopyaları birkaç ayrı bölgede durabilir. Her güncelleme bu kopyalara yeniden gönderilir. Bir güncellemede kaç kez ücret ödediğinizi sayın.",
          "Copies of the same data may be kept in several regions. Each update is sent to these copies again. Count how many times you pay for one update.",
          "Kopien derselben Daten können in mehreren Regionen liegen. Jede Aktualisierung geht erneut an diese Kopien. Zählen Sie, wie oft Sie für eine Aktualisierung zahlen."
        ]
      }
    ],
    "capital": [
      "Uzun süreli kiralama sözü vermeden önce en sakin aya bakın. O ayda kaç saat boş kalıyor? Bir işlemin giderini boş saatleri de katarak hesaplayın.",
      "Before you commit to a long rental, look at your quietest month. How many hours go unused in that month? Include unused hours when you work out the cost of one transaction.",
      "Sehen Sie sich vor einer langen Miete Ihren ruhigsten Monat an. Wie viele Stunden bleiben darin ungenutzt? Rechnen Sie diese Stunden in die Kosten eines Vorgangs ein."
    ],
    "risk": [
      "Başka bir hizmete geçerken eski ve yeni hizmet birlikte çalışabilir. Bu sürede iki fatura ödersiniz. Eski kayıtların kontrolü uzarsa bu süre de uzar. Gideri yeniden hesaplayın.",
      "When you move to another service, the old and new ones may run together. You pay two bills during this time. If checking old records takes longer, so does this period. Work out the cost again.",
      "Beim Wechsel können alter und neuer Dienst gleichzeitig laufen. In dieser Zeit zahlen Sie zwei Rechnungen. Dauert die Prüfung alter Daten länger, verlängert sich auch diese Zeit. Berechnen Sie die Kosten neu."
    ],
    "applications": [
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir derneğin etkinlik kayıtları birkaç güne sığabilir. Dernek bu günler için ek bilgisayar gücü kiralar. Bu gücün hangi gün kapanacağını baştan belirleyin.",
          "A charity’s event sign-ups may all come within a few days. The charity rents extra computing power for those days. Decide at the start on which day it will be switched off.",
          "Die Anmeldungen zu einer Veranstaltung können in wenigen Tagen eingehen. Ein Verein mietet dafür zusätzliche Rechenleistung. Legen Sie vorab fest, an welchem Tag sie endet."
        ]
      },
      {
        "sector": "industry_retail",
        "scenario": [
          "Mağaza zincirinin ürün listesi değişiyor. Değişiklik bütün mağazalara ya da yalnız ilgili şubelere gönderilebilir. İki yolun veri giderini karşılaştırın.",
          "A retail chain changes its product list. The change can go to every shop or only to the branches concerned. Compare the data costs of both ways.",
          "Eine Ladenkette ändert ihre Artikelliste. Die Änderung kann an alle Läden oder nur an betroffene Filialen gehen. Vergleichen Sie die Datenkosten beider Wege."
        ]
      }
    ]
  },
  "focus_power": {
    "question": [
      "Yeni elektrik bağlantısı hangi saatte işe yarar?",
      "At what time of day does a new power connection help?",
      "Zu welcher Uhrzeit hilft ein neuer Stromanschluss?"
    ],
    "stages": [
      {
        "titles": [
          "Elektrik üretimi",
          "Producing power",
          "Strom erzeugen"
        ],
        "texts": [
          "Saat saat ne kadar elektrik üretildiğini yazın. Aynı saatlerde ne kadar kullanıldığını yanına yazın. Fazla elektriği alan kimse yoksa o saatleri işaretleyin.",
          "Write down how much power is produced hour by hour. Next to it, write how much is used in the same hours. Mark the hours when nobody buys the extra power.",
          "Notieren Sie Stunde für Stunde, wie viel Strom entsteht. Schreiben Sie den Verbrauch derselben Stunden daneben. Markieren Sie Stunden, in denen niemand den übrigen Strom kauft."
        ]
      },
      {
        "titles": [
          "Elektriği depolama",
          "Storing power",
          "Strom speichern"
        ],
        "texts": [
          "Pile giren elektriğin bir bölümü kaybolur. Pile giren miktarı, sonradan kullanılan miktarla karşılaştırın. Bu kaybı her kullanımda hesaba katın.",
          "Some of the power that goes into a battery is lost. Compare the amount going in with the amount used later. Include this loss every time the battery is used.",
          "Ein Teil des Stroms, der in eine Batterie fließt, geht verloren. Vergleichen Sie die geladene Menge mit der später genutzten. Rechnen Sie diesen Verlust bei jeder Nutzung ein."
        ]
      },
      {
        "titles": [
          "Elektriği dağıtma",
          "Sharing out power",
          "Strom verteilen"
        ],
        "texts": [
          "Bağlantı, aynı anda sınırlı miktarda elektrik taşır. Aynı anda kimlerin elektrik kullandığını izleyin. Bu sınır hangi siparişi geciktiriyor?",
          "A connection can carry only a limited amount of power at once. Watch who is using power at the same time. Which order does this limit delay?",
          "Ein Anschluss trägt gleichzeitig nur eine begrenzte Strommenge. Beobachten Sie, wer zur selben Zeit Strom nutzt. Welchen Auftrag verzögert diese Grenze?"
        ]
      }
    ],
    "capital": [
      "İki yolu aynı dönem için karşılaştırın. Biri daha büyük bağlantı almak, diğeri çalışma saatini değiştirmektir. Yeni bağlantı açılmadan kira ödemeye başlayabilirsiniz. Bu kirayı da hesaba ekleyin.",
      "Compare two options over the same period. One is a larger connection and the other is different working hours. You may start paying rent before the new connection opens. Include this rent too.",
      "Vergleichen Sie zwei Wege für denselben Zeitraum. Der eine ist ein größerer Anschluss, der andere sind geänderte Arbeitszeiten. Vielleicht zahlen Sie schon Miete, bevor der Anschluss bereit ist. Rechnen Sie diese Miete mit."
    ],
    "risk": [
      "Tek bir yoğun gün bütün yılı göstermez. Bazı mevsimlerde daha az elektrik kullanılabilir. Kullanılmayan elektriğin sabit giderini kim ödeyecek? Bunu sözleşmede arayın.",
      "One busy day does not show the whole year. Less power may be used in some seasons. Who pays the fixed cost of unused power? Look for this in the contract.",
      "Ein einzelner starker Tag zeigt nicht das ganze Jahr. In manchen Jahreszeiten wird vielleicht weniger Strom gebraucht. Wer zahlt die festen Kosten für ungenutzten Strom? Suchen Sie das im Vertrag."
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir fabrika fırınlarını farklı saatlerde açabilir. Böylece aynı anda daha az elektrik gerekebilir. Siparişlerin teslim sırasının bozulup bozulmadığını kontrol edin.",
          "A factory can start its ovens at different times. It may then need less power at once. Check that orders still leave in the right sequence.",
          "Eine Fabrik kann ihre Öfen zu verschiedenen Zeiten starten. Dann braucht sie vielleicht weniger Strom auf einmal. Prüfen Sie, ob die Lieferreihenfolge noch stimmt."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bir binada hem araçlar şarj oluyor hem ortak alanlar elektrik kullanıyor. İkisini birlikte inceleyin. Kiracılar çıkarken kaç aracın hazır olduğunu sayın.",
          "In one building, cars are charging while shared areas also use power. Look at both together. Count how many cars are ready when tenants leave.",
          "In einem Gebäude laden Autos, und auch Gemeinschaftsflächen brauchen Strom. Betrachten Sie beides zusammen. Zählen Sie, wie viele Autos bei der Abfahrt der Mieter bereit sind."
        ]
      },
      {
        "sector": "industry_construction",
        "scenario": [
          "Şantiye, inşaatın yapıldığı yerdir. Şantiyenin geçici elektriği bir gün kalıcı bağlantıya dönüşür. Bu tarihi makine kiralama takvimiyle karşılaştırın.",
          "A building site starts with a temporary power supply. One day it changes to a permanent connection. Compare this date with the equipment hire schedule.",
          "Eine Baustelle beginnt mit vorläufigem Strom. Eines Tages folgt der dauerhafte Anschluss. Vergleichen Sie diesen Termin mit dem Mietplan der Maschinen."
        ]
      }
    ]
  },
  "focus_security": {
    "question": [
      "Hangi uyarıdan sonra gerçekten bir şey yapılıyor?",
      "Which alerts does someone actually act on?",
      "Auf welche Warnung folgt wirklich eine Handlung?"
    ],
    "stages": [
      {
        "titles": [
          "Hangi cihazlar izleniyor?",
          "Which devices are watched?",
          "Welche Geräte werden überwacht?"
        ],
        "texts": [
          "Kurumun cihaz listesi en son ne zaman yenilendi? Bu tarihi listeye yazın. İzlenmeyen cihazları sonuçlardan ayrı gösterin.",
          "When was the organisation’s device list last updated? Write this date on the list. Show devices that are not watched separately from the results.",
          "Wann wurde die Geräteliste zuletzt aktualisiert? Schreiben Sie das Datum auf die Liste. Zeigen Sie nicht überwachte Geräte getrennt von den Ergebnissen."
        ]
      },
      {
        "titles": [
          "Uyarıları birleştirme",
          "Grouping alerts",
          "Warnungen zusammenfassen"
        ],
        "texts": [
          "Aynı kesinti için gelen uyarıları tek kayıtta toplayın. İlk uyarının saatini silmeyin.",
          "Put alerts about the same outage in one record. Do not delete the time of the first alert.",
          "Sammeln Sie Warnungen zum selben Ausfall in einem Eintrag. Löschen Sie die Uhrzeit der ersten Warnung nicht."
        ]
      },
      {
        "titles": [
          "Sonucu izleme",
          "Following up",
          "Nachverfolgen"
        ],
        "texts": [
          "Bir kayıt kapanınca iki bilgi yazın. Kaydı kim kapattı? Kontrolün sonucu neydi? Yeniden açılan kayıtları ayrı izleyin.",
          "Write down two things when a record is closed. Who closed it? What did the check show? Track records that are opened again separately.",
          "Notieren Sie beim Schließen eines Eintrags zwei Dinge. Wer hat ihn geschlossen? Was ergab die Kontrolle? Verfolgen Sie wieder geöffnete Einträge getrennt."
        ]
      }
    ],
    "capital": [
      "Yalnız yazılım ücretini hesaplamayın. Kurulum, nöbet ve inceleme işini de bütçeye ekleyin. Nöbet, acil durum için hazır beklemektir. Yeni bir birim katılınca hangi işleri yeniden yaparsınız?",
      "Do not count only the software fee. Add setup, on-call cover and review work to the budget. On-call cover means being ready for emergencies. Which work do you repeat when a new department joins?",
      "Rechnen Sie nicht nur die Softwaregebühr. Planen Sie auch Einrichtung, Bereitschaft und Prüfarbeit ein. Bereitschaft heißt, für Notfälle erreichbar zu sein. Welche Arbeit wiederholt sich, wenn eine neue Abteilung dazukommt?"
    ],
    "risk": [
      "Uyarı sayısı düşebilir. Bunun nedeni daha az cihazın izlenmesi olabilir. İki dönemi karşılaştırmadan önce cihazlara bakın. Yalnız iki dönemde de izlenen cihazları karşılaştırın.",
      "The number of alerts may fall. The reason may be that fewer devices are watched. Look at the devices before you compare two periods. Compare only devices watched in both.",
      "Die Zahl der Warnungen kann sinken. Vielleicht werden einfach weniger Geräte überwacht. Sehen Sie sich vor dem Vergleich zweier Zeiträume die Geräte an. Vergleichen Sie nur Geräte, die in beiden überwacht wurden."
    ],
    "applications": [
      {
        "sector": "industry_health",
        "scenario": [
          "Klinik danışmasında bir çalışan başka göreve geçiyor. Çalışan eski takvimi artık açamamalı. Bunu kim kontrol ediyor?",
          "A member of a clinic’s reception team moves to another job. This person should no longer be able to open the old calendar. Who checks this?",
          "Eine Person am Klinikempfang wechselt die Aufgabe. Sie sollte den alten Kalender nicht mehr öffnen können. Wer prüft das?"
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Etkinlik bitince gönüllüler hangi ortak dosyaları açabilmeli? Her dosya için bir sorumlu seçin. Dosyanın ne zaman yeniden kontrol edileceğini de yazın.",
          "Which shared files should volunteers be able to open after an event? Choose a person responsible for each file. Write down when the file will be checked again too.",
          "Welche gemeinsamen Dateien sollen Freiwillige nach einer Veranstaltung öffnen können? Bestimmen Sie für jede Datei eine zuständige Person. Notieren Sie auch, wann die Datei wieder geprüft wird."
        ]
      }
    ]
  },
  "focus_robotics": {
    "question": [
      "Robot gelince hattın en yavaş adımı değişiyor mu?",
      "Does the slowest step change when a robot arrives?",
      "Ändert sich mit dem Roboter der langsamste Schritt?"
    ],
    "stages": [
      {
        "titles": [
          "Ürünü görme",
          "Seeing the product",
          "Das Produkt erkennen"
        ],
        "texts": [
          "Robot ürünü kamerayla bulur. Parlak ambalaj ve değişen ışık kamerayı yanıltabilir. Kameranın tanıyamadığı ürünleri sayın.",
          "The robot finds the product with a camera. Shiny packaging and changing light can confuse the camera. Count the products it fails to recognise.",
          "Der Roboter findet das Produkt mit einer Kamera. Glänzende Verpackung und wechselndes Licht können sie täuschen. Zählen Sie Produkte, die die Kamera nicht erkennt."
        ]
      },
      {
        "titles": [
          "Ürünü tutma",
          "Holding the product",
          "Das Produkt greifen"
        ],
        "texts": [
          "Tutucu, robotun ürünü kavrayan parçasıdır. Her ürün boyu için tutucuyu değiştirme süresini yazın. Düşen ürünleri yeniden hazırlama süresini de ekleyin.",
          "The gripper is the part of the robot that holds the product. Write down how long it takes to change it for each size. Add the time spent redoing dropped products.",
          "Der Greifer ist der Teil des Roboters, der das Produkt hält. Notieren Sie für jede Größe, wie lange der Wechsel dauert. Rechnen Sie die Nacharbeit an heruntergefallenen Produkten hinzu."
        ]
      },
      {
        "titles": [
          "Hattı izleme",
          "Watching the line",
          "Die Linie beobachten"
        ],
        "texts": [
          "Çıkış bandı dolabilir. O zaman robot bozuk olmasa da bekler. Bu bekleme süresini arıza süresinden ayrı yazın.",
          "The exit conveyor may fill up. The robot then waits even though it is not broken. Record this waiting time separately from faults.",
          "Das Ausgangsband kann voll sein. Dann wartet der Roboter, obwohl er nicht defekt ist. Notieren Sie diese Wartezeit getrennt von Störungen."
        ]
      }
    ],
    "capital": [
      "İlk robotun tasarım giderini sonraki kurulumlardan ayırın. Her fabrikada bazı parçaları yeniden tasarlamanız gerekebilir. O zaman sonraki kurulumların bütçesini de değiştirin.",
      "Keep the design cost of the first robot separate from later installations. You may have to redesign some parts for each site. In that case, change the budget for later installations too.",
      "Trennen Sie die Entwicklungskosten des ersten Roboters von späteren Aufstellungen. Vielleicht müssen Sie für jeden Standort Teile neu entwerfen. Ändern Sie dann auch das Budget der späteren Aufstellungen."
    ],
    "risk": [
      "Robotu kolay ürünlerle göstermek iyi sonuç verebilir. Gerçek vardiya daha zor olabilir. Denemeye küçük siparişleri de katın. Ürün boyunu sık sık değiştirin.",
      "Showing the robot with easy products may give a good result. A real shift may be harder. Include small orders in the trial. Change the product size often.",
      "Eine Vorführung mit einfachen Produkten kann gut aussehen. Eine echte Schicht ist vielleicht schwieriger. Nehmen Sie auch kleine Aufträge in den Test. Wechseln Sie oft die Produktgröße."
    ],
    "applications": [
      {
        "sector": "industry_logistics",
        "scenario": [
          "Robot paketleri daha hızlı ayırabilir. Kamyona yetişen siparişleri de sayın. Kuyruk yalnız yükleme kapısına taşınmış olabilir.",
          "A robot may sort parcels faster. Count the orders that reach the lorry in time too. The queue may simply have moved to the loading door.",
          "Ein Roboter sortiert Pakete vielleicht schneller. Zählen Sie auch Bestellungen, die den Lkw rechtzeitig erreichen. Die Schlange ist vielleicht nur an das Ladetor gewandert."
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Montaj, parçaları birleştirme işidir. Montaj hattında ürün boyu değişiyor. İlk sağlam ürün çıkana kadar geçen süreyi yazın.",
          "An assembly line changes to a new product size. Write down how long it takes until the first good product comes out.",
          "An einer Montagelinie wechselt die Produktgröße. Notieren Sie, wie lange es bis zum ersten einwandfreien Produkt dauert."
        ]
      }
    ]
  },
  "focus_software": {
    "question": [
      "Aynı iş kaç kez yazılıyor?",
      "How many times is the same job written down?",
      "Wie oft wird dieselbe Aufgabe eingetragen?"
    ],
    "stages": [
      {
        "titles": [
          "Kayıtları birbirine bağlama",
          "Linking records",
          "Einträge verbinden"
        ],
        "texts": [
          "Talebin numarasını siparişe ve faturaya da yazın. Böylece üçünün aynı işe ait olduğu görülür. Aynı ürün bir yerde kutu, başka yerde adet diye yazılmış olabilir. Böyle yerleri bulun.",
          "Write the request number on the order and the invoice too. Everyone can then see that all three belong to the same job. One product may be counted in boxes in one place and in pieces in another. Find such places.",
          "Schreiben Sie die Antragsnummer auch auf Bestellung und Rechnung. So sieht man, dass alle drei zusammengehören. Ein Artikel steht vielleicht einmal in Kartons und einmal in Stück da. Finden Sie solche Stellen."
        ]
      },
      {
        "titles": [
          "Kim onaylıyor?",
          "Who approves?",
          "Wer gibt frei?"
        ],
        "texts": [
          "Onaylayan kişi izinli olabilir. O zaman talep kime gidiyor? Başka birine geçici onay yetkisi verilirse bitiş tarihini yazın. Bu tarihi kim takip ediyor?",
          "The person who approves may be on leave. Who receives the request then? If someone else may approve for a while, write down the end date. Who keeps track of this date?",
          "Die freigebende Person kann im Urlaub sein. Wer bekommt dann den Antrag? Darf jemand vorübergehend freigeben, notieren Sie das Enddatum. Wer behält dieses Datum im Blick?"
        ]
      },
      {
        "titles": [
          "Değişikliklerin kaydı",
          "Record of changes",
          "Protokoll der Änderungen"
        ],
        "texts": [
          "Bir tutar değişince eski tutarı silmeyin. Yeni tutarı kim onayladı? Hangi belgeye baktı? Bu iki bilgiyi kayda yazın.",
          "When an amount changes, do not delete the old one. Who approved the new amount? Which document did they look at? Write both on the record.",
          "Löschen Sie den alten Betrag nicht, wenn er sich ändert. Wer hat den neuen freigegeben? Welches Dokument lag vor? Notieren Sie beides im Eintrag."
        ]
      }
    ],
    "capital": [
      "Abonelik geliri düzenli gelir. Özel geliştirme ücreti yalnız bir müşteri için yapılan işten gelir. İkisini ayrı yazın. Yeni birim katılınca hazır ayarların kaçını yeniden kullandığınızı sayın.",
      "Subscription income comes in regularly. Custom development fees come from work done for one customer. Record the two separately. When a new department joins, count how many existing settings you can reuse.",
      "Abo-Einnahmen kommen regelmäßig. Gebühren für Sonderentwicklung stammen aus Arbeit für einen einzelnen Kunden. Notieren Sie beides getrennt. Zählen Sie bei jeder neuen Abteilung, wie viele Einstellungen Sie wiederverwenden."
    ],
    "risk": [
      "Bir adım programdan kalkabilir. Çalışan aynı bilgiyi yine kendi tablosuna yazıyor olabilir. Ay sonunda düzeltmeye ne kadar zaman gittiğini de ölçün.",
      "A step may disappear from the program. Staff may still write the same information in their own spreadsheet. Measure how much time goes into corrections at month end too.",
      "Ein Schritt kann aus dem Programm verschwinden. Vielleicht tragen Beschäftigte dieselben Angaben weiter in eigene Tabellen ein. Messen Sie auch die Korrekturzeit am Monatsende."
    ],
    "applications": [
      {
        "sector": "industry_construction",
        "scenario": [
          "Şantiye ekibi ek iş için onay istiyor. Bu iş planlanan iş listesinin hangi satırına ait? Değişiklik tarihini gösterin. Böylece yeni miktar eski onayla karışmaz.",
          "A site team asks for approval of extra work. Which line of the planned work list does it belong to? Show the date of the change. The new amount is then not confused with the old approval.",
          "Ein Baustellenteam bittet um Freigabe zusätzlicher Arbeit. Zu welcher Zeile der geplanten Arbeiten gehört sie? Zeigen Sie das Änderungsdatum. So wird die neue Menge nicht mit der alten Freigabe verwechselt."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Eğitmen bir dersin saatini değiştiriyor. Eğitmenin listesini kayıt ekibinin bekleme listesiyle karşılaştırın. Yeni saatte gelemeyenleri ayrı yazın.",
          "A tutor changes the time of a class. Compare the tutor’s list with the admissions team’s waiting list. List people who cannot come at the new time separately.",
          "Eine Lehrkraft verlegt eine Stunde. Vergleichen Sie ihre Liste mit der Warteliste der Anmeldung. Notieren Sie getrennt, wer zur neuen Zeit nicht kann."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bakım ekibi binada bir parçayı değiştiriyor. Hangi kayıt yenileniyor? Eski parçaya bağlı bitmemiş işler olabilir. Bu işleri yeni kayda taşırken sorumlu kişiyi koruyun.",
          "A maintenance team replaces a part in a building. Which record is updated? There may be unfinished jobs linked to the old part. Keep the responsible person when you move them to the new record.",
          "Ein Wartungsteam tauscht in einem Gebäude ein Teil aus. Welcher Eintrag wird aktualisiert? Am alten Teil hängen vielleicht offene Aufgaben. Behalten Sie beim Übertragen die zuständige Person bei."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir gönüllü vardiyasından ayrılıyor. Görevlerini başka birine verin. Yeni kişi biten ve kalan işleri kolayca görebilmeli.",
          "A volunteer leaves a shift. Give the tasks to someone else. The new person should easily see what is done and what is left.",
          "Eine freiwillige Person verlässt ihre Schicht. Geben Sie die Aufgaben weiter. Die neue Person sollte leicht sehen, was erledigt und was offen ist."
        ]
      }
    ]
  },
  "focus_finance": {
    "question": [
      "Gelen para hangi siparişin ödemesi?",
      "Which order does a payment belong to?",
      "Zu welcher Bestellung gehört eine Zahlung?"
    ],
    "stages": [
      {
        "titles": [
          "Ödeme isteme",
          "Asking for payment",
          "Zahlung anfordern"
        ],
        "texts": [
          "Bir siparişin ödemesi ilk seferde geçmeyebilir. O zaman ödeme ikinci kez istenir. İlk denemenin sonucunu silmeyin. İki denemenin aynı siparişe ait olduğu görülmeli.",
          "Payment for an order may not go through the first time. It is then requested again. Do not delete the result of the first attempt. It should be clear that both belong to the same order.",
          "Eine Zahlung klappt vielleicht nicht beim ersten Mal. Dann wird sie erneut angefordert. Löschen Sie das Ergebnis des ersten Versuchs nicht. Beide Versuche sollten derselben Bestellung zugeordnet sein."
        ]
      },
      {
        "titles": [
          "Kayıtları karşılaştırma",
          "Comparing records",
          "Einträge vergleichen"
        ],
        "texts": [
          "Bankaya çoğu zaman toplu para gelir. Bu paranın içinde kesintiler ve iadeler de vardır. Kendi kaydınızı bankanın kaydıyla karşılaştırın. Her satıcıya ne kadar düştüğünü bulun. Bu işe mutabakat denir.",
          "Money often reaches the bank as one combined amount. Fees and refunds are part of that amount. Compare your record with the bank’s record. Find out how much belongs to each seller. This work is called reconciliation.",
          "Geld kommt bei der Bank oft als Sammelbetrag an. Darin stecken auch Gebühren und Erstattungen. Vergleichen Sie Ihre Aufzeichnung mit der der Bank. Ermitteln Sie, wie viel jedem Händler zusteht. Diese Arbeit heißt Kontenabgleich."
        ]
      },
      {
        "titles": [
          "İtiraz",
          "Disputes",
          "Einspruch"
        ],
        "texts": [
          "Alıcı, ödemenin yalnız bir bölümüne itiraz edebilir. O zaman satıcının sonraki ödemesi değişir. Değişikliğin hangi siparişten geldiğini gösterin.",
          "A buyer may dispute only part of a payment. The seller’s next payout then changes. Show which order the change comes from.",
          "Ein Käufer kann nur einem Teil der Zahlung widersprechen. Dann ändert sich die nächste Auszahlung des Händlers. Zeigen Sie, aus welcher Bestellung die Änderung stammt."
        ]
      }
    ],
    "capital": [
      "Parayı müşteriden ne zaman alıyorsunuz? Satıcıya ne zaman ödüyorsunuz? Aradaki günleri sayın. İadeler çoğalınca bekleyen parayı işlem ücretlerinden ayrı izleyin.",
      "When do you receive money from the customer? When do you pay the seller? Count the days in between. When refunds increase, track the waiting money separately from fees.",
      "Wann erhalten Sie das Geld vom Kunden? Wann zahlen Sie den Händler? Zählen Sie die Tage dazwischen. Nehmen Erstattungen zu, verfolgen Sie das offene Geld getrennt von Gebühren."
    ],
    "risk": [
      "Toplam tutar doğru çıkabilir. Yine de bir satıcı fazla, başka biri eksik para almış olabilir. Bu iki hata birbirini gizler. Her satıcıyı tek tek kontrol edin.",
      "The total may be correct. Even so, one seller may have received too much and another too little. These two errors hide each other. Check each seller one by one.",
      "Die Gesamtsumme kann stimmen. Trotzdem hat ein Händler vielleicht zu viel und ein anderer zu wenig bekommen. Diese beiden Fehler verdecken sich. Prüfen Sie jeden Händler einzeln."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "Yurt dışındaki bir müşteri internetten iki çift ayakkabı alıyor. Sonra bir çifti iade ediyor. Satıcıya ödenen tutar neden değişti? Sipariş numarasıyla üç şeyi ayrı kontrol edin. Bunlar iade tutarı, kur farkı ve pazaryeri kesintisidir. Kur farkı, yabancı paranın değeri değişince oluşur.",
          "An overseas customer buys two pairs of shoes online. Later the customer returns one pair. Why has the seller’s payout changed? Use the order number to check three things separately. They are the refund, the exchange rate difference and the marketplace fee. An exchange rate difference arises when the value of foreign money changes.",
          "Ein Kunde im Ausland kauft online zwei Paar Schuhe. Später gibt er ein Paar zurück. Warum hat sich die Auszahlung des Händlers geändert? Prüfen Sie mit der Bestellnummer drei Dinge getrennt. Das sind Erstattung, Wechselkursdifferenz und Marktplatzgebühr. Eine Wechselkursdifferenz entsteht, wenn sich der Wert einer Fremdwährung ändert."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir etkinlik için gelen bağışlar bankaya toplu geçebilir. Bu toplamı tek tek bağışlarla karşılaştırın. Açıklanamayan farkı rapora yazın. Bağış yapanların adını yazmayın.",
          "Donations for an event may reach the bank as one amount. Compare this total with the individual donations. Put any unexplained difference in the report. Do not include donors’ names.",
          "Spenden für eine Veranstaltung können als Sammelbetrag eingehen. Vergleichen Sie die Summe mit den einzelnen Spenden. Schreiben Sie ungeklärte Differenzen in den Bericht. Nennen Sie keine Namen der Spendenden."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Bir teslimatı iki araç paylaşabilir. Taşıma ücretini hangi belgeye göre böleceksiniz? Aynı yol için iki kez ücret almayın.",
          "Two vehicles may share one delivery. Which document do you use to split the transport charge? Do not charge for the same distance twice.",
          "Zwei Fahrzeuge können sich eine Lieferung teilen. Nach welchem Dokument teilen Sie die Transportkosten auf? Berechnen Sie dieselbe Strecke nicht doppelt."
        ]
      }
    ]
  },
  "focus_ads": {
    "question": [
      "Hangi satış reklam sayesinde oldu?",
      "Which sale happened because of advertising?",
      "Welcher Verkauf kam durch Werbung zustande?"
    ],
    "stages": [
      {
        "titles": [
          "Reklamı kim görecek?",
          "Who will see the ads?",
          "Wer sieht die Werbung?"
        ],
        "texts": [
          "Kampanyadan önce hangi müşterileri sayacağınızı belirleyin. Eski müşterileri ilk kez alışveriş yapanlardan ayırın.",
          "Decide which customers you will count before the campaign. Separate returning customers from first-time buyers.",
          "Legen Sie vor der Kampagne fest, welche Kunden Sie zählen. Trennen Sie frühere Kunden von Erstkäufern."
        ]
      },
      {
        "titles": [
          "İki grubu karşılaştırma",
          "Comparing two groups",
          "Zwei Gruppen vergleichen"
        ],
        "texts": [
          "Reklamı görmeyen benzer bir grup seçin. İki grupta fiyat, stok ve teslim koşulları aynı olmalı. Stok, satışa hazır ürün sayısıdır. Koşullar değişirse bunu yazın.",
          "Choose a similar group that does not see the ads. Prices, stock and delivery terms should be the same for both groups. If anything changes, write it down.",
          "Wählen Sie eine ähnliche Gruppe, die keine Werbung sieht. Preise, Bestand und Lieferbedingungen sollten in beiden Gruppen gleich sein. Notieren Sie, wenn sich etwas ändert."
        ]
      },
      {
        "titles": [
          "Sonucu sayma",
          "Counting the result",
          "Das Ergebnis zählen"
        ],
        "texts": [
          "İade süresi bitince geriye kalan siparişleri sayın. Bazı müşteriler sonra alacağı ürünü kampanya için erken almış olabilir. Bunu görmek için sonraki dönemi de izleyin.",
          "Count the orders that remain after the returns period ends. Some customers may have bought early because of the campaign. Watch the next period too, so that you can see this.",
          "Zählen Sie nach Ende der Rückgabefrist die verbliebenen Bestellungen. Manche Kunden haben wegen der Kampagne vielleicht nur früher gekauft. Beobachten Sie deshalb auch den folgenden Zeitraum."
        ]
      }
    ],
    "capital": [
      "Reklam yeri, reklamın hazırlanması ve indirim ayrı giderlerdir. Üçünü ayrı yazın. Ek satış gelirinden ürün ve teslimat giderini çıkarın. Kalan para reklam bütçesini karşılıyor mu?",
      "Ad space, making the ads and discounts are separate costs. Record all three separately. Take product and delivery costs away from the extra sales income. Does the money left cover the advertising budget?",
      "Werbeplatz, Gestaltung und Rabatte sind verschiedene Kosten. Notieren Sie alle drei getrennt. Ziehen Sie vom zusätzlichen Umsatz Waren- und Lieferkosten ab. Deckt der Rest das Werbebudget?"
    ],
    "risk": [
      "Birkaç reklam sitesi aynı siparişi kendi başarısı sayabilir. Her siparişi bir kez sayın. Hangi reklamın etkili olduğu anlaşılmıyorsa raporda “belirsiz” yazın.",
      "Several advertising sites may claim the same order as their own success. Count each order once. If it is unclear which ad worked, write “unclear” in the report.",
      "Mehrere Werbeseiten können dieselbe Bestellung als eigenen Erfolg zählen. Zählen Sie jede Bestellung einmal. Ist unklar, welche Anzeige gewirkt hat, schreiben Sie „unklar“ in den Bericht."
    ],
    "applications": [
      {
        "sector": "industry_retail",
        "scenario": [
          "Bir ürüne indirim yapıyorsunuz. Müşteriler bu ürün için başka bir üründen vazgeçmiş olabilir. Ürün grubunun ve bütün mağazanın satışına birlikte bakın.",
          "You discount one product. Customers may have given up another product to buy it. Look at sales for the product group and for the whole shop together.",
          "Sie geben auf einen Artikel Rabatt. Vielleicht haben Kunden dafür auf einen anderen verzichtet. Sehen Sie sich den Umsatz der Warengruppe und des ganzen Ladens zusammen an."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Bir kurs için reklam yapılıyor. Bazı kişiler yalnız bilgi formu doldurur. Bazıları ilk derse gelir. İki grubu ayrı sayın.",
          "A course is advertised. Some people only fill in an enquiry form. Others come to the first class. Count the two groups separately.",
          "Für einen Kurs wird geworben. Manche füllen nur ein Anfrageformular aus. Andere kommen zur ersten Stunde. Zählen Sie beide Gruppen getrennt."
        ]
      },
      {
        "sector": "industry_nonprofit",
        "scenario": [
          "Bir dernek gönüllü arıyor. Başvuranların sayısını, ilk görevini bitirenlerin sayısıyla karşılaştırın. Uygun vardiya bulamayanları ayrı yazın.",
          "A charity is looking for volunteers. Compare the number of sign-ups with the number who finish their first task. List people who found no suitable shift separately.",
          "Ein Verein sucht Freiwillige. Vergleichen Sie die Zahl der Anmeldungen mit der Zahl abgeschlossener erster Einsätze. Notieren Sie getrennt, wer keine passende Schicht fand."
        ]
      }
    ]
  },
  "focus_defence": {
    "question": [
      "Uzun süreli destek neleri kapsıyor?",
      "What does long-term support cover?",
      "Was umfasst langfristige Unterstützung?"
    ],
    "stages": [
      {
        "titles": [
          "Belgeler",
          "Documents",
          "Unterlagen"
        ],
        "texts": [
          "Herkese açık alım belgelerine bakın. Hangi ürün sürümü yazıyor? Farklı sürümlerin adı aynı olabilir. Her sürüm için verilen sözleri ayrı yazın.",
          "Look at the public purchasing documents. Which product version do they name? Different versions may share a name. Write down what is promised for each version separately.",
          "Sehen Sie sich die öffentlichen Beschaffungsunterlagen an. Welche Produktversion steht dort? Verschiedene Versionen können gleich heißen. Notieren Sie die Zusagen für jede Version getrennt."
        ]
      },
      {
        "titles": [
          "Eğitim",
          "Training",
          "Schulung"
        ],
        "texts": [
          "Teklifte ilk eğitimi ve sonraki tekrar eğitimini ayırın. Yeni çalışan gelince ders belgelerini kim yeniler?",
          "Separate the first course from later refresher courses in the offer. Who updates the course documents when new staff join?",
          "Trennen Sie im Angebot die erste Schulung von späteren Auffrischungen. Wer aktualisiert die Unterlagen, wenn neue Beschäftigte kommen?"
        ]
      },
      {
        "titles": [
          "Destek takvimi",
          "Support schedule",
          "Zeitplan der Unterstützung"
        ],
        "texts": [
          "Herkese açık bir destek takvimi seçin. Desteğin hangi koşulla başladığına ve bittiğine bakın. Süreyi uzatma hakkı kesin sipariş değildir. İkisini ayrı yazın.",
          "Choose a public support schedule. Look at the conditions for when support starts and ends. An option to extend is not a confirmed order. Record the two separately.",
          "Wählen Sie einen öffentlichen Zeitplan. Sehen Sie nach, unter welchen Bedingungen die Unterstützung beginnt und endet. Eine Verlängerungsoption ist kein fester Auftrag. Notieren Sie beides getrennt."
        ]
      }
    ],
    "capital": [
      "Teslimattan önce belge hazırlamak para ister. Teslimattan sonra eğitim vermek de para ister. Bu iki gideri ayrı yazın. Sözleşme uzamazsa hangi destek giderleri sürer?",
      "Preparing documents before delivery costs money. So does training after delivery. Record these two costs separately. Which support costs continue if the contract is not extended?",
      "Unterlagen vor der Lieferung zu erstellen kostet Geld. Schulungen nach der Lieferung kosten ebenfalls Geld. Notieren Sie beides getrennt. Welche Kosten laufen weiter, wenn der Vertrag nicht verlängert wird?"
    ],
    "risk": [
      "İhale, kurumun alım için teklif toplamasıdır. İhalede açıklanan en yüksek tutar kesin gelir değildir. Kurum daha az ürün alabilir. Alım miktarı açıklanmadıysa bu tutarla gelir tahmini yapmayın.",
      "A tender is when a public body collects offers for a purchase. The maximum amount published is not certain income. The body may buy less. If the quantity has not been published, do not use this amount to estimate income.",
      "Bei einer Ausschreibung sammelt eine Behörde Angebote für einen Kauf. Der veröffentlichte Höchstbetrag ist keine sichere Einnahme. Die Behörde kann weniger kaufen. Ist die Menge nicht bekannt, schätzen Sie Einnahmen nicht nach diesem Betrag."
    ],
    "applications": [
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir üreticinin herkese açık servis listesine bakın. Eski ürünlerin desteği hangi tarihte bitiyor? Bu tarihleri teklifle karşılaştırın.",
          "Look at a manufacturer’s public service list. On which dates does support for older products end? Compare these dates with the offer.",
          "Sehen Sie sich die öffentliche Serviceliste eines Herstellers an. Wann endet die Unterstützung älterer Produkte? Vergleichen Sie diese Termine mit dem Angebot."
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Bir eğitim kurumu herkese açık ders belgelerini yeniliyor. Bazı kişiler eski belgelerle eğitim aldı. Kurum bu kişilere hangi değişiklikleri haber vereceğini belirleyebilir.",
          "A training provider updates its public course documents. Some people trained with the old ones. The provider can decide which changes to tell them about.",
          "Ein Bildungsanbieter aktualisiert seine öffentlichen Unterlagen. Manche haben mit den alten gelernt. Der Anbieter kann festlegen, über welche Änderungen er sie informiert."
        ]
      }
    ]
  },
  "focus_biotech": {
    "question": [
      "Bir araştırma sonucunun nereden geldiği bulunabiliyor mu?",
      "Can you find out where a research result came from?",
      "Lässt sich finden, woher ein Forschungsergebnis stammt?"
    ],
    "stages": [
      {
        "titles": [
          "Araştırmanın kaydı",
          "The study record",
          "Der Studieneintrag"
        ],
        "texts": [
          "Herkese açık bir araştırma seçin. Araştırma hangi soruyu soruyor? Hangi tarihte kayda geçti? Sonradan eklenen yorumları ayrı okuyun.",
          "Choose a public study. What question does it ask? On which date was it registered? Read comments added later separately.",
          "Wählen Sie eine öffentliche Studie. Welche Frage stellt sie? An welchem Tag wurde sie registriert? Lesen Sie spätere Kommentare getrennt."
        ]
      },
      {
        "titles": [
          "Sürümleri izleme",
          "Tracking versions",
          "Fassungen verfolgen"
        ],
        "texts": [
          "İlk rapor ile son yayın aynı konuları mı kapsıyor? İkisini karşılaştırın. Düzeltme yayımlandıysa hangi sürüm için olduğunu kontrol edin.",
          "Do the first report and the final publication cover the same points? Compare the two. If a correction was published, check which version it is for.",
          "Behandeln der erste Bericht und die letzte Veröffentlichung dieselben Punkte? Vergleichen Sie beide. Gibt es eine Korrektur, prüfen Sie, für welche Fassung sie gilt."
        ]
      },
      {
        "titles": [
          "Özetleri gruplama",
          "Grouping summaries",
          "Zusammenfassungen gruppieren"
        ],
        "texts": [
          "Aynı araştırmanın birkaç özeti olabilir. Hepsini tek kaynak altında toplayın. Başka bir ekibin bu araştırmayı değerlendirip değerlendirmediğini de yazın.",
          "One study may have several summaries. Put them all under one source. Note whether another team has assessed the study too.",
          "Zu einer Studie kann es mehrere Zusammenfassungen geben. Sammeln Sie alle unter einer Quelle. Notieren Sie auch, ob ein anderes Team die Studie bewertet hat."
        ]
      }
    ],
    "capital": [
      "Sonraki rapor için belge ve kontrol giderini ayrı yazın. Yayın gecikebilir. Bu sürede kayıtları açık tutmak ne kadar tutar?",
      "Record document costs and checking costs for the next report separately. Publication may be delayed. How much does it cost to keep the records available during that time?",
      "Notieren Sie Dokument- und Prüfkosten für den nächsten Bericht getrennt. Die Veröffentlichung kann sich verzögern. Was kostet es, die Einträge in dieser Zeit zugänglich zu halten?"
    ],
    "risk": [
      "Birkaç yazı aynı araştırmayı anlatabilir. Bu yazılar birden çok kanıt sayılmaz. Yazıları değil, ayrı araştırmaları sayın.",
      "Several articles may describe the same study. They do not count as several pieces of evidence. Count separate studies instead of articles.",
      "Mehrere Artikel können dieselbe Studie beschreiben. Sie zählen nicht als mehrere Belege. Zählen Sie getrennte Studien statt Artikel."
    ],
    "applications": [
      {
        "sector": "industry_health",
        "scenario": [
          "Klinik kütüphanesindeki bir yayın düzeltildi. Eski yayına giden bağlantıları bulun. Okur, güncel yayına hangi kayıttan ulaşıyor?",
          "An article in a clinic library has been corrected. Find the links that still lead to the old version. Which entry takes readers to the current one?",
          "Ein Artikel in einer Klinikbibliothek wurde korrigiert. Finden Sie Links, die noch zur alten Fassung führen. Über welchen Eintrag gelangt man zur aktuellen?"
        ]
      },
      {
        "sector": "industry_education",
        "scenario": [
          "Öğrenciler bir araştırmanın özetini asıl yazıyla karşılaştırabilir. Asıl yazı, sonucun nerede geçerli olmadığını söyleyebilir. Özette bu yoksa ders notuna ekleyin.",
          "Students can compare the summary of a study with the original article. The original may say where the result does not apply. If the summary leaves this out, add it to the course notes.",
          "Lernende können die Zusammenfassung einer Studie mit dem Originalartikel vergleichen. Das Original nennt vielleicht Grenzen des Ergebnisses. Fehlen sie in der Zusammenfassung, ergänzen Sie die Kursnotizen."
        ]
      }
    ]
  },
  "focus_space": {
    "question": [
      "Uydu görüntüsü karar gününe yetişiyor mu?",
      "Does the satellite image arrive in time for the decision?",
      "Kommt das Satellitenbild rechtzeitig zur Entscheidung?"
    ],
    "stages": [
      {
        "titles": [
          "Görüntü alma",
          "Taking the image",
          "Das Bild aufnehmen"
        ],
        "texts": [
          "Uydu bölgenin üstünden geçebilir ama net görüntü alamayabilir. Geçiş gününü ve net görüntü gününü ayrı yazın. İstediğiniz alanın ne kadarı net görünüyor?",
          "A satellite may pass over the region without getting a clear image. Record the day of the pass and the day of the clear image separately. How much of the area you asked for is clear?",
          "Ein Satellit kann eine Region überfliegen, ohne ein klares Bild zu erhalten. Notieren Sie Überflugtag und Tag des klaren Bildes getrennt. Wie viel der gewünschten Fläche ist klar zu sehen?"
        ]
      },
      {
        "titles": [
          "Görüntüyü yere indirme",
          "Bringing the image to the ground",
          "Das Bild zur Erde übertragen"
        ],
        "texts": [
          "Yer istasyonu, uydudan gelen görüntüyü alan merkezdir. Görüntü aktarılmak için sıra bekleyebilir. Sonra düzeltilmesi de zaman alır. İki süreyi ayrı ölçün. Bekleyen işler yeni siparişi geciktiriyor mu?",
          "A ground station receives images from the satellite. An image may have to wait its turn to be sent. Correcting it afterwards takes time too. Measure the two times separately. Do waiting jobs delay a new order?",
          "Eine Bodenstation empfängt die Bilder des Satelliten. Ein Bild muss vielleicht auf die Übertragung warten. Auch die Korrektur danach kostet Zeit. Messen Sie beide Zeiten getrennt. Verzögern wartende Aufgaben einen neuen Auftrag?"
        ]
      },
      {
        "titles": [
          "Haritayı yenileme",
          "Updating the map",
          "Die Karte aktualisieren"
        ],
        "texts": [
          "Eski ve yeni görüntünün tarihini ve sınırını karşılaştırın. Kullanım iznine de bakın. Değişen yerleri haritada işaretleyin. Karşılaştırılamayan yerleri de belirtin.",
          "Compare the dates and boundaries of the old and new images. Look at the usage rights too. Mark the places that have changed on the map. Show places that cannot be compared as well.",
          "Vergleichen Sie Datum und Grenzen des alten und neuen Bildes. Prüfen Sie auch die Nutzungsrechte. Markieren Sie Veränderungen auf der Karte. Kennzeichnen Sie auch Stellen, die sich nicht vergleichen lassen."
        ]
      }
    ],
    "capital": [
      "Hazır bir eski görüntü alabilir ya da yeni çekim isteyebilirsiniz. İki fiyatı karşılaştırın. Düzenli alımda yalnız zamanında gelen ve işe yarayan alanı sayın. Toplam fiyatı bu alana bölün.",
      "You can buy an existing image or order a new one. Compare the two prices. For regular orders, count only areas that are usable and arrive on time. Divide the total price by this area.",
      "Sie können ein vorhandenes Bild kaufen oder ein neues bestellen. Vergleichen Sie beide Preise. Zählen Sie bei regelmäßigem Kauf nur nutzbare und pünktlich gelieferte Flächen. Teilen Sie den Gesamtpreis durch diese Fläche."
    ],
    "risk": [
      "Uydu daha sık görüntü alabilir. Harita yine aynı sıklıkta yenilenmeyebilir. Çünkü müşterinin görüntüyü kontrol edip kabul etmesi gerekir. Bu sırada hangi işler bekledi?",
      "A satellite may take images more often. The map may still not be updated as often. This is because the customer has to check and accept each image. Which jobs had to wait during this time?",
      "Ein Satellit kann öfter Bilder aufnehmen. Die Karte wird trotzdem vielleicht nicht so oft aktualisiert. Denn der Kunde muss das Bild erst prüfen und abnehmen. Welche Aufgaben mussten so lange warten?"
    ],
    "applications": [
      {
        "sector": "industry_construction",
        "scenario": [
          "Bir inşaatın her ay uydu görüntüsü alınıyor. Görüntünün tarihini şantiye raporunun tarihiyle karşılaştırın. Görüntüde seçilemeyen işleri başka yolla kontrol edin.",
          "A building site is imaged by satellite every month. Compare the image date with the date of the site report. Check work that cannot be seen in the image in another way.",
          "Eine Baustelle wird jeden Monat per Satellit aufgenommen. Vergleichen Sie das Bilddatum mit dem Datum des Baustellenberichts. Prüfen Sie nicht erkennbare Arbeiten auf anderem Weg."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bir şirketin çok sayıda arazisi var. İki haritada arazi sınırları aynı mı? Sınır farklıysa alanın büyüyüp küçüldüğünü doğru göremezsiniz.",
          "A company owns many plots of land. Are the boundaries the same on both maps? If they differ, you cannot tell correctly whether the area has grown or shrunk.",
          "Ein Unternehmen besitzt viele Grundstücke. Sind die Grenzen auf beiden Karten gleich? Sonst können Sie Größenänderungen nicht richtig erkennen."
        ]
      },
      {
        "sector": "industry_logistics",
        "scenario": [
          "Bir deponun yakınındaki yol değişiyor. Bu değişiklik haritada hangi gün göründü? Yeni teslimat planı hazırlanırken hangi harita vardı?",
          "A road near a warehouse changes. On which day did the change appear on the map? Which map was available when the new delivery plan was made?",
          "Eine Straße in der Nähe eines Lagers ändert sich. An welchem Tag war das auf der Karte zu sehen? Welche Karte lag bei der neuen Lieferplanung vor?"
        ]
      }
    ]
  },
  "focus_mobility": {
    "question": [
      "Planlanan seferlerin kaçı tamamlanıyor?",
      "How many of the planned trips are completed?",
      "Wie viele geplante Fahrten kommen ans Ziel?"
    ],
    "stages": [
      {
        "titles": [
          "Yolu belirleme",
          "Setting the route",
          "Die Strecke festlegen"
        ],
        "texts": [
          "Durakları ve hizmet saatlerini yazın. Servisin çalışmayacağı koşulları da yazın. En çok yolcu hangi durakta ve saatte var?",
          "Write down the stops and the service hours. Write down when the service will not run too. At which stop and time are there most passengers?",
          "Notieren Sie Halte und Betriebszeiten. Notieren Sie auch, unter welchen Bedingungen der Dienst nicht fährt. An welchem Halt und zu welcher Zeit gibt es die meisten Fahrgäste?"
        ]
      },
      {
        "titles": [
          "Araçları planlama",
          "Planning the vehicles",
          "Die Fahrzeuge planen"
        ],
        "texts": [
          "Araçların bakım, şarj ve temizlik saatleri de vardır. Bu saatleri sefer çizelgesine ekleyin. En yoğun saatte kaç araç hazır?",
          "Vehicles also need time for maintenance, charging and cleaning. Add these hours to the timetable. How many vehicles are ready at the busiest time?",
          "Fahrzeuge brauchen auch Zeit für Wartung, Laden und Reinigung. Tragen Sie diese Zeiten in den Fahrplan ein. Wie viele Fahrzeuge sind zur stärksten Zeit bereit?"
        ]
      },
      {
        "titles": [
          "Seferleri kaydetme",
          "Recording the trips",
          "Die Fahrten erfassen"
        ],
        "texts": [
          "Yarım kalan ve iptal edilen seferleri ayrı yazın. Yedek araçla biten seferleri de ayırın. Yolcunun ne kadar beklediğini ekleyin.",
          "Record unfinished trips and cancelled trips separately. Keep trips completed by a backup vehicle apart too. Add how long passengers waited.",
          "Notieren Sie abgebrochene und ausgefallene Fahrten getrennt. Trennen Sie auch Fahrten, die ein Ersatzfahrzeug beendet hat. Ergänzen Sie, wie lange Fahrgäste gewartet haben."
        ]
      }
    ],
    "capital": [
      "Araç satın alabilir ya da servis hizmeti alabilirsiniz. İki yolda da yedek araç ve çalışan giderini hesaba katın. Boş dönüş saatlerini yolcu taşınan saatlerden ayırın.",
      "You can buy vehicles or pay for a shuttle service. Include backup vehicles and staff in both calculations. Separate empty return trips from hours with passengers.",
      "Sie können Fahrzeuge kaufen oder einen Fahrdienst beauftragen. Rechnen Sie in beiden Fällen Ersatzfahrzeuge und Personal ein. Trennen Sie leere Rückfahrten von Stunden mit Fahrgästen."
    ],
    "risk": [
      "Düz bir yolda iyi çalışan servis, başka bir yolda aynı sonucu vermeyebilir. Yeni yolda hangi koşulları yeniden denemek gerekir? Bunları baştan yazın.",
      "A shuttle that works well on a flat route may not do as well on another. Which conditions need testing again on a new route? Write them down at the start.",
      "Ein Fahrdienst, der auf flacher Strecke gut läuft, erreicht anderswo vielleicht nicht dasselbe. Welche Bedingungen muss man auf einer neuen Strecke erneut testen? Notieren Sie das vorab."
    ],
    "applications": [
      {
        "sector": "industry_logistics",
        "scenario": [
          "İki depo arasında servis çalışıyor. Servis saatini vardiyanın başlama saatiyle karşılaştırın. Erken gelen boş araçları sayın. Zamanında gelen dolu araçları ayrı sayın.",
          "A shuttle runs between two warehouses. Compare its timetable with the start of the shift. Count empty vehicles that come early. Count full vehicles that come on time separately.",
          "Zwischen zwei Lagern fährt ein Pendeldienst. Vergleichen Sie seine Zeiten mit dem Schichtbeginn. Zählen Sie leere Fahrzeuge, die zu früh kommen. Zählen Sie pünktliche volle Fahrzeuge getrennt."
        ]
      },
      {
        "sector": "industry_property",
        "scenario": [
          "Bir iş merkezinin otopark servisi hangi saatlerde doluyor? Çalışanların gerçek çıkış saatlerini servis saatleriyle karşılaştırın.",
          "At what times is an office centre’s car park shuttle full? Compare when people really leave with the shuttle timetable.",
          "Zu welchen Zeiten ist der Parkplatzdienst eines Bürozentrums voll? Vergleichen Sie die tatsächlichen Abfahrtszeiten mit dem Fahrplan."
        ]
      },
      {
        "sector": "industry_health",
        "scenario": [
          "Hastanenin binaları arasında servis çalışıyor. Her duraktaki bekleme süresini ölçün. Yoğun saatleri bulun. Bunun için hastaların randevu bilgisini kullanmayın.",
          "A shuttle runs between a hospital’s buildings. Measure the waiting time at each stop. Find the busy hours. Do not use patients’ appointment details for this.",
          "Zwischen den Gebäuden eines Krankenhauses fährt ein Pendeldienst. Messen Sie die Wartezeit an jedem Halt. Ermitteln Sie die Stoßzeiten. Verwenden Sie dafür keine Termindaten von Patienten."
        ]
      }
    ]
  },
  "focus_quantum": {
    "question": [
      "Öğrenci alıştırmayı ders bitmeden bitirebiliyor mu?",
      "Can students finish the exercise before class ends?",
      "Werden Lernende vor Unterrichtsende mit der Übung fertig?"
    ],
    "stages": [
      {
        "titles": [
          "Önce normal bilgisayarda deneme",
          "Trying it on an ordinary computer first",
          "Zuerst am normalen Computer testen"
        ],
        "texts": [
          "Normal bir bilgisayar, kuantum bilgisayarını taklit edebilir. Bu işe benzetim denir. Alıştırmayı önce böyle çalıştırın. Ne kadar sürdüğünü yazın. Sonra iki süreyi karşılaştırın.",
          "An ordinary computer can imitate a quantum computer. This is called simulation. Run the exercise this way first. Write down how long it takes. Then compare the two times.",
          "Ein normaler Computer kann einen Quantencomputer nachahmen. Das nennt man Simulation. Führen Sie die Übung zuerst so aus. Notieren Sie die Dauer. Vergleichen Sie danach beide Zeiten."
        ]
      },
      {
        "titles": [
          "Uzaktan kullanma",
          "Using it from a distance",
          "Aus der Ferne nutzen"
        ],
        "texts": [
          "Öğrenci işi internetten gönderir. İş hemen başlamayabilir. Gönderme ile başlama arasındaki süreyi ölçün. Ayrılan süre biterse öğrenci işe nereden devam eder?",
          "The student sends the job over the internet. It may not start straight away. Measure the time between sending and starting. If the booked time runs out, where does the student carry on?",
          "Die Aufgabe wird über das Internet gesendet. Sie startet vielleicht nicht sofort. Messen Sie die Zeit zwischen Senden und Start. Wo geht es weiter, wenn die gebuchte Zeit endet?"
        ]
      },
      {
        "titles": [
          "Sonucu değerlendirme",
          "Judging the result",
          "Das Ergebnis bewerten"
        ],
        "texts": [
          "Öğrenci bu alıştırmada ne öğrenmeli? Hangi sonuç yeterli sayılır? Bunları dersten önce yazın. Alıştırma yeniden yapılırsa bekleme ve değerlendirme süresini ekleyin.",
          "What should students learn from this exercise? Which result is good enough? Write this down before class. If the exercise is repeated, add the time for waiting and judging.",
          "Was sollen Lernende bei dieser Übung lernen? Welches Ergebnis reicht aus? Notieren Sie das vor dem Unterricht. Wird die Übung wiederholt, rechnen Sie Warte- und Bewertungszeit hinzu."
        ]
      }
    ],
    "capital": [
      "Okul kendi donanımını kurabilir ya da saatlik kullanım satın alabilir. İki yolu karşılaştırın. Üç gideri ayrı yazın. Bunlar dönem arasındaki boş süre, öğretmenin hazırlığı ve teknik destektir.",
      "A school can set up its own equipment or buy access by the hour. Compare the two. Record three costs separately. They are idle time between terms, teacher preparation and technical support.",
      "Eine Schule kann eigene Geräte aufbauen oder Nutzung stundenweise kaufen. Vergleichen Sie beides. Notieren Sie drei Kosten getrennt. Das sind Leerzeiten zwischen den Semestern, Vorbereitung und technische Hilfe."
    ],
    "risk": [
      "Bir dersin zamanında bitmesi, bu bilgisayarın iş hayatında daha iyi olduğunu göstermez. Eğitimdeki sonucu ve şirketler için söylenenleri ayrı inceleyin.",
      "A lesson that ends on time does not show that this computer is better for business. Look at results in teaching and claims made for companies separately.",
      "Eine pünktlich beendete Stunde zeigt nicht, dass dieser Computer für Unternehmen besser ist. Prüfen Sie Unterrichtsergebnisse und Aussagen für Unternehmen getrennt."
    ],
    "applications": [
      {
        "sector": "industry_education",
        "scenario": [
          "Okul laboratuvar dersi için bilgisayar saati ayırıyor. Hangi gruplar alıştırmayı bu sürede bitirdi? Dersten sonra biten alıştırmaları ayrı yazın.",
          "A school books computer time for a lab class. Which groups finished the exercise in this time? Record exercises finished after class separately.",
          "Eine Schule bucht Computerzeit für eine Laborstunde. Welche Gruppen wurden in dieser Zeit fertig? Notieren Sie später beendete Übungen getrennt."
        ]
      },
      {
        "sector": "industry_manufacturing",
        "scenario": [
          "Bir üreticinin araştırma ekibi eğitim bütçesi hazırlıyor. Ekip kuantum bilgisayarını dışarıdan kiralayabilir. Ekip kendi bilgisayarında benzetimle de çalışabilir. İki yolun giderini karşılaştırın.",
          "A manufacturer’s research team plans its training budget. The team could rent time on a quantum computer. It could also use simulation on its own computers. Compare the cost of both.",
          "Das Forschungsteam eines Herstellers plant sein Schulungsbudget. Es kann Zeit auf einem Quantencomputer mieten. Es kann auch auf eigenen Computern simulieren. Vergleichen Sie die Kosten beider Wege."
        ]
      }
    ]
  },
  "industry_construction": {
    "question": [
      "Proje değişince ek gider hangi işte çıkıyor?",
      "When a design changes, which work costs more?",
      "Welche Arbeit wird teurer, wenn sich der Plan ändert?"
    ],
    "stages": [
      {
        "titles": [
          "İş listesi",
          "The work list",
          "Die Arbeitsliste"
        ],
        "texts": [
          "Keşif listesi, yapılacak işleri ve miktarları gösterir. Çizim değişince eski ve yeni miktarı yan yana yazın. Malzemeyi üçe ayırın. Bir bölümü depodadır. Bir bölümü sipariş edilmiştir. Kalanı henüz alınmamıştır.",
          "The estimate lists the work to be done and the quantities. When the drawing changes, write old and new quantities side by side. Sort materials into three groups. Some are in storage. Some are on order. The rest have not been bought yet.",
          "Das Leistungsverzeichnis nennt die Arbeiten und Mengen. Ändert sich die Zeichnung, schreiben Sie alte und neue Menge nebeneinander. Teilen Sie das Material in drei Gruppen. Ein Teil liegt im Lager. Ein Teil ist bestellt. Der Rest ist noch nicht gekauft."
        ]
      },
      {
        "titles": [
          "Atölye",
          "Workshop",
          "Werkstatt"
        ],
        "texts": [
          "Kesilmiş parçalar başka bir katta kullanılabilir mi? Buna atölye sorumlusu karar verir. Sorumlu, taşıma ve depolama giderini de hesaplar. Parçanın uyduğu kesinleşmeden yeni siparişi azaltmayın.",
          "Can parts that are already cut be used on another floor? The workshop supervisor decides this. The supervisor also works out transport and storage costs. Do not reduce the new order until you know the part fits.",
          "Passen schon geschnittene Teile in eine andere Etage? Das entscheidet die Werkstattleitung. Sie berechnet auch Transport- und Lagerkosten. Verringern Sie die neue Bestellung erst, wenn das Teil sicher passt."
        ]
      },
      {
        "titles": [
          "Ödeme isteme",
          "Asking for payment",
          "Zahlung anfordern"
        ],
        "texts": [
          "Hakediş, biten iş için istenen paradır. Saha ekibi biten işi ölçer. Ekip bu miktarı onaylanmış son çizimle karşılaştırır. Onay bekleyen ek işler ayrı yazılır. Böylece şimdi ödenecek miktar görülür.",
          "A payment claim asks for money for finished work. The site team measures what is finished. The team compares it with the latest approved drawing. Extra work awaiting approval is listed separately. This shows how much can be paid now.",
          "Eine Abschlagsrechnung fordert Geld für fertige Arbeit. Das Baustellenteam misst, was fertig ist. Es vergleicht die Menge mit der letzten freigegebenen Zeichnung. Zusatzarbeit ohne Freigabe steht getrennt. So sieht man, was jetzt bezahlt werden kann."
        ]
      }
    ],
    "capital": [
      "Ek işin onayı gelmeden malzemenin parasını ödeyebilirsiniz. Her hafta ne kadar para gerektiğini yazın. Malzemeyi erken almak teslim gününü koruyabilir. Proje yeniden değişirse malzeme elinizde kalabilir. O zaman kaç para kaybedersiniz?",
      "You may pay for materials before the extra work is approved. Write down how much money you need each week. Buying early may protect the handover date. If the design changes again, you may be left with unused materials. How much money would you then lose?",
      "Vielleicht bezahlen Sie Material, bevor die Zusatzarbeit freigegeben ist. Notieren Sie, wie viel Geld Sie jede Woche brauchen. Früher Kauf kann den Übergabetermin sichern. Ändert sich der Plan noch einmal, bleibt Material vielleicht übrig. Wie viel Geld verlieren Sie dann?"
    ],
    "risk": [
      "Yeni çizimi göndermek yetmez. Atölye eski çizimi kullanmaya devam edebilir. Değişiklikten sonraki ilk işte hangi ölçünün kullanıldığına bakın. Hata hangi aşamada bulunduysa düzeltme giderini oraya yazın.",
      "Sending out the new drawing is not enough. The workshop may go on using the old one. Look at which measurements were used for the first job after the change. Record the cost of a correction at the stage where the error was found.",
      "Die neue Zeichnung zu verschicken reicht nicht. Die Werkstatt nutzt vielleicht weiter die alte. Prüfen Sie, welche Maße beim ersten Auftrag nach der Änderung galten. Notieren Sie Korrekturkosten bei dem Schritt, in dem der Fehler auffiel."
    ],
    "applications": []
  },
  "industry_education": {
    "question": [
      "Kayıt olanların kaçı gerçekten derse geliyor?",
      "How many people who sign up really come to class?",
      "Wie viele Angemeldete kommen wirklich zum Unterricht?"
    ],
    "stages": [
      {
        "titles": [
          "Yer ayırma",
          "Booking a place",
          "Platz reservieren"
        ],
        "texts": [
          "Bir kişi birkaç ders saati seçebilir. Bu yüzden seçimleri ve kişileri ayrı sayın. Bekleyen kişiye başka bir saat önerebilirsiniz. Ona ilk seçimini korumak isteyip istemediğini de sorun.",
          "One person may choose several class times. So count choices and people separately. You may offer someone on the waiting list another time. Ask whether they want to keep their first choice too.",
          "Eine Person kann mehrere Zeiten wählen. Zählen Sie deshalb Wünsche und Personen getrennt. Sie können Wartenden eine andere Zeit anbieten. Fragen Sie auch, ob der erste Wunsch bestehen bleiben soll."
        ]
      },
      {
        "titles": [
          "Yeni grup açma",
          "Opening a new group",
          "Eine neue Gruppe eröffnen"
        ],
        "texts": [
          "Öğretmen, sınıf ve malzeme aynı saatte hazır mı? Yeni grup açmak kaç gün sürer? Bunu kayıtlar kapanmadan belirleyin. Grup açılamazsa kişinin hangi seçeneği istediğini yazın.",
          "Are the teacher, the room and the materials ready at the same time? How many days does it take to open a new group? Find out before sign-up closes. If the group cannot open, note which option each person wants.",
          "Sind Lehrkraft, Raum und Material zur selben Zeit bereit? Wie viele Tage dauert es, eine neue Gruppe zu eröffnen? Klären Sie das vor Anmeldeschluss. Kommt die Gruppe nicht zustande, notieren Sie den Wunsch jeder Person."
        ]
      },
      {
        "titles": [
          "Derse gelenler",
          "Who comes to class",
          "Wer zum Unterricht kommt"
        ],
        "texts": [
          "İlk derse gelenleri, geleceğini söyleyenlerle karşılaştırın. Ders saati değişen kişileri ayrı inceleyin. İkinci derste hâlâ boş yer olabilir. Yeni öğrenci en geç ne zaman katılabilir? Bunu öğretmenle belirleyin.",
          "Compare those who came to the first class with those who said they would. Look at people whose class time changed separately. There may still be empty places at the second class. What is the latest date for a new learner to join? Agree this with the teacher.",
          "Vergleichen Sie die Anwesenden der ersten Stunde mit den Zusagen. Betrachten Sie Personen mit geänderter Zeit getrennt. In der zweiten Stunde gibt es vielleicht noch freie Plätze. Bis wann kann jemand neu einsteigen? Legen Sie das mit der Lehrkraft fest."
        ]
      }
    ],
    "capital": [
      "Yeni sınıfın giderini ikiye ayırın. Bazı malzemeyi bütün sınıf kullanır. Bazı malzeme her kişi için ayrı alınır. Öğretmenin hazırlık süresini de ekleyin. Sonra iki yolu karşılaştırın. Boş yeri doldurmak mı, ikinci sınıfı açmak mı daha az para ister?",
      "Split the cost of a new class into two. Some materials are shared by the whole class. Others are bought for each person. Add the teacher’s preparation time too. Then compare two options. Does filling an empty place or opening a second class need less money?",
      "Teilen Sie die Kosten einer neuen Klasse in zwei Gruppen. Manches Material nutzt die ganze Klasse. Anderes wird für jede Person gekauft. Rechnen Sie auch die Vorbereitungszeit ein. Vergleichen Sie dann zwei Wege. Kostet ein nachbesetzter Platz oder eine zweite Klasse weniger?"
    ],
    "risk": [
      "Daha çok öğrenci almak her zaman iyi sonuç vermez. Öğretmen her öğrenciye daha az zaman ayırabilir. İki grubu karşılaştırın. Derse gelenlere, biten ödevlere ve yanıt bekleyen sorulara birlikte bakın.",
      "Taking more learners does not always work out well. The teacher may have less time for each of them. Compare two groups. Look at attendance, finished assignments and unanswered questions together.",
      "Mehr Lernende sind nicht immer besser. Die Lehrkraft hat vielleicht weniger Zeit für jede Person. Vergleichen Sie zwei Gruppen. Betrachten Sie Anwesenheit, fertige Aufgaben und offene Fragen gemeinsam."
    ],
    "applications": []
  },
  "industry_health": {
    "question": [
      "Randevu değişikliği ne zaman kesinleşir?",
      "When is an appointment change final?",
      "Wann steht eine Terminänderung fest?"
    ],
    "stages": [
      {
        "titles": [
          "Uygun oda bulma",
          "Finding a suitable room",
          "Einen passenden Raum finden"
        ],
        "texts": [
          "Bir oda kapanınca danışma ekibi hangi randevuların etkilendiğini bulur. Aynı saatte başka bir oda boş olabilir. Boş oda her iş için uygun olmayabilir. Odanın uygun olduğunu yetkili ekip doğrular.",
          "When a room closes, reception finds out which appointments are affected. Another room may be free at the same time. A free room may not suit every purpose. The responsible team confirms whether it is suitable.",
          "Wird ein Raum geschlossen, ermittelt der Empfang die betroffenen Termine. Ein anderer Raum ist vielleicht zur selben Zeit frei. Ein freier Raum passt nicht für jeden Zweck. Das zuständige Team bestätigt, ob er geeignet ist."
        ]
      },
      {
        "titles": [
          "Saat önerme",
          "Offering a time",
          "Eine Zeit anbieten"
        ],
        "texts": [
          "Önerilen saat henüz kesin randevu değildir. Danışma ekibi ikisini ayrı işaretler. Başka bir görevli aynı saati önermeden bunu görmeli. Aynı saat iki kişiye önerildiyse uyarı gösterin. İki kaydı birleştirmeyin.",
          "An offered time is not yet a confirmed appointment. Reception marks the two differently. Another member of staff should see this before offering the same time. Show a warning if one time has been offered to two people. Do not merge the two records.",
          "Eine angebotene Zeit ist noch kein fester Termin. Der Empfang kennzeichnet beides unterschiedlich. Andere sollten das sehen, bevor sie dieselbe Zeit anbieten. Zeigen Sie eine Warnung, wenn zwei Personen dieselbe Zeit angeboten bekamen. Führen Sie die beiden Einträge nicht zusammen."
        ]
      },
      {
        "titles": [
          "Vardiyayı devretme",
          "Handing over the shift",
          "Die Schicht übergeben"
        ],
        "texts": [
          "Vardiya bitince yanıt gelmeyen talepleri sayın. Her talep için sonraki arama saatini yazın. Hangi ekibin arayacağını da yazın. Ortak özete kişisel bilgi eklemeyin.",
          "At the end of the shift, count requests that have had no answer. Write down the next time to call for each one. Say which team will call too. Do not add personal details to the shared summary.",
          "Zählen Sie am Schichtende die Anfragen ohne Antwort. Notieren Sie für jede die nächste Anrufzeit. Schreiben Sie auch auf, welches Team anruft. Nehmen Sie keine persönlichen Angaben in die gemeinsame Übersicht auf."
        ]
      }
    ],
    "capital": [
      "Yalnız yazılım ücretini hesaplamayın. Eski kayıtları taşımak ve çalışanları eğitmek de para ister. Eski ve yeni sistem bir süre birlikte çalışabilir. Bu süreyi de ekleyin. Bir değişiklik için kaç arama yapıldığını sayın. Bu sayı ek çalışan gerekip gerekmediğini gösterebilir.",
      "Do not count only the software fee. Moving old records and training staff cost money too. The old and new systems may run together for a while. Add this period as well. Count how many calls one change takes. This number may show whether you need more staff.",
      "Rechnen Sie nicht nur die Softwaregebühr. Auch alte Daten zu übertragen und Personal zu schulen kostet Geld. Altes und neues System laufen vielleicht eine Zeit lang zusammen. Rechnen Sie auch diese Zeit ein. Zählen Sie die Anrufe je Änderung. Diese Zahl kann zeigen, ob Sie mehr Personal brauchen."
    ],
    "risk": [
      "Bir kayıt “iptal” görünebilir. Randevu aslında başka bir odada yapılmış olabilir. Eski ve yeni kayda aynı numarayı verin. Yanıt gelmeyen talebi iptal saymayın.",
      "A record may say “cancelled”. The appointment may in fact have taken place in another room. Give the old and new records the same number. Do not count an unanswered request as cancelled.",
      "Ein Eintrag kann „abgesagt“ lauten. Vielleicht fand der Termin aber in einem anderen Raum statt. Geben Sie altem und neuem Eintrag dieselbe Nummer. Zählen Sie eine unbeantwortete Anfrage nicht als Absage."
    ],
    "applications": []
  },
  "industry_logistics": {
    "question": [
      "Eksik koli yolun neresinde fark ediliyor?",
      "At what point does someone notice a missing parcel?",
      "An welcher Stelle fällt ein fehlendes Paket auf?"
    ],
    "stages": [
      {
        "titles": [
          "Yükleme",
          "Loading",
          "Beladen"
        ],
        "texts": [
          "Her kolinin hangi araca ve durağa gittiğini yazın. Araç son anda değişebilir. O zaman eski listenin hangi satırları geçersiz? Depoda bekleyen kolileri yoldaki kolilerden ayırın.",
          "Write down the vehicle and the stop for each parcel. The vehicle may change at the last minute. Which lines of the old list are then no longer valid? Separate parcels waiting at the depot from those on the road.",
          "Notieren Sie für jedes Paket Fahrzeug und Halt. Das Fahrzeug kann in letzter Minute wechseln. Welche Zeilen der alten Liste gelten dann nicht mehr? Trennen Sie Pakete im Lager von Paketen unterwegs."
        ]
      },
      {
        "titles": [
          "Araç değiştirme",
          "Changing vehicles",
          "Umladen"
        ],
        "texts": [
          "Koli bazen iki merkez arasında taşınır. Merkeze vardığı yazılı olabilir. Bu kayıt, kolinin ikinci araca yüklendiğini göstermez. Arada bekleyen kolileri listeleyin. Her biri için sonraki adımı yazın.",
          "A parcel is sometimes moved between two centres. The record may say that it has arrived. This does not show that it was loaded onto the second vehicle. List the parcels waiting in between. Write down the next step for each one.",
          "Ein Paket wird manchmal zwischen zwei Zentren transportiert. Der Eintrag zeigt vielleicht die Ankunft. Er zeigt nicht, dass es ins zweite Fahrzeug geladen wurde. Listen Sie dazwischen wartende Pakete auf. Notieren Sie für jedes den nächsten Schritt."
        ]
      },
      {
        "titles": [
          "Teslim",
          "Delivery",
          "Zustellung"
        ],
        "texts": [
          "Alıcı hangi kolileri aldığını doğrular. Eksik koli başka araçla gelebilir. Bu koliyi ilk siparişin kaydına ekleyin. İlk koli ne zaman geldi? Son koli ne zaman geldi? İki süreyi ayrı ölçün.",
          "The recipient confirms which parcels arrived. A missing parcel may come on another vehicle. Add it to the record of the original order. When did the first parcel arrive? When did the last one arrive? Measure the two times separately.",
          "Der Empfänger bestätigt, welche Pakete ankamen. Ein fehlendes Paket kommt vielleicht mit einem anderen Fahrzeug. Fügen Sie es dem Eintrag der ersten Bestellung hinzu. Wann kam das erste Paket? Wann kam das letzte? Messen Sie beide Zeiten getrennt."
        ]
      }
    ],
    "capital": [
      "Aynı adrese ikinci kez gitmek ne kadar tutar? Sürücünün süresini, ek yolu ve araçtaki yeri hesaplayın. Koli ertesi günkü sefere de eklenebilir. O zaman müşterinin kaç saat daha bekleyeceğini yazın.",
      "What does a second trip to the same address cost? Work out the driver’s time, the extra distance and the space in the vehicle. The parcel could also go on the next day’s trip. In that case, write down how many more hours the customer waits.",
      "Was kostet eine zweite Fahrt zur selben Adresse? Berechnen Sie Fahrerzeit, zusätzliche Strecke und Platz im Fahrzeug. Das Paket kann auch am nächsten Tag mitfahren. Notieren Sie dann, wie viele Stunden der Kunde länger wartet."
    ],
    "risk": [
      "Toplam koli sayısı doğru olabilir. Yine de iki alıcının kolileri karışmış olabilir. Rastgele bir sefer seçin. Koli numaralarını teslim belgesiyle karşılaştırın. Açıklanamayan fark varsa kaydı kapatmayın.",
      "The total number of parcels may be correct. Even so, two recipients’ parcels may have been mixed up. Choose a trip at random. Compare the parcel numbers with the delivery note. Do not close the record if there is a difference you cannot explain.",
      "Die Gesamtzahl der Pakete kann stimmen. Trotzdem sind vielleicht zwei Pakete vertauscht. Wählen Sie zufällig eine Tour. Vergleichen Sie die Paketnummern mit dem Lieferschein. Schließen Sie den Eintrag bei ungeklärten Differenzen nicht."
    ],
    "applications": []
  },
  "industry_manufacturing": {
    "question": [
      "Hangi sipariş gerçekten üretime hazır?",
      "Which order is really ready for production?",
      "Welcher Auftrag ist wirklich bereit für die Fertigung?"
    ],
    "stages": [
      {
        "titles": [
          "Gereken malzeme",
          "Materials needed",
          "Benötigtes Material"
        ],
        "texts": [
          "Siparişteki her parçadan depoda kaç tane var? Kontrolü bitmeyen malzemeyi ayrı yazın. Bazı parçalar başka müşteriye ayrılmış olabilir. Aynı parça iki siparişe birden yazılmamalı.",
          "How many of each part are in stock for the order? List materials still being checked separately. Some parts may be reserved for another customer. The same part must not appear on two orders.",
          "Wie viele Stück jedes Teils liegen für den Auftrag im Lager? Notieren Sie Material in Prüfung getrennt. Manche Teile sind vielleicht für andere Kunden reserviert. Dasselbe Teil darf nicht in zwei Aufträgen stehen."
        ]
      },
      {
        "titles": [
          "İşlerin sırası",
          "The order of jobs",
          "Die Reihenfolge der Aufträge"
        ],
        "texts": [
          "Bir parça eksikse başka bir siparişi öne alabilirsiniz. Bunun için makinenin kalıbı değişir. Kalıp, parçaya biçim veren araçtır. Kalıp değiştirme süresini hesaplayın. İlk siparişe geri dönmenin giderini de ekleyin. Sonra teslim günlerine yeniden bakın.",
          "If a part is missing, you can bring another order forward. The machine’s tool then has to be changed. The tool is what gives the part its shape. Work out how long this takes. Add the cost of going back to the first order. Then look at the delivery dates again.",
          "Fehlt ein Teil, können Sie einen anderen Auftrag vorziehen. Dafür muss das Werkzeug der Maschine gewechselt werden. Das Werkzeug gibt dem Teil seine Form. Berechnen Sie die Dauer. Rechnen Sie die Rückkehr zum ersten Auftrag hinzu. Prüfen Sie dann die Liefertermine erneut."
        ]
      },
      {
        "titles": [
          "Parçaları sayma",
          "Counting parts",
          "Teile zählen"
        ],
        "texts": [
          "Biten, düzeltmeye dönen ve müşteriye ayrılan parçaları ayrı sayın. Düzeltilen parça aynı siparişe ikinci kez yazılabilir. Raporunuz bunu gösteriyor mu?",
          "Count finished parts, parts sent back and parts reserved for customers separately. A corrected part may be entered on the same order twice. Does your report show this?",
          "Zählen Sie fertige, zur Nacharbeit geschickte und reservierte Teile getrennt. Ein nachgearbeitetes Teil kann zweimal im selben Auftrag stehen. Zeigt Ihr Bericht das?"
        ]
      }
    ],
    "capital": [
      "Yedek parça almak para bağlar. Parça eksikse de makine boş bekler. Bu iki gideri karşılaştırın. Sipariş iptal olursa bazı parçalar başka üründe kullanılamaz. Bu parçaların depoda kaldığı süreyi de hesaplayın.",
      "Buying spare parts ties up money. But if a part is missing, the machine stands idle. Compare these two costs. If an order is cancelled, some parts cannot be used for other products. Include how long these parts stay in storage.",
      "Ersatzteile zu kaufen bindet Geld. Fehlt aber ein Teil, steht die Maschine still. Vergleichen Sie beide Kosten. Wird ein Auftrag storniert, passen manche Teile zu keinem anderen Produkt. Rechnen Sie auch deren Lagerzeit ein."
    ],
    "risk": [
      "Makineler hep çalışıyor olabilir. Yine de bitmeyen işler çoğalabilir. Bir vardiyada kaç sipariş başladı? Kaç sipariş yola çıktı? İki sayıyı karşılaştırın. Kalan işlerin hangi aşamada durduğunu yazın.",
      "The machines may be running all the time. Even so, unfinished work may build up. How many orders were started in one shift? How many were sent out? Compare the two numbers. Write down at which stage the remaining work stopped.",
      "Die Maschinen laufen vielleicht ständig. Trotzdem kann sich unfertige Arbeit stauen. Wie viele Aufträge begannen in einer Schicht? Wie viele gingen hinaus? Vergleichen Sie beide Zahlen. Notieren Sie, an welchem Schritt die übrigen Aufträge stehen."
    ],
    "applications": []
  },
  "industry_nonprofit": {
    "question": [
      "Proje için gerçekten ne kadar para kaldı?",
      "How much money is really left for the project?",
      "Wie viel Geld ist für das Projekt wirklich übrig?"
    ],
    "stages": [
      {
        "titles": [
          "Bağışı projelere ayırma",
          "Assigning a donation to projects",
          "Eine Spende auf Projekte verteilen"
        ],
        "texts": [
          "Bir bağış iki projeye bölünebilir. Her payın hangi bağıştan geldiğini yazın. Bazı bağışlar yalnız belirli bir iş için verilir. Bu parayı serbest paradan ayırın. Bölme sırasında kuruş farkı kalırsa nereye yazıldığını gösterin.",
          "A donation may be split between two projects. Write down which donation each share comes from. Some donations are given for one purpose only. Keep this money apart from money you can use freely. If a few cents are left after splitting, show where they went.",
          "Eine Spende kann auf zwei Projekte verteilt werden. Notieren Sie, aus welcher Spende jeder Anteil stammt. Manche Spenden gelten nur für einen bestimmten Zweck. Trennen Sie dieses Geld vom frei verfügbaren. Bleiben beim Teilen einige Cent übrig, zeigen Sie, wo sie stehen."
        ]
      },
      {
        "titles": [
          "Söz verilen harcamalar",
          "Promised spending",
          "Zugesagte Ausgaben"
        ],
        "texts": [
          "Etkinlik için yer ayırmış ama parasını henüz ödememiş olabilirsiniz. Onaylanan harcamaları, yalnız önerilen harcamalardan ayırın. Yer ayırma iptal olabilir. O zaman bu parayı hangi gün yeniden kullanabilirsiniz?",
          "You may have booked a venue for an event but not paid yet. Separate approved spending from spending that is only proposed. The booking may be cancelled. On which day can you use this money again?",
          "Vielleicht haben Sie einen Ort gebucht, aber noch nicht bezahlt. Trennen Sie genehmigte von nur vorgeschlagenen Ausgaben. Die Buchung kann entfallen. An welchem Tag können Sie dieses Geld wieder nutzen?"
        ]
      },
      {
        "titles": [
          "Proje raporu",
          "Project report",
          "Projektbericht"
        ],
        "texts": [
          "Çalışma bitince harcamaları ve yapılan işleri ayrı yazın. Bir gider birkaç projeye birden yarayabilir. Böyle giderleri gösterin. Gideri projelere nasıl böldüğünüzü de açıklayın.",
          "When the work ends, report spending and completed work separately. One cost may serve several projects. Show costs like this. Explain how you divided them between projects too.",
          "Notieren Sie am Ende Ausgaben und geleistete Arbeit getrennt. Eine Ausgabe kann mehreren Projekten dienen. Zeigen Sie solche Ausgaben. Erklären Sie auch, wie Sie sie auf die Projekte verteilt haben."
        ]
      }
    ],
    "capital": [
      "Hangi işler gelecek dönem de sürmeli? Bunları listeleyin. Bazı bağışlar yalnız bir kez gelir. Bu parayla düzenli giderleri kaç ay ödeyebilirsiniz? Bağış gecikirse hangi harcamayı erteleyebilirsiniz?",
      "Which work has to continue in the next period? Make a list. Some donations come only once. For how many months could this money pay your regular costs? If a donation is late, which spending could you postpone?",
      "Welche Arbeit muss im nächsten Zeitraum weitergehen? Erstellen Sie eine Liste. Manche Spenden kommen nur einmal. Wie viele Monate können Sie damit laufende Kosten bezahlen? Welche Ausgabe können Sie verschieben, wenn eine Spende später kommt?"
    ],
    "risk": [
      "Harcanmamış para her zaman serbest değildir. Bu para için daha önce söz vermiş olabilirsiniz. Söz ve ödenmemiş fatura aynı harcamaya ait olabilir. Kalan parayı hesaplarken bu gideri yalnız bir kez çıkarın.",
      "Money you have not spent is not always free to use. You may already have promised it. A promise and an unpaid invoice may be for the same spending. Take this cost away only once when you work out what is left.",
      "Nicht ausgegebenes Geld ist nicht immer frei. Vielleicht haben Sie es schon zugesagt. Eine Zusage und eine offene Rechnung können dieselbe Ausgabe betreffen. Ziehen Sie diese Kosten nur einmal ab."
    ],
    "applications": []
  },
  "industry_property": {
    "question": [
      "Yeni kiracı anahtarı hangi gün alabilir?",
      "On which day can the new tenant have the keys?",
      "An welchem Tag bekommt der neue Mieter die Schlüssel?"
    ],
    "stages": [
      {
        "titles": [
          "Evin boşalacağı gün",
          "When the home will be empty",
          "Wann die Wohnung frei wird"
        ],
        "texts": [
          "Kiracının çıkması beklenen gün ile kesin çıkış günü farklı olabilir. İkisini ayrı yazın. Bakım için gereken günleri de ekleyin. İlandaki tarih değişebilir. Eski tarihe göre ziyaret planlayan kişilere kim haber veriyor?",
          "The day a tenant is expected to leave and the confirmed day may differ. Record the two separately. Add the days needed for repairs too. The date in the listing may change. Who tells people who planned a viewing using the old date?",
          "Der erwartete und der bestätigte Auszugstag können verschieden sein. Notieren Sie beide getrennt. Rechnen Sie auch die Tage für Reparaturen ein. Das Datum in der Anzeige kann sich ändern. Wer informiert Personen, die nach dem alten Datum geplant haben?"
        ]
      },
      {
        "titles": [
          "Evi gezme",
          "Viewing the home",
          "Die Wohnung besichtigen"
        ],
        "texts": [
          "Bir aday aynı gün birkaç ev gezmek isteyebilir. Uygun saatlerini ve nasıl geleceğini sorun. Giriş izni gelmeyen evi kesin listeye yazmayın. Ziyaret ertelenirse nedenini randevuya ekleyin.",
          "Someone may want to see several homes on one day. Ask which times suit them and how they will travel. Do not put a home on the final list before access is approved. If a viewing is postponed, add the reason to the appointment.",
          "Jemand möchte vielleicht mehrere Wohnungen an einem Tag sehen. Fragen Sie nach passenden Zeiten und der Anreise. Nehmen Sie eine Wohnung ohne Zugangserlaubnis nicht in die feste Liste auf. Wird ein Besuch verschoben, ergänzen Sie den Grund beim Termin."
        ]
      },
      {
        "titles": [
          "Anahtar teslimi",
          "Handing over the keys",
          "Die Schlüsselübergabe"
        ],
        "texts": [
          "Bitmeyen bakım işlerini ve teslim belgesini aynı evin kaydına ekleyin. Bazı işler teslimden sonra sürebilir. Bu işler için sorumluyu ve kontrol gününü yazın. Biten işleri yeni isteklerden ayırın.",
          "Add unfinished repairs and the handover document to the same home’s record. Some jobs may continue after the handover. Write down who is responsible and the day of the next check. Separate finished jobs from new requests.",
          "Fügen Sie offene Reparaturen und das Übergabeprotokoll demselben Wohnungseintrag hinzu. Manche Arbeiten laufen nach der Übergabe weiter. Notieren Sie dafür Zuständige und Kontrolltag. Trennen Sie fertige Arbeiten von neuen Anfragen."
        ]
      }
    ],
    "capital": [
      "Ev boşken de gider sürer. Bu gidere bakım giderini ekleyin. İki işi tek ziyarette yapmak yol giderini azaltabilir. Ekip ikinci işin parçasını bekleyebilir. Bu bekleme teslimi kaç gün geciktirir?",
      "An empty home still costs money. Add the cost of repairs to this. Doing two jobs in one visit may reduce travel costs. The team may have to wait for a part for the second job. By how many days would this delay the handover?",
      "Auch eine leere Wohnung kostet Geld. Rechnen Sie die Reparaturkosten hinzu. Zwei Arbeiten bei einem Besuch können Fahrtkosten sparen. Das Team muss vielleicht auf ein Teil für die zweite Arbeit warten. Um wie viele Tage verzögert das die Übergabe?"
    ],
    "risk": [
      "Aynı ev iki ilanda görünebilir. O zaman boş ev sayısı olduğundan çok görünür. Evin numarasını ve boş olduğu günleri karşılaştırın. Bir evi aynı gün için yalnız bir kez sayın.",
      "The same home may appear in two listings. There then seem to be more empty homes than there are. Compare the home’s number and the days it is free. Count one home only once for any day.",
      "Dieselbe Wohnung kann in zwei Anzeigen stehen. Dann scheint es mehr freie Wohnungen zu geben, als es sind. Vergleichen Sie Wohnungsnummer und freie Tage. Zählen Sie eine Wohnung für jeden Tag nur einmal."
    ],
    "applications": []
  },
  "industry_retail": {
    "question": [
      "Müşteriye hangi ürünü kesin ayırabilirsiniz?",
      "Which product can you be sure to reserve for a customer?",
      "Welchen Artikel können Sie sicher zurücklegen?"
    ],
    "stages": [
      {
        "titles": [
          "Ürün nerede?",
          "Where is the product?",
          "Wo ist der Artikel?"
        ],
        "texts": [
          "Aynı ürün rafta, depoda ya da iade bölümünde olabilir. Müşterinin istediği rengi ve bedeni ayrı kontrol edin. Kontrol bekleyen iade ürünü satılacak ürünlere katmayın.",
          "The same product may be on a shelf, in storage or among returns. Check the colour and size the customer wants separately. Do not count a returned item awaiting inspection as ready to sell.",
          "Derselbe Artikel kann im Regal, im Lager oder bei den Retouren sein. Prüfen Sie gewünschte Farbe und Größe getrennt. Zählen Sie Retouren vor der Prüfung nicht als verkaufsbereit."
        ]
      },
      {
        "titles": [
          "Ürünü ayırma",
          "Reserving the product",
          "Den Artikel zurücklegen"
        ],
        "texts": [
          "Son ürün için aynı anda iki sipariş gelebilir. Hangi siparişin önce onaylandığını yazın. Görevli ürünü rafta bulamayabilir. O zaman önce diğer şubelere bakın. Müşteriye verdiğiniz saati sonra değiştirin.",
          "Two orders may come in for the last item at once. Write down which one was confirmed first. Staff may not find the item on the shelf. In that case, check the other branches first. Change the time promised to the customer only after that.",
          "Für das letzte Stück können zwei Bestellungen zugleich eingehen. Notieren Sie, welche zuerst bestätigt wurde. Das Personal findet den Artikel vielleicht nicht im Regal. Sehen Sie dann zuerst in anderen Filialen nach. Ändern Sie erst danach die zugesagte Zeit."
        ]
      },
      {
        "titles": [
          "Alınmayan ürün",
          "Items not collected",
          "Nicht abgeholte Artikel"
        ],
        "texts": [
          "Müşteri ayrılan ürünü zamanında almayabilir. Süre dolunca görevli paketi kontrol eder. Ürünün yeniden satışa çıktığı saati yazın. Bundan önce yeni sipariş gelirse ne yapıldığına bakın.",
          "A customer may not collect a reserved item in time. When the time is up, staff check the parcel. Write down when the item goes back on sale. See what happens if a new order arrives before that.",
          "Ein Kunde holt einen zurückgelegten Artikel vielleicht nicht rechtzeitig ab. Nach Ablauf der Frist prüft das Personal das Paket. Notieren Sie, wann der Artikel wieder im Verkauf ist. Prüfen Sie, was bei neuen Bestellungen davor geschieht."
        ]
      }
    ],
    "capital": [
      "Ürünü başka şubeden getirmek para ister. Getirmezseniz satışı kaybedebilirsiniz. Satış fiyatından ürünün alış, paketleme ve ödeme giderini çıkarın. Kalan tutarı taşıma gideriyle karşılaştırın. Aynı araç birkaç sipariş taşıyorsa hesabı yeniden yapın.",
      "Bringing an item from another branch costs money. If you do not, you may lose the sale. Take purchase, packing and payment costs away from the selling price. Compare what is left with the transport cost. If one vehicle carries several orders, work it out again.",
      "Einen Artikel aus einer anderen Filiale zu holen kostet Geld. Tun Sie es nicht, verlieren Sie vielleicht den Verkauf. Ziehen Sie Einkaufs-, Verpackungs- und Zahlungskosten vom Verkaufspreis ab. Vergleichen Sie den Rest mit den Transportkosten. Trägt ein Fahrzeug mehrere Bestellungen, rechnen Sie neu."
    ],
    "risk": [
      "Mağaza paketi hızlı hazırlayabilir. Müşteri yine de paketi geç alabilir. “Hazır” mesajı ile teslim arasındaki süreyi ölçün. Bazı müşteriler geç almayı kendisi seçer. Bunu mağazanın gecikmesinden ayırın.",
      "The shop may prepare a parcel quickly. The customer may still receive it late. Measure the time between the “ready” message and the handover. Some customers choose to collect later. Keep this apart from delays caused by the shop.",
      "Der Laden bereitet ein Paket vielleicht schnell vor. Trotzdem erhält der Kunde es vielleicht spät. Messen Sie die Zeit zwischen der Nachricht „bereit“ und der Übergabe. Manche Kunden wählen selbst eine spätere Abholung. Trennen Sie das von Verzögerungen im Laden."
    ],
    "applications": []
  }
}
