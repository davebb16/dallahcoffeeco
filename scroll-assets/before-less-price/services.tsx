import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowUpRight } from 'lucide-react'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { seo } from '@/lib/seo'
import { services } from '@/lib/services'
import { startingPriceLabel } from '@/lib/site'
import { photos } from '@/lib/photos'

export const Route = createFileRoute('/services')({
  head: () =>
    seo({
      title: 'Coffee Cart Services in Kansas City | Dallah Coffee Co.',
      description:
        'Mobile espresso bar and coffee cart catering for weddings, corporate events, brand activations and private events in Kansas City. Packages from $850.',
      path: '/services',
    }),
  component: ServicesPage,
})

/** /services: a BRIEF overview (client, Dec 20): the hero, the three service pages as linked rows, the closing CTA.
 *  The menu moved to the home page, brand activations to the corporate page, pricing to each service page. The single long page before the split: scroll-assets/services.tsx.before-split. */
function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        eyebrow="What we offer"
        tone="espresso"
        title="Mobile Espresso Bar & Coffee Cart Catering in Kansas City"
        photo={photos.cartVenue}
      >
        <p>
          Handcrafted espresso beverages and exceptional hospitality for weddings, corporate events, private
          celebrations and brand activations throughout Kansas City. Packages start at {startingPriceLabel}.
        </p>
      </PageHero>

      {/* BRIEF (client, Dec 20: "just links to all their subpages with a brief description, not a long page"): one
          row per service page: a small arch photo, the name, its one line. Backup scroll-assets/services.tsx.before-brief. */}
      <section aria-labelledby="services-list-heading" className="section">
        <div className="section-container">
          <h2 id="services-list-heading" className="sr-only">
            Our services
          </h2>
          <ul className="border-t border-espresso/20">
            {services.map((service) => (
              <li key={service.slug} className="border-b border-espresso/20">
                <Link
                  to={service.path}
                  className="group grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-5 py-6 transition-colors hover:text-amber-ink sm:grid-cols-[12rem_minmax(0,1fr)_auto] sm:gap-10 md:py-10 lg:grid-cols-[16rem_minmax(0,1fr)_auto] lg:gap-14"
                >
                  <Photo arch photo={service.heroPhoto} sizes="(min-width: 64rem) 16rem, (min-width: 40rem) 12rem, 7.5rem" className="aspect-[4/5] w-full" />
                  <span className="space-y-2">
                    <span className="display block text-2xl md:text-4xl lg:text-5xl">
                      {service.slug === 'corporate-events' ? 'Corporate Events & Brand Activations' : service.name}
                    </span>
                    <span className="block max-w-2xl text-mocha group-hover:text-amber-ink md:text-lg">{service.card}</span>
                  </span>
                  <ArrowUpRight aria-hidden className="hidden size-6 sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand tone="espresso" />
    </>
  )
}
