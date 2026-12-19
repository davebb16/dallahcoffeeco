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

const jumpLinks = [
  { hash: 'weddings', label: 'Weddings' },
  { hash: 'corporate', label: 'Corporate' },
  { hash: 'brand-activations', label: 'Brand activations' },
  { hash: 'private-events', label: 'Private & community' },
  { hash: 'menu', label: 'Menu & add-ons' },
  { hash: 'pricing', label: 'Pricing' },
]

function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        eyebrow="What we offer"
        tone="espresso"
        title="Mobile Espresso Bar & Coffee Cart Catering in Kansas City"
        aside={
          <Photo
            arch
            eager
            photo={photos.cartVenue}
            sizes="(min-width: 1024px) 24rem, 90vw"
            className="aspect-[5/6] w-full"
          />
        }
      >
        <p>
          Handcrafted espresso beverages and exceptional hospitality for weddings, corporate events, private
          celebrations and brand activations throughout Kansas City. Packages start at {startingPriceLabel}.
        </p>
      </PageHero>

      <nav
        aria-label="On this page"
        className="sticky top-20 z-30 border-b border-espresso/15 bg-cream/95 backdrop-blur"
      >
        <ul className="section-container flex gap-7 overflow-x-auto py-4">
          {jumpLinks.map((l) => (
            <li key={l.hash} className="shrink-0">
              <a href={`#${l.hash}`} className="label text-[0.72rem] hover:text-amber-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Sections, "Perfect for" lists, menu and add-ons all follow the owners' old site (dallahcoffeeco.com/services);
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

      {/* MENU & ADD-ONS */}
      <section
        data-header-tone="light"
        id="menu"
        aria-labelledby="menu-heading"
        className="section bg-espresso text-cream"
      >
        <div className="section-container">
          <h2 id="menu-heading" className="mb-14 text-4xl md:text-6xl">
            Our menu
          </h2>
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <MenuCol title="Espresso bar" items={menu.espresso} />
            <MenuCol title="Specialty" items={menu.specialty} />
            <MenuCol title="Milk" items={menu.milks} />
            <MenuCol
              title="Syrups & flavors"
              items={[...menu.syrups, ...menu.seasonalSyrups.map((s) => `${s} (seasonal)`)]}
              small
            />
          </div>

          <h3 className="mb-8 mt-24 text-3xl md:text-4xl">Personalize your experience</h3>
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
              reply within one hour, Monday to Sunday.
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

function MenuCol({ title, items, small = false }: { title: string; items: readonly string[]; small?: boolean }) {
  return (
    <div>
      <h3 className="label mb-4 text-amber">{title}</h3>
      <ul className={cn('rule-list font-display', small ? 'text-lg [&>*]:py-1.5' : 'text-2xl')}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  )
}
