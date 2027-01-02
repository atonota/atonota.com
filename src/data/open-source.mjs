// Texts of the open source page. Every text is [Turkish, British English, German]; American English is
// derived in the view. {{tokens}} are filled from src/site.config.mjs.
// The numbers were read in the linked sources on 1 January 2027. Change a number only after reading the
// source again. Licences were read with the GitHub API on the same day.

export const CHECKED = '2027-01-01';

export const VIEW = {
  title: ['Kod yazmak ucuzladı. Güven ucuzlamadı.', 'Writing code became cheaper. Trust did not.', 'Code ist billiger geworden. Vertrauen nicht.'],
  lead: [
    'Yapay zekâ kod yazmayı hızlandırdı. Bize göre kapalı bir programın benzerini yapmak da kolaylaşıyor. Bu yüzden yalnız kodu saklamak eskisi kadar koruma sağlamıyor.',
    'AI has made it faster to write code. In our view, building something similar to a closed program is getting easier too. Keeping code secret therefore protects a company less than it used to.',
    'Mit KI entsteht Code schneller. Aus unserer Sicht lässt sich auch ein geschlossenes Programm leichter nachbauen. Geheimer Code allein schützt ein Unternehmen deshalb weniger als früher.',
  ],
  stance: [
    '{{corecore}} ve {{idpass}} planlanan ürünlerin ortak temelidir. Biz bu iki ürünün yatırımcısıyız. Temelin açık kalmasını destekliyoruz.',
    '{{corecore}} and {{idpass}} are the shared foundation of the planned products. We are an investor in both. We support keeping this foundation open.',
    '{{corecore}} und {{idpass}} bilden die gemeinsame Grundlage der geplanten Produkte. Wir investieren in beide. Wir unterstützen, dass diese Grundlage offen bleibt.',
  ],
  status: [
    'İki ürün de geliştirme aşamasındadır. Ürünler henüz kullanıma hazır değil.',
    'Both products are in development. They are not yet available.',
    'Beide Produkte sind in Entwicklung. Sie sind noch nicht verfügbar.',
  ],
  places: [
    'Bize göre değer artık şu dört yerde birikiyor.',
    'In our view, value now builds up in these four places.',
    'Aus unserer Sicht entsteht Wert heute an diesen vier Stellen.',
  ],
  points: [
    { title: ['Güven', 'Trust', 'Vertrauen'], text: ['Kod ve değişiklikler ortada durur. Söylediğimizi yaptığımızla karşılaştırabilirsiniz.', 'The code and its changes are public. You can compare what we say with what we do.', 'Code und Änderungen sind öffentlich. Sie können unsere Aussagen mit unserer Arbeit vergleichen.'] },
    { title: ['Denetim', 'Scrutiny', 'Prüfbarkeit'], text: ['Kod okuyabilen herkes programın ne yaptığını kendisi görebilir.', 'Anyone who reads code can see for themselves what the program does.', 'Wer Code liest, kann selbst sehen, was das Programm tut.'] },
    { title: ['Çıkış hakkı', 'Freedom to leave', 'Freiheit zum Wechsel'], text: ['Kodu ve verisini alan müşteri başka bir ekiple devam edebilir.', 'A customer can take the code and their data and continue with another team.', 'Kunden können Code und Daten mitnehmen und mit einem anderen Team weiterarbeiten.'] },
    { title: ['Sürekli bakım', 'Ongoing care', 'Laufende Pflege'], text: ['Bir program yayımlandıktan sonra da düzeltme ve güncelleme ister.', 'A program still needs fixes and updates after its release.', 'Auch nach der Veröffentlichung braucht ein Programm Korrekturen und Updates.'] },
  ],
};

