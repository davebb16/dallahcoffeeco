import type { ReactNode } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import { Fact } from '@/components/Fill'
import { PageHero } from '@/components/PageHero'
import { PhotoSlot } from '@/components/PhotoSlot'
import { ReviewCard, VenueStrip } from '@/components/Proof'
import { QuoteButton } from '@/components/CtaButtons'
import { Kicker } from '@/components/Section'
import { cityByName, cityFaqs, getCity, type City } from '@/lib/locations'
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
        title: `${city.name} Coffee Cart Catering | Dallah Coffee Co.`,
        description: `Coffee cart catering in ${city.name}, ${city.state}: a staffed espresso bar for weddings, offices and parties near Kansas City. From ${startingPriceLabel}.`,
        path,
      },
      [faqSchema(cityFaqs(city)), breadcrumbSchema(city, path), serviceSchema(city, path)],
    )
  },
  component: CityPage,
})

const events = [
  { hash: 'weddings', title: 'Weddings', text: 'Cocktail hour, the reception or a late round before the last dance.' },
  { hash: 'corporate', title: 'Corporate', text: 'Staff appreciation, meetings, conferences and holiday parties.' },
  { hash: 'brand-activations', title: 'Brand activations', text: 'Your logo on the cart, the cups and the foam itself.' },
  { hash: 'private-events', title: 'Private & community', text: 'Birthdays, graduations, showers, church and school events.' },
] as const

function CityPage() {
  const city = Route.useLoaderData()
  const faqs = cityFaqs(city)

  return (
    <>
      <PageHero
        num="01"
        kicker={`${city.name}, ${city.state}`}
        title={`${city.name} Coffee Cart Catering`}
        quoteLabel={`Get a ${city.name} quote`}
        breadcrumb={<Breadcrumb city={city} />}
        aside={<PhotoSlot arch tone="dark" shot={`your cart at an event in ${city.name}`} className="aspect-[4/5] w-full" />}
      >
        <p>
          A staffed espresso bar for weddings, offices and parties in {city.name}. We bring the cart,
          the baristas and everything in the cups. You get a quote within one hour.
        </p>
      </PageHero>

      {/* LOCAL */}
      <section aria-labelledby="local-heading" className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Kicker num="02" className="mb-6 text-espresso">Around town</Kicker>
            <h2 id="local-heading" className="mb-8 text-4xl md:text-5xl">Pouring in {city.name}</h2>
            <div className="prose-copy text-lg">
              <p>
                {city.name} sits in {city.county}, {city.stateName}, inside the Kansas City metro we
                serve on both sides of the state line.
              </p>
              <p>
                <Fact value={city.localNote} label={`A LINE OR TWO, IN YOUR WORDS, ABOUT EVENTS YOU'VE POURED IN ${city.name.toUpperCase()}`} />
              </p>
            </div>
            <h3 className="label mb-5 mt-12 text-espresso">{city.name} venues we’ve served</h3>
            <VenueStrip venues={city.venues} label={`${city.name.toUpperCase()} VENUE, WITH PERMISSION`} />
          </div>
          <PhotoSlot shot={`a ${city.name} venue you've served, with the cart set up`} className="aspect-[4/5] w-full self-center" />
        </div>
      </section>

      {/* EVENTS */}
      <section aria-labelledby="events-heading" className="section bg-latte-soft">
        <div className="section-container">
          <Kicker num="03" className="mb-6 text-espresso">Events</Kicker>
          <h2 id="events-heading" className="mb-14 max-w-3xl text-4xl md:text-5xl">What we pour for in {city.name}</h2>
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

      {/* PLANNING + PRICE */}
      <section aria-labelledby="plan-heading" className="section">
        <div className="section-container grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <Kicker num="04" className="mb-6 text-espresso">Planning</Kicker>
            <h2 id="plan-heading" className="mb-10 text-4xl md:text-5xl">What we need on the day</h2>
            <dl className="rule-list">
              <PlanRow term="Space"><Fact value={site.spaceNeeded} label="SPACE NEEDED" /></PlanRow>
              <PlanRow term="Power"><Fact value={site.powerNeeded} label="POWER NEEDED" /></PlanRow>
              <PlanRow term="Pace"><Fact value={site.drinksPerHour} label="N" /> drinks an hour per cart</PlanRow>
              <PlanRow term="Book ahead"><Fact value={site.leadTime} label="BOOKING LEAD TIME" /></PlanRow>
              <PlanRow term="Travel"><Fact value={site.travelPolicy} label="TRAVEL POLICY" /></PlanRow>
            </dl>
          </div>
          <div className="flex flex-col gap-12">
            <div>
              <Kicker num="05" className="mb-6 text-espresso">Price</Kicker>
              <p className="display text-6xl md:text-7xl">From {startingPriceLabel}</p>
              <p className="mt-5 max-w-md text-lg text-mocha">
                Baristas, setup, cleanup, cups and every ingredient included.{' '}
                <Fact value={site.priceFactors} label="WHAT RAISES THE PRICE" />
              </p>
              <QuoteButton className="mt-7">Price my {city.name} event</QuoteButton>
            </div>
            <ReviewCard review={city.review} placeholderEvent={`EVENT IN ${city.name.toUpperCase()}`} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="section bg-latte-soft">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div>
            <Kicker num="06" className="mb-6 text-espresso">Questions</Kicker>
            <h2 id="faq-heading" className="text-4xl md:text-5xl">Booking in {city.name}</h2>
            <Link to="/faq" className="label mt-8 inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
              All questions <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* NEARBY */}
      <section aria-labelledby="nearby-heading" className="section">
        <div className="section-container">
          <Kicker num="07" className="mb-6 text-espresso">Nearby</Kicker>
          <h2 id="nearby-heading" className="mb-10 text-4xl md:text-5xl">Also close to {city.name}</h2>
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
          <Link to="/locations-we-serve" className="label mt-12 inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
            Every area we serve <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>

      <CtaBand title={`Let’s pour in ${city.name}.`} />
    </>
  )
}

function Breadcrumb({ city }: { city: City }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="label flex flex-wrap items-center gap-2 text-[0.72rem]">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li aria-hidden>/</li>
        <li><Link to="/locations-we-serve" className="hover:underline">Areas we serve</Link></li>
        <li aria-hidden>/</li>
        <li aria-current="page">{city.name}</li>
      </ol>
    </nav>
  )
}

function PlanRow({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <dt className="label pt-1 text-espresso">{term}</dt>
      <dd className="text-lg">{children}</dd>
    </div>
  )
}

function breadcrumbSchema(city: City, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
      { '@type': 'ListItem', position: 2, name: 'Areas we serve', item: `${site.url}/locations-we-serve` },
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
