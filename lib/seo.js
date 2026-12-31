export const SITE_URL =
  'https://www.paymydine.com';

export const SEO_LOCALES =
  ['en', 'tr', 'ar', 'de'];

export const STATIC_INDEXABLE_PATHS = [
  '/',
  '/ai',
  '/company',
  '/contact',
  '/how-it-works',
  '/hardware',
  '/hardware/configure',
  '/implementation',
  '/integrations',
  '/platform',
  '/pricing',
  '/resources',
  '/restaurant-types',
  '/security',
  '/solutions',
  '/support'
];

const TITLE_OVERRIDES = {
  tr: {
    '/resources/ai-in-restaurant-operations':
      'Yapay Zeka Restoran Operasyonlarına Nasıl Destek Olur?',
    '/resources/guest-ordering-journey':
      'QR Taramadan Ödemeye Müşteri Sipariş Yolculuğu',
    '/resources/reservations-and-floor-planning':
      'Rezervasyon ve Masa Planlamasını Birleştirmek'
  }
};

const OPEN_GRAPH_LOCALES = {
  en: 'en_US',
  tr: 'tr_TR',
  ar: 'ar_OM',
  de: 'de_DE'
};

const HTML_LANGUAGES = {
  en: 'en',
  tr: 'tr',
  ar: 'ar-OM',
  de: 'de-DE'
};

