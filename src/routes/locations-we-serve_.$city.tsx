import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import { PageHero } from '@/components/PageHero'
import { photos } from '@/lib/photos'
import { cityTones } from '@/lib/tones'
import { ReviewCard, VenueStrip } from '@/components/Proof'
import { QuoteButton } from '@/components/CtaButtons'
import { cities, cityByName, cityFaqs, getCity, type City } from '@/lib/locations'
import { faqSchema, seo } from '@/lib/seo'
import { site, startingPriceLabel } from '@/lib/site'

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
        title: `${city.name}, ${city.state} Coffee Cart Catering | Dallah Coffee Co.`,
        description: `Coffee cart catering in ${city.name}, ${city.state}: a mobile espresso bar for weddings, corporate and private events near Kansas City. From ${startingPriceLabel}.`,
        path,
      },
      [faqSchema(cityFaqs(city)), breadcrumbSchema(city, path), serviceSchema(city, path)],
    )
  },
  component: CityPage,
})

/** The city heroes cycle through every hero colour (client: centred and varied, so they feel different). */

const events = [
  {
    hash: 'weddings',
    title: 'Weddings',
    text: 'Wedding receptions, bridal showers, rehearsal dinners and engagement parties.',
  },
  {
    hash: 'corporate',
    title: 'Corporate',
    text: 'Company meetings, conferences, employee appreciation and holiday parties.',
  },
  {
    hash: 'brand-activations',
    title: 'Brand activations',
    text: 'Custom cart branding, branded cups and logos printed on the latte foam.',
  },
  {
    hash: 'private-events',
    title: 'Private & community',
    text: 'Birthdays, graduations, baby showers, school events and religious gatherings.',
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
        photo={photos.cupRender}
        title={`${city.name}, ${city.stateName} Coffee Cart Catering`}
        quoteLabel={`Get a ${city.name} quote`}
        breadcrumb={<Breadcrumb city={city} />}
      >
        <p>
          Coffee cart catering and a mobile espresso bar for weddings, corporate events and private parties in{' '}
          {city.name}, {city.stateName}. Packages start at {startingPriceLabel}, and you get a quote within one hour.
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
            {events.map(({ hash, title, text }) => (
              <li key={hash} className="border-b border-espresso/25">
                <Link
                  to="/services"
                  hash={hash}
                  className="group grid items-baseline gap-2 py-7 transition-colors hover:text-amber-ink md:grid-cols-[1fr_1.2fr_auto] md:gap-8"
                >
                  <span className="font-display text-3xl uppercase md:text-4xl">{title}</span>
                  <span className="text-mocha group-hover:text-amber-ink">{text}</span>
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
          <h2 id="plan-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] sm:text-6xl md:text-7xl">
            From {startingPriceLabel}
          </h2>
          <div>
            <p className="max-w-md text-lg text-mocha">
              Our coffee cart packages start at {startingPriceLabel}. Send us your {city.name} event details for a
              custom quote. We reply within one hour, Monday to Sunday.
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

      {/* NEARBY */}
      <section aria-labelledby="nearby-heading" className="section">
        <div className="section-container">
          <h2 id="nearby-heading" className="mb-10 text-4xl md:text-5xl">
            Also close to {city.name}
          </h2>
          <ul className="flex flex-wrap gap-x-10 gap-y-4">
            {city.nearby.map((name) => {
              const near = cityByName(name)
              return (
                <li key={near.slug}>
                  <Link
                    to="/locations-we-serve/$city"
                    params={{ city: near.slug }}
                    className="font-display text-3xl uppercase underline decoration-1 underline-offset-8 hover:text-amber-ink md:text-4xl"
                  >
                    {near.name}
                  </Link>
                </li>
              )
            })}
          </ul>
          <Link
            to="/locations-we-serve"
            className="label mt-12 inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink"
          >
            Every area we serve <ArrowRight aria-hidden className="size-4" />
          </Link>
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
