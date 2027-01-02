// The founder form: every question, and the one place that says when a question is asked.
// src/lib/founder-flow.mjs reads the rules; src/components/FounderDraft.astro draws the questions.
// Texts stand as [turkish, english, german]. American English is derived from the English text.
//
// `when` is a list of rules. A question is asked if one rule fits. A rule fits if every answer it names is given.
// The questions of an investment area rest on the topics of that area's page (src/data/focus-blueprints.ts).
import { FOCUS_AXES } from '../lib/focus-registry.mjs';

/** The five axes of the investment areas, in the order of FOCUS_AXES. */
export const SECTORS = ['compute', 'energy', 'digital', 'industry', 'life'];
export const OTHER = 'other';
/** The longest answer: an e-mail app may cut a longer draft. */
export const LIMIT = 500;

const TRIED = ['prototype', 'trial', 'sales'];
// Areas whose product can be a thing that has to be manufactured. In the others the question would be idle.
const MAKERS = ['ai', 'chips', 'quantum', 'power', 'centres', 'robotics', 'mobility', 'defence', 'space', OTHER];

export const STEPS = [
  { id: 'field', title: ['Alanınız', 'Your field', 'Ihr Bereich'] },
  { id: 'stage', title: ['Aşamanız', 'Your stage', 'Ihr Stand'] },
  { id: 'problem', title: ['Çözdüğünüz sorun', 'The problem you solve', 'Das Problem, das Sie lösen'],
    note: ['Müşteri adı, kişisel veri ve ticari sır yazmayın. Her soruya bir iki cümle yeter.', 'Leave out customer names, personal data and trade secrets. One or two sentences per question are enough.', 'Lassen Sie Kundennamen, personenbezogene Daten und Geschäftsgeheimnisse weg. Ein bis zwei Sätze je Frage genügen.'] },
  { id: 'proof', title: ['Denemeleriniz', 'What you have tried', 'Ihre Versuche'] },
  { id: 'focus', title: ['Alanınıza özel sorular', 'Questions about your field', 'Fragen zu Ihrem Bereich'] },
  { id: 'next', title: ['Sıradaki adımınız', 'Your next step', 'Ihr nächster Schritt'] },
];