const COPY = {
  en: {
    '/': {
      title:
        'AI-Powered Restaurant Management Software',
      description:
        'PayMyDine connects reservations, ordering, kitchen, payments, guest CRM, analytics and AI-assisted decisions in one restaurant management platform.'
    },
    '/ai': {
      title:
        'AI for Restaurant Operations and Analytics',
      description:
        'Use AI-assisted restaurant briefings, alerts, comparisons, forecasts and source-linked investigation for revenue, guests, tables and profitability.'
    },
    '/company': {
      title:
        'About PayMyDine',
      description:
        'Learn how PayMyDine is building an adaptable restaurant operations platform for service, payments, guest growth, analytics and AI-assisted decisions.'
    },
    '/contact': {
      title:
        'Book a Restaurant Software Demo',
      description:
        'Book a PayMyDine demo and map your restaurant roles, floor, ordering, kitchen, payments, integrations, analytics and AI requirements.'
    },
    '/how-it-works': {
      title:
        'How PayMyDine Works',
      description:
        'See how guest actions, restaurant context, role-specific workflows, kitchen status, payments, reporting and AI assistance stay connected.'
    },
    '/implementation': {
      title:
        'Restaurant Software Implementation and Onboarding',
      description:
        'Plan PayMyDine implementation around your restaurant roles, locations, floor, menu, payments, integrations, permissions, data and operating workflow.'
    },
    '/integrations': {
      title:
        'Restaurant POS, Payment and Accounting Integrations',
      description:
        'Connect PayMyDine with restaurant POS, accounting, delivery and payment systems while supporting multi-location reporting, menus and inventory context.'
    },
    '/platform': {
      title:
        'Restaurant Management Platform',
      description:
        'Explore nine connected PayMyDine product areas for restaurant operations, reservations, kitchen, payments, analytics, teams, guests and integrations.'
    },
    '/pricing': {
      title:
        'Restaurant Software Pricing and Plans',
      description:
        'PayMyDine restaurant software plans: Essential €59, Professional €99 and AI Premium €149 per month. Compare features and choose the right plan.'
    },
    '/resources': {
      title:
        'Restaurant Operations Guides and Resources',
      description:
        'Read practical PayMyDine guides for restaurant implementation, role-based workflows, AI-assisted investigation, guest journeys and connected operations.'
    },
    '/restaurant-types': {
      title:
        'Restaurant Software for Every Restaurant Type',
      description:
        'Configure PayMyDine around your restaurant service model, floor, ordering channels, guest journey, team roles, payments and reporting needs.'
    },
    '/security': {
      title:
        'Restaurant Data Security and Access Control',
      description:
        'Review PayMyDine security principles for role permissions, data access, integrations, hosting responsibilities, auditability and operational continuity.'
    },
    '/solutions': {
      title:
        'Restaurant Software Solutions',
      description:
        'Explore PayMyDine solutions for operations, reservations, ordering, kitchen, payments, analytics, team management and guest growth.'
    },
    '/support': {
      title:
        'PayMyDine Support',
      description:
        'Get help with PayMyDine onboarding, restaurant configuration, workflows, integrations, permissions, data questions and ongoing platform support.'
    }
  },

  tr: {
    '/': {
      title:
        'Yapay Zeka Destekli Restoran Yönetim Yazılımı',
      description:
        'PayMyDine rezervasyon, sipariş, mutfak, ödeme, müşteri analizi ve Yapay Zeka destekli kararları tek bir restoran yönetim platformunda birleştirir.'
    },
    '/ai': {
      title:
        'Restoran Operasyonları ve Analitiği için Yapay Zeka',
      description:
        'Gelir, müşteri, masa, satış ve kârlılık için günlük özetler, uyarılar, karşılaştırmalar, tahminler ve kaynak veriye dayalı Yapay Zeka incelemeleri.'
    },
    '/company': {
      title:
        'PayMyDine Hakkında',
      description:
        'PayMyDine’ın restoran operasyonlarını, ekip rollerini, ödemeleri, analizleri ve Yapay Zeka destekli kararları nasıl birleştirdiğini keşfedin.'
    },
    '/contact': {
      title:
        'Restoran Yazılımı Tanıtımı Talep Edin',
      description:
        'Restoran rollerinizi, salon düzeninizi, sipariş, mutfak, ödeme, entegrasyon, analiz ve Yapay Zeka ihtiyaçlarınızı PayMyDine ile birlikte planlayın.'
    },
    '/how-it-works': {
      title:
        'PayMyDine Nasıl Çalışır',
      description:
        'Müşteri işlemlerinin, restoran içeriğinin, rol bazlı iş akışlarının, mutfak durumunun, ödemelerin, raporlamanın ve Yapay Zeka desteğinin nasıl bağlantılı kaldığını görün.'
    },
    '/implementation': {
      title:
        'Restoran Yazılımı Kurulumu ve Devreye Alma',
      description:
        'PayMyDine kurulumunu rolleriniz, şubeleriniz, salonunuz, menünüz, ödemeleriniz, entegrasyonlarınız, yetkileriniz ve iş akışınız etrafında planlayın.'
    },
    '/integrations': {
      title:
        'Restoran POS, Ödeme ve Muhasebe Entegrasyonları',
      description:
        'PayMyDine’ı POS, muhasebe, teslimat ve ödeme sistemleriyle bağlayın; çoklu şube raporlamasını, ortak menüleri ve stok içeriğini destekleyin.'
    },
    '/platform': {
      title:
        'Restoran Yönetim Platformu',
      description:
        'Rezervasyon, masa, sipariş, mutfak, ödeme, müşteri analizi, ekip yönetimi, entegrasyon ve Yapay Zeka’yı tek bir operasyon platformunda yönetin.'
    },
    '/pricing': {
      title:
        'Restoran Yazılımı Fiyatları ve Paketleri',
      description:
        'PayMyDine restoran yazılımı paketleri: Essential ₺990, Professional ₺1.990 ve AI Premium ₺3.990/ay. Özellikleri karşılaştırın ve size uygun paketi seçin.'
    },
    '/resources': {
      title:
        'Restoran Operasyon Rehberleri ve Kaynakları',
      description:
        'Restoran kurulumu, rol bazlı iş akışları, Yapay Zeka destekli inceleme, müşteri yolculuğu ve bağlantılı operasyonlar için pratik rehberleri okuyun.'
    },
    '/restaurant-types': {
      title:
        'Farklı Restoran Türleri için Restoran Yazılımı',
      description:
        'PayMyDine’ı servis modelinize, salonunuza, sipariş kanallarınıza, müşteri yolculuğunuza, ekip rollerinize, ödemelerinize ve raporlama ihtiyaçlarınıza göre yapılandırın.'
    },
    '/security': {
      title:
        'Restoran Verisi Güvenliği ve Erişim Kontrolü',
      description:
        'Rol izinleri, veri erişimi, entegrasyonlar, barındırma sorumlulukları, denetlenebilirlik ve operasyon sürekliliği için PayMyDine güvenlik yaklaşımını inceleyin.'
    },
    '/solutions': {
      title:
        'Restoran Yazılımı Çözümleri',
      description:
        'Operasyon, rezervasyon, sipariş, mutfak, ödeme, analiz, takım yönetimi ve müşteri ilişkileri için PayMyDine çözümlerini keşfedin.'
    },
    '/support': {
      title:
        'PayMyDine Destek',
      description:
        'PayMyDine kurulumu, restoran yapılandırması, iş akışları, entegrasyonlar, yetkiler, veri soruları ve sürekli platform desteği için yardım alın.'
    }
  },
  de: {
    '/': {
      title:
        'KI-gestützte Restaurant-Management-Software',
      description:
        'PayMyDine verbindet Reservierungen, Bestellungen, Küche, Zahlungen, Gäste-CRM, Analysen und KI-gestützte Entscheidungen in einer Restaurant-Management-Plattform.'
    },
    '/ai': {
      title:
        'KI für Restaurantbetrieb und Analysen',
      description:
        'Nutzen Sie KI-gestützte Briefings, Warnungen, Vergleiche, Prognosen und quellenbasierte Untersuchungen für Umsatz, Gäste, Tische und Rentabilität.'
    },
    '/company': {
      title:
        'Über PayMyDine',
      description:
        'Erfahren Sie, wie PayMyDine eine anpassbare Plattform für Restaurantbetrieb, Service, Zahlungen, Gästewachstum, Analysen und KI-gestützte Entscheidungen entwickelt.'
    },
    '/contact': {
      title:
        'Demo für Restaurantsoftware buchen',
      description:
        'Buchen Sie eine PayMyDine-Demo und ordnen Sie Rollen, Gastraum, Bestellungen, Küche, Zahlungen, Integrationen, Analysen und KI-Anforderungen Ihres Restaurants zu.'
    },
    '/how-it-works': {
      title:
        'So funktioniert PayMyDine',
      description:
        'Sehen Sie, wie Gästeaktionen, Restaurantkontext, rollenspezifische Abläufe, Küchenstatus, Zahlungen, Reporting und KI-Unterstützung verbunden bleiben.'
    },
    '/implementation': {
      title:
        'Einführung und Onboarding von Restaurantsoftware',
      description:
        'Planen Sie die PayMyDine-Einführung rund um Rollen, Standorte, Gastraum, Menü, Zahlungen, Integrationen, Berechtigungen, Daten und Betriebsabläufe.'
    },
    '/integrations': {
      title:
        'Kassen-, Zahlungs- und Buchhaltungsintegrationen',
      description:
        'Verbinden Sie PayMyDine mit Kassen-, Buchhaltungs-, Liefer- und Zahlungssystemen und unterstützen Sie standortübergreifendes Reporting, Menüs und Bestandskontext.'
    },
    '/platform': {
      title:
        'Restaurant-Management-Plattform',
      description:
        'Entdecken Sie neun vernetzte PayMyDine-Produktbereiche für Betrieb, Reservierungen, Küche, Zahlungen, Analysen, Teams, Gäste und Integrationen.'
    },
    '/pricing': {
      title:
        'Preise und Pakete für Restaurantsoftware',
      description:
        'PayMyDine Restaurantsoftware: Essential 59 €, Professional 99 € und AI Premium 149 € pro Monat. Funktionen vergleichen und das passende Paket wählen.'
    },
    '/resources': {
      title:
        'Leitfäden und Ressourcen für den Restaurantbetrieb',
      description:
        'Lesen Sie praktische PayMyDine-Leitfäden zu Einführung, rollenbasierten Abläufen, KI-gestützter Untersuchung, Gästeprozessen und vernetztem Betrieb.'
    },
    '/restaurant-types': {
      title:
        'Restaurantsoftware für jeden Restauranttyp',
      description:
        'Konfigurieren Sie PayMyDine passend zu Servicemodell, Gastraum, Bestellkanälen, Gästeprozess, Teamrollen, Zahlungen und Reporting-Anforderungen.'
    },
    '/security': {
      title:
        'Datensicherheit und Zugriffskontrolle für Restaurants',
      description:
        'Lesen Sie die PayMyDine-Grundsätze zu Rollenrechten, Datenzugriff, Integrationen, Hosting-Verantwortung, Nachvollziehbarkeit und Betriebskontinuität.'
    },
    '/solutions': {
      title:
        'Softwarelösungen für Restaurants',
      description:
        'Entdecken Sie PayMyDine-Lösungen für Betrieb, Reservierungen, Bestellungen, Küche, Zahlungen, Analysen, Teamverwaltung und Gästewachstum.'
    },
    '/support': {
      title:
        'Hilfe und Support für Restaurants',
      description:
        'Erhalten Sie Hilfe bei PayMyDine-Onboarding, Restaurantkonfiguration, Abläufen, Integrationen, Berechtigungen, Datenfragen und laufendem Plattform-Support.'
    }
  },
  ar: {
    '/': {
      title:
        'برنامج إدارة المطاعم المدعوم بالذكاء الاصطناعي',
      description:
        'يجمع PayMyDine الحجوزات والطلبات والمطبخ والمدفوعات وإدارة علاقات الضيوف والتحليلات والقرارات المدعومة بالذكاء الاصطناعي في منصة واحدة لإدارة المطاعم.'
    },
    '/ai': {
      title:
        'الذكاء الاصطناعي لعمليات المطاعم والتحليلات',
      description:
        'استخدم الإحاطات والتنبيهات والمقارنات والتوقعات والتحقيق المرتبط بالمصدر لفهم الإيرادات والضيوف والطاولات والربحية.'
    },
    '/company': {
      title:
        'عن PayMyDine',
      description:
        'تعرّف على كيفية تطوير PayMyDine لمنصة مرنة لعمليات المطاعم والخدمة والمدفوعات ونمو الضيوف والتحليلات والقرارات المدعومة بالذكاء الاصطناعي.'
    },
    '/contact': {
      title:
        'احجز عرضًا توضيحيًا لبرنامج إدارة المطاعم',
      description:
        'احجز عرضًا توضيحيًا من PayMyDine وحدد أدوار المطعم وتخطيط الصالة والطلبات والمطبخ والمدفوعات والتكاملات والتحليلات واحتياجات الذكاء الاصطناعي.'
    },
    '/how-it-works': {
      title:
        'كيف يعمل PayMyDine',
      description:
        'اكتشف كيف ترتبط إجراءات الضيوف وسياق المطعم ومسارات العمل حسب الدور وحالة المطبخ والمدفوعات والتقارير ومساعدة الذكاء الاصطناعي.'
    },
    '/implementation': {
      title:
        'تنفيذ برنامج المطاعم وتهيئته',
      description:
        'خطط لتنفيذ PayMyDine وفق أدوار المطعم وفروعه وتخطيط الصالة وقائمة الطعام والمدفوعات والتكاملات والصلاحيات والبيانات ومسار العمل.'
    },
    '/integrations': {
      title:
        'تكاملات نقاط البيع والمدفوعات والمحاسبة للمطاعم',
      description:
        'اربط PayMyDine بأنظمة نقاط البيع والمحاسبة والتوصيل والمدفوعات مع دعم التقارير متعددة الفروع والقوائم وسياق المخزون.'
    },
    '/platform': {
      title:
        'منصة إدارة المطاعم',
      description:
        'استكشف تسعة مجالات مترابطة في PayMyDine للعمليات والحجوزات والمطبخ والمدفوعات والتحليلات والفرق والضيوف والتكاملات.'
    },
    '/pricing': {
      title:
        'أسعار وخطط برنامج إدارة المطاعم',
      description:
        'خطط PayMyDine لإدارة المطاعم: Essential بسعر 990 ليرة، وProfessional بسعر 1,990 ليرة، وAI Premium بسعر 3,990 ليرة شهريًا. قارن الميزات واختر الخطة.'
    },
    '/resources': {
      title:
        'أدلة وموارد عمليات المطاعم',
      description:
        'اقرأ أدلة عملية حول تنفيذ المنصة ومسارات العمل حسب الدور والتحقيق المدعوم بالذكاء الاصطناعي ورحلة الضيف والعمليات المترابطة.'
    },
    '/restaurant-types': {
      title:
        'برنامج إدارة يناسب مختلف أنواع المطاعم',
      description:
        'هيئ PayMyDine وفق نموذج الخدمة وتخطيط الصالة وقنوات الطلب ورحلة الضيف وأدوار الفريق والمدفوعات واحتياجات التقارير.'
    },
    '/security': {
      title:
        'أمن بيانات المطاعم والتحكم في الوصول',
      description:
        'راجع نهج PayMyDine لصلاحيات الأدوار والوصول إلى البيانات والتكاملات ومسؤوليات الاستضافة وقابلية التدقيق واستمرارية التشغيل.'
    },
    '/solutions': {
      title:
        'حلول برمجية لإدارة المطاعم',
      description:
        'استكشف حلول PayMyDine للعمليات والحجوزات والطلبات والمطبخ والمدفوعات والتحليلات وإدارة الفريق ونمو علاقات الضيوف.'
    },
    '/support': {
      title:
        'دعم PayMyDine',
      description:
        'احصل على المساعدة في تهيئة PayMyDine وإعداد المطعم ومسارات العمل والتكاملات والصلاحيات وأسئلة البيانات والدعم المستمر للمنصة.'
    }
  }
};

