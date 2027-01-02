// The use case page: goals, worked examples, the visitor's choices and the three stages.
// Every example is fictional and every product is a plan. Write no customer, saving, market figure or date here.
// t(Turkish, British English, German). American English is derived from the British text when the page is built.
// tests/cases.test.mjs checks that all product plans are reachable and that the languages agree.
// A fourth text is written for American readers where a word list cannot help.
const t = (tr, en, de, us) => ({ 'tr-TR': tr, 'en-GB': en, 'de-DE': de, ...(us && { 'en-US': us }) });
/** One link of a chain: the product, who acts, what they do and what the next person receives. */
const step = (product, who, does, passes) => ({ product, who, does, passes });

const WHO = {
  sales: t('Satış ekibi', 'Sales team', 'Vertrieb'),
  stock: t('Depo ekibi', 'Warehouse team', 'Lager'),
  accounts: t('Muhasebe', 'Accounting', 'Buchhaltung'),
  support: t('Destek ekibi', 'Support team', 'Kundendienst'),
  dispatch: t('Sevkiyat ekibi', 'Dispatch team', 'Versand'),
  hr: t('İnsan kaynakları', 'Human resources', 'Personalabteilung'),
  it: t('Bilgi işlem', 'IT team', 'IT-Team'),
  planner: t('Üretim planlamacısı', 'Production planner', 'Produktionsplanung'),
  project: t('Proje sorumlusu', 'Project lead', 'Projektleitung'),
  editor: t('İçerik editörü', 'Content editor', 'Redaktion'),
};

/* ---------- The visitor's choices ---------- */

export const roles = [
  { id: 'ceo', label: t('Genel müdür', 'Managing director', 'Geschäftsführung'), start: t('Denemeden sorumlu tek bir kişi seçin ve bitiş gününü belirleyin.', 'Name one person in charge of the trial and set an end date.', 'Benennen Sie eine verantwortliche Person und legen Sie ein Enddatum fest.') },
  { id: 'sales', label: t('Satış yöneticisi', 'Sales manager', 'Vertriebsleitung'), start: t('Ekibinizin müşteriye verdiği sözleri tek bir listede toplayın.', 'Gather the promises your team has made to customers in one list.', 'Sammeln Sie alle Zusagen Ihres Teams an Kunden in einer Liste.') },
  { id: 'finance', label: t('Finans yöneticisi', 'Finance manager', 'Finanzleitung'), start: t('Parası henüz gelmemiş işleri ve eksik belgelerini listeleyin.', 'List the jobs awaiting payment and the documents they lack.', 'Listen Sie unbezahlte Aufträge und deren fehlende Belege auf.') },
  { id: 'operations', label: t('Operasyon yöneticisi', 'Operations manager', 'Betriebsleitung'), start: t('Ekiplerin en çok beklediği devri seçin ve sorumlusunu yazın.', 'Pick the handover that causes the longest wait and name its owner.', 'Wählen Sie die Übergabe mit der längsten Wartezeit und benennen Sie die Zuständigen.') },
  { id: 'hr', label: t('İnsan kaynakları yöneticisi', 'HR manager', 'Personalleitung'), start: t('Kimin hangi görevde olduğunu gösteren listeyi güncelleyin.', 'Update the list that shows who holds which role.', 'Aktualisieren Sie die Liste der Personen und ihrer Aufgaben.') },
  { id: 'it', label: t('Bilgi işlem yöneticisi', 'IT manager', 'IT-Leitung'), start: t('Aynı bilginin hangi programlarda durduğunu yazın.', 'Note which programs hold the same information.', 'Notieren Sie, in welchen Programmen dieselbe Information liegt.') },
];

export const sectors = [
  { id: 'manufacturing', product: 'erp', label: t('Üretim', 'Manufacturing', 'Fertigung') },
  { id: 'retail', product: 'ecommerce', label: t('Perakende', 'Retail', 'Einzelhandel') },
  { id: 'logistics', product: 'supply-chain', label: t('Lojistik', 'Logistics', 'Logistik') },
  { id: 'construction', product: 'construction', label: t('İnşaat', 'Construction', 'Bau') },
  { id: 'property', product: 'real-estate', label: t('Gayrimenkul', 'Property', 'Immobilien') },
  { id: 'health', product: 'clinic-management', label: t('Sağlık', 'Healthcare', 'Gesundheit') },
  { id: 'education', product: 'education', label: t('Eğitim', 'Education', 'Bildung') },
  { id: 'nonprofit', product: 'non-profits', label: t('Dernek ve vakıf', 'Non-profits', 'Vereine und Stiftungen') },
];

export const sizes = [
  {
    id: 'team', label: t('Tek ekip', 'One team', 'Ein Team'),
    why: t('Tek ekip zincirin ilk iki ürünüyle başlar. İkinci ürün başka bir ekibin yardımını gerektirebilir. Hedefin tamamı için öbür ürünler de gerekir.', 'One team starts with the first two products of the chain. The second may need help from another team. The whole goal needs the others too.', 'Ein Team beginnt mit den ersten zwei Produkten der Kette. Das zweite kann die Hilfe eines anderen Teams erfordern. Für das ganze Ziel braucht es auch die übrigen.'),
    next: t('Ürünler kullanıma açılınca ilk iki ürünü tek ekipte deneyin.', 'Once the products are available, try the first two with one team.', 'Sobald die Produkte verfügbar sind, erproben Sie die ersten zwei mit einem Team.'),
  },
  {
    id: 'teams', label: t('Birkaç ekip', 'Several teams', 'Mehrere Teams'),
    why: t('İş birkaç ekipten geçtiği için zincirin ilk dört ürünüyle başlanır. Hedefin tamamı için öbür ürünler de gerekir.', 'Work passes through several teams, so you start with the first four products. The whole goal needs the others too.', 'Die Arbeit durchläuft mehrere Teams. Deshalb beginnen Sie mit den ersten vier Produkten. Für das ganze Ziel braucht es auch die übrigen.'),
    next: t('Ürünler kullanıma açılınca ekipleri zincirdeki sırayla bağlayın.', 'Once the products are available, connect the teams in the order of the chain.', 'Sobald die Produkte verfügbar sind, binden Sie die Teams in der Reihenfolge der Kette an.'),
  },
  {
    id: 'group', label: t('Birkaç şube ya da şirket', 'Several branches or companies', 'Mehrere Standorte oder Firmen'),
    why: t('Zincirin bütünü önce tek bir şubede kurulur. Böylece öbür şubeler denenmiş bir düzeni alır.', 'The whole chain is set up at one branch first. The other branches then receive a tested arrangement.', 'Die ganze Kette entsteht zuerst an einem Standort. Die übrigen Standorte erhalten dann eine erprobte Arbeitsweise.'),
    next: t('Ürünler kullanıma açılınca zinciri önce tek bir şubede deneyin.', 'Once the products are available, try the chain at one branch first.', 'Sobald die Produkte verfügbar sind, erproben Sie die Kette zuerst an einem Standort.'),
  },
];

/* ---------- Goals: chain = products that hand work to one another, support = products that help ---------- */

