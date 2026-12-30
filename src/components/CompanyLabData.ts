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
    case 'grup-yapisi': return {title:company.legal_company_name,style:'map',choices:[
      {label:t('Sermaye','Capital','Kapital'),body:t('AtonotA teknoloji girişimlerine yatırım yapar.', 'AtonotA invests in technology ventures.', 'AtonotA investiert in Technologieunternehmen.'),links:pages('approach','investment_focus')},
      {label:t('Girişimler','Ventures','Start-ups'),body:t('Girişimin teknolojisini ve geliştirme sürecini kurucu ekip anlatır.', 'Founders describe their technology and how they develop it.', 'Die Gründungsteams erläutern ihre Technologie und deren Entwicklung.'),links:pages('founders','founder_library')},
      {label:t('Kamuyu bilgilendirme','Disclosure','Veröffentlichungen'),body:scope,links:pages('capital','impressum')}
    ]};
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
    case 'vizyonumuz': return {style:'route',title:t('Bir işlemcinin yolculuğu','The journey of a processor','Der Weg eines Prozessors'),choices:[
      {label:t('Tasarım','Design','Entwurf'),body:t('İşlemci hangi hesaplama yükünde fark yaratıyor?', 'For which workload does the processor make a difference?', 'Bei welcher Rechenlast macht der Prozessor einen Unterschied?'),links:pages('focus_ai')},
      {label:t('Üretim','Production','Produktion'),body:t('Tasarım seri üretime taşındığında aynı hassasiyet korunabilir mi?', 'Can production preserve the precision of the prototype?', 'Bleibt die Präzision des Prototyps in der Serie erhalten?'),links:pages('focus_chips')},
      {label:t('Enerji','Energy','Energie'),body:t('Veri merkezinin artan elektrik ihtiyacını şebeke karşılayabilir mi?', 'Can the grid meet growing demand from the data centre?', 'Kann das Netz den steigenden Bedarf des Rechenzentrums decken?'),links:pages('focus_centres','focus_power')}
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
