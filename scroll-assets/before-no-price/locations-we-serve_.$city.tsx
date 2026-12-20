import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import { PageHero } from '@/components/PageHero'
import { photos } from '@/lib/photos'
import { cityTones } from '@/lib/tones'
import { ReviewCard, VenueStrip } from '@/components/Proof'
import { QuoteButton } from '@/components/CtaButtons'
import { cities, cityFaqs, getCity, type City } from '@/lib/locations'
import { faqSchema, seo } from '@/lib/seo'
import { site } from '@/lib/site'

export const Route = createFileRoute('/locations-we-serve_/$city')({
  loader: ({ params }) => {
    const city = getCity(params.city)
    if (!city) throw notFound()
    return city
  },
  head: ({ loaderData: city }) => {
    if (!city) return {}
    const path = `/locations-we-serve/${city.slug}`
    return seo(
      {
        title: cityTitle(city),
        description: cityDescription(city),
        path,
      },
      [faqSchema(cityFaqs(city)), breadcrumbSchema(city, path), serviceSchema(city, path)],
    )
  },
  component: CityPage,
})

/** The city heroes cycle through every hero colour (client: centred and varied, so they feel different). */

/** Under 60 characters for every city name (Google truncates longer titles). */
function cityTitle(city: City) {
  const full = `${city.name}, ${city.state} Coffee Cart Catering | Dallah Coffee Co.`
  return full.length <= 60 ? full : `${city.name}, ${city.state} Coffee Cart Catering | Dallah`
}

/** Meta description, keyword-packed (docs/seo-keywords.md) and kept under 155 characters for every city name. */
function cityDescription(city: City) {
  const full = `Coffee cart catering in ${city.name}, ${city.state}: a mobile espresso bar and coffee bar rental for corporate events, weddings and parties. Quotes within one hour.`
  return full.length <= 155
    ? full
    : `Coffee cart catering in ${city.name}, ${city.state}: a mobile espresso bar for corporate events, weddings and parties. Quotes within one hour.`
}

/** The event types, each line naming the city (keyword research, Dec 20). Corporate first (client, Dec 20). */
const events = (city: string) =>
  [
    {
      to: '/services/corporate-events',
      title: 'Corporate',
      text: `Corporate coffee catering for ${city} company meetings, conferences, employee appreciation and holiday parties.`,
    },
    {
      to: '/services/corporate-events',
      hash: 'brand-activations',
      title: 'Brand activations',
      text: 'Custom cart branding, branded cups and logos printed on the latte foam.',
    },
    {
      to: '/services/weddings',
      title: 'Weddings',
      text: `A wedding coffee bar for receptions, bridal showers, rehearsal dinners and engagement parties in ${city}.`,
    },
    {
      to: '/services/private-events',
      title: 'Private & community',
      text: `A party coffee cart for birthdays, graduations, baby showers, school events and religious gatherings in ${city}.`,
    },
  ] as const

