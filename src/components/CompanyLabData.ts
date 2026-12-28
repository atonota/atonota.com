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
  style:'route'|'map'|'register'|'journal'|'flow'|'compare'|'reader'|'experiment'|'archive';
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
  const section = (id:string) => link(texts[id].title,'#sec-'+id);
  const stamp = new Intl.DateTimeFormat(ctx.locale,{dateStyle:'full',timeZone:'UTC'}).format(new Date(site.asOf)) + t(' günü','','');
  const founder = t('Kurucu','Founder','Gründerteam');
  const investor = t('Yatırımcı','Investor','Investor');
  const partner = t('Teknoloji ortağı','Technology partner','Technologiepartner');
  const pitch = t('Müşterinin sorununu, denemenizi ve aradığınız desteği anlatın.','Describe the customer problem, your trial and the support you need.','Beschreiben Sie das Kundenproblem, Ihren Versuch und den gewünschten Beitrag.');
  const scope = t('İncelediğiniz şirketi ve hangi belgeyi aradığınızı belirtin.','Name the company and the document you need.','Nennen Sie das Unternehmen und die gesuchte Unterlage.');
  const integration = t('Bağlanacak uygulamaları ve aktarılacak alanları listeleyin.','List the applications and fields you want to connect.','Listen Sie die Anwendungen und die zu übertragenden Felder auf.');
  const safe = t('Parola, anahtar veya kişisel veri paylaşmayın.','Leave out passwords, keys and personal data.','Lassen Sie Passwörter, Schlüssel und personenbezogene Daten weg.');
  const security = t('Güvenlik açığı','Security vulnerability','Sicherheitslücke');
  const privacy = page('privacy');
  const sales = t('Satış','Sales','Vertrieb');
  const stock = t('Depo','Warehouse','Lager');
  const team = t('Ekip üyesi','Team member','Teammitglied');
  const manager = t('Yönetici','Manager','Leitung');
  const order = t('Sipariş','Order','Bestellung');
  const leave = t('İzin talebi','Leave request','Urlaubsantrag');
  const license = t('Ana kod MIT. Her eklentinin lisansını ayrıca kontrol edin.','Main code under MIT. Check each extension’s licence separately.','Hauptcode unter MIT. Prüfen Sie die Lizenz jeder Erweiterung einzeln.');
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
      {label:t('Altyapı geliştirir','Builds infrastructure','Entwickelt Infrastruktur'),body:t('corecore, uygulamalara şirket ve yetki yönetimi sağlar.','corecore provides company and permission management for applications.','corecore verwaltet Unternehmen und Berechtigungen für Anwendungen.'),links:[core,page('impressum')]},
      {label:t('Kimlik hizmeti geliştirir','Builds an identity service','Entwickelt einen Identitätsdienst'),body:t('idp pass, AtonotA’nın ortak giriş ürünüdür.','idp pass is AtonotA’s shared sign-in product.','idp pass ist der Anmeldedienst von AtonotA.'),links:[identity,page('impressum')]},
      {label:t('Bağımsız ekiplere yatırım yapar','Invests in independent teams','Investiert in unabhängige Teams'),body:t('Girişim kendi ürününü geliştirir. AtonotA sermaye sağlar.','The startup develops its own product. AtonotA provides capital.','Das Start-up entwickelt sein Produkt selbst. AtonotA stellt Kapital bereit.'),links:pages('approach','impressum')}
    ]};
    case 'yonetim-ve-sorumluluk': return {style:'register',title:t('Sorunla kim ilgilenir?','Who handles the issue?','Wer ist zuständig?'),choices:[
      {label:t('Ürün hatası','Product defect','Produktfehler'),body:t('Ürün ekibi için beklenen ve görülen sonucu yazın. Açık kayıtlara özel bilgi eklemeyin.','Describe expected and actual behaviour for the product team. Keep private details out of public issues.','Beschreiben Sie dem Produktteam das erwartete und tatsächliche Verhalten. Veröffentlichen Sie keine privaten Angaben.'),links:pages('open_source','trust')},
      {label:t('Site verilerim','My website data','Meine Websitedaten'),body:t('Bu site için AtonotA’ya başvurun. İlgili sayfayı ve talebinizi belirtin.','Contact AtonotA for this website. Specify the page and your request.','Wenden Sie sich für diese Website an AtonotA. Nennen Sie Seite und Anliegen.'),links:[privacy,contact]},
      {label:founder,body:pitch,links:pages('founders')},
      {label:t('Yazışma','Correspondence','Schriftverkehr'),body:scope,links:[contact]}
    ]};
    case 'ekip-ve-kariyer': return {style:'journal',title:t('Bir çalışma örneği seçin','Explore our work','Arbeitsbeispiel auswählen'),note:ctx.tr(record).summary,choices:[
      {label:t('Araştırma','Research','Forschung'),body:texts.problem.text,links:pages('research','open_source','contact')},
      {label:t('Tasarım','Design','Design'),body:texts.decision.text,links:pages('cases','open_source','contact')},
      {label:t('Mühendislik','Engineering','Entwicklung'),body:texts.evidence.text,links:[repo('core'),page('open_source'),contact]}
    ]};
    case 'yatirimci-profili': return {style:'register',title:t('Hangi bilgiye ihtiyacınız var?','What do you need?','Was benötigen Sie?'),choices:[
      {label:investor,body:scope,links:pages('impressum','developments','contact')},
      {label:founder,body:pitch,links:pages('approach','founders')}
    ]};
    case 'gelismeler': {
      const topics = ['details','vision','company'];
      return {style:'archive',title:t('Yayın arşivi','Release archive','Veröffentlichungen'),note:ctx.tr(record).summary,choices:topics.map((id,i)=>({
        label:texts[id].title,body:stamp,
        links:[page(['portfolio','product_vision','research'][i]),link('GitHub #'+[17,16,14][i],site.siteRepoUrl+'/pull/'+[17,16,14][i]),...(i<2?[link(t('Önceki duyuru','Previous update','Vorherige Meldung')+' · '+texts[topics[i+1]].title,'#sec-'+topics[i+1])]:[])]
      }))};
    }
    case 'ekosistem': return {style:'flow',title:order+' 1042',note:example,choices:[
      {label:sales,body:t('Müşteri Ada Otel. Altı sandalye için iki gönderi önerildi. Müşteri onayı bekleniyor.','Customer Ada Hotel. Two shipments proposed for six chairs. Awaiting customer approval.','Kunde Hotel Ada. Zwei Lieferungen für sechs Stühle vorgeschlagen. Kundenfreigabe steht aus.'),links:[product('crm')]},
      {label:stock,body:t('Altı sandalye istendi. Dördü ayrıldı. İlk gönderi için satış onayı bekleniyor.','Six chairs requested. Four reserved. The first shipment needs sales approval.','Sechs Stühle bestellt. Vier reserviert. Der Vertrieb muss die erste Lieferung freigeben.'),links:[product('supply-chain')]},
      {label:t('Muhasebe','Accounting','Buchhaltung'),body:t('İlk dört sandalye için teslim kaydı bekleniyor. Fatura henüz kesilmedi.','Awaiting delivery confirmation for four chairs. Invoice pending.','Lieferbeleg für vier Stühle steht aus. Rechnung noch offen.'),links:[product('billing')]}
    ]};
    case 'kullanim-ornekleri': return {style:'compare',title:t('Ekipler nerede birbirini bekler?','Where do teams depend on each other?','Wann warten Teams aufeinander?'),note:example,choices:[
      {label:order,body:texts.commerce.lead,columns:[[sales,t('İki gönderi için onay alın.','Get approval for split delivery.','Teillieferung bestätigen lassen.')],[stock,t('Eksik iki sandalyeyi bekleyin.','Wait for the two missing chairs.','Auf zwei fehlende Stühle warten.')]],links:[product('ecommerce'),product('supply-chain')]},
      {label:leave,body:t('İki kişi aynı gün izin istedi.','Two people requested the same day off.','Zwei Personen möchten am selben Tag frei nehmen.'),columns:[[team,t('Alternatif gün önerin.','Suggest another day.','Anderen Tag vorschlagen.')],[manager,t('Vardiyayı kontrol edin.','Check shift coverage.','Schichtplanung prüfen.')]],links:[product('core-hr'),product('workforce-management')]},
      {label:texts.production.title,body:texts.production.lead,columns:[[sales,t('Oda listesini doğrulayın.','Confirm the room list.','Zimmerliste prüfen.')],[t('Atölye','Workshop','Werkstatt'),t('Kesim için ölçüleri bekleyin.','Wait for dimensions before cutting.','Vor dem Zuschnitt Maße abwarten.')]],links:[product('erp'),product('supply-chain')]}
    ]};
    case 'hakkimizda': return {style:'journal',title:company.legal_company_name,note:stamp,choices:[
      {label:texts['company-facts'].title,body:company.registered_address,links:pages('impressum')},
      {label:texts.intro.title,body:ctx.tr(record).summary,links:pages('group','developments')}
    ]};
    case 'vizyonumuz': return {style:'route',title:t('Bugünden hedefe','From today to our goal','Vom heutigen Stand zum Ziel'),choices:[
      {label:t('Kimlik','Identity','Identität'),body:t('idp pass kodu açık. Hedefimiz uygulamalara ortak giriş.','The idp pass code is public. Our goal is a shared sign-in across applications.','Der Code von idp pass ist öffentlich. Ziel ist eine gemeinsame Anmeldung.'),links:[identity,repo('identity')]},
      {label:t('İş uygulamaları','Business apps','Geschäftsanwendungen'),body:t('corecore geliştiriliyor. Sipariş ve faturayı birbirine bağlamayı planlıyoruz.','corecore is in development. We plan to connect orders to invoices.','corecore ist in Entwicklung. Wir planen, Bestellungen mit Rechnungen zu verknüpfen.'),links:[core,page('ecosystem')]},
      {label:t('Sektörler','Industries','Branchen'),body:t('Örnek akışlar yayımlandı. Hedefimiz bunları sektöre özel uygulamalara taşımak.','Sample workflows are published. We aim to adapt them into industry applications.','Beispielabläufe sind veröffentlicht. Daraus sollen Branchenanwendungen entstehen.'),links:pages('cases','sectors')}
    ]};
    case 'ar-ge': return {style:'experiment',title:texts.case.title,note:t('Örnek kod mantığı. Depoda çalışan kodu inceleyebilirsiniz.','Illustrative pseudocode. See the repository for implementation.','Beispielhafter Pseudocode. Den tatsächlichen Code finden Sie im Repository.'),choices:[
      {label:texts.login.title,code:'verify(identity)',body:texts.login.text,detail:texts.membership.title,links:[repo('identity'),identity]},
      {label:texts.data.title,code:'database(company)',body:texts.data.lead,detail:texts.membership.text,links:[repo('core'),core]},
      {label:t('İnsan onayı','Human approval','Freigabe durch Personen'),code:'canInvite(member) && approved',body:texts.action.text,detail:t('İkinci onay bu örneğe özgüdür.','A second approval is specific to this example.','Die zweite Freigabe gehört nur zu diesem Beispiel.'),links:[repo('core'),core]}
    ]};
    case 'acik-kaynak': return {style:'register',title:t('Kodla ne yapmak istiyorsunuz?','What would you like to do with the code?','Was möchten Sie mit dem Code tun?'),note:license,choices:[
      {label:t('Kullanmak','Use','Verwenden'),body:texts.licences.lead,links:[repo('core'),repo('identity'),section('licences'),section('contribute')]},
      {label:t('İncelemek','Review','Prüfen'),body:texts.core.text+' '+texts.identity.text,links:[repo('core'),repo('identity'),section('contribute')]},
      {label:texts.contribute.title,body:safe,links:[repo('core','/issues'),repo('identity','/issues'),section('contribute'),page('trust')]}
    ]};
    case 'guven-merkezi': return {style:'flow',title:t('Özel bildirim','Private report','Vertrauliche Meldung'),note:safe,choices:[
      {label:security,body:texts.scope.text,links:[mail(security),link('GitHub · '+site.productName,site.siteRepoUrl+'/security/advisories/new')]},
      {label:privacy.label,body:t('İlgili sayfayı ve veri türünü belirtin.','Specify the page and type of data.','Geben Sie die Seite und die Art der Daten an.'),links:[mail(privacy.label),privacy]}
    ]};
    case 'yatirim-yaklasimi': {
      const internal=t('Kendi ürünlerimiz','Our products','Unsere Produkte');
      const external=t('Bağımsız girişim','Independent startup','Unabhängiges Start-up');
      return {style:'compare',title:t('Görüşmeye hazırlık','Prepare for a meeting','Gespräch vorbereiten'),choices:[
        {label:founder,columns:[[internal,t('Ürün önerisi için kullanım örneği hazırlayın.','Prepare a use case for your product suggestion.','Bereiten Sie ein Anwendungsbeispiel vor.')],[external,pitch]],links:[page('founders'),contact]},
        {label:investor,columns:[[internal,t('Ürün durumunu kontrol edin.','Check product status.','Produktstatus prüfen.')],[external,scope]],links:pages('product_status','capital','contact')},
        {label:partner,columns:[[internal,integration],[external,t('Ortak çalışmanın kapsamını yazın.','Outline the collaboration.','Umfang der Zusammenarbeit beschreiben.')]],links:pages('partners','contact')}
      ]};
    }
    case 'is-ortaklari': return {style:'flow',title:t('Birlikte çalışma biçimi','Ways to work together','Formen der Zusammenarbeit'),choices:[
      {label:t('Bağlantı kurma','Integration','Integration'),body:integration,links:[identity,core,contact]},
      {label:t('Kod katkısı','Code contribution','Codebeitrag'),body:t('Depoyu ve önerdiğiniz değişikliği belirtin.','Name the repository and proposed change.','Nennen Sie Repository und Änderungsvorschlag.'),links:pages('open_source','contact')},
      {label:t('Ortak proje','Joint project','Gemeinsames Projekt'),body:t('Hedefi, ekibi ve ilk denemenin kapsamını yazın.','Outline the goal, team and first trial.','Beschreiben Sie Ziel, Team und ersten Versuch.'),links:pages('product_vision','contact')}
    ]};
    case 'iletisim': return {style:'register',title:t('E-posta konusunu seçin','Choose an email subject','E-Mail-Betreff wählen'),choices:[
      [t('Basın','Press','Presse'),'media'],[t('Yatırım','Investment','Investition'),'approach'],[t('Teknik soru','Technical question','Technische Frage'),'open_source'],[security,'trust']
    ].map(([label,id])=>({label,body:label+' · '+site.productName,copy:company.contact_channels.email,links:[mail(label+' · '+site.productName),page(id)]}))};
    case 'kunye': return {style:'reader',title:company.legal_company_name,choices:texts.provider.rows.map(([label,body]:string[])=>({label,body,copy:body,links:[section('provider')]}))};
    case 'yasal/gizlilik': return {style:'reader',title:t('Veri kullanımını bulun','Find data use by activity','Datennutzung nach Vorgang'),choices:['email','tracking','storage','hosting'].map(id=>({label:texts[id].title,links:[section(id),section('rights'),section('exercise')]}))};
    case 'yasal/kullanim-kosullari': return {style:'reader',title:t('Madde bağlantısı','Link to a clause','Link zum Abschnitt'),choices:record.sections.filter((s:any)=>!s.demo&&texts[s.id]?.title).map(({id}:{id:string})=>({label:texts[id].title,links:[section(id),contact],copy:site.siteUrl+ctx.route.path+'#sec-'+id,body:site.siteUrl+ctx.route.path+'#sec-'+id}))};
    case 'erisilebilirlik': return {style:'reader',title:texts.feedback.title,note:t('Sayfa adresini, takıldığınız adımı ve kullandığınız aracı belirtin.','Include the page address, the step that failed and your device or tool.','Nennen Sie Seitenadresse, betroffenen Schritt und verwendetes Hilfsmittel.'),choices:[
      {label:'GitHub',body:safe,links:[link('GitHub',site.siteIssuesUrl)]},
      {label:t('Posta','Post','Briefpost'),body:company.registered_address,links:pages('impressum')}
    ]};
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
        return [link(g.title[locale]+' · '+other[locale],ctx.record('products','product-'+other.slug))];
      });
      return {label:group.title[locale],body:ctx.tr(topic).summary,links:[product(group.items[0].slug),...related.slice(0,2),link(group.title[locale]+' ('+group.items.length+')','#'+group.id)]};
    })};
  }
}
