import { getSiteUrl, SITE_NAME, TIKTOK_URL, WHATSAPP_DISPLAY_PHONE } from '@/lib/constants';
import type { CakeResponse } from '@/types/catalog';

export function buildBakeryJsonLd(cakes: CakeResponse[]): Record<string, unknown> {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    name: SITE_NAME,
    description:
      'Pastelería artesanal en Ventanilla especializada en tortas y cupcakes personalizados a pedido para Ventanilla, Mi Perú, Puente Piedra y Callao, Perú.',
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/opengraph-image`,
    telephone: WHATSAPP_DISPLAY_PHONE,
    priceRange: '$$',
    servesCuisine: 'Pastelería y repostería personalizada',
    sameAs: [TIKTOK_URL],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ventanilla',
      addressRegion: 'Callao',
      addressCountry: 'PE',
    },
    areaServed: [
      { '@type': 'City', name: 'Ventanilla' },
      { '@type': 'City', name: 'Mi Perú' },
      { '@type': 'City', name: 'Puente Piedra' },
      { '@type': 'City', name: 'Callao' },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: WHATSAPP_DISPLAY_PHONE,
      contactType: 'customer service',
      availableLanguage: ['Spanish'],
    },
    ...(cakes.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Catálogo de tortas y cupcakes personalizados',
            itemListElement: cakes.map((cake, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              item: {
                '@type': 'Product',
                name: cake.name,
                image: cake.imageUrl,
                brand: { '@type': 'Brand', name: SITE_NAME },
              },
            })),
          },
        }
      : {}),
  };
}
