export const pricingPlans = {
  en: {
    eyebrow: '3 monthly packages',
    title: 'Choose your plan.',
    intro: 'Start with Essential, upgrade to Professional when you need inventory and staff tools, or unlock the full AI-powered platform with AI Premium.',
    perMonth: '/ month',
    cta: 'Get started',
    contactHref: '/contact',
    note: 'Monthly software subscription. Prices shown in EUR per month.',
    compareLabel: 'Compare all features',
    tableEyebrow: 'Full feature comparison',
    tableTitle: 'Compare plans feature by feature.',
    tableIntro: 'See exactly what is included in each PayMyDine plan.',
    featureColumn: 'Feature',
    includedLabel: 'Included',
    notIncludedLabel: 'Not included',
    featuredLabel: 'Most popular',
    plans: [
      {
        id: 'essential',
        name: 'Essential',
        price: '€59',
        summary: 'POS and restaurant operations for everyday service.',
        includes: 'Everything you need to run daily service:',
        featured: false,
        groups: [
          {
            title: 'POS and restaurant operations',
            items: [
              'Smart POS and cash register',
              'Dine-in, takeaway and delivery management',
              'Table and floor plan management',
              'Menu and product management',
              'Discounts and promotions',
              'Cash management',
              'Employee accounts and access permissions'
            ]
          },
          {
            title: 'Digital menu and customer experience',
            items: [
              'Multilingual digital QR menu',
              'Ingredients, allergens and calorie information',
              'QR code ordering and reordering',
              'QR code payment',
              'Bill splitting and partial payments',
              'Digital receipts',
              'Waiter calling and bill requests',
              'Real-time order tracking'
            ]
          },
          {
            title: 'Kitchen and reservations',
            items: [
              'Kitchen Display System (KDS)',
              'Kitchen order management',
              'Online table reservations',
              'Reservation confirmations and reminders',
              'Waiting list management'
            ]
          },
          {
            title: 'Management',
            items: [
              'Sales and revenue reports',
              'Cloud dashboard',
              'Offline functionality',
              'Standard technical support'
            ]
          }
        ]
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '€99',
        summary: 'Inventory, staff and business management for growing restaurants.',
        includes: 'Everything in Essential, plus:',
        featured: true,
        groups: [
          {
            title: 'Inventory management',
            items: [
              'Real-time stock management',
              'Automatic stock deduction',
              'Recipe and ingredient management',
              'Supplier management',
              'Supplier purchase orders',
              'Low-stock and expiry alerts',
              'Food waste management',
              'Recipe cost calculation'
            ]
          },
          {
            title: 'Staff management',
            items: [
              'Employee profiles and management',
              'Shift planning',
              'Employee clock-in and clock-out',
              'Working hours and overtime tracking',
              'Holiday and absence management',
              'Employee performance reports',
              'Labor cost analysis',
              'Payroll data export'
            ]
          },
          {
            title: 'Business management',
            items: [
              'Advanced financial reporting',
              'Profitability analysis',
              'Customer loyalty programs',
              'Customer history and preferences',
              'Advanced payment reconciliation'
            ]
          }
        ]
      },
      {
        id: 'ai-premium',
        name: 'AI Premium',
        price: '€149',
        summary: 'AI-powered guest experience and restaurant management.',
        includes: 'Everything in Professional, plus:',
        featured: false,
        groups: [
          {
            title: 'AI customer experience',
            items: [
              'Real-time conversational AI voice ordering',
              'Multilingual AI guest assistant',
              'Personalized menu recommendations',
              'Intelligent upselling and cross-selling',
              'Voice-based order customization',
              'AI nutritional and allergen assistant',
              'AI-powered self-ordering kiosk software'
            ]
          },
          {
            title: 'AI restaurant management',
            items: [
              'AI restaurant manager assistant',
              'AI sales and revenue forecasting',
              'AI inventory demand forecasting',
              'AI employee shift planning',
              'AI customer behavior analysis',
              'AI profitability and cost analysis',
              'AI pricing recommendations',
              'AI peak-hour predictions',
              'AI-powered table allocation',
              'AI operational bottleneck detection',
              'Automated AI business reports',
              'Intelligent business alerts',
              'Multi-branch management dashboard',
              'Priority technical support'
            ]
          }
        ]
      }
    ]
  },

  de: {
    eyebrow: '3 Monatspakete',
    title: 'Wählen Sie Ihr Paket.',
    intro: 'Starten Sie mit Essential, wechseln Sie zu Professional, wenn Sie Lager- und Mitarbeiterfunktionen benötigen, oder schalten Sie mit AI Premium die vollständige KI-Plattform frei.',
    perMonth: '/ Monat',
    cta: 'Jetzt anfragen',
    contactHref: '/de/contact',
    note: 'Monatliches Software-Abo. Preise in EUR pro Monat.',
    compareLabel: 'Alle Funktionen vergleichen',
    tableEyebrow: 'Vollständiger Funktionsvergleich',
    tableTitle: 'Pakete Funktion für Funktion vergleichen.',
    tableIntro: 'Sehen Sie genau, was in jedem PayMyDine-Paket enthalten ist.',
    featureColumn: 'Funktion',
    includedLabel: 'Enthalten',
    notIncludedLabel: 'Nicht enthalten',
    featuredLabel: 'Am beliebtesten',
    plans: [
      {
        id: 'essential',
        name: 'Essential',
        price: '€59',
        summary: 'POS und Restaurantbetrieb für den täglichen Service.',
        includes: 'Alles für den täglichen Service:',
        featured: false,
        groups: [
          {
            title: 'POS und Restaurantbetrieb',
            items: [
              'Intelligentes POS- und Kassensystem',
              'Verwaltung von Vor-Ort-, Takeaway- und Lieferbestellungen',
              'Tisch- und Raumplanverwaltung',
              'Menü- und Produktverwaltung',
              'Rabatte und Aktionen',
              'Bargeldverwaltung',
              'Mitarbeiterkonten und Zugriffsberechtigungen'
            ]
          },
          {
            title: 'Digitales Menü und Gästeerlebnis',
            items: [
              'Mehrsprachiges digitales QR-Menü',
              'Zutaten-, Allergen- und Kalorienangaben',
              'Bestellen und Nachbestellen per QR-Code',
              'Bezahlung per QR-Code',
              'Rechnungsteilung und Teilzahlungen',
              'Digitale Belege',
              'Kellnerruf und Rechnungsanfragen',
              'Bestellverfolgung in Echtzeit'
            ]
          },
          {
            title: 'Küche und Reservierungen',
            items: [
              'Küchen-Displaysystem (KDS)',
              'Küchenbestellverwaltung',
              'Online-Tischreservierungen',
              'Reservierungsbestätigungen und Erinnerungen',
              'Wartelistenverwaltung'
            ]
          },
          {
            title: 'Verwaltung',
            items: [
              'Umsatz- und Verkaufsberichte',
              'Cloud-Dashboard',
              'Offline-Funktionalität',
              'Standard-Techniksupport'
            ]
          }
        ]
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '€99',
        summary: 'Lager-, Mitarbeiter- und Unternehmensverwaltung für wachsende Restaurants.',
        includes: 'Alles aus Essential, plus:',
        featured: true,
        groups: [
          {
            title: 'Lagerverwaltung',
            items: [
              'Echtzeit-Lagerbestandsverwaltung',
              'Automatische Bestandsabbuchung',
              'Rezept- und Zutatenverwaltung',
              'Lieferantenverwaltung',
              'Bestellungen bei Lieferanten',
              'Warnmeldungen bei niedrigem Bestand und Ablaufdatum',
              'Lebensmittelverschwendungsverwaltung',
              'Rezeptkostenberechnung'
            ]
          },
          {
            title: 'Mitarbeiterverwaltung',
            items: [
              'Mitarbeiterprofile und -verwaltung',
              'Schichtplanung',
              'Ein- und Ausstempeln der Mitarbeiter',
              'Arbeitsstunden- und Überstundenverfolgung',
              'Urlaubs- und Abwesenheitsverwaltung',
              'Mitarbeiterleistungsberichte',
              'Personalkostenanalyse',
              'Export von Lohnabrechnungsdaten'
            ]
          },
          {
            title: 'Unternehmensverwaltung',
            items: [
              'Erweiterte Finanzberichte',
              'Rentabilitätsanalyse',
              'Kundenbindungsprogramme',
              'Kundenhistorie und -präferenzen',
              'Erweiterter Zahlungsabgleich'
            ]
          }
        ]
      },
      {
        id: 'ai-premium',
        name: 'AI Premium',
        price: '€149',
        summary: 'KI-gestütztes Gästeerlebnis und KI-Restaurantverwaltung.',
        includes: 'Alles aus Professional, plus:',
        featured: false,
        groups: [
          {
            title: 'KI-Gästeerlebnis',
            items: [
              'Konversationsbasierte KI-Sprachbestellung in Echtzeit',
              'Mehrsprachiger KI-Gastassistent',
              'Personalisierte Menüempfehlungen',
              'Intelligentes Upselling und Cross-Selling',
              'Sprachbasierte Anpassung von Bestellungen',
              'KI-Assistent für Nährwerte und Allergene',
              'KI-gestützte Self-Ordering-Kiosk-Software'
            ]
          },
          {
            title: 'KI-Restaurantverwaltung',
            items: [
              'KI-Assistent für Restaurantmanager',
              'KI-Umsatz- und Verkaufsprognosen',
              'KI-Bedarfsprognose für Lagerbestände',
              'KI-Mitarbeiterschichtplanung',
              'KI-Kundenverhaltensanalyse',
              'KI-Rentabilitäts- und Kostenanalyse',
              'KI-Preisempfehlungen',
              'KI-Vorhersage von Stoßzeiten',
              'KI-gestützte Tischzuweisung',
              'KI-Erkennung operativer Engpässe',
              'Automatisierte KI-Geschäftsberichte',
              'Intelligente Geschäftswarnungen',
              'Dashboard für mehrere Standorte',
              'Priorisierter Techniksupport'
            ]
          }
        ]
      }
    ]
  },

  tr: {
    eyebrow: '3 aylık paket',
    title: 'Paketinizi seçin.',
    intro: 'Essential ile başlayın, stok ve personel araçlarına ihtiyaç duyduğunuzda Professional’a yükseltin veya AI Premium ile tam yapay zeka platformunun kilidini açın.',
    perMonth: '/ ay',
    cta: 'Hemen başvur',
    contactHref: '/tr/contact',
    note: 'Aylık yazılım aboneliği. Fiyatlar aylık olarak TL cinsindendir.',
    compareLabel: 'Tüm özellikleri karşılaştır',
    tableEyebrow: 'Tam özellik karşılaştırması',
    tableTitle: 'Paketleri özellik özellik karşılaştırın.',
    tableIntro: 'Her PayMyDine paketine nelerin dahil olduğunu tam olarak görün.',
    featureColumn: 'Özellik',
    includedLabel: 'Dahil',
    notIncludedLabel: 'Dahil değil',
    featuredLabel: 'En popüler',
    plans: [
      {
        id: 'essential',
        name: 'Essential',
        price: '₺990',
        summary: 'Günlük servis için POS ve restoran operasyonları.',
        includes: 'Günlük servis için ihtiyacınız olan her şey:',
        featured: false,
        groups: [
          {
            title: 'POS ve restoran operasyonları',
            items: [
              'Akıllı POS ve yazar kasa',
              'Masada, paket servis ve teslimat yönetimi',
              'Masa ve kat planı yönetimi',
              'Menü ve ürün yönetimi',
              'İndirimler ve kampanyalar',
              'Nakit yönetimi',
              'Çalışan hesapları ve erişim izinleri'
            ]
          },
          {
            title: 'Dijital menü ve misafir deneyimi',
            items: [
              'Çok dilli dijital QR menü',
              'Malzeme, alerjen ve kalori bilgileri',
              'QR kod ile sipariş ve tekrar sipariş',
              'QR kod ile ödeme',
              'Hesap bölme ve kısmi ödemeler',
              'Dijital fişler',
              'Garson çağırma ve hesap isteme',
              'Gerçek zamanlı sipariş takibi'
            ]
          },
          {
            title: 'Mutfak ve rezervasyonlar',
            items: [
              'Mutfak Ekran Sistemi (KDS)',
              'Mutfak sipariş yönetimi',
              'Online masa rezervasyonları',
              'Rezervasyon onayları ve hatırlatmaları',
              'Bekleme listesi yönetimi'
            ]
          },
          {
            title: 'Yönetim',
            items: [
              'Satış ve gelir raporları',
              'Bulut panel',
              'Çevrimdışı çalışma',
              'Standart teknik destek'
            ]
          }
        ]
      },
      {
        id: 'professional',
        name: 'Professional',
        price: '₺1.990',
        summary: 'Büyüyen restoranlar için stok, personel ve işletme yönetimi.',
        includes: 'Essential’daki her şey, artı:',
        featured: true,
        groups: [
          {
            title: 'Stok yönetimi',
            items: [
              'Gerçek zamanlı stok yönetimi',
              'Otomatik stok düşümü',
              'Reçete ve içerik yönetimi',
              'Tedarikçi yönetimi',
              'Tedarikçi satın alma siparişleri',
              'Düşük stok ve son kullanma uyarıları',
              'Gıda israfı yönetimi',
              'Reçete maliyet hesaplama'
            ]
          },
          {
            title: 'Personel yönetimi',
            items: [
              'Çalışan profilleri ve yönetimi',
              'Vardiya planlama',
              'Çalışan giriş-çıkış takibi',
              'Çalışma saati ve fazla mesai takibi',
              'İzin ve devamsızlık yönetimi',
              'Çalışan performans raporları',
              'İşgücü maliyeti analizi',
              'Bordro verisi dışa aktarma'
            ]
          },
          {
            title: 'İşletme yönetimi',
            items: [
              'Gelişmiş finansal raporlama',
              'Kârlılık analizi',
              'Müşteri sadakat programları',
              'Müşteri geçmişi ve tercihleri',
              'Gelişmiş ödeme mutabakatı'
            ]
          }
        ]
      },
      {
        id: 'ai-premium',
        name: 'AI Premium',
        price: '₺3.990',
        summary: 'Yapay zeka destekli misafir deneyimi ve restoran yönetimi.',
        includes: 'Professional’daki her şey, artı:',
        featured: false,
        groups: [
          {
            title: 'Yapay zeka misafir deneyimi',
            items: [
              'Gerçek zamanlı konuşmalı yapay zeka sesli sipariş',
              'Çok dilli yapay zeka misafir asistanı',
              'Kişiselleştirilmiş menü önerileri',
              'Akıllı üst satış ve çapraz satış',
              'Ses tabanlı sipariş özelleştirme',
              'Yapay zeka beslenme ve alerjen asistanı',
              'Yapay zeka destekli self-servis kiosk yazılımı'
            ]
          },
          {
            title: 'Yapay zeka restoran yönetimi',
            items: [
              'Yapay zeka restoran müdürü asistanı',
              'Yapay zeka satış ve gelir tahmini',
              'Yapay zeka stok talep tahmini',
              'Yapay zeka çalışan vardiya planlaması',
              'Yapay zeka müşteri davranış analizi',
              'Yapay zeka kârlılık ve maliyet analizi',
              'Yapay zeka fiyatlandırma önerileri',
              'Yapay zeka yoğun saat tahminleri',
              'Yapay zeka destekli masa ataması',
              'Yapay zeka operasyonel darboğaz tespiti',
              'Otomatik yapay zeka iş raporları',
              'Akıllı iş uyarıları',
              'Çok şubeli yönetim paneli',
              'Öncelikli teknik destek'
            ]
          }
        ]
      }
    ]
  }
};

// English-language plan copy for the Turkish domain (paymydine.com.tr).
// The language stays English, but billing is always in Turkish lira (TRY).
pricingPlans.enTry = {
  ...pricingPlans.en,
  currency: 'TRY',
  note: 'Monthly software subscription. Prices shown in Turkish lira (TRY) per month.',
  plans: pricingPlans.en.plans.map((plan) => ({
    ...plan,
    price:
      plan.id === 'essential'
        ? '₺990'
        : plan.id === 'professional'
          ? '₺1.990'
          : '₺3.990'
  }))
};
