import { company, site } from '../site.config.mjs';
import { registryLabel } from '../lib/registry.mjs';
import { groups } from '../lib/products.mjs';

export type Translate = (tr:string, en:string, de:string) => string;
export type Link = { label:string, href:string };
export interface Option {
  label:string;
  body?: string;
  links?:Link[];
  copy?:string;
  columns?:string[][];
  code?:string;
  detail?:string;
}
export interface Lab {
  title:string;
  style:'route'|'map'|'register'|'journal'|'flow'|'compare'|'experiment'|'archive';
  choices:Option[];
  note?:string;
  sub?:string[];
}
export function makeLab(path:string, ctx:any, record:any, t:Translate):Lab|undefined {
  const page = (id:string):Link => ({label:registryLabel(id,ctx.locale),href:ctx.page(id)});
  const pages = (...ids:string[]) => ids.map(page);
  const link = (label:string, href:string) => ({label,href});
  const core = link('corecore',ctx.record('portfolio','corecore'));
  const identity = link('idp pass',ctx.record('portfolio','idp-pass'));
  const mail = (subject:string) => link(company.contact_channels.email,'mailto:'+company.contact_channels.email+'?subject='+encodeURIComponent(subject));
  const contact = page('contact');
  const example = t('Kurgusal örnek. Gerçek kayıtlar değişmez.','Fictional example. No records are changed.','Fiktives Beispiel. Tatsächliche Daten bleiben unverändert.');
  const texts = ctx.tr(record).texts;
  const founder = t('Kurucu','Founder','Gründerteam');
  const investor = t('Yatırımcı','Investor','Investor');
  const partner = t('Teknoloji ortağı','Technology partner','Technologiepartner');
  const pitch = t('Müşterilerinizden ne öğrendiniz? Aradığınız destek ürünün gelişimine nasıl katkı sağlayacak?','What have you learned from your customers? How would the support you seek help develop the product?','Was haben Sie von Ihrer Kundschaft gelernt? Wie würde die gewünschte Unterstützung Ihr Produkt voranbringen?');
  const scope = t('İncelediğiniz şirketi ve hangi belgeyi aradığınızı belirtin.','Name the company and the document you need.','Nennen Sie das Unternehmen und die gesuchte Unterlage.');
  const integration = t('Bağlanacak uygulamaları ve aktarılacak alanları listeleyin.','List the applications and fields you want to connect.','Listen Sie die Anwendungen und die zu übertragenden Felder auf.');
  const security = t('Güvenlik açığı','Security vulnerability','Sicherheitslücke');
  const privacy = page('privacy');
  const sales = t('Satış','Sales','Vertrieb');
  const stock = t('Depo','Warehouse','Lager');
  const team = t('Ekip üyesi','Team member','Teammitglied');
  const manager = t('Yönetici','Manager','Leitung');
  const order = t('Sipariş','Order','Bestellung');
  const leave = t('İzin talebi','Leave request','Urlaubsantrag');
  const repo = (id:string, suffix='') => id === 'core' ? link('corecore',site.corecore.repoUrl+suffix) : link('idp pass',site.idpass.repoUrl+suffix);
  const product = (slug:string) => {
    const item = ctx.records.products.find((r:any)=>r.id==='product-'+slug);
    return link(ctx.tr(item).title,ctx.record('products',item.id));
  };
  switch (path) {
    case '': return {title:t('AtonotA ile iletişim','Connect with AtonotA','Kontakt zu AtonotA'),style:'route',choices:[
      {label:t('Kurucular','Founders','Gründungsteams'),body:t('Girişiminizi kısa bir e-postayla tanıtabilirsiniz. Kurucu rehberlerimizde örnekler bulabilirsiniz.', 'A short email is enough to introduce your company. Our founder guides include examples.', 'Eine kurze E-Mail genügt für die Vorstellung. Unsere Leitfäden enthalten Beispiele.'),links:pages('founders','founder_library')},
      {label:t('Yatırımcılar','Investors','Investoren'),body:t('Yatırım kararlarımıza yön veren ölçütleri ve kamuya açıklayabildiğimiz bilgileri paylaşıyoruz.', 'We share our investment criteria and the details we have permission to publish.', 'Wir erläutern unsere Kriterien und veröffentlichen Angaben zu Beteiligungen, sobald sie freigegeben sind.'),links:pages('approach','portfolio','capital')},
      {label:t('Basın','Media','Presse'),body:t('Şirket profili, yönetim bilgileri ve marka dosyaları basın mensuplarının kullanımına açıktır.', 'Journalists can access our company profile, governance information and brand assets.', 'Für Medien stehen unser Unternehmensprofil, Angaben zur Unternehmensführung und Markenmaterial bereit.'),links:pages('media','about','stewardship')}
    ]};
    case 'grup-yapisi': return {
      title:t('Muhatap ve karar sınırı rehberi','Counterparty and authority guide','Leitfaden zu Zuständigkeit und Rechtsträgern'),
      style:'map',
      choices:[
        {
          label:t('Sermaye ortaklığı','Equity ownership','Kapitalbeteiligung'),
          body:t('Çatı şirket teknoloji girişimlerine sermaye sağlar ve kendi pay sahipliğine ilişkin kararları yönetir.', 'The parent holding company commits equity capital to technology ventures and manages its own shareholdings.', 'Die Dachgesellschaft stellt Technologieunternehmen Eigenkapital bereit und verwaltet ihre eigenen Gesellschaftsanteile.'),
          columns:[
            [t('Çatı şirketin yetkisi','Holding authority','Befugnis der Holding'),t('Yatırım tahsisi, hissedar hakları ve grup düzeyindeki izinli duyurular.','Capital allocation, shareholder rights and permitted group-level disclosures.','Kapitalzusage, Gesellschafterrechte und freigegebene Gruppenmitteilungen.')],
            [t('Sözleşme sınırı','Contractual limit','Vertragsgrenze'),t('Pay sahipliği tek başına girişimin müşteri sözleşmelerini çatı şirkete taşımaz.','Holding shares does not transfer a venture’s customer agreements to the parent company.','Ein Gesellschaftsanteil macht die Holding nicht zur Partei von Kundenverträgen.')]
          ],
          links:pages('approach','portfolio','investment_focus')
        },
        {
          label:t('Bağımsız girişimler','Operating ventures','Beteiligungsunternehmen'),
          body:t('Her girişim ayrı tüzel kişiliğe sahiptir ve günlük operasyonlarını kendi kurucu ekibiyle bağımsız yürütür.', 'Each venture operates as a separate legal entity whose founding team directs daily operations independently.', 'Jedes Unternehmen agiert als eigener Rechtsträger und wird im Tagesgeschäft vom Gründungsteam geführt.'),
          columns:[
            [t('Kurucu ekibin yetkisi','Founder authority','Befugnis des Gründungsteams'),t('Ürün yol haritası, mühendislik öncelikleri, fiyatlandırma ve müşteri desteği.','Product roadmap, engineering priorities, pricing and customer support.','Produktplanung, technische Prioritäten, Preise und Kundenbetreuung.')],
            [t('Ticari muhatap','Commercial party','Vertragspartner'),t('Fatura ve abonelik sorularında sözleşmede unvanı yazan şirket esas alınır.','For billing and subscriptions, rely on the registered company named in your contract.','Für Rechnungen und Abonnements zählt die im Vertrag genannte Gesellschaft.')]
          ],
          links:pages('founders','founder_library','product_status')
        },
        {
          label:t('Kamuyu aydınlatma','Public records','Veröffentlichungen'),
          body:t('Resmî yazışma, belge doğrulama ve yayın izinleri tüzel kişilik ile dönem bilgisine göre yürütülür.', 'Formal correspondence, document verification and disclosure permissions follow legal entity and reporting period.', 'Formeller Schriftverkehr, Dokumentenprüfung und Freigaben richten sich nach Rechtsträger und Zeitraum.'),
          columns:[
            [t('Doğrulanacak bilgi','What to check','Zu prüfende Angaben'),t('Tam ticaret unvanı, vergi kaydı, açıklama tarihi ve ürün erişim durumu.','Full registered title, tax record, disclosure date and product availability status.','Vollständige Firma, Steuerdaten, Mitteilungsdatum und Produktstatus.')],
            [t('Başvuru yolu','Contact route','Anlaufstelle'),scope]
          ],
          links:pages('impressum','capital','stewardship')
        }
      ]
    };
    case 'hakkimizda': return {
      title:t('AtonotA’yı hangi rolden inceliyorsunuz?','Explore AtonotA from your perspective','AtonotA aus Ihrer Perspektive'),
      style:'register',
      choices:[
        {
          label:founder,
          body:t('Uzun vadeli teknik geliştirme gerektiren girişimlerde müşteri kanıtını ve sermayenin çözeceği belirsizliği birlikte inceliyoruz.','We examine customer evidence alongside the technical or commercial uncertainty that new equity capital will resolve.','Wir betrachten Kundenerfahrungen zusammen mit der technischen oder wirtschaftlichen Frage, die neues Kapital klären soll.'),
          columns:[
            [t('Korunan alan','What stays yours','Was bei Ihnen bleibt'),t('Ekip yönetimi, ürün öncelikleri ve müşteri ilişkileri kurucularda kalır.','Team leadership, product priorities and customer relationships remain with founders.','Teamführung, Produktprioritäten und Kundenbeziehungen bleiben beim Gründungsteam.')],
            [t('İlk adım','First step','Erster Schritt'),pitch]
          ],
          links:pages('approach','founders','founder_library')
        },
        {
          label:investor,
          body:t('İstanbul merkezli anonim şirket yapımızla araştırma kapsamını, geliştirilen yazılımları ve açıklanan ortaklıkları ayrı kayıtlarla yayımlıyoruz.','From our Istanbul joint-stock parent company, we separate research fields, software in development and disclosed investments.','Als Aktiengesellschaft in Istanbul trennen wir Forschungsfelder, Software in Entwicklung und freigegebene Beteiligungen.'),
          columns:[
            [t('Kurumsal dayanak','Corporate basis','Rechtliche Basis'),t('Künye, grup mimarisi ve tarihli ürün durumu kayıtları açıkça doğrulanabilir.','Legal notice, group architecture and dated product status records are publicly verifiable.','Impressum, Gruppenstruktur und datierter Produktstatus sind öffentlich prüfbar.')],
            [t('Belge talebi','Document enquiries','Unterlagen anfragen'),scope]
          ],
          links:pages('group','portfolio','capital','impressum')
        },
        {
          label:t('Araştırma ve mühendislik','Research and engineering','Forschung und Technik'),
          body:t('Çok şirketli veri izolasyonu, açık kimlik standartları ve 15 teknoloji alanındaki ekonomik darboğazlar Ar-Ge gündemimizi oluşturur.','Multi-company data isolation, open identity standards and bottlenecks across 15 technology fields shape our R&D agenda.','Mandantengetrennte Datenhaltung, offene Identitätsstandards und Engpässe in 15 Technologiefeldern prägen unsere Forschung.'),
          columns:[
            [t('Teknik odak','Technical focus','Technischer Fokus'),t('Şirket başına ayrı veritabanı tasarımı ve bağlama duyarlı yetki denetimi.','Database-per-company architecture and context-bound permission checks.','Datenbanktrennung je Unternehmen und kontextgebundene Berechtigungsprüfung.')],
            [t('Açık kaynaklar','Open sources','Offene Quellen'),t('Mimari belgeleri, açık depoları ve güvenli bildirim kanalını inceleyin.','Review architectural documentation, public repositories and private reporting.','Prüfen Sie Architekturdokumente, öffentliche Repositories und den Sicherheitsmeldeweg.')]
          ],
          links:pages('research','open_source','investment_focus')
        }
      ]
    };
    case 'ar-ge': return {
      title:t('Mimari sınır sınaması: Tek işlemde üç ayrı doğrulama','Architectural boundary test: Three checks in one action','Architekturgrenzen im Test: Drei Prüfungen in einem Vorgang'),
      style:'experiment',
      note:example,
      choices:[
        {
          label:t('1. Kimlik doğrulama','1. Identity check','1. Identitätsprüfung'),
          body:t('idp pass oturum açan kullanıcının kimliğini OpenID Connect açık standardı üzerinden doğrular.','idp pass verifies who is signing in through the OpenID Connect open standard.','idp pass bestätigt über den offenen Standard OpenID Connect, welche Person sich anmeldet.'),
          columns:[
            [t('Doğrulanan bilgi','Verified fact','Bestätigte Angabe'),t('Kullanıcının gerçek hesap kimliği ve geçerli oturum durumu.','The user’s authenticated account identity and active session state.','Die authentifizierte Kontoidentität und die gültige Sitzung.')],
            [t('Verilmeyen yetki','Not granted here','Hier nicht erteilt'),t('Kimlik doğrulaması tek başına hiçbir şirketin verisini okuma veya değiştirme hakkı vermez.','Authentication alone grants no right to view or modify any company’s records.','Die Anmeldung allein gewährt keinen Zugriff auf Daten eines Unternehmens.')]
          ],
          links:[identity,page('ecosystem')]
        },
        {
          label:t('2. Şirket ve veri sınırı','2. Tenant boundary','2. Mandantengrenze'),
          body:t('corecore mimarisi seçilen şirketin ayrı çalışma alanını ve yalnızca o şirkete ait veritabanını belirler.','The corecore design resolves the selected company’s dedicated site and isolated database.','Das Konzept von corecore ordnet die Anfrage der eigenen Website und Datenbank des gewählten Unternehmens zu.'),
          columns:[
            [t('İzolasyon birimi','Isolation unit','Isolationseinheit'),t('Her şirket için ayrı site ve ayrı veritabanı öngörülür.','Each company is designed to run on a separate site and database.','Je Unternehmen sind eine eigene Website und eine getrennte Datenbank vorgesehen.')],
            [t('Operasyonel sonuç','Operational effect','Betriebliche Wirkung'),t('Bir şirketin yedeği alınırken başka şirketlerin kayıtlarını ayıklamak gerekmez.','Backing up one company requires no filtering out of another company’s records.','Bei einer Datensicherung müssen keine fremden Unternehmensdaten herausgefiltert werden.')]
          ],
          links:[core,page('product_status')]
        },
        {
          label:t('3. İşlem yetkisi','3. Action permission','3. Vorgangsberechtigung'),
          body:t('Uygulama, kullanıcının o şirkette ilgili adımı başlatma veya onaylama iznini işlem anında ayrıca denetler.','The application checks separately whether the user holds permission for that specific action in that company.','Die Anwendung prüft gesondert, ob die Person genau diesen Schritt im gewählten Unternehmen ausführen darf.'),
          columns:[
            [t('Bağlam ayrımı','Context separation','Kontexttrennung'),t('Bir şirketteki yönetici yetkisi, aynı kullanıcının ikinci şirketindeki rolüne taşınmaz.','Administrative rights in one company never carry over to a second company.','Verwaltungsrechte aus einem Unternehmen gelten nicht in einem zweiten Unternehmen.')],
            [t('Açık inceleme','Open inspection','Offene Prüfung'),t('Tasarım ilkelerini ve kaynak kodlarını açık kaynak sayfasından inceleyin.','Inspect design contracts and source repositories on the open-source page.','Prüfen Sie Entwurfsprinzipien und Quelltexte auf der Open-Source-Seite.')]
          ],
          links:pages('open_source','trust')
        }
      ]
    };
    case 'yonetim-ve-sorumluluk': return {style:'register',title:t('Sorumluluk alanları ve başvuru yolları','Responsibilities and contact points','Zuständigkeiten und Kontaktwege'),choices:[
      {label:t('Yetki','Authority','Zuständigkeit'),body:t('Sermaye tahsisi AtonotA’nın, işletmenin günlük yönetimi kurucuların sorumluluğundadır.','AtonotA allocates capital. Founders run their businesses.','AtonotA entscheidet über den Kapitaleinsatz. Die Gründerteams leiten das Tagesgeschäft.'),links:pages('group')},
      {label:t('Kamuyu bilgilendirme','Public disclosure','Veröffentlichung'),body:t('Bir şirketin adını veya anlaşma koşullarını duyurmak için tarafların yayın iznini gözetiriz.','We check publication permissions before disclosing a company name or the terms of a transaction.','Vor der Veröffentlichung von Firmennamen oder Vertragsbedingungen prüfen wir die Freigaben der Beteiligten.'),links:pages('portfolio','media')},
      {label:t('Düzeltme','Corrections','Berichtigung'),body:t('Hatalı ifadeyi, sayfa adresini ve doğrulamaya imkân veren açık kaynağı paylaşın.','Send the incorrect statement, its URL and a public source for verification.','Bitte nennen Sie die fehlerhafte Aussage, die Seitenadresse und eine öffentliche Quelle zur Prüfung.'),links:[contact]},
      {label:security,body:t('Teknik ayrıntıları özel bildirim kanalından iletin.','Use the private channel for technical details.','Übermitteln Sie technische Einzelheiten über den vertraulichen Meldeweg.'),links:pages('trust')}
    ]};
    case 'ekip-ve-kariyer': return {style:'journal',title:t('Çalışma örneği seçimi','Choosing a work sample','Auswahl einer Arbeitsprobe'),choices:[
      {label:t('İnceleme','Analysis','Analyse'),body:t('Bir alandaki görüşünüzü değiştiren bulguyu ve kaynağını anlatın.','Describe a finding that changed your view of a field and cite its source.','Nennen Sie einen Befund, der Ihre Einschätzung eines Bereichs verändert hat, und seine Quelle.'),links:pages('investment_focus')},
      {label:t('Karar notu','Decision memo','Entscheidungsvorlage'),body:t('İki seçeneği hangi ölçütle karşılaştırdınız ve hangi riski kabul ettiniz?','How did you compare two options and which risk did you accept?','Wie haben Sie zwei Optionen verglichen und welches Risiko nahmen Sie in Kauf?'),links:pages('approach')},
      {label:t('Kişisel katkı','Your contribution','Eigener Beitrag'),body:t('Ekibin sonucunu ve kendi sorumluluğunuzu ayrı ayrı belirtin. Gizli belgeleri paylaşmayın.','Distinguish your role from the team’s result. Leave out confidential material.','Beschreiben Sie Ihren Beitrag und das Teamergebnis getrennt. Verzichten Sie auf vertrauliche Unterlagen.'),links:[mail(t('Kariyer','Careers','Karriere'))]}
    ]};
    case 'ekosistem': return {style:'flow',title:t('Kimlikten uygulamaya','From identity to application','Von der Identität zur Anwendung'),choices:[
      {label:'idp pass',body:t('Oturumu açan kişiyi doğrulamak, o kişiye şirket kayıtlarını değiştirme hakkı vermez.','Verifying a user’s identity does not grant permission to edit company records.','Die Anmeldung allein berechtigt nicht dazu, Firmendaten zu ändern.'),links:[identity]},
      {label:'corecore',body:t('Platform tasarımında şirket seçimi hangi veri tabanının kullanılacağını belirler.','In the platform design, the selected company determines which database is used.','Im Plattformkonzept bestimmt die ausgewählte Firma, welche Datenbank verwendet wird.'),links:[core]},
      {label:t('İş uygulamaları','Business applications','Geschäftsanwendungen'),body:t('Bir faturayı görmek ve onaylamak iki ayrı işlemdir. Uygulama her işlem için kullanıcının yetkisini kontrol eder.','Viewing and approving an invoice are separate actions. The application checks each permission independently.','Eine Rechnung zu lesen und sie freizugeben erfordert jeweils eine eigene Berechtigung.'),links:pages('product_vision','product_status')}
    ]};
    case 'kullanim-ornekleri': return {style:'compare',title:t('Ekipler nerede birbirini bekler?','Where do teams depend on each other?','Wann warten Teams aufeinander?'),note:example,choices:[
      {label:order,body:texts.commerce.lead,columns:[[sales,t('İki gönderi için onay alın.','Get approval for split delivery.','Teillieferung bestätigen lassen.')],[stock,t('Eksik iki sandalyeyi bekleyin.','Wait for the two missing chairs.','Auf zwei fehlende Stühle warten.')]],links:[product('ecommerce'),product('supply-chain')]},
      {label:leave,body:t('İki kişi aynı gün izin istedi.','Two people requested the same day off.','Zwei Personen möchten am selben Tag frei nehmen.'),columns:[[team,t('Alternatif gün önerin.','Suggest another day.','Anderen Tag vorschlagen.')],[manager,t('Vardiyayı kontrol edin.','Check shift coverage.','Schichtplanung prüfen.')]],links:[product('core-hr'),product('workforce-management')]},
      {label:texts.production.title,body:texts.production.lead,columns:[[sales,t('Oda listesini doğrulayın.','Confirm the room list.','Zimmerliste prüfen.')],[t('Atölye','Workshop','Werkstatt'),t('Kesim için ölçüleri bekleyin.','Wait for dimensions before cutting.','Vor dem Zuschnitt Maße abwarten.')]],links:[product('erp'),product('supply-chain')]}
    ]};
    case 'yatirim-yaklasimi': {
      const internal=t('Bugünkü durum','Current position','Ausgangslage');
      const external=t('Sonraki adım','Next step','Nächster Schritt');
      return {style:'compare',title:t('Görüşmeye hazırlık','Prepare for a meeting','Gespräch vorbereiten'),choices:[
        {label:founder,
          body:t('Kurucunun müşteriden edindiği bilgi, ürünün hangi yönde gelişeceğine ışık tutar.','What founders learn from customers informs the direction of their product.','Die Erfahrungen der Kunden prägen die weitere Produktentwicklung.'),
          columns:[[internal,t('Teknolojiyi nasıl sınadığınızı anlatın.','Explain how you tested the technology.','Beschreiben Sie Ihren technischen Nachweis.')],[external,pitch]],links:[page('founders'),contact]},
        {label:investor,
          body:t('Yatırım değerlendirmesinde ürünün bugünkü durumu ile sermayenin hangi amaçla kullanılacağı ayrı önem taşır.','Investment decisions depend on both the current state of the product and the intended use of capital.','Für eine Investition zählen der Stand des Produkts und der geplante Einsatz des Kapitals.'),
          columns:[[internal,t('Yayımlanmış bilgileri inceleyin.','Read the disclosed information.','Prüfen Sie die veröffentlichten Angaben.')],[external,scope]],links:pages('portfolio','capital','contact')},
        {label:partner,
          body:t('İş birliğinin kapsamını, tarafların üstleneceği sorumluluklar ve beklenen sonuç belirler.','The scope of a partnership depends on the intended outcome and the responsibilities of each party.','Die angestrebten Ergebnisse und die Aufgaben beider Seiten bestimmen den Umfang der Zusammenarbeit.'),
          columns:[[internal,integration],[external,t('Ortak çalışmanın kapsamını yazın.','Outline the collaboration.','Umfang der Zusammenarbeit beschreiben.')]],links:pages('partners','contact')}
      ]};
    }
    case 'is-ortaklari': return {style:'flow',title:t('Birlikte çalışma biçimi','Ways to work together','Formen der Zusammenarbeit'),choices:[
      {label:t('Bağlantı kurma','Integration','Integration'),body:integration,links:[identity,core,contact]},
      {label:t('Kod katkısı','Code contribution','Codebeitrag'),body:t('Depoyu ve önerdiğiniz değişikliği belirtin.','Name the repository and proposed change.','Nennen Sie Repository und Änderungsvorschlag.'),links:pages('open_source','contact')},
      {label:t('Ortak proje','Joint project','Gemeinsames Projekt'),body:t('Hedefi, ekibi ve ilk denemenin kapsamını yazın.','Outline the goal, team and first trial.','Beschreiben Sie Ziel, Team und ersten Versuch.'),links:pages('product_vision','contact')}
    ]};
    case 'iletisim': return {style:'register',title:t('E-posta konusunu seçin','Choose an email subject','E-Mail-Betreff wählen'),choices:[
      [t('Basın','Press','Presse'),'media'],[t('Yatırım','Investment','Investition'),'approach'],[t('Teknik soru','Technical question','Technische Frage'),'open_source'],[security,'trust']
    ].map(([label,id])=>({label,body:label+': '+site.productName,copy:company.contact_channels.email,links:[mail(label+': '+site.productName),page(id)]}))};
    case 'portfoy/corecore': return {style:'map',title:t('Uygulama ve yetki','Application and permission','Anwendung und Berechtigung'),note:example,sub:[team,manager],choices:[
      {label:order,body:t('corecore şirket üyeliğini denetler. Ekip siparişi hazırlar.','corecore checks membership. The team prepares the order.','corecore prüft die Mitgliedschaft. Das Team erfasst die Bestellung.'),detail:t('corecore şirket yetkisini denetler. Yönetici siparişi onaylayabilir.','corecore checks company permissions. The manager can approve the order.','corecore prüft Rechte im Unternehmen. Die Leitung kann die Bestellung freigeben.'),links:[product('erp')]},
      {label:leave,body:t('Şirket üyeliği doğrulanınca kendi talebinizi yazabilirsiniz.','Verified company membership lets you draft your own request.','Nach Prüfung der Mitgliedschaft können Sie einen eigenen Antrag stellen.'),detail:t('corecore şirket yetkisini denetler. Yönetici ekip taleplerini görebilir.','corecore checks company permissions. The manager can view team requests.','corecore prüft die Berechtigung. Die Leitung sieht Anträge des Teams.'),links:[product('core-hr')]}
    ]};
    case 'portfoy/idp-pass': return {style:'flow',title:t('Tek hesap, iki şirket','One account, two companies','Ein Konto, zwei Unternehmen'),note:example,choices:[
      {label:'Ada',body:t('Deniz, Ada şirketinde yönetici. Üye davet edebilir.','Deniz manages Ada and can invite members.','Deniz verwaltet Ada und kann Mitglieder einladen.'),links:[core]},
      {label:'Koru',body:t('Aynı Deniz, Koru şirketinde ekip üyesi. Davet yetkisi yok.','Same account, different role. Deniz cannot invite anyone at Koru.','Gleiches Konto, andere Rolle. Bei Koru darf Deniz niemanden einladen.'),links:[core]}
    ]};
    case 'urun-vizyonu': return {style:'map',title:t('Bağlantılı alanlar','Connected areas','Verbundene Bereiche'),choices:groups.map(group=>{
      const locale = ctx.locale as keyof typeof group.title;
      const topic = ctx.records.products.find((r:any)=>r.id==='product-'+group.items[0].slug);
      const neighbours = new Set(ctx.records.products
        .filter((r:any)=>r.topic.group===group.id)
        .flatMap((r:any)=>r.topic.related));
      const related = groups.filter(g=>g.id!==group.id).flatMap(g=>{
        const other=g.items.find(item=>neighbours.has('product-'+item.slug));
        if(!other) return [];
        return [link(g.title[locale]+': '+other[locale],ctx.record('products','product-'+other.slug))];
      });
      return {label:group.title[locale],body:ctx.tr(topic).summary,links:[product(group.items[0].slug),...related.slice(0,2),link(group.title[locale]+' ('+group.items.length+')','#'+group.id)]};
    })};
  }
}