export const WORLD = {
  title: ['Dünya nasıl değişti', 'How the world changed', 'Was sich verändert hat'],
  lead: ['Dört kayıt, açık kaynağın ve yapay zekânın neyi değiştirdiğini gösteriyor.', 'Four records show what open source and AI have changed.', 'Vier Belege zeigen, was Open Source und KI verändert haben.'],
  events: [
    {
      date: '2014-04-03',
      title: ['Microsoft C# derleyicisini açtı', 'Microsoft opened its C# compiler', 'Microsoft öffnete den C#-Compiler'],
      text: [
        'Derleyici, yazılan kodu çalışan programa çevirir. Microsoft, Roslyn adlı derleyicisini Apache 2.0 lisansıyla açtı. Aynı gün “.NET Foundation” adlı vakfı duyurdu. Kapalı ürünlerle büyüyen bir şirket böylece önemli bir geliştirici aracını açtı.',
        'A compiler turns written code into a working program. Microsoft opened its compiler, called Roslyn, under the Apache 2.0 licence. It announced the “.NET Foundation” on the same day. A company that grew with closed products had opened an important developer tool.',
        'Ein Compiler macht aus geschriebenem Code ein lauffähiges Programm. Microsoft stellte seinen Compiler Roslyn unter die Lizenz Apache 2.0. Am selben Tag kündigte das Unternehmen die „.NET Foundation“ an. Ein mit geschlossenen Produkten gewachsenes Unternehmen öffnete damit ein wichtiges Werkzeug für die Entwicklung.',
      ],
      sources: [
        { href: 'https://learn.microsoft.com/en-us/archive/blogs/somasegar/the-net-foundation-and-net-platform-innovation', label: ['Microsoft duyurusu', 'Microsoft announcement', 'Mitteilung von Microsoft'] },
        { href: 'https://github.com/dotnet/roslyn/blob/5bb8472093436ffe4e1a57e83bc9ae143b3e9e26/License.txt', label: ['Roslyn’in 2014 lisansı', 'Roslyn licence from 2014', 'Roslyn-Lizenz von 2014'] },
      ],
    },
    {
      date: '2014-11-12',
      title: ['Microsoft “.NET Core” kodunu açacağını duyurdu', 'Microsoft announced it would open “.NET Core”', 'Microsoft kündigte die Öffnung von „.NET Core“ an'],
      text: [
        'Bu yazılım, birçok uygulamanın üzerinde çalıştığı temeldir. Bugün bu temelin kodu herkese açıktır ve MIT lisansı taşır. Proje dışarıdan gelen katkıları da kabul eder. Bir zamanlar şirketin içinde kalan iş, bugün herkesin gözü önünde sürüyor.',
        'Many applications run on this software. Today its code is public and uses the MIT licence. The project also accepts contributions from outside. Work that once stayed inside the company now happens in public.',
        'Auf dieser Software laufen viele Anwendungen. Heute ist ihr Code öffentlich und steht unter der MIT-Lizenz. Das Projekt nimmt auch Beiträge von außen an. Was früher im Unternehmen blieb, geschieht heute öffentlich.',
      ],
      sources: [
        { href: 'https://devblogs.microsoft.com/dotnet/net-core-is-open-source/', label: ['2014 duyurusu', 'Announcement from 2014', 'Mitteilung von 2014'] },
        { href: 'https://github.com/dotnet/runtime', label: ['Bugünkü kod deposu', 'Today’s code repository', 'Heutiges Repository'] },
      ],
    },
    {
      date: '2024-01',
      title: ['Araştırmacılar açık kaynağın değerini tahmin etti', 'Researchers estimated the value of open source', 'Forschende schätzten den Wert von Open Source'],
      text: [
        'Harvard Business School çalışması bir tahmin veriyor. Yaygın açık kaynak yazılımların kullanım değeri 8,8 trilyon dolar olarak hesaplandı. Bu yazılımlar olmasa şirketler yazılıma 3,5 kat para harcardı. Sayılar kesin bir ölçüm değildir.',
        'A Harvard Business School working paper gives an estimate. It puts the value of widely used open source software to its users at 8.8 trillion dollars. Without it, companies would spend 3.5 times more on software. These figures are not exact measurements.',
        'Ein Arbeitspapier der Harvard Business School nennt eine Schätzung. Es beziffert den Nutzwert weit verbreiteter Open-Source-Software auf 8,8 Billionen US-Dollar. Ohne sie müssten Unternehmen das 3,5-Fache für Software ausgeben. Die Zahlen sind keine genaue Messung.',
      ],
      sources: [{ href: 'https://papers.ssrn.com/abstract=4693148', label: ['Çalışma metni 24-038', 'Working paper 24-038', 'Arbeitspapier 24-038'] }],
    },
    {
      date: '2026-12-21',
      title: ['Yapay zekâ, kodunu görmediği programları yazmayı denedi', 'AI tried to rebuild programs without seeing their code', 'KI sollte Programme ohne Blick in den Code nachbauen'],
      text: [
        'Araştırmacılar 37 açık kaynak uygulama seçti. Yapay zekâ, kaynak kodu görmeden bunların benzerini yazmaya çalıştı. En yüksek puan 100 üzerinden 69,1 oldu. Araştırmacılar bu sonucu tam bir program için yetersiz buldu.',
        'Researchers chose 37 open source applications. AI tried to write similar ones without seeing the source code. The best score was 69.1 out of 100. The researchers found that this still falls short of complete software.',
        'Forschende wählten 37 Open-Source-Anwendungen aus. KI sollte ähnliche Programme schreiben, ohne den Quellcode zu sehen. Der beste Wert lag bei 69,1 von 100 Punkten. Für vollständige Software reicht das nach Ansicht der Forschenden noch nicht.',
      ],
      sources: [{ href: 'https://arxiv.org/abs/2612.33947', label: ['ProgramBench Pro çalışması', 'ProgramBench Pro study', 'Studie ProgramBench Pro'] }],
    },
  ],
  note: [
    'Microsoft ile AtonotA arasında bir ortaklık ya da destek ilişkisi yoktur. Bu kayıtlar yalnız değişimi anlatır.',
    'Microsoft is not a partner or supporter of AtonotA. These records only describe the change.',
    'Microsoft ist weder Partner noch Förderer von AtonotA. Die Belege beschreiben nur den Wandel.',
  ],
};

