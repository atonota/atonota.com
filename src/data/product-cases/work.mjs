export const work = {
  'project-management': {
    'tr-TR': {
      story: 'Bir ürünü önce tasarlıyor, sonra kesiyor, sonra teslim ediyorsunuz. Her iş, bir önceki iş bitince başlıyor. Teslim tarihi 16 Nisan. Tasarım geç de bitebilir.',
      options: ['Tasarım zamanında bitti', 'Tasarım 2 gün gecikti', 'Tasarım 4 gün gecikti'],
      results: [
        'Bütün işler zamanında biter. Ürünü 16 Nisan’da teslim edersiniz.',
        'Kesim ve teslim de 2 gün gecikir. Yeni teslim tarihi 18 Nisan olur.',
        'Kesim ve teslim de 4 gün gecikir. Yeni teslim tarihi 20 Nisan olur.',
      ],
      why: 'Gecikmeyi erken görürseniz müşteriye yeni tarihi zamanında söylersiniz. Müşteri de boşuna beklemez.',
    },
    'en-GB': {
      story: 'You design a product, then cut the parts, then deliver it. Each job starts when the one before it is finished. Delivery is due on 16 April. The design may be finished late.',
      options: ['Design finished on time', 'Design 2 days late', 'Design 4 days late'],
      results: [
        'Every job finishes on time. You deliver the product on 16 April.',
        'Cutting and delivery are also 2 days late. The new delivery date is 18 April.',
        'Cutting and delivery are also 4 days late. The new delivery date is 20 April.',
      ],
      why: 'If you see the delay early, you can tell the customer the new date. The customer does not wait for nothing.',
    },
    'de-DE': {
      story: 'Sie entwerfen ein Produkt, schneiden es dann zu und liefern es danach. Jede Arbeit beginnt erst, wenn die vorige fertig ist. Die Lieferung ist für den 16. April geplant. Der Entwurf kann auch später fertig werden.',
      options: ['Entwurf pünktlich fertig', 'Entwurf 2 Tage verspätet', 'Entwurf 4 Tage verspätet'],
      results: [
        'Alle Arbeiten werden pünktlich fertig. Sie liefern das Produkt am 16. April.',
        'Auch Zuschnitt und Lieferung verspäten sich um 2 Tage. Der neue Liefertermin ist der 18. April.',
        'Auch Zuschnitt und Lieferung verspäten sich um 4 Tage. Der neue Liefertermin ist der 20. April.',
      ],
      why: 'Wenn Sie die Verspätung früh sehen, nennen Sie rechtzeitig den neuen Termin. Ihre Kundschaft wartet dann nicht vergeblich.',
    },
  },
  'product-management': {
    'tr-TR': {
      story: 'Kullanıcılar, uygulamanızda görmek istedikleri yenilikler için oy veriyor. Koyu tema önerisi 8 oy aldı. Koyu tema, koyu renkli ekran demektir. 17 numaralı istek de koyu renkli ekran istiyor.',
      options: ['İsteği ayrı bırakın', 'İsteği koyu temaya bağlayın'],
      results: [
        'İstek hiçbir öneriye bağlı değil. Koyu temanın oy sayısı 8 olarak kaldı.',
        'İstek koyu tema önerisine bağlandı. Önerinin oy sayısı 9 oldu.',
      ],
      why: 'Aynı istekleri bir arada sayarsanız neyin daha çok istendiğini görürsünüz. Aynı kişiyi iki kez saymadığınızı da kontrol edin.',
    },
    'en-GB': {
      story: 'People vote for the changes they want to see in your app. The dark mode idea has 8 votes. Dark mode means a screen with dark colours. Request number 17 also asks for a dark screen.',
      options: ['Leave the request separate', 'Link request to dark mode'],
      results: [
        'The request is not linked to any idea. Dark mode still has 8 votes.',
        'The request is now linked to the dark mode idea. The idea now has 9 votes.',
      ],
      why: 'If you count similar requests together, you see what people want most. Also check that you have not counted the same person twice.',
    },
    'de-DE': {
      story: 'Nutzende stimmen ab, welche Neuerungen sie sich in Ihrer App wünschen. Die Idee „Dunkler Modus“ hat 8 Stimmen. Dunkler Modus bedeutet, dass der Bildschirm dunkle Farben zeigt. Auch Anfrage Nummer 17 wünscht sich einen dunklen Bildschirm.',
      options: ['Anfrage einzeln lassen', 'Anfrage mit Idee verknüpfen'],
      results: [
        'Die Anfrage gehört zu keiner Idee. Der dunkle Modus hat weiterhin 8 Stimmen.',
        'Die Anfrage gehört jetzt zur Idee „Dunkler Modus“. Die Idee hat nun 9 Stimmen.',
      ],
      why: 'Wenn Sie gleiche Wünsche zusammen zählen, sehen Sie, was am meisten gewünscht wird. Prüfen Sie auch, dass niemand doppelt gezählt wird.',
    },
  },
  'collaboration': {
    'tr-TR': {
      story: 'Ekibiniz yeni bir işi önce küçük bir grupla denemeye karar verdi. Bu küçük denemeye pilot denir. Katılımcıları çağırmak için bir görev oluşturmanız gerekiyor. Bu iş için düşünülen tarih 12 Haziran.',
      options: ['Görev henüz oluşturulmadı', 'Görev oluşturuldu'],
      results: [
        'Karar var ama görev yok. Katılımcıları kimin çağıracağı belli değil.',
        'Katılımcıları çağırma görevi Can’a verildi. Görevin yanında 12 Haziran tarihi yazıyor.',
      ],
      why: 'Bir karar, işi yapacak kişi belli olunca yürür. Görevde ad ve tarih yazarsa herkes kime soracağını bilir.',
    },
    'en-GB': {
      story: 'Your team has decided to try something new with a small group first. A small trial like this is called a pilot. You need to create a task for inviting the participants. The date planned for this job is 12 June.',
      options: ['Task not created yet', 'Task created'],
      results: [
        'There is a decision but no task. Nobody knows who will invite the participants.',
        'The task of inviting the participants now belongs to Can. The date beside it is 12 June.',
      ],
      why: 'A decision moves forward once it is clear who will do the work. With a name and a date on the task, everyone knows whom to ask.',
    },
    'de-DE': {
      story: 'Ihr Team will etwas Neues zuerst mit einer kleinen Gruppe ausprobieren. So ein kleiner Versuch heißt Pilot. Für das Einladen der Teilnehmenden müssen Sie eine Aufgabe erstellen. Für diese Arbeit ist der 12. Juni vorgesehen.',
      options: ['Aufgabe noch nicht erstellt', 'Aufgabe erstellt'],
      results: [
        'Es gibt einen Beschluss, aber keine Aufgabe. Niemand weiß, wer die Teilnehmenden einlädt.',
        'Can hat jetzt die Aufgabe, die Teilnehmenden einzuladen. Daneben steht der 12. Juni.',
      ],
      why: 'Ein Beschluss kommt voran, wenn klar ist, wer die Arbeit macht. Stehen Name und Datum dabei, wissen alle, wen sie fragen können.',
    },
  },
  'webinars': {
    'tr-TR': {
      story: 'İnternette canlı bir etkinlik düzenliyorsunuz. Bir izleyici 17 numaralı soruyu gönderdi. Soruya sunum sırasında yanıt vermeyi planladınız. İsterseniz soruyu etkinliğin kapanışına bırakabilirsiniz.',
      options: ['Soruyu sunumda yanıtla', 'Soruyu kapanışta yanıtla'],
      results: [
        'Soru sunum bölümünde kaldı. Konuşmacı soruyu saat 11.20’de yanıtlayacak.',
        'Soru kapanış bölümüne taşındı. Konuşmacı soruyu saat 11.45’te yanıtlayacak.',
      ],
      why: 'Saat değişince konuşmacının ve soruyu soran kişinin bunu bilmesi gerekir. Yoksa soru yanıtsız kalabilir.',
    },
    'en-GB': {
      story: 'You are running a live event online. A viewer has sent in question number 17. You planned to answer it during the talk. You can also leave it for the closing part of the event.',
      options: ['Answer during the talk', 'Answer in the closing part'],
      results: [
        'The question stays in the talk. The speaker will answer it at 11:20 am.',
        'The question has moved to the closing part. The speaker will answer it at 11:45 am.',
      ],
      why: 'When the time changes, the speaker and the person who asked need to know. Otherwise the question may go unanswered.',
    },
    'de-DE': {
      story: 'Sie leiten eine Live-Veranstaltung im Internet. Aus dem Publikum kam Frage Nummer 17. Sie wollten die Frage während des Vortrags beantworten lassen. Sie können die Frage auch auf den Abschluss verschieben.',
      options: ['Im Vortrag beantworten', 'Zum Abschluss beantworten'],
      results: [
        'Die Frage bleibt im Vortrag. Sie wird um 11:20 Uhr beantwortet.',
        'Die Frage wurde auf den Abschluss verschoben. Sie wird um 11:45 Uhr beantwortet.',
      ],
      why: 'Ändert sich die Uhrzeit, müssen die vortragende und die fragende Person das wissen. Sonst bleibt die Frage vielleicht ohne Antwort.',
    },
  },
  'business-telephony': {
    'tr-TR': {
      story: 'Müşteriler şirketinizi telefonla arıyor. Destek ekibiniz 09.00 ile 17.00 arasında çalışıyor. Bu saatlerin dışında arayan kişi sesli mesaj bırakabiliyor.',
      options: ['Saat 15.00’te arama', 'Saat 18.30’da arama'],
      results: [
        'Ekip çalışma saatinde. Arama destek ekibine gider.',
        'Çalışma saati bitti. Arama sesli mesaja gider.',
      ],
      why: 'Müşteri akşam aradığında telefon boşuna çalmaz. Ekibinizden birinin de bırakılan mesajları dinlemesi gerekir.',
    },
    'en-GB': {
      story: 'Customers call your company by phone. Your support team works from 9 am to 5 pm. Outside these hours, callers can leave a voice message.',
      options: ['Customer calls at 3 pm', 'Customer calls at 6:30 pm'],
      results: [
        'The team is at work. The call goes to the support team.',
        'The working day is over. The call goes to voicemail.',
      ],
      why: 'When a customer calls in the evening, the phone does not ring for nothing. Someone on your team also needs to listen to the messages.',
    },
    'de-DE': {
      story: 'Kundinnen und Kunden rufen Ihr Unternehmen an. Ihr Support-Team arbeitet von 9 bis 17 Uhr. Außerhalb dieser Zeit kann man eine Sprachnachricht hinterlassen.',
      options: ['Anruf um 15 Uhr', 'Anruf um 18:30 Uhr'],
      results: [
        'Das Team ist im Dienst. Der Anruf geht an das Support-Team.',
        'Die Arbeitszeit ist vorbei. Der Anruf geht an die Mailbox.',
      ],
      why: 'Bei einem Anruf am Abend klingelt das Telefon nicht vergeblich. Jemand aus Ihrem Team muss die Nachrichten aber auch abhören.',
    },
  },
  'employee-intranet': {
    'tr-TR': {
      story: 'Şirketinizin A ve B adında iki şubesi var. Bir toplantı için boş salon arıyorsunuz. A şubesindeki salonun adı Atlas. B şubesindeki salonun adı Luna.',
      options: ['A şubesinde toplantı', 'B şubesinde toplantı'],
      results: [
        'A şubesindeki Atlas salonu saat 11.00’de boş.',
        'B şubesindeki Luna salonu saat 13.30’da boş.',
      ],
      why: 'Salonu ve saati aynı yerde görürseniz dolu bir salona gitmezsiniz. Davete şubenin adını da yazın ki herkes doğru yere gelsin.',
    },
    'en-GB': {
      story: 'Your company has two branches, A and B. You are looking for a free room for a meeting. The room at branch A is called Atlas. The room at branch B is called Luna.',
      options: ['Meeting at branch A', 'Meeting at branch B'],
      results: [
        'The Atlas room at branch A is free at 11 am.',
        'The Luna room at branch B is free at 1:30 pm.',
      ],
      why: 'If you see room and time together, you avoid a room that is taken. Put the branch name in the invitation so everyone comes to the right place.',
    },
    'de-DE': {
      story: 'Ihr Unternehmen hat zwei Filialen, A und B. Sie suchen einen freien Raum für eine Besprechung. Der Raum in Filiale A heißt Atlas. Der Raum in Filiale B heißt Luna.',
      options: ['Besprechung in Filiale A', 'Besprechung in Filiale B'],
      results: [
        'Der Raum Atlas in Filiale A ist um 11 Uhr frei.',
        'Der Raum Luna in Filiale B ist um 13:30 Uhr frei.',
      ],
      why: 'Sehen Sie Raum und Uhrzeit zusammen, stehen Sie nicht vor einem belegten Raum. Nennen Sie in der Einladung auch die Filiale, damit alle richtig ankommen.',
    },
  },
  'shared-documents': {
    'tr-TR': {
      story: 'Ekibinizle aynı belgeyi yazıyorsunuz. Belgede 12 Haziran tarihi yazıyor. Bir ekip arkadaşınız bu tarihi 15 Haziran yapmayı öneriyor. Son kararı siz veriyorsunuz.',
      options: ['Öneri yanıt bekliyor', 'Öneri kabul edildi', 'Öneri reddedildi'],
      results: [
        'Öneri yanıtınızı bekliyor. Son metin henüz belli değil.',
        'Tarih değişti. Son metinde 15 Haziran yazıyor.',
        'Tarih değişmedi. Son metinde 12 Haziran yazıyor.',
      ],
      why: 'Eski tarihi, öneriyi ve son kararı yan yana görürsünüz. Böylece ekipte kimse yanlış tarihe göre iş yapmaz.',
    },
    'en-GB': {
      story: 'You and your team are writing the same document. It gives the date 12 June. A teammate suggests changing it to 15 June. The final decision is yours.',
      options: ['Suggestion still open', 'Suggestion accepted', 'Suggestion rejected'],
      results: [
        'The suggestion is waiting for your answer. The final text is not settled yet.',
        'The date has changed. The final text says 15 June.',
        'The date has not changed. The final text says 12 June.',
      ],
      why: 'You see the old date, the suggestion and the final decision side by side. That way, nobody on the team works to the wrong date.',
    },
    'de-DE': {
      story: 'Sie schreiben mit Ihrem Team am selben Dokument. Darin steht der 12. Juni als Datum. Aus dem Team kommt der Vorschlag, den 15. Juni einzutragen. Die Entscheidung liegt bei Ihnen.',
      options: ['Vorschlag noch offen', 'Vorschlag angenommen', 'Vorschlag abgelehnt'],
      results: [
        'Der Vorschlag wartet auf Ihre Antwort. Der endgültige Text steht noch nicht fest.',
        'Das Datum wurde geändert. Im endgültigen Text steht der 15. Juni.',
        'Das Datum wurde nicht geändert. Im endgültigen Text steht der 12. Juni.',
      ],
      why: 'Sie sehen altes Datum, Vorschlag und Entscheidung nebeneinander. So arbeitet im Team niemand mit dem falschen Datum.',
    },
  },
  'electronic-signatures': {
    'tr-TR': {
      story: 'Bir belgeyi iki kişi bilgisayarda imzalayacak. Bu kişilerin adları Ada ve Can. Ada belgeyi imzaladı. Şimdi sıra Can’da.',
      options: ['Can henüz yanıt vermedi', 'Can düzeltme istedi'],
      results: [
        'Belgede yalnız Ada’nın imzası var. Belge Can’ın imzasını bekliyor.',
        'Can belgeyi imzalamadı ve düzeltme istedi. Belge yeniden taslak oldu, yani metin henüz kesin değil.',
      ],
      why: 'Ada, belgenin düzeltilmeden önceki metnini imzaladı. Metin değişirse Ada’nın yeni metni de görmesi gerekir.',
    },
    'en-GB': {
      story: 'Two people will sign a document on a computer. Their names are Ada and Can. Ada has signed the document. The second signature, from Can, is still missing.',
      options: ['Still waiting for Can', 'Changes requested by Can'],
      results: [
        'Only Ada has signed. The document is waiting for the second signature.',
        'Instead of signing, Can asked for changes. The document is a draft again, so the text is not final.',
      ],
      why: 'Ada signed the text as it was before any changes. If the text changes, Ada needs to see the new version too.',
    },
    'de-DE': {
      story: 'Zwei Personen sollen ein Dokument am Computer unterschreiben. Sie heißen Ada und Can. Ada hat schon unterschrieben. Jetzt ist Can an der Reihe.',
      options: ['Can hat noch nicht geantwortet', 'Can wünscht eine Korrektur'],
      results: [
        'Nur Ada hat unterschrieben. Das Dokument wartet auf die Unterschrift von Can.',
        'Can hat nicht unterschrieben und wünscht eine Korrektur. Das Dokument ist wieder ein Entwurf, also noch nicht endgültig.',
      ],
      why: 'Ada hat den Text vor der Korrektur unterschrieben. Ändert sich der Text, muss Ada auch die neue Fassung sehen.',
    },
  },
  'surveys': {
    'tr-TR': {
      story: 'Müşterilerinize bir soru sordunuz. Müşteriler soruya evet ya da hayır diyor. Şimdiye kadar 10 kişi yanıt verdi. Bu kişilerin 6’sı evet, 4’ü hayır dedi.',
      options: ['Yeni yanıt gelmedi', '1 yeni evet yanıtı', '5 yeni evet yanıtı'],
      results: [
        '10 kişiden 6’sı evet dedi. Evet diyenlerin oranı %60.',
        '11 kişiden 7’si evet dedi. Evet diyenlerin oranı %63,64 oldu.',
        '15 kişiden 11’i evet dedi. Evet diyenlerin oranı %73,33 oldu.',
      ],
      why: 'Oran yükselse bile hayır diyen 4 kişi fikrini değiştirmedi. Bu yüzden orana bakarken kişi sayısına da bakın.',
    },
    'en-GB': {
      story: 'You asked your customers a question. They can answer yes or no. So far, 10 people have answered. Of these, 6 said yes and 4 said no.',
      options: ['No new answers', '1 more yes answer', '5 more yes answers'],
      results: [
        '6 out of 10 people said yes. The share of yes answers is 60%.',
        '7 out of 11 people said yes. The share of yes answers is now 63.64%.',
        '11 out of 15 people said yes. The share of yes answers is now 73.33%.',
      ],
      why: 'Even if the share goes up, the 4 “no” answers have not changed. So look at the number of people as well as the share.',
    },
    'de-DE': {
      story: 'Sie haben Ihrer Kundschaft eine Frage gestellt. Man kann mit Ja oder Nein antworten. Bisher haben 10 Personen geantwortet. Davon sagten 6 Ja und 4 Nein.',
      options: ['Keine neuen Antworten', '1 weitere Ja-Antwort', '5 weitere Ja-Antworten'],
      results: [
        '6 von 10 Personen sagten Ja. Der Anteil der Ja-Antworten ist 60 %.',
        '7 von 11 Personen sagten Ja. Der Anteil der Ja-Antworten ist jetzt 63,64 %.',
        '11 von 15 Personen sagten Ja. Der Anteil der Ja-Antworten ist jetzt 73,33 %.',
      ],
      why: 'Auch wenn der Anteil steigt, haben die 4 Nein-Stimmen ihre Meinung nicht geändert. Achten Sie deshalb auch auf die Zahl der Personen.',
    },
  },
  'digital-adoption': {
    'tr-TR': {
      story: 'Bir çalışan yeni bir programı ilk kez kullanıyor. Ekrandaki rehber çalışana iki adımda yol gösteriyor. Çalışan ilk adımda bir dosya seçiyor. İkinci adımda dosyanın nasıl göründüğüne bakıyor.',
      options: ['Rehber açıldı', 'Rehber duraklatıldı', 'Rehbere devam edildi'],
      results: [
        'Rehber ilk adımı gösteriyor. Çalışana bir dosya seçmesini söylüyor.',
        'Rehber ilk adımda durdu. Ekrandaki ipucu kayboldu.',
        'Rehber ikinci adıma geçti. Çalışana dosyanın nasıl göründüğüne bakmasını söylüyor.',
      ],
      why: 'Çalışan ara verirse hangi adımda kaldığını bilmesi gerekir. Yoksa işe baştan başlayabilir.',
    },
    'en-GB': {
      story: 'An employee is using a new program for the first time. A guide on the screen shows the way in two steps. In the first step, the employee selects a file. In the second step, the employee checks how the file looks.',
      options: ['Guide opened', 'Guide paused', 'Guide resumed'],
      results: [
        'The guide shows the first step. It tells the employee to select a file.',
        'The guide has stopped at the first step. The tip has gone from the screen.',
        'The guide has moved to the second step. It tells the employee to check how the file looks.',
      ],
      why: 'After a break, the employee needs to know which step comes next. Otherwise they may start the whole job again.',
    },
    'de-DE': {
      story: 'Jemand aus Ihrem Team benutzt ein neues Programm zum ersten Mal. Eine Anleitung auf dem Bildschirm führt durch zwei Schritte. Im ersten Schritt wählt die Person eine Datei aus. Im zweiten Schritt prüft die Person, wie die Datei aussieht.',
      options: ['Anleitung geöffnet', 'Anleitung angehalten', 'Anleitung fortgesetzt'],
      results: [
        'Die Anleitung zeigt den ersten Schritt. Sie fordert dazu auf, eine Datei auszuwählen.',
        'Die Anleitung steht beim ersten Schritt still. Der Hinweis ist vom Bildschirm verschwunden.',
        'Die Anleitung ist beim zweiten Schritt. Sie fordert dazu auf, das Aussehen der Datei zu prüfen.',
      ],
      why: 'Nach einer Pause muss die Person wissen, bei welchem Schritt es weitergeht. Sonst beginnt sie die Arbeit vielleicht von vorn.',
    },
  },
}
