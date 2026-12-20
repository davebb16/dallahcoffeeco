import { faqSchema } from '@/lib/seo'
import { serviceFaqs, type Service } from '@/lib/services'
import { serviceAreas, site } from '@/lib/site'

/** JSON-LD for a service page (keyword research, Dec 20): the Service (type, Kansas City metro cities served, starting
 *  price), its breadcrumb and its FAQ. */
export function serviceSchemas(service: Service) {
  const url = `${site.url}${service.path}`
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.h1,
      serviceType: service.serviceType,
      description: service.seoDescription,
      url,
      provider: { '@id': `${site.url}/#business` },
      areaServed: [
        ...serviceAreas.missouri.map((c) => ({ '@type': 'City', name: `${c}, MO` })),
        ...serviceAreas.kansas.map((c) => ({ '@type': 'City', name: `${c}, KS` })),
      ],
      offers: {
        '@type': 'Offer',
        priceSpecification: { '@type': 'PriceSpecification', minPrice: site.startingPrice, priceCurrency: 'USD' },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${site.url}/services` },
        { '@type': 'ListItem', position: 3, name: service.name, item: url },
      ],
    },
    faqSchema(serviceFaqs(service)),
  ]
}
