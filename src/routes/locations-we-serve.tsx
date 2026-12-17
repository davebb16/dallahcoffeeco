import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { citySlug } from '@/lib/locations'
import { CtaBand } from '@/components/CtaBand'
import { Fact } from '@/components/Fill'
import { PageHero } from '@/components/PageHero'
import { PhotoSlot } from '@/components/PhotoSlot'
import { VenueStrip } from '@/components/Proof'
import { Kicker } from '@/components/Section'
import { seo } from '@/lib/seo'
import { serviceAreas, site, venuesServed } from '@/lib/site'

export const Route = createFileRoute('/locations-we-serve')({
  head: () =>
    seo({
      title: 'Coffee Cart Service Areas Kansas City MO & KS | Dallah',
      description:
        "Mobile coffee cart catering across Kansas City, MO and KS: Overland Park, Olathe, Lee's Summit, Leawood, Liberty and more. Quotes within one hour.",
      path: '/locations-we-serve',
    }),
  component: LocationsPage,
})

function LocationsPage() {
  return (
    <>
      <PageHero num="01" kicker="Areas we serve" title="Coffee Cart Catering Across the Kansas City Metro">
        <p>
          We bring the espresso bar to events on both sides of the state line. If you’re in or near
          Kansas City, we’d like to hear about your event.
        </p>
      </PageHero>

      <section aria-labelledby="cities-heading" className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
          <div>
            <Kicker num="02" className="mb-6 text-espresso">Cities</Kicker>
            <h2 id="cities-heading" className="mb-12 text-4xl md:text-5xl">Where we serve</h2>
            <div className="grid gap-12 sm:grid-cols-2">
              <StateList id="missouri" state="Missouri" cities={serviceAreas.missouri} />
              <StateList id="kansas" state="Kansas" cities={serviceAreas.kansas} />
            </div>
          </div>
          <PhotoSlot shot="map of the Kansas City metro with our service area marked" className="aspect-square w-full self-center" />
        </div>
      </section>

      <section aria-labelledby="travel-heading" className="section bg-latte-soft">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div>
            <Kicker num="03" className="mb-6 text-espresso">Travel</Kicker>
            <h2 id="travel-heading" className="text-4xl md:text-5xl">Outside these areas?</h2>
          </div>
          <div className="space-y-4 self-end text-lg">
            <p>We travel beyond the Kansas City metro on request. Tell us where your event is when you ask for a quote.</p>
            <p><Fact value={site.travelPolicy} label="TRAVEL POLICY, e.g. travel fee beyond the metro" /></p>
          </div>
        </div>
      </section>

      <section aria-labelledby="venues-heading" className="section">
        <div className="section-container">
          <Kicker num="04" className="mb-6 text-espresso">Venues</Kicker>
          <h2 id="venues-heading" className="mb-12 text-4xl md:text-5xl">Kansas City venues we’ve served</h2>
          <VenueStrip venues={venuesServed} />
        </div>
      </section>

      <CtaBand title="Planning something in Kansas City?" />
    </>
  )
}

function StateList({ id, state, cities }: { id: string; state: string; cities: readonly string[] }) {
  return (
    <div id={id}>
      <h3 className="label mb-4">{state}</h3>
      <ul className="rule-list font-display text-2xl">
        {cities.map((c) => (
          <li key={c}>
            <Link
              to="/locations-we-serve/$city"
              params={{ city: citySlug(c) }}
              className="group flex items-center justify-between gap-4 transition-colors hover:text-amber-ink"
            >
              {c}
              <ArrowUpRight aria-hidden className="size-5 opacity-40 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