function safeLocale(locale) {
  return SEO_LOCALES.includes(locale)
    ? locale
    : 'en';
}

export function normalisePath(path) {
  if (!path || path === '/') {
    return '/';
  }

  const clean =
    `/${String(path)}`
      .replace(/\/+/g, '/')
      .replace(/\/$/, '');

  return clean || '/';
}

export function localisedPath(
  locale,
  path
) {
  const safe =
    safeLocale(locale);

  const clean =
    normalisePath(path);

  if (safe === 'en') {
    return clean;
  }

  return (
    `/${safe}` +
    (clean === '/' ? '' : clean)
  );
}

export function absoluteUrl(path) {
  const clean =
    normalisePath(path);

  return (
    SITE_URL +
    (clean === '/' ? '/' : clean)
  );
}

export function languageAlternates(
  path
) {
  const clean =
    normalisePath(path);

  return {
    en:
      absoluteUrl(
        localisedPath('en', clean)
      ),
    tr:
      'https://www.paymydine.com.tr' +
      (clean === '/' ? '' : clean),
    de:
      absoluteUrl(
        localisedPath('de', clean)
      ),
    ar:
      absoluteUrl(
        localisedPath('ar', clean)
      ),
    'x-default':
      absoluteUrl(
        localisedPath('en', clean)
      )
  };
}