export const goals = [
  {
    id: 'revenue',
    title: t('Geliri büyütmek', 'Grow revenue', 'Den Umsatz steigern'),
    today: t('Pazarlama ilgilenen kişiyi bulur, ama satış ekibi bunu geç öğrenir. Verilen söz bir çalışanın notunda kalır.', 'Marketing finds an interested buyer, but sales hears about it late. Promises stay in one person’s notes.', 'Das Marketing findet Interessierte, doch der Vertrieb erfährt es spät. Zusagen bleiben in den Notizen einer Person.'),
    target: t('İlk ilgiden sözleşmeye kadar her adım aynı müşteri kaydında durur. Ekip, sırada hangi müşterinin olduğunu görür.', 'Each step from first interest to contract sits in one customer record. The team sees which customer comes next.', 'Jeder Schritt vom ersten Interesse bis zum Vertrag steht in einem Kundeneintrag. Das Team sieht, wer als Nächstes an der Reihe ist.'),
    chain: ['marketing-automation', 'crm', 'sales-engagement', 'sales-enablement', 'contract-management', 'revenue-operations'],
    support: ['sales-intelligence', 'digital-advertising', 'email-marketing', 'partner-marketing', 'ecommerce', 'customer-data'],
    roles: ['sales', 'ceo'],
    measure: t('Teklifin siparişe dönme oranı', 'Quote-to-order rate', 'Anteil der Angebote mit Auftrag'),
    method: t('Bir dönemde siparişe dönen teklifleri, aynı dönemde verilen tekliflere bölün.', 'Divide the quotes that became orders by all quotes sent in the same period.', 'Teilen Sie die Angebote mit Auftrag durch alle Angebote desselben Zeitraums.'),
    first: t('Bir ay boyunca yanıtsız kalan teklifleri ve nedenlerini yazın.', 'For one month, note the quotes left unanswered and why.', 'Notieren Sie einen Monat lang unbeantwortete Angebote und die Gründe.'),
    risk: t('Müşteriler fiyat yüzünden gidiyorsa daha hızlı takip sonucu değiştirmez. Önce fiyatı inceleyin.', 'If customers leave because of price, faster follow-up changes little. Review the price first.', 'Gehen Kunden wegen des Preises, hilft schnelleres Nachfassen wenig. Prüfen Sie zuerst den Preis.'),
  },
  {
    id: 'cash',
    title: t('Nakdi daha erken toplamak', 'Collect cash sooner', 'Zahlungen früher erhalten'),
    today: t('İş biter, ama teslim belgesi muhasebeye geç ulaşır. Fatura da bu yüzden geç kesilir.', 'The job is done, but proof of delivery reaches accounting late. The invoice goes out late too.', 'Die Arbeit ist erledigt, doch der Lieferbeleg erreicht die Buchhaltung spät. Auch die Rechnung geht spät hinaus.'),
    target: t('Müşteri teslimi onaylayınca fatura taslağı hazır olur. Gelen ödeme doğru faturayla eşleşir.', 'When the customer confirms delivery, a draft invoice is ready. Each payment is matched to the right invoice.', 'Bestätigt der Kunde die Lieferung, liegt ein Rechnungsentwurf bereit. Jede Zahlung wird der richtigen Rechnung zugeordnet.'),
    chain: ['electronic-signatures', 'erp', 'billing', 'payment-gateways', 'accounting'],
    support: ['subscription-revenue', 'accounts-payable', 'expenses', 'text-recognition', 'workflow-automation'],
    roles: ['finance', 'sales', 'operations'],
    measure: t('Teslimden ödemeye geçen süre', 'Time from delivery to payment', 'Zeit von der Lieferung bis zur Zahlung'),
    method: t('Her iş için teslim günü ile ödeme günü arasındaki günleri sayın. Sonra ortasındaki değeri alın. Ödenmemiş işleri ayrı yazın.', 'Count the days between delivery and payment for each job. Then take the middle value. List unpaid jobs separately.', 'Zählen Sie je Auftrag die Tage zwischen Lieferung und Zahlung. Nehmen Sie dann den mittleren Wert. Notieren Sie unbezahlte Aufträge getrennt.'),
    first: t('Son on işte teslim, fatura ve ödeme günlerini yan yana yazın.', 'Write the delivery, invoice and payment dates of your last ten jobs side by side.', 'Schreiben Sie für die letzten zehn Aufträge Liefer-, Rechnungs- und Zahltag nebeneinander.'),
    risk: t('Gecikme sözleşmedeki uzun ödeme süresinden geliyorsa önce sözleşmeyi konuşun.', 'If long payment terms cause the delay, discuss the contract first.', 'Entsteht die Verzögerung durch lange Zahlungsfristen, sprechen Sie zuerst über den Vertrag.'),
  },
  {
    id: 'service',
    title: t('Hizmeti hızlandırmak', 'Speed up service', 'Den Service beschleunigen'),
    today: t('Müşteri aynı sorunu telefonda ve formda yeniden anlatır. Teknisyen yola çıkar, ama doğru parça yanında değildir.', 'Customers explain the same problem by phone and again in a form. The technician sets off without the right part.', 'Kunden schildern dasselbe Problem am Telefon und im Formular. Die Technikerin fährt ohne das passende Teil los.'),
    target: t('Talep, cihaz ve parça bilgisi aynı kayıtta buluşur. Müşteri işin hangi aşamada olduğunu görür.', 'Request, equipment and part details meet in one record. The customer sees how far the work has come.', 'Anfrage, Gerät und Ersatzteil stehen in einem Eintrag. Der Kunde sieht den Stand der Arbeit.'),
    chain: ['help-desk', 'service-automation', 'field-service', 'supply-chain', 'customer-success', 'surveys'],
    support: ['live-chat', 'business-telephony', 'ai-chatbots', 'online-reputation'],
    roles: ['operations', 'sales'],
    measure: t('İlk bildirimden çözüme geçen süre', 'Time from first report to solution', 'Zeit von der ersten Meldung bis zur Lösung'),
    method: t('Bildirim saatini, müşterinin çözümü onayladığı saatten çıkarın. Tekrarlanan bildirimleri bir kez sayın.', 'Subtract the time of the report from the time the customer confirms the fix. Count repeated reports once.', 'Ziehen Sie den Zeitpunkt der Meldung von der Bestätigung der Lösung ab. Zählen Sie doppelte Meldungen einmal.'),
    first: t('Bir hafta boyunca ikinci kez gidilen işleri ve nedenlerini yazın.', 'For one week, note every repeat visit and its cause.', 'Notieren Sie eine Woche lang jeden zweiten Einsatz und seinen Grund.'),
    risk: t('Bekleme parça eksikliğinden geliyorsa önce stoku düzeltin. Daha hızlı yanıt tek başına yetmez.', 'If missing parts cause the wait, fix stock first. A faster reply alone is not enough.', 'Entsteht das Warten durch fehlende Teile, ordnen Sie zuerst den Bestand. Eine schnellere Antwort allein reicht nicht.'),
  },
  {
    id: 'access',
    title: t('Doğru kişiye doğru yetki vermek', 'Give the right people the right access', 'Den richtigen Personen die richtigen Rechte geben'),
    today: t('Çalışan görev değiştirir, ama eski yetkileri açık kalır. Kimin neyi onayladığı sonradan zor bulunur.', 'An employee changes role, but the old access stays open. It is hard to find out later who approved what.', 'Jemand wechselt die Aufgabe, doch alte Rechte bleiben bestehen. Später ist kaum zu klären, wer was freigegeben hat.'),
    target: t('Görev değişince yetki de değişir. Her onayın yanında kişi, zaman ve gerekçe durur.', 'When a role changes, access changes with it. Each approval shows the person, time and reason.', 'Mit der Aufgabe ändern sich auch die Rechte. Zu jeder Freigabe stehen Person, Zeitpunkt und Grund.'),
    chain: ['core-hr', 'identity-management', 'governance-risk-compliance', 'cybersecurity', 'risk-audit'],
    support: ['legal', 'it-infrastructure', 'cloud-backup'],
    roles: ['it', 'hr', 'ceo'],
    measure: t('Eski yetkinin kapanma süresi', 'Time to remove old access', 'Zeit bis zum Entzug alter Rechte'),
    method: t('Görev değişikliği ile eski yetkinin kapandığı an arasındaki saatleri sayın.', 'Count the hours between the role change and the removal of the old access.', 'Zählen Sie die Stunden zwischen dem Aufgabenwechsel und dem Entzug der alten Rechte.'),
    first: t('Son görev değiştiren üç kişinin açık yetkilerini kontrol edin.', 'Check what the last three people to change roles can still open.', 'Prüfen Sie die offenen Rechte der letzten drei Personen mit neuer Aufgabe.'),
    risk: t('Görev tanımları belirsizse hiçbir program doğru yetkiyi bilemez. Önce görevleri yazın.', 'If roles are unclear, no program can know the right access. Write the roles down first.', 'Sind Aufgaben unklar, kennt kein Programm die richtigen Rechte. Beschreiben Sie zuerst die Aufgaben.'),
  },
  {
    id: 'decision',
    title: t('Kararı veriyle vermek', 'Base decisions on data', 'Entscheidungen auf Daten stützen'),
    today: t('Her bölüm toplantıya başka bir sayıyla gelir. Toplantı, hangi sayının doğru olduğunu tartışarak geçer.', 'Each department brings a different figure to the meeting. The time goes on arguing which one is right.', 'Jede Abteilung bringt eine andere Zahl mit. Die Besprechung dreht sich darum, welche stimmt.'),
    target: t('Sayı, işin yapıldığı kayıttan gelir. Yönetici sayıdan o kayda kadar inebilir ve nedenini görür.', 'Figures come from the record where the work was done. A manager can trace a figure back and see its cause.', 'Zahlen stammen aus dem Eintrag, in dem die Arbeit erfasst wurde. Die Leitung kann sie bis zur Ursache zurückverfolgen.'),
    chain: ['text-recognition', 'relational-databases', 'customer-data', 'business-intelligence', 'revenue-operations'],
    support: ['sales-intelligence', 'hr-analytics', 'product-analytics', 'language-models', 'model-operations'],
    roles: ['ceo', 'finance', 'it'],
    measure: t('Aynı sayı için bulunan farklı sonuçlar', 'Different answers for the same figure', 'Abweichende Werte für dieselbe Kennzahl'),
    method: t('Aynı gün, aynı soru için bölümlerin verdiği farklı sayıları sayın.', 'Count the different figures that departments give for one question on one day.', 'Zählen Sie, wie viele verschiedene Werte die Abteilungen am selben Tag für dieselbe Frage nennen.'),
    first: t('Yönetim toplantısındaki tek bir sayıyı seçin ve kaynağını bulun.', 'Pick one figure from your management meeting and find its source.', 'Wählen Sie eine Kennzahl aus der Leitungsrunde und suchen Sie ihre Quelle.'),
    risk: t('Kayıtlar eksikse rapor yanlış kararı hızlandırır. Önce eksik kayıtların oranına bakın.', 'If records are incomplete, a report only speeds up the wrong decision. First check how many are missing.', 'Sind Einträge lückenhaft, beschleunigt ein Bericht nur die falsche Entscheidung. Prüfen Sie zuerst die Lücken.'),
  },
  {
    id: 'expand',
    title: t('Yeni ülkeye ya da şubeye açılmak', 'Open a new country or branch', 'Ein neues Land oder einen neuen Standort erschließen'),
    today: t('Her yeni yer kendi tablosunu ve kuralını kurar. Merkez, orada ne olduğunu ay sonunda öğrenir.', 'Each new location sets up its own spreadsheets and rules. Head office finds out at the end of the month.', 'Jeder neue Standort führt eigene Tabellen und Regeln. Die Zentrale erfährt erst am Monatsende davon.'),
    target: t('Yeni yer ortak çalışma düzeniyle açılır. Yerel vergi, ücret ve dil kuralları ayrı tutulur.', 'A new location opens with a shared way of working. Local tax, pay and language rules are kept separate.', 'Der neue Standort startet mit der gemeinsamen Arbeitsweise. Örtliche Regeln für Steuer, Lohn und Sprache bleiben getrennt.'),
    chain: ['project-management', 'legal', 'core-hr', 'identity-management', 'payroll', 'sales-tax'],
    support: ['web-content', 'local-seo', 'social-media', 'digital-assets', 'employee-intranet', 'digital-adoption'],
    roles: ['ceo', 'hr', 'finance'],
    measure: t('Hazırlık işlerinin tamamlanma oranı', 'Share of preparation tasks completed', 'Anteil erledigter Vorbereitungen'),
    method: t('Biten açılış işlerini, listedeki bütün açılış işlerine bölün.', 'Divide the finished opening tasks by all opening tasks on the list.', 'Teilen Sie die erledigten Aufgaben durch alle Aufgaben der Eröffnungsliste.'),
    first: t('Son açılan yerin iş listesini çıkarın ve unutulan işleri işaretleyin.', 'Write up the task list of your latest opening and mark what was forgotten.', 'Stellen Sie die Aufgaben der letzten Eröffnung zusammen und markieren Sie Vergessenes.'),
    risk: t('Yerel kurallar belirsizse açılış günü vermeyin. Önce yerel bir uzmana danışın.', 'If local rules are unclear, set no opening date. Consult a local specialist first.', 'Sind örtliche Regeln unklar, nennen Sie keinen Eröffnungstag. Fragen Sie zuerst Fachleute vor Ort.'),
  },
  {
    id: 'delivery',
    title: t('Verilen sözü zamanında tutmak', 'Keep promises on time', 'Zusagen pünktlich einhalten'),
    today: t('Satış gün verir, ama deponun ve vardiyanın durumunu bilmez. Gecikmeyi önce müşteri fark eder.', 'Sales names a date without knowing stock or shifts. The customer is the first to notice the delay.', 'Der Vertrieb nennt einen Termin, ohne Bestand und Schichten zu kennen. Die Verspätung bemerkt zuerst der Kunde.'),
    target: t('Teslim günü stok, iş gücü ve yol bilgisiyle belirlenir. Bir şey değişince ilgili ekip hemen görür.', 'Stock, staffing and transport determine the delivery date. When something changes, the team concerned sees it at once.', 'Bestand, Personal und Transport bestimmen den Liefertermin. Ändert sich etwas, sieht es das zuständige Team sofort.'),
    chain: ['crm', 'erp', 'workforce-management', 'supply-chain', 'edi', 'field-service'],
    support: ['collaboration', 'ai-agents'],
    roles: ['operations', 'sales'],
    measure: t('Söz verilen günde biten işlerin oranı', 'Share of work finished on the promised day', 'Anteil der am zugesagten Tag erledigten Aufträge'),
    method: t('İlk söz verilen günde biten işleri, o dönem için söz verilen bütün işlere bölün.', 'Divide the jobs finished on the first promised day by all jobs promised for that period.', 'Teilen Sie die am zuerst zugesagten Tag erledigten Aufträge durch alle für den Zeitraum zugesagten Aufträge.'),
    first: t('Geciken son beş işte ilk beklemenin nerede başladığını bulun.', 'For your last five late jobs, find where the first wait began.', 'Suchen Sie bei den letzten fünf verspäteten Aufträgen den Beginn des Wartens.'),
    risk: t('Kapasite satıştan azsa daha iyi plan açığı kapatmaz. Önce sözleri azaltın ya da kapasiteyi artırın.', 'If you sell more than you can make, better planning will not close the gap. Promise less or add capacity first.', 'Verkaufen Sie mehr, als Sie schaffen, schließt ein besserer Plan die Lücke nicht. Sagen Sie weniger zu oder erweitern Sie die Kapazität.'),
  },
  {
    id: 'innovate',
    title: t('Yeni fikri hızla denemek', 'Try new ideas quickly', 'Neue Ideen schnell erproben'),
    today: t('Fikir toplantıda kalır ya da hazır olmadan herkese açılır. Ekip, neyin işe yaradığını bilmez.', 'An idea stays in the meeting room or reaches everyone before it is ready. The team never learns what worked.', 'Eine Idee bleibt in der Besprechung oder geht unfertig an alle. Das Team erfährt nie, was funktioniert hat.'),
    target: t('Ekip fikri küçük bir grupla dener. Sonuç baştan seçilen ölçüyle karşılaştırılır ve karar yazılır.', 'The team tries an idea with a small group. It compares the result with a measure chosen in advance and records the decision.', 'Das Team erprobt eine Idee mit einer kleinen Gruppe. Es vergleicht das Ergebnis mit einem vorher gewählten Maß und hält die Entscheidung fest.'),
    chain: ['whiteboards', 'product-management', 'graphic-design', 'cloud-hosting', 'mobile-deployment', 'product-analytics'],
    support: ['shared-documents', 'webinars', 'ai-media', 'desktop-publishing', 'surveys'],
    roles: ['ceo', 'it', 'sales'],
    measure: t('Fikirden karara geçen süre', 'Time from idea to decision', 'Zeit von der Idee bis zur Entscheidung'),
    method: t('Fikrin yazıldığı gün ile devam ya da dur kararının verildiği gün arasındaki günleri sayın.', 'Count the days between writing down the idea and deciding to continue or stop.', 'Zählen Sie die Tage zwischen dem Aufschreiben der Idee und der Entscheidung über Fortsetzung oder Ende.'),
    first: t('Bekleyen bir fikir seçin. Onu durduracak sonucu baştan yazın.', 'Pick one waiting idea. Write down in advance which result would stop it.', 'Wählen Sie eine wartende Idee. Schreiben Sie vorab auf, welches Ergebnis sie beendet.'),
    risk: t('Deneme grubu gerçek müşterilere benzemiyorsa sonuç yanıltır. Önce doğru grubu bulun.', 'If the trial group does not resemble real customers, the result misleads. Find the right group first.', 'Ähnelt die Testgruppe nicht den echten Kunden, täuscht das Ergebnis. Suchen Sie zuerst die richtige Gruppe.'),
  },
];

