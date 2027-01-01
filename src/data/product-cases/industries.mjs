export const industries = {
  'clinic-management': {
    'tr-TR': {
      story: 'Bir klinikte A-24 numaralı randevuyu ayarlıyorsunuz. Klinikte yüz yüze görüşme için saat 09.00 uygun. İnternetten görüntülü görüşme için saat 10.30 uygun.',
      options: ['Klinikte yüz yüze görüşme', 'İnternetten görüntülü görüşme'],
      results: [
        'Randevu saat 09.00’da. Görüşme klinikte, 2B numaralı odada yapılacak.',
        'Randevu saat 10.30’da. Görüşme internetten görüntülü yapılacak.',
      ],
      why: 'Görüşmenin yeri değişince saati de değişebilir. Randevuya gelecek kişiye yeni yeri ve yeni saati birlikte bildirmeniz gerekir.',
    },
    'en-GB': {
      story: 'You are arranging appointment A-24 at a clinic. For a visit in person, 9 am is free. For a video call, 10:30 am is free.',
      options: ['Appointment at the clinic', 'Appointment by video call'],
      results: [
        'The appointment is at 9 am. It will take place in room 2B at the clinic.',
        'The appointment is at 10:30 am. It will take place by video call.',
      ],
      why: 'When the place of an appointment changes, the time may change too. The person attending needs to hear about the new place and time together.',
    },
    'de-DE': {
      story: 'Sie planen in einer Praxis den Termin A-24. Für ein Gespräch vor Ort ist 9 Uhr frei. Für ein Videogespräch ist 10:30 Uhr frei.',
      options: ['Termin in der Praxis', 'Termin per Video'],
      results: [
        'Der Termin ist um 9 Uhr. Er findet in der Praxis in Raum 2B statt.',
        'Der Termin ist um 10:30 Uhr. Er findet als Videogespräch statt.',
      ],
      why: 'Wenn sich der Ort eines Termins ändert, kann sich auch die Uhrzeit ändern. Nennen Sie der eingeladenen Person deshalb den neuen Ort und die neue Uhrzeit zusammen.',
    },
  },
  'education': {
    'tr-TR': {
      story: 'Okulda Atlas adlı bir ders kaynağınız var. Bu kaynağı bir sınıfa vereceksiniz. 5A ve 5B, okuldaki iki sınıfın adıdır.',
      options: ['Atlas henüz verilmedi', 'Atlas 5A sınıfına verildi', 'Atlas 5B sınıfına verildi'],
      results: [
        'Atlas henüz hiçbir sınıfa verilmedi. Kaynağı alan öğrenci yok.',
        'Atlas 5A sınıfına verildi. Bu sınıfta 24 öğrenci var.',
        'Atlas 5B sınıfına verildi. Bu sınıfta 21 öğrenci var.',
      ],
      why: 'Kaynağı kaç öğrenci için hazırlayacağınızı bilirsiniz. Bu sayı, kaç öğrencinin kaynağı gerçekten açtığını göstermez.',
    },
    'en-GB': {
      story: 'Your school has a learning resource called Atlas. You are going to give it to one class. 5A and 5B are the names of two classes.',
      options: ['Atlas not given yet', 'Atlas given to class 5A', 'Atlas given to class 5B'],
      results: [
        'Atlas has not been given to any class yet. No students have it.',
        'Atlas has been given to class 5A. There are 24 students in this class.',
        'Atlas has been given to class 5B. There are 21 students in this class.',
      ],
      why: 'You know how many students to prepare the resource for. This number does not show how many students actually opened it.',
    },
    'de-DE': {
      story: 'Ihre Schule hat ein Lernmaterial mit dem Namen Atlas. Sie geben es an eine Klasse. 5A und 5B sind die Namen von zwei Klassen.',
      options: ['Atlas noch nicht vergeben', 'Atlas an Klasse 5A gegeben', 'Atlas an Klasse 5B gegeben'],
      results: [
        'Atlas wurde noch keiner Klasse gegeben. Niemand hat das Material bisher erhalten.',
        'Atlas wurde der Klasse 5A gegeben. In dieser Klasse sind 24 Lernende.',
        'Atlas wurde der Klasse 5B gegeben. In dieser Klasse sind 21 Lernende.',
      ],
      why: 'Sie wissen, für wie viele Lernende Sie das Material vorbereiten. Die Zahl zeigt nicht, wie viele Lernende es wirklich geöffnet haben.',
    },
  },
  'real-estate': {
    'tr-TR': {
      story: 'Bir müşteri, 108 numaralı ilandaki evi gezmek istiyor. Ev iki zamanda gezilebilir. İlk zaman 11 Mayıs saat 14.00. İkinci zaman 12 Mayıs saat 10.00.',
      options: ['Gezme günü henüz seçilmedi', 'Gezme günü 11 Mayıs', 'Gezme günü 12 Mayıs'],
      results: [
        'Evi gezmek için henüz bir gün seçilmedi. Evi kimin göstereceği de belli değil.',
        'Ekin, müşteriye evi 11 Mayıs saat 14.00’te gösterecek.',
        'Ada, müşteriye evi 12 Mayıs saat 10.00’da gösterecek.',
      ],
      why: 'Müşteriye evi ne zaman ve kiminle gezeceğini söyleyebilirsiniz. Evin anahtarını kimin getireceğini de önceden konuşun.',
    },
    'en-GB': {
      story: 'A customer wants to see the home in listing 108. The home can be viewed at two times. The first is 11 May at 2 pm. The second is 12 May at 10 am.',
      options: ['Viewing day not chosen yet', 'Viewing on 11 May', 'Viewing on 12 May'],
      results: [
        'No day has been chosen for the viewing yet. Nobody has been chosen to show the home either.',
        'Ekin will show the customer the home on 11 May at 2 pm.',
        'Ada will show the customer the home on 12 May at 10 am.',
      ],
      why: 'You can tell the customer when the viewing is and who they will meet. Also agree in advance who will bring the key.',
    },
    'de-DE': {
      story: 'Ein Kunde möchte die Wohnung aus dem Inserat 108 ansehen. Dafür gibt es zwei Termine. Der erste ist am 11. Mai um 14 Uhr. Der zweite ist am 12. Mai um 10 Uhr.',
      options: ['Noch kein Besichtigungstag gewählt', 'Besichtigung am 11. Mai', 'Besichtigung am 12. Mai'],
      results: [
        'Für die Besichtigung ist noch kein Tag gewählt. Es ist auch offen, wer die Wohnung zeigt.',
        'Ekin zeigt dem Kunden die Wohnung am 11. Mai um 14 Uhr.',
        'Ada zeigt dem Kunden die Wohnung am 12. Mai um 10 Uhr.',
      ],
      why: 'Sie können dem Kunden sagen, wann und mit wem die Besichtigung stattfindet. Klären Sie auch vorher, wer den Schlüssel mitbringt.',
    },
  },
  'construction': {
    'tr-TR': {
      story: 'Bir pencerenin çerçevesi için dört parça kesilecek. İki parça yatay, iki parça dikey durur. Her dikey parça 140 cm uzunluğunda. İlk planda 90 cm olan pencere genişliği değişebilir.',
      options: ['Pencere 90 cm geniş', 'Pencere 120 cm geniş', 'Pencere 150 cm geniş'],
      results: [
        'Dört parçanın toplam uzunluğu 460 cm. Pencere ilk plandaki gibi kalır.',
        'Dört parçanın toplam uzunluğu 520 cm. P-04 adlı kesim işi bu ölçüye göre değişir.',
        'Dört parçanın toplam uzunluğu 580 cm. P-04 adlı kesim işi bu ölçüye göre değişir.',
      ],
      why: 'Genişlik değişirse yeni pencerenin duvardaki boşluğa sığıp sığmadığını sorun. Bunu kesimden önce yaparsanız yanlış ölçüde parça kestirme ihtimaliniz azalır.',
    },
    'en-GB': {
      story: 'Four pieces will be cut for a window frame. Two pieces are horizontal and two are vertical. Each vertical piece is 140 cm long. The window is 90 cm wide in the first plan, but this can change.',
      options: ['Window 90 cm wide', 'Window 120 cm wide', 'Window 150 cm wide'],
      results: [
        'The four pieces are 460 cm long in total. The window stays as first planned.',
        'The four pieces are 520 cm long in total. The cutting job P-04 changes to match.',
        'The four pieces are 580 cm long in total. The cutting job P-04 changes to match.',
      ],
      why: 'If the width changes, ask whether the new window fits the opening in the wall. Asking before cutting makes it less likely that pieces are cut to the wrong size.',
    },
    'de-DE': {
      story: 'Für einen Fensterrahmen werden vier Teile zugeschnitten. Zwei Teile liegen waagerecht und zwei stehen senkrecht. Jedes senkrechte Teil ist 140 cm lang. Die Fensterbreite von 90 cm aus dem ersten Plan kann sich ändern.',
      options: ['Fenster 90 cm breit', 'Fenster 120 cm breit', 'Fenster 150 cm breit'],
      results: [
        'Die vier Teile sind zusammen 460 cm lang. Das Fenster bleibt wie im ersten Plan.',
        'Die vier Teile sind zusammen 520 cm lang. Der Zuschnitt P-04 wird an dieses Maß angepasst.',
        'Die vier Teile sind zusammen 580 cm lang. Der Zuschnitt P-04 wird an dieses Maß angepasst.',
      ],
      why: 'Fragen Sie bei einer neuen Breite, ob das Fenster in die Öffnung der Wand passt. Wenn Sie das vor dem Zuschnitt klären, werden Teile seltener falsch zugeschnitten.',
    },
  },
  'non-profits': {
    'tr-TR': {
      story: 'Derneğiniz bir iş için 1.000 € ayırdı. Belli bir iş için ayrılan paraya fon denir. Atlas adlı proje bu fondan para harcıyor.',
      options: ['Atlas hiç harcamadı', 'Atlas 200 € harcadı', 'Atlas 650 € harcadı'],
      results: [
        'Fondaki 1.000 € duruyor. Eksik belge yok.',
        'Fonda 800 € kaldı. Ulaşım fişi eksik.',
        'Fonda 350 € kaldı. Malzeme faturası eksik.',
      ],
      why: 'Kalan para doğru olsa bile bir harcamanın belgesi eksik olabilir. Bu yüzden kalan paraya ve belgelere birlikte bakmanız gerekir.',
    },
    'en-GB': {
      story: 'Your charity has set aside €1,000 for a purpose. Money set aside like this is called a fund. A project called Atlas spends money from this fund.',
      options: ['Atlas has spent nothing', 'Atlas has spent €200', 'Atlas has spent €650'],
      results: [
        'The full €1,000 is still in the fund. No documents are missing.',
        'There is €800 left in the fund. The travel receipt is missing.',
        'There is €350 left in the fund. The materials invoice is missing.',
      ],
      why: 'The balance can be right even when the paper for a payment is missing. That is why you need to check the balance and the documents together.',
    },
    'de-DE': {
      story: 'Ihr Verein hat 1.000 € für einen Zweck zurückgelegt. Geld für einen festen Zweck heißt hier Fonds. Das Projekt Atlas gibt Geld aus diesem Fonds aus.',
      options: ['Atlas hat nichts ausgegeben', 'Atlas hat 200 € ausgegeben', 'Atlas hat 650 € ausgegeben'],
      results: [
        'Die 1.000 € sind noch vollständig im Fonds. Es fehlt kein Beleg.',
        'Im Fonds sind noch 800 €. Der Fahrtbeleg fehlt.',
        'Im Fonds sind noch 350 €. Die Materialrechnung fehlt.',
      ],
      why: 'Der Restbetrag kann stimmen, obwohl ein Beleg fehlt. Deshalb müssen Sie den Restbetrag und die Belege zusammen prüfen.',
    },
  },
}
