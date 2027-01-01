/** Format and rules: ./README.md */
export const work = {
  'business-telephony': {
    'tr-TR': {
      what: 'Bu ürünle şirket telefonlarının internet üzerinden çalışması hedefleniyor. Gelen arama, o saatte açık olan şubeye gidecek.',
      who: [
        { role: 'Arayan müşteri', gain: 'Kapalı şubeyi boşuna çaldırmaz.' },
        { role: 'Çağrı merkezi yöneticisi', gain: 'Aramaların saat saat nereye gittiğini görür.' },
        { role: 'Şube çalışanı', gain: 'Mesai bitince telefonu başka şubeye elle aktarmaz.' },
      ],
      before: ['Şube erken kapanınca telefon boş odada çalıyor.', 'Çalışan her kapanışta telefonu elle yönlendiriyor.', 'Yönetici cevapsız aramayı müşteri şikâyet edince öğreniyor.'],
      after: ['Arama, o saatte açık olan şubede çalıyor.', 'Yönetici şubenin saatini ve yönlendirmeyi bir kez yazıyor.', 'Yönetici cevapsız aramayı aynı gün listede görüyor.'],
      flow: {
        title: 'Liman şubesi cuma günü erken kapanıyor',
        story: 'Liman şubesi cuma günü saat 15.00’te kapanacak. Müşteriler o saatten sonra da servis için arıyor. Merkez şubesi akşama kadar açık.',
        steps: [
          { who: 'Çağrı merkezi yöneticisi', does: 'Yönetici, Liman şubesinin cuma günkü kapanış saatini yazar.', screen: { title: 'Liman şubesinin telefonu', rows: [['Şube', '15.00’te kapanıyor', 'ok'], ['15.00 öncesi aramalar', 'Liman şubesi', 'plain'], ['15.00 sonrası aramalar', 'Liman şubesi', 'plain']] } },
          { who: 'corecore', does: 'Sistem, kapanıştan sonraki aramaların kapalı şubeye gideceğini gösterir.', screen: { title: 'Liman şubesinin telefonu', rows: [['Şube', '15.00’te kapanıyor', 'ok'], ['15.00 öncesi aramalar', 'Liman şubesi', 'ok'], ['15.00 sonrası aramalar', 'Açık şube seçilmedi', 'wait']] } },
        ],
        choice: {
          title: 'Yönetici, kapanıştan sonraki aramalara karar verir',
          options: [
            { label: 'Aramaları Merkez şubesine yönlendirir', steps: [
              { who: 'Çağrı merkezi yöneticisi', does: 'Yönetici, kapanıştan sonrası için Merkez şubesini seçer.', screen: { title: 'Liman şubesinin telefonu', rows: [['Şube', '15.00’te kapanıyor', 'ok'], ['15.00 öncesi aramalar', 'Liman şubesi', 'ok'], ['15.00 sonrası aramalar', 'Merkez şubesi', 'ok']] } },
              { who: 'Merkez şubesi çalışanı', does: 'Müşteri, Liman şubesinin numarasını arar. Merkez şubesi telefonu açar.', screen: { title: 'Gelen arama', rows: [['Aranan numara', 'Liman şubesi', 'plain'], ['Arama saati', '16.10', 'plain'], ['Cevaplayan', 'Merkez şubesi', 'ok']] } },
            ] },
            { label: 'Aramaları Liman şubesinde bırakır', steps: [
              { who: 'Çağrı merkezi yöneticisi', does: 'Yönetici kapanış saatini kaydeder ve başka şube seçmez.', screen: { title: 'Liman şubesinin telefonu', rows: [['Şube', '15.00’te kapanıyor', 'ok'], ['15.00 öncesi aramalar', 'Liman şubesi', 'ok'], ['15.00 sonrası aramalar', 'Kapalı şubede çalacak', 'stop']] } },
              { who: 'corecore', does: 'Müşteri arar ve telefonu kimse açmaz. Sistem aramayı cevapsız aramalar listesine yazar.', screen: { title: 'Cevapsız aramalar', rows: [['Aranan numara', 'Liman şubesi', 'plain'], ['Arama saati', '16.10', 'plain'], ['Yapılacak iş', 'Müşteriyi geri arayın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Saate göre yönlendirme', text: 'Yönetici her şubenin açılış ve kapanış saatini yazar. Arama, o saat için seçilen şubeye gider.' },
        { title: 'Değişmeyen numara', text: 'Müşteri hep bildiği numarayı arar. Yönlendirme arka planda olur.' },
        { title: 'Cevapsız arama listesi', text: 'Liste, cevapsız aramanın saatini ve şubesini gösterir. Ekip müşteriyi bu listeden geri arar.' },
      ],
      limits: ['Ürün, hangi şubenin nöbetçi olacağına karar vermez. Bu kararı yönetici verir.', 'Telefonlar internet üzerinden çalışır. İnternet kesilirse şube bu telefonlarla görüşme yapamaz.'],
    },
    'en-GB': {
      what: 'This product is meant to run company phones over the internet. An incoming call will go to a branch that is open at that hour.',
      who: [
        { role: 'Customer on the phone', gain: 'Does not ring a closed branch for nothing.' },
        { role: 'Call centre manager', gain: 'Sees where calls go at each hour.' },
        { role: 'Branch employee', gain: 'Does not have to forward the phone by hand at closing time.' },
      ],
      before: ['When a branch closes early, the phone rings in an empty room.', 'An employee forwards the phone by hand at every closing.', 'The manager learns about a missed call when the customer complains.'],
      after: ['The call rings in a branch that is open at that hour.', 'The manager enters the branch hours and the forwarding once.', 'The manager sees a missed call in the list the same day.'],
      flow: {
        title: 'The harbour branch closes early on Friday',
        story: 'The harbour branch will close at 15:00 on Friday. Customers still call for repairs after that. The central branch stays open until the evening.',
        steps: [
          { who: 'Call centre manager', does: 'The manager enters Friday’s closing time for the harbour branch.', screen: { title: 'Harbour branch phone', rows: [['Branch', 'Closes at 15:00', 'ok'], ['Calls before 15:00', 'Harbour branch', 'plain'], ['Calls after 15:00', 'Harbour branch', 'plain']] } },
          { who: 'corecore', does: 'The system shows that later calls would go to a closed branch.', screen: { title: 'Harbour branch phone', rows: [['Branch', 'Closes at 15:00', 'ok'], ['Calls before 15:00', 'Harbour branch', 'ok'], ['Calls after 15:00', 'No open branch chosen', 'wait']] } },
        ],
        choice: {
          title: 'The manager decides about calls after closing',
          options: [
            { label: 'Forwards the calls to the central branch', steps: [
              { who: 'Call centre manager', does: 'The manager chooses the central branch for the time after closing.', screen: { title: 'Harbour branch phone', rows: [['Branch', 'Closes at 15:00', 'ok'], ['Calls before 15:00', 'Harbour branch', 'ok'], ['Calls after 15:00', 'Central branch', 'ok']] } },
              { who: 'Central branch employee', does: 'A customer dials the harbour branch number. The central branch answers.', screen: { title: 'Incoming call', rows: [['Number dialled', 'Harbour branch', 'plain'], ['Time of call', '16:10', 'plain'], ['Answered by', 'Central branch', 'ok']] } },
            ] },
            { label: 'Leaves the calls at the harbour branch', steps: [
              { who: 'Call centre manager', does: 'The manager saves the closing time and chooses no other branch.', screen: { title: 'Harbour branch phone', rows: [['Branch', 'Closes at 15:00', 'ok'], ['Calls before 15:00', 'Harbour branch', 'ok'], ['Calls after 15:00', 'Will ring in a closed branch', 'stop']] } },
              { who: 'corecore', does: 'A customer calls and nobody answers. The system adds the call to the missed calls list.', screen: { title: 'Missed calls', rows: [['Number dialled', 'Harbour branch', 'plain'], ['Time of call', '16:10', 'plain'], ['Next task', 'Call the customer back', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Forwarding by time of day', text: 'The manager enters opening and closing times for each branch. The call goes to the branch chosen for that hour.' },
        { title: 'The number stays the same', text: 'Customers always dial the number they know. Forwarding happens in the background.' },
        { title: 'List of missed calls', text: 'The list shows the time and branch of each missed call. The team calls customers back from this list.' },
      ],
      limits: ['The product does not decide which branch is on duty. The manager makes that decision.', 'The phones work over the internet. Without internet, a branch cannot make calls with them.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Firmentelefone über das Internet laufen. Ein Anruf soll in einer Filiale ankommen, die gerade geöffnet ist.',
      who: [
        { role: 'Anrufende Kundschaft', gain: 'Ruft nicht vergeblich in einer geschlossenen Filiale an.' },
        { role: 'Leitung des Callcenters', gain: 'Sieht für jede Uhrzeit, wohin Anrufe gehen.' },
        { role: 'Team der Filiale', gain: 'Muss das Telefon nach Feierabend nicht von Hand umleiten.' },
      ],
      before: ['Schließt eine Filiale früher, klingelt das Telefon im leeren Raum.', 'Jemand leitet das Telefon bei jeder Schließung von Hand um.', 'Die Leitung erfährt von verpassten Anrufen erst durch Beschwerden.'],
      after: ['Der Anruf klingelt in einer Filiale, die gerade geöffnet ist.', 'Die Leitung trägt Öffnungszeit und Umleitung einmal ein.', 'Die Leitung sieht verpasste Anrufe am selben Tag in der Liste.'],
      flow: {
        title: 'Die Filiale Hafen schließt am Freitag früher',
        story: 'Die Filiale Hafen schließt am Freitag um 15.00 Uhr. Danach rufen weiter Kunden wegen Reparaturen an. Die Filiale Zentrum bleibt bis zum Abend geöffnet.',
        steps: [
          { who: 'Leitung des Callcenters', does: 'Die Leitung trägt die Schließzeit der Filiale Hafen für Freitag ein.', screen: { title: 'Telefon der Filiale Hafen', rows: [['Filiale', 'Schließt um 15.00 Uhr', 'ok'], ['Anrufe vor 15.00 Uhr', 'Filiale Hafen', 'plain'], ['Anrufe nach 15.00 Uhr', 'Filiale Hafen', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt, dass spätere Anrufe in der geschlossenen Filiale ankommen.', screen: { title: 'Telefon der Filiale Hafen', rows: [['Filiale', 'Schließt um 15.00 Uhr', 'ok'], ['Anrufe vor 15.00 Uhr', 'Filiale Hafen', 'ok'], ['Anrufe nach 15.00 Uhr', 'Keine offene Filiale gewählt', 'wait']] } },
        ],
        choice: {
          title: 'Die Leitung entscheidet über Anrufe nach der Schließung',
          options: [
            { label: 'Leitet die Anrufe an die Filiale Zentrum weiter', steps: [
              { who: 'Leitung des Callcenters', does: 'Die Leitung wählt für die Zeit danach die Filiale Zentrum.', screen: { title: 'Telefon der Filiale Hafen', rows: [['Filiale', 'Schließt um 15.00 Uhr', 'ok'], ['Anrufe vor 15.00 Uhr', 'Filiale Hafen', 'ok'], ['Anrufe nach 15.00 Uhr', 'Filiale Zentrum', 'ok']] } },
              { who: 'Team der Filiale Zentrum', does: 'Eine Kundin wählt die Nummer der Filiale Hafen. Die Filiale Zentrum nimmt ab.', screen: { title: 'Eingehender Anruf', rows: [['Gewählte Nummer', 'Filiale Hafen', 'plain'], ['Uhrzeit', '16.10 Uhr', 'plain'], ['Angenommen von', 'Filiale Zentrum', 'ok']] } },
            ] },
            { label: 'Lässt die Anrufe bei der Filiale Hafen', steps: [
              { who: 'Leitung des Callcenters', does: 'Die Leitung speichert die Schließzeit und wählt keine andere Filiale.', screen: { title: 'Telefon der Filiale Hafen', rows: [['Filiale', 'Schließt um 15.00 Uhr', 'ok'], ['Anrufe vor 15.00 Uhr', 'Filiale Hafen', 'ok'], ['Anrufe nach 15.00 Uhr', 'Klingeln in geschlossener Filiale', 'stop']] } },
              { who: 'corecore', does: 'Eine Kundin ruft an und niemand nimmt ab. Das System trägt den Anruf als verpasst ein.', screen: { title: 'Verpasste Anrufe', rows: [['Gewählte Nummer', 'Filiale Hafen', 'plain'], ['Uhrzeit', '16.10 Uhr', 'plain'], ['Nächste Aufgabe', 'Kundin zurückrufen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Weiterleitung nach Uhrzeit', text: 'Die Leitung trägt für jede Filiale die Öffnungszeiten ein. Der Anruf geht an die dafür gewählte Filiale.' },
        { title: 'Die Nummer bleibt gleich', text: 'Die Kundschaft wählt immer die bekannte Nummer. Die Weiterleitung läuft im Hintergrund.' },
        { title: 'Liste verpasster Anrufe', text: 'Die Liste zeigt Uhrzeit und Filiale jedes verpassten Anrufs. Das Team ruft von dort aus zurück.' },
      ],
      limits: ['Das Produkt entscheidet nicht, welche Filiale Dienst hat. Das entscheidet die Leitung.', 'Die Telefone laufen über das Internet. Fällt es aus, kann die Filiale damit nicht telefonieren.'],
    },
  },
  'collaboration': {
    'tr-TR': {
      what: 'Bu ürünle ekiplerin mesajları, fotoğrafları ve açık işleri tek yazışmada toplaması hedefleniyor. Sonraki vardiya işi oradan okuyup devralacak.',
      who: [
        { role: 'Vardiyadan çıkan çalışan', gain: 'Açık işi bir kez yazar ve evine gider.' },
        { role: 'Vardiyaya gelen çalışan', gain: 'Gece ne olduğunu kimseyi aramadan öğrenir.' },
        { role: 'Vardiya sorumlusu', gain: 'Her açık işi kimin üstlendiğini görür.' },
      ],
      before: ['Fotoğraf bir çalışanın kendi telefonunda kalıyor.', 'Akşam ekibi açık işi kapıda sözle anlatıyor.', 'İki kişi habersizce aynı işi yapıyor.'],
      after: ['Fotoğraf, ekibin ortak yazışmasında duruyor.', 'Sabah ekibi açık işi yazılı olarak okuyor.', 'Herkes işi kimin üstlendiğini görüyor.'],
      flow: {
        title: 'Akşam ekibi hasarlı paketi sabah ekibine devrediyor',
        story: 'Can akşam vardiyasında ezilmiş bir paket bulur. Müşteriye yeni paket gitmeli. Can’ın vardiyası bitiyor ve işi sabah ekibi sürdürecek.',
        steps: [
          { who: 'Can', does: 'Can paketin fotoğrafını çeker ve ekip yazışmasına ekler.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'Müşteri yenisini bekliyor', 'plain'], ['Yeni paketi hazırlayan', 'Yazılmadı', 'plain']] } },
          { who: 'corecore', does: 'Sistem sabah ekibine yazışmayı ve sahipsiz işi gösterir.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'Açık iş', 'wait'], ['Yeni paketi hazırlayan', 'Kimse üstlenmedi', 'wait']] } },
        ],
        choice: {
          title: 'Sabah sorumlusu işi Ekin’e verir',
          options: [
            { label: 'Ekin’in adını yazışmaya yazar', steps: [
              { who: 'Sabah sorumlusu', does: 'Sorumlu, fotoğrafın altına işi Ekin’in yapacağını yazar.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'Açık iş', 'wait'], ['Yeni paketi hazırlayan', 'Ekin', 'ok']] } },
              { who: 'Ekin', does: 'Ekin yeni paketi hazırlar ve aynı yere yazar. Bütün ekip işin bittiğini görür.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'Yenisi yola çıktı', 'ok'], ['Yeni paketi hazırlayan', 'Ekin, iş bitti', 'ok']] } },
            ] },
            { label: 'Ekin’e yalnız sözle söyler', steps: [
              { who: 'Sabah sorumlusu', does: 'Sorumlu işi Ekin’e koridorda söyler ve yazışmaya eklemez.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'Açık iş', 'wait'], ['Yeni paketi hazırlayan', 'Hâlâ boş görünüyor', 'stop']] } },
              { who: 'Deniz', does: 'Deniz işi sahipsiz sanır ve o da paket hazırlar. Müşteriye iki paket gider.', screen: { title: 'Depo ekibinin yazışması', rows: [['Fotoğraf', 'Can ekledi', 'ok'], ['Hasarlı paket', 'İki kez gönderildi', 'stop'], ['Yeni paketi hazırlayan', 'Ekin ve Deniz', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ekip yazışması', text: 'Ekip bir konuyu tek yazışmada konuşur. Fotoğraf ve dosya da aynı yerde durur.' },
        { title: 'Mesajdan iş çıkarma', text: 'Çalışan bir mesajı açık iş olarak işaretler. Sonra işi üstlenecek kişinin adını yazar.' },
        { title: 'Vardiya başı özeti', text: 'Gelen ekip önce bitmemiş işleri görür. Biten işler ayrı durur.' },
      ],
      limits: ['Ürün, işi kimin yapacağını seçmez. Bu seçimi vardiya sorumlusu yapar.', 'Ürün, sözle verilen bir işi bilemez. Ekip o işi yazmalıdır.'],
    },
    'en-GB': {
      what: 'This product is meant to keep messages, photos and open tasks in one team conversation. The next shift will read it there and take over.',
      who: [
        { role: 'Employee ending a shift', gain: 'Writes down the open task once and goes home.' },
        { role: 'Employee starting a shift', gain: 'Learns what happened overnight without phoning anyone.' },
        { role: 'Shift lead', gain: 'Sees who has taken on each open task.' },
      ],
      before: ['The photo stays on one employee’s own phone.', 'The evening team explains open tasks in passing at the door.', 'Two people do the same task without knowing it.'],
      after: ['The photo sits in the team’s shared conversation.', 'The morning team reads about the open task in writing.', 'Everyone sees who has taken on the task.'],
      flow: {
        title: 'The evening team hands over a damaged parcel',
        story: 'Can finds a crushed parcel on the evening shift. The customer needs a new one. Can’s shift is ending, so the morning team will carry on.',
        steps: [
          { who: 'Can', does: 'Can takes a photo of the parcel and adds it to the team conversation.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'Customer is waiting for a new one', 'plain'], ['Who packs the new parcel', 'Not written yet', 'plain']] } },
          { who: 'corecore', does: 'The system shows the morning team the conversation and the task without an owner.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'Open task', 'wait'], ['Who packs the new parcel', 'Nobody yet', 'wait']] } },
        ],
        choice: {
          title: 'The morning lead gives the task to Ekin',
          options: [
            { label: 'Writes Ekin’s name in the conversation', steps: [
              { who: 'Morning shift lead', does: 'The lead writes under the photo that Ekin will do it.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'Open task', 'wait'], ['Who packs the new parcel', 'Ekin', 'ok']] } },
              { who: 'Ekin', does: 'Ekin packs the new parcel and says so there. The whole team sees that the task is done.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'New one is on its way', 'ok'], ['Who packs the new parcel', 'Ekin, task done', 'ok']] } },
            ] },
            { label: 'Only tells Ekin in person', steps: [
              { who: 'Morning shift lead', does: 'The lead tells Ekin in the corridor and does not write it down.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'Open task', 'wait'], ['Who packs the new parcel', 'Still looks empty', 'stop']] } },
              { who: 'Deniz', does: 'Deniz thinks nobody has the task and packs a parcel too. The customer gets two parcels.', screen: { title: 'Warehouse team conversation', rows: [['Photo', 'Added by Can', 'ok'], ['Damaged parcel', 'Sent twice', 'stop'], ['Who packs the new parcel', 'Ekin and Deniz', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Team conversation', text: 'The team discusses a subject in one conversation. Photos and files stay in the same place.' },
        { title: 'Turning a message into a task', text: 'An employee marks a message as an open task. Then the employee adds who will do it.' },
        { title: 'Summary at the start of a shift', text: 'The arriving team sees unfinished tasks first. Finished tasks are kept apart.' },
      ],
      limits: ['The product does not choose who does a task. The shift lead chooses.', 'The product cannot know about a task given in person. The team has to write it down.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Teams Nachrichten, Fotos und offene Aufgaben an einer Stelle sammeln. Die nächste Schicht soll dort nachlesen und übernehmen.',
      who: [
        { role: 'Person am Schichtende', gain: 'Schreibt die offene Aufgabe einmal auf und geht nach Hause.' },
        { role: 'Person am Schichtbeginn', gain: 'Erfährt ohne Anruf, was in der Nacht passiert ist.' },
        { role: 'Schichtleitung', gain: 'Sieht, wer welche offene Aufgabe übernommen hat.' },
      ],
      before: ['Das Foto bleibt auf einem privaten Telefon.', 'Die Spätschicht erklärt offene Aufgaben mündlich an der Tür.', 'Zwei Personen erledigen unwissentlich dieselbe Aufgabe.'],
      after: ['Das Foto liegt in den gemeinsamen Nachrichten des Teams.', 'Die Frühschicht liest die offene Aufgabe schriftlich nach.', 'Alle sehen, wer die Aufgabe übernommen hat.'],
      flow: {
        title: 'Die Spätschicht übergibt ein beschädigtes Paket',
        story: 'Can findet in der Spätschicht ein zerdrücktes Paket. Die Kundschaft braucht ein neues. Cans Schicht endet und die Frühschicht macht weiter.',
        steps: [
          { who: 'Can', does: 'Can fotografiert das Paket und stellt das Foto in die Teamnachrichten.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Kundschaft wartet auf Ersatz', 'plain'], ['Wer das neue Paket packt', 'Noch nicht eingetragen', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt der Frühschicht die Nachrichten und die Aufgabe ohne zuständige Person.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Offene Aufgabe', 'wait'], ['Wer das neue Paket packt', 'Noch niemand', 'wait']] } },
        ],
        choice: {
          title: 'Die Frühschichtleitung gibt Ekin die Aufgabe',
          options: [
            { label: 'Schreibt Ekins Namen in die Nachrichten', steps: [
              { who: 'Leitung der Frühschicht', does: 'Die Leitung schreibt unter das Foto, dass Ekin es übernimmt.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Offene Aufgabe', 'wait'], ['Wer das neue Paket packt', 'Ekin', 'ok']] } },
              { who: 'Ekin', does: 'Ekin packt das neue Paket und schreibt es dort dazu. Das ganze Team sieht, dass es erledigt ist.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Ersatz ist unterwegs', 'ok'], ['Wer das neue Paket packt', 'Ekin, erledigt', 'ok']] } },
            ] },
            { label: 'Sagt es Ekin nur mündlich', steps: [
              { who: 'Leitung der Frühschicht', does: 'Die Leitung sagt es Ekin im Flur und schreibt nichts auf.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Offene Aufgabe', 'wait'], ['Wer das neue Paket packt', 'Sieht noch leer aus', 'stop']] } },
              { who: 'Deniz', does: 'Deniz hält die Aufgabe für frei und packt auch ein Paket. Es gehen zwei Pakete hinaus.', screen: { title: 'Nachrichten des Lagerteams', rows: [['Foto', 'Von Can hinzugefügt', 'ok'], ['Beschädigtes Paket', 'Doppelt verschickt', 'stop'], ['Wer das neue Paket packt', 'Ekin und Deniz', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Nachrichten im Team', text: 'Das Team bespricht ein Thema an einer Stelle. Auch Fotos und Dateien liegen dort.' },
        { title: 'Aus Nachrichten werden Aufgaben', text: 'Eine Nachricht lässt sich als offene Aufgabe markieren. Danach kommt der Name der zuständigen Person dazu.' },
        { title: 'Überblick zum Schichtbeginn', text: 'Das neue Team sieht zuerst die offenen Aufgaben. Erledigtes steht getrennt davon.' },
      ],
      limits: ['Das Produkt wählt nicht aus, wer eine Aufgabe übernimmt. Das macht die Schichtleitung.', 'Das Produkt kennt keine mündlich vergebenen Aufgaben. Das Team muss sie aufschreiben.'],
    },
  },
  'digital-adoption': {
    'tr-TR': {
      what: 'Bu ürünle çalışanın yeni bir programı iş yaparken öğrenmesi hedefleniyor. Ekranda küçük kutular çıkacak ve sıradaki adımı gösterecek.',
      who: [
        { role: 'Yeni çalışan', gain: 'İlk formunu ekrandaki adımları izleyerek doldurur.' },
        { role: 'Eğitim ekibi', gain: 'Aynı ekranı herkese tek tek anlatmaz.' },
      ],
      before: ['Yeni çalışan uzun bir kılavuzda doğru sayfayı arıyor.', 'Çalışan fişi yanlış alana ekliyor ve bunu fark etmiyor.', 'Eğitim ekibi kimin nerede takıldığını bilmiyor.'],
      after: ['Yardım, doldurulan alanın hemen yanında çıkıyor.', 'Kutu, fişin hangi alana gideceğini gösteriyor.', 'Eğitim ekibi en çok takılınan adımı görüyor.'],
      flow: {
        title: 'Deniz ilk masraf formunu dolduruyor',
        story: 'Deniz işe yeni başladı. Taksi parasını şirketten geri isteyecek ve bu formu ilk kez görüyor. Eğitim ekibi form için üç adımlı bir rehber hazırladı.',
        steps: [
          { who: 'Deniz', does: 'Deniz masraf formunu açar.', screen: { title: 'Masraf formu', rows: [['Yol gösteren kutu', '1. adım, tutarı yazın', 'plain'], ['“Fiş” alanı', 'Boş', 'plain'], ['“Not” alanı', 'Boş', 'plain']] } },
          { who: 'corecore', does: 'Deniz tutarı yazar. Kutu “Fiş” alanının yanına geçer ve sıradaki adımı gösterir.', screen: { title: 'Masraf formu', rows: [['Yol gösteren kutu', '2. adım, fişi buraya ekleyin', 'wait'], ['“Fiş” alanı', 'Fiş bekliyor', 'wait'], ['“Not” alanı', 'Boş', 'plain']] } },
        ],
        choice: {
          title: 'Deniz fişin fotoğrafını ekler',
          options: [
            { label: 'Kutunun gösterdiği alana ekler', steps: [
              { who: 'Deniz', does: 'Deniz fotoğrafı “Fiş” alanına ekler.', screen: { title: 'Masraf formu', rows: [['Yol gösteren kutu', '3. adım, formu gönderin', 'wait'], ['“Fiş” alanı', 'Taksi fişi eklendi', 'ok'], ['“Not” alanı', 'Boş', 'plain']] } },
              { who: 'Eğitim ekibi', does: 'Deniz formu gönderir. Ekip, rehberin Deniz’e yettiğini görür.', screen: { title: 'Rehberin sonucu', rows: [['Deniz', 'Üç adım tamam', 'ok'], ['Gönderilen form', 'Fişi doğru alanda', 'ok']] } },
            ] },
            { label: 'Kutuyu kapatır ve kendi dener', steps: [
              { who: 'Deniz', does: 'Deniz fotoğrafı “Not” alanına ekler.', screen: { title: 'Masraf formu', rows: [['Yol gösteren kutu', 'Kapatıldı', 'plain'], ['“Fiş” alanı', 'Hâlâ boş', 'stop'], ['“Not” alanı', 'Fiş yanlış yerde', 'stop']] } },
              { who: 'corecore', does: 'Form eksik kalır. Sistem kutuyu “Fiş” alanının yanında yeniden açar.', screen: { title: 'Masraf formu', rows: [['Yol gösteren kutu', '2. adıma dönüldü', 'wait'], ['“Fiş” alanı', 'Fiş bekliyor', 'wait'], ['“Not” alanı', 'Fişi buradan kaldırın', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Ekran üstünde yardım', text: 'Küçük bir kutu sıradaki alanı gösterir. Çalışan başka bir sayfaya geçmez.' },
        { title: 'Eğitim ekibinin yazdığı rehber', text: 'Ekip adımları kendi cümleleriyle yazar. Form değişince adımı da değiştirir.' },
        { title: 'Takılınan adımlar', text: 'Rapor, rehberin hangi adımda yarım kaldığını gösterir. Ekip o adımı daha açık yazar.' },
      ],
      limits: ['Ürün formu çalışanın yerine doldurmaz. Yalnız sıradaki adımı gösterir.', 'Rehberi bitiren kişi işi öğrenmiş sayılmaz. Eğitim ekibi bunu ayrıca kontrol eder.'],
    },
    'en-GB': {
      what: 'This product is meant to help employees learn new software while they work. Small boxes on the screen will show the next step.',
      who: [
        { role: 'New employee', gain: 'Fills in a first form by following steps on the screen.' },
        { role: 'Training team', gain: 'Does not have to explain the same screen to each person.' },
      ],
      before: ['A new employee searches a long manual for the right page.', 'The employee adds the receipt to the wrong field without noticing.', 'The training team does not know where people get stuck.'],
      after: ['Help appears right beside the field being filled in.', 'The box shows which field the receipt belongs in.', 'The training team sees the step where most people get stuck.'],
      flow: {
        title: 'Deniz fills in a first expense form',
        story: 'Deniz has just started the job. Deniz wants a taxi fare paid back and has never seen this form. The training team prepared a guide with three steps.',
        steps: [
          { who: 'Deniz', does: 'Deniz opens the expense form.', screen: { title: 'Expense form', rows: [['Guide box', 'Step 1, enter the amount', 'plain'], ['“Receipt” field', 'Empty', 'plain'], ['“Note” field', 'Empty', 'plain']] } },
          { who: 'corecore', does: 'Deniz enters the amount. The box moves beside the “Receipt” field and shows the next step.', screen: { title: 'Expense form', rows: [['Guide box', 'Step 2, add the receipt here', 'wait'], ['“Receipt” field', 'Waiting for the receipt', 'wait'], ['“Note” field', 'Empty', 'plain']] } },
        ],
        choice: {
          title: 'Deniz adds a photo of the receipt',
          options: [
            { label: 'Adds it to the field the box shows', steps: [
              { who: 'Deniz', does: 'Deniz adds the photo to the “Receipt” field.', screen: { title: 'Expense form', rows: [['Guide box', 'Step 3, send the form', 'wait'], ['“Receipt” field', 'Taxi receipt added', 'ok'], ['“Note” field', 'Empty', 'plain']] } },
              { who: 'Training team', does: 'Deniz sends the form. The team sees that the guide was enough for Deniz.', screen: { title: 'Guide result', rows: [['Deniz', 'Three steps done', 'ok'], ['Form sent', 'Receipt in the right field', 'ok']] } },
            ] },
            { label: 'Closes the box and tries alone', steps: [
              { who: 'Deniz', does: 'Deniz adds the photo to the “Note” field.', screen: { title: 'Expense form', rows: [['Guide box', 'Closed', 'plain'], ['“Receipt” field', 'Still empty', 'stop'], ['“Note” field', 'Receipt in the wrong place', 'stop']] } },
              { who: 'corecore', does: 'The form is incomplete. The system opens the box beside the “Receipt” field again.', screen: { title: 'Expense form', rows: [['Guide box', 'Back at step 2', 'wait'], ['“Receipt” field', 'Waiting for the receipt', 'wait'], ['“Note” field', 'Remove the receipt from here', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Help on the screen', text: 'A small box points to the next field. The employee does not leave the page.' },
        { title: 'Guides written by your trainers', text: 'The team writes the steps in its own words. When the form changes, the team changes the step.' },
        { title: 'Steps where people get stuck', text: 'A report shows at which step people leave the guide. The team can then word that step more clearly.' },
      ],
      limits: ['The product does not fill in the form for the employee. It only shows the next step.', 'Finishing a guide does not prove that someone has learned the task. The training team checks that separately.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Beschäftigte ein neues Programm bei der Arbeit lernen. Kleine Felder auf dem Bildschirm sollen den nächsten Schritt zeigen.',
      who: [
        { role: 'Neue Beschäftigte', gain: 'Füllen ihr erstes Formular mit Schritten am Bildschirm aus.' },
        { role: 'Schulungsteam', gain: 'Muss denselben Bildschirm nicht jeder Person einzeln erklären.' },
      ],
      before: ['Neue Beschäftigte suchen im langen Handbuch die richtige Seite.', 'Der Beleg landet unbemerkt im falschen Feld.', 'Das Schulungsteam weiß nicht, wo jemand nicht weiterkommt.'],
      after: ['Die Hilfe erscheint direkt neben dem Feld.', 'Das Hinweisfeld zeigt, wohin der Beleg gehört.', 'Das Schulungsteam sieht den Schritt, der am meisten Mühe macht.'],
      flow: {
        title: 'Deniz füllt das erste Spesenformular aus',
        story: 'Deniz ist neu im Unternehmen. Deniz möchte Taxikosten erstattet bekommen und kennt das Formular nicht. Das Schulungsteam hat eine Anleitung mit drei Schritten vorbereitet.',
        steps: [
          { who: 'Deniz', does: 'Deniz öffnet das Spesenformular.', screen: { title: 'Spesenformular', rows: [['Hinweisfeld', 'Schritt 1, Betrag eintragen', 'plain'], ['Feld „Beleg“', 'Leer', 'plain'], ['Feld „Notiz“', 'Leer', 'plain']] } },
          { who: 'corecore', does: 'Deniz trägt den Betrag ein. Das Hinweisfeld rückt neben „Beleg“ und zeigt den nächsten Schritt.', screen: { title: 'Spesenformular', rows: [['Hinweisfeld', 'Schritt 2, Beleg hier anhängen', 'wait'], ['Feld „Beleg“', 'Wartet auf den Beleg', 'wait'], ['Feld „Notiz“', 'Leer', 'plain']] } },
        ],
        choice: {
          title: 'Deniz hängt ein Foto des Belegs an',
          options: [
            { label: 'Nutzt das gezeigte Feld', steps: [
              { who: 'Deniz', does: 'Deniz hängt das Foto im Feld „Beleg“ an.', screen: { title: 'Spesenformular', rows: [['Hinweisfeld', 'Schritt 3, Formular senden', 'wait'], ['Feld „Beleg“', 'Taxibeleg angehängt', 'ok'], ['Feld „Notiz“', 'Leer', 'plain']] } },
              { who: 'Schulungsteam', does: 'Deniz sendet das Formular. Das Team sieht, dass Deniz die Anleitung gereicht hat.', screen: { title: 'Ergebnis der Anleitung', rows: [['Deniz', 'Drei Schritte erledigt', 'ok'], ['Gesendetes Formular', 'Beleg im richtigen Feld', 'ok']] } },
            ] },
            { label: 'Schließt das Hinweisfeld und probiert es allein', steps: [
              { who: 'Deniz', does: 'Deniz hängt das Foto im Feld „Notiz“ an.', screen: { title: 'Spesenformular', rows: [['Hinweisfeld', 'Geschlossen', 'plain'], ['Feld „Beleg“', 'Noch leer', 'stop'], ['Feld „Notiz“', 'Beleg am falschen Ort', 'stop']] } },
              { who: 'corecore', does: 'Das Formular bleibt unvollständig. Das System öffnet das Hinweisfeld neben „Beleg“ erneut.', screen: { title: 'Spesenformular', rows: [['Hinweisfeld', 'Zurück bei Schritt 2', 'wait'], ['Feld „Beleg“', 'Wartet auf den Beleg', 'wait'], ['Feld „Notiz“', 'Beleg hier entfernen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Hilfe auf dem Bildschirm', text: 'Ein kleines Feld zeigt auf die nächste Stelle. Niemand muss die Seite verlassen.' },
        { title: 'Anleitungen aus dem Schulungsteam', text: 'Das Team schreibt die Schritte in eigenen Worten. Ändert sich das Formular, passt es den Schritt an.' },
        { title: 'Schritte mit Schwierigkeiten', text: 'Ein Bericht zeigt, bei welchem Schritt die Anleitung abbricht. Das Team kann ihn dann klarer schreiben.' },
      ],
      limits: ['Das Produkt füllt das Formular nicht selbst aus. Es zeigt nur den nächsten Schritt.', 'Eine beendete Anleitung beweist noch kein Können. Das prüft das Schulungsteam gesondert.'],
    },
  },
  'electronic-signatures': {
    'tr-TR': {
      what: 'Bu ürünle belgelerin ekranda imzalanması hedefleniyor. Sözleşmenin hangi metnini kimin imzaladığı da tek listede görünecek.',
      who: [
        { role: 'İmzalayan kişi', gain: 'Kâğıt yazdırmadan, önündeki güncel metni imzalar.' },
        { role: 'Sözleşme sorumlusu', gain: 'Kimin imzasının eksik olduğunu hemen görür.' },
      ],
      before: ['Sözleşme e-postayla gidip geliyor ve her seferinde kopyası çoğalıyor.', 'Metin değişince taraflardan biri eski kopyayı imzalıyor.', 'Sorumlu eksik imzayı telefonla soruyor.'],
      after: ['Taraflar aynı metni aynı bağlantıdan açıyor.', 'Sorumlu eski metni imzaya kapatıyor.', 'Liste, kimin imzasının beklendiğini gösteriyor.'],
      flow: {
        title: 'Kiracı imzadan önce teslim tarihini değiştiriyor',
        story: 'Ada bir dükkân kiralıyor. Sözleşme iki tarafa imza için gitti. Ada, teslim tarihinin 1 Mart yerine 15 Mart olmasını istiyor ve dükkân sahibi kabul ediyor.',
        steps: [
          { who: 'Ada', does: 'Ada metni imzalamaz ve tarihin değişmesini ister.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'İki imza bekliyor', 'plain'], ['Yeni metin, teslim 15 Mart', 'Yazılmadı', 'plain']] } },
          { who: 'Sözleşme sorumlusu', does: 'Sorumlu yeni tarihli metni hazırlar. Sistem ilk metnin hâlâ imzaya açık olduğunu gösterir.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'Hâlâ imzaya açık', 'wait'], ['Yeni metin, teslim 15 Mart', 'Gönderilmeyi bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Sorumlu yeni metni imzaya gönderir',
          options: [
            { label: 'İlk metni geri çeker, sonra yenisini gönderir', steps: [
              { who: 'Sözleşme sorumlusu', does: 'Sorumlu ilk metni imzaya kapatır. Yeni metni iki tarafa gönderir.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'Geri çekildi', 'ok'], ['Yeni metin, teslim 15 Mart', 'İki imza bekliyor', 'wait']] } },
              { who: 'Ada ve dükkân sahibi', does: 'İki taraf da yeni metni açar ve imzalar.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'Geri çekildi', 'ok'], ['Yeni metin, teslim 15 Mart', 'İki taraf imzaladı', 'ok']] } },
            ] },
            { label: 'Yeni metni gönderir, ilkini açık bırakır', steps: [
              { who: 'Dükkân sahibi', does: 'Dükkân sahibi önce gelen eski iletiyi açar ve ilk metni imzalar.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'Dükkân sahibi imzaladı', 'stop'], ['Yeni metin, teslim 15 Mart', 'İki imza bekliyor', 'wait']] } },
              { who: 'corecore', does: 'Ada yeni metni imzalar. Sistem iki imzanın ayrı metinlerde kaldığını gösterir.', screen: { title: 'Kira sözleşmesi', rows: [['İlk metin, teslim 1 Mart', 'Yalnız dükkân sahibi imzaladı', 'stop'], ['Yeni metin, teslim 15 Mart', 'Yalnız Ada imzaladı', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'İmza sırası ve durumu', text: 'Sorumlu kimin önce imzalayacağını seçer. Liste kimin imzasının beklendiğini gösterir.' },
        { title: 'Metnin her hâli ayrı durur', text: 'Metin değişince sistem yeni bir sürüm açar. Sürüm, metnin o günkü hâlidir.' },
        { title: 'Gönderilen metni geri çekme', text: 'Sorumlu, imzaya giden metni geri çekebilir. Geri çekilen metni artık kimse imzalayamaz.' },
      ],
      limits: ['Ürün, bir imzanın hukuken geçerli olup olmadığını söylemez. Bunu hukuk danışmanınıza sorun.', 'Ürün sözleşmenin maddelerini değerlendirmez. Metni taraflar okuyup kabul eder.'],
    },
    'en-GB': {
      what: 'This product is meant to let people sign documents on a screen. One list will also show who signed which text of a contract.',
      who: [
        { role: 'Person who signs', gain: 'Signs the current text without printing any paper.' },
        { role: 'Contract manager', gain: 'Sees at once whose signature is missing.' },
      ],
      before: ['The contract travels by email and more copies appear each time.', 'When the text changes, one side signs the old copy.', 'The manager phones around to find the missing signature.'],
      after: ['Both sides open the same text from the same link.', 'The manager closes the old text for signing.', 'The list shows whose signature is still awaited.'],
      flow: {
        title: 'The tenant changes the handover date before signing',
        story: 'Ada is renting a shop. The contract went to both sides for signing. Ada asks for 15 March instead of 1 March, and the landlord agrees.',
        steps: [
          { who: 'Ada', does: 'Ada does not sign and asks for a new date.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Waiting for two signatures', 'plain'], ['New text, handover 15 March', 'Not written yet', 'plain']] } },
          { who: 'Contract manager', does: 'The manager prepares the text with the new date. The system shows that the first text is still open.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Still open for signing', 'wait'], ['New text, handover 15 March', 'Waiting to be sent', 'wait']] } },
        ],
        choice: {
          title: 'The manager sends the new text for signing',
          options: [
            { label: 'Withdraws the first text, then sends the new one', steps: [
              { who: 'Contract manager', does: 'The manager closes the first text. The new text goes to both sides.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Withdrawn', 'ok'], ['New text, handover 15 March', 'Waiting for two signatures', 'wait']] } },
              { who: 'Ada and the landlord', does: 'Both sides open the new text and sign it.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Withdrawn', 'ok'], ['New text, handover 15 March', 'Signed by both sides', 'ok']] } },
            ] },
            { label: 'Sends the new text and leaves the first one open', steps: [
              { who: 'Landlord', does: 'The landlord opens the older message and signs the first text.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Signed by the landlord', 'stop'], ['New text, handover 15 March', 'Waiting for two signatures', 'wait']] } },
              { who: 'corecore', does: 'Ada signs the new text. The system shows that the two signatures are on different texts.', screen: { title: 'Rental contract', rows: [['First text, handover 1 March', 'Signed by the landlord only', 'stop'], ['New text, handover 15 March', 'Signed by Ada only', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Order and status of signatures', text: 'The manager chooses who signs first. The list shows whose signature is awaited.' },
        { title: 'Each version is kept apart', text: 'When the text changes, the system opens a new version. A version is the text as it stood that day.' },
        { title: 'Withdrawing a text', text: 'The manager can withdraw a text sent for signing. Nobody can sign a withdrawn text.' },
      ],
      limits: ['The product does not say whether a signature is legally valid. Please ask your legal adviser.', 'The product does not judge the terms of a contract. Both sides read and accept the text.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Dokumente am Bildschirm unterschrieben werden. Eine Liste soll zeigen, wer welche Fassung unterschrieben hat.',
      who: [
        { role: 'Unterzeichnende Person', gain: 'Unterschreibt den aktuellen Text, ohne Papier zu drucken.' },
        { role: 'Vertragsverantwortliche', gain: 'Sieht sofort, wessen Unterschrift fehlt.' },
      ],
      before: ['Der Vertrag wandert per E-Mail und es entstehen immer mehr Kopien.', 'Nach einer Änderung unterschreibt eine Seite die alte Kopie.', 'Fehlende Unterschriften werden am Telefon erfragt.'],
      after: ['Beide Seiten öffnen denselben Text über denselben Link.', 'Der alte Text wird für Unterschriften gesperrt.', 'Die Liste zeigt, wessen Unterschrift noch aussteht.'],
      flow: {
        title: 'Die Mieterin ändert vor der Unterschrift den Übergabetermin',
        story: 'Ada mietet einen Laden. Der Vertrag ging an beide Seiten zur Unterschrift. Ada wünscht den 15. März statt des 1. März und der Vermieter stimmt zu.',
        steps: [
          { who: 'Ada', does: 'Ada unterschreibt nicht und bittet um einen neuen Termin.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Wartet auf zwei Unterschriften', 'plain'], ['Neuer Text, Übergabe 15. März', 'Noch nicht geschrieben', 'plain']] } },
          { who: 'Vertragsverantwortliche', does: 'Der Text mit dem neuen Termin wird vorbereitet. Das System zeigt den ersten Text als noch offen.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Noch zur Unterschrift offen', 'wait'], ['Neuer Text, Übergabe 15. März', 'Wartet auf den Versand', 'wait']] } },
        ],
        choice: {
          title: 'Der neue Text geht zur Unterschrift',
          options: [
            { label: 'Zieht den ersten Text zurück und sendet dann den neuen', steps: [
              { who: 'Vertragsverantwortliche', does: 'Der erste Text wird gesperrt. Der neue Text geht an beide Seiten.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Zurückgezogen', 'ok'], ['Neuer Text, Übergabe 15. März', 'Wartet auf zwei Unterschriften', 'wait']] } },
              { who: 'Ada und der Vermieter', does: 'Beide Seiten öffnen den neuen Text und unterschreiben ihn.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Zurückgezogen', 'ok'], ['Neuer Text, Übergabe 15. März', 'Von beiden unterschrieben', 'ok']] } },
            ] },
            { label: 'Sendet den neuen Text und lässt den ersten offen', steps: [
              { who: 'Vermieter', does: 'Der Vermieter öffnet die ältere Nachricht und unterschreibt den ersten Text.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Vom Vermieter unterschrieben', 'stop'], ['Neuer Text, Übergabe 15. März', 'Wartet auf zwei Unterschriften', 'wait']] } },
              { who: 'corecore', does: 'Ada unterschreibt den neuen Text. Das System zeigt, dass die Unterschriften auf verschiedenen Texten stehen.', screen: { title: 'Mietvertrag', rows: [['Erster Text, Übergabe 1. März', 'Nur vom Vermieter unterschrieben', 'stop'], ['Neuer Text, Übergabe 15. März', 'Nur von Ada unterschrieben', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Reihenfolge und Stand der Unterschriften', text: 'Vorab wird festgelegt, wer zuerst unterschreibt. Die Liste zeigt, wer noch fehlt.' },
        { title: 'Jede Fassung steht für sich', text: 'Bei einer Änderung legt das System eine neue Fassung an. Eine Fassung ist der Text an diesem Tag.' },
        { title: 'Text zurückziehen', text: 'Ein verschickter Text lässt sich zurückziehen. Danach kann ihn niemand mehr unterschreiben.' },
      ],
      limits: ['Das Produkt sagt nicht, ob eine Unterschrift rechtlich gültig ist. Fragen Sie dazu Ihre Rechtsberatung.', 'Das Produkt bewertet keine Vertragsklauseln. Die Parteien lesen den Text und stimmen selbst zu.'],
    },
  },
  'employee-intranet': {
    'tr-TR': {
      what: 'Bu ürünle şirket duyurularının ve toplantı salonu takviminin tek sayfada toplanması hedefleniyor. Çalışan, ofisle ilgili haberi oradan öğrenecek.',
      who: [
        { role: 'Çalışan', gain: 'Boş salonu bulur ve aynı yerde ayırır.' },
        { role: 'Ofis sorumlusu', gain: 'Salon değişikliğini herkese tek yerden duyurur.' },
      ],
      before: ['Duyuru, kapıya asılan kâğıtta kalıyor.', 'Takvim, kapalı salonu boş gösteriyor.', 'Ekip toplantı saatinde salon arıyor.'],
      after: ['Duyuru, çalışanın ana sayfasında çıkıyor.', 'Takvim, kapalı salonu seçtirmiyor.', 'Ekip başka salonu önceden ayırıyor.'],
      flow: {
        title: 'Atlas salonu çarşamba günü boyanacak',
        story: 'Atlas salonu çarşamba günü boya için kapanacak. Can aynı gün sekiz kişilik bir toplantı yapacak. Luna salonu o gün boş.',
        steps: [
          { who: 'Ofis sorumlusu', does: 'Ofis sorumlusu çarşamba gününün salon takvimini açar.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Boş', 'plain'], ['Luna salonu, 3. kat', 'Boş', 'plain'], ['Çalışanlara duyuru', 'Yok', 'plain']] } },
          { who: 'Ofis sorumlusu', does: 'Ofis sorumlusu boya işini anlatan duyuruyu yazar.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Takvimde hâlâ boş', 'wait'], ['Luna salonu, 3. kat', 'Boş', 'plain'], ['Çalışanlara duyuru', 'Taslak', 'wait']] } },
        ],
        choice: {
          title: 'Ofis sorumlusu değişikliği çalışanlara bildirir',
          options: [
            { label: 'Salonu takvimde kapatır ve duyuruyu yayımlar', steps: [
              { who: 'Ofis sorumlusu', does: 'Sorumlu Atlas salonunu kapatır. Duyuruda Luna salonunu önerir.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Boya için kapalı', 'ok'], ['Luna salonu, 3. kat', 'Boş', 'plain'], ['Çalışanlara duyuru', 'Yayımlandı', 'ok']] } },
              { who: 'Can', does: 'Can duyuruyu okur ve Luna salonunu ayırır.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Boya için kapalı', 'plain'], ['Luna salonu, 3. kat', 'Can ayırdı', 'ok'], ['Çalışanlara duyuru', 'Can okudu', 'ok']] } },
            ] },
            { label: 'Yalnız duyuruyu yayımlar', steps: [
              { who: 'Ofis sorumlusu', does: 'Sorumlu duyuruyu yayımlar ve takvimi değiştirmeyi unutur.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Yanlışlıkla boş görünüyor', 'stop'], ['Luna salonu, 3. kat', 'Boş', 'plain'], ['Çalışanlara duyuru', 'Yayımlandı', 'ok']] } },
              { who: 'Can', does: 'Can duyuruyu görmeden Atlas salonunu ayırır. Sekiz kişi kapalı kapının önünde kalır.', screen: { title: 'Çarşamba günü salonlar', rows: [['Atlas salonu, 2. kat', 'Can ayırdı, salon kapalı', 'stop'], ['Luna salonu, 3. kat', 'Boş', 'plain'], ['Çalışanlara duyuru', 'Can okumadı', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Salon takvimi', text: 'Takvim her salonun katını, kişi sayısını ve boş saatini gösterir. Çalışan salonu oradan ayırır.' },
        { title: 'Ofis duyuruları', text: 'Duyuru yalnız ilgili binadaki çalışanlara gider. Herkes eski duyuruları da bulabilir.' },
        { title: 'Ofis bilgileri', text: 'Sayfa, sık aranan ofis bilgilerini toplar. Yemek saati ve servis saatleri buna örnektir.' },
      ],
      limits: ['Ürün, salonun gerçekten boş olup olmadığını göremez. Takvimde yazan bilgiyi gösterir.', 'Ürün tadilat gününe karar vermez. Bu günü ofis sorumlusu belirler.'],
    },
    'en-GB': {
      what: 'This product is meant to put company news and the room calendar on one page. Employees will find office news there.',
      who: [
        { role: 'Employee', gain: 'Finds a free room and books it in the same place.' },
        { role: 'Office manager', gain: 'Tells everyone about a room change from one place.' },
      ],
      before: ['The announcement stays on a sheet of paper on the door.', 'The calendar shows a closed room as free.', 'The team looks for a room when the meeting should start.'],
      after: ['The announcement appears on each employee’s start page.', 'The calendar does not let anyone choose a closed room.', 'The team books another room in advance.'],
      flow: {
        title: 'The Atlas room will be painted on Wednesday',
        story: 'The Atlas room will close on Wednesday for painting. Can is holding a meeting for eight people that day. The Luna room is free.',
        steps: [
          { who: 'Office manager', does: 'The office manager opens the room calendar for Wednesday.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Free', 'plain'], ['Luna room, floor 3', 'Free', 'plain'], ['Staff announcement', 'None', 'plain']] } },
          { who: 'Office manager', does: 'The office manager writes an announcement about the painting.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Still free in the calendar', 'wait'], ['Luna room, floor 3', 'Free', 'plain'], ['Staff announcement', 'Draft', 'wait']] } },
        ],
        choice: {
          title: 'The office manager tells the staff about the change',
          options: [
            { label: 'Closes the room in the calendar and posts the news', steps: [
              { who: 'Office manager', does: 'The manager closes the Atlas room. The announcement suggests the Luna room.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Closed for painting', 'ok'], ['Luna room, floor 3', 'Free', 'plain'], ['Staff announcement', 'Posted', 'ok']] } },
              { who: 'Can', does: 'Can reads the announcement and books the Luna room.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Closed for painting', 'plain'], ['Luna room, floor 3', 'Booked by Can', 'ok'], ['Staff announcement', 'Read by Can', 'ok']] } },
            ] },
            { label: 'Only posts the news', steps: [
              { who: 'Office manager', does: 'The manager posts the announcement and forgets the calendar.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Wrongly shown as free', 'stop'], ['Luna room, floor 3', 'Free', 'plain'], ['Staff announcement', 'Posted', 'ok']] } },
              { who: 'Can', does: 'Can misses the announcement and books the Atlas room. Eight people end up at a closed door.', screen: { title: 'Meeting rooms on Wednesday', rows: [['Atlas room, floor 2', 'Booked by Can, room closed', 'stop'], ['Luna room, floor 3', 'Free', 'plain'], ['Staff announcement', 'Not read by Can', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Room calendar', text: 'The calendar shows each room’s floor, seats and free times. Employees book the room there.' },
        { title: 'Office announcements', text: 'An announcement goes only to employees in the building concerned. Older announcements can still be found.' },
        { title: 'Office information', text: 'The page collects office information that people often need. Lunch hours and shuttle times are examples.' },
      ],
      limits: ['The product cannot see whether a room is really empty. It shows what the calendar says.', 'The product does not decide when rooms are renovated. The office manager sets the day.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Mitteilungen und Raumkalender auf einer Seite stehen. Beschäftigte sollen dort Neues aus dem Büro erfahren.',
      who: [
        { role: 'Beschäftigte', gain: 'Finden einen freien Raum und buchen ihn dort gleich.' },
        { role: 'Büroleitung', gain: 'Gibt eine Raumänderung an einer Stelle für alle bekannt.' },
      ],
      before: ['Die Mitteilung hängt nur als Zettel an der Tür.', 'Der Kalender zeigt einen gesperrten Raum als frei.', 'Das Team sucht zu Beginn der Besprechung noch einen Raum.'],
      after: ['Die Mitteilung erscheint auf der Startseite aller Beschäftigten.', 'Im Kalender lässt sich ein gesperrter Raum nicht wählen.', 'Das Team bucht rechtzeitig einen anderen Raum.'],
      flow: {
        title: 'Der Raum Atlas wird am Mittwoch gestrichen',
        story: 'Der Raum Atlas ist am Mittwoch wegen Malerarbeiten zu. Can plant an diesem Tag eine Besprechung mit acht Personen. Der Raum Luna ist frei.',
        steps: [
          { who: 'Büroleitung', does: 'Die Büroleitung öffnet den Raumkalender für Mittwoch.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Frei', 'plain'], ['Raum Luna, 3. Stock', 'Frei', 'plain'], ['Mitteilung ans Team', 'Keine', 'plain']] } },
          { who: 'Büroleitung', does: 'Die Büroleitung schreibt eine Mitteilung über die Malerarbeiten.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Im Kalender noch frei', 'wait'], ['Raum Luna, 3. Stock', 'Frei', 'plain'], ['Mitteilung ans Team', 'Entwurf', 'wait']] } },
        ],
        choice: {
          title: 'Die Büroleitung informiert das Team',
          options: [
            { label: 'Sperrt den Raum im Kalender und veröffentlicht die Mitteilung', steps: [
              { who: 'Büroleitung', does: 'Die Büroleitung sperrt den Raum Atlas. Die Mitteilung empfiehlt den Raum Luna.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Wegen Malerarbeiten zu', 'ok'], ['Raum Luna, 3. Stock', 'Frei', 'plain'], ['Mitteilung ans Team', 'Veröffentlicht', 'ok']] } },
              { who: 'Can', does: 'Can liest die Mitteilung und bucht den Raum Luna.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Wegen Malerarbeiten zu', 'plain'], ['Raum Luna, 3. Stock', 'Von Can gebucht', 'ok'], ['Mitteilung ans Team', 'Von Can gelesen', 'ok']] } },
            ] },
            { label: 'Veröffentlicht nur die Mitteilung', steps: [
              { who: 'Büroleitung', does: 'Die Büroleitung veröffentlicht die Mitteilung und vergisst den Kalender.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Fälschlich als frei angezeigt', 'stop'], ['Raum Luna, 3. Stock', 'Frei', 'plain'], ['Mitteilung ans Team', 'Veröffentlicht', 'ok']] } },
              { who: 'Can', does: 'Can übersieht die Mitteilung und bucht den Raum Atlas. Acht Personen stehen vor verschlossener Tür.', screen: { title: 'Räume am Mittwoch', rows: [['Raum Atlas, 2. Stock', 'Von Can gebucht, aber zu', 'stop'], ['Raum Luna, 3. Stock', 'Frei', 'plain'], ['Mitteilung ans Team', 'Von Can nicht gelesen', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Raumkalender', text: 'Der Kalender zeigt Stockwerk, Plätze und freie Zeiten jedes Raums. Gebucht wird an derselben Stelle.' },
        { title: 'Mitteilungen aus dem Büro', text: 'Eine Mitteilung geht nur an Beschäftigte im betroffenen Gebäude. Ältere Mitteilungen bleiben auffindbar.' },
        { title: 'Infos zum Büro', text: 'Die Seite sammelt häufig gesuchte Infos zum Büro. Beispiele sind Essenszeiten und Abfahrten des Werksbusses.' },
      ],
      limits: ['Das Produkt sieht nicht, ob ein Raum wirklich leer ist. Es zeigt den Stand im Kalender.', 'Das Produkt legt keine Termine für Arbeiten am Gebäude fest. Das macht die Büroleitung.'],
    },
  },
  'product-management': {
    'tr-TR': {
      what: 'Bu ürün, kendi programını ya da ürününü geliştiren ekipler için tasarlanıyor. Müşteri isteklerini toplamayı ve sıradaki yeniliği seçmeyi kolaylaştırması hedefleniyor.',
      who: [
        { role: 'Ürün sorumlusu', gain: 'Aynı isteği kaç müşterinin istediğini görür.' },
        { role: 'Destek çalışanı', gain: 'Müşteriden gelen isteği doğru listeye ekler.' },
        { role: 'Yazılım ekibi', gain: 'Sırada hangi yeniliğin olduğunu ve nedenini okur.' },
      ],
      before: ['İstekler e-postalarda ve not kâğıtlarında kalıyor.', 'Aynı istek üç ayrı adla üç kez yazılıyor.', 'Sırayı en yüksek sesle isteyen müşteri belirliyor.'],
      after: ['İstekler tek listede duruyor.', 'Benzer istekler tek başlık altında toplanıyor.', 'Ekip sırayı, isteyen müşteri sayısına bakarak konuşuyor.'],
      flow: {
        title: 'Mağazalar fiyatları topluca değiştirmek istiyor',
        story: 'Ekin’in ekibi mağazalar için bir satış programı geliştiriyor. Mağazalar yüzlerce fiyatı tek tek değiştirmekten yoruldu. Ekin, isteğin yeni sürüme girip girmeyeceğine karar verecek. Sürüm, programın yenilenmiş hâlidir.',
        steps: [
          { who: 'Ekin, ürün sorumlusu', does: 'Ekin aynı şeyi anlatan istekleri tek başlıkta toplar.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', 'Üç benzer istek birleşti', 'ok'], ['Deneyen mağaza', 'Yok', 'plain'], ['Yeni sürüm', 'Seçilmedi', 'plain']] } },
          { who: 'corecore', does: 'Sistem bu isteğin kaç mağazadan geldiğini sayar.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', '7 mağaza istedi', 'ok'], ['Deneyen mağaza', 'Yok', 'plain'], ['Yeni sürüm', 'Karar bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Ekin yeniliğin nasıl çıkacağını seçer',
          options: [
            { label: 'Önce iki mağazada dener', steps: [
              { who: 'Deneme yapan mağaza', does: 'Mağaza fiyatları topluca değiştirir. İndirimli fiyatların da değiştiğini fark eder.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', '7 mağaza istedi', 'ok'], ['Deneyen mağaza', 'İki mağaza, bir sorun buldu', 'wait'], ['Yeni sürüm', 'Deneme sonucunu bekliyor', 'wait']] } },
              { who: 'Ekin, ürün sorumlusu', does: 'Ekin sorunu iş listesine yazar. Ekip sorunu düzeltir ve yenilik herkese çıkar.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', '7 mağaza istedi', 'ok'], ['Deneyen mağaza', 'Sorun düzeldi', 'ok'], ['Yeni sürüm', 'Yenilik eklendi', 'ok']] } },
            ] },
            { label: 'Hemen bütün mağazalara açar', steps: [
              { who: 'Ekin, ürün sorumlusu', does: 'Ekin deneme yapmaz ve yeniliği yeni sürüme koyar.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', '7 mağaza istedi', 'ok'], ['Deneyen mağaza', 'Deneme yapılmadı', 'stop'], ['Yeni sürüm', 'Yenilik eklendi', 'plain']] } },
              { who: 'corecore', does: 'İndirimli fiyatlar bütün mağazalarda bozulur. Sistem gelen şikâyetleri aynı başlığa bağlar.', screen: { title: 'Mağaza programı için istekler', rows: [['Toplu fiyat değiştirme', 'Şikâyet geliyor', 'stop'], ['Deneyen mağaza', 'Deneme yapılmadı', 'stop'], ['Yeni sürüm', 'Düzeltme bekliyor', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'İstek listesi', text: 'Ekip her isteği, isteyen müşteriyle birlikte kaydeder. İsteğin nedeni de yanında durur.' },
        { title: 'Benzerleri birleştirme', text: 'Ürün sorumlusu benzer istekleri tek başlığa bağlar. Aynı müşteri iki kez sayılmaz.' },
        { title: 'Sürüm planı', text: 'Plan, hangi yeniliğin hangi sürümde çıkacağını gösterir. Her yeniliğin yanında onu isteyen müşteriler yazar.' },
      ],
      limits: ['Ürün, hangi yeniliğin yapılacağına karar vermez. Bu kararı ürün sorumlusu verir.', 'Çok istenen bir yenilik her zaman doğru seçim değildir. Ekip önce küçük bir deneme yapmalıdır.'],
    },
    'en-GB': {
      what: 'This product is designed for teams that develop their own software or product. It is meant to collect customer requests and help choose the next improvement.',
      who: [
        { role: 'Product manager', gain: 'Sees how many customers want the same thing.' },
        { role: 'Support employee', gain: 'Adds a customer’s request to the right list.' },
        { role: 'Development team', gain: 'Reads which improvement comes next and why.' },
      ],
      before: ['Requests are left in emails and on paper notes.', 'The same request is written down three times under three names.', 'The loudest customer decides what comes first.'],
      after: ['Requests are kept in one list.', 'Similar requests are grouped under one heading.', 'The team discusses the order by looking at how many customers asked.'],
      flow: {
        title: 'Shops want to change many prices at once',
        story: 'Ekin’s team develops sales software for shops. The shops are tired of changing hundreds of prices one by one. Ekin decides what goes into the new release. A release is an updated version of the software.',
        steps: [
          { who: 'Ekin, product manager', does: 'Ekin groups the requests that describe the same thing.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Three similar requests grouped', 'ok'], ['Shops trying it', 'None', 'plain'], ['New release', 'Not chosen yet', 'plain']] } },
          { who: 'corecore', does: 'The system counts how many shops made this request.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Requested by 7 shops', 'ok'], ['Shops trying it', 'None', 'plain'], ['New release', 'Waiting for a decision', 'wait']] } },
        ],
        choice: {
          title: 'Ekin chooses how to bring out the improvement',
          options: [
            { label: 'Tries it in two shops first', steps: [
              { who: 'Shop in the trial', does: 'The shop changes its prices at once. It notices that sale prices changed too.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Requested by 7 shops', 'ok'], ['Shops trying it', 'Two shops, one problem found', 'wait'], ['New release', 'Waiting for the trial', 'wait']] } },
              { who: 'Ekin, product manager', does: 'Ekin adds the problem to the work list. The team fixes it and all shops get the improvement.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Requested by 7 shops', 'ok'], ['Shops trying it', 'Problem fixed', 'ok'], ['New release', 'Improvement included', 'ok']] } },
            ] },
            { label: 'Opens it to all shops at once', steps: [
              { who: 'Ekin, product manager', does: 'Ekin skips the trial and puts the improvement in the new release.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Requested by 7 shops', 'ok'], ['Shops trying it', 'No trial', 'stop'], ['New release', 'Improvement included', 'plain']] } },
              { who: 'corecore', does: 'Sale prices go wrong in every shop. The system links the complaints to the same heading.', screen: { title: 'Requests for the shop software', rows: [['Changing many prices at once', 'Complaints coming in', 'stop'], ['Shops trying it', 'No trial', 'stop'], ['New release', 'Waiting for a fix', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'List of requests', text: 'The team saves each request with the customer who made it. The reason is kept beside it.' },
        { title: 'Grouping similar requests', text: 'The product manager links similar requests to one heading. The same customer is not counted twice.' },
        { title: 'Release plan', text: 'The plan shows which improvement comes in which release. The customers who asked for it are listed beside it.' },
      ],
      limits: ['The product does not decide which improvement to build. The product manager decides.', 'A popular request is not always the right choice. The team should run a small trial first.'],
    },
    'de-DE': {
      what: 'Dieses Produkt ist für Teams gedacht, die ein eigenes Programm oder Produkt entwickeln. Es soll Kundenwünsche sammeln und die Wahl der nächsten Neuerung erleichtern.',
      who: [
        { role: 'Produktverantwortliche', gain: 'Sieht, wie viele Kunden dasselbe wünschen.' },
        { role: 'Kundendienst', gain: 'Trägt einen Kundenwunsch in die richtige Liste ein.' },
        { role: 'Entwicklungsteam', gain: 'Liest nach, welche Neuerung als nächste kommt und warum.' },
      ],
      before: ['Wünsche bleiben in E-Mails und auf Notizzetteln liegen.', 'Derselbe Wunsch steht dreimal unter drei Namen da.', 'Wer am lautesten fordert, bestimmt die Reihenfolge.'],
      after: ['Alle Wünsche stehen in einer Liste.', 'Ähnliche Wünsche stehen unter einer Überschrift.', 'Das Team bespricht die Reihenfolge anhand der Zahl der Kunden.'],
      flow: {
        title: 'Läden wollen viele Preise auf einmal ändern',
        story: 'Ekins Team entwickelt ein Verkaufsprogramm für Läden. Die Läden ändern Hunderte Preise einzeln und sind es leid. Ekin entscheidet, was in die neue Version kommt. Eine Version ist ein neuer Stand des Programms.',
        steps: [
          { who: 'Ekin, Produktverantwortung', does: 'Ekin fasst Wünsche zusammen, die dasselbe meinen.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Drei ähnliche Wünsche vereint', 'ok'], ['Läden im Test', 'Keine', 'plain'], ['Neue Version', 'Noch nicht gewählt', 'plain']] } },
          { who: 'corecore', does: 'Das System zählt, aus wie vielen Läden der Wunsch kommt.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Wunsch aus 7 Läden', 'ok'], ['Läden im Test', 'Keine', 'plain'], ['Neue Version', 'Wartet auf Entscheidung', 'wait']] } },
        ],
        choice: {
          title: 'Ekin wählt, wie die Neuerung erscheint',
          options: [
            { label: 'Testet sie zuerst in zwei Läden', steps: [
              { who: 'Laden im Test', does: 'Der Laden ändert alle Preise auf einmal. Dabei ändern sich auch die Angebotspreise.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Wunsch aus 7 Läden', 'ok'], ['Läden im Test', 'Zwei Läden, ein Fehler gefunden', 'wait'], ['Neue Version', 'Wartet auf den Test', 'wait']] } },
              { who: 'Ekin, Produktverantwortung', does: 'Ekin notiert den Fehler. Das Team behebt ihn und alle Läden erhalten die Neuerung.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Wunsch aus 7 Läden', 'ok'], ['Läden im Test', 'Fehler behoben', 'ok'], ['Neue Version', 'Neuerung enthalten', 'ok']] } },
            ] },
            { label: 'Gibt sie sofort allen Läden', steps: [
              { who: 'Ekin, Produktverantwortung', does: 'Ekin verzichtet auf den Test und nimmt die Neuerung in die Version auf.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Wunsch aus 7 Läden', 'ok'], ['Läden im Test', 'Kein Test', 'stop'], ['Neue Version', 'Neuerung enthalten', 'plain']] } },
              { who: 'corecore', does: 'In allen Läden stimmen Angebotspreise nicht mehr. Das System ordnet die Beschwerden derselben Überschrift zu.', screen: { title: 'Wünsche zum Ladenprogramm', rows: [['Viele Preise auf einmal ändern', 'Beschwerden gehen ein', 'stop'], ['Läden im Test', 'Kein Test', 'stop'], ['Neue Version', 'Wartet auf Korrektur', 'wait']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Liste der Wünsche', text: 'Das Team speichert jeden Wunsch mit dem Kunden. Der Grund steht daneben.' },
        { title: 'Ähnliches zusammenfassen', text: 'Ähnliche Wünsche kommen unter eine Überschrift. Derselbe Kunde zählt dabei nur einmal.' },
        { title: 'Plan der Versionen', text: 'Der Plan zeigt, welche Neuerung in welcher Version kommt. Daneben stehen die Kunden, die sie wünschen.' },
      ],
      limits: ['Das Produkt entscheidet nicht über Neuerungen. Das tut die Produktverantwortung.', 'Ein häufiger Wunsch ist nicht immer die richtige Wahl. Das Team sollte zuerst im Kleinen testen.'],
    },
  },
  'project-management': {
    'tr-TR': {
      what: 'Bu ürünle bir projedeki işlerin, kişilerin ve günlerin tek planda toplanması hedefleniyor. Bir iş gecikince ondan sonraki işler de görünecek.',
      who: [
        { role: 'Proje yöneticisi', gain: 'Gecikmenin hangi işleri etkilediğini görür.' },
        { role: 'Ekip üyesi', gain: 'Bugün hangi işi yapacağını bilir.' },
      ],
      before: ['Plan, yöneticinin kendi tablosunda duruyor.', 'Ekip gecikmeyi işe geldiği sabah öğreniyor.', 'Baskı beklerken kimse başka iş yapmıyor.'],
      after: ['Herkes aynı planı görüyor.', 'Yönetici yeni günü yazınca ekip haber alıyor.', 'Ekip beklerken sıradaki hazır işi yapıyor.'],
      flow: {
        title: 'Katalog baskısı iki gün gecikiyor',
        story: 'Ada yeni kataloğun hazırlanıp postalanmasını yönetiyor. Baskı pazartesi bitecekti. Matbaa iki gün daha istiyor. Paketleme ekibi salı sabahı gelecek.',
        steps: [
          { who: 'Ada, proje yöneticisi', does: 'Ada baskının yeni bitiş gününü plana yazar.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Çarşamba bitecek', 'wait'], ['Paketleme', 'Salı başlayacak', 'plain'], ['Adres listesi', 'Cuma başlayacak', 'plain']] } },
          { who: 'corecore', does: 'Sistem, paketlemenin baskıdan önce başlayamayacağını gösterir. Adres listesi baskıyı beklemez.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Çarşamba bitecek', 'wait'], ['Paketleme', 'Salı günü katalog yok', 'stop'], ['Adres listesi', 'Şimdi başlayabilir', 'wait']] } },
        ],
        choice: {
          title: 'Ada ekibin salı gününü planlar',
          options: [
            { label: 'Paketlemeyi erteler, adres listesini öne alır', steps: [
              { who: 'Ada, proje yöneticisi', does: 'Ada iki işin gününü değiştirir. Ekip yeni planı hemen görür.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Çarşamba bitecek', 'wait'], ['Paketleme', 'Perşembe başlayacak', 'ok'], ['Adres listesi', 'Salı başlayacak', 'ok']] } },
              { who: 'Paketleme ekibi', does: 'Ekip salı günü adresleri hazırlar. Kataloglar gelince perşembe günü paketlemeye başlar.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Bitti', 'ok'], ['Paketleme', 'Başladı', 'ok'], ['Adres listesi', 'Bitti', 'ok']] } },
            ] },
            { label: 'Diğer işlerin gününü değiştirmez', steps: [
              { who: 'Paketleme ekibi', does: 'Ekip salı sabahı gelir ve paketleyecek katalog bulamaz.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Çarşamba bitecek', 'wait'], ['Paketleme', 'Ekip bekliyor', 'stop'], ['Adres listesi', 'Başlamadı', 'stop']] } },
              { who: 'corecore', does: 'Kataloglar perşembe paketlenir, ama adresler hazır değildir. Sistem gönderimi gecikmiş gösterir.', screen: { title: 'Katalog projesi', rows: [['Baskı', 'Bitti', 'ok'], ['Paketleme', 'Adres bekliyor', 'stop'], ['Adres listesi', 'Gönderimi geciktiriyor', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Birbirini bekleyen işler', text: 'Yönetici hangi işin hangi işten sonra geleceğini yazar. Bir gün değişince plan etkilenen işleri gösterir.' },
        { title: 'Kişiye göre iş listesi', text: 'Her ekip üyesi kendi işini ve bitiş gününü görür. İş bitince listeden işaretler.' },
        { title: 'Ortak takvim', text: 'Takvim bütün teslim günlerini bir arada gösterir. Günü kimin değiştirdiği de yazar.' },
      ],
      limits: ['Ürün yeni teslim gününe kendi karar vermez. Günü proje yöneticisi seçer.', 'Plan, yazılan bilgi kadar doğrudur. Ekip gecikmeyi yazmazsa sistem gecikmeyi bilemez.'],
    },
    'en-GB': {
      what: 'This product is meant to keep a project’s tasks, people and dates in one plan. When one task is late, the plan will show which tasks follow it.',
      who: [
        { role: 'Project manager', gain: 'Sees which tasks a delay affects.' },
        { role: 'Team member', gain: 'Knows which task to do today.' },
      ],
      before: ['The plan sits in the manager’s own spreadsheet.', 'The team hears about a delay on the morning it arrives.', 'Nobody does other work while waiting for the printing.'],
      after: ['Everyone sees the same plan.', 'The team is told when the manager enters a new day.', 'While waiting, the team does the next task that is ready.'],
      flow: {
        title: 'The catalogue printing is two days late',
        story: 'Ada manages the printing and shipping of a new catalogue. Printing was due to finish on Monday. The printer needs two more days. The packing team is coming on Tuesday morning.',
        steps: [
          { who: 'Ada, project manager', does: 'Ada enters the new finishing day for the printing.', screen: { title: 'Catalogue project', rows: [['Printing', 'Ends on Wednesday', 'wait'], ['Packing', 'Starts on Tuesday', 'plain'], ['Address list', 'Starts on Friday', 'plain']] } },
          { who: 'corecore', does: 'The system shows that packing cannot start before the printing ends. The address list does not depend on it.', screen: { title: 'Catalogue project', rows: [['Printing', 'Ends on Wednesday', 'wait'], ['Packing', 'No catalogues on Tuesday', 'stop'], ['Address list', 'Can start now', 'wait']] } },
        ],
        choice: {
          title: 'Ada plans the team’s Tuesday',
          options: [
            { label: 'Moves packing back and the address list forward', steps: [
              { who: 'Ada, project manager', does: 'Ada changes the days of both tasks. The team sees the new plan at once.', screen: { title: 'Catalogue project', rows: [['Printing', 'Ends on Wednesday', 'wait'], ['Packing', 'Starts on Thursday', 'ok'], ['Address list', 'Starts on Tuesday', 'ok']] } },
              { who: 'Packing team', does: 'The team prepares the addresses on Tuesday. It starts packing the catalogues on Thursday.', screen: { title: 'Catalogue project', rows: [['Printing', 'Done', 'ok'], ['Packing', 'Started', 'ok'], ['Address list', 'Done', 'ok']] } },
            ] },
            { label: 'Leaves the other tasks as they are', steps: [
              { who: 'Packing team', does: 'The team arrives on Tuesday morning and finds no catalogues to pack.', screen: { title: 'Catalogue project', rows: [['Printing', 'Ends on Wednesday', 'wait'], ['Packing', 'Team is waiting', 'stop'], ['Address list', 'Not started', 'stop']] } },
              { who: 'corecore', does: 'The catalogues are packed on Thursday, but the addresses are not ready. The system marks the shipping as late.', screen: { title: 'Catalogue project', rows: [['Printing', 'Done', 'ok'], ['Packing', 'Waiting for addresses', 'stop'], ['Address list', 'Holding up the shipping', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Tasks that wait for each other', text: 'The manager notes which task follows which. When a day changes, the plan shows the affected tasks.' },
        { title: 'Task list for each person', text: 'Each team member sees their own tasks and due days. They tick off a task when it is done.' },
        { title: 'Shared calendar', text: 'The calendar shows all delivery days together. It also notes who changed a day.' },
      ],
      limits: ['The product does not decide on a new delivery day. The project manager chooses it.', 'The plan is only as right as the information entered. The system cannot know about a delay nobody enters.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Aufgaben, Personen und Termine eines Projekts in einem Plan stehen. Verspätet sich eine Aufgabe, soll der Plan die folgenden zeigen.',
      who: [
        { role: 'Projektleitung', gain: 'Sieht, welche Aufgaben eine Verspätung trifft.' },
        { role: 'Teammitglied', gain: 'Weiß, welche Aufgabe heute dran ist.' },
      ],
      before: ['Der Plan steht in einer eigenen Tabelle der Leitung.', 'Das Team erfährt von der Verspätung erst am Morgen vor Ort.', 'Während alle auf den Druck warten, bleibt andere Arbeit liegen.'],
      after: ['Alle sehen denselben Plan.', 'Trägt die Leitung einen neuen Tag ein, erfährt es das Team.', 'In der Wartezeit erledigt das Team die nächste mögliche Aufgabe.'],
      flow: {
        title: 'Der Druck des Katalogs verspätet sich um zwei Tage',
        story: 'Ada leitet Druck und Versand eines neuen Katalogs. Der Druck sollte am Montag fertig sein. Die Druckerei braucht zwei Tage länger. Das Packteam kommt am Dienstagmorgen.',
        steps: [
          { who: 'Ada, Projektleitung', does: 'Ada trägt den neuen Endtermin für den Druck ein.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Endet am Mittwoch', 'wait'], ['Verpackung', 'Beginnt am Dienstag', 'plain'], ['Adressliste', 'Beginnt am Freitag', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt, dass die Verpackung auf den Druck warten muss. Die Adressliste hängt nicht davon ab.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Endet am Mittwoch', 'wait'], ['Verpackung', 'Am Dienstag keine Kataloge', 'stop'], ['Adressliste', 'Kann jetzt beginnen', 'wait']] } },
        ],
        choice: {
          title: 'Ada plant den Dienstag des Teams',
          options: [
            { label: 'Verschiebt die Verpackung und zieht die Adressliste vor', steps: [
              { who: 'Ada, Projektleitung', does: 'Ada ändert die Tage beider Aufgaben. Das Team sieht den neuen Plan sofort.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Endet am Mittwoch', 'wait'], ['Verpackung', 'Beginnt am Donnerstag', 'ok'], ['Adressliste', 'Beginnt am Dienstag', 'ok']] } },
              { who: 'Packteam', does: 'Das Team bereitet am Dienstag die Adressen vor. Am Donnerstag beginnt es mit dem Verpacken.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Fertig', 'ok'], ['Verpackung', 'Begonnen', 'ok'], ['Adressliste', 'Fertig', 'ok']] } },
            ] },
            { label: 'Lässt die anderen Aufgaben unverändert', steps: [
              { who: 'Packteam', does: 'Das Team kommt am Dienstagmorgen und findet keine Kataloge vor.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Endet am Mittwoch', 'wait'], ['Verpackung', 'Team wartet', 'stop'], ['Adressliste', 'Nicht begonnen', 'stop']] } },
              { who: 'corecore', does: 'Die Kataloge sind am Donnerstag verpackt, aber die Adressen fehlen. Das System meldet den Versand als verspätet.', screen: { title: 'Katalogprojekt', rows: [['Druck', 'Fertig', 'ok'], ['Verpackung', 'Wartet auf Adressen', 'stop'], ['Adressliste', 'Hält den Versand auf', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Aufgaben, die aufeinander warten', text: 'Die Leitung legt fest, welche Aufgabe auf welche folgt. Ändert sich ein Tag, zeigt der Plan die Folgen.' },
        { title: 'Aufgabenliste je Person', text: 'Jedes Teammitglied sieht eigene Aufgaben und Termine. Fertige Aufgaben werden abgehakt.' },
        { title: 'Gemeinsamer Kalender', text: 'Der Kalender zeigt alle Liefertermine zusammen. Er hält auch fest, wer einen Tag geändert hat.' },
      ],
      limits: ['Das Produkt legt keinen neuen Liefertermin fest. Den wählt die Projektleitung.', 'Der Plan ist nur so richtig wie die Einträge. Eine nicht eingetragene Verspätung kennt das System nicht.'],
    },
  },
  'shared-documents': {
    'tr-TR': {
      what: 'Bu ürünle birkaç kişinin aynı belgeyi birlikte yazması hedefleniyor. Herkes tek metinde çalışacak ve önerisini o metnin yanına ekleyecek.',
      who: [
        { role: 'Yazar', gain: 'Bütün önerileri aynı cümlenin yanında karşılaştırır.' },
        { role: 'Editör, metni gözden geçiren kişi', gain: 'Metni bozmadan önerisini yazar.' },
      ],
      before: ['Belge e-postayla dolaşıyor ve dört kopyası oluşuyor.', 'Yazar iki kopyayı satır satır karşılaştırıyor.', 'Kimse son metnin hangisi olduğunu bilmiyor.'],
      after: ['Belge tek yerde duruyor.', 'Yazar iki öneriyi yan yana okuyor.', 'Herkes güncel metni görüyor.'],
      flow: {
        title: 'İki editör aynı cümle için ayrı öneri yazıyor',
        story: 'Deniz, müşterilere gidecek teslim koşullarını yazıyor. Belgede “en kısa sürede” yazıyor ve bu söz belirsiz. Ada ile Can daha açık bir süre öneriyor.',
        steps: [
          { who: 'Ada ve Can, editörler', does: 'Ada ile Can önerilerini aynı cümlenin yanına yazar.', screen: { title: 'Teslim koşulları belgesi', rows: [['Ada’nın önerisi', '“3 iş günü içinde”', 'wait'], ['Can’ın önerisi', '“5 iş günü içinde”', 'wait'], ['Belgedeki madde', '“En kısa sürede”', 'plain']] } },
          { who: 'corecore', does: 'Sistem iki önerinin aynı cümleyi değiştirdiğini yazara gösterir.', screen: { title: 'Teslim koşulları belgesi', rows: [['Ada’nın önerisi', '“3 iş günü içinde”', 'wait'], ['Can’ın önerisi', '“5 iş günü içinde”', 'wait'], ['Belgedeki madde', 'Karar bekliyor', 'wait']] } },
        ],
        choice: {
          title: 'Deniz depoya sorar ve 5 iş gününü seçer',
          options: [
            { label: 'Öneriyi ortak belgede kabul eder', steps: [
              { who: 'Deniz, yazar', does: 'Deniz, Can’ın önerisini kabul eder. Sistem yeni cümleyi belgeye koyar.', screen: { title: 'Teslim koşulları belgesi', rows: [['Ada’nın önerisi', 'Kabul edilmedi', 'plain'], ['Can’ın önerisi', 'Kabul edildi', 'ok'], ['Belgedeki madde', '“5 iş günü içinde”', 'ok']] } },
              { who: 'Ada, editör', does: 'Ada belgeyi açar. Seçilen cümleyi ve Deniz’in notunu okur.', screen: { title: 'Teslim koşulları belgesi', rows: [['Deniz’in notu', 'Depo bu süreyi istedi', 'plain'], ['Belgedeki madde', '“5 iş günü içinde”', 'ok']] } },
            ] },
            { label: 'Cümleyi kendi kopyasında düzeltir', steps: [
              { who: 'Deniz, yazar', does: 'Deniz belgeyi bilgisayarına indirir ve cümleyi orada değiştirir.', screen: { title: 'Teslim koşulları belgesi', rows: [['Ada’nın önerisi', 'Hâlâ bekliyor', 'wait'], ['Can’ın önerisi', 'Hâlâ bekliyor', 'wait'], ['Belgedeki madde', 'Ortak metinde değişmedi', 'stop']] } },
              { who: 'Ada, editör', does: 'Ada ortak belgeyi müşteriye gönderir. Müşteri eski ve belirsiz cümleyi okur.', screen: { title: 'Teslim koşulları belgesi', rows: [['Deniz’in notu', 'Yok', 'stop'], ['Belgedeki madde', '“En kısa sürede”', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Aynı anda yazma', text: 'Birkaç kişi aynı belgeyi aynı anda açar. Herkes ötekinin yazdığını hemen görür.' },
        { title: 'Öneri olarak yazma', text: 'Editör metni değiştirmeden önerisini ekler. Yazar öneriyi kabul eder ya da geri çevirir.' },
        { title: 'Eski metne dönme', text: 'Sistem belgenin eski hâllerini saklar. Yazar yanlış bir değişikliği geri alabilir.' },
      ],
      limits: ['Ürün, hangi önerinin doğru olduğunu bilmez. Bu seçimi yazar yapar.', 'Ürün, bilgisayara indirilen kopyayı güncellemez. Güncel metin yalnız ortak belgededir.'],
    },
    'en-GB': {
      what: 'This product is meant to let several people write the same document together. Everyone will work in one text and add suggestions beside it.',
      who: [
        { role: 'Author', gain: 'Compares all suggestions beside the same sentence.' },
        { role: 'Editor, who checks the text', gain: 'Adds a suggestion without changing the text itself.' },
      ],
      before: ['The document goes round by email and ends up as four copies.', 'The author compares two copies line by line.', 'Nobody knows which text is the final one.'],
      after: ['The document stays in one place.', 'The author reads two suggestions side by side.', 'Everyone sees the current text.'],
      flow: {
        title: 'Two editors suggest different words for one sentence',
        story: 'Deniz is writing the delivery terms for customers. The document says “as soon as possible”, which is unclear. Ada and Can each suggest a clearer time.',
        steps: [
          { who: 'Ada and Can, editors', does: 'Ada and Can write their suggestions beside the same sentence.', screen: { title: 'Delivery terms document', rows: [['Ada’s suggestion', '“Within 3 working days”', 'wait'], ['Can’s suggestion', '“Within 5 working days”', 'wait'], ['Text in the document', '“As soon as possible”', 'plain']] } },
          { who: 'corecore', does: 'The system shows the author that both suggestions change the same sentence.', screen: { title: 'Delivery terms document', rows: [['Ada’s suggestion', '“Within 3 working days”', 'wait'], ['Can’s suggestion', '“Within 5 working days”', 'wait'], ['Text in the document', 'Waiting for a decision', 'wait']] } },
        ],
        choice: {
          title: 'Deniz asks the warehouse and chooses 5 working days',
          options: [
            { label: 'Accepts the suggestion in the shared document', steps: [
              { who: 'Deniz, author', does: 'Deniz accepts Can’s suggestion. The system puts the new sentence in the document.', screen: { title: 'Delivery terms document', rows: [['Ada’s suggestion', 'Not accepted', 'plain'], ['Can’s suggestion', 'Accepted', 'ok'], ['Text in the document', '“Within 5 working days”', 'ok']] } },
              { who: 'Ada, editor', does: 'Ada opens the document. Ada reads the chosen sentence and Deniz’s note.', screen: { title: 'Delivery terms document', rows: [['Deniz’s note', 'The warehouse asked for this time', 'plain'], ['Text in the document', '“Within 5 working days”', 'ok']] } },
            ] },
            { label: 'Corrects the sentence in a private copy', steps: [
              { who: 'Deniz, author', does: 'Deniz downloads the document and changes the sentence there.', screen: { title: 'Delivery terms document', rows: [['Ada’s suggestion', 'Still waiting', 'wait'], ['Can’s suggestion', 'Still waiting', 'wait'], ['Text in the document', 'Unchanged in the shared text', 'stop']] } },
              { who: 'Ada, editor', does: 'Ada sends the shared document to a customer. The customer reads the old, unclear sentence.', screen: { title: 'Delivery terms document', rows: [['Deniz’s note', 'None', 'stop'], ['Text in the document', '“As soon as possible”', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Writing at the same time', text: 'Several people open the same document at once. Everyone sees what the others write.' },
        { title: 'Writing as a suggestion', text: 'An editor adds a suggestion without changing the text. The author accepts or declines it.' },
        { title: 'Going back to an older text', text: 'The system keeps older states of the document. The author can undo a wrong change.' },
      ],
      limits: ['The product does not know which suggestion is right. The author makes that choice.', 'The product does not update a downloaded copy. Only the shared document holds the current text.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen mehrere Personen gemeinsam an einem Dokument schreiben. Alle sollen im selben Text arbeiten und Vorschläge daneben setzen.',
      who: [
        { role: 'Verfasserin oder Verfasser', gain: 'Vergleicht alle Vorschläge direkt neben dem Satz.' },
        { role: 'Lektorat, das den Text prüft', gain: 'Macht Vorschläge, ohne den Text selbst zu ändern.' },
      ],
      before: ['Das Dokument geht per E-Mail herum und es entstehen vier Kopien.', 'Zwei Kopien werden Zeile für Zeile verglichen.', 'Niemand weiß, welcher Text der letzte ist.'],
      after: ['Das Dokument liegt an einem Ort.', 'Zwei Vorschläge stehen zum Vergleich nebeneinander.', 'Alle sehen den aktuellen Text.'],
      flow: {
        title: 'Zwei Personen schlagen für einen Satz Verschiedenes vor',
        story: 'Deniz schreibt die Lieferbedingungen für die Kundschaft. Im Dokument steht „so bald wie möglich“, und das ist unklar. Ada und Can schlagen genauere Fristen vor.',
        steps: [
          { who: 'Ada und Can, Lektorat', does: 'Ada und Can schreiben ihre Vorschläge neben denselben Satz.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Adas Vorschlag', '„Innerhalb von 3 Werktagen“', 'wait'], ['Cans Vorschlag', '„Innerhalb von 5 Werktagen“', 'wait'], ['Text im Dokument', '„So bald wie möglich“', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt Deniz, dass beide Vorschläge denselben Satz ändern.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Adas Vorschlag', '„Innerhalb von 3 Werktagen“', 'wait'], ['Cans Vorschlag', '„Innerhalb von 5 Werktagen“', 'wait'], ['Text im Dokument', 'Wartet auf Entscheidung', 'wait']] } },
        ],
        choice: {
          title: 'Deniz fragt im Lager nach und wählt 5 Werktage',
          options: [
            { label: 'Nimmt den Vorschlag im gemeinsamen Dokument an', steps: [
              { who: 'Deniz, Verfassung des Textes', does: 'Deniz nimmt Cans Vorschlag an. Das System setzt den neuen Satz ein.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Adas Vorschlag', 'Nicht angenommen', 'plain'], ['Cans Vorschlag', 'Angenommen', 'ok'], ['Text im Dokument', '„Innerhalb von 5 Werktagen“', 'ok']] } },
              { who: 'Ada, Lektorat', does: 'Ada öffnet das Dokument. Dort stehen der gewählte Satz und die Notiz von Deniz.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Notiz von Deniz', 'Das Lager braucht diese Frist', 'plain'], ['Text im Dokument', '„Innerhalb von 5 Werktagen“', 'ok']] } },
            ] },
            { label: 'Ändert den Satz in einer eigenen Kopie', steps: [
              { who: 'Deniz, Verfassung des Textes', does: 'Deniz lädt das Dokument herunter und ändert den Satz dort.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Adas Vorschlag', 'Wartet noch', 'wait'], ['Cans Vorschlag', 'Wartet noch', 'wait'], ['Text im Dokument', 'Im gemeinsamen Text unverändert', 'stop']] } },
              { who: 'Ada, Lektorat', does: 'Ada schickt das gemeinsame Dokument an eine Kundin. Sie liest den alten, unklaren Satz.', screen: { title: 'Dokument „Lieferbedingungen“', rows: [['Notiz von Deniz', 'Keine', 'stop'], ['Text im Dokument', '„So bald wie möglich“', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Gleichzeitig schreiben', text: 'Mehrere Personen öffnen dasselbe Dokument zugleich. Alle sehen sofort, was die anderen schreiben.' },
        { title: 'Als Vorschlag schreiben', text: 'Ein Vorschlag ändert den Text noch nicht. Wer den Text verfasst, nimmt ihn an oder lehnt ab.' },
        { title: 'Zurück zu einem älteren Text', text: 'Das System bewahrt ältere Stände des Dokuments auf. Eine falsche Änderung lässt sich zurücknehmen.' },
      ],
      limits: ['Das Produkt weiß nicht, welcher Vorschlag richtig ist. Das entscheidet, wer den Text verfasst.', 'Das Produkt aktualisiert keine heruntergeladene Kopie. Aktuell ist nur das gemeinsame Dokument.'],
    },
  },
  'surveys': {
    'tr-TR': {
      what: 'Bu ürünle müşterilere kısa sorular göndermek ve cevapları toplamak hedefleniyor. Ekip, bir yenilikten önceki ve sonraki cevapları karşılaştırabilecek.',
      who: [
        { role: 'Hizmet ekibi', gain: 'Müşterinin en çok neden şikâyet ettiğini sayıyla görür.' },
        { role: 'Bölge sorumlusu', gain: 'Kendi bölgesinin cevaplarını ayrı okur.' },
        { role: 'Müşteri', gain: 'Görüşünü telefonda beklemeden, birkaç dokunuşla yazar.' },
      ],
      before: ['Ekip müşterinin ne düşündüğünü tahmin ediyor.', 'Cevaplar kâğıtta kalıyor ve kimse saymıyor.', 'Yenilikten sonra işin düzelip düzelmediği belli olmuyor.'],
      after: ['Ekip müşteriye aynı kısa soruyu soruyor.', 'Sistem cevapları bölge bölge sayıyor.', 'Ekip eski ve yeni cevapları yan yana görüyor.'],
      flow: {
        title: 'Müşteriler teslimat saatini bilmiyor',
        story: 'Ekip, Kuzey bölgesindeki müşterilere teslimatı sordu. Birçok müşteri paketin kaçta geleceğini bilmediğini yazdı. Ekip bir çözüm deneyecek ve sonucu yeniden soracak.',
        steps: [
          { who: 'corecore', does: 'Sistem, “Paketin geliş saatini biliyordum” cümlesine gelen cevapları sayar.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'stop'], ['Denenen yenilik', 'Yok', 'plain'], ['İkinci anket', 'Gönderilmedi', 'plain']] } },
          { who: 'Hizmet ekibi', does: 'Ekip bu bölgede müşterilere iki saatlik bir teslimat aralığı bildirmeye başlar.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'plain'], ['Denenen yenilik', 'İki saatlik aralık bildiriliyor', 'ok'], ['İkinci anket', 'Hazırlanıyor', 'wait']] } },
        ],
        choice: {
          title: 'Ekip yeniliğin işe yarayıp yaramadığını sorar',
          options: [
            { label: 'Aynı soruyu yeniden gönderir', steps: [
              { who: 'Hizmet ekibi', does: 'Ekip aynı cümleyi aynı bölgeden 40 müşteriye yeniden gönderir.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'plain'], ['Denenen yenilik', 'İki saatlik aralık bildiriliyor', 'ok'], ['İkinci anket', 'Cevap bekleniyor', 'wait']] } },
              { who: 'corecore', does: 'Sistem iki sonucu yan yana gösterir. Saati bilmeyenlerin sayısı yarıya inmiş.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'plain'], ['Denenen yenilik', 'İki saatlik aralık bildiriliyor', 'ok'], ['İkinci anket', '40 kişiden 9’u saati bilmiyordu', 'ok']] } },
            ] },
            { label: 'Soruyu değiştirip gönderir', steps: [
              { who: 'Hizmet ekibi', does: 'Ekip bu kez yalnız “Teslimattan memnunum” cümlesini gönderir.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'plain'], ['Denenen yenilik', 'İki saatlik aralık bildiriliyor', 'ok'], ['İkinci anket', 'Başka soru gönderildi', 'stop']] } },
              { who: 'corecore', does: 'Cevaplar gelir, ama teslimat saatini anlatmaz. Sistem iki anketin karşılaştırılamadığını gösterir.', screen: { title: 'Teslimat anketi, Kuzey bölgesi', rows: [['İlk anket', '40 kişiden 18’i saati bilmiyordu', 'plain'], ['Denenen yenilik', 'İşe yaradı mı, bilinmiyor', 'stop'], ['İkinci anket', 'İlk anketle karşılaştırılamaz', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kısa anket hazırlama', text: 'Ekip soruyu yazar ve kimlere gideceğini seçer. Müşteri anketi telefonunda doldurur.' },
        { title: 'Önce ve sonra karşılaştırması', text: 'Sistem aynı sorunun iki dönemdeki cevaplarını yan yana koyar. Kaç kişinin cevap verdiği de yazar.' },
        { title: 'Bölgeye göre sonuç', text: 'Her bölge sorumlusu kendi bölgesinin cevaplarını görür. Şirket bu izni kendisi verir.' },
      ],
      limits: ['Anket yalnız cevap veren kişilerin görüşünü gösterir. Cevap vermeyenler başka düşünebilir.', 'Sayının değişmesi, nedeni tek başına göstermez. Ekip başka değişikliklere de bakmalıdır.'],
    },
    'en-GB': {
      what: 'This product is meant to send short questions to customers and collect the answers. Teams will be able to compare answers from before and after a change.',
      who: [
        { role: 'Service team', gain: 'Sees in numbers what customers complain about most.' },
        { role: 'Regional manager', gain: 'Reads the answers from one region on their own.' },
        { role: 'Customer', gain: 'Gives an opinion in a few taps, without waiting on the phone.' },
      ],
      before: ['The team guesses what customers think.', 'Answers stay on paper and nobody counts them.', 'After a change, nobody can tell if things got better.'],
      after: ['The team asks customers the same short question.', 'The system counts the answers for each region.', 'The team sees old and new answers side by side.'],
      flow: {
        title: 'Customers do not know when their delivery comes',
        story: 'The team asked customers in the North region about delivery. Many wrote that they did not know when the parcel would come. The team will try a solution and ask again.',
        steps: [
          { who: 'corecore', does: 'The system counts the answers to “I knew when my parcel would come”.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'stop'], ['Change being tried', 'None', 'plain'], ['Second survey', 'Not sent yet', 'plain']] } },
          { who: 'Service team', does: 'The team starts telling customers in this region a two-hour delivery window.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'plain'], ['Change being tried', 'Customers get a two-hour window', 'ok'], ['Second survey', 'Being prepared', 'wait']] } },
        ],
        choice: {
          title: 'The team asks whether the change helped',
          options: [
            { label: 'Sends the same question again', steps: [
              { who: 'Service team', does: 'The team sends the same sentence to 40 customers in the same region.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'plain'], ['Change being tried', 'Customers get a two-hour window', 'ok'], ['Second survey', 'Waiting for answers', 'wait']] } },
              { who: 'corecore', does: 'The system shows both results side by side. Half as many customers were unsure of the time.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'plain'], ['Change being tried', 'Customers get a two-hour window', 'ok'], ['Second survey', '9 of 40 did not know the time', 'ok']] } },
            ] },
            { label: 'Changes the question and sends it', steps: [
              { who: 'Service team', does: 'This time the team only sends “I am happy with the delivery”.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'plain'], ['Change being tried', 'Customers get a two-hour window', 'ok'], ['Second survey', 'Different question sent', 'stop']] } },
              { who: 'corecore', does: 'Answers come in, but they say nothing about the time. The system shows that the surveys cannot be compared.', screen: { title: 'Delivery survey, North region', rows: [['First survey', '18 of 40 did not know the time', 'plain'], ['Change being tried', 'Unclear whether it helped', 'stop'], ['Second survey', 'Cannot be compared', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Preparing a short survey', text: 'The team writes the question and chooses who gets it. Customers answer on their phones.' },
        { title: 'Comparing before and after', text: 'The system puts answers from two periods side by side. It also shows how many people answered.' },
        { title: 'Results by region', text: 'Each regional manager sees the answers from their own region. Your company gives this permission.' },
      ],
      limits: ['A survey only shows what the people who answered think. Others may think differently.', 'A change in the number does not prove the reason. The team should look at other changes too.'],
    },
    'de-DE': {
      what: 'Mit diesem Produkt sollen Teams kurze Fragen an Kunden senden und Antworten sammeln. Antworten vor und nach einer Änderung sollen vergleichbar sein.',
      who: [
        { role: 'Serviceteam', gain: 'Sieht in Zahlen, worüber sich Kunden am meisten beschweren.' },
        { role: 'Regionalleitung', gain: 'Liest die Antworten der eigenen Region getrennt.' },
        { role: 'Kundschaft', gain: 'Gibt die eigene Meinung mit wenigen Klicks ab, ohne Warteschleife.' },
      ],
      before: ['Das Team vermutet nur, was Kunden denken.', 'Antworten bleiben auf Papier und niemand zählt sie.', 'Nach einer Änderung bleibt offen, ob es besser wurde.'],
      after: ['Das Team stellt den Kunden dieselbe kurze Frage.', 'Das System zählt die Antworten je Region.', 'Das Team sieht alte und neue Antworten nebeneinander.'],
      flow: {
        title: 'Kunden wissen nicht, wann ihre Lieferung kommt',
        story: 'Das Team befragte Kunden in der Region Nord zur Lieferung. Viele wussten nicht, wann das Paket kommt. Das Team testet eine Lösung und fragt danach erneut.',
        steps: [
          { who: 'corecore', does: 'Das System zählt die Antworten zu „Ich wusste, wann mein Paket kommt“.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'stop'], ['Getestete Änderung', 'Keine', 'plain'], ['Zweite Umfrage', 'Noch nicht verschickt', 'plain']] } },
          { who: 'Serviceteam', does: 'Das Team nennt Kunden dieser Region nun ein Zeitfenster von zwei Stunden.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'plain'], ['Getestete Änderung', 'Zeitfenster von zwei Stunden', 'ok'], ['Zweite Umfrage', 'In Vorbereitung', 'wait']] } },
        ],
        choice: {
          title: 'Das Team fragt, ob die Änderung geholfen hat',
          options: [
            { label: 'Sendet dieselbe Frage noch einmal', steps: [
              { who: 'Serviceteam', does: 'Das Team sendet denselben Satz an 40 Kunden derselben Region.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'plain'], ['Getestete Änderung', 'Zeitfenster von zwei Stunden', 'ok'], ['Zweite Umfrage', 'Wartet auf Antworten', 'wait']] } },
              { who: 'corecore', does: 'Das System zeigt beide Ergebnisse nebeneinander. Nur noch halb so viele kannten die Uhrzeit nicht.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'plain'], ['Getestete Änderung', 'Zeitfenster von zwei Stunden', 'ok'], ['Zweite Umfrage', '9 von 40 kannten die Uhrzeit nicht', 'ok']] } },
            ] },
            { label: 'Ändert die Frage und sendet sie', steps: [
              { who: 'Serviceteam', does: 'Diesmal sendet das Team nur „Ich bin mit der Lieferung zufrieden“.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'plain'], ['Getestete Änderung', 'Zeitfenster von zwei Stunden', 'ok'], ['Zweite Umfrage', 'Andere Frage verschickt', 'stop']] } },
              { who: 'corecore', does: 'Die Antworten sagen nichts über die Uhrzeit. Das System zeigt, dass sich die Umfragen nicht vergleichen lassen.', screen: { title: 'Umfrage zur Lieferung, Region Nord', rows: [['Erste Umfrage', '18 von 40 kannten die Uhrzeit nicht', 'plain'], ['Getestete Änderung', 'Wirkung unbekannt', 'stop'], ['Zweite Umfrage', 'Nicht vergleichbar', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Kurze Umfrage erstellen', text: 'Das Team schreibt die Frage und wählt die Empfänger. Kunden antworten am Telefon.' },
        { title: 'Vorher und nachher vergleichen', text: 'Das System stellt Antworten aus zwei Zeiträumen nebeneinander. Es zeigt auch, wie viele geantwortet haben.' },
        { title: 'Ergebnisse je Region', text: 'Jede Regionalleitung sieht die Antworten ihrer Region. Ihr Unternehmen vergibt dieses Recht.' },
      ],
      limits: ['Eine Umfrage zeigt nur die Meinung derer, die antworten. Andere denken vielleicht anders.', 'Eine veränderte Zahl beweist noch keinen Grund. Das Team sollte auch andere Änderungen prüfen.'],
    },
  },
  'webinars': {
    'tr-TR': {
      what: 'Bu ürünle görüntülü toplantı ve internetten canlı eğitim yapılması hedefleniyor. Katılımcı sorusunu yazacak ve oturum yöneticisi soruları sıraya koyacak.',
      who: [
        { role: 'Eğitmen', gain: 'Anlatırken soru listesini okumak zorunda kalmaz.' },
        { role: 'Oturum yöneticisi', gain: 'Aynı soruları birleştirir ve eğitmene tek soru iletir.' },
        { role: 'Katılımcı', gain: 'Sorusunu yazar ve cevabı canlı dinler.' },
      ],
      before: ['Sorular sohbet yazılarının arasında kayboluyor.', 'Eğitmen aynı soruyu dört kez cevaplıyor.', 'Süre bitiyor ve bazı sorular cevapsız kalıyor.'],
      after: ['Sorular ayrı bir listede duruyor.', 'Eğitmen ortak soruyu bir kez cevaplıyor.', 'Liste cevapsız kalan soruyu gösteriyor.'],
      flow: {
        title: 'Dört katılımcı aynı adımda takılıyor',
        story: 'Can, internetten canlı bir kurulum eğitimi veriyor. Ada oturumu yönetiyor. Eğitimin bitmesine 10 dakika var ve altı yeni soru geliyor.',
        steps: [
          { who: 'Katılımcılar', does: 'Katılımcılar sorularını soru alanına yazar.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Dört soru', 'plain'], ['Diğer sorular', 'İki soru', 'plain'], ['Kalan süre', '10 dakika', 'plain']] } },
          { who: 'corecore', does: 'Sistem soruları oturum yöneticisine ayrı bir listede gösterir.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Dördü de bekliyor', 'wait'], ['Diğer sorular', 'İkisi de bekliyor', 'wait'], ['Kalan süre', '10 dakika', 'wait']] } },
        ],
        choice: {
          title: 'Ada soruları Can’a iletir',
          options: [
            { label: 'Aynı soruları tek soruda birleştirir', steps: [
              { who: 'Ada, oturum yöneticisi', does: 'Ada dört soruyu birleştirir ve listenin başına koyar.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Tek soru oldu', 'ok'], ['Diğer sorular', 'İkisi de sırada', 'wait'], ['Kalan süre', '9 dakika', 'plain']] } },
              { who: 'Can, eğitmen', does: 'Can adımı ekranında yeniden gösterir. Diğer iki soruya da zaman kalır.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Cevaplandı', 'ok'], ['Diğer sorular', 'İkisi de cevaplandı', 'ok'], ['Kalan süre', '1 dakika', 'ok']] } },
            ] },
            { label: 'Soruları geliş sırasıyla tek tek okur', steps: [
              { who: 'Can, eğitmen', does: 'Can aynı adımı her soru için baştan anlatır.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Dört kez anlatıldı', 'stop'], ['Diğer sorular', 'İkisi de bekliyor', 'wait'], ['Kalan süre', '1 dakika', 'stop']] } },
              { who: 'corecore', does: 'Eğitim biter. Sistem cevapsız iki soruyu Ada’ya liste olarak bırakır.', screen: { title: 'Canlı eğitimin soru listesi', rows: [['3. adımı soranlar', 'Cevaplandı', 'ok'], ['Diğer sorular', 'Yazılı cevap bekliyor', 'stop'], ['Kalan süre', 'Süre bitti', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Görüntü ve ekran paylaşma', text: 'Eğitmen kendini ve ekranını gösterir. Katılımcılar internet tarayıcısından izler.' },
        { title: 'Ayrı soru listesi', text: 'Sorular sohbetten ayrı durur. Oturum yöneticisi aynı soruları birleştirir.' },
        { title: 'Oturumdan sonra kalan sorular', text: 'Liste cevapsız soruları saklar. Ekip bu sorulara sonradan yazıyla cevap verir.' },
      ],
      limits: ['Ürün sorulara kendi cevap vermez. Cevabı eğitmen verir.', 'Görüntünün akıcı olması internet hızına bağlıdır. Ürün yavaş bir bağlantıyı hızlandıramaz.'],
    },
    'en-GB': {
      what: 'This product is meant for video meetings and live training over the internet. Participants will type questions and the session host will put them in order.',
      who: [
        { role: 'Trainer', gain: 'Does not have to read the question list while talking.' },
        { role: 'Session host', gain: 'Groups the same questions and passes on just one.' },
        { role: 'Participant', gain: 'Types a question and hears the answer live.' },
      ],
      before: ['Questions get lost among the chat messages.', 'The trainer answers the same question four times.', 'Time runs out and some questions stay unanswered.'],
      after: ['Questions are kept in a separate list.', 'The trainer answers a shared question once.', 'The list shows which question is still unanswered.'],
      flow: {
        title: 'Four participants get stuck at the same step',
        story: 'Can is giving live training on an installation over the internet. Ada hosts the session. There are 10 minutes left and six new questions arrive.',
        steps: [
          { who: 'Participants', does: 'Participants type their questions in the question field.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'Four questions', 'plain'], ['Other questions', 'Two questions', 'plain'], ['Time left', '10 minutes', 'plain']] } },
          { who: 'corecore', does: 'The system shows the questions to the host in a separate list.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'All four waiting', 'wait'], ['Other questions', 'Both waiting', 'wait'], ['Time left', '10 minutes', 'wait']] } },
        ],
        choice: {
          title: 'Ada passes the questions to Can',
          options: [
            { label: 'Groups the same questions into one', steps: [
              { who: 'Ada, session host', does: 'Ada groups the four questions and puts them at the top.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'Now one question', 'ok'], ['Other questions', 'Both next in line', 'wait'], ['Time left', '9 minutes', 'plain']] } },
              { who: 'Can, trainer', does: 'Can shows the step again on the screen. There is still time for the other two questions.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'Answered', 'ok'], ['Other questions', 'Both answered', 'ok'], ['Time left', '1 minute', 'ok']] } },
            ] },
            { label: 'Reads them one by one as they came in', steps: [
              { who: 'Can, trainer', does: 'Can explains the same step again for every question.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'Explained four times', 'stop'], ['Other questions', 'Both waiting', 'wait'], ['Time left', '1 minute', 'stop']] } },
              { who: 'corecore', does: 'The training ends. The system leaves Ada a list of the two unanswered questions.', screen: { title: 'Question list of the live training', rows: [['People asking about step 3', 'Answered', 'ok'], ['Other questions', 'Waiting for a written answer', 'stop'], ['Time left', 'Time is up', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Video and screen sharing', text: 'The trainer shows their face and their screen. Participants watch in a web browser.' },
        { title: 'Separate question list', text: 'Questions are kept apart from the chat. The host groups questions that are the same.' },
        { title: 'Questions left after the session', text: 'The list keeps the unanswered questions. The team answers them in writing later.' },
      ],
      limits: ['The product does not answer questions itself. The trainer does.', 'Smooth video depends on the internet speed. The product cannot speed up a slow connection.'],
    },
    'de-DE': {
      what: 'Dieses Produkt soll Videotreffen und Live-Schulungen über das Internet ermöglichen. Teilnehmende sollen Fragen schreiben, die eine Moderation ordnet.',
      who: [
        { role: 'Schulungsleitung', gain: 'Muss beim Erklären nicht nebenbei die Fragen lesen.' },
        { role: 'Moderation', gain: 'Fasst gleiche Fragen zusammen und gibt nur eine weiter.' },
        { role: 'Teilnehmende', gain: 'Schreiben ihre Frage und hören die Antwort live.' },
      ],
      before: ['Fragen gehen zwischen den Chatnachrichten verloren.', 'Dieselbe Frage wird viermal beantwortet.', 'Die Zeit ist um und einige Fragen bleiben offen.'],
      after: ['Fragen stehen in einer eigenen Liste.', 'Eine gemeinsame Frage wird einmal beantwortet.', 'Die Liste zeigt, welche Frage noch offen ist.'],
      flow: {
        title: 'Vier Teilnehmende hängen am selben Schritt fest',
        story: 'Can zeigt in einer Live-Schulung im Internet eine Installation. Ada moderiert. Es bleiben 10 Minuten und sechs neue Fragen kommen an.',
        steps: [
          { who: 'Teilnehmende', does: 'Die Teilnehmenden schreiben ihre Fragen in das Fragenfeld.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Vier Fragen', 'plain'], ['Andere Fragen', 'Zwei Fragen', 'plain'], ['Restzeit', '10 Minuten', 'plain']] } },
          { who: 'corecore', does: 'Das System zeigt der Moderation die Fragen in einer eigenen Liste.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Alle vier warten', 'wait'], ['Andere Fragen', 'Beide warten', 'wait'], ['Restzeit', '10 Minuten', 'wait']] } },
        ],
        choice: {
          title: 'Ada gibt die Fragen an Can weiter',
          options: [
            { label: 'Fasst gleiche Fragen zu einer zusammen', steps: [
              { who: 'Ada, Moderation', does: 'Ada fasst die vier Fragen zusammen und setzt sie nach oben.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Jetzt eine Frage', 'ok'], ['Andere Fragen', 'Beide danach an der Reihe', 'wait'], ['Restzeit', '9 Minuten', 'plain']] } },
              { who: 'Can, Schulungsleitung', does: 'Can zeigt den Schritt noch einmal am Bildschirm. Für die anderen beiden Fragen bleibt Zeit.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Beantwortet', 'ok'], ['Andere Fragen', 'Beide beantwortet', 'ok'], ['Restzeit', '1 Minute', 'ok']] } },
            ] },
            { label: 'Liest sie einzeln in der Reihenfolge des Eingangs vor', steps: [
              { who: 'Can, Schulungsleitung', does: 'Can erklärt denselben Schritt bei jeder Frage von vorn.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Viermal erklärt', 'stop'], ['Andere Fragen', 'Beide warten', 'wait'], ['Restzeit', '1 Minute', 'stop']] } },
              { who: 'corecore', does: 'Die Schulung endet. Das System gibt Ada eine Liste der zwei offenen Fragen.', screen: { title: 'Fragenliste der Live-Schulung', rows: [['Fragen zu Schritt 3', 'Beantwortet', 'ok'], ['Andere Fragen', 'Warten auf schriftliche Antwort', 'stop'], ['Restzeit', 'Zeit ist um', 'stop']] } },
            ] },
          ],
        },
      },
      features: [
        { title: 'Video und geteilter Bildschirm', text: 'Die Schulungsleitung zeigt sich und den eigenen Bildschirm. Teilnehmende sehen im Browser zu.' },
        { title: 'Eigene Fragenliste', text: 'Fragen stehen getrennt vom Chat. Die Moderation fasst gleiche Fragen zusammen.' },
        { title: 'Offene Fragen nach der Schulung', text: 'Die Liste bewahrt offene Fragen auf. Das Team beantwortet sie später schriftlich.' },
      ],
      limits: ['Das Produkt beantwortet keine Fragen. Das tut die Schulungsleitung.', 'Ein flüssiges Bild hängt vom Internet ab. Das Produkt macht eine langsame Verbindung nicht schneller.'],
    },
  },
};