/* ---------- Worked examples. A decision stands after step number `after`; the later steps fit every option.
   sizes 'team': one team of the company does all its steps. ---------- */

export const examples = [
  {
    id: 'chairs', sector: 'retail', goals: ['delivery', 'revenue'], roles: ['sales', 'operations'], sizes: ['teams'],
    title: t('Depoda eksik çıkan sandalyeler', 'Two chairs short', 'Zwei Stühle zu wenig'),
    event: t('Bir müşteri çevrim içi mağazadan 6 sandalye sipariş eder. Depoda 4 tane vardır.', 'A customer orders 6 chairs online. The warehouse has 4.', 'Ein Kunde bestellt online 6 Stühle. Auf Lager sind 4.'),
    steps: [
      step('ecommerce', t('Müşteri', 'Customer', 'Kunde'), t('Siparişi verir.', 'Places the order.', 'Gibt die Bestellung auf.'), t('Ürün, adet ve adres', 'Product, quantity and address', 'Artikel, Menge und Adresse')),
      step('erp', WHO.stock, t('4 sandalyeyi bu siparişe ayırır. Eksik 2 sandalyenin geliş gününü yazar.', 'Reserves 4 chairs for the order. Notes when the missing 2 will arrive.', 'Reserviert 4 Stühle für die Bestellung. Notiert, wann die fehlenden 2 eintreffen.'), t('Ayrılan miktar ve beklenen gün', 'Reserved quantity and expected day', 'Reservierte Menge und erwarteter Tag')),
      step('supply-chain', WHO.dispatch, t('Müşterinin kabul ettiği teslimatı planlar. Eksik 2 sandalye gelince siparişi tamamlar.', 'Plans the delivery the customer accepted. Completes the order when the missing 2 chairs arrive.', 'Plant die vom Kunden angenommene Lieferung. Vervollständigt die Bestellung, sobald die fehlenden 2 Stühle da sind.'), t('Takip bilgisi ve teslim onayı', 'Tracking details and proof of delivery', 'Sendungsverfolgung und Lieferbestätigung')),
      step('billing', WHO.accounts, t('Yalnız teslim edilen sandalyeleri faturalar.', 'Invoices only the chairs delivered.', 'Stellt nur die gelieferten Stühle in Rechnung.'), t('Fatura ve kalan tutar', 'Invoice and balance', 'Rechnung und Restbetrag')),
    ],
    decision: {
      after: 2, prompt: t('Satış ekibinin müşteriye önereceği teslimatı seçin.', 'Choose the delivery that the sales team offers the customer.', 'Wählen Sie die Lieferung, die der Vertrieb dem Kunden anbietet.'),
      options: [
        { id: 'two', label: t('İki teslimat', 'Two deliveries', 'Zwei Lieferungen'), outcome: t('Müşteri kabul ederse ilk 4 sandalye hemen yola çıkar. Şirket ikinci bir taşıma parası öder. Müşteri iki gönderiyi aynı siparişte izler.', 'If the customer accepts, the first 4 chairs leave at once. The company pays for a second shipment. The customer tracks both under one order.', 'Stimmt der Kunde zu, gehen die ersten 4 Stühle sofort auf den Weg. Das Unternehmen zahlt einen zweiten Versand. Der Kunde verfolgt beide unter einer Bestellung.') },
        { id: 'one', label: t('Tek teslimat', 'One delivery', 'Eine Lieferung'), outcome: t('Müşteri kabul ederse şirket bir kez taşıma parası öder. Müşteri eksik 2 sandalyeyi bekler. 4 sandalye bu süre boyunca depoda ayrılmış kalır.', 'If the customer accepts, the company pays for one shipment. The customer waits for the missing 2 chairs. Meanwhile 4 chairs stay reserved in the warehouse.', 'Stimmt der Kunde zu, zahlt das Unternehmen nur einen Versand. Der Kunde wartet auf die fehlenden 2 Stühle. So lange bleiben 4 Stühle im Lager reserviert.') },
      ],
    },
    result: t('Müşteri eksik ürünü baştan öğrenir ve teslimata kendisi karar verir. Ekipler aynı siparişe bakar.', 'The customer learns about the shortage early and has the final say on delivery. The teams look at the same order.', 'Der Kunde erfährt früh von der Fehlmenge und entscheidet selbst über die Lieferung. Die Teams sehen dieselbe Bestellung.'),
    measure: t('Eksiksiz giden siparişlerin oranı', 'Share of orders sent complete', 'Anteil vollständig versandter Bestellungen'),
    method: t('Tek seferde eksiksiz giden siparişleri bütün siparişlere bölün.', 'Divide the orders sent complete in one shipment by all orders.', 'Teilen Sie die in einer Sendung vollständig versandten Bestellungen durch alle Bestellungen.'),
  },
  {
    id: 'wardrobes', sector: 'manufacturing', goals: ['cash', 'delivery', 'revenue'], roles: ['finance', 'operations', 'sales'], sizes: ['teams', 'group'],
    title: t('Otel için iki ölçüde dolap', 'Wardrobes in two sizes for a hotel', 'Schränke in zwei Größen für ein Hotel'),
    event: t('Bir otel, odaları için iki farklı ölçüde dolap ister. Oda listesini satış ekibine gönderir.', 'A hotel needs wardrobes in two sizes for its rooms. It sends sales the room list.', 'Ein Hotel benötigt Schränke in zwei Größen. Es schickt dem Vertrieb die Zimmerliste.'),
    steps: [
      step('crm', WHO.sales, t('Oda listesini doğrular ve teklifi hazırlar.', 'Confirms the room list and prepares the quote.', 'Prüft die Zimmerliste und erstellt das Angebot.'), t('Onaya hazır teklif', 'Quote ready for approval', 'Angebot zur Freigabe')),
      step('electronic-signatures', t('Otel yöneticisi', 'Hotel manager', 'Hotelleitung'), t('Son teklifi okur ve imzalar.', 'Reads and signs the final quote.', 'Liest und unterschreibt das endgültige Angebot.'), t('İmzalı teklif', 'Signed quote', 'Unterschriebenes Angebot')),
      step('erp', t('Atölye', 'Workshop', 'Werkstatt'), t('Her ölçü için kesim listesini çıkarır.', 'Draws up a cutting list for each size.', 'Erstellt für jede Größe eine Zuschnittliste.'), t('Yalnız ölçüler ve adetler', 'Measurements and quantities only', 'Nur Maße und Stückzahlen')),
      step('supply-chain', WHO.dispatch, t('Teslimatı oda listesiyle karşılaştırır.', 'Checks the delivery against the room list.', 'Gleicht die Lieferung mit der Zimmerliste ab.'), t('Teslim edilen dolapların listesi', 'List of wardrobes delivered', 'Liste der gelieferten Schränke')),
      step('billing', WHO.accounts, t('Teslim edilen dolapları faturaya işler.', 'Invoices the wardrobes delivered.', 'Stellt die gelieferten Schränke in Rechnung.'), t('Fatura', 'Invoice', 'Rechnung')),
    ],
    result: t('Oda listesi bir kez doğrulanır. Atölye, sevkiyat ve muhasebe aynı listeyi kullanır.', 'The room list is confirmed once. Workshop, dispatch and accounting all use it.', 'Die Zimmerliste wird einmal geprüft. Werkstatt, Versand und Buchhaltung nutzen dieselbe Liste.'),
    measure: t('Teslimden faturaya geçen süre', 'Time from delivery to invoice', 'Zeit von der Lieferung bis zur Rechnung'),
    method: t('Teslim onayı ile faturanın gönderildiği an arasındaki saatleri sayın.', 'Count the hours between proof of delivery and sending the invoice.', 'Zählen Sie die Stunden zwischen Lieferbestätigung und Rechnungsversand.'),
  },
  {
    id: 'fridge', sector: 'logistics', goals: ['service'], roles: ['operations'], sizes: ['teams'],
    title: t('Kafede bozulan soğutucu', 'A broken fridge at a café', 'Ein defekter Kühlschrank im Café'),
    event: t('İçecek dağıtan bir şirket, soğutucusunu bir kafeye verir. Kafe arızayı müşteri sayfasından bildirir.', 'A drinks distributor lends its fridge to a café. The café reports a fault through the customer portal.', 'Ein Getränkehändler stellt einem Café einen Kühlschrank zur Verfügung. Das Café meldet im Kundenportal einen Defekt.'),
    steps: [
      step('help-desk', WHO.support, t('Cihaz kaydını kontrol eder ve sorunu doğrular.', 'Checks the equipment record and confirms the problem.', 'Prüft die Gerätedaten und bestätigt das Problem.'), t('Cihaz, adres ve sorun', 'Equipment, address and problem', 'Gerät, Adresse und Problem')),
      step('field-service', t('Servis sorumlusu', 'Service coordinator', 'Einsatzplanung'), t('Gerekli parçayı taşıyan teknisyeni seçer. Kafeyle saati belirler.', 'Picks a technician who carries the part. Sets a time with the café.', 'Wählt eine Fachkraft mit dem passenden Teil. Vereinbart mit dem Café eine Uhrzeit.'), t('Randevu ve parça bilgisi', 'Appointment and part details', 'Termin und Ersatzteil')),
      step('supply-chain', t('Teknisyen ve depo', 'Technician and warehouse', 'Technik und Lager'), t('Teknisyen parçayı değiştirir ve kaydeder. Depo stoku günceller.', 'The technician replaces the part and records it. The warehouse updates stock.', 'Die Fachkraft tauscht das Teil und erfasst es. Das Lager aktualisiert den Bestand.'), t('Kullanılan parça ve kalan stok', 'Part used and stock left', 'Verbautes Teil und Restbestand')),
      step('surveys', t('Kafe', 'Café', 'Café'), t('Onarımı onaylar. Destek ekibi talebi bundan sonra kapatır.', 'Confirms the repair. Only then does support close the request.', 'Bestätigt die Reparatur. Erst dann schließt der Kundendienst den Vorgang.'), t('Müşteri onayı', 'Customer confirmation', 'Bestätigung des Kunden')),
    ],
    result: t('Teknisyen doğru parçayla yola çıkar. Talep, kafe onay verince kapanır.', 'The technician sets off with the right part. The request closes when the café confirms the repair.', 'Die Fachkraft fährt mit dem richtigen Teil los. Der Vorgang endet mit der Bestätigung des Cafés.'),
    measure: t('İlk ziyarette biten onarımların oranı', 'Share of repairs done on the first visit', 'Anteil der Reparaturen beim ersten Einsatz'),
    method: t('Tek ziyarette biten onarımları bütün onarımlara bölün.', 'Divide the repairs finished in one visit by all repairs.', 'Teilen Sie die beim ersten Einsatz erledigten Reparaturen durch alle Reparaturen.'),
  },
  {
    id: 'leave', sector: 'health', goals: ['delivery', 'decision'], roles: ['hr', 'operations'], sizes: ['teams'],
    title: t('Aynı gün için iki izin talebi', 'Two leave requests for one day', 'Zwei Urlaubsanträge für einen Tag'),
    event: t('Bir klinikte 2 çalışan aynı gün izin ister. O gün randevular vardır.', 'At a clinic, 2 employees request the same day off. Patients have appointments that day.', 'In einer Praxis möchten 2 Beschäftigte am selben Tag frei nehmen. Für diesen Tag bestehen Termine.'),
    steps: [
      step('core-hr', t('Çalışanlar', 'Employees', 'Beschäftigte'), t('İzin talebini gönderir ve başka bir gün de yazar.', 'Send their requests and name another possible day.', 'Senden ihre Anträge und nennen einen Ausweichtag.'), t('İstenen gün ve öbür gün', 'Requested day and alternative', 'Wunschtag und Ausweichtag')),
      step('clinic-management', t('Danışma', 'Reception', 'Empfang'), t('O günkü randevuları ve gereken kişi sayısını gösterir.', 'Shows that day’s appointments and the staff needed.', 'Zeigt die Termine des Tages und den Personalbedarf.'), t('Gereken en az kişi sayısı', 'Minimum staff needed', 'Mindestbesetzung')),
      step('workforce-management', t('Vardiya sorumlusu', 'Shift manager', 'Schichtleitung'), t('Kararı çizelgeye işler ve herkese aynı anda bildirir.', 'Enters the decision in the schedule and tells everyone at once.', 'Trägt die Entscheidung in den Plan ein und informiert alle gleichzeitig.'), t('Yeni vardiya çizelgesi', 'Updated shift schedule', 'Neuer Schichtplan')),
      step('payroll', WHO.hr, t('Kesinleşen izinleri ücret hesabına aktarır.', 'Transfers approved leave to the payroll calculation.', 'Übernimmt genehmigte Tage in die Lohnabrechnung.'), t('Onaylı izin günleri', 'Approved leave days', 'Genehmigte Urlaubstage')),
    ],
    decision: {
      after: 2, prompt: t('Vardiya sorumlusunun yerine siz karar verin.', 'Decide on behalf of the shift manager.', 'Entscheiden Sie anstelle der Schichtleitung.'),
      options: [
        { id: 'both', label: t('İki izni de onaylayın', 'Approve both', 'Beide genehmigen'), outcome: t('İki çalışan da izinli olur. Klinik bazı randevuları taşımak için hastaları aramalıdır.', 'Both employees get the day off. The clinic must call patients to move some appointments.', 'Beide haben frei. Die Praxis muss Patienten anrufen und Termine verschieben.') },
        { id: 'swap', label: t('Birine öbür günü önerin', 'Offer one the other day', 'Einer Person den Ausweichtag anbieten'), outcome: t('Randevular yerinde kalır. Bir çalışan, yazdığı öbür gün izin kullanır. Sorumlu seçimin nedenini ona açıklar.', 'Appointments stay in place. One employee takes the alternative day. The manager explains the choice.', 'Die Termine bleiben bestehen. Eine Person nimmt den Ausweichtag. Die Leitung begründet die Wahl.') },
        { id: 'cover', label: t('Yerine bakacak kişi bulun', 'Find cover', 'Vertretung suchen'), outcome: t('İki çalışan da izinli olur ve randevular sürer. Yerine bakan kişinin haftalık çalışma süresi önce kontrol edilir.', 'Both get the day off and appointments go ahead. The weekly hours of the person covering are checked first.', 'Beide haben frei und die Termine finden statt. Zuvor wird die Wochenarbeitszeit der Vertretung geprüft.') },
      ],
    },
    result: t('Karar randevulara bakılarak verilir. Çalışanlar sonucu ve nedenini aynı yerden öğrenir.', 'The decision takes appointments into account. Employees see the outcome and the reason in one place.', 'Die Entscheidung berücksichtigt die Termine. Die Beschäftigten sehen Ergebnis und Begründung an einem Ort.'),
    measure: t('İzin talebinin yanıtlanma süresi', 'Time to answer a leave request', 'Zeit bis zur Antwort auf einen Urlaubsantrag'),
    method: t('Talep ile yanıt arasındaki saatleri sayın. Taşınan randevuları da ayrı yazın.', 'Count the hours between request and answer. Record moved appointments separately.', 'Zählen Sie die Stunden zwischen Antrag und Antwort. Erfassen Sie verschobene Termine getrennt.'),
  },
  {
    id: 'course', sector: 'education', goals: ['revenue', 'innovate'], roles: ['operations', 'ceo'], sizes: ['team'],
    title: t('Kursa beklenenden çok başvuru', 'More applicants than places', 'Mehr Anmeldungen als Plätze'),
    event: t('Bir dil okulu yeni bir kurs açar. Sınıfta 12 kişilik yer vardır.', 'A language school opens a new course. The class has 12 places.', 'Eine Sprachschule eröffnet einen neuen Kurs. Er hat 12 Plätze.'),
    steps: [
      step('email-marketing', t('Kurs koordinatörü', 'Course coordinator', 'Kurskoordination'), t('Yeni kursu, bu konuyu seçen abonelere duyurur.', 'Announces the course to subscribers who chose the topic.', 'Kündigt den Kurs Abonnenten an, die das Thema gewählt haben.'), t('Kayıt bağlantısına gelenler', 'People who opened the sign-up link', 'Personen auf der Anmeldeseite')),
      step('education', t('Kurs koordinatörü', 'Course coordinator', 'Kurskoordination'), t('Gelen 18 başvuruyu sınıftaki yer sayısıyla karşılaştırır.', 'Compares the 18 applications received with the places in the class.', 'Vergleicht die 18 Anmeldungen mit den freien Plätzen.'), t('Yer bulamayan 6 başvuru', '6 applicants without a place', '6 Anmeldungen ohne Platz')),
      step('payment-gateways', t('Öğrenciler', 'Students', 'Teilnehmende'), t('Yeri kesinleşen kişiler ödemeyi yapar.', 'Those with a confirmed place pay.', 'Wer einen festen Platz hat, bezahlt.'), t('Kesin kayıt listesi', 'Confirmed class list', 'Verbindliche Teilnahmeliste')),
      step('surveys', t('Kurs koordinatörü', 'Course coordinator', 'Kurskoordination'), t('İlk dersten sonra öğrencilere saatin uygunluğunu sorar.', 'Asks students after the first class whether the time suits them.', 'Fragt nach der ersten Stunde, ob die Uhrzeit passt.'), t('Sonraki kursun saat bilgisi', 'Times for the next course', 'Uhrzeiten für den nächsten Kurs')),
    ],
    decision: {
      after: 2, prompt: t('Koordinatörün yerine siz karar verin.', 'Decide on behalf of the coordinator.', 'Entscheiden Sie anstelle der Kurskoordination.'),
      options: [
        { id: 'second', label: t('İkinci grubu açın', 'Open a second group', 'Zweite Gruppe öffnen'), outcome: t('18 kişinin hepsi yer bulur. Gruplar 9 kişilik olur. Kurs ikinci bir eğitmen ve sınıf için para ayırır.', 'All 18 people get a place. Each group has 9 students. The school pays for a second tutor and room.', 'Alle 18 Personen erhalten einen Platz. Jede Gruppe hat 9 Teilnehmende. Die Schule bezahlt eine zweite Lehrkraft und einen Raum.') },
        { id: 'wait', label: t('Bekleme listesi kurun', 'Start a waiting list', 'Warteliste anlegen'), outcome: t('12 kişi hemen başlar. 6 kişi sonraki kurs için sırada bekler. Ek gider oluşmaz, ama bekleyenler vazgeçebilir.', '12 people start now. 6 wait for the next course. There is no extra cost, but those waiting may drop out.', '12 Personen beginnen sofort. 6 warten auf den nächsten Kurs. Es entstehen keine Mehrkosten, doch Wartende können abspringen.') },
      ],
    },
    result: t('Ekip, ek grup kararını gerçek başvuru sayısıyla verir. Sonraki kursun saati de öğrencilerin yanıtına dayanır.', 'The team decides on a second group from actual applications. Student answers shape the next timetable.', 'Das Team entscheidet anhand der tatsächlichen Anmeldungen. Die Antworten prägen den nächsten Stundenplan.'),
    measure: t('Başvurunun kesin kayda dönme oranı', 'Application-to-enrolment rate', 'Anteil der Anmeldungen mit fester Teilnahme'),
    method: t('Ödemesi tamamlanan kayıtları bütün başvurulara bölün.', 'Divide paid enrolments by all applications.', 'Teilen Sie die bezahlten Anmeldungen durch alle Anmeldungen.'),
  },
  {
    id: 'lease', sector: 'property', goals: ['cash'], roles: ['finance', 'sales'], sizes: ['teams'],
    title: t('İmzadan önce değişen taşınma günü', 'A moving date that changes before signing', 'Ein Einzugstermin ändert sich vor der Unterschrift'),
    event: t('Kiracı sözleşmeyi imzalamadan önce taşınma gününü değiştirir.', 'A tenant changes the moving date before signing the lease.', 'Ein Mieter ändert vor der Unterschrift den Einzugstermin.'),
    steps: [
      step('real-estate', t('Danışman', 'Agent', 'Maklerbüro'), t('Dairenin yeni günde boş olacağını mülk sahibinden doğrular.', 'Confirms with the owner that the home will be free on the new date.', 'Klärt mit der Eigentümerin, ob die Wohnung am neuen Tag frei ist.'), t('Kesinleşen taşınma günü', 'Confirmed moving date', 'Bestätigter Einzugstag')),
      step('contract-management', t('Sözleşme sorumlusu', 'Contract manager', 'Vertragsverwaltung'), t('Eski metni geri çeker ve değişen maddeyi işaretler.', 'Withdraws the old text and marks the clause that changed.', 'Zieht den alten Text zurück und markiert die geänderte Klausel.'), t('Tek geçerli metin', 'One valid text', 'Ein gültiger Text')),
      step('electronic-signatures', t('Kiracı ve mülk sahibi', 'Tenant and owner', 'Mieter und Eigentümerin'), t('İki taraf da yeni metni imzalar.', 'Both sign the new text.', 'Beide unterschreiben den neuen Text.'), t('İmzalı sözleşme', 'Signed lease', 'Unterschriebener Mietvertrag')),
      step('subscription-revenue', WHO.accounts, t('İlk kirayı yeni taşınma gününe göre hesaplar.', 'Calculates the first rent from the new moving date.', 'Berechnet die erste Miete ab dem neuen Einzugstag.'), t('Kira ödeme takvimi', 'Rent payment calendar', 'Zahlungsplan für die Miete')),
      step('accounting', WHO.accounts, t('Gelen ilk ödemeyi bu sözleşmeyle eşleştirir.', 'Matches the first payment with this lease.', 'Ordnet die erste Zahlung diesem Vertrag zu.'), t('Kapanan ilk ay', 'First month settled', 'Abgeschlossener erster Monat')),
    ],
    result: t('İki taraf da yalnız geçerli metni görür. Kira, gerçekten taşınılan günden başlar.', 'Both sides see only the valid text. Rent starts on the actual moving date.', 'Beide Seiten sehen nur den gültigen Text. Die Miete beginnt am tatsächlichen Einzugstag.'),
    measure: t('Düzeltilen ilk faturaların oranı', 'Share of first invoices corrected', 'Anteil korrigierter Erstrechnungen'),
    method: t('Sonradan düzeltilen ilk faturaları bütün ilk faturalara bölün.', 'Divide the first invoices corrected later by all first invoices.', 'Teilen Sie die nachträglich korrigierten Erstrechnungen durch alle Erstrechnungen.'),
  },
  {
    id: 'drawing', sector: 'construction', goals: ['delivery'], roles: ['operations'], sizes: ['teams', 'group'],
    title: t('Kesimden sonra değişen pencere ölçüsü', 'A window size that changes after cutting', 'Ein Fenstermaß ändert sich nach dem Zuschnitt'),
    event: t('Mimar 10 pencerenin ölçüsünü değiştirir. Atölye o sırada 3 çerçeveyi kesmiştir.', 'An architect changes the size of 10 windows. The workshop has already cut 3 frames.', 'Eine Architektin ändert das Maß von 10 Fenstern. Die Werkstatt hat bereits 3 Rahmen zugeschnitten.'),
    steps: [
      step('construction', t('Mimar', 'Architect', 'Architekturbüro'), t('Yeni ölçüyü yapı modeline girer.', 'Enters the new size in the building model.', 'Trägt das neue Maß in das Gebäudemodell ein.'), t('Değişen ölçü ve etkilenen pencereler', 'New size and affected windows', 'Neues Maß und betroffene Fenster')),
      step('project-management', WHO.project, t('Kalan 7 çerçevenin kesimini durdurur.', 'Stops cutting of the remaining 7 frames.', 'Stoppt den Zuschnitt der übrigen 7 Rahmen.'), t('Durdurulan işlerin listesi', 'List of paused work', 'Liste der gestoppten Arbeiten')),
      step('shared-documents', t('Mimar ve atölye', 'Architect and workshop', 'Architekturbüro und Werkstatt'), t('Kesilen 3 çerçevenin nerede kullanılabileceğini birlikte yazar.', 'Agree in writing where the 3 cut frames can be used.', 'Halten gemeinsam fest, wo die 3 Rahmen passen.'), t('Ortak karar notu', 'Shared decision note', 'Gemeinsame Entscheidungsnotiz')),
      step('erp', t('Atölye', 'Workshop', 'Werkstatt'), t('Onaylanan çizimle kesime yeniden başlar.', 'Resumes cutting with the approved drawing.', 'Setzt den Zuschnitt mit der freigegebenen Zeichnung fort.'), t('Yeni bitiş günü', 'New completion date', 'Neuer Fertigstellungstag')),
    ],
    result: t('Atölye yanlış ölçüyle kesmeyi sürdürmez. Kesilmiş parçalar için karar yazılı kalır.', 'The workshop stops cutting to the wrong size. The decision on finished pieces is on record.', 'Die Werkstatt schneidet nicht weiter nach dem falschen Maß zu. Die Entscheidung über fertige Teile ist dokumentiert.'),
    measure: t('Değişiklikten sonra eski ölçüyle kesilen parça', 'Parts cut to the old size after a change', 'Teile, die nach der Änderung falsch zugeschnitten wurden'),
    method: t('Değişikliğin yazıldığı andan sonra eski ölçüyle kesilen parçaları sayın.', 'Count the parts cut to the old size after the change was recorded.', 'Zählen Sie die Teile, die nach Erfassung der Änderung mit altem Maß zugeschnitten wurden.'),
  },
  {
    id: 'donation', sector: 'nonprofit', goals: ['decision'], roles: ['finance', 'ceo'], sizes: ['teams'],
    title: t('Bir bağışın nereye gittiğini göstermek', 'Showing where a donation went', 'Zeigen, wohin eine Spende ging'),
    event: t('Bir bağışçı, 3 köy okulundaki kitaplıklar için bağış yapar. Yıl sonunda özet ister.', 'A donor funds libraries in 3 village schools. At the end of the year, the donor asks for a summary.', 'Eine Spenderin finanziert Büchereien in 3 Dorfschulen. Am Jahresende bittet sie um eine Übersicht.'),
    steps: [
      step('non-profits', WHO.project, t('Bağışı 3 okula ayırır ve her okulun payını yazar.', 'Divides the donation between 3 schools and records each share.', 'Teilt die Spende auf 3 Schulen auf und hält jeden Anteil fest.'), t('Okul başına ayrılan tutar', 'Amount set aside per school', 'Betrag je Schule')),
      step('text-recognition', t('Gönüllü', 'Volunteer', 'Ehrenamtliche'), t('Alım fişlerini tarar ve okunan tutarı kontrol eder.', 'Scans the receipts and checks the amounts read.', 'Scannt die Belege und prüft die gelesenen Beträge.'), t('Okula bağlı fişler', 'Receipts linked to a school', 'Belege je Schule')),
      step('accounting', WHO.accounts, t('Fişleri ödemelerle karşılaştırır.', 'Compares receipts with payments.', 'Gleicht Belege mit Zahlungen ab.'), t('Harcanan ve kalan tutar', 'Amounts spent and left', 'Ausgegebene und übrige Beträge')),
      step('business-intelligence', WHO.project, t('Okul başına özeti hazırlar.', 'Prepares a summary for each school.', 'Erstellt eine Übersicht je Schule.'), t('Bağışçıya giden özet', 'Summary for the donor', 'Übersicht für die Spenderin')),
    ],
    result: t('Özet, yıl sonunda yeniden hesap yapmadan hazır olur. Her tutarın fişi bulunur.', 'The summary is ready without recalculating at the end of the year. Each amount has its receipt.', 'Die Übersicht entsteht ohne neue Berechnung am Jahresende. Zu jedem Betrag gibt es einen Beleg.'),
    measure: t('Belgesi olan harcamaların oranı', 'Share of spending with a receipt', 'Anteil der Ausgaben mit Beleg'),
    method: t('Fişi bağlı olan harcama tutarını toplam harcamaya bölün.', 'Divide the spending linked to a receipt by total spending.', 'Teilen Sie die Ausgaben mit Beleg durch die Gesamtausgaben.'),
  },
  {
    id: 'country', sector: 'manufacturing', goals: ['expand', 'access'], roles: ['ceo', 'hr', 'finance'], sizes: ['group'],
    title: t('İkinci ülkede ilk satış ofisi', 'A first sales office in a second country', 'Das erste Vertriebsbüro in einem zweiten Land'),
    event: t('Bir mobilya üreticisi ikinci bir ülkede satış ofisi açmaya karar verir.', 'A furniture maker decides to open a sales office in a second country.', 'Ein Möbelhersteller beschließt, in einem zweiten Land ein Vertriebsbüro zu eröffnen.'),
    steps: [
      step('project-management', WHO.project, t('Açılış işlerini sırasıyla yazar ve her işe bir sorumlu verir.', 'Lists the opening tasks in order and gives each an owner.', 'Ordnet die Aufgaben der Eröffnung und benennt Zuständige.'), t('Sorumlusu belli iş listesi', 'Task list with owners', 'Aufgabenliste mit Zuständigen')),
      step('legal', t('Hukuk ekibi', 'Legal team', 'Rechtsabteilung'), t('Yerel kuralları o ülkedeki uzmana sorar. Yanıtı dosyaya ekler.', 'Asks a specialist in that country about local rules. Files the answer.', 'Fragt Fachleute vor Ort nach den Regeln. Legt die Antwort in der Akte ab.'), t('Uyulacak kurallar', 'Rules to follow', 'Geltende Regeln')),
      step('core-hr', WHO.hr, t('Yeni çalışanları ve başlama günlerini kaydeder.', 'Records new employees and their start dates.', 'Erfasst neue Beschäftigte und ihren ersten Arbeitstag.'), t('Ad, görev ve başlama günü', 'Name, role and start date', 'Name, Aufgabe und Beginn')),
      step('identity-management', WHO.it, t('Yalnız yeni ofisin kayıtlarını açan yetkiler verir.', 'Grants access to the records of the new office only.', 'Vergibt nur Rechte für die Daten des neuen Büros.'), t('Hazır hesaplar', 'Accounts ready for use', 'Eingerichtete Konten')),
      step('payroll', t('Finans ekibi', 'Finance team', 'Finanzabteilung'), t('İlk ücretleri o ülkenin ödeme takvimine göre hazırlar.', 'Prepares the first salaries to that country’s payment calendar.', 'Bereitet die ersten Gehälter nach dem örtlichen Zahlungskalender vor.'), t('Onaya hazır ücret listesi', 'Payroll ready for approval', 'Gehaltsliste zur Freigabe')),
    ],
    result: t('Merkez hangi hazırlığın eksik olduğunu görür. Yerel kurallar öbür ülkenin kurallarıyla karışmaz.', 'Head office sees which preparations are missing. Local rules stay apart from those of the home country.', 'Die Zentrale sieht, was noch fehlt. Örtliche Regeln bleiben von denen des Heimatlandes getrennt.'),
    measure: t('Açılış günü eksik kalan işler', 'Tasks left open on the first day', 'Offene Aufgaben am Eröffnungstag'),
    method: t('Açılış sabahı listede açık duran işleri sayın.', 'Count the tasks still open on the morning of the opening.', 'Zählen Sie die offenen Aufgaben am Morgen der Eröffnung.'),
  },
  {
    id: 'branch', sector: 'retail', goals: ['expand'], roles: ['ceo'], sizes: ['teams', 'group'],
    title: t('Yeni mağazanın açılış haftası', 'Opening week at a new shop', 'Die Eröffnungswoche einer neuen Filiale'),
    event: t('Bir mağaza zinciri yeni bir şehirde mağaza açar. Açılış günü son anda değişir.', 'A chain opens a shop in a new city. The opening date changes at the last moment.', 'Eine Handelskette eröffnet in einer neuen Stadt. Der Eröffnungstag ändert sich in letzter Minute.'),
    steps: [
      step('digital-assets', t('Marka sorumlusu', 'Brand manager', 'Markenverantwortliche'), t('Onaylı logo ve fotoğrafları yeni mağazayla paylaşır.', 'Shares approved logos and photos with the new shop.', 'Teilt freigegebene Logos und Fotos mit der Filiale.'), t('Kullanılabilir görseller', 'Images cleared for use', 'Freigegebene Bilder')),
      step('graphic-design', t('Tasarımcı', 'Designer', 'Gestaltung'), t('Yeni günü vitrin ve telefon görsellerine yazar.', 'Puts the new date on window and phone graphics.', 'Setzt den neuen Tag in Schaufenster- und Handygrafiken ein.'), t('Son görseller', 'Final graphics', 'Endgültige Grafiken')),
      step('web-content', WHO.editor, t('Mağaza sayfasını ve duyuruyu aynı saatte yayımlar.', 'Publishes the shop page and the announcement at the same time.', 'Veröffentlicht Filialseite und Mitteilung zur selben Zeit.'), t('Tek ve güncel açılış bilgisi', 'One current opening notice', 'Eine aktuelle Eröffnungsmeldung')),
      step('local-seo', WHO.editor, t('Harita ve arama kayıtlarındaki günü düzeltir.', 'Corrects the date in map and search listings.', 'Korrigiert den Tag in Karten- und Suchdiensten.'), t('Doğru adres ve saatler', 'Correct address and hours', 'Richtige Adresse und Zeiten')),
      step('social-media', t('İletişim ekibi', 'Communications team', 'Kommunikation'), t('Gelen soruları toplar ve tek bir yanıt yayımlar.', 'Collects incoming questions and publishes one answer.', 'Sammelt Fragen und veröffentlicht eine gemeinsame Antwort.'), t('Sık sorulan konular', 'Common topics', 'Häufige Themen')),
    ],
    result: t('Müşteri her yerde aynı açılış gününü görür. Yanlış günde gelen müşteri sayısı azalabilir.', 'Customers see the same opening date everywhere. Fewer may come on the wrong day.', 'Kunden sehen überall denselben Eröffnungstag. So kommen vielleicht weniger am falschen Tag.'),
    measure: t('Eski günü gösteren yayın sayısı', 'Number of places showing the old date', 'Anzahl der Stellen mit altem Datum'),
    method: t('Değişiklikten bir saat sonra eski günü gösteren sayfa ve ilanları sayın.', 'One hour after the change, count the pages and ads still showing the old date.', 'Zählen Sie eine Stunde nach der Änderung Seiten und Anzeigen mit altem Datum.'),
  },
  {
    id: 'transfer', sector: 'health', goals: ['access'], roles: ['it', 'hr'], sizes: ['teams', 'group'],
    title: t('Görev değiştiren hemşirenin yetkileri', 'Access rights when a nurse changes role', 'Zugriffsrechte beim Aufgabenwechsel einer Pflegekraft'),
    event: t('Bir hemşire hasta bakımından personel eğitimine geçer. Hasta kayıtlarına artık ihtiyacı yoktur.', 'A nurse moves from patient care to staff training. Patient records are no longer needed for the job.', 'Eine Pflegekraft wechselt von der Pflege in die Schulung des Personals. Für die neue Aufgabe braucht sie keine Patientenakten mehr.'),
    steps: [
      step('core-hr', WHO.hr, t('Yeni görevi ve başlama gününü kaydeder.', 'Records the new role and its start date.', 'Erfasst die neue Aufgabe und ihren Beginn.'), t('Görev değişikliği', 'Change of role', 'Aufgabenwechsel')),
      step('identity-management', WHO.it, t('O gün hasta kayıtlarını kapatır ve eğitim uygulamasını açar.', 'Closes patient records that day and opens the training application.', 'Sperrt an diesem Tag die Patientenakten und öffnet die Schulungsanwendung.'), t('Yeni yetki listesi', 'New list of access rights', 'Neue Liste der Zugriffsrechte')),
      step('cybersecurity', t('Güvenlik sorumlusu', 'Security officer', 'Sicherheitsbeauftragte'), t('Eski yetkiyle açık kalan oturumu kontrol eder.', 'Checks for sessions still open with the old rights.', 'Prüft, ob noch Sitzungen mit alten Rechten offen sind.'), t('Kontrol sonucu', 'Result of the check', 'Prüfergebnis')),
      step('risk-audit', t('Denetçi', 'Auditor', 'Interne Prüfung'), t('Değişikliği ve onaylayan kişiyi kayıttan okur.', 'Reads the change and its approver from the record.', 'Liest Änderung und freigebende Person im Protokoll nach.'), t('Denetim kaydı', 'Audit record', 'Prüfprotokoll')),
    ],
    result: t('Hemşire yeni işine ilk gün başlayabilir. Hasta kayıtlarını yalnız bakım ekibi görür.', 'The nurse can start the new job on day one. Only the care team sees patient records.', 'Die Pflegekraft kann am ersten Tag beginnen. Patientenakten sieht nur das Pflegeteam.'),
    measure: t('Görev bittikten sonra açık kalan yetki', 'Access left open after a role ends', 'Offene Rechte nach Ende einer Aufgabe'),
    method: t('Görevi değişen kişilerde, eski göreve ait açık yetkileri sayın.', 'For people who changed roles, count the rights from the old role that are still open.', 'Zählen Sie bei Personen mit neuer Aufgabe die noch offenen Rechte der alten Aufgabe.'),
  },
  {
    id: 'app', sector: 'retail', goals: ['innovate', 'decision'], roles: ['it'], sizes: ['teams'],
    title: t('Mağaza uygulamasında kısa sipariş yolu', 'A shorter order path in a shop app', 'Ein kürzerer Bestellweg in der Shop-App'),
    event: t('Müşteriler telefonda siparişi yarıda bırakır. Ekip daha kısa bir yol denemek ister.', 'Customers abandon orders on their phones. The team wants to try a shorter path.', 'Kunden brechen Bestellungen am Handy ab. Das Team möchte einen kürzeren Weg erproben.'),
    steps: [
      step('whiteboards', t('Ürün ekibi', 'Product team', 'Produktteam'), t('Bugünkü adımları çizer ve tekrar eden ekranı bulur.', 'Draws the current steps and finds a repeated screen.', 'Zeichnet die heutigen Schritte und findet einen doppelten Bildschirm.'), t('Kısa yolun çizimi', 'Sketch of the shorter path', 'Skizze des kürzeren Wegs')),
      step('product-management', t('Ürün sorumlusu', 'Product manager', 'Produktverantwortliche'), t('Denemeyi 2 mağazayla sınırlar. Durdurma koşulunu yazar.', 'Limits the trial to 2 shops. Writes down when to stop.', 'Begrenzt den Test auf 2 Filialen. Hält fest, wann er endet.'), t('Kapsam ve durdurma koşulu', 'Scope and stopping rule', 'Umfang und Abbruchregel')),
      step('mobile-deployment', t('Geliştirici', 'Developer', 'Entwicklung'), t('Yeni sürümü önce deneme telefonlarında sınar.', 'Tests the new version on trial phones first.', 'Prüft die neue Version zuerst auf Testgeräten.'), t('Testten geçen sürüm', 'Version that passed the tests', 'Geprüfte Version')),
      step('product-analytics', t('Ürün sorumlusu', 'Product manager', 'Produktverantwortliche'), t('Eski ve yeni yolda tamamlanan siparişleri karşılaştırır.', 'Compares completed orders on the old and new paths.', 'Vergleicht abgeschlossene Bestellungen auf altem und neuem Weg.'), t('Devam ya da dur kararı', 'Decision to continue or stop', 'Entscheidung über Fortsetzung oder Ende')),
    ],
    result: t('Şirket kararı 2 mağazanın sonucuyla verir. Sonuç kötüyse öbür mağazalar etkilenmez.', 'The company decides from the results of 2 shops. If they are poor, the other shops are unaffected.', 'Das Unternehmen entscheidet anhand von 2 Filialen. Fällt der Test schlecht aus, bleiben die übrigen unberührt.'),
    measure: t('Başlanan siparişin tamamlanma oranı', 'Share of started orders completed', 'Anteil abgeschlossener Bestellungen'),
    method: t('Tamamlanan siparişleri, başlanan siparişlere bölün. İki yolu aynı günlerde karşılaştırın.', 'Divide completed orders by started orders. Compare both paths over the same days.', 'Teilen Sie abgeschlossene durch begonnene Bestellungen. Vergleichen Sie beide Wege an denselben Tagen.'),
  },
  {
    id: 'tenants', sector: 'property', goals: ['service'], roles: ['operations', 'it'], sizes: ['teams', 'group'],
    title: t('Kiracı sorularında yapay zekâ ve insan', 'AI and people answering tenants', 'KI und Menschen beantworten Mieterfragen'),
    event: t('Bir site yönetimine aynı gün birçok soru gelir. Çoğu aidat ve asansörle ilgilidir.', 'A property manager receives many questions in one day. Most concern service charges and the lift.', 'Eine Hausverwaltung erhält an einem Tag viele Fragen. Die meisten betreffen Nebenkosten und Aufzug.', 'A property manager receives many questions in one day. Most concern service charges and the elevator.'),
    steps: [
      step('ai-chatbots', t('Yapay zekâ yardımcısı', 'AI assistant', 'KI-Assistenz'), t('Yalnız onaylı rehberden yanıt verir. Bilmediği soruyu insana gönderir.', 'Answers only from the approved guide. Sends other questions to a person.', 'Antwortet nur aus dem freigegebenen Leitfaden. Leitet andere Fragen an Menschen weiter.'), t('Soru ve o ana kadarki yazışma', 'Question and conversation so far', 'Frage und bisheriger Verlauf')),
      step('service-automation', WHO.support, t('Aynı arızayı bildiren mesajları tek işte toplar.', 'Groups messages about the same fault into one job.', 'Fasst Meldungen zum selben Defekt zusammen.'), t('Tek arıza kaydı', 'One fault record', 'Ein Störungseintrag')),
      step('business-telephony', WHO.support, t('Asansörde kalan kişi ararsa onu hemen görevliye bağlar.', 'Connects anyone stuck in the lift to a person at once.', 'Verbindet im Aufzug Eingeschlossene sofort mit einer Fachkraft.', 'Connects anyone stuck in the elevator to a person at once.'), t('Acil çağrı bilgisi', 'Emergency call details', 'Angaben zum Notruf')),
      step('model-operations', t('Veri ekibi', 'Data team', 'Datenteam'), t('Yanlış yanıtları inceler. Düzelen sürümü eski sorularla yeniden dener.', 'Reviews wrong answers. Tests the corrected version on past questions.', 'Prüft falsche Antworten. Testet die korrigierte Version mit früheren Fragen.'), t('Denenmiş yeni sürüm', 'Tested new version', 'Geprüfte neue Version')),
    ],
    result: t('Basit sorular hemen yanıt bulur. Acil ve belirsiz durumlara insan bakar.', 'Simple questions get an immediate answer. People handle emergencies and unclear cases.', 'Einfache Fragen werden sofort beantwortet. Um Notfälle und unklare Fälle kümmern sich Menschen.'),
    measure: t('İnsana geç giden soruların sayısı', 'Questions passed to a person too late', 'Zu spät weitergeleitete Fragen'),
    method: t('Yardımcının yanlış ya da eksik yanıtladığı, sonra insana giden soruları sayın.', 'Count the questions the assistant answered wrongly or only in part before a person took over.', 'Zählen Sie falsch oder unvollständig beantwortete Fragen, die später Menschen übernahmen.'),
  },
  {
    id: 'supplier', sector: 'manufacturing', goals: ['delivery'], roles: ['operations', 'sales'], sizes: ['group'],
    title: t('İki şirket arasında geciken kumaş', 'Late fabric between two companies', 'Verspäteter Stoff zwischen zwei Firmen'),
    event: t('Bir koltuk üreticisi 80 metre kumaş bekler. Tedarikçi yalnız 50 metre gönderebilir.', 'A sofa maker expects 80 metres of fabric. The supplier can send only 50.', 'Ein Polsterhersteller erwartet 80 Meter Stoff. Der Lieferant kann nur 50 Meter schicken.'),
    steps: [
      step('edi', t('Tedarikçi', 'Supplier', 'Lieferant'), t('Eksik miktarı kendi programından bildirir.', 'Reports the shortfall from its own program.', 'Meldet die Fehlmenge aus dem eigenen Programm.'), t('50 metre ve yeni geliş günü', '50 metres and a new arrival date', '50 Meter und neuer Liefertag')),
      step('erp', WHO.planner, t('30 metrelik açığın hangi siparişleri etkilediğini bulur.', 'Finds which orders the 30 metre gap affects.', 'Ermittelt, welche Aufträge die Lücke von 30 Metern betrifft.'), t('Etkilenen siparişler', 'Affected orders', 'Betroffene Aufträge')),
      step('ai-agents', t('Satın alma sorumlusu', 'Purchasing manager', 'Einkauf'), t('Seçilen tedarikçiye 30 metre için yazı gönderir. Taslağı yapay zekâ yardımcısı yazar, son metni sorumlu onaylar.', 'Writes to the chosen supplier about the 30 metres. The AI assistant drafts the message and the manager approves it.', 'Schreibt dem gewählten Lieferanten wegen der 30 Meter. Die KI-Assistenz entwirft den Text, der Einkauf gibt ihn frei.'), t('Onaylı miktar ve gün', 'Approved quantity and date', 'Freigegebene Menge und Termin')),
      step('crm', WHO.sales, t('Kesinleşen teslim gününü müşteriye, müşteri sormadan önce bildirir.', 'Tells customers the confirmed date before they ask.', 'Nennt Kunden den bestätigten Termin, bevor sie nachfragen.'), t('Müşterinin onayladığı gün', 'Date accepted by the customer', 'Vom Kunden bestätigter Termin')),
    ],
    decision: {
      after: 2, prompt: t('Üretim planlamacısının yerine siz karar verin.', 'Decide on behalf of the production planner.', 'Entscheiden Sie anstelle der Produktionsplanung.'),
      options: [
        { id: 'split', label: t('Acil siparişleri öne alın', 'Put urgent orders first', 'Eilige Aufträge vorziehen'), outcome: t('50 metre kumaş acil siparişlere gider. Kalan 30 metreyi aynı tedarikçi sonra gönderir. Öbür müşteriler yeni bir gün alır.', 'The 50 metres go to urgent orders. The same supplier sends the other 30 metres later. Other customers receive a new date.', 'Die 50 Meter gehen an eilige Aufträge. Derselbe Lieferant schickt die übrigen 30 Meter später. Andere Kunden erhalten einen neuen Termin.') },
        { id: 'other', label: t('Açığı başka yerden alın', 'Buy the gap elsewhere', 'Fehlmenge anderswo kaufen'), outcome: t('30 metre için ikinci bir tedarikçiye sorulur. Günler korunabilir, ama renk ve fiyat farkı önce kontrol edilir.', 'A second supplier is asked for 30 metres. Dates may hold, but colour and price are checked first.', 'Ein zweiter Lieferant wird nach 30 Metern gefragt. Termine lassen sich eventuell halten, doch Farbe und Preis werden zuerst geprüft.') },
      ],
    },
    result: t('İki şirket aynı siparişe kendi programından bakar. Her şirket yalnız paylaşmayı seçtiği bilgiyi gönderir.', 'Both companies follow one order from their own programs. Each sends only the information it chooses to share.', 'Beide Firmen verfolgen eine Bestellung im eigenen Programm. Jede sendet nur, was sie teilen möchte.'),
    measure: t('Gecikmeyi müşteriden önce bildirme oranı', 'Share of delays reported before the customer asks', 'Anteil der vor einer Nachfrage gemeldeten Verspätungen'),
    method: t('Müşteri sormadan bildirilen gecikmeleri bütün gecikmelere bölün.', 'Divide the delays reported before the customer asked by all delays.', 'Teilen Sie die vor einer Nachfrage gemeldeten Verspätungen durch alle Verspätungen.'),
  },
];

