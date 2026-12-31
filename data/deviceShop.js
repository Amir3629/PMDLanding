const PRODUCT = {
  d100: '/site-assets/hardware-device-20261228/pro-d100-single-screen-pos.webp',
  d200: '/site-assets/hardware-device-20261228/pro-d200-dual-screen-pos.webp',
  miniD200: '/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp',
  ht100: '/site-assets/hardware-device-20261004/mobile-pos-terminal.webp',
  k100: '/site-assets/hardware-device-20261004/kiosk.webp',
  kd100: '/site-assets/hardware-device-20261004/kds.webp',
  pt100: '/site-assets/hardware-device-20261004/table-qr-pay-display.webp',
  printer: '/site-assets/hardware-device-20261004/printer.webp',
  drawer: '/site-assets/hardware-device-20261004/cash-drawer.webp'
};

const NEW_SCENES = {
  bakery: '/site-assets/hardware-scenes-20261231/bakery-counter-pos.webp',
  cafePay: '/site-assets/hardware-scenes-20261231/cafe-counter-payment.webp',
  posPay: '/site-assets/hardware-scenes-20261231/desktop-pos-payment.webp',
  posPrinter: '/site-assets/hardware-scenes-20261231/desktop-pos-printer.webp',
  posWelcome: '/site-assets/hardware-scenes-20261231/desktop-pos-welcome.webp',
  cardTap: '/site-assets/hardware-scenes-20261231/handheld-card-tap.webp',
  contactless: '/site-assets/hardware-scenes-20261231/handheld-contactless-tap.webp',
  tableService: '/site-assets/hardware-scenes-20261231/handheld-table-service.webp',
  terrace: '/site-assets/hardware-scenes-20261231/handheld-terrace.webp',
  kioskOrder: '/site-assets/hardware-scenes-20261231/kiosk-ordering-payment.webp',
  kioskOutdoor: '/site-assets/hardware-scenes-20261231/kiosk-outdoor.webp',
  kioskTable: '/site-assets/hardware-scenes-20261231/kiosk-table-ordering.webp',
  tableTerminal: '/site-assets/hardware-scenes-20261231/table-kiosk-with-terminal.webp',
  menuOrder: '/site-assets/hardware-scenes-20261231/touchscreen-menu-ordering.webp',
  coreveinDualBar: '/site-assets/hardware-scenes-20261231/corevein-dual-back-bar.webp',
  coreveinDualWelcome: '/site-assets/hardware-scenes-20261231/corevein-dual-welcome.webp',
  coreveinSingleMenu: '/site-assets/hardware-scenes-20261231/corevein-single-menu-cafe.webp',
  coreveinSingleCheckout: '/site-assets/hardware-scenes-20261231/corevein-single-checkout-close.webp',
  coreveinFrontCard: '/site-assets/hardware-scenes-20261231/corevein-front-card-printer.webp',
  coreveinReceipt: '/site-assets/hardware-scenes-20261231/corevein-receipt-closeup.webp',
  coreveinDualMenu: '/site-assets/hardware-scenes-20261231/corevein-dual-menu-cafe.webp',
  coreveinDualCroissant: '/site-assets/hardware-scenes-20261231/corevein-dual-croissant-bakery.webp',
};

