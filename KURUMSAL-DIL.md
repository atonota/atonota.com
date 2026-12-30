# AtonotA kurumsal yazım kılavuzu

AtonotA, İstanbul merkezli bir teknoloji grubudur. Kurumsal yazılım geliştirir, teknoloji araştırmaları yürütür ve bağımsız girişimlere yatırım yapar. Bu üç faaliyet her sayfada aynı paragrafı tekrarlamak için değil, hangi kararı kimin aldığını açıklamak için kullanılır.

## Okur, amaç ve kurumun sesi

| Okur ve sayfa | Önce yanıtlanacak soru | Sonraki adım |
| --- | --- | --- |
| Yönetici, ana sayfa | Grubun geliştirdiği ürünlerle yatırım yaptığı girişimler nasıl ayrılır? | Ürünler veya yatırım yaklaşımı |
| Yatırımcı, sermaye | Şirket hangi faaliyetlerden sorumlu, hangi bilgileri yayımlıyor? | Ürün durumu, künye veya belge talebi |
| Kurucu, yatırım yaklaşımı | Müşteri ihtiyacı, ürün kararı ve sermaye ihtiyacı nasıl bağlantılı? | Girişim başvurusu |
| Teknik ekip, araştırma | Hangi mimari tercih hangi iş sorununa karşılık geliyor? | Kaynak kodu ve ürün belgeleri |
| İş birimi, ürün planı | Bu karar kimleri etkiliyor, ürün hangi aşamada? | Örnek, ilgili ürün ve iletişim |
| Basın, marka | Hangi ad, tanıtım ve görsel kullanılabilir? | İndirme ve izin kapsamı |

Kurumsal anlatıda gerekçeyi bir örnekle sınayın. Müşteriye verilen teslim sözü ile üretim sırasının nasıl ilişkili olduğunu göstermek, “geleceğe yatırım” gibi genel bir vaatten daha açıklayıcıdır. Karar anlatılırken birinci çoğul kişi, şirket kaydı veya basın tanıtımında üçüncü kişi kullanın. Okura doğrudan seslenirken “siz” biçimini koruyun.

Her paragraf tek bir düşünceyi ilerletsin. Kısa bir tespitin ardından gerekçeyi ve sonucunu açıklayın. Aynı yüklemle art arda biten cümleleri sesli okuyun. Yalnız sözcükleri değiştirmek yerine işi yapanı, kararı veya koşulu görünür kılın. Talimatta 10, açıklamada 15 kelimeyi hedefleyin. Sayı bir kalite puanı değildir. Düğme, form ve hata metinlerinde beklenen işlemi açıkça belirtin. Yasal metnin yükümlülüğünü ve kapsamını redaksiyon sırasında değiştirmeyin.

## Terim birliği

| Türkçe | British English | Deutsch |
| --- | --- | --- |
| Kurumsal yazılım | Enterprise software | Unternehmenssoftware |
| Bağımsız girişim | Independent start-up | Unabhängiges Start-up |
| Yatırım yaklaşımı | Investment approach | Investitionsansatz |
| Ürün planı | Planned product | Geplantes Produkt |
| Geliştiriliyor | In development | In Entwicklung |
| Henüz kullanıma açık değil | Not yet available | Noch nicht verfügbar |
| Kimlik doğrulama | Authentication | Authentifizierung |
| Erişim yetkisi | Access right | Zugriffsrecht |

AtonotA, corecore ve idp pass yazımlarını bütün dillerde koruyun. Türkçe ana metindeki karar ve örneği önce netleştirin. İngilizcede doğal bir iş dili, Almancada resmî hitap kullanın. Tarih, miktar, örnek, sorumlu taraf ve ürün durumu üç dilde de eşleşsin. Teknik varsayılan dil Almanca olarak kalır.

## Doğruluk ve yayın

- Ürün ekibinin erişim kaydı `src/product-status.json` dosyasındadır. Kontrol tarihini ancak yeni bir ürün doğrulaması yapıldığında güncelleyin. Kaynak kodunun yayımlanması hizmetin kullanıma açıldığı anlamına gelmez.
- corecore mimarisinde şirket başına ayrı site ve veritabanı öngörülür. Dayanak, corecore deposundaki `docs/contracts.md` ve `docs/security-requirements.md` belgeleridir. Bu mimariyi canlı kullanım veya kesintisiz hizmet güvencesi olarak sunmayın.
- Ürün planları için sekiz alan ve 73 kayıt ürün kataloğundan gelir. Geliştirme durumunu bağımsız girişimlere yapılan yatırımlarla karıştırmayın. Yayımlanmamış fon büyüklüğü, pay oranı, yatırım tarihi, müşteri, getiri veya kurucu geçmişi eklemeyin.
- Örnek bir iş akışında “Altı sandalye istendi. Dördü ayrıldı.” yerine “Depo ekibi siparişin ilk dört sandalyesini ayırdı. Sevkiyat için satış ekibinin onayını bekliyor.” gibi somut bir sıra kurun. Kurgusal örneği müşteri referansı olarak göstermeyin.
- Ürün metni için `summary` iş ihtiyacını, `scenario` örneği, `platform` corecore tasarımının o işe etkisini, `contactTitle` ilgili ekibe sorulacak soruyu taşır. Ortak durum uyarısı sayfalar arasında aynı kalır. İlgili iki bağlantının gerçekten aynı sürece dokunduğunu kontrol edin.
- Yeni içerikte üç dilde başlık, açıklama, bağlantılar, arama önizlemesi, örnekler ve işlem adımlarını birlikte inceleyin. Derleme, içerik ve tarayıcı testlerinden sonra 320 piksel ile masaüstü görünümünü bağımsız olarak denetleyin.

## Okur değerlendirmesi

Aynı tasarımda eski ve yeni metni karşılaştırın. Sıralamayı dönüşümlü verin. On katılımcı için dört kurumsal karar verici, üç girişim kurucusu ve üç teknik yönetici hedefleyin. İlk 15 saniyenin ardından grubun ne yaptığını ve hangi ürünlerin kullanılabildiğini sorun. Beş üzerinden güven puanını, ertesi gün hatırlanan ana mesajı kaydedin. En az sekiz doğru açıklama, sıfır hatalı erişim algısı, güven puanında gerileme olmaması ve beş doğru hatırlama hedeflenir. Bu küçük örneklem yalnız yön gösterir. Katılımcı olmadan sonuç bildirmeyin.
