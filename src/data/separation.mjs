// How corecore keeps the data of companies apart. This is the only place where the claim is written:
// A page shows the full text once. Other places on that page name only the aim.
// Content files use {{separation_tr}}, {{separation_en}} and {{separation_de}}, components import it.
// Source: README.md and deploy/tests/test_cc_p358.py in atonota/corecore. Every company has its own site and
// database. Companies on a shared installation are not fully isolated, and a real server has not been tried yet.
export const separation = {
  'tr-TR': 'Her şirketin kayıtları ayrı bir veritabanında duracak. Birkaç şirket aynı kurulumu, yani yazılımın sunucudaki aynı kopyasını paylaşabilir. O durumda verileri tam ayrılmaz. Tam ayrılık için şirketin kendi kurulumu gerekir. Tam ayrılığı gerçek sunucuda henüz denemedik.',
  'en-GB': 'Each company’s records will be kept in a separate database. Several companies can share one installation, meaning the same copy of the software on a server. In that case their data is not fully separate. Full separation needs an installation of the company’s own. We have not tested full separation on a real server yet.',
  'de-DE': 'Die Daten jedes Unternehmens sollen in einer eigenen Datenbank liegen. Mehrere Unternehmen können sich eine Installation teilen, also dieselbe Kopie der Software auf einem Server. Dann sind ihre Daten nicht vollständig getrennt. Für die volle Trennung braucht ein Unternehmen eine eigene Installation. Die volle Trennung haben wir auf einem echten Server noch nicht getestet.',
};