export const COMPARE = {
  title: ['Yapay zekâ çağında açık ve kapalı', 'Open and closed in the age of AI', 'Offen und geschlossen im KI-Zeitalter'],
  lead: [
    'Bir durum seçin. Üç seçenekte ne olduğunu karşılaştırın. Kapalı ürün bazı durumlarda daha iyi bir seçimdir.',
    'Choose a situation. Compare what happens with three options. In some situations a closed product is the better choice.',
    'Wählen Sie eine Situation. Vergleichen Sie, was bei drei Möglichkeiten geschieht. In manchen Fällen ist ein geschlossenes Produkt die bessere Wahl.',
  ],
  legend: ['Durum seçin', 'Choose a situation', 'Situation wählen'],
  weak: ['Açık kaynağın zayıf yanı', 'Where open source is weak', 'Schwäche von Open Source'],
};

export const OPTIONS = [
  ['Açık kaynak ürün', 'Open source product', 'Open-Source-Produkt'],
  ['Kapalı ürün', 'Closed product', 'Geschlossenes Produkt'],
  ['Yapay zekâ ile kendi yazdığınız program', 'Your own program, written with AI', 'Eigenes Programm, mit KI geschrieben'],
];

export const CASES = [
  {
    id: 'price',
    label: ['Fiyat arttı', 'Price went up', 'Preis gestiegen'],
    title: ['Sağlayıcı fiyatı artırdı', 'The provider raised the price', 'Der Anbieter hat den Preis erhöht'],
    results: [
      ['Kodu başka bir ekip de çalıştırabilir. Yeni fiyatı kabul etmek tek yolunuz olmaz.', 'Another team can run the code too. Accepting the new price is not your only option.', 'Auch ein anderes Team kann den Code betreiben. Der neue Preis ist nicht Ihr einziger Weg.'],
      ['Sözleşmeniz eski fiyatı bir süre koruyabilir. Sonra yeni fiyatı öder ya da başka bir ürüne geçersiniz.', 'Your contract may protect the old price for a while. After that you pay the new price or change product.', 'Ihr Vertrag kann den alten Preis eine Zeit lang sichern. Danach zahlen Sie mehr oder wechseln das Produkt.'],
      ['Program için lisans ücreti ödemezsiniz. Yazılımcı, sunucu ve yapay zekâ aracı ücretlerini siz ödersiniz.', 'You pay no licence fee for the program. You do pay for developers, servers and AI tools.', 'Für das Programm zahlen Sie keine Lizenzgebühr. Entwicklung, Server und KI-Werkzeuge bezahlen Sie selbst.'],
    ],
    weak: ['Başka bir ekibe geçmek de para ve zaman ister.', 'Moving to another team also takes money and time.', 'Auch der Wechsel zu einem anderen Team kostet Geld und Zeit.'],
  },
  {
    id: 'closure',
    label: ['Ürün sona erdi', 'Product ended', 'Produkt eingestellt'],
    title: ['Sağlayıcı ürünü sona erdirdi', 'The provider ended the product', 'Der Anbieter hat das Produkt eingestellt'],
    results: [
      ['Kodun kopyası ve lisansı sizde kalır. Başka bir ekip bakımı üstlenebilir.', 'You keep your copy of the code and its licence. Another team can take over maintenance.', 'Ihre Kopie des Codes und die Lizenz bleiben Ihnen. Ein anderes Team kann die Pflege übernehmen.'],
      ['Ürünü sağlayıcının verdiği süre kadar kullanırsınız. Bazı sözleşmeler bu durumda kodu size verir.', 'You can use the product for as long as the provider allows. Some contracts give you the code in this case.', 'Sie nutzen das Produkt so lange, wie der Anbieter es erlaubt. Manche Verträge geben Ihnen dann den Code.'],
      ['Program sizde kalır. Yapay zekâ sağlayıcınız kapanırsa geliştirme için yeni bir araç ararsınız.', 'You keep the program. If your AI provider closes, you look for a new tool to develop it.', 'Das Programm bleibt Ihnen. Schließt Ihr KI-Anbieter, suchen Sie ein neues Werkzeug für die Entwicklung.'],
    ],
    weak: ['Bakımı üstlenen bir ekip çıkmazsa açık program da eskir.', 'If no team takes over, an open program grows old too.', 'Findet sich kein Team, veraltet auch ein offenes Programm.'],
  },
  {
    id: 'audit',
    label: ['Denetim istendi', 'Audit requested', 'Prüfung verlangt'],
    title: ['Müşteri güvenlik denetimi istedi', 'A customer asked for a security audit', 'Ein Kunde verlangt eine Sicherheitsprüfung'],
    results: [
      ['Denetçi kodu izin beklemeden okur. Bulduğu sorunu kodun içinde gösterebilir.', 'The auditor reads the code without waiting for permission. They can point to a problem in the code itself.', 'Die Prüfenden lesen den Code, ohne auf eine Erlaubnis zu warten. Sie können ein Problem direkt im Code zeigen.'],
      ['Denetçi sağlayıcının raporlarını okur. Kodu görmek için sağlayıcıdan izin ister. İyi bir sağlayıcı düzenli ve güçlü raporlar sunar.', 'The auditor reads the provider’s reports and asks permission to see the code. A good provider offers regular, strong reports.', 'Die Prüfenden lesen die Berichte des Anbieters. Für den Code brauchen sie dessen Erlaubnis. Ein guter Anbieter legt regelmäßig aussagekräftige Berichte vor.'],
      ['Kod elinizdedir. Denetim belgelerini ve düzeltmeleri kendi ekibiniz hazırlar.', 'You hold the code. Your own team prepares the audit documents and the fixes.', 'Der Code liegt bei Ihnen. Unterlagen und Korrekturen bereitet Ihr eigenes Team vor.'],
    ],
    weak: ['Herkes kodu okuyabilir. Bu, birinin gerçekten okuduğunu göstermez.', 'Everyone can read the code. That does not show that anyone did.', 'Alle können den Code lesen. Das beweist nicht, dass es jemand getan hat.'],
  },
  {
    id: 'move',
    label: ['Veri taşınacak', 'Data must move', 'Daten umziehen'],
    title: ['Veriyi taşımak gerekti', 'The data has to move', 'Die Daten müssen umziehen'],
    results: [
      ['Kod, verinin nasıl saklandığını gösterir. Başka bir ekip taşıma aracını yazabilir.', 'The code shows how data is stored. Another team can write a tool to move it.', 'Der Code zeigt, wie Daten gespeichert sind. Ein anderes Team kann ein Werkzeug für den Umzug schreiben.'],
      ['Sağlayıcının sunduğu dışa aktarma aracını kullanırsınız. İyi bir araç işi çok kolaylaştırır.', 'You use the export tool the provider offers. A good tool makes this much easier.', 'Sie nutzen die Exportfunktion des Anbieters. Eine gute Funktion erleichtert die Arbeit sehr.'],
      ['Veriye kendiniz ulaşırsınız. Saklama düzenini kimse yazmadıysa taşıma zorlaşır.', 'You can reach the data yourself. If nobody wrote down how it is stored, moving it gets harder.', 'Sie erreichen die Daten selbst. Hat niemand die Ablage beschrieben, wird der Umzug schwieriger.'],
    ],
    weak: ['Açık kod veriyi kendiliğinden taşımaz. Yedeği ve taşımayı önceden denemelisiniz.', 'Open code does not move data by itself. Test your backup and the move in advance.', 'Offener Code überträgt keine Daten von selbst. Testen Sie Sicherung und Umzug vorab.'],
  },
  {
    id: 'ai',
    label: ['Kodu yapay zekâ yazdı', 'AI wrote the code', 'KI schrieb den Code'],
    title: ['Kodun bir bölümünü yapay zekâ yazdı', 'AI wrote part of the code', 'KI hat einen Teil des Codes geschrieben'],
    results: [
      ['Dışarıdan biri kodu, testleri ve değişiklik geçmişini inceleyebilir.', 'Someone outside the company can review the code, the tests and the history of changes.', 'Auch Außenstehende können Code, Tests und Änderungsverlauf prüfen.'],
      ['Kodun nasıl yazıldığını sağlayıcıya sorarsınız. Ürünü kullanarak ve raporları okuyarak değerlendirirsiniz.', 'You ask the provider how the code was written. You judge the product by using it and reading reports.', 'Sie fragen den Anbieter, wie der Code entstand. Sie beurteilen das Produkt durch Nutzung und Berichte.'],
      ['İlk sürüm hızlı çıkabilir. Hataları bulmak ve düzeltmek kendi ekibinizin işidir.', 'The first version can arrive quickly. Finding and fixing mistakes is your own team’s job.', 'Die erste Version kann schnell entstehen. Fehler finden und beheben muss Ihr eigenes Team.'],
    ],
    weak: ['Yapay zekâ açık kodu da kolayca kopyalar. Açık olmak kopyalanmayı önlemez.', 'AI copies open code easily too. Being open does not prevent copying.', 'KI kopiert auch offenen Code leicht. Offenheit verhindert das Kopieren nicht.'],
  },
  {
    id: 'upkeep',
    label: ['Bakım durdu', 'Upkeep stopped', 'Pflege beendet'],
    title: ['Programın bakımını yapan kalmadı', 'Nobody maintains the program now', 'Niemand pflegt das Programm mehr'],
    results: [
      ['Kimse size düzeltme sözü vermemiştir. Bakımı siz yaparsınız ya da bir ekibe ücret ödersiniz.', 'Nobody has promised you a fix. You maintain it yourself or pay a team to do it.', 'Niemand hat Ihnen eine Korrektur zugesagt. Sie pflegen das Programm selbst oder bezahlen ein Team.'],
      ['Destek sözleşmeniz varsa sağlayıcı düzeltmeyi üstlenebilir. Böyle bir sözleşme sizi daha iyi korur.', 'If you have a support contract, the provider may have to fix it. Such a contract protects you better.', 'Mit einem Supportvertrag kann der Anbieter zur Korrektur verpflichtet sein. Ein solcher Vertrag schützt Sie besser.'],
      ['Bakım ilk günden beri sizin işinizdir. Programı bilen kişi ayrılırsa iş zorlaşır.', 'Maintenance has been your job since day one. It gets harder when the person who knows the program leaves.', 'Die Pflege ist seit dem ersten Tag Ihre Aufgabe. Sie wird schwieriger, wenn die zuständige Person geht.'],
    ],
    weak: ['Açık kaynak en çok bu durumda zayıf kalır. Seçmeden önce son güncellemeye ve destek veren ekibe bakın.', 'This is where open source is weakest. Before choosing, check the latest update and who offers support.', 'Hier ist Open Source am schwächsten. Prüfen Sie vor der Wahl das letzte Update und das Supportteam.'],
  },
];

