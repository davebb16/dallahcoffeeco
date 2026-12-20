import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { seo } from '@/lib/seo'
import { addOns, menu, startingPriceLabel } from '@/lib/site'
import { photos, type Photo as PhotoData } from '@/lib/photos'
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

      {/* Sections, "Perfect for" lists, and add-ons all follow the owners' old site (dallahcoffeeco.com/services);
          intros pair its card lines with the client's event-type copy. Nothing here beyond those two sources. */}
      <ServiceSection
        id="weddings"
        title="Weddings & celebrations"
        photo={photos.cartHoliday}
        cta="Get a wedding quote"
      >
        <p className="text-lg">
          Give your guests a memorable coffee experience on your special day. Make the coffee moment one guests actually
          remember: elegant setup, handcrafted drinks, zero stress for you.
        </p>
        <PerfectFor items={['Wedding receptions', 'Bridal showers', 'Rehearsal dinners', 'Engagement parties']} />
      </ServiceSection>

      <ServiceSection
        id="corporate"
        title="Corporate events"
        photo={photos.cartIndoors}
        cta="Get a corporate quote"
        flip
        tinted
      >
        <p className="text-lg">
          Make your next company gathering something your team will look forward to. Meetings, conferences, client days
          and office activations: we bring the energy and the espresso.
        </p>
        <PerfectFor
          items={[
            'Branded corporate experiences',
            'Company meetings',
            'Conferences',
            'Employee appreciation',
            'Grand openings',
            'Networking events',
            'Trade shows',
            'Holiday parties',
          ]}
        />
      </ServiceSection>

      <ServiceSection
        id="brand-activations"
        title="Brand activations"
        photo={photos.icedDrinks}
        cta="Get a brand activation quote"
      >
        <p className="text-lg">
          Bring your brand to life with customized coffee experiences: custom-wrapped carts, branded cups and a full
          coffee experience that puts your brand front and center.
        </p>
        <PerfectFor items={['Product launches', 'Influencer events', 'Promotional campaigns', 'Pop-up experiences']} />
      </ServiceSection>

      <ServiceSection
        id="private-events"
        title="Private & community events"
        photo={photos.cartWithBarista}
        cta="Get a private event quote"
        flip
        tinted
      >
        <p className="text-lg">
          Celebrate birthdays, graduations and special moments with Dallah. A premium coffee experience for the people
          who matter most.
        </p>
        <PerfectFor
          items={[
            'Birthday celebrations',
            'Baby showers',
            'Anniversary parties',
            'Family gatherings',
            'School events',
            'Religious gatherings',
            'Fundraisers',
            'Festivals',
            'Farmers markets',
            'Community celebrations',
          ]}
        />
      </ServiceSection>

      {/* MENU (compact) + ADD-ONS, both from the owners' old site (dallahcoffeeco.com/services: "Our Menu", checked Dec
          20, and "Personalize your experience"). The menu is a COMPACT row of four short runs (client, Dec 20: back on
          /services after being removed). Backup scroll-assets/services.tsx.before-compact-menu. */}
      <section
        data-header-tone="light"
        id="menu"
        aria-labelledby="menu-heading"
        className="section bg-espresso text-cream"
      >
        <div className="section-container">
          <h2 id="menu-heading" className="text-4xl md:text-6xl">
            Our menu
          </h2>
          <p className="mt-3 text-cream/80">Handcrafted beverages made fresh for every event.</p>
          <dl className="mt-10 grid gap-x-10 gap-y-6 border-t border-cream/25 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: 'Espresso bar', items: menu.espresso },
              { title: 'Specialty drinks', items: menu.specialty },
              { title: 'Milk options', items: menu.milks },
              {
                title: 'Syrups & flavors',
                items: [...menu.syrups, ...menu.seasonalSyrups.map((f) => `${f} (seasonal)`)],
              },
            ].map((col) => (
              <div key={col.title}>
                <dt className="label mb-2 text-amber">{col.title}</dt>
                <dd className="text-cream/90">{col.items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section
        data-header-tone="light"
        id="add-ons"
        aria-labelledby="add-ons-heading"
        className="section bg-espresso pt-0 text-cream sm:pt-0 md:pt-0"
      >
        <div className="section-container">
          <h2 id="add-ons-heading" className="mb-14 text-4xl md:text-6xl">
            Personalize your experience
          </h2>
          <ul className="border-t border-cream/25">
            {addOns.map((a) => (
              <li
                key={a.name}
                className="grid gap-2 border-b border-cream/25 py-6 md:grid-cols-[1fr_1.6fr] md:items-baseline md:gap-10"
              >
                <h4 className="font-display text-2xl">{a.name}</h4>
                <p className="text-cream/80">{a.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRICING: the old site's one price fact ("Our coffee cart packages start at $850") and its quote response time. */}
      <section id="pricing" aria-labelledby="pricing-heading" className="section">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <h2 id="pricing-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-7xl">
              From <span className="italic text-espresso normal-case">{startingPriceLabel}</span>
            </h2>
          </div>
          <div className="space-y-6 self-end text-lg">
            <p>
              Our coffee cart packages start at {startingPriceLabel}. Send us your event details for a custom quote. We
              reply within one hour, seven days a week.
            </p>
            <QuoteButton>Get a custom quote</QuoteButton>
          </div>
        </div>
      </section>

      <CtaBand tone="espresso" />
    </>
  )
}

function PerfectFor({ items }: { items: string[] }) {
  return (
    <div>
      <h3 className="label mb-3">Perfect for</h3>
      <ul className="rule-list grid sm:grid-cols-2 sm:gap-x-10">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

function ServiceSection({
  id,
  title,
  photo,
  cta,
  children,
  flip = false,
  tinted = false,
}: {
  id: string
  title: string
  photo: PhotoData
  cta: string
  children: ReactNode
  flip?: boolean
  tinted?: boolean
}) {
  const headingId = `${id}-heading`
  return (
    <section id={id} aria-labelledby={headingId} className={cn('section', tinted && 'bg-latte')}>
      <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
        <div className={cn('lg:sticky lg:top-36 lg:self-start', flip && 'lg:order-2')}>
          <Photo arch photo={photo} sizes="(min-width: 1024px) 28rem, 90vw" className="aspect-[3/4] w-full max-w-md" />
        </div>
        <div className="space-y-10">
          <div className="space-y-6">
            <h2 id={headingId} className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
              {title}
            </h2>
          </div>
          {children}
          <QuoteButton>{cta}</QuoteButton>
        </div>
      </div>
    </section>
  )
}

