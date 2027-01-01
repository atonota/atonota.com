import { translator } from '../i18n/pick.mjs';

type L3 = [tr: string, en: string, de: string];

interface DomainSpec {
  axis: number;
  pillars: [
    bottleneck: [title: L3, text: L3],
    economics: [title: L3, text: L3],
    integration: [title: L3, text: L3],
    validation: [title: L3, text: L3],
  ];
  tabs: [
    reality: [L3, L3],
    evidence: [L3, L3],
    capital: [L3, L3],
  ];
  rows: [
    [dim: L3, good: L3, bad: L3, ask: L3],
    [dim: L3, good: L3, bad: L3, ask: L3],
    [dim: L3, good: L3, bad: L3, ask: L3],
  ];
  faqs: [
    [q: L3, a: L3],
    [q: L3, a: L3],
    [q: L3, a: L3],
  ];
}

const AXES: Record<number, L3> = {
  1: [
    'Eksen 01 - Hesaplama ve donanım temelleri',
    'Axis 01 - Compute and hardware foundations',
    'Achse 01 - Rechentechnik und Hardwaregrundlagen',
  ],
  2: [
    'Eksen 02 - Enerji, veri merkezi ve bulut altyapısı',
    'Axis 02 - Power, data centres and cloud infrastructure',
    'Achse 02 - Energie, Rechenzentren und Cloud-Infrastruktur',
  ],
  3: [
    'Eksen 03 - Kurumsal yazılım, güvenlik ve dijital ekonomi',
    'Axis 03 - Enterprise software, security and digital commerce',
    'Achse 03 - Unternehmenssoftware, Sicherheit und digitale Wirtschaft',
  ],
  4: [
    'Eksen 04 - Fiziksel sistemler, otonomi ve uzay',
    'Axis 04 - Physical systems, autonomy and space',
    'Achse 04 - Physische Systeme, Autonomie und Raumfahrt',
  ],
  5: [
    'Eksen 05 - Yaşam bilimleri ve biyoteknoloji',
    'Axis 05 - Life sciences and biotechnology',
    'Achse 05 - Biowissenschaften und Biotechnologie',
  ],
};