export const AI_NOTE = {
  title: ['Açık yapay zekâ için ayrı bir tanım var', 'Open source AI has its own definition', 'Für Open-Source-KI gibt es eine eigene Definition'],
  text: [
    'Açık kaynak tanımını yapan Open Source Initiative, yapay zekâ için ayrı bir tanım yayımladı. Ağırlıklar, modelin eğitimde öğrendiği sayılardır. Yalnız bu sayıları yayımlamak tanıma yetmez. Eğitim ve çalıştırma kodu ile eğitim verisinin ayrıntılı bilgisi de gerekir.',
    'The Open Source Initiative maintains the definition of open source. It has published a separate one for AI. Weights are the numbers a model learned in training. Publishing only these numbers does not meet the definition. It also requires the code for training and running the model, and detailed information about the training data.',
    'Die Open Source Initiative pflegt die Definition von Open Source. Für KI hat sie eine eigene veröffentlicht. Gewichte sind die Zahlen, die ein Modell im Training gelernt hat. Nur diese Zahlen zu veröffentlichen genügt der Definition nicht. Nötig sind auch der Code für Training und Betrieb sowie genaue Angaben zu den Trainingsdaten.',
  ],
  source: { href: 'https://opensource.org/ai/open-source-ai-definition', label: ['Açık kaynak yapay zekâ tanımı 1.0', 'Open Source AI Definition 1.0', 'Open Source AI Definition 1.0 (Englisch)'] },
};