const QUESTIONS = [
  { id: 'sector', step: 'field', required: true,
    label: ['Hangi sektörde çalışıyorsunuz?', 'Which sector do you work in?', 'In welchem Sektor arbeiten Sie?'],
    hint: ['Soruları bu seçime göre belirleriz.', 'Your choice decides which questions follow.', 'Ihre Auswahl bestimmt die weiteren Fragen.'],
    options: [...SECTORS, OTHER].map((value) => ({ value })) },
  { id: 'area', step: 'field', required: true, when: [{ sector: SECTORS }],
    label: ['Hangi konuda çalışıyorsunuz?', 'Which topic do you work on?', 'An welchem Thema arbeiten Sie?'],
    hint: ['Size yalnız bu konunun sorularını gösteririz.', 'We show you the questions for this topic only.', 'Wir zeigen Ihnen nur die Fragen zu diesem Thema.'],
    options: [...FOCUS_AXES.flatMap((ids, i) => ids.map((value) => ({ value, when: [{ sector: [SECTORS[i]] }] }))), { value: OTHER }] },
  { id: 'otherField', step: 'field', required: true, short: true, when: [{ sector: [OTHER] }, { area: [OTHER] }],
    label: ['Alanınızı kısaca yazın', 'Describe your field briefly', 'Beschreiben Sie Ihren Bereich kurz'],
    hint: ['Listemizde olmayan bir alanla da başvurabilirsiniz.', 'You can also apply with a field that is not on our list.', 'Sie können sich auch mit einem Bereich melden, der nicht auf unserer Liste steht.'] },

  { id: 'stage', step: 'stage', required: true,
    label: ['Şu an hangi aşamadasınız?', 'Which stage are you at now?', 'Wie weit sind Sie heute?'],
    hint: ['Aşamanıza uymayan soruları sormayız.', 'We leave out questions that do not fit your stage.', 'Fragen, die nicht zu Ihrem Stand passen, lassen wir weg.'],
    options: [
      { value: 'idea', label: ['Yalnız fikrim var', 'I have an idea', 'Ich habe eine Idee'] },
      { value: 'prototype', label: ['İlk örneği yaptım', 'I have built a first version', 'Ich habe eine erste Version gebaut'] },
      { value: 'trial', label: ['Kullanıcılar ürünü deniyor', 'Users are trying the product', 'Nutzer testen das Produkt'] },
      { value: 'sales', label: ['Ödeme yapan müşterim var', 'I have paying customers', 'Ich habe zahlende Kunden'] },
    ] },
  { id: 'product', step: 'stage', when: [{ area: MAKERS, stage: TRIED }, { sector: [OTHER], stage: TRIED }],
    label: ['Ne geliştiriyorsunuz?', 'What are you developing?', 'Was entwickeln Sie?'],
    hint: ['Cihaz yapanlara üretimi de sorarız.', 'If you make a device, we also ask about production.', 'Bei Geräten fragen wir auch nach der Fertigung.'],
    options: [
      { value: 'software', label: ['Yazılım', 'Software', 'Software'] },
      { value: 'device', label: ['Cihaz, parça veya malzeme', 'A device, part or material', 'Ein Gerät, Bauteil oder Material'] },
      { value: 'both', label: ['İkisi birlikte', 'Both together', 'Beides zusammen'] },
      { value: 'open', label: ['Henüz belli değil', 'Not decided yet', 'Noch offen'] },
    ] },

  { id: 'problem', step: 'problem', required: true,
    label: ['Kimin hangi sorununu çözüyorsunuz?', 'Whose problem do you solve, and which one?', 'Welches Problem lösen Sie für wen?'],
    hint: ['Örneğin depo çalışanları iadeleri elle sayıyor. Bu iş her gün iki saat sürüyor.', 'Example: Warehouse staff count returns by hand. It takes them two hours a day.', 'Beispiel: Das Lagerteam zählt Retouren von Hand. Das dauert jeden Tag zwei Stunden.'] },
  { id: 'today', step: 'problem',
    label: ['Bu sorunu bugün nasıl çözüyorlar?', 'How do they solve it today?', 'Wie lösen die Betroffenen es heute?'],
    hint: ['Müşterinin neden değişiklik isteyeceğini anlamak isteriz.', 'We want to understand why a customer would change.', 'Wir möchten verstehen, warum Kunden wechseln würden.'] },

  { id: 'plan', step: 'proof', when: [{ stage: ['idea'] }],
    label: ['Fikrinizi ilk olarak nasıl deneyeceksiniz?', 'How will you test your idea first?', 'Wie werden Sie Ihre Idee zuerst testen?'],
    hint: ['Fikrinizi neyin doğrulayacağını anlamak isteriz. Küçük bir plan yeter.', 'We want to understand what would confirm your idea. A small plan is enough.', 'Wir möchten verstehen, was Ihre Idee bestätigen würde. Ein kleiner Plan genügt.'] },
  { id: 'talks', step: 'proof', when: [{ stage: ['idea'] }],
    label: ['Bu sorunu yaşayan kişilerle konuştunuz mu?', 'Have you spoken to people who have this problem?', 'Haben Sie mit Betroffenen gesprochen?'],
    hint: ['Kaç kişiyle konuştuğunuzu ve ne duyduğunuzu yazın. Kişi adı yazmayın.', 'Tell us how many people and what you heard. Leave out their names.', 'Schreiben Sie, mit wie vielen und was Sie gehört haben. Nennen Sie keine Namen.'] },
  { id: 'tested', step: 'proof', when: [{ stage: TRIED }],
    label: ['Neyi denediniz ve ne gördünüz?', 'What did you test, and what did you see?', 'Was haben Sie getestet und was haben Sie gesehen?'],
    hint: ['Ürünün gerçekte nasıl çalıştığını anlamak isteriz. Ölçüm yoksa gördüğünüzü yazın.', 'We want to understand how the product works in practice. If you have no measurements, describe what you saw.', 'Wir möchten verstehen, wie das Produkt in der Praxis funktioniert. Ohne Messwerte beschreiben Sie, was Sie beobachtet haben.'] },
  { id: 'users', step: 'proof', when: [{ stage: ['trial'] }],
    label: ['Ürünü kim, ne kadar süredir deniyor?', 'Who is trying the product, and for how long?', 'Wer testet das Produkt, und seit wann?'],
    hint: ['Ad vermeyin. Örneğin “Bir depo iki aydır deniyor” yazın.', 'Give no names. Example: One warehouse has used it for two months.', 'Nennen Sie keine Namen. Beispiel: Ein Lager testet es seit zwei Monaten.'] },
  { id: 'sales', step: 'proof', when: [{ stage: ['sales'] }],
    label: ['Kaç müşteri ödüyor, kaçı yeniden satın aldı?', 'How many customers pay, and how many bought again?', 'Wie viele Kunden zahlen, wie viele kauften erneut?'],
    hint: ['Yeniden alan müşteri, ürünün işe yaradığını gösterir. Ad vermeyin.', 'A customer who buys again shows that the product works. Give no names.', 'Wer erneut kauft, zeigt, dass das Produkt hilft. Nennen Sie keine Namen.'] },
  { id: 'build', step: 'proof', when: [{ stage: TRIED, product: ['device', 'both'] }],
    label: ['Üretimi denediniz mi?', 'Have you tried production?', 'Haben Sie die Fertigung erprobt?'],
    hint: ['Çok sayıda üretim, tek örnekte görülmeyen sorunlar çıkarabilir.', 'Making many can bring up problems that a single unit does not show.', 'Bei größeren Stückzahlen zeigen sich Probleme, die ein Einzelstück nicht zeigt.'],
    options: [
      { value: 'none', label: ['Henüz denemedik', 'Not yet', 'Noch nicht'] },
      { value: 'single', label: ['Yalnız tek örnek yaptık', 'We made a single unit only', 'Wir haben nur ein Einzelstück gebaut'] },
      { value: 'batch', label: ['Küçük bir parti ürettik', 'We made a small batch', 'Wir haben eine Kleinserie gefertigt'] },
      { value: 'series', label: ['Düzenli üretiyoruz', 'We produce regularly', 'Wir fertigen laufend'] },
    ] },

  { id: 'permit', step: 'focus', when: [{ sector: ['life'] }],
    label: ['Ürününüzün izin durumu nedir?', 'Where do you stand with approval?', 'Wie ist der Stand der Zulassung?'],
    hint: ['İzin süresi planınızı değiştirebilir.', 'The approval process can change your plan.', 'Das Zulassungsverfahren kann Ihren Plan verändern.'],
    options: [
      { value: 'unknown', label: ['İzin gerekip gerekmediğini bilmiyoruz', 'We do not know whether we need approval', 'Wir wissen nicht, ob wir eine Zulassung brauchen'] },
      { value: 'not-needed', label: ['İzin gerekmiyor', 'We need no approval', 'Wir brauchen keine Zulassung'] },
      { value: 'before', label: ['Henüz başvurmadık', 'We have not applied yet', 'Wir haben noch keinen Antrag gestellt'] },
      { value: 'waiting', label: ['Başvurduk, yanıt bekliyoruz', 'We have applied and are waiting', 'Wir haben einen Antrag gestellt und warten'] },
      { value: 'granted', label: ['İzin aldık', 'We have approval', 'Wir haben die Zulassung'] },
    ] },
];

