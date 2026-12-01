# corecore.dev

Bu depo, ürünün geliştiriciler ve teknik alıcılar için yazılan sitesidir. Site Astro ile üretilir. Site GitHub Pages üzerinde `https://corecore.dev` adresinde yayımlanır. Adres alan adının köküdür.

Site bugün arama motorlarına kapalıdır. Her sayfada `noindex, nofollow` etiketi bulunur. Bunu `src/site.config.mjs` dosyasındaki `SEARCH_INDEXING` ayarı belirler. Ayrıntı `ICERIK.md` dosyasındadır.

## Diller

Site üç dilde yayımlanır:

1. Almanca (`/de`). Varsayılan ve kaynak dil budur.
2. İngiliz İngilizcesi (`/en-gb`).
3. Türkçe (`/tr`).

Kök adres ziyaretçiyi Almanca ana sayfaya gönderir. GitHub Pages gerçek bir 301 yönlendirmesi veremez. Bu yüzden kök sayfa `meta refresh` kullanır. Gerçek 301 için ileride bir vekil sunucu veya alan adı sağlayıcısı gerekir. Site, tarayıcı diline veya konuma göre yönlendirme yapmaz.

## Komutlar

1. Bağımlılıkları kurun: `npm ci`
2. Siteyi derleyin: `npm run build`
3. Siteyi yerelde açın: `npm run preview`
4. Testleri çalıştırın: `npx playwright test --project=chromium`
5. Yalancı yerelleştirme testini çalıştırın: `npm run build:pseudo && npm run test:pseudo`
6. Betik testlerini çalıştırın: `npm run test:scripts`
7. Örnek içerik listesini üretin: `npm run demo:report`
8. Fotoğraf kaynak listesini üretin: `npm run images:credits`
9. Marka görselini ve simgeleri üretin: `npm run brand:images`

## İçerik

İçeriğin nasıl düzenleneceği `ICERIK.md` dosyasında yazılı.

Sayfa metinleri üç dilde zengin ve edebi bir dille yazıldı. Bu, site sahibinin 1 Aralık 2026 Salı günkü kararıdır. Türkçe sayfa metinleri de bu üsluptadır. Yalın Türkçe kuralı bu sitenin sayfa metinlerine uygulanmaz. Bu kural `ICERIK.md` gibi site sahibine yazılan belgelerde sürer. `npm run audit:tr` komutu Türkçe metni dışarı çıkarır. Bu çıktı artık yalnız yazım ve dil karışması denetimi için kullanılır.

## Fotoğraflar

Sitede ücretsiz fotoğraf sitelerinden indirilen fotoğraflar var. Fotoğraflar `src/assets/images` klasöründedir. Her fotoğrafın kaynağı `src/data/images.yaml` dosyasındadır. Kaynak listesi `GORSEL-KAYNAKLARI.md` dosyasındadır.

Astro her fotoğrafı derlemede AVIF, WebP ve JPEG biçimlerine çevirir. Her biçimden birkaç genişlik üretir. Tarayıcı ekrana uyan dosyayı seçer. Site başka bir sunucudan fotoğraf istemez.

## Ağ bütçesi

Bu ölçümler 1 Aralık 2026 Salı günü alındı. Ölçümü `tests/network.spec.ts` dosyası yapar. Test her sayfayı boş önbellekle açar. Metin dosyaları gzip ile sıkıştırılmış boyutla sayılır. Yazı tipleri ve fotoğraflar aktarılan boyutla sayılır.

İlk görünüm bütçesi şudur: JavaScript en çok 10 KB, CSS en çok 30 KB, yazı tipi en çok 90 KB, HTML en çok 40 KB.

| Sayfa | HTML | JS | CSS | Yazı tipi (Chromium) | Yazı tipi (WebKit) |
|---|---|---|---|---|---|
| `/de` | 13,5 KB | 1,8 KB | 6,9 KB | 46,0 KB | 77,5 KB |
| `/de/produkte/sdk` | 13,0 KB | 1,8 KB | 6,9 KB | 46,0 KB | 77,5 KB |
| `/en-gb/contact` | 9,5 KB | 3,3 KB | 6,9 KB | 31,5 KB | 63,1 KB |
| `/tr/kaynaklar/katmanli-mimari` | 7,8 KB | 1,8 KB | 6,9 KB | 46,0 KB | 77,5 KB |

Fotoğraf bütçesi şudur: 390 piksel genişlikte ilk görünüm en çok 200 KB olur. 1366 piksel genişlikte ilk görünüm en çok 400 KB olur. Tek bir fotoğraf dosyası en çok 250 KB olur.

Test, sayfa yüklendikten ve ağ durulduktan sonra inen bütün fotoğrafları sayar. Tarayıcının önceden yüklediği tembel fotoğraflar da bu sayıya girer. Ölçüm piksel oranı 1 olan ekranla yapıldı.

| Sayfa | Chromium 390 | Chromium 1366 | WebKit 390 | WebKit 1366 |
|---|---|---|---|---|
| `/de` | 41,4 KB | 71,8 KB | 7,4 KB | 34,2 KB |
| `/de/produkte/sdk` | 4,5 KB | 7,2 KB | 4,5 KB | 7,2 KB |
| `/de/unternehmen` | 23,3 KB | 113,1 KB | 7,8 KB | 13,6 KB |
| `/en-gb/customer-stories/brightwell-analytics` | 26,0 KB | 40,0 KB | 7,1 KB | 13,0 KB |
| `/en-gb/solutions` | 46,7 KB | 51,5 KB | 21,3 KB | 51,5 KB |
| `/tr/haberler` | 45,3 KB | 50,5 KB | 27,2 KB | 50,5 KB |

Ölçülen en büyük fotoğraf dosyası 19,4 KB oldu. Derlemedeki en büyük fotoğraf dosyası 114 KB oldu. Yüksek çözünürlüklü telefonlar daha geniş dosyalar alır. Bu durum ölçülmedi.

## Lisans

Kod MIT lisanslıdır. Ayrıntı `LICENSE` dosyasındadır.