export const VALUES = {
  title: ['Açık kaynağın size faydası', 'What open source gives you', 'Was Ihnen Open Source bringt'],
  lead: ['Aynı kod, dört kişiye dört ayrı fayda sağlar.', 'The same code helps four groups of people in four different ways.', 'Derselbe Code nützt vier Gruppen auf vier verschiedene Arten.'],
  example: ['Örnek', 'Example', 'Beispiel'],
};

export const READERS = [
  {
    id: 'customer',
    icon: 'building',
    title: ['Müşteri', 'Customer', 'Kundin und Kunde'],
    text: ['Programı denetletebilirsiniz. Sağlayıcınızla yolunuz ayrılırsa başka bir ekiple devam edebilirsiniz.', 'You can have the program audited. If you part ways with your provider, you can continue with another team.', 'Sie können das Programm prüfen lassen. Trennen Sie sich vom Anbieter, arbeiten Sie mit einem anderen Team weiter.'],
    example: ['Bilgi işlem ekibiniz, kimin hangi kaydı görebildiğini kodda okur.', 'Your IT team reads in the code who can see which record.', 'Ihr IT-Team liest im Code nach, wer welchen Datensatz sehen darf.'],
  },
  {
    id: 'founder',
    icon: 'leaf',
    title: ['Kurucu', 'Founder', 'Gründerin und Gründer'],
    text: ['Bu ürünler hazır olunca hesap ve giriş parçalarını baştan yazmanız gerekmez. Zamanınızı müşterinizin sorununa ayırırsınız.', 'Once these products are ready, you will not have to write accounts and sign-in again. You spend your time on your customer’s problem.', 'Sind diese Produkte fertig, müssen Sie Konten und Anmeldung nicht neu schreiben. Ihre Zeit gehört dem Problem Ihrer Kunden.'],
    example: ['Randevu uygulaması yapan bir kurucu, işe randevu ekranından başlar.', 'A founder building a booking app starts with the booking screen.', 'Wer eine Termin-App baut, beginnt mit dem Terminbildschirm.'],
  },
  {
    id: 'developer',
    icon: 'code',
    title: ['Geliştirici', 'Developer', 'Entwicklerin und Entwickler'],
    text: ['Kodu okur, dener ve düzeltme önerirsiniz. Kabul edilen öneriniz değişiklik geçmişinde adınızla kalır.', 'You read the code, try it and suggest fixes. An accepted suggestion stays in the history under your name.', 'Sie lesen und testen den Code und schlagen Korrekturen vor. Angenommene Vorschläge bleiben unter Ihrem Namen im Verlauf.'],
    example: ['Kurulum belgesinde eksik bir adım bulursunuz. Adımı yazıp projeye önerirsiniz.', 'You find a missing step in the installation guide. You write it and suggest it to the project.', 'In der Installationsanleitung fehlt ein Schritt. Sie schreiben ihn auf und schlagen ihn dem Projekt vor.'],
  },
  {
    id: 'investor',
    icon: 'chart',
    title: ['Yatırımcı', 'Investor', 'Investorin und Investor'],
    text: ['Teknik çalışmayı sunumu beklemeden inceleyebilirsiniz. Bu bilgi yatırım önerisi değildir. Gelecekteki bir kazancı da göstermez.', 'You can examine the technical work without waiting for a presentation. This is not investment advice. It does not indicate future gains either.', 'Sie können die technische Arbeit prüfen, ohne auf eine Präsentation zu warten. Das ist keine Anlageempfehlung. Es sagt auch nichts über künftige Gewinne.'],
    example: ['Teknik danışmanınız son değişikliklerin tarihine ve testlere bakar.', 'Your technical adviser looks at the dates of recent changes and at the tests.', 'Ihre technische Beratung sieht sich die letzten Änderungen und die Tests an.'],
  },
];

