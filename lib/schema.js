import {
  SITE_URL,
  absoluteUrl,
  localisedPath
} from './seo';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

export function breadcrumbSchema(locale, items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localisedPath(locale, item.path))
    }))
  };
}

export function serviceSchema(locale, slug, page) {
  const url = absoluteUrl(localisedPath(locale, `/solutions/${slug}`));

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: page.eyebrow,
    description: page.intro,
    url,
    serviceType: page.eyebrow,
    provider: {
      '@id': ORGANIZATION_ID
    },
    brand: {
      '@type': 'Brand',
      name: 'PayMyDine'
    },
    mainEntityOfPage: url
  };
}

export function articleSchema(locale, slug, item) {
  const url = absoluteUrl(localisedPath(locale, `/resources/${slug}`));
  const image = absoluteUrl(item.articleImage || item.image || '/site-assets/custom/seo/paymydine-social-share.png');

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: item.title,
    description: item.intro,
    image: [image],
    articleSection: item.category,
    inLanguage:
      locale === 'de'
        ? 'de-DE'
        : locale === 'tr'
          ? 'tr'
          : locale === 'ar'
            ? 'ar-OM'
            : 'en',
    author: {
      '@type': 'Organization',
      name: 'PayMyDine',
      url: SITE_URL
    },
    publisher: {
      '@id': ORGANIZATION_ID
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url
    },
    url
  };
}
