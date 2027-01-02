export const data = {
  'business-intelligence': {
    'tr-TR': {
      story: 'A ve B adında iki şubeniz var. Şubelerin ocak ve şubat aylarındaki satışlarına bakıyorsunuz.',
      options: ['Ocak, A şubesi', 'Ocak, B şubesi', 'Şubat, A şubesi', 'Şubat, B şubesi'],
      results: [
        'A şubesi ocak ayında 1.200 € tutarında satış yaptı.',
        'B şubesi ocak ayında 900 € tutarında satış yaptı.',
        'A şubesi şubat ayında 1.700 € tutarında satış yaptı.',
        'B şubesi şubat ayında 1.350 € tutarında satış yaptı.',
      ],
      why: 'Aynı şubenin iki ayını karşılaştırırsanız satışın arttığını görürsünüz. Bu sayılar artışın nedenini söylemez. Nedeni ayrıca araştırmanız gerekir.',
    },
    'en-GB': {
      story: 'You have two branches, A and B. You are looking at their sales in January and February.',
      options: ['January, branch A', 'January, branch B', 'February, branch A', 'February, branch B'],
      results: [
        'Branch A had sales of €1,200 in January.',
        'Branch B had sales of €900 in January.',
        'Branch A had sales of €1,700 in February.',
        'Branch B had sales of €1,350 in February.',
      ],
      why: 'If you compare the two months for one branch, you see that sales went up. These figures do not tell you why. You need to look into the reason separately.',
    },
    'de-DE': {
      story: 'Sie haben zwei Filialen, A und B. Sie sehen sich den Umsatz im Januar und im Februar an.',
      options: ['Januar, Filiale A', 'Januar, Filiale B', 'Februar, Filiale A', 'Februar, Filiale B'],
      results: [
        'Filiale A hat im Januar 1.200 € Umsatz gemacht.',
        'Filiale B hat im Januar 900 € Umsatz gemacht.',
        'Filiale A hat im Februar 1.700 € Umsatz gemacht.',
        'Filiale B hat im Februar 1.350 € Umsatz gemacht.',
      ],
      why: 'Vergleichen Sie beide Monate einer Filiale, sehen Sie den gestiegenen Umsatz. Den Grund nennen diese Zahlen nicht. Danach müssen Sie gesondert suchen.',
    },
  },
  'product-analytics': {
    'tr-TR': {
      story: 'Ürünlerinizi internette satıyorsunuz. 100 kişi bir ürünün sayfasını açtı. Satın alan kişi önce ürüne, sonra sepete, sonra ödemeye geçiyor. Her adımda bazı kişiler vazgeçiyor.',
      options: ['Ürün adımı', 'Sepet adımı', 'Ödeme adımı'],
      results: [
        '100 kişiden 80’i sepete geçti. Kişilerin %20’si bu adımda ayrıldı.',
        '80 kişiden 40’ı ödemeye geçti. Kişilerin %50’si bu adımda ayrıldı.',
        '40 kişiden 32’si ödemeyi tamamladı. Kişilerin %20’si bu adımda ayrıldı.',
      ],
      why: 'En çok kişinin ayrıldığı adımı bilirseniz işe o adımdan başlarsınız. Sayılar ayrılma nedenini söylemez. Nedeni ayrılan kişilere sormanız gerekir.',
    },
    'en-GB': {
      story: 'You sell your products online. 100 people opened the page of one product. Buyers go from the product to the cart and then to the checkout. At each step, some people give up.',
      options: ['Product step', 'Cart step', 'Checkout step'],
      results: [
        '80 out of 100 people went on to the cart. At this step, 20% of them left.',
        '40 out of 80 people went on to the checkout. At this step, 50% of them left.',
        '32 out of 40 people finished paying. At this step, 20% of them left.',
      ],
      why: 'If you know where most people leave, you know which step to look at first. The figures do not say why people leave. You need to ask the people who left.',
    },
    'de-DE': {
      story: 'Sie verkaufen Ihre Produkte im Internet. 100 Personen haben die Seite eines Produkts geöffnet. Der Kauf führt vom Produkt zum Warenkorb und dann zur Kasse. Bei jedem Schritt brechen manche Personen ab.',
      options: ['Schritt „Produkt“', 'Schritt „Warenkorb“', 'Schritt „Kasse“'],
      results: [
        '80 von 100 Personen gingen weiter zum Warenkorb. Bei diesem Schritt brachen 20 % ab.',
        '40 von 80 Personen gingen weiter zur Kasse. Bei diesem Schritt brachen 50 % ab.',
        '32 von 40 Personen haben bezahlt. Bei diesem Schritt brachen 20 % ab.',
      ],
      why: 'Wissen Sie, wo die meisten abbrechen, prüfen Sie diesen Schritt zuerst. Den Grund nennen die Zahlen nicht. Danach müssen Sie die Personen fragen, die abgebrochen haben.',
    },
  },
  'ai-chatbots': {
    'tr-TR': {
      story: 'Sitenizde müşterilere yazıyla yanıt veren bir yapay zekâ yardımcısı var. Yardımcı, yanıtı sizin yazdığınız kılavuzda arıyor. Kılavuzda çalışma saatleri yazıyor. Hangi ürünün elinizde kaldığı yazmıyor.',
      options: ['Müşteri çalışma saatini soruyor', 'Müşteri kalan ürünü soruyor'],
      results: [
        'Yardımcı yanıtı kılavuzda buldu. Müşteriye 09.00 ile 17.00 arasında açık olduğunuzu söyledi.',
        'Yardımcı yanıtı kılavuzda bulamadı. Müşteriye ekibinize sormasını söyledi.',
      ],
      why: 'Yardımcı bilmediği bir şeyi uydurursa müşteri yanlış bilgi alır. Böyle bir soruyu çalışanınızın yanıtlaması daha güvenlidir.',
    },
    'en-GB': {
      story: 'Your website has an AI assistant that answers customers in writing. It looks for answers in a guide you wrote. The guide gives your opening hours. It does not say which products you have left.',
      options: ['Customer asks about opening hours', 'Customer asks about stock'],
      results: [
        'The assistant found the answer in the guide. It said you are open from 9 am to 5 pm.',
        'The assistant did not find the answer in the guide. It told the customer to ask your team.',
      ],
      why: 'If the assistant makes up an answer, the customer gets wrong information. It is safer for a member of your team to answer such a question.',
    },
    'de-DE': {
      story: 'Auf Ihrer Website antwortet ein KI-Assistent schriftlich auf Fragen. Er sucht die Antworten in einem Handbuch, das Sie geschrieben haben. Im Handbuch stehen Ihre Öffnungszeiten. Dort steht nicht, welche Produkte noch da sind.',
      options: ['Frage nach Öffnungszeiten', 'Frage nach vorrätigen Produkten'],
      results: [
        'Der Assistent fand die Antwort im Handbuch. Er nannte die Öffnungszeit von 9 bis 17 Uhr.',
        'Der Assistent fand im Handbuch keine Antwort. Er empfahl, Ihr Team zu fragen.',
      ],
      why: 'Erfindet der Assistent eine Antwort, bekommt Ihre Kundschaft falsche Auskunft. Sicherer ist es, wenn Ihr Team eine solche Frage beantwortet.',
    },
  },
  'language-models': {
    'tr-TR': {
      story: 'Bir dil modeline mağazanızın kapanış saatini yazdırıyorsunuz. Dil modeli, metin yazan bir yapay zekâ programıdır. Elinizde 2025 yılından A belgesi ve 2026 yılından B belgesi var. İki belgede farklı saatler yazıyor.',
      options: ['A belgesini kullan (2025)', 'B belgesini kullan (2026)'],
      results: [
        'Model, A belgesine baktı. Mağazanın 17.00’de kapandığını yazdı.',
        'Model, B belgesine baktı. Mağazanın 19.00’da kapandığını yazdı.',
      ],
      why: 'Verdiğiniz belge eskiyse model de eski bilgiyi yazar. Bu yüzden metni kullanmadan önce belgenin tarihine bakın.',
    },
    'en-GB': {
      story: 'You ask a language model to write down when your shop closes. A language model is an AI program that writes text. You have document A from 2025 and document B from 2026. They give different hours.',
      options: ['Use document A (2025)', 'Use document B (2026)'],
      results: [
        'The model used document A. It wrote that the shop closes at 5 pm.',
        'The model used document B. It wrote that the shop closes at 7 pm.',
      ],
      why: 'If the document you give is out of date, the model writes out-of-date information. So check the date of the document before you use the text.',
    },
    'de-DE': {
      story: 'Ein Sprachmodell soll aufschreiben, wann Ihr Geschäft schließt. Ein Sprachmodell ist ein KI-Programm, das Texte schreibt. Sie haben Dokument A von 2025 und Dokument B von 2026. Darin stehen verschiedene Uhrzeiten.',
      options: ['Dokument A nutzen (2025)', 'Dokument B nutzen (2026)'],
      results: [
        'Das Modell nutzte Dokument A. Es schrieb, dass das Geschäft um 17 Uhr schließt.',
        'Das Modell nutzte Dokument B. Es schrieb, dass das Geschäft um 19 Uhr schließt.',
      ],
      why: 'Ist Ihr Dokument veraltet, schreibt auch das Modell veraltete Angaben. Prüfen Sie deshalb das Datum des Dokuments, bevor Sie den Text verwenden.',
    },
  },
  'ai-agents': {
    'tr-TR': {
      story: 'Bir yapay zekâ yardımcısına mesaj işi veriyorsunuz. Yardımcının mesaj yazma izni var. Mesaj gönderme izni yok.',
      options: ['Mesaj taslağı isteyin', 'Mesajın gönderilmesini isteyin'],
      results: [
        'Yardımcı mesajın taslağını yazdı. Taslak, henüz gönderilmemiş metindir.',
        'Yardımcının gönderme izni olmadığı için isteğiniz reddedildi. Mesaj gönderilmedi.',
      ],
      why: 'Yazma ve gönderme izinlerini ayırırsanız mesajı önce siz okursunuz. Mesajın gidip gitmeyeceğine de siz karar verirsiniz.',
    },
    'en-GB': {
      story: 'You give an AI assistant a job with messages. The assistant is allowed to write messages. It is not allowed to send them.',
      options: ['Ask for a draft', 'Ask to send the message'],
      results: [
        'The assistant wrote a draft of the message. A draft is a text that has not been sent.',
        'Your request was refused because the assistant is not allowed to send. The message was not sent.',
      ],
      why: 'If you keep writing and sending apart, you read the message first. You also decide whether it goes out.',
    },
    'de-DE': {
      story: 'Ein KI-Assistent soll Ihnen bei Nachrichten helfen. Der Assistent darf Nachrichten schreiben. Er darf sie nicht versenden.',
      options: ['Entwurf anfordern', 'Versand anfordern'],
      results: [
        'Der Assistent hat einen Entwurf geschrieben. Ein Entwurf ist ein Text, der noch nicht versendet wurde.',
        'Ihre Anfrage wurde abgelehnt, weil der Assistent nicht versenden darf. Die Nachricht wurde nicht versendet.',
      ],
      why: 'Trennen Sie Schreiben und Versenden, lesen Sie die Nachricht zuerst selbst. Sie entscheiden auch, ob die Nachricht hinausgeht.',
    },
  },
  'ai-media': {
    'tr-TR': {
      story: 'Yapay zekâ ile kısa bir video hazırlıyorsunuz. Videodaki her sahne 3 saniye sürüyor. Video, art arda gösterilen resimlerden oluşur ve her resme kare denir. Her saniyede 24 kare gösteriliyor (24 fps).',
      options: ['6 saniyelik video', '12 saniyelik video'],
      results: [
        'Videoda 2 sahne olur. Bu video için 144 kare gerekir.',
        'Videoda 4 sahne olur. Bu video için 288 kare gerekir.',
      ],
      why: 'Video uzadıkça hazırlanacak sahne ve kare sayısı artar. Süreyi baştan seçerseniz ne kadar iş çıkacağını bilirsiniz.',
    },
    'en-GB': {
      story: 'You are making a short video with AI. Each scene in the video lasts 3 seconds. A video is made of pictures, and each picture is called a frame. The video shows 24 frames every second (24 fps).',
      options: ['6-second video', '12-second video'],
      results: [
        'The video has 2 scenes. It needs 144 frames.',
        'The video has 4 scenes. It needs 288 frames.',
      ],
      why: 'The longer the video, the more scenes and frames you need to prepare. If you choose the length first, you know how much work to expect.',
    },
    'de-DE': {
      story: 'Sie erstellen mit KI ein kurzes Video. Jede Szene im Video dauert 3 Sekunden. Ein Video besteht aus vielen Bildern, die schnell nacheinander gezeigt werden. In jeder Sekunde werden 24 Bilder gezeigt (24 fps).',
      options: ['Video mit 6 Sekunden', 'Video mit 12 Sekunden'],
      results: [
        'Das Video hat 2 Szenen. Dafür sind 144 Bilder nötig.',
        'Das Video hat 4 Szenen. Dafür sind 288 Bilder nötig.',
      ],
      why: 'Je länger das Video ist, desto mehr Szenen und Bilder brauchen Sie. Legen Sie die Länge zuerst fest, kennen Sie den Aufwand.',
    },
  },
  'model-operations': {
    'tr-TR': {
      story: 'A ve B adında iki yapay zekâ modelini deniyorsunuz. Model, sorulara yanıt veren bir programdır. İki modele de aynı 10 soruyu sordunuz. Süreyi milisaniye (ms), yani saniyenin binde biri ile ölçtünüz.',
      options: ['A modelinin sonucu', 'B modelinin sonucu'],
      results: [
        'A modeli 10 sorunun 8’ini doğru yanıtladı. Yanıt süresi 250 milisaniye oldu.',
        'B modeli 10 sorunun 9’unu doğru yanıtladı. Yanıt süresi 480 milisaniye oldu.',
      ],
      why: 'Daha çok doğru yanıt veren model daha yavaş olabilir. Hızın mı doğruluğun mu daha önemli olduğuna siz karar verirsiniz. Karar vermeden önce modelleri daha çok soruyla deneyin.',
    },
    'en-GB': {
      story: 'You are testing two AI models, A and B. A model is a program that answers questions. You asked both models the same 10 questions. You measured the time in milliseconds (ms), which are thousandths of a second.',
      options: ['Result of model A', 'Result of model B'],
      results: [
        'Model A answered 8 of the 10 questions correctly. The response time was 250 milliseconds.',
        'Model B answered 9 of the 10 questions correctly. The response time was 480 milliseconds.',
      ],
      why: 'A model that gets more answers right may be slower. You choose by what matters more in your work, speed or accuracy. Test the models with more questions before you decide.',
    },
    'de-DE': {
      story: 'Sie testen zwei KI-Modelle, A und B. Ein Modell ist ein Programm, das Fragen beantwortet. Beide Modelle bekamen dieselben 10 Fragen. Die Dauer wurde in Millisekunden (ms) gemessen, also in Tausendstelsekunden.',
      options: ['Ergebnis von Modell A', 'Ergebnis von Modell B'],
      results: [
        'Modell A hat 8 von 10 Fragen richtig beantwortet. Die Antwort dauerte 250 Millisekunden.',
        'Modell B hat 9 von 10 Fragen richtig beantwortet. Die Antwort dauerte 480 Millisekunden.',
      ],
      why: 'Ein Modell mit mehr richtigen Antworten kann langsamer sein. Sie wählen danach, ob bei Ihnen Tempo oder Genauigkeit wichtiger ist. Testen Sie vor der Entscheidung mit mehr Fragen.',
    },
  },
  'workflow-automation': {
    'tr-TR': {
      story: 'Çalışanlarınız bir şey satın almadan önce onay istiyor. 500 € ve daha düşük tutarlar kendiliğinden onaylanıyor. Daha yüksek tutarlara yönetici karar veriyor.',
      options: ['350 € harcama isteği', '500 € harcama isteği', '700 € harcama isteği'],
      results: [
        '350 € sınırın altında. İstek kendiliğinden onaylandı.',
        '500 € sınırı aşmıyor. İstek kendiliğinden onaylandı.',
        '700 € sınırın üstünde. İstek yöneticinin onayına gitti.',
      ],
      why: 'Küçük harcamalar yöneticiyi beklemez. Yönetici de zamanını büyük harcamalara ayırır. Tam sınırdaki tutara ne olacağını baştan kararlaştırın.',
    },
    'en-GB': {
      story: 'Your employees ask for approval before they buy something. Amounts of €500 or less are approved automatically. A manager decides on higher amounts.',
      options: ['Request to spend €350', 'Request to spend €500', 'Request to spend €700'],
      results: [
        '€350 is below the limit. The request was approved automatically.',
        '€500 does not go over the limit. The request was approved automatically.',
        '€700 is above the limit. The request went to the manager for approval.',
      ],
      why: 'Small purchases do not wait for the manager. The manager has more time for large ones. Agree in advance what happens to an amount exactly at the limit.',
    },
    'de-DE': {
      story: 'In Ihrem Unternehmen braucht jeder Einkauf vorher eine Freigabe. Beträge bis einschließlich 500 € werden automatisch freigegeben. Über höhere Beträge entscheidet die Leitung.',
      options: ['Anfrage über 350 €', 'Anfrage über 500 €', 'Anfrage über 700 €'],
      results: [
        '350 € liegen unter der Grenze. Die Anfrage wurde automatisch freigegeben.',
        '500 € überschreiten die Grenze nicht. Die Anfrage wurde automatisch freigegeben.',
        '700 € liegen über der Grenze. Die Anfrage ging zur Freigabe an die Leitung.',
      ],
      why: 'Kleine Einkäufe warten nicht auf die Leitung. Die Leitung hat mehr Zeit für große Ausgaben. Klären Sie vorab, was bei einem Betrag genau an der Grenze gilt.',
    },
  },
  'text-recognition': {
    'tr-TR': {
      story: 'Bir fişin fotoğrafını çektiniz. Program, fotoğraftaki yazıyı okuyup kayda geçirdi. Fişte toplam 86 € yazıyor. Program bu sayıyı yanlışlıkla 36 € diye okudu.',
      options: ['Toplam henüz düzeltilmedi', 'Toplam düzeltildi'],
      results: [
        'Kayıtta 36 € yazıyor. Fiş ile kayıt arasında 50 € fark var.',
        'Kayıtta artık 86 € yazıyor. Fiş ile kayıt arasında fark kalmadı.',
      ],
      why: 'Yanlış okunan tek bir rakam hesabınızı bozar. Bu yüzden kaydetmeden önce sayıları fişle karşılaştırın.',
    },
    'en-GB': {
      story: 'You took a photo of a receipt. A program read the text in the photo and recorded it. The total on the receipt is €86. The program read it as €36 by mistake.',
      options: ['Total not corrected yet', 'Total corrected'],
      results: [
        'The record says €36. The receipt and the record are €50 apart.',
        'The record now says €86. The receipt and the record match.',
      ],
      why: 'A single misread digit makes your accounts wrong. So compare the figures with the receipt before you save them.',
    },
    'de-DE': {
      story: 'Sie haben einen Kassenbeleg fotografiert. Ein Programm hat den Text auf dem Foto gelesen und eingetragen. Auf dem Beleg steht die Summe 86 €. Das Programm hat versehentlich 36 € gelesen.',
      options: ['Summe noch nicht korrigiert', 'Summe korrigiert'],
      results: [
        'Eingetragen sind 36 €. Beleg und Eintrag weichen um 50 € voneinander ab.',
        'Eingetragen sind jetzt 86 €. Beleg und Eintrag stimmen überein.',
      ],
      why: 'Eine einzige falsch gelesene Ziffer verfälscht Ihre Abrechnung. Vergleichen Sie die Zahlen deshalb vor dem Speichern mit dem Beleg.',
    },
  },
}
