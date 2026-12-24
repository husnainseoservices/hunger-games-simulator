import type { Metadata } from 'next';

/** Per-page metadata with matching OpenGraph/Twitter so shared links show
 *  the page's own title/description instead of the homepage's. */
export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | Hunger Games Simulator`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'Hunger Games Simulator',
      title: fullTitle,
      description,
      url: path,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/og-image.jpg'],
    },
  };
}

/** WebApplication schema for tool pages. */
export function toolSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: `https://hungergamessimulators.com${path}`,
    applicationCategory: 'GameApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `https://hungergamessimulators.com${it.path}`,
    })),
  };
}