function humanisePath(path) {
  const last =
    normalisePath(path)
      .split('/')
      .filter(Boolean)
      .pop();

  if (!last) {
    return 'Restaurant Management Platform';
  }

  return last
    .split('-')
    .map(
      (part) =>
        part.charAt(0).toUpperCase() +
        part.slice(1)
    )
    .join(' ');
}

export function getSeoCopy(
  locale,
  path
) {
  const safe =
    safeLocale(locale);

  const clean =
    normalisePath(path);

  const exact =
    COPY[safe][clean];

  if (exact) {
    return exact;
  }

  if (
    clean.startsWith('/solutions/')
  ) {
    return COPY[safe]['/solutions'];
  }

  if (
    clean.startsWith('/resources/')
  ) {
    return COPY[safe]['/resources'];
  }

  return {
    title:
      humanisePath(clean),
    description:
      COPY[safe]['/'].description
  };
}

function titleText(value) {
  if (typeof value === 'string') {
    return value;
  }

  return '';
}

function brandedTitle(value) {
  const title =
    titleText(value).trim() ||
    'Restaurant Management Platform';

  return /paymydine/i.test(title)
    ? title
    : `${title} | PayMyDine`;
}

const OG_IMAGE_ALT = {
  en: 'PayMyDine — AI-Powered Restaurant Management',
  tr: 'PayMyDine — Yapay Zeka Destekli Restoran Yönetimi',
  de: 'PayMyDine — KI-gestütztes Restaurantmanagement',
  ar: 'PayMyDine — منصة إدارة المطاعم بالذكاء الاصطناعي'
};

