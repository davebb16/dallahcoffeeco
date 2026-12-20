import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { seo } from '@/lib/seo'
import { addOns, menu, startingPriceLabel } from '@/lib/site'
import { why } from '@/lib/why'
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

      {/* BRAND ACTIVATIONS (client, Dec 20: "move the band about brand activation into the brand activation section; use
          the video's text and vibe"): a feature section on espresso. Lead = the home film's "Marketing guests will
          remember" (client's words, `why.logo`); then the old site's "Personalize your experience" add-ons (anchor
          #add-ons kept) and its "Perfect for" list. Backup scroll-assets/services.tsx.before-strong. */}
      <section
        data-header-tone="light"
        id="brand-activations"
        aria-labelledby="brand-activations-heading"
        className="section pattern bg-espresso text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]"
      >
        <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <Photo
              arch
              photo={photos.icedDrinks}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="aspect-[3/4] w-full max-w-md"
            />
          </div>
          <div className="space-y-12">
            <div className="space-y-6">
              <h2 id="brand-activations-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
                Brand activations
              </h2>
              <h3 className="why-accent why-title [&::before]:ml-0">{why.logo.title}</h3>
              <p className="max-w-xl text-lg text-cream/90">{why.logo.text}</p>
            </div>

            <div id="add-ons" className="scroll-mt-32">
              <h3 className="label mb-2 text-amber">Personalize your experience</h3>
              <ul className="grid sm:grid-cols-2 sm:gap-x-10">
                {addOns.map((a) => (
                  <li key={a.name} className="border-t border-cream/20 py-5">
                    <h4 className="font-display text-2xl">{a.name}</h4>
                    <p className="mt-1.5 text-cream/80">{a.description}</p>
                  </li>
                ))}
              </ul>
            </div>

            <PerfectFor
              dark
              items={['Product launches', 'Influencer events', 'Promotional campaigns', 'Pop-up experiences']}
            />
            <QuoteButton>Get a brand activation quote</QuoteButton>
          </div>
        </div>
      </section>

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

      {/* MENU (old site, dallahcoffeeco.com/services "Our Menu", checked Dec 20), styled as a menu board (client, Dec
          20: "fix the menu styling"): the heading, the old site's subtitle and the home film's "High-quality
          ingredients" (client's words) on the left; the four lists on the right, one drink per line. The add-ons moved
          into Brand activations. Backups scroll-assets/services.tsx.before-compact-menu, .before-strong. */}
      <section
        data-header-tone="light"
        id="menu"
        aria-labelledby="menu-heading"
        className="section bg-espresso text-cream"
      >
        <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
          <div className="space-y-6 lg:sticky lg:top-36 lg:self-start">
            <h2 id="menu-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
              Our menu
            </h2>
            <p className="text-lg">Handcrafted beverages made fresh for every event.</p>
            <div className="space-y-3 border-t border-cream/20 pt-6">
              <h3 className="why-accent why-title text-lg md:text-xl [&::before]:ml-0">{why.quality.title}</h3>
              <p className="text-cream/80">{why.quality.text}</p>
            </div>
          </div>
          <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            <MenuList title="Espresso bar" items={menu.espresso} />
            <MenuList title="Specialty drinks" items={menu.specialty} />
            <MenuList title="Milk options" items={menu.milks} />
            <MenuList
              title="Syrups & flavors"
              items={menu.syrups}
              seasonal={menu.seasonalSyrups}
              className="sm:col-span-2"
              columns
            />
          </div>
        </div>
      </section>

      {/* PRICING: the old site's one price fact ("Our coffee cart packages start at $850") and its quote response time,
          led by the home film's "Premium service at an unbeatable price" (client's words). */}
      <section id="pricing" aria-labelledby="pricing-heading" className="section">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <h2 id="pricing-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-7xl">
              From <span className="italic text-espresso normal-case">{startingPriceLabel}</span>
            </h2>
          </div>
          <div className="space-y-6 self-end text-lg">
            <h3 className="why-accent why-title [&::before]:ml-0">{why.pricing.title}</h3>
            <p>{why.pricing.text}</p>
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

function PerfectFor({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <div>
      <h3 className={cn('label mb-3', dark && 'text-amber')}>Perfect for</h3>
      <ul className={cn('rule-list grid sm:grid-cols-2 sm:gap-x-10', dark && '[&>li]:border-cream/20')}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

/** One list of the menu board: an amber label, then one item per line between hairlines (two columns on phones;
 *  `columns`: two or three columns for the long syrup list from sm); `seasonal` items follow, marked. */
function MenuList({
  title,
  items,
  seasonal = [],
  columns = false,
  className,
}: {
  title: string
  items: readonly string[]
  seasonal?: readonly string[]
  columns?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <h3 className="label mb-3 text-amber">{title}</h3>
      {/* Phones: two columns, so the board stays short. */}
      <ul
        className={cn(
          'columns-2 gap-x-6 border-t border-cream/20',
          columns ? 'sm:gap-x-12 xl:columns-3' : 'sm:columns-1',
        )}
      >
        {items.map((item) => (
          <li key={item} className="break-inside-avoid border-b border-cream/20 py-3 font-display text-lg sm:text-xl">
            {item}
          </li>
        ))}
        {seasonal.map((item) => (
          <li
            key={item}
            className="flex break-inside-avoid flex-wrap items-baseline justify-between gap-x-4 border-b border-cream/20 py-3 font-display text-lg sm:text-xl"
          >
            {item}
            <span className="label text-[0.65rem] text-cream/70">Seasonal</span>
          </li>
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

