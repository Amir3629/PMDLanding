export const SHOP_DEVICES = [
  {
    id: 'd100',
    image: '/site-assets/hardware-device-20261228/pro-d100-single-screen-pos.webp',
    names: { en: 'PayMyDine Pro D100', de: 'PayMyDine Pro D100', tr: 'PayMyDine Pro D100' },
    categories: { en: 'Single-Screen Desktop POS', de: 'Desktop-POS mit einem Display', tr: 'Tek Ekranlı Masaüstü POS' }
  },
  {
    id: 'd200',
    image: '/site-assets/hardware-device-20261228/pro-d200-dual-screen-pos.webp',
    names: { en: 'PayMyDine Pro D200', de: 'PayMyDine Pro D200', tr: 'PayMyDine Pro D200' },
    categories: { en: 'Dual-Screen Desktop POS', de: 'Desktop-POS mit zwei Displays', tr: 'Çift Ekranlı Masaüstü POS' }
  },
  {
    id: 'miniD200',
    image: '/site-assets/hardware-device-20261004/dual-screen-cashier-pos-desktop.webp',
    names: { en: 'PayMyDine Mini D200', de: 'PayMyDine Mini D200', tr: 'PayMyDine Mini D200' },
    categories: { en: 'Mini Dual-Screen Desktop POS', de: 'Mini-Desktop-POS mit zwei Displays', tr: 'Mini Çift Ekranlı Masaüstü POS' }
  },
  {
    id: 'ht100',
    image: '/site-assets/hardware-device-20261004/mobile-pos-terminal.webp',
    names: { en: 'PayMyDine Pro HT 100', de: 'PayMyDine Pro HT 100', tr: 'PayMyDine Pro HT 100' },
    categories: { en: 'Handheld POS', de: 'Handheld-POS', tr: 'El Terminali POS' }
  },
  {
    id: 'k100',
    image: '/site-assets/hardware-device-20261004/kiosk.webp',
    names: { en: 'PayMyDine K100', de: 'PayMyDine K100', tr: 'PayMyDine K100' },
    categories: { en: 'Self-Service Kiosk', de: 'Selbstbedienungskiosk', tr: 'Self-Servis Kiosk' }
  },
  {
    id: 'kd100',
    image: '/site-assets/hardware-device-20261004/kds.webp',
    names: { en: 'PayMyDine KD 100', de: 'PayMyDine KD 100', tr: 'PayMyDine KD 100' },
    categories: { en: 'Kitchen Display System', de: 'Küchen-Displaysystem', tr: 'Mutfak Ekran Sistemi' }
  },
  {
    id: 'pt100',
    image: '/site-assets/hardware-device-20261004/table-qr-pay-display.webp',
    names: { en: 'PayMyDine Mini PT 100', de: 'PayMyDine Mini PT 100', tr: 'PayMyDine Mini PT 100' },
    categories: { en: 'Mini Payment Terminal', de: 'Mini-Zahlungsterminal', tr: 'Mini Ödeme Terminali' }
  },
  {
    id: 'printer',
    image: '/site-assets/hardware-device-20261004/printer.webp',
    names: { en: 'Receipt Printer', de: 'Belegdrucker', tr: 'Fiş Yazıcısı' },
    categories: { en: 'Receipts', de: 'Belege', tr: 'Fişler' }
  },
  {
    id: 'drawer',
    image: '/site-assets/hardware-device-20261004/cash-drawer.webp',
    names: { en: 'Cash Drawer', de: 'Kassenschublade', tr: 'Nakit Çekmecesi' },
    categories: { en: 'Cash handling', de: 'Bargeld', tr: 'Nakit' }
  }
];

