# atonota.com

Bu depo AtonotA Arge Teknolojileri A.Ş. şirketinin sitesidir. Şirket corecore ve idp pass ürünlerini geliştirir. Site Astro ile üretilir. Site GitHub Pages üzerinde `https://atonota.com` adresinde yayımlanır. Adres alan adının köküdür.

Site arama motorlarına ve yapay zekâ araçlarına açıktır. Bu, site sahibinin 26 Aralık 2026 Cumartesi günkü kararıdır. Bunu `src/site.config.mjs` dosyasındaki `SEARCH_INDEXING` ayarı belirler. Ayrıntı `ICERIK.md` dosyasındadır.

## Diller

Site dört dilde yayımlanır:

1. Almanca (`/de`). Varsayılan ve kaynak dil budur.
2. İngiliz İngilizcesi (`/en-gb`).
3. Amerikan İngilizcesi (`/en-us`). Derleme bu metni İngiliz İngilizcesinden üretir. Yazım farklarının listesi `src/i18n/american.mjs` dosyasındadır.
4. Türkçe (`/tr`).

Kök adres ziyaretçiyi Almanca ana sayfaya gönderir. GitHub Pages gerçek bir 301 yönlendirmesi veremez. Bu yüzden kök sayfa `meta refresh` kullanır. Google bu yöntemi kalıcı yönlendirme sayar. Kök sayfaya `noindex` etiketi koymayın. O etiket sayfayı Google'dan gizler. Site, tarayıcı diline veya konuma göre yönlendirme yapmaz.

## Komutlar

1. Bağımlılıkları kurun: `npm ci`
2. Siteyi derleyin: `npm run build`
3. Siteyi yerelde açın: `npm run preview`
4. Testleri çalıştırın: `npx playwright test --project=chromium`
5. Safari motoruyla deneyin: `npx playwright test --project=webkit`
6. Yalancı yerelleştirme testini çalıştırın: `npm run build:pseudo && npm run test:pseudo`
7. Betik testlerini çalıştırın: `npm run test:scripts`
8. Örnek içerik listesini üretin: `npm run demo:report`
9. Fotoğraf kaynak listesini üretin: `npm run images:credits`
10. Marka görselini ve simgeleri üretin: `npm run brand:images`
11. Derlenmiş sitede örnek içerik adresi arayın: `npm run check:demo`

Derleme iki denetimle başlar. İlk denetim içerik dosyalarını okur. İkinci denetim yasaklı adları arar. Yasaklı ad listesi depoda açık yazıyla durmaz. Depoda yalnız adların özetleri durur.

Derleme iki denetimle de biter. Birinci denetim derlenmiş sitede yasaklı adları arar. İkinci denetim örnek içerik adreslerini arar. Bir sayfada, site haritasında ya da `llms` dosyalarında örnek içerik adresi varsa derleme durur.

## İçerik

İçeriğin nasıl düzenleneceği `ICERIK.md` dosyasında yazılı.

Sitede yalnız gerçek bilgi yayımlanır. Örnek içerik `demo: true` işaretini taşır. Site bu içeriği hiçbir dilde yayımlamaz. `DEMO-ICERIK-LISTESI.md` dosyası bu içerikleri listeler. Liste, site sahibinin gerçek bilgiyle dolduracağı işlerin listesidir.

Sayfa metinleri üç dilde zengin bir dille yazıldı. Bu, site sahibinin 1 Aralık 2026 Salı günkü kararıdır. Yalın Türkçe kuralı bu sitenin sayfa metinlerine uygulanmaz. Bu kural `ICERIK.md` gibi site sahibine yazılan belgelerde sürer.

## Fotoğraflar

Sitede ücretsiz fotoğraf sitelerinden indirilen fotoğraflar var. Fotoğraflar `src/assets/images` klasöründedir. Her fotoğrafın kaynağı `src/data/images.yaml` dosyasındadır. Kaynak listesi `GORSEL-KAYNAKLARI.md` dosyasındadır.

Astro her fotoğrafı derlemede AVIF, WebP ve JPEG biçimlerine çevirir. Her biçimden birkaç genişlik üretir. Tarayıcı ekrana uyan dosyayı seçer. Site başka bir sunucudan fotoğraf istemez.

## Ağ bütçesi

Ölçümü `tests/network.spec.ts` dosyası yapar. Test her sayfayı boş önbellekle açar. Metin dosyaları gzip ile sıkıştırılmış boyutla sayılır. Yazı tipleri ve fotoğraflar aktarılan boyutla sayılır.

İlk görünüm bütçesi şudur:

- JavaScript en çok 10 KB olur.
- CSS en çok 30 KB olur.
- Yazı tipi en çok 90 KB olur.
- HTML en çok 40 KB olur.

Fotoğraf bütçesi şudur: 390 piksel genişlikte ilk görünüm en çok 200 KB olur. 1366 piksel genişlikte ilk görünüm en çok 400 KB olur. Tek bir fotoğraf dosyası en çok 250 KB olur.

Bu ölçümler 3 Aralık 2026 Perşembe günü Chromium ile alındı. Genişlik 320 pikseldir.

| Sayfa | HTML | JS | CSS | Yazı tipi |
|---|---|---|---|---|
| `/de` | 17,6 KB | 5,5 KB | 12,0 KB | 31,5 KB |
| `/de/portfolio/corecore` | 14,9 KB | 5,5 KB | 12,0 KB | 31,5 KB |
| `/en-gb/contact` | 18,8 KB | 8,3 KB | 12,0 KB | 31,5 KB |
| `/tr/haberler` | 15,7 KB | 5,5 KB | 12,0 KB | 46,0 KB |

İlk görünümdeki fotoğraflar 390 piksel genişlikte en çok 94,2 KB oldu. Bu ölçüm üç kat yoğun ekranla alındı. 1366 piksel genişlikte en çok 108,0 KB oldu. En büyük fotoğraf dosyası 52,3 KB oldu.

Bütçe aşılırsa test düşer. Yayın akışı testleri beklemez. Site sahibinin kuralı "önce yayın, sonra test" şeklindedir. Bu yüzden düşen test GitHub'daki koşuda kırmızı görünür.

Yayın akışı yalnız ana dalın son commit'ini yayımlar. Eski bir koşu geç biterse yayın adımı atlanır. Eski sürüme dönmek için ana dala geri alma commit'i ekleyin. Eski koşuyu yeniden başlatmak eski sürümü yayımlamaz.

## Lisans

Kod MIT lisanslıdır. Ayrıntı `LICENSE` dosyasındadır.
