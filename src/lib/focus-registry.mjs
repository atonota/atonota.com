export const FOCUS_PAGES = {
  focus_ai: {
    'tr-TR': ['Yapay zekâ işlemcileri', '/yatirim-alanlari/yapay-zeka-islemcileri'],
    'en-GB': ['AI processors', '/investment-focus/ai-processors'],
    'de-DE': ['KI-Prozessoren', '/schwerpunkte/ki-prozessoren'],
  },
  focus_chips: {
    'tr-TR': ['Yarı iletken üretim teknolojileri', '/yatirim-alanlari/yari-iletken-uretimi'],
    'en-GB': ['Semiconductor manufacturing', '/investment-focus/semiconductor-manufacturing'],
    'de-DE': ['Halbleiterfertigung', '/schwerpunkte/halbleiterfertigung'],
  },
  focus_quantum: {
    'tr-TR': ['Kuantum bilişim', '/yatirim-alanlari/kuantum-bilisim'],
    'en-GB': ['Quantum computing', '/investment-focus/quantum-computing'],
    'de-DE': ['Quantencomputing', '/schwerpunkte/quantencomputing'],
  },
  focus_power: {
    'tr-TR': ['Enerji üretimi ve elektrik altyapısı', '/yatirim-alanlari/enerji-elektrik'],
    'en-GB': ['Power generation and grids', '/investment-focus/power-grids'],
    'de-DE': ['Stromerzeugung und Netze', '/schwerpunkte/stromnetze'],
  },
  focus_centres: {
    'tr-TR': ['Veri merkezi altyapıları', '/yatirim-alanlari/veri-merkezleri'],
    'en-GB': ['Data centre infrastructure', '/investment-focus/data-centres'],
    'de-DE': ['Rechenzentren', '/schwerpunkte/rechenzentren'],
  },
  focus_cloud: {
    'tr-TR': ['Bulut bilişim', '/yatirim-alanlari/bulut-bilisim'],
    'en-GB': ['Cloud computing', '/investment-focus/cloud-computing'],
    'de-DE': ['Cloud-Computing', '/schwerpunkte/cloud-computing'],
  },
  focus_security: {
    'tr-TR': ['Siber güvenlik', '/yatirim-alanlari/siber-guvenlik'],
    'en-GB': ['Cyber security', '/investment-focus/cybersecurity'],
    'de-DE': ['Cybersicherheit', '/schwerpunkte/cybersicherheit'],
  },
  focus_software: {
    'tr-TR': ['Kurumsal yazılımlar', '/yatirim-alanlari/kurumsal-yazilimlar'],
    'en-GB': ['Enterprise software', '/investment-focus/enterprise-software'],
    'de-DE': ['Unternehmenssoftware', '/schwerpunkte/unternehmenssoftware'],
  },
  focus_finance: {
    'tr-TR': ['Finansal teknoloji altyapıları', '/yatirim-alanlari/finansal-teknoloji'],
    'en-GB': ['Financial technology infrastructure', '/investment-focus/financial-technology'],
    'de-DE': ['Finanztechnologie und Infrastruktur', '/schwerpunkte/finanztechnologie'],
  },
  focus_ads: {
    'tr-TR': ['Dijital reklam teknolojileri', '/yatirim-alanlari/dijital-reklam'],
    'en-GB': ['Digital advertising technology', '/investment-focus/digital-advertising'],
    'de-DE': ['Digitale Werbetechnologien', '/schwerpunkte/digitale-werbung'],
  },
  focus_robotics: {
    'tr-TR': ['Endüstriyel robotik ve otomasyon', '/yatirim-alanlari/endustriyel-robotik'],
    'en-GB': ['Industrial robotics and automation', '/investment-focus/industrial-robotics'],
    'de-DE': ['Industrierobotik und Automatisierung', '/schwerpunkte/industrierobotik'],
  },
  focus_mobility: {
    'tr-TR': ['Otonom ulaşım', '/yatirim-alanlari/otonom-ulasim'],
    'en-GB': ['Autonomous transport', '/investment-focus/autonomous-transport'],
    'de-DE': ['Autonomer Verkehr', '/schwerpunkte/autonomer-verkehr'],
  },
  focus_defence: {
    'tr-TR': ['Savunma teknolojileri', '/yatirim-alanlari/savunma-teknolojileri'],
    'en-GB': ['Defence technology', '/investment-focus/defence-technology'],
    'de-DE': ['Verteidigungstechnologien', '/schwerpunkte/verteidigungstechnologien'],
  },
  focus_space: {
    'tr-TR': ['Uydu ve uzay teknolojileri', '/yatirim-alanlari/uydu-uzay'],
    'en-GB': ['Satellites and space technology', '/investment-focus/satellites-space'],
    'de-DE': ['Satelliten und Raumfahrt', '/schwerpunkte/satelliten-raumfahrt'],
  },
  focus_biotech: {
    'tr-TR': ['Biyoteknoloji ve ilaç', '/yatirim-alanlari/biyoteknoloji-ilac'],
    'en-GB': ['Biotechnology and pharmaceuticals', '/investment-focus/biotech-pharma'],
    'de-DE': ['Biotechnologie und Arzneimittel', '/schwerpunkte/biotechnologie-pharma'],
  },
};

/** The five axes of the investment areas, in the order of `axes` in investment_focus.yaml. */
export const FOCUS_AXES = [
  ['ai', 'chips', 'quantum'],
  ['power', 'centres', 'cloud'],
  ['security', 'software', 'finance', 'ads'],
  ['robotics', 'mobility', 'defence', 'space'],
  ['biotech'],
];