export const SCOPE = {
  title: ['Neyi açıyoruz, neyi açmıyoruz', 'What we open and what we do not', 'Was wir öffnen und was nicht'],
  lead: ['Açık kod, açık veri demek değildir.', 'Open code does not mean open data.', 'Offener Code bedeutet nicht offene Daten.'],
  open: {
    title: ['Herkese açık', 'Open to everyone', 'Für alle offen'],
    items: [
      ['Bu sayfadaki projelerin kaynak kodu', 'The source code of the projects on this page', 'Der Quellcode der Projekte auf dieser Seite'],
      ['Kodun değişiklik geçmişi', 'The history of changes to the code', 'Der Änderungsverlauf des Codes'],
      ['Projelerde yayımladığımız belgeler ve testler', 'The documents and tests we publish in the projects', 'Die Dokumente und Tests, die wir in den Projekten veröffentlichen'],
      ['Her projenin lisans metni', 'The licence text of each project', 'Der Lizenztext jedes Projekts'],
    ],
  },
  closed: {
    title: ['Açık değil', 'Not open', 'Nicht offen'],
    items: [
      ['Müşteri verisi ve kişisel bilgiler', 'Customer data and personal information', 'Kundendaten und persönliche Angaben'],
      ['Parolalar ve erişim anahtarları', 'Passwords and access keys', 'Passwörter und Zugangsschlüssel'],
      ['Çalışan sistemlere erişim', 'Access to running systems', 'Zugang zu laufenden Systemen'],
      ['Henüz yayımlamadığımız projeler', 'Projects we have not published', 'Projekte, die wir nicht veröffentlicht haben'],
    ],
  },
  note: [
    'Bu sitenin metinlerini, grafiklerini ve tasarımını herkes görebilir. MIT lisansı bunları kapsamaz.',
    'Everyone can see the texts, graphics and design of this website. The MIT licence does not cover them.',
    'Texte, Grafiken und Gestaltung dieser Website sind für alle sichtbar. Die MIT-Lizenz gilt dafür nicht.',
  ],
};

