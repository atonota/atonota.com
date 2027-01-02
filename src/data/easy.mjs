// "In plain words": a short, easy summary for every page whose text asks for more than nine years of school
// (WCAG 2.2, 3.1.5). id -> [turkish, english, german], one sentence per entry. American English is derived.
// tests/reading-aaa.test.mjs measures the built pages and these summaries, and names a page that needs one.
import { withAmerican } from '../i18n/american.mjs';

const FOCUS = {
  ads: [['dijital reklamı', 'digital advertising', 'digitale Werbung'], ['Reklam gerçekten yeni satış getiriyor mu?', 'Does the advert really bring new sales?', 'Bringt die Werbung wirklich neue Käufe?']],
  ai: [['yapay zekâ çiplerini', 'chips for AI', 'Chips für KI'], ['Çip az elektrikle çok iş yapıyor mu?', 'Does the chip do a lot of work with little power?', 'Schafft der Chip viel Arbeit mit wenig Strom?']],
  biotech: [['yeni ilaçları ve canlı hücrelerle çalışmayı', 'new drugs and work with living cells', 'neue Arzneien und Arbeit mit lebenden Zellen'], ['Testi başkası yapınca da aynı sonuç çıkıyor mu?', 'Do others get the same result when they repeat the test?', 'Kommt beim zweiten Test durch andere dasselbe heraus?']],
  centres: [['veri merkezlerini', 'data centres', 'Rechenzentren'], ['Binaya yeterli elektrik ve soğutma geliyor mu?', 'Does the building get enough power and cooling?', 'Bekommt das Haus genug Strom und Kühlung?']],
  chips: [['çip üretimini', 'making chips', 'den Bau von Chips'], ['Üretilen çiplerin kaçı sağlam çıkıyor?', 'How many of the chips turn out well?', 'Wie viele der Chips sind am Ende gut?']],
  cloud: [['internetten kiralanan bilgisayarları', 'computers you rent over the web', 'Computer, die man im Netz mietet'], ['Müşteri her ay neye para ödüyor?', 'What does the customer pay for each month?', 'Wofür zahlt der Kunde jeden Monat?']],
  defence: [['savunma araçlarını', 'tools for defence', 'Technik für die Abwehr'], ['Araç zor koşullarda da çalışıyor mu?', 'Does the tool still work in hard places?', 'Läuft die Technik auch an schweren Orten?']],
  finance: [['ödeme sistemlerini', 'payment systems', 'Systeme für Zahlungen'], ['Ödeme yarıda kalırsa kaydı kim düzeltiyor?', 'Who fixes the record when a payment stops halfway?', 'Wer korrigiert den Eintrag, wenn eine Zahlung hängen bleibt?']],
  mobility: [['sürücüsüz araçları', 'cars that drive themselves', 'Autos ohne Fahrer'], ['Araç yağmurda ve yoğun yolda da güvenli mi?', 'Is the car safe in rain and on full roads too?', 'Ist das Auto auch bei Regen und auf vollen Straßen sicher?']],
  power: [['elektrik üretimini ve taşınmasını', 'making and moving power', 'Strom und seine Netze'], ['Elektrik doğru saatte doğru yere ulaşıyor mu?', 'Does the power reach the right place at the right time?', 'Kommt der Strom zur rechten Zeit an den rechten Ort?']],
  quantum: [['kuantum bilgisayarları', 'quantum computers', 'Quantencomputer'], ['Aynı işi normal bilgisayardan daha iyi yapıyor mu?', 'Does it do the same job better than a normal computer?', 'Löst er die Aufgabe besser als ein normaler Computer?']],
  robotics: [['fabrika robotlarını', 'robots that work in plants', 'Roboter in der Fabrik'], ['Robot bir günde kaç sağlam parça yapıyor?', 'How many good parts does the robot make in a day?', 'Wie viele gute Teile schafft der Roboter am Tag?']],
  security: [['bilgisayarları saldırıdan korumayı', 'keeping computers safe from attack', 'Schutz vor Angriffen auf Computer'], ['Test, müşterinin kullandığı sürümde mi yapıldı?', 'Was the test done on the version the customer uses?', 'Lief der Test mit der Version, die der Kunde nutzt?']],
  software: [['şirketlerin kullandığı programları', 'programs that firms use', 'Programme für Firmen'], ['Program günlük işi gerçekten kolaylaştırıyor mu?', 'Does the program really make daily work easier?', 'Macht das Programm die Arbeit am Tag wirklich leichter?']],
  space: [['uyduları', 'satellites', 'Satelliten'], ['Uydu kaç yıl çalışıyor ve kaça mal oluyor?', 'How many years does a satellite work, and what does it cost?', 'Wie viele Jahre hält ein Satellit, und was kostet er?']],
};