// Two questions for each area: the first for everyone, the second only after a first version exists.
const AREA_QUESTIONS = {
  ai: [
    [['Müşteri bugünkü yazılımını değiştirmeden kullanabilir mi?', 'Can customers keep their present software unchanged?', 'Können Kunden ihre heutige Software unverändert nutzen?'],
      ['Geçiş uzun sürerse müşteri yeni işlemciyi almayabilir.', 'If the change takes long, customers may not buy the new processor.', 'Dauert der Wechsel lange, kaufen Kunden den neuen Prozessor vielleicht nicht.']],
    [['Bir doğru yanıt ne kadar elektrik harcıyor?', 'How much power does one correct answer use?', 'Wie viel Strom braucht eine richtige Antwort?'],
      ['Aynı elektrikle alınan doğru yanıtları karşılaştırırız.', 'We compare correct answers for the same amount of power.', 'Wir vergleichen richtige Antworten bei gleichem Stromverbrauch.']]],
  chips: [
    [['Ürününüz fabrikanın hangi adımında kullanılacak?', 'At which step in the factory is your product used?', 'In welchem Schritt der Fabrik wird Ihr Produkt eingesetzt?'],
      ['Yeni bir adım, çalışan üretim hattını bozmamalı.', 'A new step must not upset a running production line.', 'Ein neuer Schritt darf die laufende Fertigung nicht stören.']],
    [['Denemede kaç parçanın kaçı sağlam çıktı?', 'How many parts did you test, and how many were good?', 'Wie viele Teile haben Sie geprüft, wie viele waren gut?'],
      ['Sağlam parça oranı, parça başına maliyeti belirler.', 'The share of good parts sets the cost per part.', 'Der Anteil guter Teile bestimmt die Kosten je Teil.']]],
  quantum: [
    [['Hangi hesabı bugünkü bilgisayarlardan iyi yapacaksınız?', 'Which calculation will you do better than today’s computers?', 'Welche Berechnung lösen Sie besser als heutige Computer?'],
      ['Sonucu bugünkü en iyi yöntemle karşılaştırırız.', 'We compare the result with the best method in use today.', 'Wir vergleichen das Ergebnis mit dem besten heutigen Verfahren.']],
    [['Deneyi kaç kez yaptınız, sonuç ne kadar değişti?', 'How often did you run the test, and how much did results vary?', 'Wie oft lief der Versuch, und wie stark schwankte das Ergebnis?'],
      ['Tekrarlanan sonuç, tek bir iyi sonuçtan daha çok şey anlatır.', 'A repeated result tells us more than a single good one.', 'Ein wiederholtes Ergebnis sagt mehr aus als ein einzelnes gutes.']]],
  power: [
    [['Ürününüz en yoğun saatlerde şebekeye nasıl yardım eder?', 'How does your product help the grid at peak hours?', 'Wie hilft Ihr Produkt dem Netz zu Spitzenzeiten?'],
      ['Şebekeyi en çok yoğun saatler zorlar.', 'Peak hours put the most strain on the grid.', 'Spitzenzeiten belasten das Netz am stärksten.']],
    [['Hangi güvenlik belgelerini aldınız, hangileri eksik?', 'Which safety certificates do you have, and which are missing?', 'Welche Sicherheitsnachweise haben Sie, welche fehlen?'],
      ['Şebekede kullanılan cihazlar için belge gerekebilir.', 'Equipment used on the grid may need certificates.', 'Geräte im Stromnetz können Nachweise erfordern.']]],
  centres: [
    [['Bir parça değişirken öbür sunucular çalışabilir mi?', 'Can the other servers keep running while a part is replaced?', 'Können die übrigen Server weiterlaufen, wenn ein Teil getauscht wird?'],
      ['Veri merkezi bakım sırasında da çalışmalı.', 'A data centre has to keep running during maintenance.', 'Ein Rechenzentrum muss auch während der Wartung laufen.']],
    [['Soğutma ne kadar elektrik ve su harcıyor?', 'How much power and water does cooling use?', 'Wie viel Strom und Wasser braucht die Kühlung?'],
      ['Elektriği azaltan bir yöntem daha çok su harcayabilir.', 'A method that saves power may use more water.', 'Ein Verfahren, das Strom spart, kann mehr Wasser brauchen.']]],
  cloud: [
    [['Müşteri verisini alıp başka bir hizmete geçebilir mi?', 'Can customers take their data and move to another service?', 'Können Kunden mit ihren Daten zu einem anderen Dienst wechseln?'],
      ['Müşteri tek bir hizmete bağlı kalmak istemeyebilir.', 'Customers may not want to depend on a single service.', 'Kunden möchten vielleicht nicht von einem Dienst abhängen.']],
    [['Bir işlem size kaça mal oluyor?', 'What does one transaction cost you?', 'Was kostet Sie ein einzelner Vorgang?'],
      ['Örneğin bir siparişin veya bir aramanın maliyetini yazın.', 'Example: the cost of one order or one search.', 'Beispiel: die Kosten einer Bestellung oder einer Suche.']]],
  security: [
    [['Ürününüz hangi sistemleri korur, hangilerini korumaz?', 'Which systems does your product protect, and which not?', 'Welche Systeme schützt Ihr Produkt, welche nicht?'],
      ['Korumanın sınırını bilmek isteriz. Açık bir güvenlik sorununu yazmayın.', 'We want to know the limits. Do not describe an unfixed security flaw.', 'Wir möchten die Grenzen kennen. Beschreiben Sie keine offene Sicherheitslücke.']],
    [['Verdiği uyarıların ne kadarı gerçek bir sorun?', 'How many of its alerts point to a real problem?', 'Wie viele der Warnungen zeigen ein echtes Problem?'],
      ['Gereksiz uyarılar gerçek saldırıyı gizleyebilir.', 'Needless alerts can hide a real attack.', 'Unnötige Warnungen können einen echten Angriff verdecken.']]],
  software: [
    [['Müşteri eski verisini yeni programa nasıl taşıyacak?', 'How will customers move their old data across?', 'Wie übernehmen Kunden ihre alten Daten?'],
      ['Veriyi taşımak programın ücretinden pahalı olabilir.', 'Moving the data can cost more than the software.', 'Die Datenübernahme kann mehr kosten als die Software.']],
    [['Çalışanlar hangi işi baştan sona programda bitiriyor?', 'Which task do staff finish entirely in the software?', 'Welche Aufgabe erledigt das Team ganz in der Software?'],
      ['Satılan hesap sayısına değil, biten işe bakarız.', 'We look at finished work, not at the number of accounts sold.', 'Uns zählt erledigte Arbeit, nicht die Zahl verkaufter Konten.']]],
  finance: [
    [['Parayı kim tutacak, gereken izin kimde?', 'Who holds the money, and who has the licence for it?', 'Wer verwahrt das Geld, und wer hat die Erlaubnis dafür?'],
      ['Her adımın sorumlusu baştan belli olmalı.', 'It must be clear from the start who answers for each step.', 'Von Anfang an muss klar sein, wer für welchen Schritt haftet.']],
    [['Ödeme yarıda kalınca kayıt nasıl düzeliyor?', 'How is the record corrected when a payment breaks off?', 'Wie wird der Eintrag berichtigt, wenn eine Zahlung abbricht?'],
      ['Müşteriden aynı ödeme iki kez alınmamalı.', 'Nobody should be charged twice for the same payment.', 'Niemand darf für dieselbe Zahlung doppelt belastet werden.']]],
  ads: [
    [['Reklamın getirdiği ek satışı nasıl ölçeceksiniz?', 'How will you measure the extra sales an ad brings?', 'Wie messen Sie die zusätzlichen Verkäufe durch Werbung?'],
      ['Bazı müşteriler reklamı görmese de alışveriş yapar.', 'Some customers would buy without seeing the ad.', 'Manche Kunden kaufen auch, ohne die Werbung zu sehen.']],
    [['Sahte tıklamaları nasıl ayırıyorsunuz?', 'How do you filter out fake clicks?', 'Wie filtern Sie gefälschte Klicks heraus?'],
      ['Sahte tıklama reklam bütçesini boşa harcar.', 'Fake clicks waste the advertising budget.', 'Gefälschte Klicks verschwenden das Werbebudget.']]],
  robotics: [
    [['Robotunuz çalışan üretim hattına nasıl bağlanacak?', 'How will your robot join a running production line?', 'Wie wird Ihr Roboter in eine laufende Linie eingebunden?'],
      ['Fabrika kurulum için haftalarca duramaz.', 'A factory cannot stop for weeks to install it.', 'Eine Fabrik kann für den Einbau nicht wochenlang stillstehen.']],
    [['Bir vardiyada kaç sağlam parça çıkıyor?', 'How many good parts come out of one shift?', 'Wie viele gute Teile entstehen in einer Schicht?'],
      ['Tek hareketin hızına değil, vardiyanın sonucuna bakarız.', 'We look at the whole shift, not at the speed of one movement.', 'Uns zählt die ganze Schicht, nicht das Tempo einer Bewegung.']]],
  mobility: [
    [['Araç hangi yolda ve hangi havada çalışacak?', 'On which route and in which weather will the vehicle run?', 'Auf welcher Strecke und bei welchem Wetter fährt das Fahrzeug?'],
      ['Bir yoldaki sonuç başka bir yolda değişebilir.', 'A result from one route may not hold on another.', 'Ein Ergebnis von einer Strecke gilt nicht unbedingt für eine andere.']],
    [['Bir kişi aynı anda kaç aracı izliyor?', 'How many vehicles does one person watch at a time?', 'Wie viele Fahrzeuge überwacht eine Person gleichzeitig?'],
      ['Her araç için bir kişi gerekiyorsa işçilik azalmaz.', 'If each vehicle needs its own person, no labour is saved.', 'Braucht jedes Fahrzeug eine eigene Person, sinkt der Aufwand nicht.']]],
  defence: [
    [['Ürününüz sivil alanda da kullanılabilir mi?', 'Can your product also be used for civilian work?', 'Lässt sich Ihr Produkt auch zivil nutzen?'],
      ['Yalnız herkese açık bilgileri yazın.', 'Write only what is already public.', 'Schreiben Sie nur, was bereits öffentlich ist.']],
    [['Ürünün bakımını kim, nasıl yapacak?', 'Who will maintain the product, and how?', 'Wer wartet das Produkt, und wie?'],
      ['Uzun yıllar kullanılan üründe bakım önemli bir giderdir. Yalnız herkese açık bilgileri yazın.', 'Over many years, maintenance is a major cost. Write only what is already public.', 'Über viele Jahre ist die Wartung ein großer Kostenpunkt. Schreiben Sie nur, was bereits öffentlich ist.']]],
  space: [
    [['Veriniz müşterinin hangi işine yarayacak?', 'Which task will your data help the customer with?', 'Bei welcher Aufgabe helfen Ihre Daten den Kunden?'],
      ['Müşteri ham görüntüyü değil, işine yarayan bilgiyi arar.', 'Customers look for useful information, not raw images.', 'Kunden suchen nützliche Informationen, keine Rohbilder.']],
    [['Uzaya çıkmadan önce yerde neyi denediniz?', 'What did you test on the ground before launch?', 'Was haben Sie vor dem Start am Boden getestet?'],
      ['Yerde bulunan hatayı düzeltmek daha kolaydır.', 'A fault is easier to fix on the ground.', 'Am Boden lässt sich ein Fehler leichter beheben.']]],
  biotech: [
    [['Çalışmanızı hangi koşullarda yaptınız veya yapacaksınız?', 'Under which conditions did you, or will you, run your study?', 'Unter welchen Bedingungen lief oder läuft Ihre Studie?'],
      ['Sonuç başka koşullarda değişebilir. Hasta bilgisi yazmayın.', 'Results may differ under other conditions. Leave out patient data.', 'Unter anderen Bedingungen kann das Ergebnis abweichen. Lassen Sie Patientendaten weg.']],
    [['Sonucunuzu başka bir ekip de buldu mu?', 'Has another team found the same result?', 'Hat ein anderes Team dasselbe Ergebnis gefunden?'],
      ['Başka bir ekip aynı sonucu bulursa kanıtınız güçlenir.', 'Your evidence is stronger if another team finds the same.', 'Findet ein anderes Team dasselbe, ist Ihr Nachweis stärker.']]],
};

