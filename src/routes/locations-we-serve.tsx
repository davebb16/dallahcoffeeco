import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { cityByName, citySlug, type CityName } from '@/lib/locations'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { photos } from '@/lib/photos'
import { VenueStrip } from '@/components/Proof'
import { seo } from '@/lib/seo'
import { serviceAreas, venuesServed } from '@/lib/site'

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
      <PageHero
        kicker="Locations"
        eyebrow="Where we serve"
        tone="deep"
        title="Coffee Cart Catering Across the Kansas City Metro"
        photo={photos.cartHoliday}
      >
        <p>Serving Kansas City and the surrounding areas, in Missouri and Kansas.</p>
      </PageHero>

      <section aria-labelledby="cities-heading" className="section">
        <div className="section-container">
          <div className="max-w-4xl">
            <h2 id="cities-heading" className="mb-12 text-4xl md:text-5xl">
              Where we serve
            </h2>
            <div className="grid gap-12 sm:grid-cols-2">
              <StateList id="missouri" state="Missouri" cities={serviceAreas.missouri} />
              <StateList id="kansas" state="Kansas" cities={serviceAreas.kansas} />
            </div>
          </div>
        </div>
      </section>

      {venuesServed.length > 0 && (
        <section aria-labelledby="venues-heading" className="section">
          <div className="section-container">
            <h2 id="venues-heading" className="mb-12 text-4xl md:text-5xl">
              Kansas City venues we’ve served
            </h2>
            <VenueStrip venues={venuesServed} />
          </div>
        </section>
      )}

      <CtaBand tone="deep" />
    </>
  )
}

function StateList({ id, state, cities }: { id: string; state: string; cities: readonly string[] }) {
  return (
    <div id={id}>
      <h3 className="label mb-4">{state}</h3>
      <ul className="rule-list grid grid-cols-2 gap-x-6 font-display text-lg sm:grid-cols-1 sm:text-2xl [&>li:nth-last-child(2):nth-child(odd)]:border-b sm:[&>li:nth-last-child(2):nth-child(odd)]:border-b-0">
        {cities.map((c) => (
          <li key={c}>
            <Link
              to="/locations-we-serve/$city"
              params={{ city: citySlug(c) }}
              className="group flex items-center justify-between gap-4 transition-colors hover:text-amber-ink"
            >
              {/* Brief description (client, Dec 20): the city's county, from src/lib/locations.ts. */}
              <span>
                {c}
                <span className="mt-0.5 block font-sans text-sm text-mocha group-hover:text-amber-ink">
                  {cityByName(c as CityName).county}
                </span>
              </span>
              <ArrowUpRight aria-hidden className="size-5 opacity-40 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