export const SHOP_DEVICES = [
  {
    id: 'd100',
    image: PRODUCT.d100,
    gallery: [NEW_SCENES.coreveinSingleMenu, NEW_SCENES.coreveinSingleCheckout, NEW_SCENES.bakery],
    prices: { EUR: 1490, TRY: 54900 },
    names: { en: 'PayMyDine Pro D100', de: 'PayMyDine Pro D100', tr: 'PayMyDine Pro D100' },
    categories: { en: 'Single-Screen Desktop POS', de: 'Desktop-POS mit einem Display', tr: 'Tek Ekranlı Masaüstü POS' }
  },
  {
    id: 'd200',
    image: PRODUCT.d200,
    gallery: [NEW_SCENES.coreveinDualBar, NEW_SCENES.coreveinDualWelcome, NEW_SCENES.coreveinDualMenu, NEW_SCENES.coreveinDualCroissant],
    prices: { EUR: 1990, TRY: 72900 },
    names: { en: 'PayMyDine Pro D200', de: 'PayMyDine Pro D200', tr: 'PayMyDine Pro D200' },
    categories: { en: 'Dual-Screen Desktop POS', de: 'Desktop-POS mit zwei Displays', tr: 'Çift Ekranlı Masaüstü POS' }
  },
  {
    id: 'miniD200',
    image: PRODUCT.miniD200,
    gallery: [NEW_SCENES.coreveinFrontCard, NEW_SCENES.coreveinReceipt, NEW_SCENES.posPrinter, NEW_SCENES.bakery],
    prices: { EUR: 1290, TRY: 47900 },
    names: { en: 'PayMyDine Mini D200', de: 'PayMyDine Mini D200', tr: 'PayMyDine Mini D200' },
    categories: { en: 'Mini Dual-Screen Desktop POS', de: 'Mini-Desktop-POS mit zwei Displays', tr: 'Mini Çift Ekranlı Masaüstü POS' }
  },
  {
    id: 'ht100',
    image: PRODUCT.ht100,
    gallery: [NEW_SCENES.terrace, NEW_SCENES.tableService, NEW_SCENES.contactless, NEW_SCENES.cardTap],
    prices: { EUR: 690, TRY: 25900 },
    names: { en: 'PayMyDine Pro HT 100', de: 'PayMyDine Pro HT 100', tr: 'PayMyDine Pro HT 100' },
    categories: { en: 'Handheld POS', de: 'Handheld-POS', tr: 'El Terminali POS' }
  },
  {
    id: 'k100',
    image: PRODUCT.k100,
    gallery: [NEW_SCENES.kioskOrder, NEW_SCENES.kioskOutdoor, NEW_SCENES.kioskTable, NEW_SCENES.tableTerminal],
    prices: { EUR: 2590, TRY: 95900 },
    names: { en: 'PayMyDine K100', de: 'PayMyDine K100', tr: 'PayMyDine K100' },
    categories: { en: 'Self-Service Kiosk', de: 'Selbstbedienungskiosk', tr: 'Self-Servis Kiosk' }
  },
  {
    id: 'kd100',
    image: PRODUCT.kd100,
    gallery: [NEW_SCENES.bakery, NEW_SCENES.cafePay],
    prices: { EUR: 890, TRY: 32900 },
    names: { en: 'PayMyDine KD 100', de: 'PayMyDine KD 100', tr: 'PayMyDine KD 100' },
    categories: { en: 'Kitchen Display System', de: 'Küchen-Displaysystem', tr: 'Mutfak Ekran Sistemi' }
  },
  {
    id: 'pt100',
    image: PRODUCT.pt100,
    gallery: [NEW_SCENES.menuOrder, NEW_SCENES.contactless, NEW_SCENES.cardTap, NEW_SCENES.tableTerminal],
    prices: { EUR: 290, TRY: 10900 },
    names: { en: 'PayMyDine Mini PT 100', de: 'PayMyDine Mini PT 100', tr: 'PayMyDine Mini PT 100' },
    categories: { en: 'Mini Payment Terminal', de: 'Mini-Zahlungsterminal', tr: 'Mini Ödeme Terminali' }
  },
  {
    id: 'printer',
    image: PRODUCT.printer,
    gallery: [NEW_SCENES.posPrinter, NEW_SCENES.bakery],
    prices: { EUR: 295, TRY: 10900 },
    names: { en: 'Receipt Printer', de: 'Belegdrucker', tr: 'Fiş Yazıcısı' },
    categories: { en: 'Receipts', de: 'Belege', tr: 'Fişler' }
  },
  {
    id: 'drawer',
    image: PRODUCT.drawer,
    gallery: [NEW_SCENES.cafePay, NEW_SCENES.posPay],
    prices: { EUR: 95, TRY: 3500 },
    names: { en: 'Cash Drawer', de: 'Kassenschublade', tr: 'Nakit Çekmecesi' },
    categories: { en: 'Cash handling', de: 'Bargeld', tr: 'Nakit' }
  }
];

