/*
 * Site-wide SEO data: default title/description, social card, structured data.
 * The domain itself lives in astro.config.mjs (`site`) — all absolute URLs are built from it.
 * Favicon and OG image: Figma → page "Favicon & OG" (favicon-512 358:96, og-image 359:10),
 * exported to public/.
 */
import { contact } from './contact';
import { withBase } from '../utils/url';

export const site = {
  name: 'Frame Works',
  title: 'Frame Works — Photo & Video Studio in Kyiv',
  description:
    'Photo and video studio in Kyiv: product photography, event reportage and commercial video for brands. Book a shoot online.',
  locale: 'en_US',
  // matches --color-bg-deep (browser UI colour on mobile)
  themeColor: '#0e0c0a',
  ogImage: {
    src: withBase('/og-image.jpg'),
    width: 1200,
    height: 630,
    alt: 'Frame Works — photo and video studio: a woman with a film camera in a stone arch at sunset',
  },
};

/* schema.org data for search engines (LocalBusiness card) */
export const structuredData = (siteUrl: string) => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: site.name,
  description: site.description,
  url: siteUrl,
  image: new URL(site.ogImage.src, siteUrl).href,
  logo: new URL(withBase('/favicon-512.png'), siteUrl).href,
  telephone: contact.phone.href.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    streetAddress: '14 Yaroslaviv Val St',
    addressLocality: 'Kyiv',
    addressCountry: 'UA',
  },
  openingHours: 'Mo-Sa 10:00-20:00',
});
