import { serviceAreas, site } from '@/lib/site'
import type { Faq } from '@/lib/faqs'

/** Where the share image lives: the deployed host (vite.config.ts) until the real domain points at this site. */
const shareOrigin: string = import.meta.env.VITE_ASSET_ORIGIN || site.url

type SeoInput = {
  /** Under 60 characters, includes the service and "Kansas City". */
  title: string
  /** Under 155 characters, includes the service and "Kansas City". */
  description: string
  path: string
  /** Keep the page out of search results (e.g. /thank-you). */
  noindex?: boolean
}

/** Route `head` helper: title, description, canonical, social tags and JSON-LD. */
export function seo({ title, description, path, noindex }: SeoInput, schemas: object[] = []) {
  const url = `${site.url}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      // Share image (iMessage, Facebook, LinkedIn, Slack, X…): 1200×630 in the home hero's look, made by
      // scroll-assets/og/make-og.sh (client, Dec 20). Shown large.
      { property: 'og:image', content: `${shareOrigin}/og-image.jpg?v=4` },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: 'Dallah Coffee Co.: Elevate your event. The espresso cart in an arch, 5.0 Google rating' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: `${shareOrigin}/og-image.jpg?v=4` },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: schemas.map(jsonLdScript),
  }
}

/** A <script type="application/ld+json"> head entry. */
export function jsonLdScript(data: object) {
  return { type: 'application/ld+json', children: JSON.stringify(data) }
}

/** Strip [PLACEHOLDER] markers so unfinished facts never reach structured data. */
export function plainText(text: string) {
  return text
    .replace(/\s*\[[^\]]+\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function localBusinessSchema() {
  const cities = [
    ...serviceAreas.missouri.map((name) => ({ name, state: 'MO' })),
    ...serviceAreas.kansas.map((name) => ({ name, state: 'KS' })),
  ]
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'FoodService'],
    '@id': `${site.url}/#business`,
    name: site.name,
    slogan: site.tagline,
    description:
      'Family-owned mobile espresso bar and coffee cart catering for corporate events, brand activations, weddings and private events in Kansas City, Missouri and Kansas.',
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${shareOrigin}/og-image.jpg`,
    email: site.email,
    ...(site.phone ? { telephone: site.phone } : {}),
    priceRange: `From $${site.startingPrice}`,
    areaServed: cities.map((c) => ({
      '@type': 'City',
      name: `${c.name}, ${c.state}`,
    })),
    sameAs: [site.social.instagram, site.social.tiktok, site.social.facebook],
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: plainText(f.a) },
    })),
  }
}
