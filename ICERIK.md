# İçerik nasıl düzenlenir?

Bu belge site sahibi için yazıldı. Belge, sitedeki metinleri nasıl değiştireceğinizi anlatır.

## İçerik nerede durur?

Her sayfa ve her kayıt tek bir dosyadır. Dosyalar `src/content` klasöründedir.

- `pages` klasöründe sabit sayfalar durur. Ana sayfa, hakkımızda, iletişim ve yasal sayfalar buradadır.
- `portfolio` klasöründe şirketin ürünleri durur. Bugün iki ürün var: corecore ve idpass.
- `news` klasöründe haberler ve basın bültenleri durur.
- `reports` klasöründe raporlar ve sunumlar durur.
- `jobs` klasöründe iş ilanları durur.

Menü adları ve sayfa adresleri `src/lib/registry.mjs` dosyasındadır. Arayüz metinleri `src/i18n` klasöründeki üç dosyadadır. Şirket adı, adresler ve şirket bilgileri `src/site.config.mjs` dosyasındadır.

## Bir dosyanın yapısı

Her dosyada üç dil bölümü vardır. Bölümlerin adları `de-DE`, `en-GB` ve `tr-TR` olur. Her bölümde şu alanlar bulunur:

- `status` alanı yayın durumunu belirler. `published` yazarsanız sayfa yayımlanır. `draft` yazarsanız sayfa yayımlanmaz.
- `title` alanı sayfanın başlığını tutar.
- `summary` alanı başlığın altındaki kısa açıklamayı tutar.
- `slug` alanı ayrıntı sayfasının adresini tutar. Bu alanda küçük harf ve tire kullanın. Türkçe harf kullanmayın.
- `texts` alanı sayfa bölümlerinin metinlerini tutar.

Şirket adlarını dosyaya elle yazmayın. Onların yerine işaret yazın. Site bu işaretleri derlerken doldurur.

- Şirketin kısa adı için `{{holding}}` yazın.
- Ürünlerin adları için `{{corecore}}` ve `{{idpass}}` yazın.
- E-posta ve telefon için `{{email}}`, `{{ir_email}}`, `{{press_email}}` ve `{{phone}}` yazın.
- Şirketin resmî adı için `{{company}}`, adresi için `{{address}}` yazın.
- Vergi dairesi için `{{tax_office}}`, vergi numarası için `{{tax_number}}` yazın.

Bu işaretlerin değerleri `src/site.config.mjs` dosyasındadır. Bilinmeyen bir işaret yazarsanız derleme durur.

## Örnek içerik nasıl değiştirilir?

Sitede yalnız gerçek bilgi yayımlanır. Bu, sizin 26 Aralık 2026 Cumartesi günkü kararınızdır.

Bazı dosyalarda hâlâ örnek metin var. Örnek metin uydurma kişiler, rakamlar, raporlar ve haberler içerir. Bu metinler `demo: true` işaretini taşır. Site bu metinleri yayımlamaz.

- Kaydın başında `demo: true` yazıyorsa kayıt hiçbir dilde yayımlanmaz. Kayda menüde, alt bilgide, site haritasında ve `llms` dosyalarında da yer verilmez.
- Bir bölümde `demo: true` yazıyorsa yalnız o bölüm sayfadan çıkar.
- Derleme sonunda bir denetim çalışır. Denetim, örnek kayıtların adreslerini derlenmiş sitede arar. Adres bulunursa derleme durur.

Örnek bir içeriği yayımlamak için şu adımları izleyin:

1. Listeyi üretin: `npm run demo:report`. Liste `DEMO-ICERIK-LISTESI.md` dosyasına yazılır.
2. Listedeki dosyayı açın.
3. Örnek metni gerçek bilgiyle değiştirin. Bunu üç dilde de yapın.
4. `demo: true` satırını silin.
5. Siteyi derleyin ve kontrol edin: `npm run build && npm run preview`.

Bugün şu sayfalar gizlidir:

- yatırım yaklaşımı ve "Nasıl destekliyoruz" sayfası,
- yönetim, kurumsal yönetim ve sorumluluk sayfaları,
- yatırımcı ilişkileri, raporlar, finansal takvim, pay sahibi bilgileri ve sunumlar,
- haberler, kariyer ve iş ortakları sayfaları,
- çerez politikası ve teşekkür sayfası.