export const SHOP_ADDONS = [
  {
    id: 'training',
    prices: { EUR: 290, TRY: 10900 },
    names: { en: 'Staff training', de: 'Mitarbeiterschulung', tr: 'Personel eğitimi' },
    desc: {
      en: 'Hands-on onboarding session for your service and kitchen teams.',
      de: 'Praxisnahe Einführung für Service- und Küchenteams.',
      tr: 'Servis ve mutfak ekipleriniz için uygulamalı eğitim.'
    }
  },
  {
    id: 'menu-setup',
    prices: { EUR: 390, TRY: 14500 },
    names: { en: 'Menu setup & data import', de: 'Menü-Einrichtung & Datenimport', tr: 'Menü kurulumu ve veri aktarımı' },
    desc: {
      en: 'We prepare your menu, categories, products and modifiers for launch.',
      de: 'Wir bereiten Menü, Kategorien, Produkte und Modifikatoren für den Start vor.',
      tr: 'Menünüzü, kategorilerinizi, ürünlerinizi ve seçeneklerinizi açılışa hazırlarız.'
    }
  },
  {
    id: 'warranty',
    prices: { EUR: 190, TRY: 6900 },
    names: { en: 'Extended warranty', de: 'Erweiterte Garantie', tr: 'Uzatılmış garanti' },
    desc: {
      en: 'Extra peace of mind for your hardware beyond the standard warranty.',
      de: 'Zusätzliche Absicherung Ihrer Hardware über die Standardgarantie hinaus.',
      tr: 'Donanımınız için standart garantiye ek güvence.'
    }
  },
  {
    id: 'priority',
    prices: { EUR: 290, TRY: 10900 },
    names: { en: 'Priority support (12 months)', de: 'Prioritäts-Support (12 Monate)', tr: 'Öncelikli destek (12 ay)' },
    desc: {
      en: 'Faster response times and a dedicated contact for your restaurant.',
      de: 'Schnellere Reaktionszeiten und ein fester Ansprechpartner für Ihr Restaurant.',
      tr: 'Daha hızlı yanıt süreleri ve restoranınız için özel iletişim kişisi.'
    }
  }
];

export const SHOP_OPTIONS = [
  {
    id: 'ai-voice',
    icon: 'phone',
    monthly: true,
    prices: { EUR: 49, TRY: 1990 },
    names: { en: 'AI Voice Ordering', de: 'KI-Sprachbestellung', tr: 'Yapay Zeka Sesli Sipariş' },
    desc: {
      en: 'Let guests order and customise by voice in multiple languages — on kiosks, phones and POS.',
      de: 'Gäste bestellen und individualisieren per Sprache in mehreren Sprachen — am Kiosk, Telefon und POS.',
      tr: 'Misafirler kiosk, telefon ve POS üzerinden çok dilli sesli sipariş verip özelleştirebilir.'
    }
  },
  {
    id: 'loyalty-crm',
    icon: 'team',
    monthly: true,
    prices: { EUR: 29, TRY: 1190 },
    names: { en: 'Loyalty & Guest CRM', de: 'Loyalty & Gäste-CRM', tr: 'Sadakat & Misafir CRM' },
    desc: {
      en: 'Guest profiles, loyalty points, personalised offers and campaigns that bring guests back.',
      de: 'Gästeprofile, Bonuspunkte, personalisierte Angebote und Kampagnen für wiederkehrende Gäste.',
      tr: 'Misafir profilleri, sadakat puanları, kişiye özel teklifler ve kampanyalarla misafirleri geri kazanın.'
    }
  },
  {
    id: 'inventory',
    icon: 'kitchen',
    monthly: true,
    prices: { EUR: 39, TRY: 1590 },
    names: { en: 'Inventory & Recipe Control', de: 'Lager & Rezeptkontrolle', tr: 'Stok & Reçete Kontrolü' },
    desc: {
      en: 'Real-time stock, automatic deduction, recipe costing, supplier orders and low-stock alerts.',
      de: 'Echtzeitbestand, automatische Abbuchung, Rezeptkosten, Lieferantenbestellungen und Mindestbestandswarnungen.',
      tr: 'Gerçek zamanlı stok, otomatik düşüm, reçete maliyeti, tedarikçi siparişleri ve düşük stok uyarıları.'
    }
  },
  {
    id: 'workforce',
    icon: 'calendar',
    monthly: true,
    prices: { EUR: 19, TRY: 790 },
    names: { en: 'Staff Planning & Time Tracking', de: 'Personaleinsatz & Zeiterfassung', tr: 'Personel Planlama & Mesai Takibi' },
    desc: {
      en: 'Shift planning, clock-in and clock-out, overtime tracking, absences and labour cost analysis.',
      de: 'Schichtplanung, Ein- und Ausstempeln, Überstunden, Abwesenheiten und Personalkostenanalyse.',
      tr: 'Vardiya planlama, giriş-çıkış, fazla mesai, izinler ve işgücü maliyeti analizi.'
    }
  }
];

export const SOFTWARE_PLANS = [
  {
    id: 'essential',
    names: { en: 'Essential plan', de: 'Essential-Paket', tr: 'Essential paketi' },
    prices: { EUR: 59, TRY: 990 }
  },
  {
    id: 'professional',
    names: { en: 'Professional plan', de: 'Professional-Paket', tr: 'Professional paketi' },
    prices: { EUR: 99, TRY: 1990 }
  },
  {
    id: 'ai-premium',
    names: { en: 'AI Premium plan', de: 'AI-Premium-Paket', tr: 'AI Premium paketi' },
    prices: { EUR: 149, TRY: 3990 }
  }
];
