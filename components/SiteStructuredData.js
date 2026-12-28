import {
  SITE_URL,
  absoluteUrl,
  localisedPath
} from '@/lib/seo';

const COPY = {
  en: {
    language: 'en',
    description:
      'AI-powered restaurant operations platform connecting reservations, ordering, kitchen, payments, guest CRM, analytics and integrations.'
  },
  tr: {
    language: 'tr',
    description:
      'Rezervasyon, sipariş, mutfak, ödeme, Müşteri İlişkileri Yönetimi, analiz ve entegrasyonları birleştiren Yapay Zeka destekli restoran operasyon platformu.'
  },
  de: {
    language: 'de-DE',
    description:
      'KI-gestützte Restaurant-Betriebsplattform, die Reservierungen, Bestellungen, Küche, Zahlungen, Gäste-CRM, Analysen und Integrationen miteinander verbindet.'
  },
  ar: {
    language: 'ar-OM',
    description:
      'منصة مدعومة بالذكاء الاصطناعي تربط الحجوزات والطلبات والمطبخ والمدفوعات وإدارة علاقات الضيوف والتحليلات والتكاملات.'
  }
};

export default function SiteStructuredData({
  locale = 'en'
}) {
  const safe =
    Object.prototype.hasOwnProperty.call(
      COPY,
      locale
    )
      ? locale
      : 'en';

  const copy =
    COPY[safe];

  const homeUrl =
    absoluteUrl(
      localisedPath(
        safe,
        '/'
      )
    );

  const pricingUrl =
    absoluteUrl(
      localisedPath(safe, '/pricing')
    );

  const graph = {
    '@context':
      'https://schema.org',

    '@graph': [
      {
        '@type':
          'Organization',

        '@id':
          `${SITE_URL}/#organization`,

        name:
          'PayMyDine',

        alternateName:
          'Pay My Dine',

        url:
          SITE_URL,

        logo: {
          '@type':
            'ImageObject',

          url:
            `${SITE_URL}/site-assets/custom/seo/paymydine-logo-512.png`,

          width: 512,
          height: 512
        },

        image: {
          '@type':
            'ImageObject',

          url:
            `${SITE_URL}/site-assets/custom/seo/paymydine-social-share.png`,

          width: 1200,
          height: 630
        },

        description:
          copy.description,

        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+496940807080',
            contactType: 'customer service',
            areaServed: ['DE', 'TR'],
            availableLanguage: ['English', 'German', 'Turkish', 'Arabic']
          },
          {
            '@type': 'ContactPoint',
            telephone: '+496994177449',
            contactType: 'customer service',
            areaServed: ['DE', 'TR'],
            availableLanguage: ['English', 'German', 'Turkish', 'Arabic']
          }
        ]
      },

      {
        '@type':
          'WebSite',

        '@id':
          `${homeUrl}#website`,

        url:
          homeUrl,

        name:
          'PayMyDine',

        alternateName:
          'Pay My Dine',

        description:
          copy.description,

        inLanguage:
          copy.language,

        publisher: {
          '@id':
            `${SITE_URL}/#organization`
        }
      },

      {
        '@type':
          'SoftwareApplication',

        '@id':
          `${SITE_URL}/#software`,

        name:
          'PayMyDine',

        applicationCategory:
          'BusinessApplication',

        applicationSubCategory:
          'Restaurant Management Software',

        operatingSystem:
          'Web, Android, iOS',

        url:
          pricingUrl,

        description:
          copy.description,

        inLanguage:
          copy.language,

        publisher: {
          '@id':
            `${SITE_URL}/#organization`
        },

        provider: {
          '@id':
            `${SITE_URL}/#organization`
        }
      }
    ]
  };

  const json =
    JSON.stringify(graph)
      .replace(
        /</g,
        '\\u003c'
      );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: json
      }}
    />
  );
}
