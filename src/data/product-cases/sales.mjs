export const sales = {
  'crm': {
    'tr-TR': {
      story: 'Bir müşteri sizden numune, yani deneme ürünü istedi. Ekin müşteriyle 10 Haziran’da görüştü. Talebin takibini Ada’ya devredebilirsiniz.',
      options: ['Talep Ekin’de kalsın', 'Talep Ada’ya geçsin'],
      results: [
        'Talep Ekin’de duruyor. Müşteriyi arayacak bir gün seçilmedi.',
        'Talebe artık Ada bakıyor. Ada müşteriyi 15 Haziran’da arayacak.',
      ],
      why: 'Müşteriyi kimin ve hangi gün arayacağı belli olmalı. Belli değilse talep unutulabilir.',
    },
    'en-GB': {
      story: 'A customer asked you for a sample, a product to try out. Ekin spoke to the customer on 10 June. You can hand the request over to Ada.',
      options: ['Keep it with Ekin', 'Hand it to Ada'],
      results: [
        'The request is still with Ekin. Nobody has chosen a day to call the customer.',
        'Ada now looks after the request. Ada will call the customer on 15 June.',
      ],
      why: 'It should be clear who will call the customer and on which day. If it is not clear, the request may be forgotten.',
    },
    'de-DE': {
      story: 'Ein Kunde möchte ein Muster, also ein Produkt zum Ausprobieren. Ekin hat am 10. Juni mit dem Kunden gesprochen. Sie können die Anfrage an Ada übergeben.',
      options: ['Bei Ekin lassen', 'An Ada übergeben'],
      results: [
        'Die Anfrage liegt noch bei Ekin. Für den Anruf beim Kunden gibt es keinen Termin.',
        'Jetzt kümmert sich Ada um die Anfrage. Ada ruft den Kunden am 15. Juni an.',
      ],
      why: 'Es sollte klar sein, wer den Kunden an welchem Tag anruft. Sonst kann die Anfrage in Vergessenheit geraten.',
    },
  },
  'sales-intelligence': {
    'tr-TR': {
      story: 'Üç müşteriniz var. Adları Ada, Ekin ve Can. Önce kimi arayacağınıza karar vermek için bir liste hazırlıyorsunuz. Yanıt oranı, müşterinin mesajlarınızın ne kadarına yanıt verdiğini gösterir.',
      options: ['Son görüşmeye göre sıralayın', 'Yanıt oranına göre sıralayın'],
      results: [
        'En son Ada ile görüştünüz. Bu yüzden listenin başında Ada var.',
        'En yüksek yanıt oranı %80 ile Can’da. Bu yüzden listenin başında Can var.',
      ],
      why: 'Aynı müşteriler başka bir ölçüyle başka sıraya girer. Önce neden aradığınızı belirleyin. Sonra o amaca uyan sırayı seçin.',
    },
    'en-GB': {
      story: 'You have three customers. Their names are Ada, Ekin and Can. You are making a list to decide who to call first. The reply rate shows how many of your messages a customer answers.',
      options: ['Sort by last contact', 'Sort by reply rate'],
      results: [
        'You spoke to Ada most recently. That is why Ada is at the top of the list.',
        'Can has the highest reply rate, at 80%. That is why Can is at the top.',
      ],
      why: 'The same customers appear in a different order when you sort differently. First decide why you are calling. Then choose the order that suits that purpose.',
    },
    'de-DE': {
      story: 'Sie haben drei Kunden. Sie heißen Ada, Ekin und Can. Mit einer Liste entscheiden Sie, wen Sie zuerst anrufen. Die Antwortquote zeigt, wie viele Ihrer Nachrichten ein Kunde beantwortet.',
      options: ['Nach letztem Kontakt sortieren', 'Nach Antwortquote sortieren'],
      results: [
        'Mit Ada haben Sie zuletzt gesprochen. Deshalb steht Ada oben auf der Liste.',
        'Can hat mit 80 % die höchste Antwortquote. Deshalb steht Can oben auf der Liste.',
      ],
      why: 'Dieselben Kunden stehen je nach Sortierung an anderer Stelle. Klären Sie zuerst, warum Sie anrufen. Wählen Sie dann die passende Reihenfolge.',
    },
  },
  'sales-engagement': {
    'tr-TR': {
      story: 'Ada adlı müşteriye bir e-posta gönderdiniz. Ada yanıt vermezse 14 Haziran’da ikinci bir e-posta göndereceksiniz.',
      options: ['Ada henüz yanıt vermedi', 'Ada 13 Haziran’da yanıt verdi'],
      results: [
        'Şimdilik Ada’nın yanıtını bekliyorsunuz. İkinci e-posta 14 Haziran’da gidecek.',
        'İkinci e-posta iptal edildi. Şimdi Ada için fiyat teklifi hazırlayacaksınız.',
      ],
      why: 'Yanıt vermiş birine hatırlatma göndermek o kişiyi rahatsız edebilir. Siz de gelen isteği gözden kaçırabilirsiniz.',
    },
    'en-GB': {
      story: 'You sent an email to a customer called Ada. If Ada does not reply, you will send a second email on 14 June.',
      options: ['Ada has not replied yet', 'Ada replied on 13 June'],
      results: [
        'For now, you are waiting for Ada to reply. The second email will go out on 14 June.',
        'The second email is cancelled. Your next task is to prepare a price quote for Ada.',
      ],
      why: 'A reminder can annoy someone who has already replied. You might also overlook what they asked for.',
    },
    'de-DE': {
      story: 'Ada gehört zu Ihren Kunden. Sie haben Ada eine E-Mail geschickt. Antwortet Ada nicht, schicken Sie am 14. Juni eine zweite E-Mail.',
      options: ['Noch keine Antwort von Ada', 'Antwort am 13. Juni'],
      results: [
        'Sie warten vorerst auf Adas Antwort. Die zweite E-Mail geht am 14. Juni raus.',
        'Die zweite E-Mail ist abgesagt. Jetzt erstellen Sie ein Preisangebot für Ada.',
      ],
      why: 'Eine Erinnerung kann stören, wenn jemand schon geantwortet hat. Außerdem könnten Sie die Anfrage in der Antwort übersehen.',
    },
  },
  'sales-enablement': {
    'tr-TR': {
      story: 'Bir firmaya ürününüzü anlatacaksınız. Görüşmeye bir belge götüreceksiniz. Firmada herkes aynı bilgiyi aramıyor. Belgeyi, görüşeceğiniz kişiye göre seçiyorsunuz.',
      options: ['Satın alma sorumlusuyla görüşme', 'Mühendisle görüşme'],
      results: [
        'Satın alma sorumlusu maliyeti öğrenmek istiyor. Görüşmeye fiyat tablosunu götürüyorsunuz.',
        'Mühendis, ürünün kendi sistemlerine uyup uymadığını soruyor. Görüşmeye bağlantı şemasını götürüyorsunuz.',
      ],
      why: 'Doğru belge yanınızdaysa soruyu görüşme sırasında yanıtlayabilirsiniz. İki kişi birlikte gelecekse iki belgeyi de hazırlayın.',
    },
    'en-GB': {
      story: 'You are going to present your product to a company. You will take one document to the meeting. Not everyone there needs the same information. You choose the document to suit the person you are meeting.',
      options: ['Meeting with a buyer', 'Meeting with an engineer'],
      results: [
        'The buyer wants to know the cost. You take the price list to the meeting.',
        'The engineer asks whether the product fits their systems. You take the connection diagram to the meeting.',
      ],
      why: 'With the right document at hand, you can answer questions during the meeting. If both people are coming, prepare both documents.',
    },
    'de-DE': {
      story: 'Sie stellen einer Firma Ihr Produkt vor. Zum Gespräch nehmen Sie ein Dokument mit. Nicht alle dort brauchen dieselben Informationen. Sie wählen das Dokument passend zum Gespräch.',
      options: ['Gespräch mit dem Einkauf', 'Gespräch mit der Technik'],
      results: [
        'Der Einkauf möchte die Kosten wissen. Sie nehmen die Preisliste zum Gespräch mit.',
        'Die Technik fragt, ob das Produkt zu ihren Systemen passt. Sie nehmen den Anschlussplan mit.',
      ],
      why: 'Mit dem richtigen Dokument können Sie Fragen gleich im Gespräch beantworten. Kommen beide Seiten, bereiten Sie beide Dokumente vor.',
    },
  },
  'revenue-operations': {
    'tr-TR': {
      story: '3.000 €’luk bir satış üzerinde çalışıyorsunuz. Her ay başka satışlardan da gelir bekliyorsunuz. Bu satış hangi ay biterse 3.000 € o aya yazılır.',
      options: ['Satış 16 Ocak’ta biter', 'Satış 16 Şubat’ta biter', 'Satış 16 Mart’ta biter'],
      results: [
        '3.000 € ocak ayına yazıldı. Ocakta toplam 5.000 € gelir bekliyorsunuz.',
        '3.000 € şubat ayına yazıldı. Şubatta toplam 7.000 € gelir bekliyorsunuz.',
        '3.000 € mart ayına yazıldı. Martta toplam 9.000 € gelir bekliyorsunuz.',
      ],
      why: 'Hangi ay ne kadar gelir beklediğinizi bilirseniz harcamalarınızı ona göre planlarsınız. Satışın günü değişince üç ayın toplamı değişmez. Yalnız paranın yazıldığı ay değişir.',
    },
    'en-GB': {
      story: 'You are working on a sale worth €3,000. You also expect income from other sales every month. The €3,000 counts towards the month in which this sale closes.',
      options: ['Sale closes on 16 January', 'Sale closes on 16 February', 'Sale closes on 16 March'],
      results: [
        'The €3,000 counts towards January. You expect a total income of €5,000 in January.',
        'The €3,000 counts towards February. You expect a total income of €7,000 in February.',
        'The €3,000 counts towards March. You expect a total income of €9,000 in March.',
      ],
      why: 'If you know how much income to expect each month, you can plan your spending. A new closing date does not change the three-month total. It only changes the month that gets the money.',
    },
    'de-DE': {
      story: 'Sie arbeiten an einem Verkauf über 3.000 €. Jeden Monat erwarten Sie auch Einnahmen aus anderen Verkäufen. Die 3.000 € zählen zu dem Monat, in dem dieser Verkauf abgeschlossen wird.',
      options: ['Abschluss am 16. Januar', 'Abschluss am 16. Februar', 'Abschluss am 16. März'],
      results: [
        'Die 3.000 € zählen zum Januar. Im Januar erwarten Sie insgesamt 5.000 € Einnahmen.',
        'Die 3.000 € zählen zum Februar. Im Februar erwarten Sie insgesamt 7.000 € Einnahmen.',
        'Die 3.000 € zählen zum März. Im März erwarten Sie insgesamt 9.000 € Einnahmen.',
      ],
      why: 'Kennen Sie die erwarteten Einnahmen pro Monat, können Sie Ihre Ausgaben danach planen. Ein anderer Abschlusstag ändert die Summe der drei Monate nicht. Nur der Monat ändert sich.',
    },
  },
  'contract-management': {
    'tr-TR': {
      story: 'Sözleşmeye göre ürünü müşteriye 10 gün içinde teslim edeceksiniz. Süre 1 Haziran’da başladı. Son teslim günü 11 Haziran. Bu süreyi uzatabilirsiniz.',
      options: ['Süreyi 10 günde bırakın', 'Süreyi 15 güne çıkarın', 'Süreyi 20 güne çıkarın'],
      results: [
        'Teslim süresi değişmedi. Son teslim günü yine 11 Haziran.',
        'Teslim süresi 15 gün oldu. Yeni son teslim günü 16 Haziran.',
        'Teslim süresi 20 gün oldu. Yeni son teslim günü 21 Haziran.',
      ],
      why: 'Sözleşmedeki süre değişince son teslim günü de değişir. Yeni günü ekibinize söylerseniz ekip işini ona göre planlar.',
    },
    'en-GB': {
      story: 'Under the contract, you must deliver the product to a customer within 10 days. The term started on 1 June. Delivery is due on 11 June. You can extend this term.',
      options: ['Keep it at 10 days', 'Extend to 15 days', 'Extend to 20 days'],
      results: [
        'The delivery term has not changed. Delivery is still due on 11 June.',
        'The delivery term is now 15 days. Delivery is now due on 16 June.',
        'The delivery term is now 20 days. Delivery is now due on 21 June.',
      ],
      why: 'When the term in the contract changes, the due date changes too. Tell your team the new date so they can plan their work.',
    },
    'de-DE': {
      story: 'Laut Vertrag müssen Sie einem Kunden das Produkt innerhalb von 10 Tagen liefern. Die Frist begann am 1. Juni. Der letzte Liefertag ist der 11. Juni. Sie können diese Frist verlängern.',
      options: ['Bei 10 Tagen bleiben', 'Auf 15 Tage verlängern', 'Auf 20 Tage verlängern'],
      results: [
        'Die Lieferfrist ist gleich geblieben. Der letzte Liefertag ist weiterhin der 11. Juni.',
        'Die Lieferfrist beträgt jetzt 15 Tage. Der letzte Liefertag ist jetzt der 16. Juni.',
        'Die Lieferfrist beträgt jetzt 20 Tage. Der letzte Liefertag ist jetzt der 21. Juni.',
      ],
      why: 'Ändert sich die Frist im Vertrag, ändert sich auch der letzte Liefertag. Nennen Sie Ihrem Team den neuen Tag, damit es danach planen kann.',
    },
  },
  'marketing-automation': {
    'tr-TR': {
      story: 'Bir etkinlik düzenlediniz. Etkinlikten sonra davetlilere e-posta göndermek istiyorsunuz. Yalnız izin veren kişilere e-posta gönderiyorsunuz. E-postanın içeriği, davetlinin etkinliğe katılıp katılmadığına da bağlı.',
      options: ['Davetli katıldı, izin vermedi', 'Davetli katıldı, izin verdi', 'Davetli katılmadı, izin verdi'],
      results: [
        'Davetli e-posta izni vermedi. Bu kişiye e-posta gitmiyor.',
        'Davetli etkinliğe geldi ve izin verdi. Bu kişiye teşekkür e-postası gidiyor.',
        'Davetli etkinliğe gelmedi ama izin verdi. Bu kişiye etkinlik kaydının bağlantısı gidiyor.',
      ],
      why: 'İzin, e-posta gönderip göndermeyeceğinizi belirler. Katılım ise ne yazacağınızı belirler. İkisini ayrı ayrı kontrol edin.',
    },
    'en-GB': {
      story: 'You held an event. Afterwards, you want to email the people you invited. You only email people who have given their consent. What you write also depends on whether the person attended.',
      options: ['Attended, no consent', 'Attended, gave consent', 'Absent, gave consent'],
      results: [
        'The guest did not agree to emails. This person gets no email.',
        'The guest came to the event and gave consent. This person gets a thank-you email.',
        'The guest missed the event but gave consent. This person gets a link to the recording.',
      ],
      why: 'Consent decides whether you send an email. Attendance decides what you write. Check the two separately.',
    },
    'de-DE': {
      story: 'Sie haben eine Veranstaltung organisiert. Danach möchten Sie den eingeladenen Personen eine E-Mail schicken. Sie schreiben nur Personen an, die eingewilligt haben. Was Sie schreiben, hängt auch von der Teilnahme ab.',
      options: ['Teilgenommen, keine Einwilligung', 'Teilgenommen, mit Einwilligung', 'Abwesend, mit Einwilligung'],
      results: [
        'Die Person hat nicht in E-Mails eingewilligt. Sie bekommt keine E-Mail.',
        'Die Person war da und hat eingewilligt. Sie bekommt eine E-Mail mit einem Dank.',
        'Die Person war nicht da, hat aber eingewilligt. Sie bekommt einen Link zur Aufnahme.',
      ],
      why: 'Die Einwilligung entscheidet, ob Sie eine E-Mail schicken. Die Teilnahme entscheidet, was Sie schreiben. Prüfen Sie beides getrennt.',
    },
  },
  'digital-advertising': {
    'tr-TR': {
      story: 'Üç ayrı yerde reklam verdiniz. Her reklam için 600 € harcadınız. Reklamı gören bazı kişiler size başvurdu. Şimdi üç reklamın sonucunu karşılaştırıyorsunuz.',
      options: ['Arama sonuçlarındaki reklam', 'Sosyal medya reklamı', 'Video reklamı'],
      results: [
        'Bu reklamdan 20 başvuru geldi. Bir başvuru size 30 €’ya mal oldu.',
        'Bu reklamdan 30 başvuru geldi. Bir başvuru size 20 €’ya mal oldu.',
        'Bu reklamdan 12 başvuru geldi. Bir başvuru size 50 €’ya mal oldu.',
      ],
      why: 'Bir başvurunun maliyetini bilirseniz reklamları karşılaştırabilirsiniz. Ama her başvuru satışla bitmez. Karar vermeden önce satış sayısına da bakın.',
    },
    'en-GB': {
      story: 'You advertised in three different places. You spent €600 on each advert. Some of the people who saw the adverts contacted you. Now you are comparing the results of the three adverts.',
      options: ['Advert in search results', 'Social media advert', 'Video advert'],
      results: [
        'This advert brought 20 enquiries. Each enquiry cost you €30.',
        'This advert brought 30 enquiries. Each enquiry cost you €20.',
        'This advert brought 12 enquiries. Each enquiry cost you €50.',
      ],
      why: 'If you know what one enquiry costs, you can compare the adverts. But not every enquiry ends in a sale. Look at the number of sales too before you decide.',
    },
    'de-DE': {
      story: 'Sie haben an drei verschiedenen Stellen geworben. Für jede Anzeige haben Sie 600 € ausgegeben. Einige Personen haben die Werbung gesehen und bei Ihnen angefragt. Jetzt vergleichen Sie die Ergebnisse der drei Anzeigen.',
      options: ['Anzeige in Suchergebnissen', 'Anzeige in sozialen Medien', 'Anzeige als Video'],
      results: [
        'Über diese Anzeige kamen 20 Anfragen. Eine Anfrage hat Sie 30 € gekostet.',
        'Über diese Anzeige kamen 30 Anfragen. Eine Anfrage hat Sie 20 € gekostet.',
        'Über diese Anzeige kamen 12 Anfragen. Eine Anfrage hat Sie 50 € gekostet.',
      ],
      why: 'Wenn Sie die Kosten einer Anfrage kennen, können Sie die Anzeigen vergleichen. Aber nicht jede Anfrage führt zu einem Verkauf. Sehen Sie sich vor der Entscheidung auch die Verkäufe an.',
    },
  },
  'email-marketing': {
    'tr-TR': {
      story: 'Luma adlı firma cuma günü bir tasarım atölyesi, yani uygulamalı bir ders düzenliyor. Siz davetlilere bir davet ve bir hatırlatma e-postası hazırlıyorsunuz. Davetli önce e-postanın konusunu ve altındaki kısa yazıyı görür.',
      options: ['İlk davet', 'Bir gün önceki hatırlatma'],
      results: [
        'Hazır metnin konusu “Atölye daveti”. Kısa yazı, buluşmanın cuma günü olduğunu söylüyor.',
        'Hazır metnin konusu, atölyenin yarın olduğunu söylüyor. Kısa yazı, başlangıç saatini 10.00 olarak veriyor. Görseli anlatan açıklama ise boş.',
      ],
      why: 'Davetli, e-postayı açıp açmamaya bu iki yazıya bakarak karar verebilir. Uzun bir konu telefonda yarım görünebilir. Bu yüzden önemli bilgiyi başa yazın.',
    },
    'en-GB': {
      story: 'A company called Luma is holding a design workshop, a hands-on class, on Friday. You are preparing an invitation email and a reminder email for the guests. Guests first see the subject and the short text below it.',
      options: ['First invitation', 'Reminder the day before'],
      results: [
        'The sample subject is “Workshop invitation”. The short text says the meeting is on Friday.',
        'The sample subject says the workshop is tomorrow. The short text gives the start time as 10 am. The text that describes the image is empty.',
      ],
      why: 'Guests may use these two texts to decide whether to open the email. A long subject may be cut off on a phone. So put the important information first.',
    },
    'de-DE': {
      story: 'Die Firma Luma veranstaltet am Freitag einen Designworkshop, also einen Kurs zum Mitmachen. Sie bereiten für die Gäste eine Einladung und eine Erinnerung per E-Mail vor. Die Gäste sehen zuerst den Betreff und den kurzen Text darunter.',
      options: ['Erste Einladung', 'Erinnerung am Vortag'],
      results: [
        'Der Betreff im Beispieltext lautet „Workshop-Einladung“. Der kurze Text nennt den Freitag als Termin.',
        'Der Betreff im Beispieltext sagt, dass der Workshop morgen ist. Der kurze Text nennt 10 Uhr als Beginn. Die Beschreibung des Bildes ist leer.',
      ],
      why: 'Anhand dieser zwei Texte entscheiden Gäste vielleicht, ob sie die E-Mail öffnen. Ein langer Betreff kann auf dem Handy abgeschnitten sein. Schreiben Sie das Wichtige deshalb an den Anfang.',
    },
  },
  'social-media': {
    'tr-TR': {
      story: 'Sosyal medyadan üç mesaj aldınız. 41 ve 42 numaralı mesajlar aynı kargo sorununu anlatıyor. 50 numaralı mesajın konusu başka. Her mesaj için ayrı bir iş kaydı açıldı.',
      options: ['Kayıtları ayrı tutun', 'Kargo kayıtlarını birleştirin'],
      results: [
        'Üç ayrı kayıt var. Kayıtlar bir ekibe verilmeyi bekliyor.',
        'Artık iki kayıt var. Kargo kaydına lojistik ekibi, diğerine destek ekibi bakıyor.',
      ],
      why: 'Mesajlar tek kayıttaysa aynı sorunu iki kez araştırmazsınız. Ama yanıt bekleyen müşterilerin sayısı azalmaz. Her müşteriye ayrı yanıt verin.',
    },
    'en-GB': {
      story: 'You received three messages on social media. Messages 41 and 42 describe the same delivery problem. Message 50 is about something else. Each message has its own ticket, a record of work to do.',
      options: ['Keep all tickets separate', 'Merge the delivery tickets'],
      results: [
        'There are three separate tickets. They are waiting to be given to a team.',
        'There are now two tickets. Logistics handles the delivery ticket, and support handles the other one.',
      ],
      why: 'With one ticket, you do not look into the same problem twice. But the number of customers waiting for a reply stays the same. Reply to each customer separately.',
    },
    'de-DE': {
      story: 'Sie haben über soziale Medien drei Nachrichten bekommen. Die Nachrichten 41 und 42 beschreiben dasselbe Versandproblem. In Nachricht 50 geht es um etwas anderes. Für jede Nachricht gibt es ein Ticket, also einen eigenen Arbeitseintrag.',
      options: ['Tickets getrennt lassen', 'Versandtickets zusammenfassen'],
      results: [
        'Es gibt drei einzelne Tickets. Sie warten noch auf ein zuständiges Team.',
        'Es gibt jetzt zwei Tickets. Die Logistik bearbeitet das Versandticket, der Support das andere.',
      ],
      why: 'Mit einem gemeinsamen Ticket untersuchen Sie dasselbe Problem nicht zweimal. Es warten aber weiterhin gleich viele Kunden auf Antwort. Antworten Sie jedem Kunden einzeln.',
    },
  },
  'local-seo': {
    'tr-TR': {
      story: 'İki şubeniz var. Şubelerin çalışma saatleri hem sitenizde hem internetteki haritada yazıyor. Müşteri bu iki yerden birine bakıp yola çıkıyor. Bu yüzden iki yerdeki saatleri karşılaştırıyorsunuz.',
      options: ['Merkez şubesinin saatleri', 'Liman şubesinin saatleri'],
      results: [
        'Site de harita da 09.00 ile 18.00 arasını gösteriyor. İki yerdeki saatler aynı.',
        'Kapanış saati sitede 19.00, haritada 17.00. Harita kapanışı iki saat erken gösteriyor.',
      ],
      why: 'Yanlış saati gören müşteri kapalı bir şubeye gelebilir. Önce şubeye doğru saati sorun. Sonra yanlış bilgiyi düzeltin.',
    },
    'en-GB': {
      story: 'You have two branches. Their opening hours appear on your website and on an online map. Customers check one of the two before they set off. So you are comparing the hours in both places.',
      options: ['Central branch hours', 'Harbour branch hours'],
      results: [
        'The website and the map both show 9 am to 6 pm. The hours match.',
        'Closing time is 7 pm on the website and 5 pm on the map. The map shows a closing time two hours earlier.',
      ],
      why: 'A customer who sees the wrong hours may arrive at a closed branch. First ask the branch for the right hours. Then correct the wrong entry.',
    },
    'de-DE': {
      story: 'Sie haben zwei Filialen. Die Öffnungszeiten stehen auf Ihrer Website und auf einer Karte im Internet. Kunden sehen an einer der beiden Stellen nach und machen sich auf den Weg. Deshalb vergleichen Sie die Zeiten an beiden Stellen.',
      options: ['Zeiten der Filiale Zentrale', 'Zeiten der Filiale Hafen'],
      results: [
        'Website und Karte zeigen beide 9 bis 18 Uhr. Die Zeiten stimmen überein.',
        'Die Filiale schließt laut Website um 19 Uhr, laut Karte um 17 Uhr. Die Karte nennt eine zwei Stunden frühere Schließzeit.',
      ],
      why: 'Wer falsche Zeiten sieht, steht vielleicht vor einer geschlossenen Filiale. Fragen Sie zuerst die Filiale nach den richtigen Zeiten. Korrigieren Sie dann den falschen Eintrag.',
    },
  },
  'partner-marketing': {
    'tr-TR': {
      story: 'İş ortağınız Luma size bir müşteri gönderdi. Bu yönlendirmenin kayıt numarası R-41. Aynı müşteriyle bir satış görüşmesi yürütüyorsunuz. Satış görüşmesinin kayıt numarası F-18.',
      options: ['Kayıtları ayrı tutun', 'Kayıtları birbirine bağlayın'],
      results: [
        'R-41 kaydı hiçbir satış görüşmesine bağlı değil. Müşteriyi kimin gönderdiği de kayıtta görünmüyor.',
        'R-41 kaydı artık F-18 numaralı satış görüşmesine bağlı. Müşteriyi Luma’nın gönderdiği kayıtta görünüyor.',
      ],
      why: 'Böylece hangi iş ortağının hangi satışa yardım ettiğini görürsünüz. Ama bu bağlantı, satışın tamamlandığını göstermez. Satışın sonucunu ayrıca kontrol edin.',
    },
    'en-GB': {
      story: 'Your business partner Luma sent you a customer. The record number of this referral is R-41. You are discussing a sale with the same customer. The record number of the sale is F-18.',
      options: ['Keep the records separate', 'Link the two records'],
      results: [
        'Record R-41 is not linked to any sale. It also does not show who sent the customer.',
        'Record R-41 is now linked to possible sale F-18. It shows that Luma sent the customer.',
      ],
      why: 'This lets you see which partner helped with which sale. But the link does not mean the sale is complete. Check the outcome of the sale separately.',
    },
    'de-DE': {
      story: 'Ihr Geschäftspartner Luma hat Ihnen einen Kunden vermittelt. Diese Empfehlung hat die Nummer R-41. Mit demselben Kunden sprechen Sie über einen Verkauf. Der mögliche Verkauf hat die Nummer F-18.',
      options: ['Einträge getrennt lassen', 'Einträge miteinander verbinden'],
      results: [
        'Der Eintrag R-41 ist mit keinem Verkauf verbunden. Er zeigt auch nicht, wer den Kunden vermittelt hat.',
        'Der Eintrag R-41 ist jetzt mit dem möglichen Verkauf F-18 verbunden. Er zeigt, dass Luma den Kunden vermittelt hat.',
      ],
      why: 'So sehen Sie, welcher Partner bei welchem Verkauf geholfen hat. Die Verbindung bedeutet aber nicht, dass der Verkauf abgeschlossen ist. Prüfen Sie das Ergebnis gesondert.',
    },
  },
  'customer-data': {
    'tr-TR': {
      story: 'Bir müşteri sitenizdeki forma adını “Ada” diye yazdı. Mağaza kaydında ise “Ada S.” yazıyor. Siz bu müşteri için tek bir profil, yani ortak bir müşteri kaydı tutuyorsunuz. Profilde yalnız bir ad yazabilir.',
      options: ['Formdaki adı kullanın', 'Mağaza kaydındaki adı kullanın'],
      results: [
        'Ad formdan alındı. Müşterinin profilinde “Ada” yazıyor.',
        'Ad mağaza kaydından alındı. Müşterinin profilinde “Ada S.” yazıyor.',
      ],
      why: 'Benzer adlar iki ayrı kişiye ait olabilir. Kayıtları birleştirmeden önce telefon numarası gibi ikinci bir bilgiyi karşılaştırın.',
    },
    'en-GB': {
      story: 'A customer entered the name “Ada” in the form on your website. The store record says “Ada S.” instead. You keep one profile, a shared customer record, for this customer. The profile can show only one name.',
      options: ['Use the form entry', 'Use the store entry'],
      results: [
        'The name comes from the form. The customer’s profile says “Ada”.',
        'The name comes from the store record. The customer’s profile says “Ada S.” now.',
      ],
      why: 'Similar names can belong to two different people. Before you combine records, compare a second detail, such as the phone number.',
    },
    'de-DE': {
      story: 'Im Formular auf Ihrer Website steht der Kundenname „Ada“. Im Shop steht dagegen „Ada S.“ als Name. Sie führen dafür ein einziges Profil, also einen gemeinsamen Kundeneintrag. Im Profil kann nur ein Name stehen.',
      options: ['Namen aus Formular übernehmen', 'Namen aus Shop übernehmen'],
      results: [
        'Der Name stammt aus dem Formular. Im Kundenprofil steht „Ada“.',
        'Der Name stammt aus dem Shop. Im Kundenprofil steht jetzt „Ada S.“ als Name.',
      ],
      why: 'Ähnliche Namen können zu zwei verschiedenen Personen gehören. Vergleichen Sie vor dem Zusammenführen eine zweite Angabe, etwa die Telefonnummer.',
    },
  },
  'online-reputation': {
    'tr-TR': {
      story: 'Beş müşteri işletmenize internette yorum yazdı. Her müşteri farklı bir puan verdi. En düşük puan 1 yıldız, en yüksek puan 5 yıldız. Yorumları belirli bir puana kadar listeleyebilirsiniz.',
      options: ['5 yıldıza kadar gösterin', '3 yıldıza kadar gösterin', '2 yıldıza kadar gösterin'],
      results: [
        'Beş yorumun hepsini görüyorsunuz.',
        'Beş yorumdan üçünü görüyorsunuz. En yüksek puanlı iki yorum listede görünmüyor.',
        'Beş yorumdan ikisini görüyorsunuz. Listede yalnız 1 ve 2 yıldızlı yorumlar var.',
      ],
      why: 'Düşük puanlı yorumları okumak, sorunları bulmanıza yardım eder. Ama bu yorumlar bütün müşterilerin görüşünü göstermez. Genel durumu görmek için bütün yorumlara bakın.',
    },
    'en-GB': {
      story: 'Five customers reviewed your business online. Each customer gave a different rating. The lowest rating is 1 star and the highest is 5 stars. You can list the reviews up to a certain rating.',
      options: ['Show up to 5 stars', 'Show up to 3 stars', 'Show up to 2 stars'],
      results: [
        'You see all five reviews.',
        'You see three of the five reviews. The two reviews with the highest ratings are not listed.',
        'You see two of the five reviews. Only the reviews with 1 and 2 stars are listed.',
      ],
      why: 'Reading reviews with low ratings helps you find problems. But they do not show what all your customers think. Look at all the reviews to see the full picture.',
    },
    'de-DE': {
      story: 'Fünf Kunden haben Ihr Unternehmen im Internet bewertet. Jeder Kunde hat eine andere Bewertung gegeben. Die niedrigste Bewertung ist 1 Stern, die höchste sind 5 Sterne. Sie können die Bewertungen bis zu einer bestimmten Sternzahl auflisten.',
      options: ['Bis 5 Sterne anzeigen', 'Bis 3 Sterne anzeigen', 'Bis 2 Sterne anzeigen'],
      results: [
        'Sie sehen alle fünf Bewertungen.',
        'Sie sehen drei der fünf Bewertungen. Die zwei besten Bewertungen stehen nicht in der Liste.',
        'Sie sehen zwei der fünf Bewertungen. In der Liste stehen nur Bewertungen mit 1 und 2 Sternen.',
      ],
      why: 'Niedrige Bewertungen helfen Ihnen, Probleme zu finden. Sie zeigen aber nicht die Meinung aller Kunden. Für das Gesamtbild sehen Sie sich alle Bewertungen an.',
    },
  },
  'help-desk': {
    'tr-TR': {
      story: 'Bir müşteri sizden yardım istedi. Bu isteğin numarası 25. İsteğin konusunu siz seçiyorsunuz. İstek, seçtiğiniz konuya bakan ekibe gidiyor.',
      options: ['Konuyu boş bırakın', 'Teslimat konusunu seçin', 'İade konusunu seçin'],
      results: [
        '25 numaralı istek bekliyor. İstek henüz hiçbir ekibe gitmedi.',
        'İsteğin konusu teslimat oldu. 25 numaralı istek lojistik ekibine, yani taşıma işlerine bakan ekibe gitti.',
        'İsteğin konusu iade oldu. 25 numaralı istek satış sonrası ekibine gitti.',
      ],
      why: 'Konu yanlışsa istek yanlış ekibe gider. Müşteri de daha uzun bekleyebilir. Konuyu sonradan değiştirirseniz istek yeni ekibe geçer. Önceki yazışma aynı kayıtta kalır.',
    },
    'en-GB': {
      story: 'A customer asked you for help. This request has the number 25. You choose the topic of the request. The request then goes to the team for that topic.',
      options: ['Leave the topic empty', 'Set topic to delivery', 'Set topic to return'],
      results: [
        'Request 25 is waiting. It has not gone to any team yet.',
        'The topic is now a delivery. Request 25 has gone to logistics, the team that handles transport.',
        'The topic is now a return. Request 25 has gone to the after-sales team.',
      ],
      why: 'With the wrong topic, the request goes to the wrong team. The customer may also wait longer. If you change the topic later, the request moves to the new team. The earlier messages stay in the same record.',
    },
    'de-DE': {
      story: 'Ein Kunde hat Sie um Hilfe gebeten. Diese Anfrage hat die Nummer 25. Sie wählen das Thema der Anfrage. Danach geht die Anfrage an das Team für dieses Thema.',
      options: ['Thema offen lassen', 'Thema Lieferung wählen', 'Thema Rückgabe wählen'],
      results: [
        'Die Anfrage 25 wartet. Sie ist noch bei keinem Team.',
        'Das Thema ist jetzt Lieferung. Die Anfrage 25 ging an die Logistik, also das Team für Transporte.',
        'Das Thema ist jetzt Rückgabe. Die Anfrage 25 ging an den Kundendienst.',
      ],
      why: 'Bei falschem Thema landet die Anfrage beim falschen Team. Der Kunde wartet dann vielleicht länger. Ändern Sie das Thema später, geht die Anfrage an das neue Team. Die bisherigen Nachrichten bleiben im selben Eintrag.',
    },
  },
  'live-chat': {
    'tr-TR': {
      story: 'Bir müşteri sitenizdeki sohbete “Kargom nerede?” yazdı. Sohbette ilk yanıtı otomatik bir asistan veriyor. Ada ise ekibinizde müşterilere yanıt veren bir çalışan. Sohbeti Ada’ya aktarabilirsiniz.',
      options: ['Sohbeti asistanda bırakın', 'Sohbeti Ada’ya aktar'],
      results: [
        'Müşteriye otomatik asistan yanıt verdi. Asistan sipariş numarasını sordu.',
        'Müşteriye artık Ada yanıt veriyor. Ada gönderiyi kontrol ettiğini yazdı.',
      ],
      why: 'Müşterinin sorusu da Ada’ya ulaşırsa müşteri aynı soruyu yeniden yazmak zorunda kalmaz. Sipariş numarasının Ada’ya ulaşıp ulaşmadığını ayrıca kontrol edin.',
    },
    'en-GB': {
      story: 'A customer wrote “Where is my order?” in the chat on your website. An automatic assistant gives the first reply. Ada works in your team and answers customers. You can hand the chat over to Ada.',
      options: ['Leave it with the assistant', 'Hand it over to Ada'],
      results: [
        'The automatic assistant replied to the customer. It asked for the order number.',
        'Ada now replies to the customer. Ada wrote that the shipment is being checked.',
      ],
      why: 'If the question reaches Ada too, the customer does not have to type it again. Check separately whether the order number has reached Ada.',
    },
    'de-DE': {
      story: 'Ein Kunde hat im Chat auf Ihrer Website „Wo ist mein Paket?“ geschrieben. Die erste Antwort gibt ein automatischer Assistent. Ada arbeitet in Ihrem Team und antwortet Kunden. Sie können den Chat an Ada übergeben.',
      options: ['Chat beim Assistenten lassen', 'Chat an Ada übergeben'],
      results: [
        'Der automatische Assistent hat dem Kunden geantwortet. Er hat nach der Bestellnummer gefragt.',
        'Jetzt antwortet Ada dem Kunden. Ada schrieb, dass die Prüfung des Versands läuft.',
      ],
      why: 'Kommt auch die Frage bei Ada an, muss der Kunde sie nicht noch einmal schreiben. Prüfen Sie gesondert, ob Ada die Bestellnummer hat.',
    },
  },
  'customer-success': {
    'tr-TR': {
      story: 'Yeni bir müşteri ürününüzü kullanmaya hazırlanıyor. Hazırlık 3 adımdan oluşuyor. Müşteri ilk 2 adımı bitirdi. Son adımda Ada’yı kendi ekibine ekleyecek.',
      options: ['Ada henüz ekipte değil', 'Ada artık ekipte'],
      results: [
        '3 adımdan 2 tanesi bitti. Müşterinin ekibine bir üye daha eklemesi gerekiyor.',
        '3 adımın hepsi bitti. Sırada müşteriyle yapılacak ilk toplantı var.',
      ],
      why: 'Müşterinin hangi adımda kaldığını bilirseniz doğru konuda yardım edersiniz. Ama hazırlığın bitmesi, ekibin ürünü kullandığını göstermez. İlk toplantının yapılıp yapılmadığını da sorun.',
    },
    'en-GB': {
      story: 'A new customer is getting ready to use your product. The setup has 3 steps. The customer has finished the first 2 steps. The last step is to add Ada to their team.',
      options: ['Ada is still missing', 'Ada is in the team'],
      results: [
        'The customer has finished 2 of the 3 steps. They still need to add a team member.',
        'All 3 steps are finished. The first meeting with the customer comes next.',
      ],
      why: 'If you know the customer’s current step, you can help with the right thing. But a finished setup does not show that the team uses the product. Ask whether the first meeting took place too.',
    },
    'de-DE': {
      story: 'Ein neuer Kunde richtet Ihr Produkt ein. Die Einrichtung hat 3 Schritte. Die ersten 2 Schritte sind erledigt. Im letzten Schritt nimmt der Kunde Ada in sein Team auf.',
      options: ['Ada fehlt noch im Team', 'Ada ist im Team'],
      results: [
        'Von 3 Schritten sind 2 erledigt. Der Kunde muss noch ein Teammitglied hinzufügen.',
        'Alle 3 Schritte sind erledigt. Als Nächstes folgt das erste Treffen mit dem Kunden.',
      ],
      why: 'Wissen Sie, bei welchem Schritt der Kunde ist, können Sie gezielt helfen. Eine fertige Einrichtung zeigt aber nicht, ob das Team das Produkt nutzt. Fragen Sie auch, ob das erste Treffen stattfand.',
    },
  },
  'service-automation': {
    'tr-TR': {
      story: 'Müşteriler size kısa mesajlar yazıyor. Otomatik bir sistem her mesajın konusunu bulmaya çalışıyor. Sistem konuyu bulamazsa mesajı bir çalışana gönderiyor.',
      options: ['“Fatura kopyası” mesajı', '“Çalışmıyor” mesajı'],
      results: [
        'Sistem, konunun fatura olduğunu anladı. Mesajı belgelerin saklandığı arşive yönlendirdi.',
        'Sistem, mesajın konusunu bulamadı. Mesajı bir çalışana yönlendirdi.',
      ],
      why: 'Belirsiz bir mesaja tahminle yanıt verirseniz müşteriye yanlış bilgi verebilirsiniz. Çalışan önce neyin çalışmadığını sormalı.',
    },
    'en-GB': {
      story: 'Customers send you short messages. An automatic system tries to find the topic of each message. If it cannot find the topic, it sends the message to a member of staff.',
      options: ['Message “Invoice copy”', 'Message “It won’t work”'],
      results: [
        'The system understood that the topic is an invoice. It sent the message to the archive, where documents are kept.',
        'The system could not find the topic of the message. It sent the message to a member of staff.',
      ],
      why: 'If you guess what an unclear message means, you may give wrong information. The member of staff should first ask what is not working.',
    },
    'de-DE': {
      story: 'Kunden schicken Ihnen kurze Nachrichten. Ein automatisches System versucht, das Thema jeder Nachricht zu erkennen. Erkennt es kein Thema, leitet es die Nachricht an den Kundenservice weiter.',
      options: ['Nachricht „Rechnungskopie“', 'Nachricht „Es geht nicht“'],
      results: [
        'Das System hat das Thema Rechnung erkannt. Es hat die Nachricht an das Archiv mit den Dokumenten weitergeleitet.',
        'Das System hat kein Thema erkannt. Es hat die Nachricht an den Kundenservice weitergeleitet.',
      ],
      why: 'Wer bei einer unklaren Nachricht rät, gibt dem Kunden vielleicht eine falsche Auskunft. Der Kundenservice sollte zuerst fragen, was nicht funktioniert.',
    },
  },
}