Bütün haberler, raporlar ve iş ilanları da gizlidir.

## Fotoğraflar nasıl değiştirilir?

Sitedeki fotoğraflar ücretsiz fotoğraf sitelerinden indirildi. Hepsi örnek içeriktir. Örnek içerik listesi her fotoğrafı gösterir.

Fotoğraf dosyaları `src/assets/images` klasöründedir. Her fotoğrafın bilgisi `src/data/images.yaml` dosyasındadır. Bu dosyada her fotoğrafın bir kimliği vardır. Örneğin ana sayfanın fotoğrafının kimliği `hero-home` olur.

Sayfalar fotoğrafı kimliğiyle çağırır. Bir kaydın kendi fotoğrafı `image:` satırındadır. Ekip, müşteri sözü ve ofis kartlarındaki fotoğraf `photo:` satırındadır.

Bir fotoğrafı değiştirmek için şu adımları izleyin:

1. Yeni fotoğrafı `src/assets/images` klasöründeki doğru alt klasöre koyun. Dosya adında küçük harf, rakam ve tire kullanın. Fotoğrafın uzun kenarı en çok 2400 piksel olsun.
2. `src/data/images.yaml` dosyasında o fotoğrafın kaydını açın.
3. `file` satırına yeni dosyanın adını yazın.
4. Kaynak bilgilerini yazın. Bu bilgiler `page`, `author`, `author_page`, `licence` ve `downloaded` satırlarıdır.
5. Fotoğraf sizinse `licence` satırına `Own photo` yazın. `page` satırına fotoğrafın nereden geldiğini kısaca yazın.
6. `alt` bölümüne fotoğrafın kısa açıklamasını üç dilde yazın. Görme engelli okurlar bu metni dinler.
7. Fotoğraf yayına hazırsa `demo: true` satırını silin. Hazır bir fotoğrafı bırakırsanız aynı kayda `approved: true` yazın. Örnek içerik listesi onaysız hazır fotoğrafı göstermeye devam eder.
8. Kaynak listesini yenileyin: `npm run images:credits`. Liste `GORSEL-KAYNAKLARI.md` dosyasına yazılır.
9. Siteyi derleyin ve kontrol edin: `npm run build && npm run preview`.

Site her fotoğrafı kendisi küçültür. Telefon küçük dosyayı alır. Geniş ekran büyük dosyayı alır. Bunun için ek bir iş yapmanız gerekmez.

### Kişi fotoğrafları neden yayımlanamaz?

Ekip kartlarında ve müşteri sözlerinde bir ad, bir unvan ve bir fotoğraf yan yana durur. Bugün bu fotoğraflar hazır fotoğraflardır. Fotoğraftaki kişi o adın sahibi değildir. Bu kişi o sözü de söylemedi.

Böyle bir fotoğrafı yayımlarsanız ziyaretçi yanılır. Fotoğraftaki kişinin de hakkı zarar görür. Pexels lisansı bunu açıkça yasaklar. Unsplash da bunu yapmamanızı önerir. Bu yüzden kişi fotoğraflarını yalnız Unsplash'ten seçtik. Örnek içerik listesi bu fotoğrafları da gösterir.

Yayından önce şunu yapın:

1. Her kişi fotoğrafını o kişinin gerçek fotoğrafıyla değiştirin.
2. Kişiden fotoğrafın sitede kullanılması için izin alın.
3. Gerçek kişi yoksa o kartı siteden kaldırın.

## Yayın ve arama motorları

Site `https://atonota.com` adresinde yayımlanır. Adres alan adının köküdür. `main` dalına yapılan her gönderim siteyi günceller. GitHub üzerindeki yayın akışı önce siteyi derler ve yayımlar. Testler aynı akışta ayrıca çalışır. Bu, sizin "önce yayın, sonra test" kuralınızdır.

Site arama motorlarına açıktır. Bütün şirket sitelerinin arama motorlarında ve yapay zekâ araçlarında bulunması gerekir. Bu, sizin 26 Aralık 2026 Cumartesi günkü kararınızdır. Bu karar 1 Aralık 2026 Salı günkü eski kararın yerine geçer.

Bunu `src/site.config.mjs` dosyasındaki tek bir ayar belirler. Ayarın adı `SEARCH_INDEXING` olur. Bugün ayarın değeri `true` olur.

