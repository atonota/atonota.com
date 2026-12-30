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
    case '': return {title:t('Nereden başlamak istersiniz?','Where would you like to start?','Wo möchten Sie beginnen?'),style:'route',choices:[
      {label:t('Ürün arıyorum','Find a product','Produkt finden'),body:t('Bir siparişin ekipler arasında nasıl ilerlediğini izleyin.','Follow an order across teams.','Verfolgen Sie eine Bestellung durch mehrere Teams.'),links:pages('ecosystem','portfolio','product_status')},
      {label:t('Girişimimi tanıtacağım','Present my startup','Mein Start-up vorstellen'),body:pitch,links:pages('approach','founder_library','founders')},
      {label:t('Grubu tanıyacağım','Explore the group','Gruppe kennenlernen'),body:t('Şirketin çalışmalarını kaynak koduna kadar izleyin.','Explore the company’s work down to the source code.','Entdecken Sie die Arbeit des Unternehmens bis zum Quellcode.'),links:pages('group','research','open_source')}
    ]};
    case 'grup-yapisi': return {title:company.legal_company_name,style:'map',choices:[
      {label:t('Altyapı geliştirir','Builds infrastructure','Entwickelt Infrastruktur'),body:t('Aynı uygulamayı kullanan şirketlerin yetkilerini ayrı yönetebilmesi için corecore altyapısını geliştiriyoruz.','We are developing corecore so companies sharing an application can manage permissions independently.','Mit corecore sollen Unternehmen ihre Rechte in einer gemeinsam genutzten Anwendung eigenständig verwalten können.'),links:[core,page('impressum')]},
      {label:t('Kimlik hizmeti geliştirir','Builds an identity service','Entwickelt einen Identitätsdienst'),body:t('Birden fazla uygulamada tek hesapla oturum açmak için idp pass hizmetini geliştiriyoruz.','We are developing idp pass so people can sign in to several applications with one account.','Wir entwickeln idp pass für die Anmeldung bei mehreren Anwendungen mit einem Konto.'),links:[identity,page('impressum')]},
      {label:t('Bağımsız ekiplere yatırım yapar','Invests in independent teams','Investiert in unabhängige Teams'),body:t('Bağımsız girişimlere sağladığımız sermaye, kurucuların kendi ürün planlarını hayata geçirmelerine katkıda bulunur.','Our capital helps founders of independent ventures carry out their own product plans.','Mit unserem Kapital unterstützen wir unabhängige Gründungsteams bei der Umsetzung ihrer eigenen Produktpläne.'),links:pages('approach','impressum')}
    ]};
    case 'yonetim-ve-sorumluluk': return {style:'register',title:t('Sorumluluk alanları ve başvuru yolları','Responsibilities and contact points','Zuständigkeiten und Kontaktwege'),choices:[
      {label:t('Ürün hatası','Product defect','Produktfehler'),body:t('Ürün ekibi için beklenen ve görülen sonucu yazın. Açık kayıtlara özel bilgi eklemeyin.','Describe expected and actual behaviour for the product team. Keep private details out of public issues.','Beschreiben Sie dem Produktteam das erwartete und tatsächliche Verhalten. Veröffentlichen Sie keine privaten Angaben.'),links:pages('open_source','trust')},
      {label:t('Site verilerim','My website data','Meine Websitedaten'),body:t('Bu site için AtonotA’ya başvurun. İlgili sayfayı ve talebinizi belirtin.','Contact AtonotA for this website. Specify the page and your request.','Wenden Sie sich für diese Website an AtonotA. Nennen Sie Seite und Anliegen.'),links:[privacy,contact]},
      {label:founder,body:pitch,links:pages('founders')},
      {label:t('Yazışma','Correspondence','Schriftverkehr'),body:scope,links:[contact]}
    ]};
    case 'ekip-ve-kariyer': return {style:'journal',title:t('Bir çalışma örneği seçin','Explore our work','Arbeitsbeispiel auswählen'),choices:[
      {label:t('Araştırma','Research','Forschung'),body:texts.problem.text,links:pages('research','open_source','contact')},
      {label:t('Tasarım','Design','Design'),body:texts.decision.text,links:pages('cases','open_source','contact')},
      {label:t('Mühendislik','Engineering','Entwicklung'),body:texts.evidence.text,links:[repo('core'),page('open_source'),contact]}
    ]};
    case 'ekosistem': return {style:'flow',title:order+' 1042',note:example,choices:[
      {label:sales,body:t('Satış ekibi, altı sandalyelik siparişin iki seferde teslimi için müşteriden onay bekliyor.','Sales is awaiting customer approval to deliver the six chairs in two shipments.','Der Vertrieb wartet auf die Zustimmung des Kunden, die sechs Stühle in zwei Teillieferungen zu liefern.'),links:[product('crm')]},
      {label:stock,body:t('Depo ekibi siparişin ilk dört sandalyesini ayırdı. Sevkiyat için satış ekibinin onayını bekliyor.','The warehouse team has set aside four chairs and is waiting for sales to authorise dispatch.','Das Lager hat vier Stühle reserviert und wartet auf die Versandfreigabe durch den Vertrieb.'),links:[product('supply-chain')]},
      {label:t('Muhasebe','Accounting','Buchhaltung'),body:t('Muhasebe ekibi, ilk dört sandalye için teslimat teyidi geldiğinde faturayı düzenleyecek.','Accounts will issue the invoice when the customer confirms delivery of the first four chairs.','Die Buchhaltung stellt die Rechnung aus, sobald der Empfang der ersten vier Stühle bestätigt ist.'),links:[product('billing')]}
    ]};
    case 'kullanim-ornekleri': return {style:'compare',title:t('Ekipler nerede birbirini bekler?','Where do teams depend on each other?','Wann warten Teams aufeinander?'),note:example,choices:[
      {label:order,body:texts.commerce.lead,columns:[[sales,t('İki gönderi için onay alın.','Get approval for split delivery.','Teillieferung bestätigen lassen.')],[stock,t('Eksik iki sandalyeyi bekleyin.','Wait for the two missing chairs.','Auf zwei fehlende Stühle warten.')]],links:[product('ecommerce'),product('supply-chain')]},
      {label:leave,body:t('İki kişi aynı gün izin istedi.','Two people requested the same day off.','Zwei Personen möchten am selben Tag frei nehmen.'),columns:[[team,t('Alternatif gün önerin.','Suggest another day.','Anderen Tag vorschlagen.')],[manager,t('Vardiyayı kontrol edin.','Check shift coverage.','Schichtplanung prüfen.')]],links:[product('core-hr'),product('workforce-management')]},
      {label:texts.production.title,body:texts.production.lead,columns:[[sales,t('Oda listesini doğrulayın.','Confirm the room list.','Zimmerliste prüfen.')],[t('Atölye','Workshop','Werkstatt'),t('Kesim için ölçüleri bekleyin.','Wait for dimensions before cutting.','Vor dem Zuschnitt Maße abwarten.')]],links:[product('erp'),product('supply-chain')]}
    ]};
    case 'vizyonumuz': return {style:'route',title:t('Bugünden hedefe','From today to our goal','Vom heutigen Stand zum Ziel'),choices:[
      {label:t('Kimlik','Identity','Identität'),body:t('Çalışanların her uygulama için ayrı bir hesap açmak zorunda kalmaması için idp pass geliştiriliyor.','We are developing idp pass so employees can use a single account across applications.','Mit idp pass sollen Beschäftigte für mehrere Anwendungen dasselbe Konto nutzen können.'),links:[identity,link(t('idp pass kaynak kodu','idp pass source code','Quellcode von idp pass'),site.idpass.repoUrl)]},
      {label:t('İş uygulamaları','Business apps','Geschäftsanwendungen'),body:t('corecore üzerinde planladığımız uygulamalarda muhasebe ekibinin faturayı onaylı sipariş bilgileriyle hazırlayabilmesini hedefliyoruz.','In the applications we plan to build on corecore, accounts teams would prepare invoices from confirmed order details.','In den geplanten Anwendungen auf Basis von corecore soll die Buchhaltung Rechnungen aus bestätigten Auftragsdaten erstellen können.'),links:[core,page('ecosystem')]},
      {label:t('Sektörler','Industries','Branchen'),body:t('Klinikte randevu planlama ve atölyede üretim gibi farklı süreçleri inceleyerek sektörlere özgü ihtiyaçları belirliyoruz.','We examine processes such as clinic scheduling and workshop production to identify where industries need different tools.','Anhand von Abläufen wie der Terminplanung in Praxen und der Fertigung in Werkstätten untersuchen wir branchenspezifische Anforderungen.'),links:pages('cases','sectors')}
    ]};
    case 'yatirim-yaklasimi': {
      const internal=t('Kendi ürünlerimiz','Our products','Unsere Produkte');
      const external=t('Bağımsız girişim','Independent startup','Unabhängiges Start-up');
      return {style:'compare',title:t('Görüşmeye hazırlık','Prepare for a meeting','Gespräch vorbereiten'),choices:[
        {label:founder,
          body:t('Kurucunun müşteriden edindiği bilgi, ürünün hangi yönde gelişeceğine ışık tutar.','What founders learn from customers informs the direction of their product.','Die Erfahrungen der Kunden prägen die weitere Produktentwicklung.'),
          columns:[[internal,t('Ürün önerisi için kullanım örneği hazırlayın.','Prepare a use case for your product suggestion.','Bereiten Sie ein Anwendungsbeispiel vor.')],[external,pitch]],links:[page('founders'),contact]},
        {label:investor,
          body:t('Yatırım değerlendirmesinde ürünün bugünkü durumu ile sermayenin hangi amaçla kullanılacağı ayrı önem taşır.','Investment decisions depend on both the current state of the product and the intended use of capital.','Für eine Investition zählen der Stand des Produkts und der geplante Einsatz des Kapitals.'),
          columns:[[internal,t('Ürün durumunu kontrol edin.','Check product status.','Produktstatus prüfen.')],[external,scope]],links:pages('product_status','capital','contact')},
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