const LAST = [
  { id: 'next', step: 'next',
    label: ['Yatırımla ilk olarak ne yapacaksınız?', 'What will you do first with the investment?', 'Was tun Sie mit dem Kapital zuerst?'],
    hint: ['Paranın hangi işe gideceğini anlamak isteriz. Örneğin “İkinci bir depoda üç ay deneme yapacağız” yazın.', 'We want to understand what the money is for. Example: We will run a three-month trial in a second warehouse.', 'Wir möchten verstehen, wofür das Geld gedacht ist. Beispiel: Wir testen drei Monate lang in einem zweiten Lager.'] },
  { id: 'need', step: 'next', short: true,
    label: ['Bu adım için ne kadar para gerekiyor?', 'How much money does this step need?', 'Wie viel Geld braucht dieser Schritt?'],
    hint: ['Tutarın bu adıma uyup uymadığını anlamak isteriz. Yaklaşık tutarı ve para birimini yazın.', 'We want to understand whether the amount fits this step. Give a rough amount and the currency.', 'Wir möchten verstehen, ob der Betrag zu diesem Schritt passt. Nennen Sie einen ungefähren Betrag und die Währung.'] },
  { id: 'name', step: 'next', short: true,
    label: ['Girişiminizin adı nedir?', 'What is your start-up called?', 'Wie heißt Ihr Start-up?'],
    hint: ['Bu ad e-postanızın konusunda görünür. Henüz bir ad yoksa boş bırakın.', 'The name appears in the subject of your e-mail. Leave it empty if you have no name yet.', 'Der Name erscheint im Betreff Ihrer E-Mail. Lassen Sie das Feld leer, wenn es noch keinen Namen gibt.'] },
];

export const FIELDS = [
  ...QUESTIONS,
  ...Object.entries(AREA_QUESTIONS).flatMap(([area, list]) => list.map(([label, hint], i) => ({
    id: `${area}-${i + 1}`, step: 'focus', area, label, hint,
    when: [i ? { area: [area], stage: TRIED } : { area: [area] }],
  }))),
  ...LAST,
];