- Ayar `true` ise sayfalar arama sonuçlarına girebilir. Teşekkür sayfası ve bulunamayan sayfa yine arama sonuçlarına girmez.
- Ayar `false` ise her sayfada `noindex, nofollow` etiketi bulunur. Bu etiket, sayfanın arama sonuçlarına girmesini engeller.

`robots.txt` dosyası taramaya her iki durumda da izin verir. Arama motoru etiketi ancak sayfayı okursa görür.

Yayın akışı her yayından sonra adresleri IndexNow ile Bing ve Yandex'e bildirir. IndexNow, arama motorlarına yeni adresleri haber veren bir hizmettir. Bildirim adımı derlenmiş klasörü görmez. Bu yüzden adım, yayından sonra canlı site haritasını okur. Site haritasının adresi `https://atonota.com/sitemap.xml` olur. Ayar `false` ise bildirim gönderilmez.

Şu bilgiler henüz eksiktir. Bu bilgiler gelince ilgili alanları doldurun:

1. Telefon numarası. Alan `src/site.config.mjs` dosyasındaki `contact_channels` bölümündedir. Alan boşsa site o bilgiyi göstermez. E-posta adresi de aynı bölümdedir ve doludur.
2. Formların gönderileceği adres. Alanın adı `contact_channels.form_endpoint` olur. Adres boşsa hiçbir sayfada form görünmez.
3. Ticaret sicili numarası, MERSİS numarası ve şirketi temsil eden kişiler.
4. Kullanım koşullarında geçerli hukuk ve yetkili mahkeme. Bu bölüm bugün gizlidir.

## Arama motoru ve paylaşım bilgileri

Her sayfa arama motorları, sosyal ağlar ve yapay zekâ araçları için ek bilgi taşır. Bu bilgiler sayfadaki içerikten kendiliğinden üretilir. Ayrıca bir şey yazmanız gerekmez.