const SPECS: Record<string, DomainSpec> = {
  focus_ai: {
    axis: 1,
    pillars: [
      [
        ['Bellek bant genişliği duvarı', 'Memory bandwidth wall', 'Speicherbandbreite als Grenze'],
        ['İşlem birimleri hızlansa bile ağırlıkların bellekten taşınması toplam gecikmeyi ve watt tüketimini belirler.', 'Even when compute cores accelerate, moving weights from memory governs latency and power draw.', 'Selbst bei schnellen Rechenkernen bestimmen Datentransfers aus dem Speicher Latenz und Strombedarf.'],
      ],
      [
        ['Doğru yanıt başına enerji', 'Energy per valid response', 'Energie je gültiger Antwort'],
        ['Teorik tepe işlem sayısı yerine kalite eşiğini geçen ve süre sınırına yetişen yanıt başına maliyeti ölçeriz.', 'Rather than peak theoretical operations, we track total system cost per response meeting latency and quality targets.', 'Statt theoretischer Spitzenwerte betrachten wir Systemkosten je Antwort innerhalb von Qualitäts- und Zeitvorgaben.'],
      ],
      [
        ['Derleyici ve yazılım geçişi', 'Compiler and runtime friction', 'Compiler- und Softwarewechsel'],
        ['Müşterinin mevcut modellerini yeniden yazmadan yeni işlemcide çalıştırabilmesi benimsenme süresini belirler.', 'Running existing models without months of kernel rewrites determines real customer adoption speed.', 'Ob bestehende Modelle ohne monatelange Anpassung laufen, entscheidet über die Einführungsdauer.'],
      ],
      [
        ['Raf ve soğutma uyumu', 'Rack power and thermal fit', 'Rack-Leistung und Kühlung'],
        ['Mevcut veri merkezi kabinlerinin güç ve soğutma sınırını aşan kartlar ek tesis yatırımı gerektirir.', 'Accelerators exceeding existing rack power and cooling envelopes trigger expensive facility upgrades.', 'Karten oberhalb bestehender Strom- und Kühlgrenzen erzwingen teure Umbauten im Rechenzentrum.'],
      ],
    ],
    tabs: [
      [
        ['Veri merkezlerinde yeni bir hızlandırıcı değerlendirilirken kartın tek başına fiyatı toplam sahip olma maliyetinin küçük bir parçasıdır. Elektrik beslemesi, soğutma kapasitesi ve ağ gecikmesi aynı kabinde birleşir.', 'When operators evaluate a new AI accelerator, card purchase price is only one fraction of total cost. Grid power, thermal rejection and cluster interconnect latency converge in the same rack.', 'Bei der Bewertung neuer KI-Beschleuniger ist der Kartenpreis nur ein Teil der Gesamtkosten. Stromanschluss, Kühlung und Netzwerkverbindung treffen im selben Schrank zusammen.'],
        ['Derleyici olgunlaşmamışsa mühendislik ekipleri haftalarca model taşıma hatası ayıklar ve donanım kağıt üzerindeki avantajını kaybeder.', 'Immature compiler stacks force engineering teams into weeks of kernel debugging, erasing theoretical silicon gains.', 'Unreife Compiler binden Entwickler über Wochen bei der Portierung und zehren theoretische Hardwarevorteile auf.'],
      ],
      [
        ['Kurucu ekiplerden tek çekirdek simülasyonu yerine ağ, bellek ve ana sunucu tüketimini kapsayan uçtan uca duvar prizi ölçümleri bekleriz.', 'We look for wall-plug measurements covering host CPU, memory and network overhead rather than isolated core simulations.', 'Wir achten auf Messungen des gesamten Systems inklusive Host, Speicher und Netzwerk statt isolierter Kernsimulationen.'],
        ['Hem tekil düşük gecikmeli isteklerde hem de yoğun toplu yüklerde aynı doğruluk seviyesindeki sonuçları karşılaştırırız.', 'Benchmarks should separate low-latency single requests from high-throughput batch workloads at identical accuracy.', 'Messreihen sollten Einzelanfragen mit kurzer Antwortzeit und gebündelte Lasten bei gleicher Genauigkeit getrennt ausweisen.'],
      ],
      [
        ['İlk çalışan yongadan ticari üretime geçişte yazılım ekosistemi, kart doğrulaması ve ilk müşteri kümesi kurulumu en kritik sermaye adımlarıdır.', 'Moving from first silicon to commercial clusters requires capital for software runtime maturity, board qualification and initial customer deployments.', 'Zwischen erstem Chip und Serienbetrieb fließt Kapital vor allem in Laufzeitsoftware, Baugruppenprüfung und erste Kundencluster.'],
        ['Sermaye planında üretim partisi takvimi ile müşteri yazılım entegrasyon süresinin gerçekçi eşleşmesine bakarız.', 'We examine how the funding plan aligns fabrication lead times with customer software integration schedules.', 'Wir prüfen, wie der Finanzierungsplan Fertigungszeiten und Softwareintegration beim Kunden aufeinander abstimmt.'],
      ],
    ],
    rows: [
      [
        ['Hesaplama verimi', 'Compute efficiency', 'Recheneffizienz'],
        ['Süre sınırına yetişen bin yanıt başına toplam kilovatsaat', 'Total kilowatt-hours per thousand on-time responses', 'Kilowattstunden je tausend fristgerechter Antworten'],
        ['Katalogdaki teorik saniye başı işlem sayısı', 'Datasheet peak tera-operations per second', 'Theoretische Spitzenoperationen laut Datenblatt'],
        ['Bellek darboğazı altında gerçek kullanım oranı kaçtır?', 'What utilisation holds under memory-bound workloads?', 'Welche Auslastung bleibt bei speicherintensiven Modellen erhalten?'],
      ],
      [
        ['Yazılım taşınabilirliği', 'Software portability', 'Softwareübertragbarkeit'],
        ['Standart bir modelin kod değiştirmeden ayağa kalkma süresi', 'Time for a customer team to deploy an unmodified production model', 'Dauer bis zum Betrieb eines unveränderten Kundenmodells'],
        ['Yalnızca üreticinin elle iyileştirdiği tek örnek model', 'Single vendor-tuned benchmark kernel', 'Ein einzelnes vom Hersteller handoptimiertes Beispiel'],
        ['Müşteri kendi modelini güncellediğinde performans korunuyor mu?', 'Does performance survive when the customer updates model weights or layers?', 'Bleibt die Leistung nach einem Modellupdate durch den Kunden stabil?'],
      ],
      [
        ['Tesis uyumluluğu', 'Facility compatibility', 'Standorttauglichkeit'],
        ['Mevcut hava veya sıvı soğutmalı kabinde kesintisiz çalışma kaydı', 'Sustained operation inside standard air or liquid rack envelopes', 'Dauerbetrieb innerhalb vorhandener Strom- und Kühlgrenzen'],
        ['Kısa süreli açık tezgah laboratuvar testi', 'Short open-bench laboratory burst run', 'Kurzer Labortest außerhalb geschlossener Serverschränke'],
        ['Kurulum ek soğutma veya şebeke tadilatı gerektiriyor mu?', 'Does deployment require retrofitting power feeds or cooling loops?', 'Erfordert der Einbau zusätzliche Kühlkreisläufe oder Stromzuleitungen?'],
      ],
    ],
    faqs: [
      [
        ['Henüz fiziksel yonga üretilmeden simülasyon aşamasında başvurulabilir mi?', 'Can a team apply at the architecture or FPGA emulation stage before tape-out?', 'Ist eine Vorstellung bereits in der Emulationsphase vor der Chipfertigung sinnvoll?'],
        ['Evet. Hangi iş yükünde darboğazı çözdüğünüzü, emülasyon sınırlarını ve ilk üretim aşamasının maliyet varsayımlarını açıkça belirtmeniz değerlendirme için güçlü bir zemindir.', 'Yes. State the target workload bottleneck, the limits of your emulation data and realistic cost assumptions for initial silicon validation.', 'Ja. Benennen Sie den untersuchten Engpass, die Grenzen Ihrer Emulation und realistische Annahmen für die erste Fertigungsrunde.'],
      ],
      [
        ['Yalnızca donanım mı yoksa derleyici ve çalışma zamanı yazılımları da kapsama girer mi?', 'Do you examine compiler and inference runtime ventures alongside chip designers?', 'Betrachten Sie neben Chipdesign auch Compiler- und Laufzeitsoftware?'],
        ['Mevcut donanımlardan aynı elektrik bütçesiyle ölçülebilir biçimde daha fazla çıktı alan sistem yazılımları da doğrudan bu alanın kapsamındadır.', 'Systems software that extracts measurably higher throughput from existing hardware within the same power budget sits squarely within this field.', 'Systemsoftware, die aus vorhandener Hardware bei gleichem Strombudget messbar mehr Leistung holt, gehört unmittelbar dazu.'],
      ],
      [
        ['Performans karşılaştırmasında hangi referans noktası kullanılmalı?', 'Which baseline should benchmarks compare against?', 'Welcher Vergleichsmaßstab eignet sich für Leistungsdaten?'],
        ['Müşterinin bugün üretimde gerçekten kullandığı donanım ve yazılım yapılandırmasını aynı gecikme ve doğruluk sınırı altında referans alın.', 'Compare against the hardware and software stack your target customer currently runs in production at identical latency and accuracy limits.', 'Vergleichen Sie mit der Konfiguration, die Ihr Zielkunde heute produktiv unter gleichen Genauigkeits- und Zeitgrenzen einsetzt.'],
      ],
    ],
  },
  focus_chips: {
    axis: 1,
    pillars: [
      [
        ['Sağlam parça verimi', 'Known-good die yield', 'Ausbeute nutzbarer Chips'],
        ['Plaka başı fiyattan çok testten geçen ve müşteriye teslim edilebilen sağlam yonga oranı birim maliyeti belirler.', 'Unit economics depend on the share of tested, shippable dies per wafer rather than raw wafer pricing.', 'Entscheidend für die Stückkosten ist der Anteil geprüfter, auslieferbarer Bauteile je Wafer statt des reinen Waferpreises.'],
      ],
      [
        ['Maske ve hazırlık yükü', 'Mask and setup amortisation', 'Masken- und Anlaufkosten'],
        ['Düşük ve orta adetli üretimlerde başlangıç hazırlık giderinin kaç parçaya bölündüğü ticari eşiği çizer.', 'In low-to-medium volume runs, how non-recurring engineering and mask costs amortise sets commercial viability.', 'Bei kleinen und mittleren Stückzahlen bestimmt die Verteilung der Einmalkosten die wirtschaftliche Schwelle.'],
      ],
      [
        ['Test ve paketleme darboğazı', 'Packaging and test throughput', 'Gehäuse- und Prüfengpässe'],
        ['İleri paketleme, ısı dağılımı ve son doğrulama süreleri çoğu zaman baskı aşamasından daha uzun kuyruk yaratır.', 'Advanced packaging, thermal interfaces and final test queues frequently constrain delivery more than lithography.', 'Gehäusetechnik, Wärmeableitung und Endprüfung verzögern Lieferungen oft stärker als die eigentliche Belichtung.'],
      ],
      [
        ['Fabrika entegrasyon riski', 'Fab qualification cycle', 'Qualifizierung in der Fertigung'],
        ['Üretim hattına giren yeni bir ölçüm veya malzeme aracının mevcut süreç kararlılığını bozmaması şarttır.', 'Any new metrology, material or process step must prove zero disruption to existing line stability before adoption.', 'Neue Mess- oder Prozessschritte müssen nachweisen, dass sie die Stabilität laufender Linien nicht gefährden.'],
      ],
    ],
    tabs: [
      [
        ['Yarı iletken üretiminde tek bir hatalı adım haftalar sonra yapılan son elektriksel testte fark edilirse tüm parti kaybedilebilir.', 'In semiconductor fabrication, a defect detected only at final electrical test weeks later can scrap an entire lot.', 'Wird ein Prozessfehler erst Wochen später beim elektrischen Endtest erkannt, kann ein ganzes Fertigungslos ausfallen.'],
        ['Üreticiler bu nedenle hız vaadinden önce erken hata yakalama hassasiyetine ve mevcut ekipmanla uyuma odaklanır.', 'Foundries therefore prioritise early defect detection accuracy and tool compatibility ahead of raw speed claims.', 'Fertigungsbetriebe achten deshalb vor reinen Geschwindigkeitsversprechen auf frühe Fehlererkennung und Anlagenkompatibilität.'],
      ],
      [
        ['Girişimin ölçüm, tasarım otomasyonu veya paketleme çözümünün hata oranını hangi üretim aşamasında ne kadar düşürdüğünü somut verilerle inceleriz.', 'We examine concrete data showing at which process step a metrology, EDA or packaging tool reduces scrap or cycle time.', 'Wir prüfen anhand konkreter Daten, in welchem Prozessschritt ein Werkzeug Ausschuss oder Durchlaufzeit senkt.'],
        ['Yanlış alarm oranının operatörü hattı gereksiz yere durdurmaya zorlayıp zorlamadığını ayrıca değerlendiririz.', 'False-positive rates receive equal scrutiny because unnecessary line stops carry severe cost penalties.', 'Fehlalarme prüfen wir ebenso genau, weil unnötige Linienstopps hohe Kosten verursachen.'],
      ],
      [
        ['Sermaye ihtiyacı çoğunlukla temiz oda doğrulaması, ilk endüstriyel pilot kurulumu ve uzun nitelik onay dönemini finanse eder.', 'Equity capital typically bridges cleanroom qualification, first pilot tool placement and multi-quarter customer sign-off.', 'Eigenkapital finanziert meist Reinraumprüfungen, erste Pilotanlagen und mehrquartalige Freigabeprozesse beim Kunden.'],
        ['Bütçede yedek parça, saha mühendisliği ve tekrar kalibrasyon sürelerinin gerçekçi karşılık bulmasına dikkat ederiz.', 'Budgets that account realistically for field engineering, spares and recalibration cycles stand on firmer ground.', 'Wir achten darauf, ob Vor-Ort-Betreuung, Ersatzteile und Kalibrierung realistisch im Budget abgebildet sind.'],
      ],
    ],
    rows: [
      [
        ['Üretim verimi', 'Yield impact', 'Ausbeutewirkung'],
        ['Kabul testini geçen sağlam parça başına toplam üretim maliyeti', 'Total processing cost per accepted, packaged die', 'Gesamtkosten je abgenommenem und gehäustem Bauteil'],
        ['Test edilmemiş brüt plaka üretim adedi', 'Unscreened gross wafer throughput', 'Ungeprüfte Bruttostückzahl belichteter Wafer'],
        ['Hatalı parçalar paketleme öncesinde ayrılabiliyor mu?', 'Are defective dies identified before costly packaging steps?', 'Werden fehlerhafte Chips vor teuren Gehäuseschritten erkannt?'],
      ],
      [
        ['Hat uyumu', 'Line integration', 'Linienintegration'],
        ['Standart fabrika arayüzleriyle kesintisiz devreye alma süresi', 'Commissioning time using standard factory automation interfaces', 'Inbetriebnahmezeit über genormte Fertigungsschnittstellen'],
        ['Yalnızca izole laboratuvar numunesinde tekil ölçüm', 'Single measurement on an isolated laboratory coupon', 'Einzelmessung an einem isolierten Laborprüfkörper'],
        ['Kalibrasyon kayması kaç saatte bir müdahale gerektiriyor?', 'How many operating hours pass before recalibration is required?', 'Nach wie vielen Betriebsstunden ist eine Neukalibrierung nötig?'],
      ],
      [
        ['Tasarım tekrarı', 'Revision resilience', 'Änderungsfestigkeit'],
        ['Tasarım revizyonunda yeniden kullanılan doğrulama adımı oranı', 'Share of verification blocks reused across design revisions', 'Anteil wiederverwendbarer Prüfschritte bei Designänderungen'],
        ['Tek seferlik sabit tasarım için yapılan özel ayar', 'One-off manual tuning for a single static layout', 'Einmalige Handanpassung für ein unveränderliches Layout'],
        ['Küçük siparişlerde başabaş noktası kaç parçada oluşuyor?', 'At what batch volume does the setup cost break even?', 'Ab welcher Losgröße tragen sich die Anlaufkosten?'],
      ],
    ],
    faqs: [
      [
        ['Fabrikasız tasarım araçları ve doğrulama yazılımları bu alana dahil mi?', 'Are fabless EDA, verification and test-automation software teams included?', 'Gehören auch Softwarewerkzeuge für Entwurf und Verifikation in dieses Feld?'],
        ['Evet. Yeniden üretim riskini azaltan tasarım doğrulama, test otomasyonu ve paketleme simülasyonu yazılımları alanın doğrudan parçasıdır.', 'Yes. Verification, test automation and packaging simulation tools that prevent costly respins are central to semiconductor economics.', 'Ja. Werkzeuge für Entwurfsprüfung, Testautomatisierung und Gehäusesimulation senken das Risiko teurer Neuauflagen unmittelbar.'],
      ],
      [
        ['Uzun fabrika onay süreçleri erken aşama değerlendirmesini engeller mi?', 'Does a long foundry qualification timeline rule out early-stage investment?', 'Schließt ein langer Freigabezyklus in Fabriken eine frühe Beteiligung aus?'],
        ['Hayır. Önemli olan tam fabrika onayı öncesinde hangi ara ölçümün teknik riski sınayacağını ve bu adımın maliyetini net tanımlamaktır.', 'No. What matters is defining the intermediate test coupon or pilot milestone that retires core technical risk within budget.', 'Nein. Entscheidend ist ein klar definierter Zwischennachweis, der das technische Kernrisiko im geplanten Budget klärt.'],
      ],
      [
        ['Müşteri gizlilik anlaşması varken teknik kanıt nasıl paylaşılır?', 'How can we share yield evidence without breaching foundry NDAs?', 'Wie lassen sich Ergebnisse zeigen, ohne Geheimhaltungsverträge zu verletzen?'],
        ['Müşteri adını ve özel tasarım geometrisini gizleyerek kendi standart test numuneleriniz üzerindeki göreli hata yakalama ve süre verilerini paylaşabilirsiniz.', 'Present relative defect-capture and cycle-time figures on your own reference test structures while omitting client names and proprietary geometries.', 'Nutzen Sie Messwerte an eigenen Referenzstrukturen ohne Kundennamen oder geschützte Geometriedaten.'],
      ],
    ],
  },
  focus_quantum: {
    axis: 1,
    pillars: [
      [
        ['Hata düzeltme ve gürültü', 'Error rates and decoherence', 'Fehlerraten und Dekohärenz'],
        ['Ham kübit adedinden çok mantıksal işlem derinliği ve kalibrasyonun ne kadar süre kararlı kaldığı belirleyicidir.', 'Gate fidelity, circuit depth and calibration stability over real job runs matter far more than raw physical qubit counts.', 'Gattergüte, Schaltkreistiefe und Kalibrierstabilität über reale Läufe zählen mehr als die bloße Zahl physischer Qubits.'],
      ],
      [
        ['Kuyruk ve erişim ekonomisi', 'Queue and access economics', 'Wartezeit und Zugangskosten'],
        ['Kullanıcının işi gönderdiği an ile doğrulanabilir sonucu aldığı an arasındaki toplam süre gerçek hizmet değerini çizer.', 'Practical utility depends on wall-clock time from job submission to verified output, including calibration and queue waits.', 'Der praktische Nutzen bemisst sich an der Gesamtzeit vom Absenden eines Auftrags bis zum geprüften Ergebnis inklusive Wartezeit.'],
      ],
      [
        ['Klasik hesaplama kıyaslaması', 'Classical baseline parity', 'Vergleich mit klassischer Rechnung'],
        ['Her kuantum iddiası en iyi bilinen klasik algoritma ve modern hızlandırıcı kümesiyle dürüstçe kıyaslanmalıdır.', 'Every claimed quantum advantage requires comparison against strong classical heuristics on modern compute hardware.', 'Jeder behauptete Vorteil muss sich an leistungsfähigen klassischen Algorithmen auf moderner Hardware messen lassen.'],
      ],
      [
        ['Kontrol elektroniği ve soğutma', 'Control electronics and cryogenics', 'Steuerelektronik und Kühlung'],
        ['Kablolama, mikrodalga kontrol, fotonik bileşenler ve soğutma sistemleri ölçeklenmenin temel mühendislik katmanlarıdır.', 'Cryogenic wiring, microwave control, photonics and calibration software often unlock progress earlier than full processors.', 'Kühltechnik, Steuerelektronik, Photonik und Kalibriersoftware lösen Skalierungsfragen oft früher als vollständige Prozessoren.'],
      ],
    ],
    tabs: [
      [
        ['Araştırma kurumları ve endüstriyel ekipler bugün kuantum sistemlerini çoğunlukla hibrit akışlar ve algoritma geliştirme için kullanır.', 'Research labs and industrial R&D groups today use quantum platforms primarily for hybrid workflows, benchmarking and workforce training.', 'Forschungseinrichtungen und Industrieteams nutzen Quantensysteme heute vor allem für hybride Abläufe, Tests und Ausbildung.'],
        ['Kalibrasyon kesintileri veya belirsiz kuyruk süreleri, planlı araştırma oturumlarını işlevsiz bırakabilen somut işletme sorunlarıdır.', 'Unpredictable recalibration windows and opaque job queues frequently disrupt scheduled research and teaching sessions.', 'Unplanbare Kalibrierpausen und lange Warteschlangen beeinträchtigen geplante Forschungs- und Lehrsitzungen erheblich.'],
      ],
      [
        ['Tam sistem geliştiricilerinin yanında soğutma, düşük gürültülü kontrol elektroniği, simülasyon ve kalibrasyon otomasyonu geliştiren ekipleri de inceleriz.', 'Alongside processor teams, we evaluate enabling layers in cryogenics, low-noise control hardware, compilation and automated calibration.', 'Neben Prozessorentwicklern prüfen wir Zuliefertechnologien für Kryotechnik, rauscharme Steuerung, Compiler und Kalibrierung.'],
        ['Kanıtlarda tekil seçilmiş deney yerine ardışık günlerde tekrarlanan kararlılık ve hata dağılımı kayıtlarına bakarız.', 'We look for multi-day repeatability logs and full error distributions rather than a single cherry-picked experimental run.', 'Wir achten auf mehrtägige Wiederholbarkeit und vollständige Fehlerverteilungen statt einzelner Spitzenläufe.'],
      ],
      [
        ['Uzun ufuklu bu alanda sermayenin pazarlama vaatlerine değil, ölçülebilir bir fiziksel veya mühendislik belirsizliğini kapatmaya odaklanmasını bekleriz.', 'Given the long horizon, capital plans should target retiring a specific physical or systems-integration bottleneck rather than broad commercial hype.', 'Angesichts des langen Zeithorizonts sollte Kapital gezielt eine physikalische oder systemtechnische Hürde klären.'],
        ['Ara gelir yaratabilen bileşen satışı veya araştırma erişimi modellerinde birim hizmet maliyetinin şeffaf hesaplanmasını önemseriz.', 'Where hardware components or cloud access generate interim revenue, we examine true delivery and maintenance unit costs.', 'Wo Komponentenverkauf oder Rechenzugang frühe Erlöse bringen, prüfen wir die tatsächlichen Betriebs- und Wartungskosten.'],
      ],
    ],
    rows: [
      [
        ['Sistem kararlılığı', 'System stability', 'Systemstabilität'],
        ['Yeniden kalibrasyon gerektirmeden tamamlanan ardışık görev süresi', 'Continuous usable uptime and fidelity between recalibrations', 'Nutzbare Laufzeit und Güte zwischen zwei Kalibrierungen'],
        ['Yalnızca laboratuvar duyurusundaki fiziksel kübit sayısı', 'Headline physical qubit count in a press release', 'Physische Qubit-Anzahl in einer Ankündigung'],
        ['Gün boyunca hata oranı hangi aralıkta dalgalanıyor?', 'Within what band do gate error rates drift across a working day?', 'In welcher Bandbreite schwanken Fehlerraten im Tagesverlauf?'],
      ],
      [
        ['Kıyaslama dürüstlüğü', 'Benchmark integrity', 'Vergleichsmaßstab'],
        ['İyi iyileştirilmiş klasik çözücüye karşı süre ve enerji kıyası', 'Time and energy compared against a well-tuned classical solver', 'Zeit- und Energievergleich mit einem optimierten klassischen Löser'],
        ['Zayıf veya güncel olmayan klasik referansa karşı hız iddiası', 'Speed-up measured against an unoptimised single-thread baseline', 'Beschleunigung gegenüber einer nicht optimierten Referenz'],
        ['Problem boyutu büyüdüğünde ek kontrol yükü nasıl ölçekleniyor?', 'How does control overhead scale as problem size increases?', 'Wie wächst der Steuerungsaufwand bei größeren Aufgaben?'],
      ],
      [
        ['Bileşen ölçeklenebilirliği', 'Component scalability', 'Skalierbarkeit der Bauteile'],
        ['Kanal başına ısı yükü, hacim ve üretim tekrarlanabilirliği', 'Thermal load, footprint and assembly repeatability per channel', 'Wärmelast, Platzbedarf und Fertigungskonstanz je Kanal'],
        ['El işçiliğiyle tek kopya üretilmiş deney düzeneği', 'Hand-assembled one-off laboratory apparatus', 'Von Hand aufgebauter Einzelversuch im Labor'],
        ['Kanal sayısı on katına çıktığında hangi fiziksel sınır ilk tıkanıyor?', 'Which physical limit binds first when channel count increases tenfold?', 'Welche physikalische Grenze greift zuerst bei zehnfacher Kanalzahl?'],
      ],
    ],
    faqs: [
      [
        ['Yalnızca kuantum bilgisayar üretenlere mi yoksa yan bileşenlere de yatırım bakılıyor mu?', 'Do you consider enabling hardware and control software as well as full quantum computers?', 'Kommen neben Komplettsystemen auch Komponenten und Steuersoftware infrage?'],
        ['Evet. Fotonik, kriyojenik bileşenler, hassas ölçüm elektroniği ve hata azaltma yazılımları çoğu zaman daha erken doğrulanabilen somut değer üretir.', 'Yes. Photonics, cryogenic hardware, precision control electronics and calibration software often deliver verifiable engineering value today.', 'Ja. Photonik, Kryokomponenten, Präzisionselektronik und Kalibriersoftware schaffen oft schon heute überprüfbaren Nutzen.'],
      ],
      [
        ['Ticari kuantum üstünlüğü henüz kanıtlanmamışken gelir beklentisi nasıl ele alınıyor?', 'How do you assess early commercial claims before fault-tolerant scale exists?', 'Wie bewerten Sie frühe Umsatzerwartungen vor fehlertoleranten Systemen?'],
        ['Abartılı kısa vadeli ticari vaatler yerine araştırma kurumları ve mühendislik ekiplerinin bugün gerçekten para ödediği somut araç ve bileşen ihtiyaçlarına bakarız.', 'We favour honest engineering milestones and real laboratory or component demand over premature claims of broad enterprise replacement.', 'Wir bevorzugen überprüfbare technische Meilensteine und realen Laborbedarf gegenüber verfrühten Heilsversprechen.'],
      ],
      [
        ['Akademik yayın tek başına başvuru için yeterli midir?', 'Is a peer-reviewed academic paper sufficient for an initial introduction?', 'Reicht eine wissenschaftliche Veröffentlichung für das Erstgespräch aus?'],
        ['Hakemli yayın güçlü bir başlangıçtır. Yanına deney düzeneğinin sınırlarını ve bir sonraki mühendislik adımının bütçesini eklemeniz görüşmeyi somutlaştırır.', 'A peer-reviewed paper is a helpful foundation when paired with experimental limitations and a costed plan for the next engineering milestone.', 'Eine Fachpublikation ist eine gute Basis, wenn Sie Versuchsbedingungen und den Budgetplan für den nächsten Entwicklungsschritt ergänzen.'],
      ],
    ],
  },
  focus_power: {
    axis: 2,
    pillars: [
      [
        ['Eş zamanlı tepe yük', 'Peak simultaneous load', 'Gleichzeitige Spitzenlast'],
        ['Yıllık ortalama tüketim düşük görünse bile şebeke bağlantısını ve trafo kapasitesini belirleyen şey anlık tepe güçtür.', 'Grid connections and transformer sizing are dictated by coincident peak power draw rather than annual average consumption.', 'Netzanschluss und Transformatoren richten sich nach der gleichzeitigen Spitzenleistung statt nach dem Jahresdurchschnitt.'],
      ],
      [
        ['Şebeke bağlantı süresi', 'Interconnection lead times', 'Dauer des Netzanschlusses'],
        ['Yeni kapasite izinleri yıllar sürebildiği için mevcut bağlantıdan güvenli biçimde daha fazla iş çıkaran çözümler hızla değer yaratır.', 'Because new grid upgrades can take years, technologies unlocking usable capacity on existing feeds alter investment timelines immediately.', 'Da Netzausbauten Jahre dauern können, gewinnen Lösungen zur besseren Nutzung bestehender Anschlüsse sofort an Wert.'],
      ],
      [
        ['Esneklik ve depolama dengesi', 'Storage and load flexibility', 'Speicher und Lastverschiebung'],
        ['Batarya yatırımı ile enerji yoğun işleri farklı saatlere kaydırmanın işçilik ve kesinti maliyeti aynı dönemde kıyaslanmalıdır.', 'Storage capex must be weighed against the operational and staffing cost of shifting industrial loads across tariff hours.', 'Speicherinvestitionen sind über denselben Zeitraum mit den Betriebskosten verschobener Produktionszeiten zu vergleichen.'],
      ],
      [
        ['Saha güvenliği ve koruma', 'Grid protection and safety', 'Netzschutz und Betriebssicherheit'],
        ['Endüstriyel tesislerde ve şebeke ekipmanlarında hata toleransı, arıza izolasyonu ve düzenleyici sertifikasyon zorunlu eşiktir.', 'Fault isolation, protection relay coordination and utility compliance remain non-negotiable gates for deployment.', 'Fehlerabschaltung, Schutztechnik und Netzkonformität sind zwingende Voraussetzungen für jeden Praxiseinsatz.'],
      ],
    ],
    tabs: [
      [
        ['Veri merkezleri, elektrikli filo depoları ve sanayi tesisleri büyürken en büyük engel çoğu zaman arsa veya ekipman değil, şebeke bağlantı sırasıdır.', 'For expanding data centres, fleet depots and factories, grid connection queues often block projects long before land or machinery.', 'Für wachsende Rechenzentren, Fahrzeugdepots und Werke ist oft die Warteschlange beim Netzanschluss das größte Hindernis.'],
        ['Güç elektroniği, trafo izleme, talep esnekliği ve yerel depolama yazılımları bu darboğazı doğrudan hedef alır.', 'Power electronics, transformer monitoring, automated load orchestration and storage controls directly address this bottleneck.', 'Leistungselektronik, Transformatorüberwachung, Laststeuerung und Speichersysteme setzen genau an diesem Engpass an.'],
      ],
      [
        ['Laboratuvar verimlilik yüzdesinin yanında çevrim ömrü, bozulma eğrisi, yardımcı soğutma tüketimi ve kurulum maliyetini birlikte inceleriz.', 'Alongside conversion efficiency, we examine cycle degradation, auxiliary cooling draw, Balance-of-System costs and installation labour.', 'Neben dem Wirkungsgrad prüfen wir Alterungskurven, Eigenverbrauch für Kühlung sowie Montage- und Systemnebenkosten.'],
        ['Gerçek yük profilleriyle yapılan saha kayıtları, sabit yük altında yapılan kısa testlerden çok daha açıklayıcıdır.', 'Field logs captured under variable industrial load profiles carry far greater weight than steady-state bench runs.', 'Messreihen unter schwankenden realen Lastprofilen sind weit aussagekräftiger als kurze Tests bei konstanter Last.'],
      ],
      [
        ['Sermaye planlamasında sertifikasyon testleri, ilk saha kurulumunun garanti karşılığı ve tedarik zinciri süreleri açıkça görünmelidir.', 'Funding plans need clear visibility into certification testing, warranty reserves for initial field units and component lead times.', 'Im Finanzierungsplan sollten Zertifizierungen, Rückstellungen für erste Feldanlagen und Lieferzeiten klar ausgewiesen sein.'],
        ['Müşterinin yatırım geri dönüş süresini sübvansiyonsuz temel tarifelerle de hesaplayabilmesini önemseriz.', 'We test whether customer payback still holds under baseline tariffs without relying solely on temporary subsidies.', 'Wir prüfen, ob sich die Lösung für Kunden auch ohne zeitlich begrenzte Förderprogramme rechnet.'],
      ],
    ],
    rows: [
      [
        ['Kapasite kazanımı', 'Capacity unlocked', 'Nutzbare Anschlussleistung'],
        ['Mevcut şebeke sınırını aşmadan devreye alınan ek kilovat yük', 'Additional kilowatts served safely within existing connection limits', 'Zusätzlich versorgte Leistung innerhalb bestehender Anschlussgrenzen'],
        ['Yalnızca laboratuvarda ölçülen anlık çevrim verimi', 'Instantaneous inverter efficiency at a single optimal load point', 'Kurzzeitiger Spitzenwirkungsgrad im einzelnen Arbeitspunkt'],
        ['Yardımcı soğutma ve bekleme kayıpları hesaba dahil mi?', 'Are standby losses and auxiliary thermal loads included?', 'Sind Bereitschaftsverluste und Kühlaufwand eingerechnet?'],
      ],
      [
        ['Ömür boyu birim maliyet', 'Lifecycle unit cost', 'Lebenszykluskosten'],
        ['Kurulum, bakım ve kapasite kaybı dahil teslim edilen megavatsaat maliyeti', 'Delivered cost per megawatt-hour including installation, maintenance and degradation', 'Kosten je gelieferter Megawattstunde inklusive Montage, Wartung und Alterung'],
        ['Yalnızca hücre veya modül fabrika çıkış fiyatı', 'Ex-works cell or module price excluding balance of system', 'Reiner Modulpreis ab Werk ohne Systemtechnik und Einbau'],
        ['Beşinci yılda kullanılabilir kapasite hangi seviyede kalıyor?', 'What usable capacity remains in year five under realistic cycling?', 'Welche nutzbare Kapazität verbleibt im fünften Betriebsjahr?'],
      ],
      [
        ['Devreye alma hızı', 'Deployment lead time', 'Einführungsdauer'],
        ['Saha keşfinden izinli canlı çalışmaya kadar geçen toplam hafta', 'Weeks from site survey to utility-compliant live operation', 'Wochen von der Standortprüfung bis zum freigegebenen Betrieb'],
        ['Atölyede tek ünitenin montaj süresi', 'Workshop assembly time of an isolated unit', 'Reine Montagezeit einer einzelnen Einheit in der Werkstatt'],
        ['Şebeke operatörü onayı hangi standart testleri şart koşuyor?', 'Which grid-code certifications gate customer sign-off?', 'Welche Netzanschlussprüfungen verlangt der Verteilnetzbetreiber?'],
      ],
    ],
    faqs: [
      [
        ['Şebeke yazılımları ve enerji yönetim sistemleri de bu kapsamda değerlendiriliyor mu?', 'Do grid software and industrial load-management teams fit alongside hardware ventures?', 'Gehören neben Hardware auch Netzsoftware und Lastmanagementsysteme hierher?'],
        ['Evet. Trafo, batarya, üretim tesisi veya filo şarj yüklerini gerçek zamanlı yöneterek bağlantı yatırımını optimize eden yazılımlar bu eksenin önemli bir parçasıdır.', 'Yes. Software that orchestrates transformers, storage, industrial loads or fleet charging to defer costly grid upgrades fits directly.', 'Ja. Software zur Steuerung von Transformatoren, Speichern, Industrieanlagen oder Ladeparks passt unmittelbar in diesen Schwerpunkt.'],
      ],
      [
        ['Regülasyon farkları ülke bazında ölçeklenmeyi nasıl etkiler?', 'How should founders address differing national grid regulations?', 'Wie gehen Gründungsteams mit unterschiedlichen nationalen Netzregeln um?'],
        ['İlk hedef pazardaki bağlantı kurallarını somut olarak bilmenizi ve ürünün hangi bölümünün yazılım ayarlarıyla diğer şebeke kurallarına uyarlandığını göstermenizi bekleriz.', 'Show concrete mastery of your initial market’s grid code and clarify which product modules adapt via configuration for subsequent jurisdictions.', 'Zeigen Sie die genaue Kenntnis Ihres Startmarkts und erläutern Sie, welche Teile sich per Konfiguration an andere Netzregeln anpassen.'],
      ],
      [
        ['İlk saha denemesi olmadan laboratuvar prototipiyle başvurulabilir mi?', 'Can we introduce a power electronics venture before our first utility field trial?', 'Ist eine Vorstellung vor dem ersten Feldtest am Stromnetz möglich?'],
        ['Evet. Laboratuvar yük testlerinizi, güvenlik sertifikasyonu yol haritanızı ve ilk endüstriyel saha kurulumu için gereken bütçeyi açıkça paylaşabilirsiniz.', 'Yes. Share load-bank measurements, your certification roadmap and the exact budget required to reach a first industrial site trial.', 'Ja. Nennen Sie Ihre Prüfstandswerte, den Zertifizierungsfahrplan und das Budget für die erste Pilotanlage im Feld.'],
      ],
    ],
  },
  focus_centres: {
    axis: 2,
    pillars: [
      [
        ['Güç ve soğutma yoğunluğu', 'Power and thermal density', 'Leistungs- und Kühldichte'],
        ['Kabin başı güç tüketimi yükseldiğinde hava soğutmadan sıvı soğutmaya geçiş tüm tesis mimarisini değiştirir.', 'Rising kilowatt density per rack shifts facilities from air handling to liquid cooling loops and redesigned power distribution.', 'Steigende Leistung je Schrank verschiebt die Technik von Luftkühlung zu Flüssigkühlung und neuer Stromverteilung.'],
      ],
      [
        ['Devreye alma takvimi', 'Time to billable capacity', 'Zeit bis zur nutzbaren Kapazität'],
        ['Bina tamamlandığı halde trafo, jeneratör veya soğutma grubu bekleyen her ay yüksek sabit sermaye maliyeti doğurur.', 'Every month a finished hall waits on transformers, switchgear or chillers locks up capital without billable megawatts.', 'Jeder Monat, in dem eine fertige Halle auf Schaltanlagen oder Kühlung wartet, bindet Kapital ohne vermietbare Leistung.'],
      ],
      [
        ['Su ve enerji verimliliği', 'Water and PUE trade-offs', 'Wasser- und Energieeinsatz'],
        ['Soğutma elektriğini düşürürken su tüketimini veya bakım karmaşıklığını artıran sistemler yerel iklim koşullarıyla birlikte değerlendirilmelidir.', 'Systems cutting cooling electricity at the expense of water draw or maintenance risk must be judged under local climate peaks.', 'Lösungen, die Kühlstrom sparen, aber Wasserbedarf oder Wartungsrisiken erhöhen, müssen unter lokalen Klimaspitzen geprüft werden.'],
      ],
      [
        ['Kesintisiz bakım yapılabilirliği', 'Live serviceability', 'Wartung im laufenden Betrieb'],
        ['Tek bir pompa, valf veya güç modülü değiştirilirken komşu kabinlerin çalışmaya devam edebilmesi işletme kabul şartıdır.', 'Operators require hot-swappable modules and leak-safe isolation so servicing one rack never interrupts adjacent workloads.', 'Betreiber verlangen wartbare Module ohne Unterbrechung benachbarter Schränke im laufenden Betrieb.'],
      ],
    ],
    tabs: [
      [
        ['Veri merkezi yatırımlarında metrekare büyüklüğü tek başına anlam taşımaz. Gerçek kapasite, şebekeden çekilebilen güç ile dışarı atılabilen ısının en küçük olanıyla sınırlıdır.', 'In data-centre operations, floor area says little on its own. True capacity equals whichever limit binds first between delivered grid power and heat rejection.', 'Im Rechenzentrum sagt die Grundfläche allein wenig aus. Die nutzbare Kapazität wird durch die engere Grenze aus Stromzufuhr und Wärmeabfuhr bestimmt.'],
        ['Mevcut bir tesiste kabin yoğunluğunu güvenle artıran modüler çözümler, sıfırdan inşaat izinlerini beklemeye göre yıllarca zaman kazandırabilir.', 'Modular retrofits that safely raise rack density inside existing halls can save years compared with greenfield permitting.', 'Nachrüstbare Lösungen für höhere Schrankdichten in bestehenden Hallen können gegenüber Neubauten Jahre einsparen.'],
      ],
      [
        ['Soğutma, güç dağıtımı, modüler tesis üretimi veya kapasite orkestrasyonu geliştiren ekiplerde yaz tepe sıcaklığındaki tam yük verilerine bakarız.', 'Across cooling, power distribution, modular build and telemetry startups, we examine full-load performance under peak summer ambient conditions.', 'Bei Kühlung, Stromverteilung, Modulbau und Betriebssoftware prüfen wir Volllastdaten unter sommerlichen Spitzentemperaturen.'],
        ['Sızıntı önleme, yedeklilik senaryosu ve saha teknisyeninin arızaya müdahale süresi yatırım incelememizin somut sorularıdır.', 'Leak containment, redundancy failover and technician mean-time-to-repair are central operational questions in our review.', 'Leckageschutz, Redundanzverhalten und Reparaturzeiten für Techniker vor Ort sind zentrale Prüffragen.'],
      ],
      [
        ['Sermaye çoğunlukla tam ölçekli kabin test düzeneği, endüstriyel güvenilirlik sertifikaları ve ilk canlı salon kurulumu için kullanılır.', 'Capital typically funds full-rack thermal test loops, industrial reliability certifications and initial live-hall pilot deployments.', 'Kapital fließt meist in vollwertige Schrankprüfstände, Sicherheitszertifikate und erste Installationen im Livebetrieb.'],
        ['Tedarikçinin tek parça satışı yerine tekrarlayan izleme, bakım veya modüler genişleme ekonomisini nasıl kurduğunu inceleriz.', 'We evaluate how unit margins evolve across hardware delivery, commissioning and recurring maintenance or control software.', 'Wir betrachten, wie sich Margen über Hardwarelieferung, Inbetriebnahme und laufende Überwachung entwickeln.'],
      ],
    ],
    rows: [
      [
        ['Nihai kapasite', 'Deliverable capacity', 'Nutzbare Leistung'],
        ['Yılın en sıcak gününde kesintisiz soğutulabilen bilişim megavatı', 'Sustained IT megawatts cooled reliably on the hottest design day', 'Dauerhaft kühlbare IT-Leistung am heißesten Auslegungstag'],
        ['Boş salon metrekaresi veya kış ayı ortalama verim değeri', 'Gross hall floor area or winter-average efficiency ratio', 'Bruttogrundfläche oder durchschnittlicher Winterwirkungsgrad'],
        ['Yaz tepe sıcaklığında su ve ek elektrik tüketimi ne oluyor?', 'How do water draw and parasitic power behave at summer peak?', 'Wie verhalten sich Wasser- und Eigenstrombedarf an Hitzetagen?'],
      ],
      [
        ['Kurulum ve dönüşüm', 'Retrofit disruption', 'Umrüstaufwand'],
        ['Çalışan salonda kabin başına devreye alma süresi ve duruş kaybı', 'Per-rack installation hours and downtime inside an active hall', 'Einbauzeit und Ausfallwirkung je Schrank in einer laufenden Halle'],
        ['Yalnızca sıfırdan inşa edilen özel binada uygulanabilme', 'Compatibility restricted to bespoke greenfield halls', 'Einsatz nur in speziell dafür geplanten Neubauten möglich'],
        ['Mevcut yükseltilmiş döşeme veya boru hattı taşıma sınırını aşıyor mu?', 'Does equipment weight or piping exceed existing slab and floor limits?', 'Überschreiten Gewicht oder Leitungen die Traglast bestehender Böden?'],
      ],
      [
        ['Arıza izolasyonu', 'Fault containment', 'Fehlerbegrenzung'],
        ['Pompa veya sensör arızasında tek kabinde yalıtım ve değişim süresi', 'Minutes to isolate and swap a failed module without neighbour impact', 'Minuten bis zur Isolierung und zum Tausch ohne Nachbarausfall'],
        ['Arızasız varsayılan ideal akış simülasyonu', 'Steady-state CFD simulation assuming zero component failure', 'Strömungssimulation ohne Berücksichtigung von Bauteilausfällen'],
        ['Saha teknisyeni özel üretici ekipmanı olmadan müdahale edebiliyor mu?', 'Can on-site technicians service the unit with standard tools?', 'Kann das Betriebspersonal vor Ort mit Standardwerkzeugen eingreifen?'],
      ],
    ],
    faqs: [
      [
        ['Yalnızca soğutma donanımı mı yoksa veri merkezi işletim yazılımları da inceleniyor mu?', 'Do you evaluate data-centre orchestration and capacity software alongside physical hardware?', 'Prüfen Sie neben Kühl- und Stromhardware auch Betriebssoftware für Rechenzentren?'],
        ['Atıl güç marjlarını güvenle kullanıma açan, arıza tahmini yapan veya iş yükünü enerji kapasitesine göre dağıtan yazılımlar doğrudan kapsamdadır.', 'Software that safely reclaims stranded power margins, predicts thermal faults or schedules workloads against grid limits is directly relevant.', 'Software, die ungenutzte Leistungsreserven sicher erschließt oder Arbeitslasten nach Stromgrenzen steuert, gehört direkt dazu.'],
      ],
      [
        ['Büyük veri merkezi işletmecilerinin uzun onay süreçlerine karşı nasıl bir ilk adım beklenir?', 'What early validation is realistic before hyperscale or colocation procurement sign-off?', 'Welcher frühe Nachweis ist vor langen Einkaufsprozessen großer Betreiber realistisch?'],
        ['Gerçek ısı yükü üreten tam ölçekli tek kabinlik test düzeneğinde uzun süreli kararlılık ve arıza senaryosu kayıtları güçlü bir ilk kanıttır.', 'Sustained thermal load-bank testing at full single-rack scale, complete with induced fault-recovery logs, provides strong initial evidence.', 'Dauerläufe an einem voll belasteten Prüfschrank inklusive dokumentierter Störfalltests liefern einen belastbaren Erstnachweis.'],
      ],
      [
        ['Gayrimenkul geliştirme projeleri bu teknoloji alanına girer mi?', 'Do pure real-estate or shell-building projects fall under this focus area?', 'Fallen reine Immobilien- oder Bauprojekte unter diesen Schwerpunkt?'],
        ['Hayır. Odağımız arsa veya bina geliştirmeden ziyade güç, soğutma, şebeke etkileşimi ve sistem verimliliğini değiştiren mühendislik teknolojileridir.', 'No. Our focus is on replicable engineering in power, thermal systems, interconnect and operational software rather than property development.', 'Nein. Unser Fokus liegt auf skalierbarer Technik für Strom, Kühlung, Vernetzung und Steuerung statt auf reiner Immobilienentwicklung.'],
      ],
    ],
  },
  focus_cloud: {
    axis: 2,
    pillars: [
      [
        ['Taahhüt ve atıl kapasite', 'Reserved vs idle capacity', 'Reservierung und Leerlauf'],
        ['Uzun vadeli indirim sözleşmeleri dalgalı iş yüklerinde aylarca boş kalan sunucu faturasına dönüşebilir.', 'Multi-year reservation discounts often mask months of idle compute paid for outside brief demand peaks.', 'Mehrjährige Rabattverträge verdecken bei schwankender Last oft monatelang bezahlte, aber ungenutzte Kapazität.'],
      ],
      [
        ['Veri çıkış ve ağ gideri', 'Data egress and transfer tax', 'Datentransfer- und Abrufkosten'],
        ['Depolama ve işlem birim fiyatı ucuz görünse de bölgeler ve sağlayıcılar arası veri aktarımı toplam faturayı büyütebilir.', 'Low headline compute or storage rates frequently omit cross-zone and egress charges that dominate production bills.', 'Niedrige Grundpreise für Speicher oder Rechenzeit blenden oft hohe Gebühren für Datenübertragungen zwischen Zonen aus.'],
      ],
      [
        ['Taşınabilirlik ve kilitlenme', 'Portability and lock-in', 'Übertragbarkeit und Bindung'],
        ['Özel sağlayıcı servislerine sıkı bağımlılık müşterinin pazarlık gücünü ve yedeklilik seçeneklerini sınırlar.', 'Deep coupling to proprietary cloud primitives raises switching costs and complicates multi-region resilience.', 'Starke Abhängigkeit von proprietären Zusatzdiensten erhöht Wechselkosten und erschwert Ausfallsicherheit.'],
      ],
      [
        ['İşlem başına birim maliyet', 'Cost per completed business unit', 'Kosten je erledigtem Geschäftsvorgang'],
        ['Sunucu saati yerine tamamlanan sipariş, sorgu veya işlenen kayıt başına toplam bulut giderini ölçüt alırız.', 'We normalise cloud spend by completed customer orders, queries or processed records rather than raw instance hours.', 'Wir messen Cloud-Ausgaben an abgeschlossenen Bestellungen, Abfragen oder Datensätzen statt an reinen Serverstunden.'],
      ],
    ],
    tabs: [
      [
        ['Kurumsal ekipler bulut ortamına geçtikten sonra performans darboğazlarının ve fatura artışlarının hangi servisten kaynaklandığını izlemekte zorlanır.', 'Once enterprise workloads scale in the cloud, teams frequently struggle to trace latency spikes and bill inflation to specific services.', 'Mit wachsender Cloud-Nutzung fällt es Unternehmen oft schwer, Latenzspitzen und Kostenanstiege einzelnen Diensten zuzuordnen.'],
        ['Veritabanı motorları, orkestrasyon katmanları, önbellekleme ve gözlemlenebilirlik araçları aynı donanımdan çok daha yüksek verim çıkarabilir.', 'Storage engines, workload schedulers, caching layers and low-overhead observability tools can multiply output on identical instances.', 'Datenbank-Engines, Ablaufsteuerung, Zwischenspeicher und schlanke Überwachungswerkzeuge holen aus denselben Instanzen deutlich mehr Leistung.'],
      ],
      [
        ['Girişimin yazılımının yalnızca faturayı raporlamakla kalmayıp gecikmeyi veya kaynak tüketimini otomatik ve güvenli biçimde düşürüp düşürmediğine bakarız.', 'We distinguish passive billing dashboards from systems primitives that actively and safely reduce compute, memory or network consumption.', 'Wir unterscheiden reine Kostenberichte von Systemlösungen, die Rechen-, Speicher- oder Netzwerkbedarf aktiv und sicher senken.'],
        ['Üretim trafiği altında geri alma güvenliği ve veri kaybı olmaması en kritik teknik kabul koşuludur.', 'Zero data loss and deterministic rollback under live production traffic spikes remain the decisive engineering bar.', 'Verlustfreie Datenhaltung und sicheres Zurückschalten unter realen Lastspitzen sind die entscheidende technische Hürde.'],
      ],
      [
        ['Açık standartlarla uyumlu çalışan ve geliştiricinin dakikalar içinde kendi ortamında deneyebildiği altyapı yazılımları daha hızlı benimsenir.', 'Infrastructure software compatible with open interfaces that engineers can benchmark on non-production workloads in minutes adopts faster.', 'Infrastruktursoftware mit offenen Schnittstellen, die Entwickler rasch an Testlasten prüfen können, setzt sich schneller durch.'],
        ['Sermaye kullanımında kurumsal güvenlik sertifikaları, çok bölgeli dayanıklılık testleri ve geliştirici belgelerinin olgunlaştırılması öne çıkar.', 'Capital often supports multi-region chaos testing, enterprise compliance audits and self-serve engineering documentation.', 'Kapital finanziert häufig Ausfalltests über mehrere Regionen, Sicherheitsprüfungen und präzise Entwicklerdokumentation.'],
      ],
    ],
    rows: [
      [
        ['Gerçek tasarruf', 'Net bill impact', 'Tatsächliche Gesamtkosten'],
        ['Ağ aktarımı ve lisans dahil tamamlanan iş başına toplam fatura', 'All-in compute, storage, egress and tool fee per completed transaction', 'Gesamtrechnung inklusive Transfer und Lizenz je abgeschlossenem Vorgang'],
        ['Yalnızca tekil sanal makine saatlik liste indirimi', 'Headline hourly instance discount ignoring idle time and egress', 'Stundenrabatt auf Einzelinstanzen ohne Leerlauf und Datentransfer'],
        ['Trafik üç katına çıktığında ve düştüğünde birim maliyet nasıl değişiyor?', 'How does unit cost behave across both peak surges and quiet hours?', 'Wie entwickeln sich die Stückkosten bei Lastspitzen und in Ruhezeiten?'],
      ],
      [
        ['Sistem ek yükü', 'Runtime overhead', 'Systembelastung'],
        ['Aracın kendisinin tükettiği işlemci, bellek ve ek kuyruk gecikmesi', 'CPU, memory and tail-latency overhead added by the tool itself', 'Eigener Prozessor-, Speicher- und Latenzbedarf des Werkzeugs'],
        ['Yüksüz ortamda ölçülen ortalama gecikme', 'Median latency measured on an idle test cluster', 'Durchschnittslatenz auf einem unbelasteten Testsystem'],
        ['Yüzde doksan dokuzuncu dilim gecikmesi üretimde korunuyor mu?', 'Does 99th-percentile tail latency hold under noisy-neighbour contention?', 'Bleibt die Antwortzeit auch im 99. Perzentil unter Nachbarlast stabil?'],
      ],
      [
        ['Geçiş güvenliği', 'Adoption reversibility', 'Sichere Umstellung'],
        ['Kesintisiz devreye alma ve dakikalar içinde eski yapıya dönebilme', 'Zero-downtime cutover with tested minutes-level rollback', 'Unterbrechungsfreie Einführung mit getesteter schneller Rückkehr'],
        ['Tüm uygulama kodunun baştan yazılmasını gerektiren geçiş', 'Migration requiring a multi-month application rewrite', 'Umstellung, die einen mehrmonatigen Umbau der Anwendung erzwingt'],
        ['Veri biçimi açık standartlarda dışa aktarılabiliyor mu?', 'Do stored data formats remain exportable in open standards?', 'Bleiben gespeicherte Daten in offenen Formaten exportierbar?'],
      ],
    ],
    faqs: [
      [
        ['Açık kaynak çekirdekli bulut altyapı girişimleri değerlendiriliyor mu?', 'Do you consider open-source cloud infrastructure ventures?', 'Kommen Open-Source-Unternehmen im Cloud-Bereich infrage?'],
        ['Evet. Açık kaynak benimsenmesini kurumsal yönetim, güvenlik, yedeklilik ve öngörülebilir işletme değeriyle birleştiren modelleri dikkatle inceleriz.', 'Yes. We examine how open-source adoption pairs with clear enterprise reliability, governance or managed operational value.', 'Ja. Wir prüfen, wie sich offene Verbreitung mit verlässlichem Betrieb, Sicherheit und wirtschaftlichem Mehrwert für Unternehmen verbindet.'],
      ],
      [
        ['Büyük bulut sağlayıcılarının benzer bir özellik çıkarması riskini nasıl değerlendiriyorsunuz?', 'How do you view the risk of major cloud providers bundling a similar feature?', 'Wie bewerten Sie das Risiko, dass große Cloud-Anbieter ähnliche Funktionen nachbilden?'],
        ['Farklı sağlayıcılar ve kurum içi sistemler arasında tarafsız çalışabilen veya derin veri motoru mimarisi gerektiren çözümler bu riske karşı daha dayanıklıdır.', 'Solutions operating portably across providers and on-premise estates, or built on deep storage and runtime primitives, prove far more durable.', 'Anbieterübergreifende Werkzeuge und tiefgreifende Speicher- oder Laufzeitarchitekturen sind deutlich widerstandsfähiger als reine Oberflächenaufsätze.'],
      ],
      [
        ['Erken aşamada kaç kurumsal müşteri kanıtı aranır?', 'How many enterprise deployments do you expect at an early stage?', 'Wie viele Unternehmenskunden erwarten Sie in einer frühen Phase?'],
        ['Sayıdan çok bir veya iki gerçek iş yükünde ölçülmüş öncesi ve sonrası kaynak tüketimi ile geçiş süresinin şeffaf kaydı önemlidir.', 'One or two real production workloads with transparent before-and-after resource logs tell us far more than dozens of superficial sign-ups.', 'Ein bis zwei reale Produktivlasten mit klaren Vorher-Nachher-Messungen sagen mehr aus als zahlreiche unverbindliche Testkonten.'],
      ],
    ],
  },
  focus_security: {
    axis: 3,
    pillars: [
      [
        ['Uyarı yorgunluğu ve gürültü', 'Alert fatigue and deduplication', 'Warnungsflut und Doppelmeldungen'],
        ['Analistin önüne binlerce tekrar eden bildirim düşüren araçlar korumayı artırmak yerine gerçek saldırıyı gizler.', 'Tools generating thousands of duplicate alerts bury real compromises under analyst triage backlog.', 'Werkzeuge mit tausenden Wiederholungsmeldungen verdecken echte Angriffe hinter wachsenden Prüfrückständen.'],
      ],
      [
        ['Çözülen olay başına maliyet', 'Cost per resolved incident', 'Kosten je geklärtem Vorfall'],
        ['Lisans bedelinin yanına güvenlik ekibinin doğrulama ve müdahale için harcadığı insan saatini koyarak değerlendirme yaparız.', 'True security economics combine software licensing with analyst hours spent investigating and remediating distinct incidents.', 'Zur Lizenzgebühr rechnen wir stets die Arbeitszeit hinzu, die Fachkräfte für Prüfung und Behebung einzelner Vorfälle aufwenden.'],
      ],
      [
        ['Kimlik ve en az yetki sınırı', 'Identity and least-privilege isolation', 'Identität und minimale Rechte'],
        ['Çoğu ihlal çalınan geçerli oturumlardan yayıldığı için kimlik doğrulama ile bağlama özel işlem yetkisinin ayrılması kritiktir.', 'Because breaches routinely spread via valid credentials, isolating authentication from context-bound action permissions limits blast radius.', 'Da Angriffe oft gültige Zugangsdaten nutzen, begrenzt die Trennung von Anmeldung und kontextgebundener Einzelberechtigung den Schaden.'],
      ],
      [
        ['Üretimi durdurmadan koruma', 'Non-disruptive enforcement', 'Schutz ohne Betriebsausfall'],
        ['Meşru işlemleri yanlışlıkla kilitleyen güvenlik katmanları ekipler tarafından devre dışı bırakılır.', 'Security controls that block legitimate operations or add brittle latency quickly get bypassed by engineering teams.', 'Sicherheitsmechanismen, die reguläre Abläufe blockieren, werden im Betriebsalltag rasch umgangen oder abgeschaltet.'],
      ],
    ],
    tabs: [
      [
        ['Kurumlar ortalama onlarca güvenlik aracını aynı anda lisansladığı halde araçlar arası bağlam kopukluğu nedeniyle olay müdahalesi gecikir.', 'Enterprises often license dozens of point security tools yet still suffer slow containment because identity, endpoint and cloud signals stay fragmented.', 'Unternehmen nutzen oft dutzende Sicherheitswerkzeuge parallel, verlieren aber Zeit, weil Identitäts-, Endgeräte- und Cloud-Signale getrennt bleiben.'],
        ['Yeni bir güvenlik ürününün mevcut iş akışında bir adımı sadeleştirmesi veya bir saldırı yüzeyini yapısal olarak kapatması gerekir.', 'A compelling new product either eliminates an entire class of exposure structurally or collapses manual analyst correlation work.', 'Eine überzeugende Lösung schließt entweder eine Angriffsfläche konstruktiv oder reduziert manuellen Abgleich für das Sicherheitsteam spürbar.'],
      ],
      [
        ['Girişimlerde ham yakalama iddiası yerine yanlış pozitif oranını, kök neden birleştirme başarısını ve devreye alma süresini inceleriz.', 'We evaluate false-positive rates, root-cause grouping accuracy and time-to-value during deployment ahead of broad detection slogans.', 'Wir prüfen Fehlalarmquoten, Bündelung gleicher Ursachen und Einführungsaufwand statt allgemeiner Erkennungsversprechen.'],
        ['Aracın kendisinin hangi erişim yetkilerini istediği ve kendi güvenlik mimarisinin nasıl denetlendiği de temel inceleme konumuzdur.', 'We also scrutinise what privileges the security tool itself demands and how its own attack surface is hardened.', 'Ebenso prüfen wir, welche Zugriffsrechte das Sicherheitswerkzeug selbst verlangt und wie seine eigene Architektur abgesichert ist.'],
      ],
      [
        ['Sermaye kullanımında bağımsız sızma testleri, kurumsal uyumluluk denetimleri ve gerçek saldırı simülasyonlarıyla doğrulama öncelik taşır.', 'Capital plans commonly support independent red-team validation, compliance attestations and low-friction enterprise deployment engineering.', 'Kapital fließt vorrangig in unabhängige Sicherheitsprüfungen, Nachweise für regulierte Kunden und reibungsarme Integration.'],
        ['Satış döngüsünde deneme kurulumundan tam üretime geçiş oranını ve müşterinin aracı aktif politikayla çalıştırma payını izleriz.', 'In early commercial traction, we track how many pilots graduate from passive monitoring mode into active enforcement.', 'Bei frühen Kunden betrachten wir, wie viele Installationen vom reinen Beobachtungsmodus in die aktive Durchsetzung wechseln.'],
      ],
    ],
    rows: [
      [
        ['Analist verimliliği', 'Analyst triage load', 'Prüfaufwand im Team'],
        ['Ayrı kök nedene indirgenmiş olay başına doğrulama dakikası', 'Minutes to verify and contain one deduplicated root-cause incident', 'Minuten bis zur Klärung eines zusammengefassten Einzelvorfalls'],
        ['Panelde üretilen toplam ham uyarı veya günlük satırı sayısı', 'Total raw alert or log volume displayed on a dashboard', 'Gesamtzahl ungefilterter Warnmeldungen in einer Übersicht'],
        ['Yüz uyarıdan kaçı gerçek müdahale gerektiriyor, kaçı yanlış alarm?', 'Out of one hundred alerts, how many require real action versus false alarms?', 'Wie viele von hundert Meldungen erfordern tatsächlich einen Eingriff?'],
      ],
      [
        ['Yayılım engelleme', 'Blast-radius containment', 'Schadensbegrenzung'],
        ['Ele geçirilen bir hesabın erişebileceği sistem ve veri sınırı', 'Strict boundary of data and actions reachable from one compromised token', 'Enge Grenze erreichbarer Daten bei einem kompromittierten Zugang'],
        ['Yalnızca çevre güvenlik duvarı arkasında tam güven varsayımı', 'Perimeter-only checks assuming internal network traffic is trusted', 'Reine Außengrenzenprüfung bei blindem Vertrauen im internen Netz'],
        ['Bir şirketteki yetki başka bir müşteri ortamına sıçrayabiliyor mu?', 'Is cross-tenant lateral movement structurally impossible by design?', 'Ist eine Ausweitung von Rechten über Mandantengrenzen konstruktiv ausgeschlossen?'],
      ],
      [
        ['Operasyonel uyum', 'Deployment friction', 'Betriebsverträglichkeit'],
        ['Aktif koruma modunda çalışan müşteri kurulumlarının oranı', 'Share of customer deployments running in active enforcement mode', 'Anteil produktiver Installationen im aktiven Schutzmodus'],
        ['Yalnızca izleme modunda bırakılmış pasif deneme kurulumları', 'Shelfware installations left permanently in passive log-only mode', 'Installationen, die dauerhaft nur im passiven Protokollmodus verbleiben'],
        ['Devreye alma sırasında meşru iş akışlarında kesinti yaşandı mı?', 'How are policy changes staged to prevent blocking legitimate work?', 'Wie werden Regeländerungen getestet, ohne reguläre Arbeit zu blockieren?'],
      ],
    ],
    faqs: [
      [
        ['Uyumluluk belgesi hazırlayan yazılımlar ile teknik savunma araçlarını nasıl ayırıyorsunuz?', 'How do you distinguish compliance-checklist tools from substantive security engineering?', 'Wie unterscheiden Sie reine Nachweiswerkzeuge von technischer Sicherheitsarchitektur?'],
        ['Denetim raporunu kolaylaştırmak yararlıdır ancak asıl önceliğimiz gerçek saldırı yüzeyini veya müdahale süresini ölçülebilir biçimde azaltan teknik çözümlerdir.', 'Audit automation has utility, yet we prioritise engineering that measurably shrinks attack surfaces or containment times.', 'Dokumentationshilfen sind nützlich, unser Schwerpunkt liegt jedoch auf Technik, die Angriffsflächen oder Reaktionszeiten messbar senkt.'],
      ],
      [
        ['Güvenlik girişimi başvururken müşteri saldırı verilerini paylaşmalı mı?', 'Should a founder share customer incident logs in an application?', 'Sollen im Erstgespräch Vorfallsdaten von Kunden geteilt werden?'],
        ['Kesinlikle hayır. Müşteri kimliklerini ve gerçek olay kayıtlarını asla paylaşmayın. Kendi laboratuvar veya anonimleştirilmiş kıyaslama sonuçlarınızı aktarın.', 'Never. Keep all customer identities and live incident logs strictly confidential, using synthetic or anonymised benchmark runs instead.', 'Keinesfalls. Teilen Sie niemals Kundennamen oder echte Vorfallsprotokolle, sondern anonymisierte oder synthetische Testergebnisse.'],
      ],
      [
        ['Açık kaynak güvenlik araçları ticari girişim olarak değerlendirilir mi?', 'Can open-source security projects build durable commercial ventures?', 'Können Open-Source-Sicherheitswerkzeuge tragfähige Unternehmen bilden?'],
        ['Evet. Şeffaf denetlenebilir kod güvenlik alanında büyük güven sağlar. Kurumsal yönetim, politika dağıtımı ve merkezi denetim katmanları güçlü ticari değer üretir.', 'Yes. Inspectable code builds deep practitioner trust, while fleet policy management, auditability and enterprise integration anchor commercial value.', 'Ja. Einsehbarer Quellcode schafft Vertrauen, während zentrale Richtliniensteuerung und Unternehmensanbindung den geschäftlichen Wert tragen.'],
      ],
    ],
  },
  focus_software: {
    axis: 3,
    pillars: [
      [
        ['Geçiş ve veri taşıma yükü', 'Migration and implementation drag', 'Umstellungs- und Migrationsaufwand'],
        ['Kurumsal yazılımda abonelik bedelinden daha büyük maliyet çoğu zaman eski veriyi temizleme, uyarlama ve ekip eğitimidir.', 'In enterprise software, data cleansing, workflow customisation and staff retraining routinely outweigh first-year subscription fees.', 'Bei Unternehmenssoftware übersteigen Datenbereinigung, Anpassung und Schulung oft die Lizenzgebühr des ersten Jahres.'],
      ],
      [
        ['Tamamlanan görev oranı', 'Workflow completion rate', 'Anteil abgeschlossener Vorgänge'],
        ['Satılan koltuk sayısına değil, çalışanların e-posta veya tabloya geri dönmeden uygulama içinde bitirdiği gerçek iş sayısına bakarız.', 'We measure tasks completed end-to-end inside the software without staff falling back to spreadsheets or email chains.', 'Wir messen Vorgänge, die vollständig in der Anwendung abgeschlossen werden, ohne Rückfall in Tabellenblätter oder E-Mail-Ketten.'],
      ],
      [
        ['Güncelleme dayanıklılığı', 'Upgrade-safe customisation', 'Updatefeste Anpassbarkeit'],
        ['Her müşteriye özel yazılan kırılgan yamalar yeni sürüm geçişlerini kilitler ve yazılım şirketini hizmet ajansına dönüştürür.', 'Brittle per-client code forks block upgrades and quietly turn a software company into a low-margin consultancy.', 'Individuelle Sonderprogrammierung je Kunde blockiert Updates und verwandelt ein Softwarehaus schleichend in ein Projektgeschäft.'],
      ],
      [
        ['Veri izolasyonu ve yetki netliği', 'Tenant isolation and permissions', 'Mandantentrennung und Rechte'],
        ['Çok şirketli kullanımda yedekleme bağımsızlığı, rol sınırları ve denetim izi kurumsal satın almanın temel kapısıdır.', 'Independent backup recovery, clear role separation and audit trails gate enterprise procurement sign-off.', 'Unabhängige Datensicherung, klare Rollenabgrenzung und Prüfpfade entscheiden über die Freigabe im Unternehmenseinkauf.'],
      ],
    ],
    tabs: [
      [
        ['Şirketler yeni bir yazılım satın aldığında asıl sınav üçüncü ayda başlar. İstisnai bir sipariş, kısmi iade veya departmanlar arası onay geldiğinde esnek olmayan yazılımlar tıkanır.', 'The real test of enterprise software arrives when edge cases hit, such as split deliveries, partial refunds or cross-department approvals.', 'Die Bewährungsprobe betrieblicher Software beginnt bei Sonderfällen wie Teillieferungen, Gutschriften oder abteilungsübergreifenden Freigaben.'],
        ['Kullanıcıyı cezalandırmayan hata kurtarma yolları ve yalın ekran metinleri destek yükünü doğrudan düşürür.', 'Clear error recovery, accessible keyboard flows and plain interface language directly cut support tickets and onboarding time.', 'Verständliche Fehlerbehebung, gute Tastaturbedienung und klare Sprache senken Schulungs- und Supportaufwand unmittelbar.'],
      ],
      [
        ['İkinci ve üçüncü müşteri kurulumunda kurucunun bizzat kaç saat harcadığını ve hangi adımların ürün içinde otomatikleştiğini inceleriz.', 'We examine how many founder hours the second and third customer deployments require versus the first, and what became self-serve configuration.', 'Wir prüfen, wie viel Zeit das Team beim zweiten und dritten Kunden im Vergleich zur Ersteinführung noch manuell aufwenden muss.'],
        ['Aktif kullanıcı başına tamamlanan işlem sıklığı ve yıllık yenileme davranışı ürünün vazgeçilmezliğini gösterir.', 'Cohort retention of core weekly workflows and clean renewal economics demonstrate genuine operational embedding.', 'Regelmäßige Nutzung der Kernabläufe in festen Kundengruppen zeigt, ob die Software im Alltag wirklich verankert ist.'],
      ],
      [
        ['Sermayenin satış ekibini erken büyütmekten önce kurulum süresini kısaltan ürün mimarisine ve güvenilir veri katmanına gitmesini tercih ederiz.', 'Before scaling sales headcount, capital works hardest when eliminating onboarding bottlenecks and hardening data isolation.', 'Vor einem schnellen Vertriebsausbau wirkt Kapital am besten dort, wo es Einführungsaufwand senkt und die Datenarchitektur härtet.'],
        ['Müşteri destek taleplerinin konularına göre dağılımı, ürün yol haritasının en dürüst pusulasıdır.', 'Categorised customer support logs often provide the most honest roadmap for engineering investment.', 'Ausgewertete Supportanfragen liefern oft den ehrlichsten Wegweiser für die nächste Entwicklungsstufe.'],
      ],
    ],
    rows: [
      [
        ['Benimsenme derinliği', 'Adoption depth', 'Nutzungstiefe'],
        ['Uygulama içinde uçtan uca sonuçlanan haftalık iş akışı oranı', 'Share of target workflows completed end-to-end weekly in-app', 'Anteil wöchentlich vollständig in der Software erledigter Vorgänge'],
        ['Sözleşmede tanımlı toplam kullanıcı hesabı sayısı', 'Total provisioned seat count on an annual contract', 'Gesamtzahl angelegter Benutzerkonten laut Vertrag'],
        ['Çalışanlar hangi istisnai durumda hâlâ dış tablolara dönüyor?', 'Which exception cases still force staff back into manual spreadsheets?', 'Bei welchen Ausnahmefällen weichen Beschäftigte noch auf Tabellen aus?'],
      ],
      [
        ['Kurulum ölçeklenebilirliği', 'Onboarding scalability', 'Einführungsaufwand'],
        ['İkinci ve beşinci müşteride canlıya geçişe kadar harcanan ekip saati', 'Implementation hours required from contract to live use on client five', 'Stundenaufwand vom Vertrag bis zum Produktivstart beim fünften Kunden'],
        ['Kurucunun elle kurduğu tek vitrin müşteri örneği', 'Bespoke first deployment hand-built by the founding engineers', 'Einzelprojekt, das vom Gründungsteam manuell eingerichtet wurde'],
        ['Özel uyarlamalar yeni sürüm yayınlandığında bozulmadan çalışıyor mu?', 'Do customer configurations survive version upgrades untouched?', 'Bleiben Kundenanpassungen bei Versionswechseln ohne Nacharbeit stabil?'],
      ],
      [
        ['Birim brüt katkı', 'True gross margin', 'Reale Deckungsbeiträge'],
        ['Bulut altyapısı, kurulum ve sürekli destek düşüldükten sonraki katkı', 'Subscription revenue minus hosting, onboarding labour and ongoing support', 'Aboerlöse abzüglich Infrastruktur, Einführungsarbeit und laufendem Support'],
        ['Kurulum emeğini dışarıda bırakan kağıt üzerindeki yazılım marjı', 'Headline software margin excluding unbilled implementation hours', 'Rechnerische Softwaremarge ohne unberechneten Einführungsaufwand'],
        ['Müşteri kendi verisini istediği an eksiksiz dışa aktarabiliyor mu?', 'Can a customer export its complete records cleanly at any time?', 'Kann ein Kunde seinen Datenbestand jederzeit vollständig exportieren?'],
      ],
    ],
    faqs: [
      [
        ['Dikey bir sektöre odaklanan kurumsal yazılımlar bu alanda değerlendirilir mi?', 'Are vertical enterprise software ventures for specific industries included here?', 'Gehört auch Branchensoftware für einzelne Wirtschaftszweige in dieses Feld?'],
        ['Evet. Sağlık, üretim, inşaat, lojistik veya eğitim gibi dikey sektörlerde somut iş akışı darboğazını çözen yazılımlar doğrudan kapsamdadır.', 'Yes. Vertical applications solving deep operational workflows in manufacturing, logistics, construction, healthcare or education fit directly.', 'Ja. Fachanwendungen für Fertigung, Logistik, Bauwesen, Gesundheit oder Bildung gehören unmittelbar in diesen Bereich.'],
      ],
      [
        ['Yapay zekâ özelliği eklenmiş her kurumsal yazılım öncelikli midir?', 'Does adding an AI assistant automatically make enterprise software compelling?', 'Macht eine KI-Funktion allein eine Unternehmenssoftware bereits attraktiv?'],
        ['Hayır. Önemli olan kullanılan terim değil, kullanıcının doğrulama yükünü ve hata maliyetini düşürerek toplam iş süresini gerçekten kısaltmasıdır.', 'No. We look at net time saved after human verification and error correction rather than whether an interface embeds a language model.', 'Nein. Entscheidend ist die tatsächliche Zeit- und Fehlerersparnis inklusive menschlicher Nachprüfung statt bloßer Schlagworte.'],
      ],
      [
        ['Ücretsiz deneme kullanıcıları mı yoksa ücretli pilotlar mı daha güçlü kanıttır?', 'How do you weigh free self-serve users against paid pilots?', 'Wie gewichten Sie kostenlose Testnutzer gegenüber bezahlten Pilotprojekten?'],
        ['Gerçek iş verisiyle her hafta tekrar çalışan küçük bir ekip grubu, binlerce pasif ücretsiz kayıttan çok daha güçlü bir sinyaldir.', 'A small cohort running real weekly operations on their own data signals far stronger product fit than thousands of inactive sign-ups.', 'Eine kleine Gruppe, die jede Woche reale Arbeitsvorgänge abwickelt, ist aussagekräftiger als tausende inaktive Registrierungen.'],
      ],
    ],
  },
  focus_finance: {
    axis: 3,
    pillars: [
      [
        ['Mutabakat ve istisna yükü', 'Reconciliation and exceptions', 'Abstimmung und Sonderfälle'],
        ['Ödeme geçmek kolaydır ancak kısmi iade, kur farkı, ters ibraz ve vergi kırılımlarını hatasız eşleştirmek asıl mühendislik sorunudur.', 'Initiating a payment is simple compared with reconciling partial refunds, chargebacks, FX legs and tax splits without manual intervention.', 'Eine Zahlung auszulösen ist einfach, doch Teilerstattungen, Rückbuchungen, Währungen und Steuern fehlerfrei abzugleichen ist die eigentliche Hürde.'],
      ],
      [
        ['Kayıp ve inceleme sonrası birim gelir', 'Net margin after losses and ops', 'Ertrag nach Ausfällen und Prüfung'],
        ['İşlem hacmi yerine ağ komisyonları, dolandırıcılık kayıpları ve manuel uyum incelemesi düşüldükten sonra kalan net katkıya bakarız.', 'Rather than gross payment volume, we track net take-rate after scheme fees, fraud losses and manual compliance review.', 'Statt des Bruttozahlungsvolumens betrachten wir den Nettoertrag nach Netzwerkgebühren, Betrugsausfällen und manueller Prüfung.'],
      ],
      [
        ['Düzenleyici izin ve saklama sınırı', 'Regulatory perimeter and custody', 'Aufsichtsrechtliche Grenzen'],
        ['Kimin fon tuttuğu, kimin kayıt eşleştirdiği ve hangi lisanslı kuruluşla çalışıldığı ilk günden şeffaf kurgulanmalıdır.', 'Clear separation between ledger software and regulated fund custody determines auditability and market expansion speed.', 'Eine klare Trennung zwischen Buchungssoftware und regulierter Geldverwahrung entscheidet über Prüfbarkeit und Skalierung.'],
      ],
      [
        ['Kesintisiz defter bütünlüğü', 'Idempotent ledger integrity', 'Widerspruchsfreie Buchführung'],
        ['Ağ kesintisi veya tekrar gönderilen isteklerde çift tahsilat yapmayan çift taraflı kayıt mimarisi zorunlu temeldir.', 'Double-entry immutability and strict idempotency under network retries are foundational requirements for financial infrastructure.', 'Revisionssichere doppelte Buchführung und Schutz vor Doppelbuchungen bei Netzstörungen sind zwingende Grundlagen.'],
      ],
    ],
    tabs: [
      [
        ['Pazaryerleri, sınır ötesi tedarik zincirleri ve abonelik işletmeleri büyüdükçe finans ekipleri banka dökümleriyle sipariş kayıtları arasındaki farkları elle kapatmak zorunda kalır.', 'As marketplaces, B2B supply chains and subscription businesses scale, finance teams drown in manual reconciliation between bank files and order systems.', 'Mit wachsendem Geschäft verbringen Finanzteams auf Marktplätzen und im Handel oft Tage mit dem manuellen Abgleich zwischen Bankdaten und Bestellungen.'],
        ['Finansal altyapı yazılımlarının değeri, ay sonu kapanış süresini ve açıklanamayan bakiye farklarını ölçülebilir biçimde sıfıra yaklaştırmasıyla ortaya çıkar.', 'Infrastructure value shows up when month-end close shrinks from weeks to hours and unexplained ledger discrepancies vanish.', 'Der Wert guter Finanzinfrastruktur zeigt sich, wenn Monatsabschlüsse statt Wochen nur Stunden dauern und offene Differenzen verschwinden.'],
      ],
      [
        ['Girişimlerde yalnızca brüt işlem hacmine bakmayız. Hatalı eşleşen kayıt oranını, manuel müdahale süresini ve hata kurtarma izlenebilirliğini inceleriz.', 'We look past gross transaction volume to inspect exception rates, manual review minutes per thousand transactions and audit-log completeness.', 'Wir blicken hinter das Transaktionsvolumen auf Ausnahmequoten, manuellen Prüfaufwand je tausend Buchungen und lückenlose Prüfpfade.'],
        ['Düzenlemeye tabi ortaklarla kurulan sözleşme ve sorumluluk dağılımının netliği yatırım değerlendirmemizin ayrılmaz parçasıdır.', 'Clarity on regulatory responsibilities between the software vendor, partner institutions and end merchants is essential.', 'Klare Zuständigkeiten zwischen Softwareanbieter, lizenzierten Partnerinstituten und Händlern sind fester Teil unserer Prüfung.'],
      ],
      [
        ['Sermaye çoğunlukla güvenlik sertifikaları, çoklu banka ve muhasebe entegrasyonları ile yüksek erişilebilirlik altyapısına yönlendirilir.', 'Equity capital typically funds security certifications, direct clearing or ERP integrations and multi-region high-availability engineering.', 'Kapital fließt meist in Sicherheitszertifikate, direkte Bank- und Buchhaltungsanbindungen sowie hochverfügbare Systemarchitekturen.'],
        ['Teşvikli veya zararına komisyonla şişirilmiş hacim yerine sürdürülebilir işlem başı birim ekonomiyi tercih ederiz.', 'We prefer sustainable per-reconciled-order economics over volume inflated by negative-margin fee subsidies.', 'Wir bevorzugen tragfähige Stückerträge je abgeglichenem Vorgang gegenüber künstlich subventioniertem Zahlungsvolumen.'],
      ],
    ],
    rows: [
      [
        ['Mutabakat doğruluğu', 'Reconciliation precision', 'Abgleichgenauigkeit'],
        ['İnsan müdahalesi olmadan uçtan uca kapanan sipariş ve ödeme oranı', 'Share of multi-leg orders reconciled automatically end-to-end', 'Anteil mehrstufiger Bestellungen mit vollautomatischem Abschluss'],
        ['İade ve uyuşmazlıkları dışarıda bırakan brüt işlem hacmi', 'Headline gross transaction volume ignoring refunds and suspense accounts', 'Bruttovolumen ohne Rückerstattungen und offene Klärungskonten'],
        ['İstisna kuyruğuna düşen bir kaydın çözülmesi kaç dakika sürüyor?', 'How many staff minutes does resolving one exception record require?', 'Wie viele Arbeitsminuten erfordert die Klärung eines Ausnahmefalls?'],
      ],
      [
        ['Net birim katkı', 'Net transaction margin', 'Nettobeitrag je Vorgang'],
        ['Ağ ücreti, kayıp karşılığı ve uyum incelemesi sonrası kalan net gelir', 'Revenue retained after scheme fees, fraud losses and compliance ops', 'Verbleibender Ertrag nach Netzwerkgebühren, Ausfällen und Prüfaufwand'],
        ['Doğrudan maliyetler düşülmeden yazılan brüt komisyon oranı', 'Gross fee percentage before scheme costs and chargeback losses', 'Bruttoprovision vor Abzug von Gebühren und Ausfallkosten'],
        ['Hacim artarken manuel uyum ekibi aynı hızda büyümek zorunda mı?', 'Does compliance headcount scale sub-linearly as volume grows?', 'Wächst der Prüfaufwand langsamer als das abgewickelte Volumen?'],
      ],
      [
        ['Sistem dayanıklılığı', 'Ledger resilience', 'Systemzuverlässigkeit'],
        ['Banka veya ağ gecikmesinde sıfır çift kayıt ve otomatik telafi izi', 'Zero duplicate postings under upstream timeouts with full audit trail', 'Keine Doppelbuchungen bei Verbindungsabbrüchen und lückenloser Prüfpfad'],
        ['Yalnızca normal çalışma saatlerindeki ortalama API yanıt süresi', 'Average API response time during fault-free hours', 'Durchschnittliche Antwortzeit ohne Störfälle bei Partnerbanken'],
        ['Dış ödeme ağı kesildiğinde bekleyen işlemler nasıl güvenli kuyruğa alınıyor?', 'How are in-flight settlements queued safely when an external rail degrades?', 'Wie werden laufende Buchungen bei Ausfall eines Zahlungswegs sicher gepuffert?'],
      ],
    ],
    faqs: [
      [
        ['Tüketici kredisi veya kripto spekülasyon modelleri bu alana dahil midir?', 'Are consumer lending apps or speculative token schemes part of this focus?', 'Fallen Verbraucherkredit-Apps oder spekulative Token-Modelle in dieses Feld?'],
        ['Hayır. Odağımız bilanço riski veya spekülasyondan ziyade kurumsal ödeme, mutabakat, hazine, vergi uyumu ve finansal veri altyapısı mühendisliğidir.', 'No. We focus on B2B financial infrastructure, reconciliation, treasury, tax compliance and ledger engineering rather than balance-sheet lending or speculation.', 'Nein. Unser Schwerpunkt liegt auf technischer Finanzinfrastruktur, Abstimmung, Treasury und Steuerkonformität statt auf Kreditrisiken oder Spekulation.'],
      ],
      [
        ['Henüz kendi ödeme lisansı olmayan yazılım girişimleri başvurabilir mi?', 'Can software infrastructure teams operating outside regulated fund custody apply?', 'Können Softwareanbieter ohne eigene Zahlungsinstitutslizenz vorstellig werden?'],
        ['Evet. Fon saklamadan muhasebe, mutabakat, fatura doğrulama ve orkestrasyon katmanında çalışan teknik yazılımlar güçlü ve ölçeklenebilir bir model sunar.', 'Yes. Non-custodial ledger, reconciliation, billing and orchestration layers often scale cleanly across jurisdictions without regulatory balance-sheet drag.', 'Ja. Reine Softwarelösungen für Buchungsabgleich, Rechnungsprüfung und Steuerung lassen sich oft besonders klar über Ländergrenzen skalieren.'],
      ],
      [
        ['Finansal doğruluk kanıtı ilk görüşmede nasıl gösterilebilir?', 'What evidence best demonstrates ledger reliability in an initial briefing?', 'Wie lässt sich Buchungszuverlässigkeit im Erstgespräch belegen?'],
        ['Müşteri isimlerini gizleyerek işlenen karmaşık senaryo türlerini, otomatik eşleşme oranını ve ay sonu kapanış süresindeki azalmayı paylaşabilirsiniz.', 'Share redacted metrics on multi-leg scenario coverage, automatic match rates and reductions in customer month-end close time.', 'Zeigen Sie anonymisierte Werte zu abgedeckten Sonderfällen, automatischen Trefferquoten und verkürzten Monatsabschlüssen.'],
      ],
    ],
  },
  focus_ads: {
    axis: 3,
    pillars: [
      [
        ['Gerçek artımlı satış kanıtı', 'Incremental lift measurement', 'Nachweis zusätzlicher Käufe'],
        ['Zaten satın alacak müşteriye gösterilen reklamı başarı saymak yerine kontrol grubuna göre kazanılan ek siparişi ölçüt alırız.', 'True advertising technology distinguishes incremental orders caused by a campaign from baseline purchases that would occur anyway.', 'Gute Werbetechnik trennt tatsächlich zusätzlich ausgelöste Bestellungen von Käufen, die auch ohne Anzeige erfolgt wären.'],
      ],
      [
        ['Gizlilik uyumlu ölçümleme', 'Privacy-preserving attribution', 'Datenschutzkonforme Messung'],
        ['Üçüncü taraf izleme çerezlerine dayanmayan toplu kullanıcı grubu, deney tasarımı ve nedensel ölçüm modelleri kalıcı altyapı değerine sahiptir.', 'Causal holdout testing and aggregated cohort models remain durable as third-party cross-site tracking erodes.', 'Kontrollgruppentests und aggregierte Modelle bleiben tragfähig, ohne auf personenbezogene Drittanbieter-Verfolgung angewiesen zu sein.'],
      ],
      [
        ['Açık artırma gecikmesi ve maliyet', 'Bidding compute efficiency', 'Latenzen und Rechenkosten'],
        ['Milisaniyeler içinde çalışan teklif motorlarında sunucu ve ağ faturası, kazanılan reklam marjını eritebilen doğrudan bir kısıttır.', 'In real-time bidding and serving, cloud inference and network costs per thousand requests directly govern net margin.', 'Bei Echtzeitentscheidungen im Millisekundenbereich bestimmen Server- und Netzwerkkosten je tausend Anfragen unmittelbar die Marge.'],
      ],
      [
        ['Sahte trafik ve envanter kalitesi', 'Fraud and inventory integrity', 'Schutz vor Scheinverkehr'],
        ['Bot trafiğini, görünmeyen yerleşimleri ve şişirilmiş tıklamaları erken eleyen doğrulama mekanizmaları bütçe israfını önler.', 'Filtering automated bot traffic and non-viewable placements protects advertiser unit economics at the source.', 'Die frühe Erkennung automatisierter Zugriffe und unsichtbarer Platzierungen schützt Werbebudgets vor Streuverlusten.'],
      ],
    ],
    tabs: [
      [
        ['Reklamverenler farklı platformların kendi panellerinde aynı satışı ayrı ayrı sahiplendiğini görür ancak toplam kasanın neden aynı oranda büyümediğini açıklamakta zorlanır.', 'Advertisers routinely see multiple ad platforms claim credit for the exact same conversion while total store revenue barely moves.', 'Werbetreibende erleben häufig, dass mehrere Plattformen denselben Kauf jeweils für sich verbuchen, während der Gesamtumsatz kaum steigt.'],
        ['Mevsimsellik, indirim dönemleri ve mevcut müşteri sadakati ayrıştırılmadığında reklam bütçesi verimsiz kanallara kilitlenir.', 'Without separating seasonality, price promotions and returning customers, budgets stay locked into low-lift channels.', 'Ohne Trennung von Saisoneffekten, Rabattaktionen und Stammkunden fließen Budgets leicht in unwirksame Kanäle.'],
      ],
      [
        ['Girişimlerde tıklama veya son temas raporlaması yerine rastgele ayrılmış kontrol gruplarıyla kanıtlanmış artımlı katkı sonuçlarını inceleriz.', 'We look for randomised holdout or geo-experiment validation showing net incremental margin net of ad spend and uncertainty bands.', 'Wir prüfen Ergebnisse aus sauberen Kontrollgruppen- oder Regionaltests inklusive Konfidenzintervallen und Werbekosten.'],
        ['Kişisel veri mevzuatına tam uyum ve üçüncü taraf tanımlayıcı olmadan çalışabilme mimarisi temel teknik şarttır.', 'Architectures operating cleanly within strict data-protection rules without covert fingerprinting stand on durable legal ground.', 'Architekturen, die strenge Datenschutzvorgaben ohne verdeckte Nutzerverfolgung einhalten, bieten eine tragfähige Grundlage.'],
      ],
      [
        ['Sermaye planında düşük gecikmeli veri işleme altyapısı, deney istatistiği motoru ve doğrudan reklamveren veya yayıncı entegrasyonları öne çıkar.', 'Capital typically supports low-latency serving infrastructure, causal inference engines and direct publisher or commerce integrations.', 'Kapital finanziert vor allem schnelle Auslieferungsinfrastruktur, statistische Testmodelle und direkte Schnittstellen zu Handel und Medien.'],
        ['Tahmin aralıklarındaki belirsizliği müşteriden gizlemeyen dürüst karar destek arayüzlerini özellikle değerli buluruz.', 'Decision interfaces that surface confidence intervals honestly rather than false single-decimal certainty build lasting enterprise trust.', 'Oberflächen, die Unsicherheitsbereiche offen ausweisen statt Scheingenauigkeit vorzutäuschen, schaffen langfristiges Kundenvertrauen.'],
      ],
    ],
    rows: [
      [
        ['Nedensel etki', 'Causal incrementality', 'Zusätzliche Wirkung'],
        ['Reklam görmeyen eşdeğer kontrol grubuna kıyasla net ek katkı', 'Net incremental gross margin over an unexposed holdout group', 'Zusätzlicher Deckungsbeitrag gegenüber einer unbelichteten Kontrollgruppe'],
        ['Platformun kendi kendine atfettiği tıklama veya son temas satışı', 'Platform self-attributed clicks or last-touch conversion counts', 'Vom Werbenetzwerk selbst zugerechnete Klicks oder Letztkontakte'],
        ['Mevsimsel talep artışında kontrol grubunun davranışı ne gösterdi?', 'How did the unexposed control group behave during seasonal peaks?', 'Wie verhielt sich die Kontrollgruppe während saisonaler Nachfragespitzen?'],
      ],
      [
        ['Altyapı birim maliyeti', 'Serving unit cost', 'Infrastrukturkosten'],
        ['Bin karar isteği başına sunucu, model ve veri aktarım gideri', 'Compute and network cost per million real-time scoring requests', 'Rechen- und Netzwerkkosten je Million bewerteter Echtzeitanfragen'],
        ['Bulut faturasını dışarıda bırakan brüt medya komisyonu', 'Gross media take-rate before inference and bidding cloud bills', 'Bruttoprovision ohne Abzug der Serverkosten für Gebotsberechnungen'],
        ['Yanıt süresi bütçesi aşıldığında sistem hangi güvenli varsayılana dönüyor?', 'What fallback triggers when scoring approaches strict millisecond timeouts?', 'Welcher Rückfallmechanismus greift bei drohender Zeitüberschreitung?'],
      ],
      [
        ['Veri ve gizlilik uyumu', 'Privacy durability', 'Datenschutzfestigkeit'],
        ['Kişisel izleme gerektirmeyen toplulaştırılmış deney doğruluğu', 'Measurement accuracy using aggregated, consent-compliant signals only', 'Messgenauigkeit allein auf Basis aggregierter, rechtskonformer Signale'],
        ['Tarayıcı kısıtlarıyla işlevsiz kalan üçüncü taraf çerez takibi', 'Cross-site identifier matching vulnerable to browser privacy blocks', 'Seitenübergreifende Kennungen, die durch Browserregeln entfallen'],
        ['Müşteri verisi başka reklamverenlerin modellerini eğitmek için karıştırılıyor mu?', 'Are advertiser datasets strictly isolated from competitors’ models?', 'Bleiben die Daten einzelner Werbekunden strikt voneinander getrennt?'],
      ],
    ],
    faqs: [
      [
        ['Medya ajansı hizmetleri ile reklam teknolojisi yazılımını nasıl ayırıyorsunuz?', 'Do you invest in digital marketing agencies or strictly technology infrastructure?', 'Beteiligen Sie sich auch an Agenturen oder ausschließlich an Technologieanbietern?'],
        ['Yalnızca ölçeklenebilir ölçüm, açık artırma altyapısı, envanter doğrulama ve gizlilik uyumlu karar yazılımlarını inceleriz. Ajans hizmetleri kapsam dışıdır.', 'We focus strictly on software infrastructure for measurement, serving, verification and privacy-safe optimisation rather than agency services.', 'Wir betrachten ausschließlich skalierbare Software für Messung, Auslieferung und Qualitätsprüfung, keine Agenturdienstleistungen.'],
      ],
      [
        ['Küçük bütçeli reklamverenlerde kontrol grubu deneyi nasıl kurulabilir?', 'How can startups validate incrementality when sample sizes are modest?', 'Wie gelingt ein Wirkungsnachweis bei kleineren Werbebudgets?'],
        ['Bölgesel veya zaman dilimi bazlı dönüşümlü deneylerle istatistiksel güven aralığını açıkça hesaplayıp belirsizlik payını dürüstçe raporlayan yaklaşımlara bakarız.', 'Switched geo or time-window experiments that explicitly report statistical power and minimum detectable lift provide honest grounding.', 'Zeitlich oder regional wechselnde Vergleichstests mit offen ausgewiesener statistischer Trennschärfe liefern eine ehrliche Basis.'],
      ],
      [
        ['Perakende medya ağları bu alanın kapsamına girer mi?', 'Does retail media infrastructure sit within this technology field?', 'Zählt technische Infrastruktur für Handelsmedien zu diesem Bereich?'],
        ['Evet. Mağaza veya pazaryeri içi arama, sponsorlu ürün sıralama ve kapalı devre satış ölçümleme altyapıları doğrudan bu alandadır.', 'Yes. On-site search auction engines, closed-loop attribution and privacy-safe merchant reporting tools fit directly here.', 'Ja. Auktions-, Auslieferungs- und Messsysteme für Handelsplattformen gehören unmittelbar in dieses Technologiefeld.'],
      ],
    ],
  },
  focus_robotics: {
    axis: 4,
    pillars: [
      [
        ['Ürün değişim ve ayar süresi', 'Changeover and reprogramming time', 'Umrüst- und Einrichtzeit'],
        ['Tek parçada hızlı çalışan bir robot kolu, karma siparişlerde her saat ayar bekliyorsa vardiya çıktısını düşürür.', 'A robot fast on uniform items loses its advantage if mixed orders demand frequent manual teaching or fixture swaps.', 'Ein bei Einzelteilen schneller Roboter verliert seinen Vorteil, wenn gemischte Aufträge ständiges Umrüsten erfordern.'],
      ],
      [
        ['Teslim edilebilir vardiya çıktısı', 'Dispatchable shift output', 'Versandfertige Schichtleistung'],
        ['Tek hareketin saniyesine değil, tüm vardiya boyunca yeniden işleme gerektirmeden tamamlanan sağlam iş adedine bakarız.', 'We measure defect-free units completed across a full shift, inclusive of jams, resets and human assists.', 'Entscheidend ist die fehlerfreie Stückzahl über eine ganze Schicht inklusive Störungen, Neustarts und Handgriffen.'],
      ],
      [
        ['Saha güvenliği ve mevcut hat uyumu', 'Brownfield cell integration', 'Integration in bestehende Anlagen'],
        ['Mevcut konveyör, güvenlik kafesi ve fabrika yazılımına haftalarca tesis kapatmadan bağlanabilmek ticari kabul şartıdır.', 'Fitting into existing floor space, safety interlocks and PLC signals without multi-week plant shutdowns drives adoption.', 'Der Einbau in vorhandene Flächen, Sicherheitskreise und Steuerungen ohne wochenlangen Stillstand entscheidet über den Kauf.'],
      ],
      [
        ['Bakım ve yedek parça sürekliliği', 'Maintenance and mean time to recovery', 'Wartung und Wiederanlauf'],
        ['Fabrika teknisyeninin dakikalar içinde devreye sokabildiği modüler tasarım, uzaktan uzman bekleyen sistemden üstündür.', 'Systems recoverable in minutes by plant technicians outperform fragile cells waiting on specialist field engineers.', 'Anlagen, die das Werkspersonal in Minuten wieder starten kann, schlagen Systeme mit langem Spezialisteneinsatz.'],
      ],
    ],
    tabs: [
      [
        ['Üretim ve lojistik tesislerinde sipariş çeşitliliği artarken sabit otomasyon hatları esneklik sınırına dayanır.', 'In factories and warehouses facing high SKU mix, rigid fixed-automation cells struggle whenever packaging or part geometry shifts.', 'Bei wachsender Variantenvielfalt stoßen starr programmierte Automationszellen bei jedem Formatwechsel an Grenzen.'],
        ['Algılama, kuvvet kontrolü ve hızlı görev tanımı yazılımları robotik hücrelerin küçük parti üretimde de ekonomik çalışmasını sağlar.', 'Vision guidance, force sensing and low-code task adaptation bring automation economics to smaller batch runs.', 'Bildverarbeitung, Kraftregelung und schnelle Aufgabenanpassung machen Automation auch für kleinere Losgrößen wirtschaftlich.'],
      ],
      [
        ['Fuar veya laboratuvar videosu yerine gerçek toz, ışık değişimi ve deforme ambalaj altındaki tam vardiya kayıtlarını inceleriz.', 'Rather than staged demo videos, we review full-shift logs under real factory dust, variable lighting and deformed packaging.', 'Statt gestellter Vorführvideos prüfen wir vollständige Schichtprotokolle unter Staub, wechselndem Licht und verformten Verpackungen.'],
        ['Robotun takıldığı durumda insan operatöre nasıl güvenli devir yaptığı ve hattın geri kalanını kilitleyip kilitlemediği kritik sorudur.', 'How gracefully the cell hands exceptions to an operator without starving downstream stations is a decisive design test.', 'Wichtig ist, wie sicher die Zelle Ausnahmen an Beschäftigte übergibt, ohne nachfolgende Stationen lahmzulegen.'],
      ],
      [
        ['Sermaye planında donanım tedarik döngüsü, güvenlik sertifikasyonu, kurulum ekibi ve yedek parça stok yükü gerçekçi hesaplanmalıdır.', 'Capital allocation must account for hardware working capital, safety certification, commissioning labour and field spares.', 'Der Kapitalbedarf muss Vorfinanzierung von Bauteilen, Sicherheitsprüfungen, Montageaufwand und Ersatzteilhaltung realistisch abbilden.'],
        ['İkinci ve üçüncü tesiste kurulum süresinin ne kadar kısaldığı, özel mühendislik projesinden ölçeklenebilir ürüne geçişin en net kanıtıdır.', 'Shrinking commissioning days between site one and site three proves transition from custom integration to a repeatable product.', 'Sinkende Einrichtzeiten zwischen dem ersten und dritten Standort belegen den Schritt vom Einzelprojekt zum skalierbaren Produkt.'],
      ],
    ],
    rows: [
      [
        ['Gerçek hat verimi', 'Full-shift throughput', 'Reale Schichtleistung'],
        ['Sekiz saatlik vardiyada duruşlar ve geçişler dahil sağlam çıktı', 'Net defect-free units per eight-hour shift including changeovers and stops', 'Fehlerfreie Einheiten je Achtstundenschicht inklusive Umrüstung und Störungen'],
        ['İdeal parçayla ölçülen tek çevrim saniyesi', 'Peak single-pick cycle time on an ideal reference object', 'Maximale Taktzeit eines einzelnen Griffs unter Idealbedingungen'],
        ['Saatte kaç kez operatör müdahalesi veya sıfırlama gerekiyor?', 'How many human interventions occur per hundred operating hours?', 'Wie viele Bedienereingriffe sind je hundert Betriebsstunden nötig?'],
      ],
      [
        ['Devreye alma maliyeti', 'Deployment economics', 'Einführungskosten'],
        ['Donanım, güvenlik entegrasyonu, öğretme ve bakım dahil toplam bedel', 'Total cell cost including safety guarding, PLC integration and maintenance', 'Gesamtkosten aus Hardware, Sicherheitsintegration, Einrichten und Wartung'],
        ['Yalnızca çıplak robot kolu veya sensör donanım fiyatı', 'Bare robotic arm hardware price excluding integration and tooling', 'Reiner Kaufpreis des Roboterarms ohne Greifer und Anlagenintegration'],
        ['Yeni bir ürün çeşidi hatta kaç dakikada tanıtılabiliyor?', 'Can a line supervisor onboard a new SKU in minutes without coding?', 'Kann die Schichtleitung ein neues Produktformat in Minuten selbst einlernen?'],
      ],
      [
        ['Kurtarma ve süreklilik', 'Fault recovery', 'Störungsbehebung'],
        ['Arıza anında fabrika ekibinin elle akışı sürdürebilme süresi', 'Minutes for plant staff to clear a fault or switch to manual bypass', 'Minuten bis zur Störungsbehebung oder manuellen Überbrückung vor Ort'],
        ['Uzaktan üretici mühendisi bağlanana kadar tamamen duran hat', 'Complete line halt awaiting remote vendor engineer intervention', 'Vollständiger Linienstopp bis zur Fernwartung durch den Hersteller'],
        ['Aşınan tutucu ve sarf parçalarının değişim periyodu nedir?', 'What is the wear lifetime and swap cost of grippers and consumables?', 'Welche Standzeit und Austauschkosten haben Greifer und Verschleißteile?'],
      ],
    ],
    faqs: [
      [
        ['Robot donanımı üretmeyen algılama ve kontrol yazılımı ekipleri bu alana girer mi?', 'Do robotics perception, motion-planning and cell-control software teams fit here?', 'Gehören auch reine Softwareteams für Bildverarbeitung und Robotersteuerung dazu?'],
        ['Evet. Mevcut endüstriyel robotların ayar süresini kısaltan ve değişken parçalarla güvenilir çalışmasını sağlayan yazılımlar yüksek kaldıraç üretir.', 'Yes. Software enabling standard industrial arms to handle part variability and rapid changeovers unlocks major brownfield value.', 'Ja. Software, die Standardroboter für wechselnde Bauteile und schnelle Umrüstung befähigt, schafft in bestehenden Werken hohen Nutzen.'],
      ],
      [
        ['Donanım kiralama modeli mi yoksa doğrudan satış modeli mi tercih ediliyor?', 'Do you prefer Robotics-as-a-Service leasing or upfront equipment sales?', 'Bevorzugen Sie Mietmodelle oder den klassischen Anlagenverkauf?'],
        ['Sözleşme biçiminden çok nakit geri dönüş süresine, bakım yükümlülüğüne ve finansman maliyetinin birim marjı eritip eritmediğine bakarız.', 'Rather than billing format, we examine working-capital payback, maintenance liability and true unit margin over the equipment lifecycle.', 'Entscheidend ist nicht die Vertragsform, sondern Kapitalbindung, Wartungsrisiko und reale Marge über die Lebensdauer der Anlage.'],
      ],
      [
        ['Tek bir pilot tesisteki çalışma başvuru için yeterli kanıt sunar mı?', 'Is one industrial pilot cell enough evidence for an initial conversation?', 'Reicht eine einzelne Pilotzelle im Werk für ein erstes Gespräch aus?'],
        ['Evet. Gerçek vardiya koşullarında tutulmuş müdahale sıklığı, çevrim süresi ve kurulum emeği kayıtları çok değerli bir başlangıçtır.', 'Yes, provided logs honestly capture full-shift throughput, human assist frequency and the engineering hours spent commissioning the cell.', 'Ja, sofern Schichtleistung, Eingriffshäufigkeit und der tatsächliche Einrichtaufwand ehrlich protokolliert sind.'],
      ],
    ],
  },
  focus_mobility: {
    axis: 4,
    pillars: [
      [
        ['Yolculu ve yüklü kullanım oranı', 'Revenue-carrying utilisation', 'Nutzlast- und Fahrgastauslastung'],
        ['Boş kat edilen test kilometresi yerine vardiya ve talep dalgalanmaları boyunca taşınan gerçek yük veya yolcu birim maliyetini ölçeriz.', 'Economics hinge on paid passenger or cargo trips across uneven daily demand peaks rather than empty autonomous test miles.', 'Wirtschaftlichkeit bemisst sich an bezahlten Fahrten über schwankende Tageszeiten statt an leer zurückgelegten Testkilometern.'],
      ],
      [
        ['Operasyon alanı ve hava sınırları', 'Operational design domain', 'Abgegrenzter Einsatzbereich'],
        ['Liman, maden, depo sahası veya yerleşke gibi sınırları tanımlı güzergahlarda yağmur, toz ve gece koşullarındaki süreklilik belirleyicidir.', 'Bounded yards, ports, mines and campuses reward reliable all-weather uptime far earlier than unconstrained city traffic.', 'In Häfen, Werksgeländen, Minen und auf Campusflächen zählt wetterfeste Verfügbarkeit im klar definierten Einsatzgebiet.'],
      ],
      [
        ['Uzaktan gözetim ve destek oranı', 'Remote supervision ratio', 'Betreuungsschlüssel im Betrieb'],
        ['Her araç için ekran başında bir operatör bekliyorsa işçilik tasarrufu oluşmaz. Tek görevlinin kaç aracı güvenle izlediği kritiktir.', 'If every vehicle still requires a dedicated remote tele-operator, labour economics fail to improve. Fleet-to-supervisor ratios matter.', 'Wenn jedes Fahrzeug dauerhaft eine eigene Fernaufsicht bindet, entsteht kein Kostenvorteil. Der Betreuungsschlüssel je Flotte ist zentral.'],
      ],
      [
        ['Güvenlik onayı ve sigorta çerçevesi', 'Safety case and liability', 'Sicherheitsnachweis und Haftung'],
        ['Frenleme yedekliliği, olay kara kutu kaydı ve saha iş güvenliği kurallarıyla uyum ticari sözleşmenin ön koşuludur.', 'Redundant braking, deterministic fallback stops, incident black-box logs and site safety sign-off gate commercial operation.', 'Redundante Bremssysteme, definierte Nothalte, Ereignisprotokolle und Sicherheitsfreigaben sind Voraussetzung für den Regelbetrieb.'],
      ],
    ],
    tabs: [
      [
        ['Otonom ulaşımda en erken ekonomik karşılık çoğu zaman kapalı veya yarı kapalı endüstriyel sahalarda, terminal taşımalarında ve sabit hat servislerinde ortaya çıkar.', 'Commercial viability in autonomous transport emerges earliest on bounded industrial routes, yard shunting and fixed-corridor shuttles.', 'Wirtschaftlich tragfähige Anwendungen entstehen zuerst auf Werksgeländen, in Terminals und auf festen Pendelstrecken.'],
        ['Araçların şarj, temizlik, sensör kalibrasyonu ve vardiya dışı bekleme süreleri filo büyüklüğü hesabını doğrudan değiştirir.', 'Charging windows, sensor cleaning, depot turnaround and off-peak idle hours directly dictate required fleet size.', 'Ladezeiten, Sensorreinigung, Standzeiten außerhalb von Schichtwechseln und Wartung bestimmen die nötige Flottengröße unmittelbar.'],
      ],
      [
        ['Girişimlerde müdahalesiz kilometre ortalamasının hangi hava, hız ve karmaşıklık koşullarında ölçüldüğünü ayrıntısıyla inceleriz.', 'We inspect disengagement metrics alongside exact weather, speed, obstacle density and tele-operation assist logs.', 'Wir prüfen Eingriffskennzahlen stets zusammen mit Wetter, Geschwindigkeit, Verkehrsdichte und Fernunterstützungsprotokollen.'],
        ['Algılama yazılımı, simülasyon doğrulaması veya filo sevk katmanı geliştiren ekiplerde mevcut araç platformlarına uyarlanma maliyetine bakarız.', 'For perception, simulation validation and fleet-dispatch teams, we assess retrofit cost and calibration stability across vehicle platforms.', 'Bei Softwareteams für Sensorik, Simulation oder Einsatzsteuerung betrachten wir Umrüstkosten und Kalibrierstabilität über Fahrzeugtypen hinweg.'],
      ],
      [
        ['Sermaye tahsisinde filo donanım finansmanı ile çekirdek otonomi ve güvenlik doğrulama bütçesinin birbirinden ayrılmasını önemseriz.', 'We separate equity funding for core autonomy validation and safety certification from heavy asset financing of vehicle fleets.', 'Wir trennen Eigenkapital für Kernentwicklung und Sicherheitszertifizierung klar von der reinen Fahrzeugfinanzierung.'],
        ['Müşterinin mevcut insanlı filo maliyetiyle aynı hizmet seviyesi altındaki toplam sefer maliyetini kıyaslarız.', 'Unit cost per fulfilled trip is benchmarked against conventional driver-operated fleets at identical service-level commitments.', 'Die Gesamtkosten je erfüllter Fahrt vergleichen wir bei gleichem Serviceniveau mit herkömmlich betriebenen Flotten.'],
      ],
    ],
    rows: [
      [
        ['Sefer birim maliyeti', 'Cost per fulfilled trip', 'Kosten je erfüllter Fahrt'],
        ['Araç, bakım, şarj ve uzaktan gözetim dahil tamamlanan yolculu sefer maliyeti', 'All-in vehicle, energy, maintenance and supervision cost per completed load', 'Gesamtkosten inklusive Fahrzeug, Energie, Wartung und Aufsicht je Nutzfahrt'],
        ['Boş test sürüşlerini de içeren toplam otonom kilometre', 'Cumulative autonomous test kilometres including empty repositioning runs', 'Kumulierte autonome Kilometer einschließlich unbeladener Testfahrten'],
        ['Vardiya dışındaki ölü saatlerde filo maliyeti nasıl karşılanıyor?', 'How do idle off-peak hours affect unit cost per peak-hour passenger?', 'Wie wirken sich Leerlaufzeiten außerhalb der Stoßzeiten auf die Stückkosten aus?'],
      ],
      [
        ['Operasyonel bağımsızlık', 'Supervision leverage', 'Betreuungsaufwand'],
        ['Tek saha veya merkez görevlisinin aynı anda güvenle yönettiği araç sayısı', 'Number of active vehicles safely overseen by one operations specialist', 'Anzahl aktiver Fahrzeuge pro verantwortlicher Aufsichtsperson'],
        ['Araç içinde güvenlik sürücüsü varken kaydedilen gösteri sürüşü', 'Demonstration run requiring an in-cabin safety driver throughout', 'Vorführfahrt mit dauerhaft anwesendem Sicherheitsfahrer im Fahrzeug'],
        ['Bağlantı koptuğunda araç kendi başına güvenli duruşa geçebiliyor mu?', 'Does the vehicle execute a safe minimal-risk stop when cellular links drop?', 'Führt das Fahrzeug bei Verbindungsabbruch selbstständig einen sicheren Halt aus?'],
      ],
      [
        ['Çevresel dayanıklılık', 'Weather and site uptime', 'Wetter- und Standortverfügbarkeit'],
        ['Yağış, gece ve toz altında zamanında tamamlanan planlı sefer oranı', 'Share of scheduled trips completed on time across rain, night and dust', 'Anteil pünktlich absolvierter Fahrten bei Regen, Dunkelheit und Staub'],
        ['Yalnızca açık havada ve boş yolda ölçülen algılama başarısı', 'Clear-weather daylight accuracy on an empty test track', 'Erkennungsrate bei Tageslicht auf einer abgesperrten trockenen Teststrecke'],
        ['Sensör kirlenmesi veya kalibrasyon kayması vardiyada nasıl gideriliyor?', 'How are sensor cleaning and calibration verified between shifts?', 'Wie werden Sensorverschmutzung und Kalibrierung im Schichtbetrieb geprüft?'],
      ],
    ],
    faqs: [
      [
        ['Kapalı saha endüstriyel araçları ve lojistik çekicileri bu alana dahil mi?', 'Are yard tractors, port shuttles and mining haulage included in autonomous transport?', 'Zählen Werksverkehr, Hafenfahrzeuge und Bergbautransporte zu diesem Schwerpunkt?'],
        ['Evet. Sınırları tanımlı endüstriyel sahalarda çalışan otonom taşıma sistemleri güvenlik onayı ve birim ekonomi açısından çok güçlü adaylardır.', 'Yes. Bounded-domain industrial logistics vehicles often achieve positive unit economics and safety sign-off years ahead of public-road passenger cars.', 'Ja. Autonome Nutzfahrzeuge auf abgegrenzten Betriebsflächen erreichen Wirtschaftlichkeit und Sicherheitsfreigaben oft deutlich früher als der Straßenverkehr.'],
      ],
      [
        ['Yalnızca simülasyon veya doğrulama yazılımı geliştiren girişimler başvurabilir mi?', 'Do you evaluate simulation, edge-case testing and safety-validation software startups?', 'Prüfen Sie auch Softwareanbieter für Simulation und Sicherheitsnachweise?'],
        ['Evet. Fiziksel test kilometresini azaltan ve güvenlik sertifikasyonunu hızlandıran doğrulama araçları ekosistemin kritik katmanıdır.', 'Yes. Toolchains that compress physical test requirements and structure regulatory safety cases solve a major industry bottleneck.', 'Ja. Werkzeuge zur Absicherung kritischer Grenzfälle und zur Beschleunigung von Zulassungsprüfungen lösen einen zentralen Engpass.'],
      ],
      [
        ['Düzenleyici izin süreci devam ederken ilk görüşmede ne sunulmalı?', 'What should a team share while public-road or site permits are still pending?', 'Welche Angaben helfen, solange behördliche Genehmigungen noch laufen?'],
        ['Hedeflediğiniz çalışma sahasının sınırlarını, güvenlik yedeklilik mimarinizi ve kapalı saha testlerindeki müdahale kayıtlarını açıkça paylaşabilirsiniz.', 'Define your exact operational design domain, hardware redundancy architecture and closed-course intervention logs.', 'Beschreiben Sie das genaue Einsatzgebiet, Ihre Sicherheitsarchitektur und die Eingriffsprotokolle aus dem Testgelände.'],
      ],
    ],
  },
  focus_defence: {
    axis: 4,
    pillars: [
      [
        ['Ömür boyu bakım ve idame', 'Lifecycle sustainment cost', 'Lebenszyklus- und Wartungskosten'],
        ['Uzun yıllar sahada kalacak sistemlerde ilk tedarik fiyatından çok yedek parça, kalibrasyon ve yazılım güncelleme sürekliliği belirleyicidir.', 'For multi-year fielded systems, spare parts, field calibration and software sustainment outweigh initial unit purchase price.', 'Bei langjährig genutzten Systemen wiegen Ersatzteilversorgung, Kalibrierung und Softwarepflege schwerer als der reine Anschaffungspreis.'],
      ],
      [
        ['Zorlu ortam ve kesinti dayanımı', 'Contested-environment resilience', 'Robustheit unter Störeinflüssen'],
        ['İletişim kopması, uydu sinyali kaybı ve aşırı iklim koşulları altında sistemin görevini güvenli sınırda sürdürebilmesini inceleriz.', 'Systems must operate deterministically under degraded communications, GNSS denial and harsh thermal or vibration stress.', 'Systeme müssen auch bei gestörten Verbindungen, fehlender Satellitennavigation sowie Hitze und Vibration zuverlässig arbeiten.'],
      ],
      [
        ['Çift kullanımlı endüstriyel temel', 'Dual-use commercial foundation', 'Zivile und sicherheitsrelevante Nutzung'],
        ['Hem sivil altyapı güvenliğinde hem savunma tedarikinde kullanılabilen algılama, iletişim ve otonomi teknolojileri daha sağlıklı nakit döngüsü kurar.', 'Sensing, communications and ruggedised autonomy serving both civil infrastructure protection and defence buyers build steadier revenue.', 'Sensorik, Kommunikation und robuste Automation mit Einsatz in ziviler kritischer Infrastruktur und Verteidigung schaffen stabilere Erlöspfade.'],
      ],
      [
        ['Mevzuat, ihracat ve etik uyum', 'Regulatory and export compliance', 'Rechts- und Exportkonformität'],
        ['Ulusal ve uluslararası ihracat kontrollerine, tedarik zinciri izlenebilirliğine ve hukuki çerçeveye tam uyum vazgeçilmez ön koşuldur.', 'Strict adherence to applicable law, export-control regimes and verifiable component provenance is mandatory from day one.', 'Die strikte Einhaltung geltender Gesetze, Exportkontrollen und nachvollziehbarer Bauteilherkunft ist zwingende Voraussetzung.'],
      ],
    ],
    tabs: [
      [
        ['Kamu ve savunma alımlarında ihale ve kabul takvimleri yıllara yayılabilir. Yalnızca tek bir büyük ihale beklentisine dayanan nakit planları yüksek kırılganlık taşır.', 'Public procurement and qualification cycles span quarters or years, making business plans dependent on a single tender highly fragile.', 'Öffentliche Beschaffungs- und Prüfverfahren dauern oft Jahre, sodass Geschäftsmodelle auf Basis einer einzigen Ausschreibung anfällig sind.'],
        ['Mevcut sistemlere modüler olarak eklenebilen, eğitim yükü düşük ve saha personeli tarafından bakımı yapılabilen çözümler çok daha hızlı kabul görür.', 'Modular upgrades with minimal training burden and field-replaceable components move from trial to operational adoption far faster.', 'Modulare Systeme mit geringem Schulungsaufwand und vor Ort tauschbaren Baugruppen finden deutlich schneller Eingang in den Betrieb.'],
      ],
      [
        ['Girişimlerde çevre koşulları test kayıtlarını, bileşen tedarik bağımsızlığını ve insan karar verici kontrol mekanizmalarını inceleriz.', 'We review environmental stress test logs, supply-chain independence for critical parts and clear human-in-the-loop control boundaries.', 'Wir prüfen Umwelt- und Belastungstests, die Liefersicherheit kritischer Bauteile sowie klare menschliche Entscheidungs- und Kontrollgrenzen.'],
        ['İlk alım bedeliyle birlikte beş yıllık eğitim, yedek parça ve saha destek maliyetinin alıcı açısından nasıl göründüğünü hesaplarız.', 'Five-year training, spares and field-support economics are evaluated alongside upfront unit delivery cost.', 'Schulung, Ersatzteile und Vor-Ort-Betreuung über fünf Jahre bewerten wir gemeinsam mit dem Lieferpreis.'],
      ],
      [
        ['Sermaye planında çevre standartları sertifikasyonu, küçük seri üretim kalıpları ve tedarik süresi uzun bileşenlerin çalışma sermayesi açıkça yer almalıdır.', 'Capital plans must budget realistically for environmental qualification standards, low-rate initial tooling and long-lead component inventory.', 'Der Kapitalplan muss Umweltprüfungen, Werkzeuge für Vorserien und die Vorfinanzierung schwer verfügbarer Bauteile realistisch abdecken.'],
        ['Sivil kritik altyapı, denizcilik, enerji hatları veya afet müdahalesi gibi paralel kullanım alanları büyümeyi dengeler.', 'Parallel civil markets in maritime safety, grid inspection or emergency response help bridge long institutional tender cycles.', 'Parallele Einsätze im Katastrophenschutz, in der Schifffahrt oder beim Schutz von Energienetzen überbrücken lange Vergabezyklen.'],
      ],
    ],
    rows: [
      [
        ['Toplam sahip olma bedeli', 'Total sustainment cost', 'Gesamtkosten über die Nutzungsdauer'],
        ['Beş yıllık görev süresinde alım, eğitim, yedek parça ve bakım toplamı', 'Five-year cost covering delivery, operator training, spares and depot repair', 'Fünfjahressumme aus Anschaffung, Schulung, Ersatzteilen und Instandsetzung'],
        ['Destek ve yedek parçayı dışarıda bırakan tekil ünite teslim fiyatı', 'Bare unit delivery quote excluding spares, training and lifecycle support', 'Reiner Stückpreis bei Lieferung ohne Schulung, Ersatzteile und Wartung'],
        ['Saha ekibi fabrika desteği olmadan hangi arızaları yerinde giderebiliyor?', 'Which faults can field operators repair on site without depot return?', 'Welche Baugruppen lassen sich direkt vor Ort ohne Werksrücksendung tauschen?'],
      ],
      [
        ['Zorlu koşul güvenilirliği', 'Degraded-mode reliability', 'Zuverlässigkeit unter Störung'],
        ['Bağlantı kesintisi ve çevre stres testleri altında doğrulanan görev başarısı', 'Verified mission completion under comms loss, vibration and thermal extremes', 'Nachgewiesene Funktion bei Verbindungsausfall, Vibration und Temperaturextremen'],
        ['Laboratuvar masasında kesintisiz ağ bağlantısıyla yapılan gösterim', 'Benchtop demonstration relying on clean laboratory network connectivity', 'Vorführung im Labor bei stabiler Breitbandverbindung und Raumtemperatur'],
        ['Kritik bir alt bileşen tedarik edilemezse alternatif parça onaylı mı?', 'Are second-source components qualified for single-point supply bottlenecks?', 'Existieren freigegebene Zweitquellen für kritische Einzelbauteile?'],
      ],
      [
        ['Eğitim ve devreye alma', 'Operator readiness', 'Ausbildungs- und Rüstzeit'],
        ['Yeni bir operatörün sistemi sahada güvenli kurma ve toplama dakikası', 'Minutes for a newly trained operator to deploy, operate and pack the system', 'Minuten für Aufbau, sicheren Betrieb und Abbau durch geschultes Personal'],
        ['Geliştirici mühendislerin bizzat yönettiği özel saha testi', 'Field trial operated exclusively by the startup’s own PhD engineers', 'Feldversuch, der ausschließlich vom eigenen Entwicklerteam bedient wird'],
        ['Kullanıcı arayüzü stres ve eldivenle kullanımda hatayı önlüyor mu?', 'Does the control interface prevent mode confusion under time pressure?', 'Verhindert die Bedienung Fehlgriffe unter Zeitdruck und mit Schutzausrüstung?'],
      ],
    ],
    faqs: [
      [
        ['İlk mesajda gizli veya kısıtlı teknik şartnameler paylaşılmalı mı?', 'Should classified or export-restricted specifications ever be sent in an enquiry?', 'Dürfen eingestufte oder exportbeschränkte Unterlagen in einer Anfrage gesendet werden?'],
        ['Kesinlikle hayır. Kamuya açık olmayan hiçbir askeri, kurumsal veya ihracat kısıtlı belgeyi göndermeyin. Yalnızca genel teknik mimariyi ve sivil sınanabilir ölçütleri özetleyin.', 'Never. Do not transmit classified, restricted or export-controlled material. Describe only non-confidential engineering capabilities and public benchmarks.', 'Keinesfalls. Senden Sie niemals eingestufte oder exportkontrollierte Dokumente, sondern nur frei verfügbare technische Eckdaten.'],
      ],
      [
        ['Afet yönetimi ve kritik altyapı koruma teknolojileri bu başlıkta incelenir mi?', 'Do critical infrastructure protection and disaster-response systems fit here?', 'Gehören Systeme für Katastrophenschutz und kritische Infrastrukturen ebenfalls hierher?'],
        ['Evet. Enerji hatları, haberleşme ağları, deniz güvenliği ve arama kurtarma için geliştirilen dayanıklı algılama ve otonom sistemler bu alanla doğrudan kesişir.', 'Yes. Ruggedised sensing, resilient communications and autonomous inspection for power grids, maritime safety and emergency response align closely.', 'Ja. Robuste Sensorik, ausfallsichere Kommunikation und Inspektionstechnik für Netze, Seeverkehr und Rettungseinsätze passen unmittelbar.'],
      ],
      [
        ['Uzun tedarik süreçlerinde hangi erken ticari sinyal anlamlıdır?', 'What early commercial signal carries weight ahead of multi-year contracts?', 'Welches frühe Marktsignal zählt vor mehrjährigen Rahmenverträgen?'],
        ['Ücretli teknik doğrulama sözleşmeleri, standart çevre testlerinden geçiş raporları ve sivil endüstriyel müşterilerde çalışan saha üniteleri güçlü göstergelerdir.', 'Paid technical evaluation contracts, accredited environmental test passes and parallel commercial deployments demonstrate real traction.', 'Bezahlte Erprobungsaufträge, bestandene Umweltprüfungen und parallele Einsätze bei Industriekunden sind starke Belege.'],
      ],
    ],
  },
  focus_space: {
    axis: 4,
    pillars: [
      [
        ['Kullanılabilir veri teslimi', 'Usable data delivery', 'Nutzbare Datenlieferung'],
        ['Uydunun bölge üzerinden geçiş sayısı değil, bulut örtüsü ve yer istasyonu gecikmesinden sonra müşteriye yetişen temiz veri alanı değer üretir.', 'Customers pay for cloud-free, calibrated data delivered ahead of decision deadlines rather than raw orbital revisit counts.', 'Kunden bezahlen für kalibrierte, rechtzeitig gelieferte Nutzdaten statt für die theoretische Zahl von Überflügen.'],
      ],
      [
        ['Yörünge ve fırlatma ekonomisi', 'Orbital lifecycle economics', 'Wirtschaftlichkeit über die Missionsdauer'],
        ['Fırlatma ucuzlasa bile radyasyon dayanımı, yer istasyonu kirası, yörünge koruma ve görev ömrü toplam birim maliyeti belirler.', 'Lower launch prices leave radiation resilience, ground-station links, propulsion life and deorbit compliance governing unit economics.', 'Trotz sinkender Startkosten bestimmen Strahlungsfestigkeit, Bodenstationen, Treibstoffvorrat und Missionsdauer die Stückkosten.'],
      ],
      [
        ['İş akışına doğrudan entegrasyon', 'Decision-ready integration', 'Einbindung in Fachabläufe'],
        ['Ham uydu görüntüsü satmak yerine sigorta, tarım, denizcilik veya şebeke ekiplerinin mevcut harita yazılımına doğrulanmış sinyal vermek benimsenmeyi hızlandırır.', 'Delivering calibrated alerts straight into maritime, grid, forestry or insurance GIS workflows beats selling raw imagery files.', 'Kalibrierte Signale direkt in bestehende Fachsysteme von Schifffahrt, Netzbetreibern oder Versicherern zu liefern beschleunigt die Nutzung.'],
      ],
      [
        ['Yörünge öncesi yerde doğrulama', 'Ground and airborne qualification', 'Prüfung vor dem Start'],
        ['Uzaya çıkmadan önce termal vakum, titreşim, radyasyon ve uçak veya yüksek irtifa testleriyle sensör riskinin kapatılması sermaye verimini korur.', 'Thermal-vacuum, radiation and airborne sensor campaigns retire costly payload risk before committing to orbital launch slots.', 'Thermal-Vakuum-, Strahlungs- und Flugzeugtests klären kritische Nutzlastfragen vor einer teuren Startbuchung.'],
      ],
    ],
    tabs: [
      [
        ['Uydu görüntüsü ve uzay tabanlı haberleşme alıcıları için en büyük hayal kırıklığı, acil ihtiyaç anında hava koşulları veya indirme kuyruğu nedeniyle verinin geç ulaşmasıdır.', 'Buyers of Earth observation and space communications most often stall when cloud cover, tasking conflicts or downlink queues miss operational windows.', 'Abnehmer von Erdbeobachtungs- und Satellitendaten scheitern im Alltag oft an Wolken, Belegungskonflikten oder verzögerten Bodenverbindungen.'],
        ['Farklı sensör bantlarını birleştiren, uydu üzerinde ön eleme yapan veya yer istasyonu ağını optimize eden teknolojiler kullanılabilir çıktıyı doğrudan artırır.', 'On-orbit edge filtering, synthetic-aperture or multi-modal fusion and ground-segment automation directly raise usable yield.', 'Vorverarbeitung an Bord, wetterunabhängige Sensorik und automatisierte Bodennetzwerke erhöhen die nutzbare Ausbeute unmittelbar.'],
      ],
      [
        ['Uzay donanımı, alt sistem, yer yazılımı veya veri işleme geliştiren ekiplerde görev ömrü varsayımlarını ve yedeklilik tasarımını inceleriz.', 'Across spacecraft subsystems, payloads, ground networks and analytics startups, we scrutinise mission-lifetime assumptions and single-point failure modes.', 'Bei Baugruppen, Nutzlasten, Bodensegmenten und Auswertungssoftware prüfen wir Lebensdauerannahmen und Ausfallpfade genau.'],
        ['Veri girişimlerinde model doğruluğunun yerdeki gerçek ölçüm noktalarıyla nasıl karşılaştırıldığını görmek isteriz.', 'For geospatial analytics teams, ground-truth validation across seasons and regions carries far more weight than visual sample slides.', 'Bei Auswertungsmodellen zählen systematische Abgleiche mit realen Bodenmessungen über verschiedene Regionen und Jahreszeiten.'],
      ],
      [
        ['Sermaye planında fırlatma takvimi kaymalarına, sigorta ve frekans izin süreçlerine karşı yeterli süre ve nakit tamponu bulunmalıdır.', 'Funding plans need realistic buffers for launch manifest slips, spectrum licensing and orbital commissioning.', 'Finanzierungspläne brauchen realistische Puffer für verschobene Starttermine, Frequenzgenehmigungen und die Inbetriebnahme im Orbit.'],
        ['Tek uydu gösteriminden takım uyduya geçmeden önce birim veri gelirinin uydu yenileme amortismanını karşılayıp karşılamadığını hesaplarız.', 'Before scaling constellation capex, single-satellite unit revenue must show a credible path to covering replacement amortisation.', 'Vor dem Ausbau einer Konstellation muss die Erlösrechnung zeigen, wie sich Ersatzinvestitionen über die Lebensdauer tragen.'],
      ],
    ],
    rows: [
      [
        ['Kullanılabilir teslimat', 'Usable delivery rate', 'Nutzbare Lieferquote'],
        ['Yayın veya karar saatine yetişen temiz, kalibre edilmiş kilometrekare maliyeti', 'Cost per calibrated, cloud-free square kilometre delivered on schedule', 'Kosten je kalibriertem, rechtzeitig geliefertem Quadratkilometer Nutzdaten'],
        ['Yörüngeden indirilen ham ve bulutlu toplam veri hacmi', 'Raw terabytes downlinked regardless of cloud cover or latency', 'Rohdatenmenge ohne Rücksicht auf Wolkenbedeckung oder Lieferfrist'],
        ['Tekrar çekim gerektiğinde teslim süresi ve ek maliyet nasıl değişiyor?', 'What happens to delivery SLAs when weather forces repeat tasking?', 'Wie verändern sich Lieferzeit und Kosten bei notwendigen Wiederholungsaufnahmen?'],
      ],
      [
        ['Alt sistem güvenilirliği', 'Subsystem qualification', 'Baugruppenzuverlässigkeit'],
        ['Termal vakum, radyasyon ve titreşim testlerinden geçmiş çalışma saati', 'Hours validated under thermal-vacuum, vibration and radiation testing', 'Geprüfte Betriebsstunden unter Vakuum-, Vibrations- und Strahlungsbelastung'],
        ['Yalnızca oda sıcaklığında çalışan ticari devre kartı denemesi', 'Ambient bench test using unscreened commercial components', 'Reiner Labortest bei Raumtemperatur ohne Belastungsprüfung'],
        ['Yörüngede yazılım güncellemesi ve hatalı bellek kurtarması mümkün mü?', 'Can onboard firmware recover safely from radiation single-event upsets?', 'Kann sich die Bordsoftware nach strahlungsbedingten Speicherfehlern sicher erholen?'],
      ],
      [
        ['Birim uydu amortismanı', 'Constellation payback', 'Amortisation im Betrieb'],
        ['Görev ömrü boyunca satılabilir kapasite gelirinin fırlatma dahil maliyete oranı', 'Contracted lifetime capacity revenue relative to build, launch and ops cost', 'Vertraglich erzielbare Laufzeiterlöse im Verhältnis zu Bau-, Start- und Betriebskosten'],
        ['Yalnızca tek fırlatma kilogram maliyetindeki düşüş varsayımı', 'Projections relying solely on falling launch-per-kilogram prices', 'Rechnungen, die sich allein auf sinkende Startpreise je Kilogramm stützen'],
        ['Yer istasyonu ve spektrum giderleri toplam işletmenin yüzde kaçını alıyor?', 'What share of operating margin goes to ground stations and licensing?', 'Welchen Anteil der Betriebskosten binden Bodenstationen und Frequenzrechte?'],
      ],
    ],
    faqs: [
      [
        ['Uydu fırlatmayan yer istasyonu, alt bileşen ve veri işleme girişimleri kapsama dahil mi?', 'Are spacecraft components, ground-segment software and geospatial analytics included?', 'Gehören auch Zulieferbaugruppen, Bodensoftware und Geodatenanalyse in dieses Feld?'],
        ['Evet. İtki, optik haberleşme, uçta görüntü işleme, yer istasyonu otomasyonu ve doğrulanmış uydu verisi uygulamaları doğrudan inceleme alanımızdadır.', 'Yes. Propulsion, optical links, onboard processing, ground automation and ground-truthed geospatial workflows are all core parts of this field.', 'Ja. Antriebe, optische Kommunikation, Bordverarbeitung, Bodenautomatisierung und geprüfte Geodatenanwendungen gehören unmittelbar dazu.'],
      ],
      [
        ['Yörünge geçmişi henüz olmayan bir donanım ekibi nasıl başvurmalı?', 'How can a hardware team apply before achieving flight heritage?', 'Wie stellt sich ein Hardwareteam ohne bisherige Flugerfahrung im Orbit vor?'],
        ['Termal vakum, radyasyon ve titreşim test sonuçlarınızı, uçak veya yüksek irtifa denemelerinizi ve ilk yörünge gösteriminin tam maliyet planını paylaşabilirsiniz.', 'Share thermal-vacuum, vibration and radiation test data, airborne trial results and a costed manifest plan for initial orbital demonstration.', 'Teilen Sie Ergebnisse aus Umwelt- und Strahlungstests, Flugzeugkampagnen sowie einen realistischen Kostenplan für die erste Mission.'],
      ],
      [
        ['Uzay enkazı ve frekans izinleri değerlendirmede rol oynar mı?', 'Do orbital debris mitigation and spectrum licensing affect your assessment?', 'Spielen Weltraummüll-Vorgaben und Frequenzlizenzen bei der Prüfung eine Rolle?'],
        ['Evet. Görev sonu yörüngeden ayrılma planı ve frekans tahsisi takvimi, ticari operasyon izninin ayrılmaz parçası olarak incelenir.', 'Yes. Deorbit compliance and realistic spectrum coordination timelines are treated as essential operational prerequisites.', 'Ja. Nachweise zur Missionsbeendigung und realistische Zeitpläne für Frequenzzuteilungen sind feste Bestandteile unserer Prüfung.'],
      ],
    ],
  },
  focus_biotech: {
    axis: 5,
    pillars: [
      [
        ['Bağımsız tekrarlanabilirlik', 'Independent reproducibility', 'Unabhängige Wiederholbarkeit'],
        ['Tek bir laboratuvar koşulunda alınan sonuçtan çok farklı parti, operatör ve bağımsız doğrulamada korunan etki büyüklüğü belirleyicidir.', 'Effect sizes surviving across reagent batches, operators and independent laboratories matter far more than a single ideal assay.', 'Effektstärken, die über verschiedene Chargen, Fachkräfte und unabhängige Labore stabil bleiben, zählen mehr als ein einzelner Spitzenversuch.'],
      ],
      [
        ['Veri izlenebilirliği ve bağlam', 'Data lineage and assay context', 'Nachvollziehbarkeit von Messdaten'],
        ['Yıllar süren programlarda numune koşulları, cihaz kalibrasyonu ve protokol sürümlerinin kaybolmadan izlenebilmesi kritiktir.', 'Multi-year discovery and clinical programmes depend on unbroken provenance across samples, instruments and protocol versions.', 'Mehrjährige Forschungs- und Entwicklungsprogramme erfordern lückenlose Herkunftsdaten zu Proben, Geräten und Protokollversionen.'],
      ],
      [
        ['Ölçek ve üretim geçişi', 'Scale-up and CMC transfer', 'Maßstabsvergrößerung und Herstellung'],
        ['Mililitrelik deney tüpünde çalışan bir biyolojik sürecin endüstriyel saflık ve maliyette üretilebilmesi ayrı bir mühendislik eşiğidir.', 'Translating a bench-scale biological reaction into reproducible, GMP-grade manufacturing yield often defines commercial survival.', 'Die Übertragung einer Reaktion aus dem Labormaßstab in reproduzierbare, qualitätsgesicherte Herstellung ist eine eigene technische Hürde.'],
      ],
      [
        ['Aşama kapılı sermaye disiplini', 'Stage-gated validation milestones', 'Phasengebundene Meilensteine'],
        ['Her bütçe dilimi bir sonraki aşamaya geçme veya programı durdurma kararını verecek net bir doğrulama deneyine bağlanmalıdır.', 'Each tranche of capital should fund a decisive experiment with pre-defined go or stop criteria rather than open-ended exploration.', 'Jeder Finanzierungsabschnitt sollte ein klar definiertes Experiment mit vorab festgelegten Entscheidungskriterien tragen.'],
      ],
    ],
    tabs: [
      [
        ['Yaşam bilimleri ve ilaç araştırmalarında en pahalı hata, erken aşamadaki ölçüm yanlılığını fark etmeden yıllar sürecek sonraki faza geçmektir.', 'In biotechnology and drug discovery, the costliest failure is advancing an artefact of assay bias into multi-year downstream trials.', 'In Biotechnologie und Arzneimittelforschung ist der teuerste Fehler, ein Messartefakt unerkannt in mehrjährige Folgephasen zu tragen.'],
        ['Hesaplamalı tasarım araçları, laboratuvar otomasyonu, analiz platformları ve kalite izlenebilirlik yazılımları bu doğrulama döngüsünü hızlandırır ve güvenilir kılar.', 'Computational design, wet-lab automation, assay analytics and GxP data-lineage platforms tighten and verify this experimental loop.', 'Computergestütztes Design, Laborautomation, Analytik und rückverfolgbare Datenplattformen verkürzen und sichern diesen Prüfzyklus.'],
      ],
      [
        ['Hesaplamalı biyoloji veya yapay zekâ iddialarında modelin yalnızca bilinen literatür verisinde değil, yeni ıslak laboratuvar deneylerinde ne kadar doğrulandığına bakarız.', 'For computational biology ventures, prospective wet-lab hit rates on novel targets matter far more than retrospective public-dataset scores.', 'Bei computergestützten Ansätzen zählen prospektive Trefferquoten im Nasslabor deutlich mehr als Rückrechnungen auf bekannten Datensätzen.'],
        ['Olumsuz sonuç veren deneylerin nasıl kaydedildiği ve protokol farklarının nasıl ayrıştırıldığı ekibin bilimsel disiplinini gösterir.', 'How a team logs negative controls, failed batches and protocol differences signals deep scientific and operational rigour.', 'Wie ein Team Negativkontrollen, Fehlchargen und Methodenabweichungen dokumentiert, zeigt seine wissenschaftliche Sorgfalt.'],
      ],
      [
        ['Sermaye planında dış sözleşmeli araştırma kuruluşları, reaktif tedariki, düzenleyici kalite belgeleri ve fikri mülkiyet maliyetleri gerçekçi yer almalıdır.', 'Budgets must account realistically for CRO validation, reagent supply, quality documentation and patent prosecution timelines.', 'Finanzierungspläne müssen externe Prüflabore, Reagenzien, Qualitätsunterlagen und Patentschutz realistisch abbilden.'],
        ['Platform teknolojisi geliştiren ekiplerde kendi aday programı ile ilaç şirketlerine sunulan araç veya ortaklık gelirinin sınırını netleştiririz.', 'For platform teams, we clarify resource boundaries between internal pipeline assets and partner-funded tool or service collaborations.', 'Bei Plattformunternehmen klären wir die Grenze zwischen eigenen Entwicklungsprogrammen und partnerfinanzierten Werkzeugen.'],
      ],
    ],
    rows: [
      [
        ['Deneysel sağlamlık', 'Assay reproducibility', 'Wiederholbarkeit im Labor'],
        ['Farklı parti ve bağımsız doğrulamada korunan kontrol gruplu etki', 'Controlled effect size replicated across batches and independent runs', 'Über mehrere Chargen und unabhängige Läufe bestätigte Wirkung'],
        ['Tek seferlik seçilmiş deney veya yalnızca literatür geri testi', 'Single best laboratory run or retrospective benchmark split alone', 'Einzelner Bestlauf oder reine Rückrechnung auf Literaturdaten'],
        ['Ölçüm yöntemi değiştiğinde sıralama ve sonuç korunuyor mu?', 'Do conclusions hold when validated with an orthogonal assay method?', 'Bleibt das Ergebnis auch mit einem unabhängigen zweiten Messverfahren bestehen?'],
      ],
      [
        ['Üretim ve süreç ekonomisi', 'Process and scale economics', 'Herstellungs- und Prozesskosten'],
        ['Saflaştırma, kalite kontrol ve atık dahil gram veya test başına maliyet', 'Cost per purified unit or validated assay including QC and rejects', 'Kosten je gereinigter Einheit oder Prüfung inklusive Qualitätskontrolle'],
        ['Saflaştırma kayıplarını içermeyen ham reaksiyon dönüşüm oranı', 'Crude reaction yield ignoring downstream purification losses', 'Roher Umsatzgrad ohne Verluste bei Aufreinigung und Qualitätsprüfung'],
        ['Hacim on kat büyüdüğünde hangi hammadde veya ekipman darboğaza giriyor?', 'Which reagent or downstream step constrains a tenfold scale-up?', 'Welcher Rohstoff- oder Aufreinigungsschritt begrenzt eine Verzehnfachung?'],
      ],
      [
        ['Kayıt ve denetim bütünlüğü', 'Regulatory traceability', 'Prüfbare Dokumentation'],
        ['Ham cihaz çıktısından son karara uzanan değiştirilemez sürüm zinciri', 'Complete versioned lineage from raw instrument file to reported conclusion', 'Lückenlose Versionskette vom Rohwert des Messgeräts bis zum Bericht'],
        ['Bağlamı kopuk taşınan elektronik tablolar ve elle kopyalanan grafikler', 'Manually copied spreadsheet summaries detached from raw instrument metadata', 'Manuell kopierte Tabellen ohne Verknüpfung zu Gerätemetadaten'],
        ['Beş yıl sonra bağımsız bir denetçi aynı kararı ham veriden izleyebilir mi?', 'Could an auditor reconstruct the exact decision trail five years later?', 'Lässt sich der Entscheidungsweg aus den Rohdaten auch nach Jahren rekonstruieren?'],
      ],
    ],
    faqs: [
      [
        ['Biyoteknoloji laboratuvar yazılımları ve üretim otomasyonu da bu alana dahil mi?', 'Are wet-lab automation, LIMS, GxP software and bioprocess tools included here?', 'Gehören auch Laborautomation, Qualitätssoftware und Bioprozesswerkzeuge in dieses Feld?'],
        ['Evet. Araştırma tekrarlanabilirliğini, deney hızını, klinik veri bütünlüğünü ve biyolojik üretim verimini artıran yazılım ve donanımlar doğrudan kapsamdadır.', 'Yes. Software, instrumentation and bioprocess tools improving reproducibility, assay throughput and regulatory data integrity are core to this focus.', 'Ja. Software, Messgeräte und Prozesstechnik für höhere Wiederholbarkeit, Durchsatz und Datenintegrität sind zentrale Bestandteile dieses Feldes.'],
      ],
      [
        ['Klinik öncesi erken aşamada hangi doğrulama kanıtı beklenir?', 'What validation bar makes sense for pre-clinical or platform teams?', 'Welche Nachweise sind in einer frühen vorklinischen Phase aussagekräftig?'],
        ['Negatif ve pozitif kontrolleri açıkça tanımlanmış ıslak laboratuvar tekrarları ile bir sonraki karar kapısının maliyet ve süre planı en güçlü zemindir.', 'Well-controlled wet-lab replication logs paired with a costed, falsifiable milestone plan for the next stage gate provide a strong basis.', 'Sauber kontrollierte Wiederholungsversuche im Labor zusammen mit einem klar kalkulierten nächsten Entscheidungsmeilenstein bilden eine starke Basis.'],
      ],
      [
        ['Hasta verisi veya gizli molekül yapısı ilk başvuruda gönderilmeli mi?', 'Should patient records or unpublished chemical structures be sent in a first message?', 'Sollen Patientendaten oder unveröffentlichte Molekülstrukturen vorab gesendet werden?'],
        ['Hayır. Kişisel sağlık verilerini ve patent başvurusu tamamlanmamış gizli yapıları ilk mesaja asla eklemeyin. Yalnızca hedef sorunu ve doğrulama yönteminizi paylaşın.', 'Never. Exclude all personal health information and unpatented proprietary structures from initial messages, sharing only problem scope and validation design.', 'Nein. Senden Sie niemals Gesundheitsdaten oder ungeschützte Strukturen in der ersten Nachricht, sondern nur Problemstellung und Prüfdesign.'],
      ],
    ],
  },
};