function CityPage() {
  const city = Route.useLoaderData()
  const faqs = cityFaqs(city)
  const tone = cityTones[cities.indexOf(city) % cityTones.length]

  return (
    <>
      <PageHero
        kicker="Locations"
        tone={tone}
        photo={photos.drinkRender}
        title={`${city.name}, ${city.stateName} Coffee Cart Catering`}
        quoteLabel={`Get a ${city.name} quote`}
        breadcrumb={<Breadcrumb city={city} />}
      >
        <p>
          Coffee cart catering, a mobile espresso bar and coffee bar rental for corporate events, weddings and private
          parties in {city.name}, {city.stateName}. Send us your event details and get a quote within one hour.
        </p>
      </PageHero>

      {/* LOCAL */}
      <section aria-labelledby="local-heading" className="section">
        <div className="section-container">
          <div className="max-w-3xl">
            <h2 id="local-heading" className="mb-8 text-4xl md:text-5xl">
              Coffee catering in {city.name}, {city.stateName}
            </h2>
            <div className="prose-copy text-lg">
              <p>
                Looking for a coffee cart rental or espresso bar catering in {city.name}? {city.name} sits in{' '}
                {city.county}, {city.stateName}, inside the Kansas City metro we serve on both sides of the state line.
              </p>
              {city.localNote && <p>{city.localNote}</p>}
            </div>
            {city.venues.length > 0 && (
              <>
                <h3 className="label mb-5 mt-12 text-espresso">{city.name} venues we’ve served</h3>
                <VenueStrip venues={city.venues} />
              </>
            )}
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section aria-labelledby="events-heading" className="section bg-latte-soft">
        <div className="section-container">
          <h2 id="events-heading" className="mb-14 max-w-3xl text-4xl md:text-5xl">
            A mobile coffee bar for {city.name} events
          </h2>
          <ul className="border-t border-espresso/25">
            {events(city.name).map((event) => (
              <li key={event.title} className="border-b border-espresso/25">
                <Link
                  to={event.to}
                  hash={'hash' in event ? event.hash : undefined}
                  className="group grid items-baseline gap-2 py-7 transition-colors hover:text-amber-ink md:grid-cols-[1fr_1.2fr_auto] md:gap-8"
                >
                  <span className="font-display text-3xl uppercase md:text-4xl">{event.title}</span>
                  <span className="text-mocha group-hover:text-amber-ink">{event.text}</span>
                  <ArrowUpRight aria-hidden className="hidden size-6 md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRICE: the old site's starting price and quote response time. (The "what we need on the day" list was
          removed: space, power, pace, lead time and travel are not confirmed yet.) */}
      <section aria-labelledby="plan-heading" className="section">
        <div className="section-container grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-24">
          <div>
            <h2 id="plan-heading" className="label mb-4 text-mocha">
              {city.name} coffee cart pricing
            </h2>
            {/* No price (client, Dec 20, "option A"; backup scroll-assets/before-price-option-a/). */}
            <p className="display text-[clamp(1.6rem,7.6vw,3rem)] sm:text-6xl">Custom quotes within one hour</p>
          </div>
          <div>
            <p className="max-w-md text-lg text-mocha">
              Send us your {city.name} event details for a custom coffee cart rental quote. We reply within one hour,
              seven days a week.
            </p>
            <QuoteButton className="mt-7">Price my {city.name} event</QuoteButton>
            {city.review && <ReviewCard review={city.review} className="mt-12" />}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="section bg-latte-soft">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div>
            <h2 id="faq-heading" className="text-4xl md:text-5xl">
              {city.name} coffee cart FAQ
            </h2>
            <Link
              to="/faq"
              className="label mt-8 inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink"
            >
              All questions <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <CtaBand tone={tone} title={`Bring Dallah to your ${city.name} event.`} />
    </>
  )
}

function Breadcrumb({ city }: { city: City }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="label flex flex-wrap items-center gap-2 text-[0.72rem]">
        <li>
          <Link to="/" className="hover:underline">
            Home
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li>
          <Link to="/locations-we-serve" className="hover:underline">
            Locations
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page">{city.name}</li>
      </ol>
    </nav>
  )
}

function breadcrumbSchema(city: City, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: `${site.url}/locations-we-serve` },
      { '@type': 'ListItem', position: 3, name: city.name, item: `${site.url}${path}` },
    ],
  }
}

function serviceSchema(city: City, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${city.name}, ${city.state} Coffee Cart Catering`,
    serviceType: 'Coffee cart catering',
    url: `${site.url}${path}`,
    provider: { '@id': `${site.url}/#business` },
    areaServed: { '@type': 'City', name: `${city.name}, ${city.state}` },
    offers: {
      '@type': 'Offer',
      priceSpecification: { '@type': 'PriceSpecification', minPrice: site.startingPrice, priceCurrency: 'USD' },
    },
  }
}
