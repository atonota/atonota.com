export const FOCUS_PAGES = {
  focus_ai: {
    'tr-TR': ['Yapay zekâ işlemcileri', '/yatirim-alanlari/yapay-zeka-islemcileri'],
    'en-GB': ['AI processors', '/investment-focus/ai-processors'],
    'de-DE': ['KI-Prozessoren', '/investitionsschwerpunkte/ki-prozessoren'],
  },
  focus_chips: {
    'tr-TR': ['Yarı iletken üretim teknolojileri', '/yatirim-alanlari/yari-iletken-uretimi'],
    'en-GB': ['Semiconductor manufacturing', '/investment-focus/semiconductor-manufacturing'],
    'de-DE': ['Halbleiterfertigung', '/investitionsschwerpunkte/halbleiterfertigung'],
  },
  focus_quantum: {
    'tr-TR': ['Kuantum bilişim', '/yatirim-alanlari/kuantum-bilisim'],
    'en-GB': ['Quantum computing', '/investment-focus/quantum-computing'],
    'de-DE': ['Quantencomputing', '/investitionsschwerpunkte/quantencomputing'],
  },
  focus_power: {
    'tr-TR': ['Enerji üretimi ve elektrik altyapısı', '/yatirim-alanlari/enerji-ve-elektrik'],
    'en-GB': ['Power generation and grids', '/investment-focus/power-and-grids'],
    'de-DE': ['Stromerzeugung und Netze', '/investitionsschwerpunkte/strom-und-netze'],
  },
  focus_centres: {
    'tr-TR': ['Veri merkezi altyapıları', '/yatirim-alanlari/veri-merkezleri'],
    'en-GB': ['Data centre infrastructure', '/investment-focus/data-centres'],
    'de-DE': ['Rechenzentren', '/investitionsschwerpunkte/rechenzentren'],
  },
  focus_cloud: {
    'tr-TR': ['Bulut bilişim', '/yatirim-alanlari/bulut-bilisim'],
    'en-GB': ['Cloud computing', '/investment-focus/cloud-computing'],
    'de-DE': ['Cloud-Computing', '/investitionsschwerpunkte/cloud-computing'],
  },
  focus_security: {
    'tr-TR': ['Siber güvenlik', '/yatirim-alanlari/siber-guvenlik'],
    'en-GB': ['Cyber security', '/investment-focus/cyber-security'],
    'de-DE': ['Cybersicherheit', '/investitionsschwerpunkte/cybersicherheit'],
  },
  focus_software: {
    'tr-TR': ['Kurumsal yazılımlar', '/yatirim-alanlari/kurumsal-yazilimlar'],
    'en-GB': ['Enterprise software', '/investment-focus/enterprise-software'],
    'de-DE': ['Unternehmenssoftware', '/investitionsschwerpunkte/unternehmenssoftware'],
  },
  focus_finance: {
    'tr-TR': ['Finansal teknoloji altyapıları', '/yatirim-alanlari/finansal-teknoloji'],
    'en-GB': ['Financial technology infrastructure', '/investment-focus/financial-technology'],
    'de-DE': ['Finanztechnologie und Infrastruktur', '/investitionsschwerpunkte/finanztechnologie'],
  },
  focus_ads: {
    'tr-TR': ['Dijital reklam teknolojileri', '/yatirim-alanlari/dijital-reklam'],
    'en-GB': ['Digital advertising technology', '/investment-focus/digital-advertising'],
    'de-DE': ['Digitale Werbetechnologien', '/investitionsschwerpunkte/digitale-werbung'],
  },
  focus_robotics: {
    'tr-TR': ['Endüstriyel robotik ve otomasyon', '/yatirim-alanlari/endustriyel-robotik'],
    'en-GB': ['Industrial robotics and automation', '/investment-focus/industrial-robotics'],
    'de-DE': ['Industrierobotik und Automatisierung', '/investitionsschwerpunkte/industrierobotik'],
  },
  focus_mobility: {
    'tr-TR': ['Otonom ulaşım', '/yatirim-alanlari/otonom-ulasim'],
    'en-GB': ['Autonomous transport', '/investment-focus/autonomous-transport'],
    'de-DE': ['Autonomer Verkehr', '/investitionsschwerpunkte/autonomer-verkehr'],
  },
  focus_defence: {
    'tr-TR': ['Savunma teknolojileri', '/yatirim-alanlari/savunma-teknolojileri'],
    'en-GB': ['Defence technology', '/investment-focus/defence-technology'],
    'de-DE': ['Verteidigungstechnologien', '/investitionsschwerpunkte/verteidigungstechnologien'],
  },
  focus_space: {
    'tr-TR': ['Uydu ve uzay teknolojileri', '/yatirim-alanlari/uydu-ve-uzay'],
    'en-GB': ['Satellites and space technology', '/investment-focus/satellites-and-space'],
    'de-DE': ['Satelliten und Raumfahrt', '/investitionsschwerpunkte/satelliten-und-raumfahrt'],
  },
  focus_biotech: {
    'tr-TR': ['Biyoteknoloji ve ilaç', '/yatirim-alanlari/biyoteknoloji-ve-ilac'],
    'en-GB': ['Biotechnology and pharmaceuticals', '/investment-focus/biotech-and-pharma'],
    'de-DE': ['Biotechnologie und Arzneimittel', '/investitionsschwerpunkte/biotechnologie-und-arzneimittel'],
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