const ICONS = ['compass', 'chart', 'layers', 'shield'] as const;

export interface FocusBlueprintView {
  axisLabel: string;
  pillarsTitle: string;
  pillarsLead: string;
  pillars: { icon: string; title: string; text: string }[];
  tabsTitle: string;
  tabsLead: string;
  tabs: { title: string; paragraphs: string[] }[];
  matrixTitle: string;
  matrixLead: string;
  matrixCaption: string;
  matrixHead: string[];
  matrixRows: string[][];
  faqTitle: string;
  faqLead: string;
  faqs: { q: string; a: string }[];
}

export function getFocusBlueprint(id: string, locale: string): FocusBlueprintView | undefined {
  const spec = SPECS[id];
  if (!spec) return undefined;
  const t = translator(locale);
  const pick = (v: L3) => t(v[0], v[1], v[2]);

  const chrome = {
    pillarsTitle: pick(['Yatırım değerlendirmesinde dört temel teknik boyut', 'Four technical dimensions in our evaluation', 'Vier technische Dimensionen unserer Prüfung']),
    pillarsLead: pick(['Bir girişimin bu alandaki kalıcı ekonomik gücünü dört mühendislik ve işletme sınırı üzerinden inceleriz.', 'We assess durable economic advantage in this field across four engineering and operational constraints.', 'Wir beurteilen die wirtschaftliche Tragfähigkeit in diesem Feld anhand von vier technischen und betrieblichen Grenzen.']),
    tabsTitle: pick(['Saha gerçekliği, aranan kanıt ve sermayenin rolü', 'Field reality, expected evidence and role of capital', 'Praxisrealität, erwartete Belege und Rolle des Kapitals']),
    tabsLead: pick(['Bu alanda çalışan kurucular ve teknoloji ekipleriyle görüşmelerimizi şekillendiren üç perspektif.', 'Three perspectives shaping our discussions with founders and engineering teams in this domain.', 'Drei Blickwinkel, die unsere Gespräche mit Gründungsteams in diesem Bereich leiten.']),
    tabHeadings: [
      pick(['Müşteri ve altyapı gerçekliği', 'Customer and operational reality', 'Kunden- und Betriebsrealität']),
      pick(['Girişimlerde aradığımız kanıtlar', 'Evidence we look for in ventures', 'Worauf wir bei Vorhaben achten']),
      pick(['Sermayenin açacağı ölçek eşiği', 'What equity capital unlocks', 'Was Eigenkapital ermöglicht']),
    ],
    matrixTitle: pick(['Güçlü kanıt ile yanıltıcı göstergenin ayrımı', 'Distinguishing decisive evidence from vanity metrics', 'Belastbare Nachweise und trügerische Kennzahlen']),
    matrixLead: pick(['Teknoloji değerlendirmesinde karar değiştiren ölçümler ile tek başına eksik kalan başlıkları karşılaştırın.', 'How decision-grade measurements differ from headline figures that omit operational constraints.', 'Wie sich entscheidungsrelevante Messgrößen von unvollständigen Spitzenwerten unterscheiden.']),
    matrixCaption: pick(['Değerlendirme boyutlarına göre karar kanıtı, yanıltıcı gösterge ve doğrulama soruları', 'Decision evidence, misleading indicators and verification questions by evaluation dimension', 'Entscheidungsbelege, irreführende Kennzahlen und Prüffragen nach Bewertungsdimension']),
    matrixHead: [
      pick(['Boyut', 'Dimension', 'Dimension']),
      pick(['Kararı destekleyen ölçüm', 'Decision-grade measure', 'Belastbare Messgröße']),
      pick(['Tek başına yanıltıcı gösterge', 'Misleading headline metric', 'Allein trügerische Kennzahl']),
      pick(['Doğrulama sorusu', 'Verification question', 'Prüffrage']),
    ],
    faqTitle: pick(['Bu alanda kurucuların sık sorduğu sorular', 'Founder questions in this technology field', 'Häufige Fragen von Gründungsteams in diesem Feld']),
    faqLead: pick(['Başvuru aşaması, kapsam ve kanıt paylaşımı hakkında alana özgü açıklamalar.', 'Domain-specific guidance on stage, scope and sharing non-confidential evidence.', 'Feldspezifische Hinweise zu Entwicklungsstand, Umfang und vertraulicher Belegführung.']),
  };

  return {
    axisLabel: pick(AXES[spec.axis]),
    pillarsTitle: chrome.pillarsTitle,
    pillarsLead: chrome.pillarsLead,
    pillars: spec.pillars.map(([title, text], i) => ({
      icon: ICONS[i],
      title: pick(title),
      text: pick(text),
    })),
    tabsTitle: chrome.tabsTitle,
    tabsLead: chrome.tabsLead,
    tabs: spec.tabs.map((paragraphs, i) => ({
      title: chrome.tabHeadings[i],
      paragraphs: paragraphs.map(pick),
    })),
    matrixTitle: chrome.matrixTitle,
    matrixLead: chrome.matrixLead,
    matrixCaption: chrome.matrixCaption,
    matrixHead: chrome.matrixHead,
    matrixRows: spec.rows.map((row) => row.map(pick)),
    faqTitle: chrome.faqTitle,
    faqLead: chrome.faqLead,
    faqs: spec.faqs.map(([q, a]) => ({ q: pick(q), a: pick(a) })),
  };
}
