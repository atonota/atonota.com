export const finance = {
  'erp': {
    'tr-TR': {
      story: 'Bir müşteri sizden 40 ürün istedi. Her ürünü yapmak için bir parça gerekiyor. Bu parçanın depodaki kodu P8. Üretim, depodaki P8 sayısına bağlı.',
      options: ['Depoda 48 parça var', 'Depoda 32 parça var', 'Depoda 12 parça var'],
      results: [
        '40 ürünün hepsini üretebilirsiniz. Eksik parça yok.',
        'Yalnız 32 ürün üretebilirsiniz. Siparişi tamamlamak için 8 parça eksik.',
        'Yalnız 12 ürün üretebilirsiniz. Siparişi tamamlamak için 28 parça eksik.',
      ],
      why: 'Eksik parçayı üretimden önce görürseniz parçayı zamanında sipariş edebilirsiniz. Müşteriye de gerçekçi bir teslim günü söylersiniz.',
    },
    'en-GB': {
      story: 'A customer has ordered 40 products from you. You need one part to make each product. The code for this part is P8. What you can make depends on the P8 parts in stock.',
      options: ['48 parts in stock', '32 parts in stock', '12 parts in stock'],
      results: [
        'You can make all 40 products. No parts are missing.',
        'You can make only 32 products. You need 8 more parts to finish the order.',
        'You can make only 12 products. You need 28 more parts to finish the order.',
      ],
      why: 'If you spot missing parts before production, you can order them in time. You can also give the customer a realistic delivery date.',
    },
    'de-DE': {
      story: 'Ein Kunde hat bei Ihnen 40 Produkte bestellt. Für jedes Produkt brauchen Sie ein Bauteil. Dieses Bauteil hat im Lager den Code P8. Die Produktion hängt davon ab, wie viele P8-Teile da sind.',
      options: ['48 Teile im Lager', '32 Teile im Lager', '12 Teile im Lager'],
      results: [
        'Sie können alle 40 Produkte herstellen. Es fehlt kein Teil.',
        'Sie können nur 32 Produkte herstellen. Für den ganzen Auftrag fehlen 8 Teile.',
        'Sie können nur 12 Produkte herstellen. Für den ganzen Auftrag fehlen 28 Teile.',
      ],
      why: 'Wenn Sie fehlende Teile vor der Produktion erkennen, können Sie rechtzeitig nachbestellen. Dem Kunden nennen Sie dann auch einen realistischen Liefertermin.',
    },
  },
  'accounting': {
    'tr-TR': {
      story: 'Bir müşteri hesabınıza 600 € gönderdi. Müşterinin ödemediği iki fatura var. Faturaların numaraları F-21 ve F-22. Bu parayı iki faturaya bölmeniz gerekiyor.',
      options: ['Para henüz bölünmedi', 'F-21 için 200 € yazıldı', 'F-21 için 400 € yazıldı'],
      results: [
        'Gelen 600 € henüz hiçbir faturaya yazılmadı.',
        'F-21 faturasına 200 €, F-22 faturasına 400 € yazıldı. Gelen paranın tamamı bölündü.',
        'F-21 faturasına 400 €, F-22 faturasına 200 € yazıldı. Gelen paranın tamamı bölündü.',
      ],
      why: 'Böylece hangi faturaya ne kadar ödendiğini bilirsiniz. Emin değilseniz müşteriye hangi faturaları ödediğini sorun.',
    },
    'en-GB': {
      story: 'A customer has sent you €600. They have two unpaid invoices. The invoice numbers are F-21 and F-22. You need to split this money between the two invoices.',
      options: ['Money not split yet', '€200 put towards F-21', '€400 put towards F-21'],
      results: [
        'The €600 has not been matched to any invoice yet.',
        'Invoice F-21 gets €200 and invoice F-22 gets €400. All the money is now matched.',
        'Invoice F-21 gets €400 and invoice F-22 gets €200. All the money is now matched.',
      ],
      why: 'This tells you how much has been paid towards each invoice. If you are unsure, ask the customer which invoices they meant to pay.',
    },
    'de-DE': {
      story: 'Ein Kunde hat Ihnen 600 € überwiesen. Er hat zwei Rechnungen noch nicht bezahlt. Die Rechnungen haben die Nummern F-21 und F-22. Sie müssen dieses Geld auf die zwei Rechnungen aufteilen.',
      options: ['Geld noch nicht aufgeteilt', '200 € für F-21 gebucht', '400 € für F-21 gebucht'],
      results: [
        'Die 600 € sind noch keiner Rechnung zugeordnet.',
        'Rechnung F-21 erhält 200 € und Rechnung F-22 erhält 400 €. Das ganze Geld ist zugeordnet.',
        'Rechnung F-21 erhält 400 € und Rechnung F-22 erhält 200 €. Das ganze Geld ist zugeordnet.',
      ],
      why: 'So wissen Sie, wie viel für jede Rechnung gezahlt wurde. Fragen Sie im Zweifel den Kunden, welche Rechnungen er bezahlen wollte.',
    },
  },
  'expenses': {
    'tr-TR': {
      story: 'Bir çalışan iş için taksiye bindi ve 32 € ödedi. Çalışan bu parayı şirketten geri istiyor. Şirket önce taksi fişini görmek istiyor.',
      options: ['Taksi fişi henüz yok', 'Taksi fişi eklendi'],
      results: [
        '32 € tutarındaki taksi ücreti inceleme bekliyor. Kayıtta fiş yok.',
        'T-165 numaralı fiş kayda eklendi. Fişteki tutar da 32 €.',
      ],
      why: 'Fiş, ödenen tutarı gösterir. Fiş numarası, aynı yolculuğun iki kez yazılıp yazılmadığını araştırmaya yardım eder.',
    },
    'en-GB': {
      story: 'An employee took a taxi for work and paid €32. They want the company to pay this money back. The company wants to see the taxi receipt first.',
      options: ['Taxi receipt still missing', 'Taxi receipt added'],
      results: [
        'The €32 taxi fare is waiting to be checked. There is no receipt on record.',
        'Receipt number T-165 has been added. The amount on the receipt is also €32.',
      ],
      why: 'The receipt shows how much was paid. Its number helps you check whether the same trip was entered twice.',
    },
    'de-DE': {
      story: 'Eine Person aus Ihrem Team fuhr beruflich Taxi und zahlte 32 €. Die Firma soll ihr dieses Geld erstatten. Die Firma möchte zuerst den Taxibeleg sehen.',
      options: ['Noch kein Taxibeleg', 'Taxibeleg hinzugefügt'],
      results: [
        'Die Taxikosten von 32 € warten auf die Prüfung. Es ist kein Beleg hinterlegt.',
        'Der Beleg mit der Nummer T-165 wurde hinzugefügt. Auch auf dem Beleg stehen 32 €.',
      ],
      why: 'Der Beleg zeigt, wie viel gezahlt wurde. Mit seiner Nummer lässt sich prüfen, ob dieselbe Fahrt doppelt eingetragen ist.',
    },
  },
  'billing': {
    'tr-TR': {
      story: 'Bir müşteriye 900 €’luk bir fatura kestiniz. Faturanın numarası F-104. Müşteri bu parayı tek seferde ya da parça parça ödeyebilir.',
      options: ['Müşteri hiç ödemedi', 'Müşteri 350 € ödedi', 'Müşteri 900 € ödedi'],
      results: [
        'Müşteri henüz ödeme yapmadı. Size 900 € borcu var.',
        'Müşterinin size 550 € borcu kaldı.',
        'Müşteri faturanın tamamını ödedi. Borcu kalmadı.',
      ],
      why: 'Kalan borcu bilirseniz müşteriden doğru tutarı istersiniz. Borcu biten müşteriye de boşuna hatırlatma göndermezsiniz.',
    },
    'en-GB': {
      story: 'You sent a customer an invoice for €900. The invoice number is F-104. The customer can pay all at once or in parts.',
      options: ['Customer has paid nothing', 'Customer has paid €350', 'Customer has paid €900'],
      results: [
        'The customer has not paid yet. They owe you €900.',
        'The customer still owes you €550.',
        'The customer has paid the whole invoice. They owe you nothing.',
      ],
      why: 'If you know what is still owed, you ask for the right amount. You also avoid sending a reminder to someone who has already paid.',
    },
    'de-DE': {
      story: 'Sie haben einem Kunden eine Rechnung über 900 € geschickt. Die Rechnung hat die Nummer F-104. Der Kunde kann alles auf einmal oder in Teilen zahlen.',
      options: ['Kunde hat nichts gezahlt', 'Kunde hat 350 € gezahlt', 'Kunde hat 900 € gezahlt'],
      results: [
        'Der Kunde hat noch nichts gezahlt. Er schuldet Ihnen 900 €.',
        'Der Kunde schuldet Ihnen noch 550 €.',
        'Der Kunde hat die ganze Rechnung gezahlt. Es ist nichts mehr offen.',
      ],
      why: 'Wenn Sie den offenen Betrag kennen, fordern Sie die richtige Summe. Wer schon gezahlt hat, bekommt auch keine unnötige Erinnerung.',
    },
  },
  'subscription-revenue': {
    'tr-TR': {
      story: 'Müşterileriniz bir hizmet için size her ay para ödüyor. Bu düzenli ödemeye abonelik denir. Müşteri Solo, Plus ya da Pro paketini seçebilir.',
      options: ['Müşteri Solo paketini seçti', 'Müşteri Plus paketini seçti', 'Müşteri Pro paketini seçti'],
      results: [
        'Müşteri her ay 20 € öder. Bu, bir yılda 240 € eder.',
        'Müşteri her ay 45 € öder. Bu, bir yılda 540 € eder.',
        'Müşteri her ay 75 € öder. Bu, bir yılda 900 € eder.',
      ],
      why: 'Yıllık tutar, gelecek gelirinizi tahmin etmenize yardım eder. Bu hesapta indirim ve yıl içinde paket değişikliği yoktur.',
    },
    'en-GB': {
      story: 'Your customers pay you every month for a service. This regular payment is called a subscription. A customer can choose the Solo, Plus or Pro plan.',
      options: ['Customer chose Solo', 'Customer chose Plus', 'Customer chose Pro'],
      results: [
        'The customer pays €20 every month. That makes €240 over a year.',
        'The customer pays €45 every month. That makes €540 over a year.',
        'The customer pays €75 every month. That makes €900 over a year.',
      ],
      why: 'The yearly amount helps you estimate your future income. This sum leaves out discounts and plan changes during the year.',
    },
    'de-DE': {
      story: 'Ihre Kunden zahlen Ihnen jeden Monat Geld für eine Dienstleistung. Diese regelmäßige Zahlung heißt Abonnement. Ein Kunde kann den Tarif Solo, Plus oder Pro wählen.',
      options: ['Kunde hat Solo gewählt', 'Kunde hat Plus gewählt', 'Kunde hat Pro gewählt'],
      results: [
        'Der Kunde zahlt jeden Monat 20 €. Das sind 240 € im Jahr.',
        'Der Kunde zahlt jeden Monat 45 €. Das sind 540 € im Jahr.',
        'Der Kunde zahlt jeden Monat 75 €. Das sind 900 € im Jahr.',
      ],
      why: 'Der Jahresbetrag hilft Ihnen, Ihre künftigen Einnahmen zu schätzen. Rabatte und Tarifwechsel im Laufe des Jahres sind hier nicht enthalten.',
    },
  },
  'payment-gateways': {
    'tr-TR': {
      story: 'Bir müşteri internetten 45 € ödüyor. Bu ödemenin numarası TX-91. Ödeme şirketi, ödemenin sonucunu size bir mesajla bildiriyor.',
      options: ['Onay henüz gelmedi', 'Onay geç geldi', 'Aynı onay yeniden geldi'],
      results: [
        'Ödeme hâlâ bekliyor. Müşteriden henüz para alınmadı.',
        'Ödeme onaylandı. Müşteriden 45 € alındı.',
        'İkinci onay dikkate alınmadı. Müşteriden toplam 45 € alındı.',
      ],
      why: 'Aynı ödeme için iki mesaj gelebilir. Müşteri yine de yalnız bir kez ödemelidir.',
    },
    'en-GB': {
      story: 'A customer is paying €45 online. The number of this payment is TX-91. The payment company sends you a message with the result.',
      options: ['Approval not received yet', 'Approval came late', 'Same approval came again'],
      results: [
        'The payment is still waiting. No money has been taken from the customer yet.',
        'The payment was approved. The customer was charged €45.',
        'The second approval was ignored. The customer was charged €45 in total.',
      ],
      why: 'Two messages can arrive for the same payment. The customer should still pay only once.',
    },
    'de-DE': {
      story: 'Ein Kunde zahlt im Internet 45 €. Diese Zahlung hat die Nummer TX-91. Der Zahlungsanbieter teilt Ihnen das Ergebnis in einer Nachricht mit.',
      options: ['Bestätigung noch nicht da', 'Bestätigung kam spät', 'Dieselbe Bestätigung kam erneut'],
      results: [
        'Die Zahlung ist noch offen. Vom Kunden wurde noch kein Geld abgebucht.',
        'Die Zahlung wurde genehmigt. Vom Kunden wurden 45 € abgebucht.',
        'Die zweite Bestätigung wurde ignoriert. Vom Kunden wurden insgesamt 45 € abgebucht.',
      ],
      why: 'Zu einer Zahlung können zwei Nachrichten kommen. Der Kunde soll trotzdem nur einmal zahlen.',
    },
  },
  'accounts-payable': {
    'tr-TR': {
      story: 'Bir satıcıdan 10 parça sipariş ettiniz. Parçanın kodu AX4. Satıcı size 10 parçanın faturasını gönderdi. Siz gelen parçaları sayıyorsunuz.',
      options: ['8 parça geldi', '9 parça geldi', '10 parça geldi'],
      results: [
        '2 parça eksik geldiği için fatura onay bekliyor. 42 numaralı irsaliyeyi, yani teslimat belgesini incelemeniz gerekiyor.',
        '1 parça eksik geldiği için fatura onay bekliyor. 42 numaralı irsaliyeyi, yani teslimat belgesini incelemeniz gerekiyor.',
        'Faturadaki 10 parçanın hepsi geldi. İncelemeniz gereken belge yok.',
      ],
      why: 'Faturayı ödemeden önce eksik parçayı fark edersiniz. Böylece gelmeyen parça için para ödemekten kaçınabilirsiniz.',
    },
    'en-GB': {
      story: 'You ordered 10 parts from a supplier. The part code is AX4. The supplier sent you an invoice for 10 parts. You are counting the parts that arrived.',
      options: ['8 parts arrived', '9 parts arrived', '10 parts arrived'],
      results: [
        'The invoice is on hold because 2 parts are missing. You need to check delivery note 42, the paper that lists the goods.',
        'The invoice is on hold because 1 part is missing. You need to check delivery note 42, the paper that lists the goods.',
        'All 10 parts on the invoice have arrived. There is no document to check.',
      ],
      why: 'You notice missing parts before you pay the invoice. This helps you avoid paying for parts that never arrived.',
    },
    'de-DE': {
      story: 'Sie haben bei einem Lieferanten 10 Teile bestellt. Die Teile haben den Code AX4. Der Lieferant hat Ihnen 10 Teile berechnet. Sie zählen jetzt die gelieferten Teile.',
      options: ['8 Teile geliefert', '9 Teile geliefert', '10 Teile geliefert'],
      results: [
        'Die Rechnung ist noch nicht freigegeben, weil 2 Teile fehlen. Sie müssen den Lieferschein 42 prüfen, also das Papier zur Lieferung.',
        'Die Rechnung ist noch nicht freigegeben, weil 1 Teil fehlt. Sie müssen den Lieferschein 42 prüfen, also das Papier zur Lieferung.',
        'Alle 10 Teile auf der Rechnung sind angekommen. Sie müssen keinen Beleg prüfen.',
      ],
      why: 'Sie bemerken fehlende Teile, bevor Sie die Rechnung zahlen. So vermeiden Sie eher, für nicht gelieferte Teile zu zahlen.',
    },
  },
  'sales-tax': {
    'tr-TR': {
      story: 'Bir satışın belgesini vergi kontrolüne hazırlıyorsunuz. Belgenin numarası S-82. Belgede satışın hangi ülkeye yapıldığı yazmalı.',
      options: ['Belgede ülke yazmıyor', 'Belgeye Türkiye yazıldı'],
      results: [
        'S-82 belgesinde ülke bilgisi eksik. Belge bekliyor.',
        'S-82 belgesine ülke bilgisi eklendi. Belgedeki TR kodu Türkiye demektir.',
      ],
      why: 'Kontrolü yapan kişi, satışın hangi ülkeye yapıldığını bilmek ister. Bu örnek yalnız eksik bilgiyi gösterir, vergi hesaplamaz.',
    },
    'en-GB': {
      story: 'You are preparing a sales document for a tax check. The document number is S-82. It should show which country the sale was made to.',
      options: ['Country missing from document', 'Türkiye added to document'],
      results: [
        'The country is missing from document S-82. The document is waiting.',
        'The country has been added to document S-82. The code TR stands for Türkiye.',
      ],
      why: 'The person doing the check wants to know the country of the sale. This example only shows missing information and does not calculate tax.',
    },
    'de-DE': {
      story: 'Sie bereiten einen Verkaufsbeleg für eine Steuerkontrolle vor. Der Beleg hat die Nummer S-82. Darauf soll stehen, in welches Land verkauft wurde.',
      options: ['Kein Land im Beleg', 'Türkei im Beleg eingetragen'],
      results: [
        'Im Beleg S-82 fehlt das Land. Der Beleg wartet.',
        'Im Beleg S-82 wurde das Land ergänzt. Der Code TR steht für die Türkei.',
      ],
      why: 'Wer den Beleg prüft, möchte das Land des Verkaufs kennen. Dieses Beispiel zeigt nur fehlende Angaben und berechnet keine Steuer.',
    },
  },
  'governance-risk-compliance': {
    'tr-TR': {
      story: 'Şirketiniz, sistemlerine kimlerin girdiğini kontrol ediyor. Bu kontrolün numarası K-09. Kanıt olarak 12 Haziran tarihli erişim kaydını eklemeniz gerekiyor. Erişim kaydı, sisteme kimlerin girdiğini gösteren listedir.',
      options: ['Erişim kaydı henüz eklenmedi', 'Erişim kaydı eklendi'],
      results: [
        'K-09 kontrolünün yapıldığını gösteren bir belge yok.',
        'K-09 kontrolüne 18 numaralı erişim kaydı eklendi. Kaydın tarihi 12 Haziran.',
      ],
      why: 'Biri kontrolü sorduğunda ona belgeyi gösterebilirsiniz. Belgenin tarihi, kaydın doğru döneme ait olup olmadığını anlamanıza yardım eder.',
    },
    'en-GB': {
      story: 'Your company checks who has entered its systems. The number of this check is K-09. You need to add the access log dated 12 June as evidence. An access log is a list of who entered the system.',
      options: ['Access log not added yet', 'Access log added'],
      results: [
        'There is no document to show that check K-09 was done.',
        'Access log 18 has been added to check K-09. The log is dated 12 June.',
      ],
      why: 'If someone asks about the check, you can show them the document. Its date helps you see whether the log covers the right period.',
    },
    'de-DE': {
      story: 'Ihre Firma prüft, wer auf ihre Systeme zugegriffen hat. Diese Kontrolle hat die Nummer K-09. Als Nachweis müssen Sie das Zugriffsprotokoll vom 12. Juni beifügen. Ein Zugriffsprotokoll ist eine Liste aller Zugriffe auf das System.',
      options: ['Zugriffsprotokoll noch nicht beigefügt', 'Zugriffsprotokoll beigefügt'],
      results: [
        'Es gibt kein Dokument, das die Kontrolle K-09 belegt.',
        'Der Kontrolle K-09 wurde das Zugriffsprotokoll 18 beigefügt. Es ist vom 12. Juni.',
      ],
      why: 'Wenn jemand nach der Kontrolle fragt, können Sie das Dokument zeigen. Am Datum erkennen Sie leichter, ob das Protokoll zum richtigen Zeitraum gehört.',
    },
  },
  'risk-audit': {
    'tr-TR': {
      story: 'Şirketinizin başına gelebilecek kötü bir olayı puanlıyorsunuz. Olayın yaşanma olasılığına 3 puan verdiniz. Şimdi olayın etkisine puan vereceksiniz. Risk puanı, bu iki puanın çarpımıdır.',
      options: ['Küçük etki, 1 puan', 'Orta etki, 3 puan', 'Büyük etki, 5 puan'],
      results: [
        'Risk puanı 3 oldu. Olasılık puanı 3, etki puanı 1.',
        'Risk puanı 9 oldu. Olasılık puanı da etki puanı da 3.',
        'Risk puanı 15 oldu. Olasılık puanı 3, etki puanı 5.',
      ],
      why: 'Puanlar, önce hangi riskle ilgileneceğinize karar vermenize yardım eder. Puan, zararın kaç para olacağını göstermez.',
    },
    'en-GB': {
      story: 'You are scoring something bad that could happen to your company. You gave its likelihood 3 points. Now you will score its impact. The risk score is these two scores multiplied together.',
      options: ['Small impact, 1 point', 'Medium impact, 3 points', 'Large impact, 5 points'],
      results: [
        'The risk score is 3. Likelihood scores 3 and impact scores 1.',
        'The risk score is 9. Likelihood and impact both score 3.',
        'The risk score is 15. Likelihood scores 3 and impact scores 5.',
      ],
      why: 'The scores help you decide which risk to deal with first. A score does not show how much money you could lose.',
    },
    'de-DE': {
      story: 'Sie bewerten ein schlimmes Ereignis, das Ihre Firma treffen könnte. Für die Wahrscheinlichkeit haben Sie 3 Punkte vergeben. Jetzt bewerten Sie die Auswirkung. Der Risikowert ergibt sich, wenn Sie beide Werte malnehmen.',
      options: ['Kleine Auswirkung, 1 Punkt', 'Mittlere Auswirkung, 3 Punkte', 'Große Auswirkung, 5 Punkte'],
      results: [
        'Der Risikowert ist 3. Die Wahrscheinlichkeit hat 3 Punkte, die Auswirkung 1.',
        'Der Risikowert ist 9. Wahrscheinlichkeit und Auswirkung haben jeweils 3 Punkte.',
        'Der Risikowert ist 15. Die Wahrscheinlichkeit hat 3 Punkte, die Auswirkung 5.',
      ],
      why: 'Die Werte helfen Ihnen zu entscheiden, um welches Risiko Sie sich zuerst kümmern. Der Wert zeigt nicht, wie viel Geld Sie verlieren könnten.',
    },
  },
  'legal': {
    'tr-TR': {
      story: 'Bir hukuk dosyasını hazırlıyorsunuz. Dosyanın numarası L-38. Dosyanın son günü 20 Mayıs. Bir ekip arkadaşınız dosyayı o günden önce inceleyecek.',
      options: ['İnceleme günü 12 Mayıs', 'İnceleme günü 16 Mayıs', 'İnceleme günü 19 Mayıs'],
      results: [
        'İnceleme gününden son güne 8 gün kalıyor.',
        'İnceleme gününden son güne 4 gün kalıyor.',
        'İnceleme gününden son güne yalnız 1 gün kalıyor.',
      ],
      why: 'İncelemede bir yanlış bulunursa düzeltmek için zaman gerekir. Kalan gün sayısı, düzeltmeye ne kadar zamanınız olduğunu gösterir.',
    },
    'en-GB': {
      story: 'You are preparing a legal file. The file number is L-38. The deadline for the file is 20 May. A colleague will review it before that day.',
      options: ['Review on 12 May', 'Review on 16 May', 'Review on 19 May'],
      results: [
        'There are 8 days between the review and the deadline.',
        'There are 4 days between the review and the deadline.',
        'There is only 1 day between the review and the deadline.',
      ],
      why: 'If the review finds a mistake, you need time to correct it. The days left show how much time you have for corrections.',
    },
    'de-DE': {
      story: 'Sie bereiten eine juristische Akte vor. Die Akte hat die Nummer L-38. Die Frist endet am 20. Mai. Jemand aus Ihrem Team prüft die Akte vor diesem Tag.',
      options: ['Prüfung am 12. Mai', 'Prüfung am 16. Mai', 'Prüfung am 19. Mai'],
      results: [
        'Von der Prüfung bis zum Ende der Frist bleiben 8 Tage.',
        'Von der Prüfung bis zum Ende der Frist bleiben 4 Tage.',
        'Von der Prüfung bis zum Ende der Frist bleibt nur 1 Tag.',
      ],
      why: 'Wenn bei der Prüfung ein Fehler auffällt, brauchen Sie Zeit für die Korrektur. Die restlichen Tage zeigen, wie viel Zeit Ihnen dafür bleibt.',
    },
  },
}