export const SHOP_ADDONS = [
  {
    id: 'training',
    names: { en: 'Staff training', de: 'Mitarbeiterschulung', tr: 'Personel eğitimi' },
    desc: {
      en: 'Hands-on onboarding session for your service and kitchen teams.',
      de: 'Praxisnahe Einführung für Service- und Küchenteams.',
      tr: 'Servis ve mutfak ekipleriniz için uygulamalı eğitim.'
    }
  },
  {
    id: 'menu-setup',
    names: { en: 'Menu setup & data import', de: 'Menü-Einrichtung & Datenimport', tr: 'Menü kurulumu ve veri aktarımı' },
    desc: {
      en: 'We prepare your menu, categories, products and modifiers for launch.',
      de: 'Wir bereiten Menü, Kategorien, Produkte und Modifikatoren für den Start vor.',
      tr: 'Menünüzü, kategorilerinizi, ürünlerinizi ve seçeneklerinizi açılışa hazırlarız.'
    }
  },
  {
    id: 'warranty',
    names: { en: 'Extended warranty', de: 'Erweiterte Garantie', tr: 'Uzatılmış garanti' },
    desc: {
      en: 'Extra peace of mind for your hardware beyond the standard warranty.',
      de: 'Zusätzliche Absicherung Ihrer Hardware über die Standardgarantie hinaus.',
      tr: 'Donanımınız için standart garantiye ek güvence.'
    }
  },
  {
    id: 'priority',
    names: { en: 'Priority support', de: 'Prioritäts-Support', tr: 'Öncelikli destek' },
    desc: {
      en: 'Faster response times and a dedicated contact for your restaurant.',
      de: 'Schnellere Reaktionszeiten und ein fester Ansprechpartner für Ihr Restaurant.',
      tr: 'Daha hızlı yanıt süreleri ve restoranınız için özel iletişim kişisi.'
    }
  }
];

export const SHOP_OPTIONS = [
  {
    id: 'welcome',
    free: true,
    names: { en: 'Branded welcome screen', de: 'Gebrandeter Willkommensbildschirm', tr: 'Markalı karşılama ekranı' },
    desc: {
      en: 'Show your logo and restaurant name on screens when a device is idle.',
      de: 'Zeigen Sie Logo und Restaurantnamen auf inaktiven Displays.',
      tr: 'Cihaz boştayken ekranlarda logonuzu ve restoran adınızı gösterin.'
    }
  },
  {
    id: 'branding',
    names: { en: 'Custom branding wrap', de: 'Individuelles Branding', tr: 'Özel marka kaplaması' },
    desc: {
      en: 'Match your devices to your restaurant colours and logo.',
      de: 'Passen Sie Geräte an Restaurantfarben und Logo an.',
      tr: 'Cihazlarınızı restoran renklerinize ve logonuza uyarlayın.'
    }
  },
  {
    id: 'cables',
    names: { en: 'Extra cables & mounting kit', de: 'Zusätzliche Kabel & Montageset', tr: 'Ek kablo ve montaj seti' },
    desc: {
      en: 'Additional power cables, network cables and mounting hardware.',
      de: 'Zusätzliche Strom- und Netzwerkkabel sowie Montagematerial.',
      tr: 'Ek güç kabloları, ağ kabloları ve montaj ekipmanı.'
    }
  }
];

export const SOFTWARE_PLANS = [
  {
    id: 'none',
    names: { en: 'No software plan', de: 'Kein Software-Paket', tr: 'Yazılım paketi yok' },
    prices: { EUR: null, TRY: null }
  },
  {
    id: 'essential',
    names: { en: 'Essential plan', de: 'Essential-Paket', tr: 'Essential paketi' },
    prices: { EUR: '€59', TRY: '₺990' }
  },
  {
    id: 'professional',
    names: { en: 'Professional plan', de: 'Professional-Paket', tr: 'Professional paketi' },
    prices: { EUR: '€99', TRY: '₺1.990' }
  },
  {
    id: 'ai-premium',
    names: { en: 'AI Premium plan', de: 'AI-Premium-Paket', tr: 'AI Premium paketi' },
    prices: { EUR: '€149', TRY: '₺3.990' }
  }
];