const focus = Object.fromEntries(Object.entries(FOCUS).map(([id, [what, ask]]) => [`focus_${id}`, [
  [`Bu sayfa ${what[0]} anlatır.`, 'AtonotA bu alanda ortak olacağı yeni şirketler arar.', 'En çok şunu sorarız.', ask[0], 'Sayfada bir örnek ve sorularımızın listesi var.', 'Sayfanın sonundaki formla bize yazabilirsiniz.'],
  [`This page is about ${what[1]}.`, 'AtonotA looks for new firms in this field.', 'We ask this first.', ask[1], 'The page has an example and a list of our questions.', 'You can write to us with the form at the end.'],
  [`Hier geht es um ${what[2]}.`, 'AtonotA sucht junge Firmen in diesem Feld.', 'Wir fragen zuerst dies.', ask[2], 'Die Seite zeigt ein Beispiel und unsere Fragen.', 'Am Ende können Sie uns mit dem Formular schreiben.'],
]]));

const TEXTS = {
  ...focus,
  about: [
    ['AtonotA İstanbul’da bir şirkettir.', 'Yeni teknoloji şirketlerine para koyar ve ortak olur.', 'Ortak olduğu şirketleri kendi kurucuları yönetir.', 'Bu sayfa bizi ve nasıl çalıştığımızı anlatır.'],
    ['AtonotA is a firm in Istanbul.', 'It puts money into new tech firms and gets shares.', 'The founders still run their own firms.', 'This page tells you who we are and how we work.'],
    ['AtonotA ist eine Firma in Istanbul.', 'Wir geben jungen Firmen Geld und erhalten Anteile.', 'Die Gründer führen ihre Firma weiter selbst.', 'Die Seite zeigt, wer wir sind und wie wir arbeiten.'],
  ],
  approach: [
    ['Bu sayfa nasıl yatırım yaptığımızı anlatır.', 'İki şeyi sorarız.', 'Ürün müşterinin hangi işini değiştiriyor?', 'Para hangi soruyu çözecek?', 'Yanıtları kayıtlara ve sayılara bakarak ararız.'],
    ['This page tells you how we choose a firm.', 'We ask two things.', 'What does the product change for the customer?', 'What will the money help to find out?', 'We look for the answers in records and numbers.'],
    ['Die Seite zeigt, wie wir eine Firma wählen.', 'Wir stellen zwei Fragen.', 'Was wird für den Kunden besser?', 'Was klärt das Geld?', 'Die Antwort suchen wir in Daten und Zahlen.'],
  ],
  capital: [
    ['Bu sayfa yatırımcılar içindir.', 'Şirketin kayıt bilgilerini burada bulursunuz.', 'Hangi bilgileri açıkladığımızı da yazarız.', 'Bir belge gerekiyorsa bizden isteyebilirsiniz.', 'Bu sayfa size yatırım önerisi vermez.'],
    ['This page is for investors.', 'You can find the facts about our firm here.', 'We also say which facts we make public.', 'If you need a paper, you can ask us for it.', 'This page does not tell you where to put your money.'],
    ['Diese Seite ist für Geldgeber.', 'Hier stehen die Daten unserer Firma.', 'Wir sagen auch, was wir offen zeigen.', 'Wenn Sie ein Papier brauchen, fragen Sie uns.', 'Die Seite gibt keinen Rat, wo Sie Geld anlegen.'],
  ],
  contact: [
    ['Bize e-posta ile yazabilirsiniz.', 'Adresimiz bu sayfadadır.', 'Önce konunuzu seçin.', 'Sonra ne istediğinizi kısaca yazın.'],
    ['You can write to us by e-mail.', 'Our address is on this page.', 'First choose what you want to ask about.', 'Then tell us in a few words what you need.'],
    ['Sie können uns eine E-Mail schreiben.', 'Die Adresse steht auf dieser Seite.', 'Wählen Sie zuerst Ihr Thema.', 'Schreiben Sie dann kurz, was Sie brauchen.'],
  ],
  cookies: [
    ['Çerez, sitenin cihazınıza yazdığı küçük bir nottur.', 'Siz izin vermezseniz çerez kullanmayız.', 'İzin verirseniz hangi sayfaya bakıldığını sayarız.', 'Bunun için Google, Yandex ve Microsoft araçları çalışır.', 'Kararınızı her zaman değiştirebilirsiniz.'],
    ['A cookie is a small note that a site keeps in your browser.', 'We do not use cookies if you do not agree.', 'If you agree, we count how the pages are used.', 'Tools from Google, Yandex and Microsoft do this for us.', 'You can change your mind at any time.'],
    ['Ein Cookie ist eine kleine Notiz in Ihrem Browser.', 'Ohne Ihr Ja nutzen wir keine Cookies.', 'Wenn Sie Ja sagen, zählen wir, wie die Seiten genutzt werden.', 'Das tun für uns Google, Yandex und Microsoft.', 'Sie können Ihre Wahl immer ändern.'],
  ],
  privacy: [
    ['Bu sayfa hangi bilginizi aldığımızı anlatır.', 'Siteyi Almanya’da bir sunucuya taşıyoruz.', 'Şimdilik sayfaları GitHub da gönderebilir.', 'Sayfayı açınca sunucu IP adresinizi görür.', 'Analize izin verirseniz Google, Yandex ve Microsoft ziyaretinizi ölçer.', 'Bu araçlar sayfadaki hareketlerinizi kaydedebilir.', 'Bu bilgiler Rusya’ya ve ABD’ye gidebilir.', 'Bize yazarsanız yazınızı size yanıt vermek için okuruz.', 'Bizde ne olduğunu sorabilirsiniz.', 'Silmemizi de isteyebilirsiniz.'],
    ['This page tells you which data about you we use.', 'We are moving the site to a server in Germany.', 'For now, GitHub may send you the pages too.', 'When you open a page, the server sees your IP address.', 'If you allow analytics, Google, Yandex and Microsoft measure your visit.', 'They may record what you do on the page.', 'This data may go to Russia and the USA.', 'If you write to us, we use your words to answer you.', 'You can ask what we hold and ask us to delete it.'],
    ['Die Seite zeigt, welche Daten von Ihnen wir nutzen.', 'Wir ziehen mit der Website auf einen Server in Deutschland um.', 'Bis dahin kann auch GitHub die Seiten senden.', 'Wenn Sie eine Seite öffnen, sieht der Server Ihre IP-Adresse.', 'Wenn Sie Analyse erlauben, messen Google, Yandex und Microsoft Ihren Besuch.', 'Sie können aufzeichnen, was Sie auf der Seite tun.', 'Diese Daten können nach Russland und in die USA gehen.', 'Wenn Sie uns schreiben, nutzen wir den Text für die Antwort.', 'Sie können fragen, was wir haben, und es löschen lassen.'],
  ],
  terms: [
    ['Bu sayfa siteyi nasıl kullanabileceğinizi anlatır.', 'Kaynak yazarak kısa alıntı yapabilirsiniz.', 'Daha fazlası için bize sorun.', 'Basın yazılarını kaynak yazarak kullanabilirsiniz.', 'Logomuz için bize posta ile yazın.', 'Sitedeki bilgiler yatırım önerisi değildir.'],
    ['This page tells you how you may use the site.', 'You may quote a few lines if you name the source.', 'Please ask us if you need more.', 'You may use the press texts if you name the source.', 'To use our logo, write to us by post.', 'Nothing here tells you where to put your money.'],
    ['Die Seite sagt, wie Sie die Website nutzen dürfen.', 'Kurze Zitate sind erlaubt, wenn Sie die Quelle nennen.', 'Für mehr fragen Sie uns bitte.', 'Die Pressetexte dürfen Sie nutzen, wenn Sie die Quelle nennen.', 'Für das Logo schreiben Sie uns einen Brief.', 'Nichts hier ist ein Rat, wo Sie Geld anlegen.'],
  ],
  accessibility: [
    ['Bu siteyi herkes kolay kullansın isteriz.', 'Yazıyı büyük yapabilirsiniz.', 'Renkleri seçebilirsiniz.', 'Hareketi de durdurabilirsiniz.', 'Bunun için “Erişilebilirlik” düğmesine basın.', 'Bir yerde takılırsanız bize yazın.'],
    ['This site should be easy to use for all.', 'You can make the text larger and change the colours.', 'You can also stop things that move.', 'To do this, press the “Accessibility” button.', 'If you get stuck, please write to us.'],
    ['Alle sollen diese Website leicht nutzen können.', 'Sie können die Schrift größer und die Farben anders machen.', 'Sie können auch stoppen, was sich bewegt.', 'Drücken Sie dazu den Knopf „Barrierefreiheit“.', 'Wenn etwas nicht geht, schreiben Sie uns.'],
  ],
  impressum: [
    ['Bu sayfa siteyi hangi şirketin yayımladığını gösterir.', 'Şirketin adını ve adresini burada bulursunuz.', 'Vergi numarası da buradadır.', 'Bize e-posta ile yazabilirsiniz.'],
    ['This page shows which firm runs the site.', 'You can find its name and address here.', 'The tax number is here too.', 'You can write to us by e-mail.'],
    ['Die Seite zeigt, welche Firma die Website macht.', 'Hier stehen Name und Anschrift.', 'Auch die Steuernummer steht hier.', 'Sie können uns eine E-Mail schreiben.'],
  ],
  diligence: [
    ['Bu rehber ilk görüşme için dosya hazırlamayı anlatır.', 'Dosyada ekibinizi ve ürününüzü kısaca yazın.', 'Her sayının nereden geldiğini de yazın.', 'Gizli belgeleri ilk dosyaya koymayın.'],
    ['This guide helps you make a file for a first talk.', 'Write a few words about your team and your product.', 'Say where each number comes from.', 'Do not put secret papers in the first file.'],
    ['Die Seite hilft Ihnen bei der Mappe für ein erstes Gespräch.', 'Schreiben Sie kurz, wer Sie sind und was Sie bauen.', 'Sagen Sie bei jeder Zahl, woher sie kommt.', 'Geheime Papiere gehören nicht in die erste Mappe.'],
  ],
  validation: [
    ['Bu rehber müşteriyle nasıl konuşacağınızı anlatır.', 'Müşteriye ne satın alacağını sormayın.', 'Son yaşadığı sorunu ve ne yaptığını sorun.', 'Böylece gerçek ihtiyacı görürsünüz.'],
    ['This guide shows how to talk with a customer.', 'Do not ask what they would buy one day.', 'Ask about the last time they had the problem.', 'Ask what they did and how long it took.'],
    ['Die Seite zeigt, wie Sie mit Kunden sprechen.', 'Fragen Sie nicht, was sie einmal kaufen würden.', 'Fragen Sie, wann das Problem zuletzt da war.', 'Fragen Sie, was sie getan haben und wie lange es ging.'],
  ],
  pilot: [
    ['Pilot, ürünü önce küçük bir yerde denemektir.', 'Başlamadan önce neyi ölçeceğinizi yazın.', 'Denemeyi ne zaman durduracağınızı da yazın.', 'Sonunda kimin karar vereceğini müşteriyle belirleyin.'],
    ['A pilot is a small test of your product.', 'Before you start, write down what you will measure.', 'Write down when you would stop the test.', 'Agree with the customer who will decide at the end.'],
    ['Ein Pilot ist ein kleiner Test für Ihr Produkt.', 'Schreiben Sie vor dem Start auf, was Sie messen.', 'Schreiben Sie auf, wann Sie den Test stoppen.', 'Klären Sie mit dem Kunden, wer am Ende entscheidet.'],
  ],
  metrics: [
    ['Bu rehber ilk sayılarınızı nasıl okuyacağınızı anlatır.', 'En önemli soru şudur: Kaç kişi ürünü yeniden kullandı?', 'Yanına kaç kişiyle başladığınızı yazın.', 'Ölçümün hangi günleri kapsadığını da yazın.'],
    ['This guide shows how to read your first numbers.', 'The main question is: how many people came back?', 'Write next to it how many people there were at the start.', 'Write down which days you counted.'],
    ['Die Seite zeigt, wie Sie Ihre ersten Zahlen lesen.', 'Die wichtigste Frage ist: Wie viele kamen wieder?', 'Schreiben Sie dazu, wie viele es am Anfang waren.', 'Schreiben Sie auf, welche Tage Sie gezählt haben.'],
  ],
  pitch: [
    ['Bu rehber yatırım sunumu hazırlamayı anlatır.', 'Sunumunuz üç soruyu yanıtlasın.', 'Müşterinin derdi ne?', 'Ürününüz neyi değiştiriyor?', 'Para ile neyi kanıtlayacaksınız?'],
    ['This guide helps you make your slides.', 'Your talk should answer three things.', 'What is hard for the customer today?', 'What does your product change?', 'What will you prove with the money?'],
    ['Die Seite hilft Ihnen bei Ihren Folien.', 'Ihr Vortrag soll drei Fragen klären.', 'Was ist heute schwer für den Kunden?', 'Was macht Ihr Produkt anders?', 'Was zeigen Sie mit dem Geld?'],
  ],
  founder_faq: [
    ['Bu sayfada kurucuların soruları ve yanıtları var.', 'İlk yazıda neyi anlatacağınızı burada bulursunuz.', 'Gizli bilgileri ilk yazıda göndermeyin.', 'Ortak olursak şirketi yine siz yönetirsiniz.'],
    ['Here are questions from founders, with answers.', 'You can read what to send us first.', 'Do not send secrets in your first note.', 'If we buy shares, you still run your firm.'],
    ['Hier stehen Fragen von Gründern und die Antworten.', 'Sie lesen, was Sie uns zuerst schicken.', 'Schicken Sie am Anfang nichts Geheimes.', 'Wenn wir Anteile kaufen, führen Sie die Firma weiter.'],
  ],
  founder_library: [
    ['Burada kurucular için altı rehber var.', 'Rehberler müşteriyle konuşmayı ve ürünü denemeyi anlatır.', 'Sayıları ve sunumu hazırlamayı da anlatır.', 'Size gereken rehberi seçip açın.'],
    ['Here are six guides for founders.', 'They show how to talk with customers and test a product.', 'They also help with your numbers and your slides.', 'Choose the guide you need and open it.'],
    ['Hier sind sechs Seiten mit Hilfe für Gründer.', 'Sie zeigen, wie man mit Kunden spricht und testet.', 'Sie helfen auch bei Zahlen und Folien.', 'Wählen Sie die Seite, die Sie brauchen.'],
  ],
  group: [
    ['AtonotA Arge Teknolojileri A.Ş. grubun ana şirketidir.', 'Bu şirket başka şirketlere ortak olur.', 'Her şirket ayrıdır ve günlük işlerini kendi yönetir.', 'Bu sayfa aradaki bağı gösterir.'],
    ['AtonotA Arge Teknolojileri A.Ş. is the head of the group.', 'It holds shares in other firms.', 'Each firm is on its own and runs its own daily work.', 'This page shows how they are linked.'],
    ['AtonotA Arge Teknolojileri A.Ş. steht an der Spitze der Gruppe.', 'Sie hält Anteile an anderen Firmen.', 'Jede Firma steht für sich und führt ihre Arbeit selbst.', 'Die Seite zeigt, wie sie verbunden sind.'],
  ],
  investment_focus: [
    ['AtonotA 15 alanda yatırım yapacak şirket arar.', 'Çipler, enerji ve yazılım bu alanlardan bazılarıdır.', 'Bir alan seçerseniz sorularımızı görürsünüz.', 'Sayfada bir harita ve bir liste var.'],
    ['AtonotA looks for firms in 15 fields.', 'Chips, power and software are some of them.', 'Choose a field to see what we ask.', 'The page has a map and a list.'],
    ['AtonotA sucht Firmen in 15 Feldern.', 'Chips, Strom und Software sind drei davon.', 'Wählen Sie ein Feld, dann sehen Sie unsere Fragen.', 'Die Seite hat eine Karte und eine Liste.'],
  ],
  portfolio: [
    ['Bu sayfa ortak olduğumuz şirketleri ve ürünleri anlatır.', 'Bir adı ancak izin alınca yazarız.', 'corecore ve idpass iki yatırımımızdır.', 'İkisinin de kodunu herkes okuyabilir.'],
    ['This page shows the firms and products we put money into.', 'We only name a firm when it has said yes.', 'corecore and idpass are two of them.', 'Anyone can read the code of both.'],
    ['Die Seite zeigt, wo wir Geld anlegen.', 'Wir nennen eine Firma nur, wenn sie Ja sagt.', 'corecore und idpass sind zwei davon.', 'Den Code von beiden kann jeder lesen.'],
  ],
  product_status: [
    ['Bu sayfa hangi ürünün ne durumda olduğunu gösterir.', 'corecore ve idpass kodunu herkes okuyabilir.', 'Öteki ürünler henüz yalnızca plandır.', 'İki ürünü seçip karşılaştırabilirsiniz.'],
    ['This page shows how far each product is.', 'Anyone can read the code of corecore and idpass.', 'The others are only plans so far.', 'You can choose products and compare them.'],
    ['Die Seite zeigt, wie weit jedes Produkt ist.', 'Den Code von corecore und idpass kann jeder lesen.', 'Die anderen sind bisher nur Pläne.', 'Sie können Produkte wählen und vergleichen.'],
  ],
  product_vision: [
    ['Burada 73 ürün planı var.', 'Bu ürünler henüz hazır değil.', 'Her plan, ürünün hangi işi yapacağını gösterir.', 'Bir grup seçip planları açabilirsiniz.'],
    ['Here are plans for 73 products.', 'You cannot use them yet.', 'Each plan shows what the product should do.', 'Choose a group and open a plan.'],
    ['Hier sind Pläne für 73 Produkte.', 'Man kann sie noch nicht nutzen.', 'Jeder Plan zeigt, was das Produkt tun soll.', 'Wählen Sie eine Gruppe und öffnen Sie einen Plan.'],
  ],
  ecosystem: [
    ['Bu sayfa ürünlerin birlikte nasıl çalışacağını gösterir.', 'Haritadan bir parça seçin.', 'Parçanın ne yaptığını ve neye bağlı olduğunu görürsünüz.', 'Kendi örneğinizi de kurabilirsiniz.', 'Ürünlerin çoğu henüz plandır.'],
    ['This page shows how the products should work as one.', 'Choose a part on the map.', 'You see what it does and what it is linked to.', 'You can also build your own example.', 'Most of the products are still plans.'],
    ['Die Seite zeigt, wie die Produkte zusammen laufen sollen.', 'Wählen Sie einen Teil auf der Karte.', 'Sie sehen, was er tut und womit er verbunden ist.', 'Sie können auch ein eigenes Beispiel bauen.', 'Die meisten Produkte sind noch Pläne.'],
  ],
  media: [
    ['Bu sayfa gazeteciler içindir.', 'Şirketi anlatan hazır yazıları burada bulursunuz.', 'Yazıları kaynak göstererek kullanabilirsiniz.', 'Sorunuz varsa bize yazın.'],
    ['This page is for the press.', 'You can find texts about the firm here.', 'You may use them if you name the source.', 'If you have a question, write to us.'],
    ['Diese Seite ist für die Presse.', 'Hier finden Sie Texte über die Firma.', 'Sie dürfen sie nutzen, wenn Sie die Quelle nennen.', 'Wenn Sie etwas wissen wollen, schreiben Sie uns.'],
  ],
  partners: [
    ['Bizimle birlikte çalışmak isteyenler bu sayfayı okur.', 'Ürünleri bağlayabilir ya da küçük bir deneme yapabiliriz.', 'Birlikte araştırma da yapabiliriz.', 'Birlikte çalışmak şirkete ortak olmak demek değildir.'],
    ['This page is for people who want to work with us.', 'We can link products or run a small test.', 'We can also do research with you.', 'To work with us does not mean to own shares.'],
    ['Diese Seite ist für alle, die mit uns arbeiten wollen.', 'Wir können Produkte verbinden oder klein testen.', 'Wir können auch zusammen forschen.', 'Wer mit uns arbeitet, hat damit keine Anteile.'],
  ],
  research: [
    ['Bu sayfa neyi denediğimizi anlatır.', 'Şirketlerin verisini ayrı tutmanın yolunu ararız.', 'Siteye güvenle girmenin yolunu da ararız.', 'Herkes için kolay ekranlar yapmaya çalışırız.'],
    ['This page is about our research.', 'We study how to keep the data of each firm apart.', 'We study how people can sign in safely.', 'We also work on screens that all can use with ease.'],
    ['Auf dieser Seite geht es darum, was wir erforschen.', 'Wir prüfen, wie die Daten jeder Firma getrennt bleiben.', 'Wir prüfen, wie man sich sicher anmeldet.', 'Wir bauen auch Seiten, die alle leicht nutzen können.'],
  ],
  sectors: [
    ['Bu sayfada sekiz iş kolundan örnekler var.', 'Sağlık, eğitim ve inşaat bunlardan bazılarıdır.', 'Örnekler gerçek değildir, biz yazdık.', 'Bir iş kolunu seçip örneğini açabilirsiniz.'],
    ['Here are examples from eight lines of work.', 'Health, schools and building are some of them.', 'We made the examples up.', 'Choose one and open its example.'],
    ['Hier sind Beispiele aus acht Arten von Arbeit.', 'Kliniken, Schulen und Bau sind drei davon.', 'Wir haben die Beispiele erfunden.', 'Wählen Sie eines und öffnen Sie es.'],
  ],
  site_map: [
    ['Bu sayfa sitedeki bütün sayfaları gösterir.', 'Ne yapmak istediğinizi seçebilirsiniz.', 'Bir sözcük yazıp arayabilirsiniz.', 'Sayfanın adına basınca sayfa açılır.'],
    ['This page shows all pages of the site.', 'You can choose what you want to do.', 'You can type a word and search.', 'Press the name of a page to open it.'],
    ['Diese Seite zeigt alle Seiten der Website.', 'Sie können wählen, was Sie tun möchten.', 'Sie können ein Wort eingeben und suchen.', 'Drücken Sie auf den Namen, um die Seite zu öffnen.'],
  ],
  stewardship: [
    ['Bu sayfa kimin neye karar verdiğini anlatır.', 'Ana şirket yatırım kararını verir.', 'Günlük işleri her şirketin kurucuları yönetir.', 'Yanlış bir bilgi görürseniz bize yazın.'],
    ['This page tells you who decides what.', 'The main firm decides where the money goes.', 'The founders run the daily work of their firms.', 'If you see a mistake, please write to us.'],
    ['Die Seite sagt, wer was entscheidet.', 'Die Hauptfirma der Gruppe entscheidet, wohin das Geld geht.', 'Die Gründer führen ihre Firma jeden Tag selbst.', 'Wenn Sie einen Fehler sehen, schreiben Sie uns.'],
  ],
  vision: [
    ['Bu sayfa ne yapmak istediğimizi anlatır.', 'Yeni şirketler büyürken bağımsız kalsın isteriz.', 'Biz para ve bilgi ile destek oluruz.', 'Ürün kararlarını kurucular verir.', 'Yatırım kararını biz veririz.'],
    ['This page tells you what we want to do.', 'New firms should grow and still run their own work.', 'We help with money and with what we know.', 'The founders decide about the product.', 'We decide where we invest.'],
    ['Die Seite sagt, was wir wollen.', 'Junge Firmen sollen wachsen und frei bleiben.', 'Wir helfen mit Geld und mit dem, was wir wissen.', 'Die Gründer entscheiden über das Produkt.', 'Wir entscheiden, wo wir Geld anlegen.'],
  ],
  home: [
    ['AtonotA yeni şirketlere ortak olur.', 'Her şirketi kendi kurucusu yönetir.', 'Buradan bizi ve ürünleri okuyabilirsiniz.', 'Yeni bir şirketiniz varsa bize yazın.'],
    ['AtonotA buys shares in new tech firms.', 'The founders still run their own firms.', 'From this page you can go to our firm and our products.', 'If you have a new firm, you can write to us.'],
    ['AtonotA kauft Anteile an jungen Firmen.', 'Die Gründer führen ihre Firma weiter selbst.', 'Von hier kommen Sie zu uns und zu den Produkten.', 'Wenn Sie eine Firma gründen, schreiben Sie uns.'],
  ],
  glossary: [
    ['Bu sayfa zor sözcükleri açıklar.', 'Sözcükler altı bölüme ayrılır.', 'Bir bölüm seçin ve sözcüğünüzü bulun.', 'Aradığınız sözcük yoksa bize yazın.'],
    ['This page tells you what hard words mean.', 'The words are in six parts.', 'Choose a part and find your word.', 'If your word is not here, write to us.'],
    ['Die Seite sagt, was schwere Wörter heißen.', 'Die Wörter stehen in sechs Teilen.', 'Wählen Sie einen Teil und suchen Sie Ihr Wort.', 'Wenn Ihr Wort fehlt, schreiben Sie uns.'],
  ],
  developments: [
    ['Bu sayfada haberlerimiz var.', '28 Aralık 2026 Pazartesi günü 73 ürün planını yazdık.', 'Planlar sekiz gruba ayrılır.', 'Bir plan seçip okuyabilirsiniz.'],
    ['This page has our news.', 'On 28 December 2026 we put 73 product plans online.', 'The plans are in eight groups.', 'You can choose a plan and read it.'],
    ['Hier stehen unsere News.', 'Am 28. Dezember 2026 kamen 73 Ideen für Produkte dazu.', 'Sie sind in acht Gruppen geteilt.', 'Wählen Sie eine aus und lesen Sie mehr.'],
  ],
  industry_property: [
    ['Bu sayfa ev kiralamayı bir örnekle anlatır.', 'Örnekte iki daireyi karşılaştırırsınız.', 'Kiraya, yere ve saate bakarsınız.', 'Örnek gerçek değildir.'],
    ['This page shows how people rent a home.', 'In the example you compare two flats.', 'You look at the rent, the place and the time.', 'The example is not real.'],
    ['Hier geht es darum, eine Wohnung zu mieten.', 'Im Beispiel sehen Sie zwei Wohnungen.', 'Sie achten auf Miete, Ort und Zeit.', 'Das Beispiel ist nicht echt.'],
  ],
  work: [
    ['Bu sayfa ekibimizi tanıtır.', 'İstanbul’da birlikte çalışıyoruz.', 'Şu anda açık iş ilanımız yok.', 'Yine de kendinizi tanıtan bir yazı gönderebilirsiniz.'],
    ['This page shows our team.', 'We work together in Istanbul.', 'We have no open jobs right now.', 'You can still write to us and tell us who you are.'],
    ['Die Seite zeigt unser Team.', 'Wir arbeiten zusammen in Istanbul.', 'Im Moment haben wir keine offenen Stellen.', 'Sie können uns trotzdem schreiben, wer Sie sind.'],
  ],
};