- Sayfa başlığı ve kısa açıklama her dilde ayrıdır.
- Paylaşım görseli, sayfanın kendi fotoğrafından üretilir. Fotoğrafı olmayan sayfa marka görselini kullanır.
- schema.org bilgisi sayfanın türünü anlatır. Örneğin ürün sayfası bir yazılımı anlatır. Müşteri sözlerinden puan ya da yorum bilgisi üretilmez.
- Dublin Core bilgisi sayfanın başlığını, dilini, tarihini ve lisansını anlatır.
- `llms.txt` dosyası yapay zekâ araçları için bütün sayfaları listeler. `llms-full.txt` dosyası bütün sayfaların metnini taşır.
- Bu makine dosyalarını ortak `bulunabilirlik` paketi yazar. Paket [atonota/bulunabilirlik](https://github.com/atonota/bulunabilirlik) deposundadır. Ayarlar `bulunabilirlik.config.mjs` dosyasındadır.
- Her sayfanın düz Markdown kopyası vardır. Kopya, sayfanın adresine `.md` eklenerek açılır.
- Her sayfa iki Microsoft etiketi taşır: `ai-training:allow` ve `ai-grounding:allow`. `robots.txt` dosyası da eğitime açıkça izin verir.
- Yayın akışı derlemeden sonra paketin denetimini çalıştırır. Denetim düşerse site yayımlanmaz.
- Çerez bandı sayfanın sonundadır. Bant görünürken sayfanın başında ikinci bir atlama bağlantısı çıkar.
- Site haritası derlemeden sonra üretilir. Harita yalnız gerçekten var olan sayfaları listeler. Kayıtlı bir sayfa eksikse derleme durur.
- Bütün botlar siteyi okuyabilir. Arama motorları ve yapay zekâ arama botları da okuyabilir. Model eğitimi yapan botlar da siteyi okuyabilir. Yapay zekâ sistemleri metinleri alıntılayabilir ve onlardan öğrenebilir. Bunu `robots.txt`, `ai.txt` ve `.well-known/tdmrep.json` dosyaları söyler. Bu, sizin 26 Aralık 2026 Cumartesi günkü kararınızdır. Bu karar 1 Aralık 2026 Salı günkü eski kararın yerine geçer.
- İzin yalnız şirkete ait içeriği kapsar. Bu içerik metinler, kendi görsellerimiz, logolar ve koddur. Başkalarına ait fotoğraflar kendi lisanslarıyla kullanılır. Örneğin Unsplash fotoğrafları böyledir. İzin metni bu fotoğraflar için hak vermez. Botlar yine de bütün sayfaları okuyabilir.
- Hiçbir yapay zekâ botuna engel koymayın. Örneğin `robots.txt` dosyasına `Disallow` satırı eklemeyin. Sayfalara `noai` ya da `tdm-reservation` etiketi de eklemeyin. Künye ve kullanım koşulları sayfaları da yapay zekâ kullanımına izin verir. Testler bu engellerin geri gelmesini yakalar.
- Bot listesi `src/lib/crawlers.mjs` dosyasındadır.

Marka görselini ve uygulama simgelerini `public` klasörü tutar. Ürün adı ya da logo değişirse bu görselleri yeniden üretin: `npm run brand:images`.

## Fotoğraflı bantlar nerede durur?

Fotoğraflı bant, sayfanın sonundaki çağrı bölümüdür. Bantta bir başlık, bir paragraf ve bir düğme vardır.

Bant fotoğrafı sayfa kayarken yerinde durur. Bant fotoğrafın üzerinden kayar.

Hareketi azaltma ayarı açıksa fotoğraf yalnız bandı kaplar.

Bir sayfadaki banda fotoğraf vermek için iki adım izleyin:

1. Sayfa dosyasında `type: cta` satırını bulun.
2. Bu satıra `photo` ve `align` alanlarını yazın.

Örnek: `{ id: cta, type: cta, target: contact, photo: office-frankfurt, align: start }`.

`align` alanı dört değer alır: `start`, `end`, `center` ve `split`.

`split` değeri metnin yanına kısa bir rakam ya da alıntı koyar. Rakam için sayfa metnine `stat_value` ve `stat_label` yazın. Alıntı için `quote` ve `quote_by` yazın. Örneğin portföy sayfası bir rakam, hakkımızda sayfası bir alıntı gösterir.

Aynı fotoğrafı aynı sayfada iki kez kullanmayın.

Bugün bant taşıyan sayfalar şunlardır:

- Ana sayfa, hakkımızda, yatırım yaklaşımı ve nasıl destekliyoruz.
- Yönetim, kurumsal yönetim, sorumluluk ve portföy.
- Yatırımcı ilişkileri, raporlar, finansal takvim, sunumlar ve pay sahipleri.
- Haberler, kariyer ve ortaklar.
- Her haber, rapor, iş ilanı ve portföy şirketi sayfası.

Ayrıntı sayfalarındaki bantların metni `src/i18n` dosyalarındadır. Anahtar `detail.band` adını taşır.

## Kaydırırken yerinde kalan parçalar

Geniş ve yeterince yüksek ekranda bazı parçalar kaydırırken görünür kalır. Telefonda sütunlar alt alta gelir ve hiçbir parça yapışmaz.

Bugün şu parçalar yerinde kalır:

- İki sütunlu bölümlerde yandaki fotoğraf kalır. Örneğin kariyer sayfasındaki ekip fotoğrafı böyledir.
- Formlu sayfalarda formun yanındaki açıklama kalır. Örneğin iletişim sayfası ve her iş ilanının başvuru bölümü böyledir.
- Haber, rapor, iş ilanı ve portföy şirketi sayfalarında yan sütun kalır.

Uzun okuma sayfalarında başlığın altında ince bir ilerleme çizgisi vardır. Bu sayfalar haber, rapor, iş ilanı, portföy şirketi ve yasal sayfalardır.

Yasal sayfalarda ve ayrıntı sayfalarında "Bu sayfada" listesi vardır. Liste sayfanın başlıklarından kendiliğinden oluşur. Okunan bölüm listede koyu görünür. Geniş ekranda liste metnin yanında yerinde kalır.

Geniş ekranda üst bilgi, sayfa kayınca biraz yukarı kayar ve logo biraz küçülür.

## Formlar nasıl çalışır?

Form gönderim adresi boşken hiçbir sayfada form görünmez. Bugün adres boştur. Bu yüzden iletişim sayfası posta adresini ve GitHub kanallarını gösterir.

Gönderim adresini yazınca formlar görünür. Formlar bu adrese veri gönderir. Form açılmadan önce teşekkür sayfasındaki metni gerçek bilgiyle doldurun. Sonra o sayfadaki `demo: true` satırını silin.

## Derleme ne üretir?

Derleme her sayfayı tek bir dosya olarak yazar. Örneğin Almanca ana sayfa `de.html` dosyasıdır. Bazı sayfaların aynı adla bir klasörü de vardır. Örneğin `de` klasöründe ürün sayfaları durur. Derleme bu sayfaların bir kopyasını klasöre `index.html` adıyla yazar. Böylece `/de` ve `/de/` adresleri aynı sayfayı açar. Kopyalar site haritasına girmez.

Bulunamayan sayfa için tek bir 404 sayfası vardır. Sayfa üç dilde yazılır. Ziyaretçinin adresi `/en-gb` ile başlıyorsa İngilizce bölüm öne gelir. Adres `/tr` ile başlıyorsa Türkçe bölüm öne gelir.

## Bir çeviri nasıl yayımlanır?

1. Dosyada ilgili dilin bölümünü açın.
2. Başlığı, açıklamayı ve metinleri yazın.
3. `status` alanını `published` yapın.

Bir çeviri taslaksa o dil menüde görünmez. Dil seçicide o dil "Henüz mevcut değil" notuyla görünür.

## Bugün taslak olan içerikler

Bugün taslak içerik yoktur. Bütün kayıtlar üç dilde de yayındadır.

## Impressum

Künye sayfası `src/content/pages/impressum.yaml` dosyasındadır. Sayfa gerçek şirket bilgilerini gösterir. Bu bilgiler şirket adı, adres, vergi dairesi ve vergi numarasıdır. Bilgiler `src/site.config.mjs` dosyasındaki `company` bölümünden gelir. Adresteki posta kodu ikincil bir kaynaktan alındı.

## Ürünlerin yayın durumu

Dört siteyi aynı klasöre indirin. Ürün durumunu doğruladığınızda bu depodaki
`src/product-status.json` dosyasında üç dili ve `checkedAt` tarihini güncelleyin.
`node scripts/product-status.mjs --write` ile kaydı diğer üç siteye kopyalayın.
`node scripts/product-status.mjs` ile kopyaların aynı olduğunu doğrulayın.
Değişiklikleri dört depoda birlikte yayımlayın. Her site kendi kopyasıyla derlenir.

Ana sayfadaki iki dildeki panel görüntüleri corecore.dev deposunun
`src/assets/images/screens/panel-home-pending-desktop.jpg` ve
`panel-home-pending-tr-desktop.jpg` dosyalarından gelir.
Ürün ekibi bu görüntüleri örnek verilerle hazırladı.

## Ürün vizyonu

Ana sayfadaki sekiz alan ve ürün vizyonu sayfasındaki 73 başlık
`src/data/product-vision.json` dosyasından gelir. Bir çeviriyi düzeltirken
aynı kaydın dil alanını değiştirin. Alan kimlikleri doğrudan bağlantılarda kullanılır.
Ürün vizyonunda yer almak kullanıma açılma anlamına gelmez.
Ürünlerin geliştirme durumlarını portföyde ayrıca belirtin.

Portföydeki iş modülleri için `accordion` bölümünü kullanın.
`faq` yalnızca kullanıcıya soru ve yanıt olarak gösterilen içerikler içindir.

### Ürün ayrıntıları

Her ürünün bir anahtarı vardır. Anahtar, `src/data/product-vision.json` içindeki `slug` değeridir. Ürünün her dildeki adresi `src/data/product-slugs.mjs` dosyasındadır. Örneğin `payroll` anahtarının Türkçe adresi `/tr/urunler/bordro` olur. Adresi değiştirirseniz eski adresi `src/data/old-paths.json` dosyasına ekleyin. Aynı anahtarla `src/data/product-stories.json` içinde üç dilde kısa özet, örnek kullanım senaryosu ve iki ilgili ürünün anahtarı tutulur. Başlığı değiştirirken yayımlanmış adresi koruyun. Ürün planında yer almak satışa veya kullanıma açıldığı anlamına gelmez.

Portföy, ürün vizyonu, dil seçenekleri ve site haritaları aynı ürün kayıtlarını kullanır. İçerik değiştiğinde `npm run build`, `npm run test:scripts` ve `npx playwright test tests/product-directory.spec.ts tests/vision.spec.ts tests/seo.spec.ts` komutlarını çalıştırın.