const DESCRIPTION_TAILS = {
  en: {
    solution:
      ' Explore this PayMyDine module for connected restaurant operations.',
    resource:
      ' Read the practical PayMyDine guide for restaurant teams.',
    generic:
      ' PayMyDine connects restaurant operations, ordering, kitchen, payments and guest growth.'
  },
  de: {
    solution:
      ' Erfahren Sie, wie dieses PayMyDine-Modul Ihren Restaurantbetrieb verbindet.',
    resource:
      ' Lesen Sie den praktischen PayMyDine-Leitfaden für Restaurants.',
    generic:
      ' PayMyDine verbindet Restaurantbetrieb, Bestellungen, Küche, Zahlungen und Gästewachstum.'
  },
  tr: {
    solution:
      ' Bu PayMyDine modülünün restoran operasyonlarınızı nasıl bağladığını görün.',
    resource:
      ' Restoran ekipleri için pratik PayMyDine rehberini okuyun.',
    generic:
      ' PayMyDine restoran operasyonlarını, siparişleri, mutfağı, ödemeleri ve misafir büyümesini birleştirir.'
  },
  ar: {
    solution:
      ' اكتشف كيف يربط هذا الجزء من PayMyDine عمليات مطعمك.',
    resource:
      ' اقرأ دليل PayMyDine العملي لفرق المطاعم.',
    generic:
      ' يربط PayMyDine عمليات المطعم والطلبات والمطبخ والمدفوعات ونمو الضيوف.'
  }
};