/** Products and investments with hard text, by collection and record id. */
const RECORDS = {
  'products/cybersecurity': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, bilgisayarların güvende olup olmadığını gösterecek.', 'Bütün kontroller tek listede duracak.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should show if the computers of a firm are safe.', 'All checks will be in one list.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll zeigen, ob die Computer der Firma sicher sind.', 'Alle Punkte stehen dann in einer Liste.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/digital-advertising': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, internetteki reklamların sonucunu gösterecek.', 'Hangi reklamın işe yaradığını göreceksiniz.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should show what each advert costs and brings in.', 'You will see which advert works.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll zeigen, was eine Anzeige kostet und bringt.', 'So sehen Sie, was wirklich hilft.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/local-seo': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'İnsanlar iş yerinizi internette ararken doğru saati görecek.', 'Yanlış adresi de düzeltebileceksiniz.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'People who look for your shop online should see the right hours.', 'You will be able to correct a wrong address too.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Wer Ihren Laden im Netz sucht, soll die richtigen Zeiten sehen.', 'Auch eine falsche Adresse können Sie dann ändern.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/online-reputation': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, müşteri yorumlarını tek listede toplayacak.', 'Aynı şikâyet tekrar ederse bunu göreceksiniz.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should put all customer reviews in one list.', 'You will see when people raise the same point again.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll zeigen, was Kunden im Netz über Sie schreiben.', 'Sie sehen auch, was oft stört.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/payroll': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, maaşları hazırlayan kişiye yardım edecek.', 'Her ülkenin son gününü tek ekranda gösterecek.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should help the people who work out the wages.', 'It will show the last day for each country.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll denen helfen, die den Lohn berechnen.', 'Es zeigt für jedes Land den letzten Tag.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/service-automation': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, müşteri mesajını doğru ekibe gönderecek.', 'Konusu belli olmayan mesajı bir insan okuyacak.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should send each message to the right team.', 'A person will read a message that is not clear.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll jede Nachricht an das richtige Team schicken.', 'Ist etwas nicht klar, liest es zuerst ein Mensch.', 'Man kann es noch nicht nutzen.'],
  ],
  'products/social-media': [
    ['Bu sayfa bir ürün fikrini anlatır.', 'Ürün, bütün paylaşımlarınızı tek takvimde gösterecek.', 'Çok sorulan soruları da bir araya getirecek.', 'Ürün henüz kullanıma açık değil.'],
    ['This page is about a plan for a product.', 'It should show all your posts in one place.', 'It will also group questions that people ask often.', 'You cannot use it yet.'],
    ['Hier geht es um die Idee für ein Produkt.', 'Es soll alle Ihre Posts in einem Kalender zeigen.', 'Es zeigt auch, was viele Leute fragen.', 'Man kann es noch nicht nutzen.'],
  ],
  'portfolio/corecore': [
    ['corecore birçok şirketin birlikte kullanacağı bir yazılımdır.', 'Her şirket kendi verisini ayrı tutacak.', 'Her şirket kimin girebileceğini kendisi seçecek.', 'Yazılımın kodunu herkes okuyabilir.'],
    ['corecore is a program that many firms will share.', 'Each firm will keep its own data apart.', 'Each firm will choose who may come in.', 'Anyone can read its code.'],
    ['corecore ist ein Programm für viele Firmen.', 'Jede Firma soll ihre Daten für sich haben.', 'Jede Firma wählt selbst, wer hinein darf.', 'Den Code kann jeder lesen.'],
  ],
  'portfolio/idp-pass': [
    ['idpass giriş yapmak içindir.', 'Tek hesapla birçok programa girebileceksiniz.', 'Her program neye izin vereceğini kendisi seçer.', 'idpass henüz kullanıma açık değil.'],
    ['idpass is for signing in.', 'One account will open many programs.', 'Each program still decides what you may do there.', 'You cannot use it yet.'],
    ['Mit idpass meldet man sich an.', 'Ein Konto soll für viele Programme gelten.', 'Jedes Programm sagt selbst, was Sie dort tun dürfen.', 'Man kann es noch nicht nutzen.'],
  ],
};

const inEveryLanguage = (texts) => Object.fromEntries(Object.entries(texts).map(([id, [tr, en, de]]) => [id, withAmerican({ 'tr-TR': tr, 'en-GB': en, 'de-DE': de })]));
export const EASY_PAGES = inEveryLanguage(TEXTS);
export const EASY = { ...EASY_PAGES, ...inEveryLanguage(RECORDS) };