/* ---------- Three stages of working together ---------- */

export const stages = [
  {
    id: 'one',
    title: t('Tek ekiple başlayın', 'Start with one team', 'Mit einem Team beginnen'),
    text: t('Bir ekip tek bir işi ortak kayıtta tutar. Eski yöntem geri dönüş için bir süre daha durur.', 'One team keeps one kind of work in a shared record. The old method stays available for a while, in case the team needs to go back.', 'Ein Team führt eine Aufgabe in einem gemeinsamen Eintrag. Der alte Weg bleibt eine Zeit lang bestehen, falls das Team zurück möchte.'),
    ready: t('Ekip aynı bilgiyi ikinci bir yere yazmayı bırakınca sonraki aşamaya geçin.', 'Move on when the team no longer writes the same information twice.', 'Gehen Sie weiter, wenn das Team nichts mehr doppelt erfasst.'),
    example: 'course',
  },
  {
    id: 'many',
    title: t('Ekipleri bağlayın', 'Connect the teams', 'Teams verbinden'),
    text: t('İşi devralan ekip aynı kaydı görür. Yönetici her devrin sorumlusunu ve onay kuralını yazar.', 'The team taking over sees the same record. A manager names the owner and approval rule for each handover.', 'Das übernehmende Team sieht denselben Eintrag. Die Leitung legt für jede Übergabe Zuständigkeit und Freigabe fest.'),
    ready: t('Devirler telefonla sormadan ilerleyince sonraki aşamaya geçin.', 'Move on when handovers work without a phone call.', 'Gehen Sie weiter, wenn Übergaben ohne Rückfrage gelingen.'),
    example: 'wardrobes',
  },
  {
    id: 'between',
    title: t('Şirketler arasında çalışın', 'Work across companies', 'Über Firmengrenzen arbeiten'),
    text: t('Şube, tedarikçi ve müşteri kendi kaydını korur. Aralarında yalnız gerekli bilgi gider.', 'Branches, suppliers and customers keep their own records. Only the information needed passes between them.', 'Standorte, Lieferanten und Kunden behalten ihre eigenen Daten. Zwischen ihnen fließt nur, was nötig ist.'),
    ready: t('Her ortakla hangi bilginin paylaşılacağını ve paylaşımı kimin durduracağını yazın.', 'Agree with each partner what to share and who can stop it.', 'Halten Sie mit jedem Partner fest, was geteilt wird und wer das beenden kann.'),
    example: 'supplier',
  },
];