function normaliseDescriptionText(value) {
  return String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
}

function trimDescription(value, max = 160) {
  const text =
    normaliseDescriptionText(value);

  if (text.length <= max) {
    return text;
  }

  const cut =
    text.slice(0, max - 1).trim();

  const sentenceEnd = Math.max(
    cut.lastIndexOf('. '),
    cut.lastIndexOf('! '),
    cut.lastIndexOf('? '),
    cut.lastIndexOf('۔ ')
  );

  if (sentenceEnd >= 90) {
    return cut.slice(0, sentenceEnd + 1).trim();
  }

  const lastSpace =
    cut.lastIndexOf(' ');

  const base = (
    lastSpace > 80
      ? cut.slice(0, lastSpace)
      : cut
  ).replace(/[\s,;:\-–—]+$/g, '');

  return `${base}…`;
}

function fitDescription(locale, path, value) {
  const safe = safeLocale(locale);
  const clean = normalisePath(path);

  let text =
    normaliseDescriptionText(value);

  if (!text) {
    return COPY[safe]['/'].description;
  }

  const tails =
    DESCRIPTION_TAILS[safe] ||
    DESCRIPTION_TAILS.en;

  if (text.length < 100) {
    const tail =
      clean.startsWith('/solutions/')
        ? tails.solution
        : clean.startsWith('/resources/')
          ? tails.resource
          : tails.generic;

    const candidate = `${text}${tail}`;

    if (candidate.length <= 160) {
      text = candidate;
    }
  }

  return trimDescription(text, 160);
}