export const REPOSITORY_HEAD = {
  title: ['Kod depoları', 'Code repositories', 'Quellcode auf GitHub'],
  lead: ['Kod deposu, bir projenin dosyalarını ve geçmişini tutar. Aşağıdaki on deponun lisansı MIT’dir.', 'A code repository holds a project’s files and their history. All ten repositories below use the MIT licence.', 'Ein Repository enthält die Dateien eines Projekts und ihren Verlauf. Für alle zehn Projekte unten gilt die MIT-Lizenz.'],
  checked: ['Lisansları denetlediğimiz tarih', 'Licences checked on', 'Lizenzen geprüft am'],
};

export const REPOSITORIES = [
  {
    title: ['Ürünlerin temeli', 'Product foundation', 'Grundlage der Produkte'],
    items: [
      { repo: 'corecore', text: ['Şirket hesapları, ayrı veritabanları, üyelikler ve yetkiler.', 'Company accounts, separate databases, membership and permissions.', 'Firmenkonten, getrennte Datenbanken, Mitgliedschaften und Berechtigungen.'] },
      { repo: 'corecore-web', text: ['{{corecore}} için yönetim paneli.', 'The management panel for {{corecore}}.', 'Die Verwaltungsoberfläche für {{corecore}}.'] },
      { repo: 'idpass', text: ['{{idpass}} ürününün kodu. Uygulamalarda ortak giriş, hesap kurtarma ve kimlik doğrulama.', 'The code of {{idpass}}. Shared sign-in, account recovery and identity verification for applications.', 'Der Code von {{idpass}}. Gemeinsame Anmeldung, Kontowiederherstellung und Identitätsprüfung für Anwendungen.'] },
    ],
  },
  {
    title: ['Araçlar', 'Tools', 'Werkzeuge'],
    items: [
      { repo: 'genux', text: ['Ekranlar için hazır parçalar ve tasarım kuralları.', 'Ready-made parts and design rules for screens.', 'Fertige Bausteine und Gestaltungsregeln für Oberflächen.'] },
      { repo: 'bulunabilirlik', text: ['Arama motorlarının ve yapay zekânın siteleri okumasına yardım eder.', 'Helps search engines and AI read websites.', 'Hilft Suchmaschinen und KI, Websites zu lesen.'] },
      { repo: 'safeboard', text: ['Ekiplerin iş planını ve ilerlemesini gösteren pano.', 'A board that shows teams’ plans and progress.', 'Eine Übersicht über Pläne und Fortschritt von Teams.'] },
    ],
  },
  {
    title: ['Web siteleri', 'Websites', 'Websites'],
    items: [
      { repo: 'atonota.com', text: ['Şu an okuduğunuz site.', 'The website you are reading now.', 'Die Website, die Sie gerade lesen.'] },
      { repo: 'corecore.dev', text: ['{{corecore}} için teknik site.', 'The technical website for {{corecore}}.', 'Die technische Website zu {{corecore}}.'] },
      { repo: 'corecore.app', text: ['{{corecore}} ürününü müşterilere tanıtan site.', 'The website that presents {{corecore}} to customers.', 'Die Website, die {{corecore}} Kunden vorstellt.'] },
      { repo: 'idpass.dev', text: ['{{idpass}} ürününü tanıtan site.', 'The website that presents {{idpass}}.', 'Die Website, die {{idpass}} vorstellt.'] },
    ],
  },
];

