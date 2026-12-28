import {
  SITE_URL
} from '@/lib/seo';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/homepage2',
          '/homepage3'
        ]
      }
    ],

    sitemap:
      `${SITE_URL}/sitemap.xml`,

    host:
      new URL(SITE_URL).host
  };
}