function commonMetadata(
  locale,
  path,
  title,
  description,
  options = {}
) {
  const safe =
    safeLocale(locale);

  const clean =
    normalisePath(path);

  const canonical =
    absoluteUrl(
      localisedPath(
        safe,
        clean
      )
    );

  const alternates =
    languageAlternates(clean);

  const branded =
    brandedTitle(title);

  const socialImage =
    absoluteUrl(
      '/site-assets/custom/seo/paymydine-social-share.png'
    );

  const otherLocales =
    SEO_LOCALES
      .filter(
        (item) =>
          item !== safe
      )
      .map(
        (item) =>
          OPEN_GRAPH_LOCALES[item]
      );

  const articleFields =
    options.ogType === 'article'
      ? {
          publishedTime:
            options.publishedTime,
          modifiedTime:
            options.modifiedTime,
          section:
            options.section,
          authors:
            options.authors
        }
      : {};

  const openGraph = {
    title: branded,
    description,
    url: canonical,
    siteName: 'PayMyDine',
    locale:
      OPEN_GRAPH_LOCALES[safe],
    alternateLocale:
      otherLocales,
    type:
      options.ogType || 'website',
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt:
          OG_IMAGE_ALT[safe] ||
          OG_IMAGE_ALT.en
      }
    ],
    ...articleFields
  };

  if (articleFields.publishedTime === undefined) {
    delete openGraph.publishedTime;
  }
  if (articleFields.modifiedTime === undefined) {
    delete openGraph.modifiedTime;
  }
  if (articleFields.section === undefined) {
    delete openGraph.section;
  }
  if (articleFields.authors === undefined) {
    delete openGraph.authors;
  }

  return {
    metadataBase:
      new URL(SITE_URL),

    applicationName:
      'PayMyDine',

    description,

    authors: [
      {
        name: 'PayMyDine',
        url: SITE_URL
      }
    ],

    creator:
      'PayMyDine',

    publisher:
      'PayMyDine',

    category:
      safe === 'de'
        ? 'Restauranttechnologie'
        : safe === 'tr'
          ? 'Restoran teknolojisi'
          : 'Restaurant technology',

    referrer:
      'origin-when-cross-origin',

    formatDetection: {
      email: false,
      address: false,
      telephone: false
    },

    alternates: {
      canonical,
      languages: alternates
    },

    openGraph,

    twitter: {
      card: 'summary_large_image',
      title: branded,
      description,
      images: [socialImage]
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },

    icons: {
      icon: [
        {
          url: '/icon.svg',
          type: 'image/svg+xml'
        }
      ],
      shortcut: '/icon.svg',
      apple: [
        {
          url: '/apple-touch-icon.png',
          sizes: '180x180',
          type: 'image/png'
        }
      ]
    },

    manifest:
      '/manifest.webmanifest',

    other: {
      'content-language':
        HTML_LANGUAGES[safe]
    }
  };
}

export function siteRootMetadata(
  locale,
  overrides = {}
) {
  const safe =
    safeLocale(locale);

  const fallback =
    getSeoCopy(safe, '/');

  const title =
    overrides.title ||
    fallback.title;

  const rawDescription =
    overrides.description ||
    fallback.description;

  const description =
    fitDescription(safe, '/', rawDescription);

  const metadata =
    commonMetadata(
      safe,
      '/',
      title,
      description,
      overrides
    );

  return {
    ...metadata,

    title: {
      default:
        brandedTitle(title),
      template:
        '%s | PayMyDine'
    }
  };
}

export function metadataForRoute(
  locale,
  path,
  overrides = {}
) {
  const safe =
    safeLocale(locale);

  const clean =
    normalisePath(path);

  const fallback =
    getSeoCopy(
      safe,
      clean
    );

  const title =
    TITLE_OVERRIDES[safe]?.[clean] ||
    overrides.title ||
    fallback.title;

  const rawDescription =
    overrides.description ||
    fallback.description;

  const description =
    fitDescription(
      safe,
      clean,
      rawDescription
    );

  const metadata =
    commonMetadata(
      safe,
      clean,
      title,
      description,
      overrides
    );

  return {
    ...metadata,

    title: {
      absolute:
        brandedTitle(title)
    }
  };
}