export const MIT = {
  title: ['MIT lisansının kuralları', 'What the MIT licence says', 'Was die MIT-Lizenz sagt'],
  rules: [
    { title: ['İzin verir', 'It allows', 'Sie erlaubt'], text: ['Kodu ücretsiz kullanabilir, değiştirebilir, dağıtabilir ve satabilirsiniz.', 'You may use, change, share and sell the code free of charge.', 'Sie dürfen den Code kostenlos nutzen, ändern, weitergeben und verkaufen.'] },
    { title: ['Koşul koyar', 'It requires', 'Sie verlangt'], text: ['Kodun kopyasında telif hakkı notunu ve lisans metnini korursunuz.', 'You keep the copyright notice and the licence text in copies of the code.', 'In Kopien des Codes behalten Sie Urheberhinweis und Lizenztext bei.'] },
    { title: ['Garanti vermez', 'It gives no warranty', 'Sie gibt keine Garantie'], text: ['Kod olduğu gibi sunulur. Yazanlar, hatasız çalışacağına söz vermez.', 'The code is provided as it is. Its authors do not promise that it works without errors.', 'Der Code wird so bereitgestellt, wie er ist. Die Autoren versprechen keine Fehlerfreiheit.'] },
  ],
  source: { href: 'https://opensource.org/license/mit', label: ['MIT lisansının tam metni', 'Full text of the MIT licence', 'Vollständiger Text der MIT-Lizenz'] },
  brand: [
    'Bu sitenin metinleri, grafikleri ve tasarımı MIT lisansına girmez. Ayrıntılar kullanım koşullarındadır. Başkalarına ait yazı tipi, fotoğraf ve kod parçaları kendi lisansını korur. Logo kullanımı için marka sayfasını okuyun.',
    'The MIT licence does not cover the texts, graphics and design of this website. The terms of use give the details. Fonts, photos and code from other people keep their own licences. For logo use, read the brand page.',
    'Die MIT-Lizenz gilt nicht für Texte, Grafiken und Gestaltung dieser Website. Einzelheiten stehen in den Nutzungsbedingungen. Schriften, Fotos und Code anderer behalten ihre eigenen Lizenzen. Zur Logonutzung lesen Sie die Seite Marke.',
  ],
};

/** Every outside source the page cites, by exact address (tests/links.spec.ts allows only these). */
export const SOURCES = [...WORLD.events.flatMap((event) => event.sources), AI_NOTE.source, MIT.source].map(({ href }) => href);
