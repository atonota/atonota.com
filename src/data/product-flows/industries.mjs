/** Format and rules: ./README.md */
export const industries = {
  'clinic-management': {
    'tr-TR': {
      what: 'Bu ürünle kliniğin yüz yüze ve görüntülü randevularının tek takvimde toplanması hedefleniyor. Görevli odayı, saati ve hastaya giden bilgiyi aynı yerde görecek.',
      who: [
        { role: 'Randevu görevlisi', gain: 'Görüşme türünü tek kayıtta değiştirir.' },
        { role: 'Hekim', gain: 'Hangi hastayla nerede görüşeceğini takvimde okur.' },
        { role: 'Hasta', gain: 'Nereye gideceğini ya da nasıl katılacağını önceden öğrenir.' },
      ],
      before: ['Klinik randevuları ile görüntülü görüşmeler ayrı takvimlerde duruyor.', 'Görevli, hekimin uygun olup olmadığını telefonla soruyor.', 'Oda boş kalıyor, ama takvim onu dolu gösteriyor.'],
      after: ['İki görüşme türü aynı takvimde duruyor.', 'Hekim kararını randevu kaydına yazıyor.', 'Görevli odayı başka hastaya açabiliyor.'],
      flow: {
        title: 'Bir hasta kontrole evinden katılmak istiyor',
        story: 'Bir hastanın salı günü saat 09.00’da kontrol randevusu var. Hasta kliniği arıyor ve görüntülü görüşme istiyor. Bunun uygun olup olmadığına yalnız hekim karar verir.',
        steps: [
          { who: 'Randevu görevlisi', does: 'Görevli, hastanın isteğini randevu kaydına yazar.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Klinikte, hasta görüntülü istiyor', 'wait'], ['Muayene odası', 'Hasta için ayrıldı', 'plain'], ['Katılım bilgisi', 'Gerekmiyor', 'plain']] } },
          { who: 'Hekim', does: 'Hekim kaydı inceler ve görüntülü görüşmeyi uygun bulur.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Hekim görüntülüyü onayladı', 'ok'], ['Muayene odası', 'Hasta için ayrıldı', 'wait'], ['Katılım bilgisi', 'Hazırlanacak', 'wait']] } },
        ],
        choice: {
          title: 'Görevli randevuyu değiştirir',
          options: [
            { label: 'Türü değiştirir, odayı boşaltır, bilgiyi gönderir', steps: [
              { who: 'Randevu görevlisi', does: 'Görevli üç satırı aynı kayıtta tamamlar.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Görüntülü', 'ok'], ['Muayene odası', 'Başka hastaya açık', 'ok'], ['Katılım bilgisi', 'Hastaya gönderildi', 'ok']] } },
              { who: 'Hasta', does: 'Hasta salı günü bağlantıyı açar. Görüntülü görüşme hekimle başlar.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Görüntülü, görüşme başladı', 'ok'], ['Muayene odası', 'Başka hasta kullanıyor', 'ok'], ['Katılım bilgisi', 'Hasta bağlandı', 'ok']] } },
            ] },
            { label: 'Yalnız görüşme türünü değiştirir', steps: [
              { who: 'Randevu görevlisi', does: 'Görevli türü değiştirir. Hastaya katılım bilgisini göndermeyi unutur.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Görüntülü', 'ok'], ['Muayene odası', 'Boşuna ayrılmış', 'stop'], ['Katılım bilgisi', 'Gönderilmedi', 'stop']] } },
              { who: 'Hekim', does: 'Hekim saat 09.00’da ekranda bekler. Hasta nasıl bağlanacağını bilmez.', screen: { title: 'Kontrol randevusu, salı 09.00', rows: [['Görüşme türü', 'Görüntülü, başlamadı', 'stop'], ['Muayene odası', 'Boş duruyor', 'stop'], ['Katılım bilgisi', 'Hasta bilgi bekliyor', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tek randevu takvimi', text: 'Takvim yüz yüze ve görüntülü randevuları birlikte gösterir. Her randevunun türü yanında yazar.' },
        { title: 'Görüntülü görüşme', text: 'Hasta kendisine gelen bağlantıyı açar. Hekimle telefonundan ya da bilgisayarından görüşür.' },
        { title: 'Oda planı', text: 'Plan, hangi odanın hangi saatte ayrıldığını gösterir. Görevli boşalan odayı yeniden verir.' },
      ],
      limits: ['Ürün sağlık önerisi vermez ve hastalık belirlemez. Görüşme türünün uygunluğuna hekim karar verir.', 'Ürün acil durumlar için tasarlanmıyor. Acil durumda yerel acil numarayı arayın.'],
    },
    'en-GB': {
      what: 'This product is meant to keep clinic visits and video calls in one calendar. Staff will see the room, the time and the patient’s joining details together.',
      who: [
        { role: 'Appointment clerk', gain: 'Changes the type of visit in one record.' },
        { role: 'Doctor', gain: 'Reads in the calendar which patient to meet and where.' },
        { role: 'Patient', gain: 'Learns in advance where to go or how to join.' },
      ],
      before: ['Clinic visits and video calls sit in separate calendars.', 'The clerk phones to ask whether the doctor agrees.', 'The room is empty, but the calendar shows it as taken.'],
      after: ['Both types of visit are in the same calendar.', 'The doctor writes the decision in the appointment record.', 'The clerk can give the room to another patient.'],
      flow: {
        title: 'A patient wants to join a check-up from home',
        story: 'A patient has a check-up on Tuesday at 09:00. The patient phones the clinic and asks for a video call. Only the doctor decides whether that is suitable.',
        steps: [
          { who: 'Appointment clerk', does: 'The clerk adds the patient’s request to the appointment record.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'At the clinic, video requested', 'wait'], ['Consulting room', 'Reserved for the patient', 'plain'], ['Joining details', 'Not needed', 'plain']] } },
          { who: 'Doctor', does: 'The doctor looks at the record and agrees to a video call.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'Video approved by the doctor', 'ok'], ['Consulting room', 'Reserved for the patient', 'wait'], ['Joining details', 'To be prepared', 'wait']] } },
        ],
        choice: {
          title: 'The clerk changes the appointment',
          options: [
            { label: 'Changes the type, frees the room, sends the details', steps: [
              { who: 'Appointment clerk', does: 'The clerk completes all three lines in the same record.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'By video', 'ok'], ['Consulting room', 'Free for another patient', 'ok'], ['Joining details', 'Sent to the patient', 'ok']] } },
              { who: 'Patient', does: 'The patient opens the link on Tuesday. The video call with the doctor begins.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'By video, call started', 'ok'], ['Consulting room', 'Used by another patient', 'ok'], ['Joining details', 'Patient has joined', 'ok']] } },
            ] },
            { label: 'Only changes the type of visit', steps: [
              { who: 'Appointment clerk', does: 'The clerk changes the type and forgets to send the joining details.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'By video', 'ok'], ['Consulting room', 'Reserved for nothing', 'stop'], ['Joining details', 'Not sent', 'stop']] } },
              { who: 'Doctor', does: 'The doctor waits on screen at 09:00. The patient does not know how to join.', screen: { title: 'Check-up, Tuesday 09:00', rows: [['Type of visit', 'By video, not started', 'stop'], ['Consulting room', 'Standing empty', 'stop'], ['Joining details', 'Patient is waiting for details', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'One appointment calendar', text: 'The calendar shows visits in person and by video together. The type is written beside each one.' },
        { title: 'Video call', text: 'The patient opens the link they received. They talk to the doctor by phone or computer.' },
        { title: 'Room plan', text: 'The plan shows which room is reserved at which time. The clerk can give a freed room to someone else.' },
      ],
      limits: ['The product gives no health advice and identifies no illness. The doctor decides which type of visit is suitable.', 'The product is not designed for emergencies. In an emergency, call your local emergency number.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Termine vor Ort und per Video in einem Kalender stehen. Das Team soll Raum, Uhrzeit und Zugangsdaten zusammen sehen.',
      who: [
        { role: 'Anmeldung', gain: 'Ändert die Art des Termins in einem Eintrag.' },
        { role: 'Ärztin oder Arzt', gain: 'Liest im Kalender, wer wo zum Gespräch kommt.' },
        { role: 'Patientin oder Patient', gain: 'Erfährt vorab den Ort oder den Weg zum Videogespräch.' },
      ],
      before: ['Praxistermine und Videogespräche stehen in getrennten Kalendern.', 'Die Anmeldung fragt telefonisch nach, ob es ärztlich passt.', 'Der Raum ist leer, gilt im Kalender aber als belegt.'],
      after: ['Beide Terminarten stehen im selben Kalender.', 'Die ärztliche Entscheidung steht direkt beim Termin.', 'Die Anmeldung kann den Raum neu vergeben.'],
      flow: {
        title: 'Eine Patientin möchte von zu Hause am Kontrolltermin teilnehmen',
        story: 'Eine Patientin hat am Dienstag um 09.00 Uhr einen Kontrolltermin. Sie ruft an und bittet um ein Videogespräch. Ob das passt, wird allein ärztlich entschieden.',
        steps: [
          { who: 'Anmeldung', does: 'Die Anmeldung trägt den Wunsch beim Termin ein.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'In der Praxis, Video gewünscht', 'wait'], ['Behandlungsraum', 'Für den Termin belegt', 'plain'], ['Zugangsdaten', 'Nicht nötig', 'plain']] } },
          { who: 'Ärztin oder Arzt', does: 'Der Eintrag wird ärztlich geprüft und das Videogespräch genehmigt.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'Video ärztlich genehmigt', 'ok'], ['Behandlungsraum', 'Für den Termin belegt', 'wait'], ['Zugangsdaten', 'Noch vorzubereiten', 'wait']] } },
        ],
        choice: {
          title: 'Die Anmeldung ändert den Termin',
          options: [
            { label: 'Ändert die Art, gibt den Raum frei, sendet die Zugangsdaten', steps: [
              { who: 'Anmeldung', does: 'Die Anmeldung erledigt alle drei Zeilen im selben Eintrag.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'Per Video', 'ok'], ['Behandlungsraum', 'Für andere frei', 'ok'], ['Zugangsdaten', 'An die Patientin gesendet', 'ok']] } },
              { who: 'Patientin', does: 'Die Patientin öffnet am Dienstag den Link. Das ärztliche Videogespräch beginnt.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'Per Video, Gespräch läuft', 'ok'], ['Behandlungsraum', 'Anderweitig genutzt', 'ok'], ['Zugangsdaten', 'Patientin ist verbunden', 'ok']] } },
            ] },
            { label: 'Ändert nur die Art des Termins', steps: [
              { who: 'Anmeldung', does: 'Die Anmeldung ändert die Art und vergisst, die Zugangsdaten zu senden.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'Per Video', 'ok'], ['Behandlungsraum', 'Unnötig belegt', 'stop'], ['Zugangsdaten', 'Nicht gesendet', 'stop']] } },
              { who: 'Ärztin oder Arzt', does: 'Um 09.00 Uhr ist die Praxis im Video bereit. Die Patientin weiß nicht, wie sie teilnimmt.', screen: { title: 'Kontrolltermin, Dienstag 09.00 Uhr', rows: [['Art des Termins', 'Per Video, nicht begonnen', 'stop'], ['Behandlungsraum', 'Steht leer', 'stop'], ['Zugangsdaten', 'Patientin wartet auf Angaben', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ein Terminkalender', text: 'Der Kalender zeigt Termine vor Ort und per Video zusammen. Die Art steht jeweils daneben.' },
        { title: 'Videogespräch', text: 'Der zugesandte Link führt zum Gespräch. Das klappt am Telefon oder am Computer.' },
        { title: 'Raumplan', text: 'Der Plan zeigt, welcher Raum wann belegt ist. Frei gewordene Räume lassen sich neu vergeben.' },
      ],
      limits: ['Das Produkt gibt keinen Gesundheitsrat und stellt keine Krankheit fest. Welche Terminart passt, wird ärztlich entschieden.', 'Das Produkt ist nicht für Notfälle gedacht. Rufen Sie im Notfall die örtliche Notrufnummer an.'],
    },
  },
  'construction': {
    'tr-TR': {
      what: 'Bu ürünle bina çizimlerinin, ekrandaki bina modelinin ve atölye çizimlerinin birlikte yürümesi hedefleniyor. Bir ölçü değişince eski kalan çizim görünecek.',
      who: [
        { role: 'Mimar', gain: 'Ölçüyü değiştirir ve kimlerin etkilendiğini görür.' },
        { role: 'Proje sorumlusu', gain: 'Atölyeye gidecek çizimin güncel olduğunu kontrol eder.' },
        { role: 'Atölye ustası', gain: 'Malzemeyi son ölçüye göre keser.' },
      ],
      before: ['Mimar yeni ölçüyü telefonda söylüyor.', 'Atölyenin duvarında eski çizim asılı kalıyor.', 'Ekip yanlış ölçüyü pencere takılırken fark ediyor.'],
      after: ['Mimar yeni ölçüyü çizime yazıyor.', 'Atölye, çizimin yeni hâlini alıyor.', 'Sorumlu eski ölçüyü kesimden önce fark ediyor.'],
      flow: {
        title: 'Mimar bir pencereyi genişletiyor',
        story: 'Bir binanın ön duvarındaki pencere 90 cm genişlikte çizildi. Mimar Deniz pencereyi 120 cm yapıyor. Atölye yarın pencere çerçevesini kesecek.',
        steps: [
          { who: 'Deniz, mimar', does: 'Deniz yeni genişliği çizime yazar.', screen: { title: 'Cephedeki 12 numaralı pencere', rows: [['Mimarın çizimi', '120 cm', 'ok'], ['Binanın ekrandaki modeli', '90 cm', 'plain'], ['Atölyenin kesim çizimi', '90 cm', 'plain']] } },
          { who: 'corecore', does: 'Sistem, modelin ve kesim çiziminin eski ölçüde kaldığını gösterir.', screen: { title: 'Cephedeki 12 numaralı pencere', rows: [['Mimarın çizimi', '120 cm', 'ok'], ['Binanın ekrandaki modeli', '90 cm, eski ölçü', 'wait'], ['Atölyenin kesim çizimi', '90 cm, eski ölçü', 'wait']] } },
        ],
        choice: {
          title: 'Proje sorumlusu çizimi atölyeye gönderir',
          options: [
            { label: 'Önce modeli kontrol eder, çizimi yeniler', steps: [
              { who: 'Proje sorumlusu', does: 'Sorumlu, geniş pencerenin duvara sığdığını modelde görür. Kesim çizimini yeniler ve gönderir.', screen: { title: 'Cephedeki 12 numaralı pencere', rows: [['Mimarın çizimi', '120 cm', 'ok'], ['Binanın ekrandaki modeli', '120 cm', 'ok'], ['Atölyenin kesim çizimi', '120 cm, gönderildi', 'ok']] } },
              { who: 'Atölye ustası', does: 'Usta çerçeveyi yeni ölçüye göre keser. Çerçeve duvardaki boşluğa uyar.', screen: { title: 'Atölyedeki iş', rows: [['Duvardaki boşluk', '120 cm', 'plain'], ['Kesilen çerçeve', '120 cm', 'ok']] } },
            ] },
            { label: 'Eldeki kesim çizimini hemen gönderir', steps: [
              { who: 'Proje sorumlusu', does: 'Sorumlu uyarıya bakmaz ve eski çizimi atölyeye gönderir.', screen: { title: 'Cephedeki 12 numaralı pencere', rows: [['Mimarın çizimi', '120 cm', 'ok'], ['Binanın ekrandaki modeli', '90 cm, eski ölçü', 'wait'], ['Atölyenin kesim çizimi', '90 cm, gönderildi', 'stop']] } },
              { who: 'Atölye ustası', does: 'Usta çerçeveyi eski ölçüye göre keser. Çerçeve dar kalır ve yeniden yapılır.', screen: { title: 'Atölyedeki iş', rows: [['Duvardaki boşluk', '120 cm', 'plain'], ['Kesilen çerçeve', '90 cm, dar geldi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bilgisayarda çizim', text: 'Mimar çizimi ekranda yapar. Bu işe kısaca CAD denir.' },
        { title: 'Binanın ekrandaki modeli', text: 'Model duvarı, pencereyi ve ölçüleri birlikte gösterir. Bu modele kısaca BIM denir.' },
        { title: 'Makineye giden çizim', text: 'Atölye, ölçüleri kesim makinesine bu çizimden aktarır. Bu işe kısaca CAM denir.' },
        { title: 'Eski çizim uyarısı', text: 'Bir ölçü değişince sistem etkilenen çizimleri listeler. Sorumlu her birini kontrol eder.' },
      ],
      limits: ['Ürün, binanın sağlam olup olmadığına karar vermez. Bunu yetkili mühendis hesaplar.', 'Ürün şantiyedeki gerçek ölçüyü göremez. Ekip kesimden önce yerinde ölçmelidir.'],
    },
    'en-GB': {
      what: 'This product is meant to keep building drawings, the on-screen model and workshop drawings together. When a size changes, it will show which drawing is out of date.',
      who: [
        { role: 'Architect', gain: 'Changes a size and sees who is affected.' },
        { role: 'Project lead', gain: 'Checks that the drawing for the workshop is up to date.' },
        { role: 'Workshop fitter', gain: 'Cuts the material to the latest size.' },
      ],
      before: ['The architect gives the new size over the phone.', 'The old drawing stays on the workshop wall.', 'The crew notices the wrong size while fitting the window.'],
      after: ['The architect enters the new size in the drawing.', 'The workshop receives the new state of the drawing.', 'The lead notices the old size before cutting starts.'],
      flow: {
        title: 'The architect makes a window wider',
        story: 'A window in the front wall was drawn 90 cm wide. Architect Deniz changes it to 120 cm. The workshop will cut the window frame tomorrow.',
        steps: [
          { who: 'Deniz, architect', does: 'Deniz enters the new width in the drawing.', screen: { title: 'Front wall, window 12', rows: [['Architect’s drawing', '120 cm', 'ok'], ['Building model on screen', '90 cm', 'plain'], ['Workshop cutting drawing', '90 cm', 'plain']] } },
          { who: 'corecore', does: 'The system shows that the model and the cutting drawing still have the old size.', screen: { title: 'Front wall, window 12', rows: [['Architect’s drawing', '120 cm', 'ok'], ['Building model on screen', '90 cm, old size', 'wait'], ['Workshop cutting drawing', '90 cm, old size', 'wait']] } },
        ],
        choice: {
          title: 'The project lead sends the drawing to the workshop',
          options: [
            { label: 'Checks the model and renews the drawing first', steps: [
              { who: 'Project lead', does: 'The lead sees in the model that the wider window fits. The cutting drawing is renewed and sent.', screen: { title: 'Front wall, window 12', rows: [['Architect’s drawing', '120 cm', 'ok'], ['Building model on screen', '120 cm', 'ok'], ['Workshop cutting drawing', '120 cm, sent', 'ok']] } },
              { who: 'Workshop fitter', does: 'The fitter cuts the frame to the new size. The frame fits the opening in the wall.', screen: { title: 'Workshop job', rows: [['Opening in the wall', '120 cm', 'plain'], ['Frame cut', '120 cm', 'ok']] } },
            ] },
            { label: 'Sends the existing cutting drawing right away', steps: [
              { who: 'Project lead', does: 'The lead ignores the warning and sends the old drawing to the workshop.', screen: { title: 'Front wall, window 12', rows: [['Architect’s drawing', '120 cm', 'ok'], ['Building model on screen', '90 cm, old size', 'wait'], ['Workshop cutting drawing', '90 cm, sent', 'stop']] } },
              { who: 'Workshop fitter', does: 'The fitter cuts the frame to the old size. It is too narrow and has to be made again.', screen: { title: 'Workshop job', rows: [['Opening in the wall', '120 cm', 'plain'], ['Frame cut', '90 cm, too narrow', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Drawing on a computer', text: 'The architect draws on the screen. This is known as CAD.' },
        { title: 'Model of the building on screen', text: 'The model shows walls, windows and sizes together. This is known as BIM.' },
        { title: 'Drawing for the machine', text: 'The workshop passes the sizes to the cutting machine from this drawing. This is known as CAM.' },
        { title: 'Warning about old drawings', text: 'When a size changes, the system lists the affected drawings. The lead checks each one.' },
      ],
      limits: ['The product does not decide whether a building is safe. A qualified engineer works that out.', 'The product cannot see the real size on site. The crew should measure there before cutting.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Baupläne, das Gebäudemodell am Bildschirm und Werkstattzeichnungen zusammenpassen. Ändert sich ein Maß, soll die veraltete Zeichnung auffallen.',
      who: [
        { role: 'Architekturbüro', gain: 'Ändert ein Maß und sieht, wen es betrifft.' },
        { role: 'Projektleitung', gain: 'Prüft, ob die Zeichnung für die Werkstatt aktuell ist.' },
        { role: 'Werkstatt', gain: 'Schneidet das Material nach dem letzten Maß zu.' },
      ],
      before: ['Das neue Maß wird am Telefon durchgegeben.', 'In der Werkstatt hängt noch die alte Zeichnung.', 'Der falsche Zuschnitt fällt erst beim Einbau des Fensters auf.'],
      after: ['Das neue Maß steht direkt in der Zeichnung.', 'Die Werkstatt erhält den neuen Stand der Zeichnung.', 'Das alte Maß fällt schon vor dem Zuschnitt auf.'],
      flow: {
        title: 'Ein Fenster wird breiter geplant',
        story: 'Ein Fenster in der Fassade war mit 90 cm Breite geplant. Deniz aus dem Architekturbüro ändert es auf 120 cm. Die Werkstatt schneidet morgen den Rahmen zu.',
        steps: [
          { who: 'Deniz, Architektur', does: 'Deniz trägt die neue Breite in die Zeichnung ein.', screen: { title: 'Fassade, Fenster 12', rows: [['Zeichnung der Architektur', '120 cm', 'ok'], ['Gebäudemodell am Bildschirm', '90 cm', 'plain'], ['Schnittzeichnung der Werkstatt', '90 cm', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt, dass Modell und Schnittzeichnung noch das alte Maß haben.', screen: { title: 'Fassade, Fenster 12', rows: [['Zeichnung der Architektur', '120 cm', 'ok'], ['Gebäudemodell am Bildschirm', '90 cm, altes Maß', 'wait'], ['Schnittzeichnung der Werkstatt', '90 cm, altes Maß', 'wait']] } },
        ],
        choice: {
          title: 'Die Projektleitung sendet die Zeichnung an die Werkstatt',
          options: [
            { label: 'Prüft erst das Modell und erneuert die Zeichnung', steps: [
              { who: 'Projektleitung', does: 'Im Modell ist zu sehen, dass das breitere Fenster passt. Die Schnittzeichnung wird erneuert und verschickt.', screen: { title: 'Fassade, Fenster 12', rows: [['Zeichnung der Architektur', '120 cm', 'ok'], ['Gebäudemodell am Bildschirm', '120 cm', 'ok'], ['Schnittzeichnung der Werkstatt', '120 cm, gesendet', 'ok']] } },
              { who: 'Werkstatt', does: 'Der Rahmen wird nach dem neuen Maß zugeschnitten. Er passt in die Öffnung der Wand.', screen: { title: 'Auftrag in der Werkstatt', rows: [['Öffnung in der Wand', '120 cm', 'plain'], ['Zugeschnittener Rahmen', '120 cm', 'ok']] } },
            ] },
            { label: 'Sendet sofort die vorhandene Schnittzeichnung', steps: [
              { who: 'Projektleitung', does: 'Die Warnung bleibt unbeachtet und die alte Zeichnung geht an die Werkstatt.', screen: { title: 'Fassade, Fenster 12', rows: [['Zeichnung der Architektur', '120 cm', 'ok'], ['Gebäudemodell am Bildschirm', '90 cm, altes Maß', 'wait'], ['Schnittzeichnung der Werkstatt', '90 cm, gesendet', 'stop']] } },
              { who: 'Werkstatt', does: 'Der Rahmen wird nach dem alten Maß zugeschnitten. Er ist zu schmal und muss neu gebaut werden.', screen: { title: 'Auftrag in der Werkstatt', rows: [['Öffnung in der Wand', '120 cm', 'plain'], ['Zugeschnittener Rahmen', '90 cm, zu schmal', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Zeichnen am Computer', text: 'Der Plan entsteht am Bildschirm. Das nennt man kurz CAD.' },
        { title: 'Gebäudemodell am Bildschirm', text: 'Das Modell zeigt Wände, Fenster und Maße zusammen. Das nennt man kurz BIM.' },
        { title: 'Zeichnung für die Maschine', text: 'Die Werkstatt übernimmt daraus die Maße für die Schneidemaschine. Das nennt man kurz CAM.' },
        { title: 'Warnung vor alten Zeichnungen', text: 'Ändert sich ein Maß, listet das System betroffene Zeichnungen auf. Die Projektleitung prüft jede einzelne.' },
      ],
      limits: ['Das Produkt entscheidet nicht, ob ein Gebäude sicher steht. Das berechnet eine zugelassene Fachperson.', 'Das Produkt kennt das echte Maß auf der Baustelle nicht. Das Team sollte vor dem Zuschnitt nachmessen.'],
    },
  },
  'education': {
    'tr-TR': {
      what: 'Bu ürünle okulların kayıtları, sınıfları ve ders saatlerini birlikte yönetmesi hedefleniyor. Koordinatör, bir sınıf dolunca bunu hemen görecek.',
      who: [
        { role: 'Eğitim koordinatörü', gain: 'Kayıt sayısını sınıftaki yer sayısıyla karşılaştırır.' },
        { role: 'Öğrenci', gain: 'Kendine uyan ders saatini seçer.' },
        { role: 'Öğretmen', gain: 'İlk dersten önce sınıf listesini görür.' },
      ],
      before: ['Kayıtlar bir defterde, sınıflar başka bir tabloda duruyor.', 'Sınıfın dolduğu ilk derste anlaşılıyor.', 'Görevli yeni saati öğrencilere tek tek telefonla soruyor.'],
      after: ['Kayıt ve sınıf aynı ekranda duruyor.', 'Koordinatör fazla kaydı ders başlamadan görüyor.', 'Öğrenci yeni saati kendisi seçiyor.'],
      flow: {
        title: '20 kişilik dil kursuna 28 kişi yazılıyor',
        story: 'Bir dil kursu salı akşamı için 20 kişilik sınıf açtı. Kursa 28 kişi yazıldı. Sekiz kişiye yer yok. Aynı sınıf cumartesi sabahı boş.',
        steps: [
          { who: 'Öğrenciler', does: 'Öğrenciler kursa internetten kaydolur.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', '20 kişilik yer var', 'plain'], ['Cumartesi 10.00 grubu', 'Açılmadı', 'plain']] } },
          { who: 'corecore', does: 'Sistem kayıt sayısının yer sayısını geçtiğini koordinatöre gösterir.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', 'Sekiz yer eksik', 'stop'], ['Cumartesi 10.00 grubu', 'Açılabilir', 'wait']] } },
        ],
        choice: {
          title: 'Koordinatör fazla kayıtlar için karar verir',
          options: [
            { label: 'İkinci grubu açar ve iki saat sunar', steps: [
              { who: 'Eğitim koordinatörü', does: 'Koordinatör cumartesi grubunu açar. Sistem iki saati öğrencilere gönderir.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', 'Seçim bekleniyor', 'wait'], ['Cumartesi 10.00 grubu', 'Açıldı, seçim bekleniyor', 'wait']] } },
              { who: 'Öğrenciler', does: 'Her öğrenci bir saat seçer. İki grupta da herkese yer vardır.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', '16 kişi', 'ok'], ['Cumartesi 10.00 grubu', '12 kişi', 'ok']] } },
            ] },
            { label: 'Herkesi salı grubuna yazar', steps: [
              { who: 'Eğitim koordinatörü', does: 'Koordinatör uyarıyı geçer ve bütün kayıtları onaylar.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', '28 kişi, 20 yer', 'stop'], ['Cumartesi 10.00 grubu', 'Açılmadı', 'plain']] } },
              { who: 'Öğretmen', does: 'İlk derste sekiz öğrenci ayakta kalır. Öğretmen derse başlayamaz ve koordinatörü arar.', screen: { title: 'Başlangıç düzeyi dil kursu', rows: [['Kayıtlı kişi', '28', 'plain'], ['Salı 18.00 grubu', 'Ders başlamadı', 'stop'], ['Cumartesi 10.00 grubu', 'Acele açılması gerekiyor', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kayıt ve yer sayısı', text: 'Ekran, her grubun kayıt sayısını yer sayısıyla birlikte gösterir. Grup dolunca koordinatör uyarı görür.' },
        { title: 'Ders saati seçimi', text: 'Koordinatör birkaç saat sunar. Öğrenci boş yeri olan saatlerden birini seçer.' },
        { title: 'Sınıf listesi', text: 'Öğretmen kendi grubundaki öğrencileri görür. Liste her yeni kayıtla güncellenir.' },
      ],
      limits: ['Ürün yeni grup açmaya kendi karar vermez. Kararı koordinatör verir.', 'Ürün öğrencinin ne kadar öğrendiğini ölçmez. Bunu öğretmen değerlendirir.'],
    },
    'en-GB': {
      what: 'This product is meant to help schools manage registrations, classes and lesson times together. Coordinators will see at once when a class is full.',
      who: [
        { role: 'Course coordinator', gain: 'Compares registrations with the number of seats.' },
        { role: 'Student', gain: 'Chooses a lesson time that fits.' },
        { role: 'Teacher', gain: 'Sees the class list before the first lesson.' },
      ],
      before: ['Registrations are in a notebook and classes in a separate spreadsheet.', 'Nobody notices a full class until the first lesson.', 'Staff phone students one by one about a new time.'],
      after: ['Registrations and classes are on the same screen.', 'The coordinator sees extra registrations before lessons start.', 'Students choose the new time themselves.'],
      flow: {
        title: '28 people register for a language course with 20 seats',
        story: 'A language school opened a class with 20 seats on Tuesday evening. 28 people registered. There is no seat for eight of them. The same room is free on Saturday morning.',
        steps: [
          { who: 'Students', does: 'Students register for the course online.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', '20 seats', 'plain'], ['Saturday 10:00 group', 'Not opened', 'plain']] } },
          { who: 'corecore', does: 'The system shows the coordinator that there are more registrations than seats.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', 'Eight seats short', 'stop'], ['Saturday 10:00 group', 'Can be opened', 'wait']] } },
        ],
        choice: {
          title: 'The coordinator decides about the extra registrations',
          options: [
            { label: 'Opens a second group and offers two times', steps: [
              { who: 'Course coordinator', does: 'The coordinator opens the Saturday group. The system sends both times to the students.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', 'Waiting for choices', 'wait'], ['Saturday 10:00 group', 'Opened, waiting for choices', 'wait']] } },
              { who: 'Students', does: 'Each student chooses a time. Both groups have a seat for everyone.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', '16 people', 'ok'], ['Saturday 10:00 group', '12 people', 'ok']] } },
            ] },
            { label: 'Puts everyone in the Tuesday group', steps: [
              { who: 'Course coordinator', does: 'The coordinator skips the warning and confirms every registration.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', '28 people, 20 seats', 'stop'], ['Saturday 10:00 group', 'Not opened', 'plain']] } },
              { who: 'Teacher', does: 'Eight students have no seat in the first lesson. The teacher cannot start and phones the coordinator.', screen: { title: 'Beginners’ language course', rows: [['People registered', '28', 'plain'], ['Tuesday 18:00 group', 'Lesson not started', 'stop'], ['Saturday 10:00 group', 'Has to be opened in a hurry', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Registrations and seats', text: 'The screen shows registrations and seats for each group. The coordinator sees a warning when a group is full.' },
        { title: 'Choosing a lesson time', text: 'The coordinator offers several times. Students choose one that still has seats.' },
        { title: 'Class list', text: 'Teachers see the students in their own group. The list is updated with each registration.' },
      ],
      limits: ['The product does not decide to open a new group. The coordinator decides.', 'The product does not measure how much a student has learned. The teacher judges that.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Schulen Anmeldungen, Gruppen und Zeiten gemeinsam verwalten. Die Koordination soll sofort sehen, wenn eine Gruppe voll ist.',
      who: [
        { role: 'Kurskoordination', gain: 'Vergleicht Anmeldungen mit der Zahl der Plätze.' },
        { role: 'Lernende', gain: 'Wählen die Kurszeit, die ihnen passt.' },
        { role: 'Lehrkraft', gain: 'Sieht die Namensliste vor der ersten Stunde.' },
      ],
      before: ['Anmeldungen stehen in einem Heft, Gruppen in einer anderen Tabelle.', 'Erst in der ersten Stunde fällt auf, dass Plätze fehlen.', 'Das Büro fragt neue Zeiten einzeln am Telefon ab.'],
      after: ['Anmeldungen und Gruppen stehen auf einem Bildschirm.', 'Die Koordination sieht zu viele Anmeldungen vor Kursbeginn.', 'Lernende wählen die neue Zeit selbst.'],
      flow: {
        title: '28 Anmeldungen für einen Sprachkurs mit 20 Plätzen',
        story: 'Eine Sprachschule bietet am Dienstagabend einen Kurs mit 20 Plätzen an. Es melden sich 28 Personen an. Für acht fehlt ein Platz. Am Samstagmorgen ist der Raum frei.',
        steps: [
          { who: 'Lernende', does: 'Die Lernenden melden sich im Internet an.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', '20 Plätze', 'plain'], ['Gruppe Samstag 10.00 Uhr', 'Nicht geöffnet', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt der Koordination, dass es mehr Anmeldungen als Plätze gibt.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', 'Acht Plätze fehlen', 'stop'], ['Gruppe Samstag 10.00 Uhr', 'Kann geöffnet werden', 'wait']] } },
        ],
        choice: {
          title: 'Die Koordination entscheidet über die weiteren Anmeldungen',
          options: [
            { label: 'Öffnet eine zweite Gruppe und bietet zwei Zeiten an', steps: [
              { who: 'Kurskoordination', does: 'Die Koordination öffnet die Gruppe am Samstag. Das System schickt allen beide Zeiten.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', 'Wartet auf Auswahl', 'wait'], ['Gruppe Samstag 10.00 Uhr', 'Geöffnet, wartet auf Auswahl', 'wait']] } },
              { who: 'Lernende', does: 'Alle wählen eine Zeit. In beiden Gruppen reicht der Platz.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', '16 Personen', 'ok'], ['Gruppe Samstag 10.00 Uhr', '12 Personen', 'ok']] } },
            ] },
            { label: 'Setzt alle in die Dienstagsgruppe', steps: [
              { who: 'Kurskoordination', does: 'Die Koordination übergeht die Warnung und bestätigt alle Anmeldungen.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', '28 Personen, 20 Plätze', 'stop'], ['Gruppe Samstag 10.00 Uhr', 'Nicht geöffnet', 'plain']] } },
              { who: 'Lehrkraft', does: 'In der ersten Stunde haben acht Personen keinen Platz. Der Unterricht beginnt nicht und die Koordination wird angerufen.', screen: { title: 'Sprachkurs für Anfänger', rows: [['Angemeldete Personen', '28', 'plain'], ['Gruppe Dienstag 18.00 Uhr', 'Unterricht nicht begonnen', 'stop'], ['Gruppe Samstag 10.00 Uhr', 'Muss eilig geöffnet werden', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Anmeldungen und Plätze', text: 'Der Bildschirm zeigt je Gruppe Anmeldungen und Plätze. Ist sie voll, erscheint eine Warnung.' },
        { title: 'Kurszeit wählen', text: 'Die Koordination bietet mehrere Zeiten an. Lernende wählen eine mit freien Plätzen.' },
        { title: 'Namensliste', text: 'Lehrkräfte sehen die Lernenden ihrer Gruppe. Die Liste ändert sich mit jeder Anmeldung.' },
      ],
      limits: ['Das Produkt öffnet keine Gruppe von selbst. Das entscheidet die Koordination.', 'Das Produkt misst nicht, wie viel jemand gelernt hat. Das beurteilt die Lehrkraft.'],
    },
  },
  'non-profits': {
    'tr-TR': {
      what: 'Bu ürün dernekler ve vakıflar için tasarlanıyor. Gelen bağışın hangi projede nasıl harcandığını göstermesi hedefleniyor.',
      who: [
        { role: 'Bağışçı', gain: 'Bağışının neye harcandığını açık bir özette okur.' },
        { role: 'Proje sorumlusu', gain: 'Her harcamayı ait olduğu bağışa bağlar.' },
        { role: 'Dernek yönetimi', gain: 'Her projede ne kadar para kaldığını görür.' },
      ],
      before: ['Faturalar bir klasörde karışık duruyor.', 'Bağışçı parasının nereye gittiğini soruyor ve günlerce bekliyor.', 'Sorumlu kalan parayı elle hesaplıyor.'],
      after: ['Her fatura projesine ve okuluna bağlı duruyor.', 'Sorumlu bağışçıya hazır özeti gönderiyor.', 'Sistem kalan parayı hesaplıyor.'],
      flow: {
        title: 'Bir bağışçı iki okula kitap alıyor',
        story: 'Bir bağışçı iki okulun kitapları için 1.000 avro verdi. Dernek kitapları aldı. Ekin şimdi harcamayı kaydedecek ve bağışçıya özet gönderecek.',
        steps: [
          { who: 'Ekin, proje sorumlusu', does: 'Ekin bağışı kitap projesine bağlar.', screen: { title: 'Okullara kitap projesi', rows: [['Gelen bağış', '1.000 avro', 'ok'], ['Meşe Okulu', 'Harcama yok', 'plain'], ['Nehir Okulu', 'Harcama yok', 'plain'], ['Kalan para', '1.000 avro', 'plain']] } },
          { who: 'corecore', does: 'Kitapçıdan 950 avroluk fatura gelir. Sistem harcamanın okullara ayrılmasını ister.', screen: { title: 'Okullara kitap projesi', rows: [['Gelen bağış', '1.000 avro', 'ok'], ['Meşe Okulu', 'Tutar bekleniyor', 'wait'], ['Nehir Okulu', 'Tutar bekleniyor', 'wait'], ['Kalan para', '50 avro', 'plain']] } },
        ],
        choice: {
          title: 'Ekin faturayı kaydeder',
          options: [
            { label: 'Her okulun tutarını ayrı yazar', steps: [
              { who: 'Ekin, proje sorumlusu', does: 'Ekin faturaya bakar ve iki okulun tutarını ayrı ayrı yazar.', screen: { title: 'Okullara kitap projesi', rows: [['Gelen bağış', '1.000 avro', 'ok'], ['Meşe Okulu', '600 avro', 'ok'], ['Nehir Okulu', '350 avro', 'ok'], ['Kalan para', '50 avro', 'ok']] } },
              { who: 'Bağışçı', does: 'Bağışçı özeti açar. Her okula ne kadar harcandığını ve kalan parayı okur.', screen: { title: 'Bağışçıya giden özet', rows: [['Meşe Okulu', '600 avro, faturası var', 'ok'], ['Nehir Okulu', '350 avro, faturası var', 'ok'], ['Kalan para', '50 avro, yeni kitaplar için', 'plain']] } },
            ] },
            { label: 'Toplam tutarı tek okula yazar', steps: [
              { who: 'Ekin, proje sorumlusu', does: 'Ekin acele eder ve bütün faturayı Meşe Okulu’na yazar.', screen: { title: 'Okullara kitap projesi', rows: [['Gelen bağış', '1.000 avro', 'ok'], ['Meşe Okulu', '950 avro', 'stop'], ['Nehir Okulu', 'Harcama yok', 'stop'], ['Kalan para', '50 avro', 'plain']] } },
              { who: 'Bağışçı', does: 'Bağışçı, Nehir Okulu’na kitap alınmadığını sanır. Derneği arar ve açıklama ister.', screen: { title: 'Bağışçıya giden özet', rows: [['Meşe Okulu', '950 avro', 'stop'], ['Nehir Okulu', 'Kitap alınmamış görünüyor', 'stop'], ['Kalan para', '50 avro', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Bağışı projeye bağlama', text: 'Sorumlu, bağışın hangi iş için verildiğini yazar. Harcamalar o bağıştan düşer.' },
        { title: 'Faturalı harcama kaydı', text: 'Her harcamanın yanında faturası durur. Faturası eksik harcama listede ayrı görünür.' },
        { title: 'Bağışçı özeti', text: 'Özet bağışı, harcamayı ve kalan parayı gösterir. Sorumlu özeti göndermeden önce okur.' },
      ],
      limits: ['Ürün, paranın hangi okula harcanacağına karar vermez. Bu kararı dernek verir.', 'Ürün resmî mali denetimin yerini tutmaz. Kayıtları yetkili kişiler ayrıca inceler.'],
    },
    'en-GB': {
      what: 'This product is designed for charities and foundations. It is meant to show which project received a donation and how it was spent.',
      who: [
        { role: 'Donor', gain: 'Reads in a clear summary what the donation paid for.' },
        { role: 'Project lead', gain: 'Links each expense to the donation it belongs to.' },
        { role: 'Charity board', gain: 'Sees how much money is left in each project.' },
      ],
      before: ['Invoices lie mixed together in a folder.', 'A donor asks where the money went and waits for days.', 'The lead works out the remaining money by hand.'],
      after: ['Each invoice is linked to its project and school.', 'The lead sends the donor a ready summary.', 'The system works out the remaining money.'],
      flow: {
        title: 'A donor pays for books at two schools',
        story: 'A donor gave 1,000 euros for books at two schools. The charity has bought the books. Ekin will now record the spending and send the donor a summary.',
        steps: [
          { who: 'Ekin, project lead', does: 'Ekin links the donation to the book project.', screen: { title: 'Books for schools project', rows: [['Donation received', '1,000 euros', 'ok'], ['Oak School', 'Nothing spent', 'plain'], ['River School', 'Nothing spent', 'plain'], ['Money left', '1,000 euros', 'plain']] } },
          { who: 'corecore', does: 'An invoice for 950 euros arrives from the bookshop. The system asks to split it by school.', screen: { title: 'Books for schools project', rows: [['Donation received', '1,000 euros', 'ok'], ['Oak School', 'Waiting for the amount', 'wait'], ['River School', 'Waiting for the amount', 'wait'], ['Money left', '50 euros', 'plain']] } },
        ],
        choice: {
          title: 'Ekin records the invoice',
          options: [
            { label: 'Enters the amount for each school', steps: [
              { who: 'Ekin, project lead', does: 'Ekin checks the invoice and enters an amount for each of the two schools.', screen: { title: 'Books for schools project', rows: [['Donation received', '1,000 euros', 'ok'], ['Oak School', '600 euros', 'ok'], ['River School', '350 euros', 'ok'], ['Money left', '50 euros', 'ok']] } },
              { who: 'Donor', does: 'The donor opens the summary. It shows the spending for each school and the money left.', screen: { title: 'Summary for the donor', rows: [['Oak School', '600 euros, with invoice', 'ok'], ['River School', '350 euros, with invoice', 'ok'], ['Money left', '50 euros, for more books', 'plain']] } },
            ] },
            { label: 'Enters the full amount for one school', steps: [
              { who: 'Ekin, project lead', does: 'Ekin is in a hurry and enters the whole invoice for Oak School.', screen: { title: 'Books for schools project', rows: [['Donation received', '1,000 euros', 'ok'], ['Oak School', '950 euros', 'stop'], ['River School', 'Nothing spent', 'stop'], ['Money left', '50 euros', 'plain']] } },
              { who: 'Donor', does: 'The donor thinks River School got no books. The donor phones the charity for an explanation.', screen: { title: 'Summary for the donor', rows: [['Oak School', '950 euros', 'stop'], ['River School', 'Looks as if no books were bought', 'stop'], ['Money left', '50 euros', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Linking a donation to a project', text: 'The lead notes what a donation was given for. Expenses are taken from that donation.' },
        { title: 'Expenses with invoices', text: 'Each expense has its invoice beside it. Expenses without an invoice stand out in the list.' },
        { title: 'Summary for donors', text: 'The summary shows the donation, the spending and the money left. The lead reads it before sending.' },
      ],
      limits: ['The product does not decide which school the money is spent on. The charity decides.', 'The product does not replace an official audit. Qualified people check the records separately.'],
    },
    'de-DE': {
      what: 'Dieses Produkt ist für Vereine und Stiftungen gedacht. Es soll zeigen, in welches Projekt eine Spende floss und wofür sie ausgegeben wurde.',
      who: [
        { role: 'Spenderin oder Spender', gain: 'Liest in einer klaren Übersicht, wofür die Spende verwendet wurde.' },
        { role: 'Projektleitung', gain: 'Ordnet jede Ausgabe der passenden Spende zu.' },
        { role: 'Vereinsvorstand', gain: 'Sieht, wie viel Geld in jedem Projekt übrig ist.' },
      ],
      before: ['Rechnungen liegen ungeordnet in einem Ordner.', 'Wer nach der eigenen Spende fragt, wartet tagelang.', 'Der Restbetrag wird von Hand ausgerechnet.'],
      after: ['Jede Rechnung ist Projekt und Schule zugeordnet.', 'Die Projektleitung schickt eine fertige Übersicht.', 'Das System rechnet den Restbetrag aus.'],
      flow: {
        title: 'Eine Spende bezahlt Bücher für zwei Schulen',
        story: 'Eine Spenderin gab 1.000 Euro für Bücher an zwei Schulen. Der Verein hat die Bücher gekauft. Ekin trägt nun die Ausgaben ein und schickt ihr eine Übersicht.',
        steps: [
          { who: 'Ekin, Projektleitung', does: 'Ekin ordnet die Spende dem Bücherprojekt zu.', screen: { title: 'Projekt „Bücher für Schulen“', rows: [['Erhaltene Spende', '1.000 Euro', 'ok'], ['Eichenschule', 'Keine Ausgaben', 'plain'], ['Flussschule', 'Keine Ausgaben', 'plain'], ['Restbetrag', '1.000 Euro', 'plain']] } },
          { who: 'corecore', does: 'Die Buchhandlung schickt eine Rechnung über 950 Euro. Das System bittet um die Aufteilung nach Schulen.', screen: { title: 'Projekt „Bücher für Schulen“', rows: [['Erhaltene Spende', '1.000 Euro', 'ok'], ['Eichenschule', 'Betrag fehlt noch', 'wait'], ['Flussschule', 'Betrag fehlt noch', 'wait'], ['Restbetrag', '50 Euro', 'plain']] } },
        ],
        choice: {
          title: 'Ekin trägt die Rechnung ein',
          options: [
            { label: 'Trägt den Betrag je Schule ein', steps: [
              { who: 'Ekin, Projektleitung', does: 'Ekin prüft die Rechnung und trägt für jede Schule einen Betrag ein.', screen: { title: 'Projekt „Bücher für Schulen“', rows: [['Erhaltene Spende', '1.000 Euro', 'ok'], ['Eichenschule', '600 Euro', 'ok'], ['Flussschule', '350 Euro', 'ok'], ['Restbetrag', '50 Euro', 'ok']] } },
              { who: 'Spenderin', does: 'Die Spenderin öffnet die Übersicht. Sie zeigt die Ausgaben je Schule und den Restbetrag.', screen: { title: 'Übersicht für die Spenderin', rows: [['Eichenschule', '600 Euro, mit Rechnung', 'ok'], ['Flussschule', '350 Euro, mit Rechnung', 'ok'], ['Restbetrag', '50 Euro, für weitere Bücher', 'plain']] } },
            ] },
            { label: 'Trägt den ganzen Betrag bei einer Schule ein', steps: [
              { who: 'Ekin, Projektleitung', does: 'Ekin hat es eilig und trägt die ganze Rechnung bei der Eichenschule ein.', screen: { title: 'Projekt „Bücher für Schulen“', rows: [['Erhaltene Spende', '1.000 Euro', 'ok'], ['Eichenschule', '950 Euro', 'stop'], ['Flussschule', 'Keine Ausgaben', 'stop'], ['Restbetrag', '50 Euro', 'plain']] } },
              { who: 'Spenderin', does: 'Die Spenderin glaubt, die Flussschule habe keine Bücher bekommen. Sie ruft an und bittet um Erklärung.', screen: { title: 'Übersicht für die Spenderin', rows: [['Eichenschule', '950 Euro', 'stop'], ['Flussschule', 'Scheinbar keine Bücher gekauft', 'stop'], ['Restbetrag', '50 Euro', 'plain']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Spende einem Projekt zuordnen', text: 'Die Projektleitung trägt den Zweck der Spende ein. Ausgaben werden davon abgezogen.' },
        { title: 'Ausgaben mit Rechnung', text: 'Neben jeder Ausgabe liegt die Rechnung. Ausgaben ohne Rechnung fallen in der Liste auf.' },
        { title: 'Übersicht für Spendende', text: 'Die Übersicht zeigt Spende, Ausgaben und Restbetrag. Die Projektleitung liest sie vor dem Versand.' },
      ],
      limits: ['Das Produkt entscheidet nicht, welche Schule Geld bekommt. Das entscheidet der Verein.', 'Das Produkt ersetzt keine amtliche Prüfung der Finanzen. Zuständige Fachleute prüfen die Unterlagen gesondert.'],
    },
  },
  'real-estate': {
    'tr-TR': {
      what: 'Bu ürün emlak ofisleri için tasarlanıyor. Müşterinin isteğine uyan evi bulmayı ve ev ziyaretini planlamayı kolaylaştırması hedefleniyor.',
      who: [
        { role: 'Emlak danışmanı', gain: 'Müşteriye uyan evleri kısa bir listede görür.' },
        { role: 'Ev arayan kişi', gain: 'Yalnız isteğine uyan evleri gezer.' },
      ],
      before: ['Ev bilgileri danışmanın defterinde duruyor.', 'Müşteri, asansörün olmadığını kapıda öğreniyor.', 'İki danışman aynı evin anahtarını aynı saatte istiyor.'],
      after: ['Kira, kat ve asansör bilgisi ev kaydında yazıyor.', 'Danışman uymayan evi ziyaretten önce eliyor.', 'Takvim anahtarın kimde olduğunu gösteriyor.'],
      flow: {
        title: 'Bir müşteri asansörlü daire arıyor',
        story: 'Can merdiven çıkmakta zorlanıyor ve asansörlü bir daire arıyor. Aylık kira için en çok 900 avro ayırabiliyor. Ada’nın listesinde 24 kiralık daire var.',
        steps: [
          { who: 'Ada, danışman', does: 'Ada, Can’ın iki isteğini arama ekranına yazar.', screen: { title: 'Kiralık daire araması', rows: [['Aylık kira, en çok 900 avro', '24 daire aranıyor', 'plain'], ['Asansör', 'Gerekli', 'plain'], ['Cumartesi ziyaretleri', 'Yok', 'plain']] } },
          { who: 'corecore', does: 'Sistem kirası uygun altı daireyi bulur. Bunların ikisinde asansör var.', screen: { title: 'Kiralık daire araması', rows: [['Aylık kira, en çok 900 avro', 'Altı daire uyuyor', 'ok'], ['Asansör', 'Yalnız ikisinde var', 'wait'], ['Cumartesi ziyaretleri', 'Planlanacak', 'wait']] } },
        ],
        choice: {
          title: 'Ada cumartesi günü gezilecek daireleri seçer',
          options: [
            { label: 'İki isteğe de uyan daireleri seçer', steps: [
              { who: 'Ada, danışman', does: 'Ada iki daire için aynı güne iki ziyaret saati yazar.', screen: { title: 'Kiralık daire araması', rows: [['Aylık kira, en çok 900 avro', 'İki daire de uyuyor', 'ok'], ['Asansör', 'İkisinde de var', 'ok'], ['Cumartesi ziyaretleri', '14.00 ve 15.30', 'ok']] } },
              { who: 'Can, ev arayan kişi', does: 'Can iki daireyi de asansörle çıkıp gezer. Ada, Can’ın notlarını kaydeder.', screen: { title: 'Ziyaret sonucu', rows: [['14.00 ziyareti', 'Gezdi, mutfak küçük', 'plain'], ['15.30 ziyareti', 'Gezdi, yeniden görmek istiyor', 'ok']] } },
            ] },
            { label: 'Yalnız kiraya bakıp seçer', steps: [
              { who: 'Ada, danışman', does: 'Ada en ucuz iki daireyi seçer. Asansör satırına bakmaz.', screen: { title: 'Kiralık daire araması', rows: [['Aylık kira, en çok 900 avro', 'İki daire de uyuyor', 'ok'], ['Asansör', 'İkisinde de yok', 'stop'], ['Cumartesi ziyaretleri', '14.00 ve 15.30', 'plain']] } },
              { who: 'Can, ev arayan kişi', does: 'Can dördüncü kata çıkamaz ve ilk daireyi göremez. İkinci ziyareti de iptal eder.', screen: { title: 'Ziyaret sonucu', rows: [['14.00 ziyareti', 'Daireye çıkamadı', 'stop'], ['15.30 ziyareti', 'İptal edildi', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'İsteğe göre arama', text: 'Danışman kira, kat ve asansör gibi istekleri yazar. Sistem uyan evleri listeler.' },
        { title: 'Ziyaret takvimi', text: 'Takvim ziyaretin saatini, evini ve danışmanını gösterir. Anahtarı kimin getireceği de yazar.' },
        { title: 'Ziyaret notları', text: 'Danışman, müşterinin beğendiği ve beğenmediği yönleri yazar. Sonraki aramada bu notlara bakar.' },
      ],
      limits: ['Ürün evin değerini belirlemez ve kira önermez. Fiyatı ev sahibi ile müşteri konuşur.', 'Ürün evin gerçek durumunu göremez. Danışmanın yazdığı bilgiyi gösterir.'],
    },
    'en-GB': {
      what: 'This product is designed for estate agencies. It is meant to help find homes that suit a customer and plan the viewings.',
      who: [
        { role: 'Estate agent', gain: 'Sees the homes that fit a customer in a short list.' },
        { role: 'Person looking for a home', gain: 'Only visits homes that fit their wishes.' },
      ],
      before: ['Details of homes are in the agent’s notebook.', 'The customer finds out at the door that the building only has stairs.', 'Two agents want the key to the same home at the same time.'],
      after: ['Each record notes the rent, the floor and whether there is a lift.', 'The agent rules out an unsuitable home before the viewing.', 'The calendar shows who has the key.'],
      flow: {
        title: 'A customer is looking for a home with a lift',
        story: 'Can finds stairs difficult and is looking for a home with a lift. Can is able to pay up to 900 euros a month. Ada has 24 flats to rent in the list.',
        steps: [
          { who: 'Ada, agent', does: 'Ada enters Can’s two wishes on the search screen.', screen: { title: 'Search for a home to rent', rows: [['Monthly rent, up to 900 euros', 'Searching 24 flats', 'plain'], ['Home with a lift', 'Needed', 'plain'], ['Viewings on Saturday', 'None', 'plain']] } },
          { who: 'corecore', does: 'The system finds six flats at the right rent. Two of them have a lift.', screen: { title: 'Search for a home to rent', rows: [['Monthly rent, up to 900 euros', 'Six flats fit', 'ok'], ['Home with a lift', 'Only two have one', 'wait'], ['Viewings on Saturday', 'To be planned', 'wait']] } },
        ],
        choice: {
          title: 'Ada chooses the flats to view on Saturday',
          options: [
            { label: 'Chooses the flats that fit both wishes', steps: [
              { who: 'Ada, agent', does: 'Ada enters two viewing times on the same day, one for each home.', screen: { title: 'Search for a home to rent', rows: [['Monthly rent, up to 900 euros', 'Both flats fit', 'ok'], ['Home with a lift', 'Both have one', 'ok'], ['Viewings on Saturday', '14:00 and 15:30', 'ok']] } },
              { who: 'Can, looking for a home', does: 'Can uses a lift to reach and view both flats. Ada saves Can’s comments.', screen: { title: 'Viewing results', rows: [['14:00 viewing', 'Viewed, small kitchen', 'plain'], ['15:30 viewing', 'Viewed, wants to see it again', 'ok']] } },
            ] },
            { label: 'Chooses by rent alone', steps: [
              { who: 'Ada, agent', does: 'Ada chooses the two cheapest flats and does not check for a lift.', screen: { title: 'Search for a home to rent', rows: [['Monthly rent, up to 900 euros', 'Both flats fit', 'ok'], ['Home with a lift', 'Neither has one', 'stop'], ['Viewings on Saturday', '14:00 and 15:30', 'plain']] } },
              { who: 'Can, looking for a home', does: 'Can cannot climb to the fourth floor and does not see the first home. Can cancels the second viewing too.', screen: { title: 'Viewing results', rows: [['14:00 viewing', 'Could not get upstairs', 'stop'], ['15:30 viewing', 'Cancelled', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Search by wishes', text: 'The agent enters wishes such as the rent, the floor or a lift. The system lists the homes that fit.' },
        { title: 'Calendar of viewings', text: 'The calendar shows the time, the home and the agent for each viewing. It also says who brings the key.' },
        { title: 'Notes from viewings', text: 'The agent notes what the customer liked and disliked. The notes help with the next search.' },
      ],
      limits: ['The product does not value a home or suggest a rent. The owner and the customer agree on the price.', 'The product cannot see the real condition of a home. It shows what the agent has entered.'],
    },
    'de-DE': {
      what: 'Dieses Produkt ist für Immobilienbüros gedacht. Es soll helfen, passende Wohnungen zu finden und Besichtigungen zu planen.',
      who: [
        { role: 'Immobilienberatung', gain: 'Sieht passende Wohnungen in einer kurzen Liste.' },
        { role: 'Wohnungssuchende', gain: 'Besichtigen nur Wohnungen, die zu ihren Wünschen passen.' },
      ],
      before: ['Angaben zu Wohnungen stehen im Notizbuch der Beratung.', 'Dass ein Aufzug fehlt, zeigt sich erst vor der Haustür.', 'Zwei Personen brauchen zur gleichen Zeit denselben Schlüssel.'],
      after: ['Miete, Stockwerk und Aufzug stehen bei jeder Wohnung.', 'Unpassende Wohnungen fallen vor der Besichtigung weg.', 'Der Kalender zeigt, wer den Schlüssel hat.'],
      flow: {
        title: 'Ein Kunde sucht eine Wohnung mit Aufzug',
        story: 'Can fällt das Treppensteigen schwer und sucht eine Wohnung mit Aufzug. Die Miete darf höchstens 900 Euro betragen. Ada hat 24 Mietwohnungen in der Liste.',
        steps: [
          { who: 'Ada, Immobilienbüro', does: 'Ada trägt Cans zwei Wünsche in die Suche ein.', screen: { title: 'Suche nach einer Mietwohnung', rows: [['Monatsmiete bis 900 Euro', 'Suche in 24 Wohnungen', 'plain'], ['Aufzug', 'Erforderlich', 'plain'], ['Besichtigungen am Samstag', 'Keine', 'plain']] } },
          { who: 'corecore', does: 'Das System findet sechs Wohnungen mit passender Miete. Zwei davon haben einen Aufzug.', screen: { title: 'Suche nach einer Mietwohnung', rows: [['Monatsmiete bis 900 Euro', 'Sechs Wohnungen passen', 'ok'], ['Aufzug', 'Nur zwei haben einen', 'wait'], ['Besichtigungen am Samstag', 'Noch zu planen', 'wait']] } },
        ],
        choice: {
          title: 'Ada wählt die Wohnungen für Samstag aus',
          options: [
            { label: 'Wählt Wohnungen, die beide Wünsche erfüllen', steps: [
              { who: 'Ada, Immobilienbüro', does: 'Ada trägt für beide Wohnungen Termine am selben Tag ein.', screen: { title: 'Suche nach einer Mietwohnung', rows: [['Monatsmiete bis 900 Euro', 'Beide Wohnungen passen', 'ok'], ['Aufzug', 'Beide haben einen', 'ok'], ['Besichtigungen am Samstag', '14.00 und 15.30 Uhr', 'ok']] } },
              { who: 'Can, auf Wohnungssuche', does: 'Can fährt mit dem Aufzug und sieht beide Wohnungen an. Ada speichert Cans Anmerkungen.', screen: { title: 'Ergebnis der Besichtigungen', rows: [['Besichtigung 14.00 Uhr', 'Gesehen, Küche klein', 'plain'], ['Besichtigung 15.30 Uhr', 'Gesehen, möchte noch einmal hin', 'ok']] } },
            ] },
            { label: 'Achtet bei der Auswahl nur auf die Miete', steps: [
              { who: 'Ada, Immobilienbüro', does: 'Ada wählt die zwei günstigsten Wohnungen und übersieht die Zeile zum Aufzug.', screen: { title: 'Suche nach einer Mietwohnung', rows: [['Monatsmiete bis 900 Euro', 'Beide Wohnungen passen', 'ok'], ['Aufzug', 'Beide haben keinen', 'stop'], ['Besichtigungen am Samstag', '14.00 und 15.30 Uhr', 'plain']] } },
              { who: 'Can, auf Wohnungssuche', does: 'Can schafft es nicht in den vierten Stock und sieht die erste Wohnung nicht. Auch die zweite Besichtigung fällt aus.', screen: { title: 'Ergebnis der Besichtigungen', rows: [['Besichtigung 14.00 Uhr', 'Wohnung nicht erreicht', 'stop'], ['Besichtigung 15.30 Uhr', 'Abgesagt', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Suche nach Wünschen', text: 'Wünsche wie Miete, Stockwerk und Aufzug werden eingetragen. Das System listet passende Wohnungen auf.' },
        { title: 'Kalender für Besichtigungen', text: 'Der Kalender zeigt Uhrzeit, Wohnung und Begleitung. Er nennt auch, wer den Schlüssel mitbringt.' },
        { title: 'Notizen zur Besichtigung', text: 'Notiert wird, was gefallen hat und was nicht. Das hilft bei der nächsten Suche.' },
      ],
      limits: ['Das Produkt schätzt keine Wohnung und schlägt keine Miete vor. Den Preis vereinbaren beide Seiten.', 'Das Produkt sieht den echten Zustand einer Wohnung nicht. Es zeigt, was das Büro eingetragen hat.'],
    },
  },
};
