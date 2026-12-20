import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { PricingSection } from '@/components/ServiceBlocks'
import { seo } from '@/lib/seo'
import { services } from '@/lib/services'
import { startingPriceLabel } from '@/lib/site'
import { photos } from '@/lib/photos'
import { cn } from '@/lib/utils'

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

/** /services: the overview (client, Dec 20): the three service pages, then pricing. The menu moved to the home page,
 *  brand activations to the corporate page. The single long page before the split: scroll-assets/services.tsx.before-split. */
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

      {/* The three services, alternating sides: arch photo, linked title, the card line, "Perfect for" in short. */}
      {services.map((service, i) => {
        const headingId = `${service.slug}-heading`
        return (
          <section
            key={service.slug}
            aria-labelledby={headingId}
            className={cn('section', i % 2 === 1 && 'bg-latte')}
          >
            <div className="section-container grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
              <Link to={service.path} tabIndex={-1} aria-hidden className={cn('block', i % 2 === 1 && 'lg:order-2')}>
                <Photo
                  arch
                  photo={service.heroPhoto}
                  sizes="(min-width: 1024px) 28rem, 90vw"
                  className="aspect-[3/4] w-full max-w-md"
                />
              </Link>
              <div className="space-y-6">
                <h2 id={headingId} className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
                  <Link to={service.path} className="transition-colors hover:text-amber-ink">
                    {service.name}
                  </Link>
                </h2>
                <p className="max-w-xl text-lg">{service.card}</p>
                <p className="max-w-xl text-mocha">
                  Perfect for {service.perfectFor.slice(0, 4).join(', ').toLowerCase()}
                  {service.perfectFor.length > 4 ? ' and more.' : '.'}
                </p>
                <Link
                  to={service.path}
                  className="label inline-flex w-fit items-center gap-2 border-b border-espresso pb-1 transition-colors hover:text-amber-ink"
                >
                  {service.slug === 'corporate-events' ? 'Corporate events & brand activations' : service.name}{' '}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            </div>
          </section>
        )
      })}

      <PricingSection />
      <CtaBand tone="espresso" />
    </>
  )
}
