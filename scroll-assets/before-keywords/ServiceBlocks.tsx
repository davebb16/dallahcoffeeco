import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { photos } from '@/lib/photos'
import type { Service } from '@/lib/services'
import { addOns, menu, startingPriceLabel } from '@/lib/site'
import { cn } from '@/lib/utils'
import { why } from '@/lib/why'

/**
 * Building blocks of the service pages (client, Dec 20: one page per service, brand activations on the corporate page,
 * the menu on the home page). Copy = the old site (dallahcoffeeco.com/services) and the home film's text (`why`,
 * the client's own words). Backup of the single /services page: scroll-assets/services.tsx.before-split.
 */

/** One service page: hero, "Perfect for", any extra sections (`children`), the menu link, pricing, closing CTA. */
export function ServicePage({ service, children }: { service: Service; children?: ReactNode }) {
  return (
    <>
      <PageHero
        kicker="Services"
        tone={service.tone}
        title={service.h1}
        photo={service.heroPhoto}
        quoteLabel={service.cta}
        breadcrumb={<ServiceBreadcrumb name={service.name} />}
      >
        <p>{service.intro}</p>
      </PageHero>

      <section aria-labelledby="perfect-heading" className="section">
        <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-36 lg:self-start">
            <Photo
              arch
              photo={service.photo}
              sizes="(min-width: 1024px) 28rem, 90vw"
              className="aspect-[3/4] w-full max-w-md"
            />
          </div>
          <div className="space-y-10 lg:self-center">
            <h2 id="perfect-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
              Perfect for
            </h2>
            <ul className="rule-list grid text-lg sm:grid-cols-2 sm:gap-x-10">
              {service.perfectFor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <QuoteButton>{service.cta}</QuoteButton>
          </div>
        </div>
      </section>

      {children}

      <MenuTeaser />
      <PricingSection />
      <CtaBand tone={service.tone} />
    </>
  )
}

function ServiceBreadcrumb({ name }: { name: string }) {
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
          <Link to="/services" className="hover:underline">
            Services
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page">{name}</li>
      </ol>
    </nav>
  )
}

/** BRAND ACTIVATIONS (corporate page; client, Dec 20): espresso feature section led by the home film's "Marketing
 *  guests will remember", then the old site's "Personalize your experience" add-ons (anchor #add-ons) and its
 *  brand-activation "Perfect for" list. */
export function BrandActivations() {
  return (
    <section
      data-header-tone="light"
      id="brand-activations"
      aria-labelledby="brand-activations-heading"
      className="section pattern scroll-mt-20 bg-espresso text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]"
    >
      <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <Photo arch photo={photos.icedDrinks} sizes="(min-width: 1024px) 28rem, 90vw" className="aspect-[3/4] w-full max-w-md" />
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

          <div>
            <h3 className="label mb-3 text-amber">Perfect for</h3>
            <ul className="rule-list grid sm:grid-cols-2 sm:gap-x-10">
              {['Product launches', 'Influencer events', 'Promotional campaigns', 'Pop-up experiences'].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <QuoteButton>Get a brand activation quote</QuoteButton>
        </div>
      </div>
    </section>
  )
}

/** A short band pointing to the menu on the home page. */
function MenuTeaser() {
  return (
    <section aria-labelledby="menu-teaser-heading" className="section bg-latte">
      <div className="section-container grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-16">
        <div className="space-y-4">
          <h2 id="menu-teaser-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-5xl">
            Our menu
          </h2>
          <p className="max-w-xl text-lg">
            Handcrafted beverages made fresh for every event: lattes, cappuccinos, matcha, seasonal flavors and more.
          </p>
        </div>
        <Link
          to="/"
          hash="menu"
          className="label inline-flex w-fit items-center gap-2 border-b border-espresso pb-1 transition-colors hover:text-amber-ink"
        >
          See the full menu <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
    </section>
  )
}

/** PRICING: the old site's one price fact and the quote response time, led by the home film's "Premium service at an
 *  unbeatable price" (client's words). */
export function PricingSection() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="section">
      <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <h2 id="pricing-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-7xl">
          From {startingPriceLabel}
        </h2>
        <div className="space-y-6 text-lg">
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
  )
}

/** THE MENU (old site, dallahcoffeeco.com/services "Our Menu"), a menu board on espresso: the heading, the old
 *  site's subtitle and the home film's "High-quality ingredients" (client's words) on the left; the four lists on the
 *  right, one drink per line. On the home page after the Why Dallah film (client, Dec 20). Anchor #menu. */
export function MenuSection({ className }: { className?: string }) {
  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className={cn('section scroll-mt-20 bg-latte text-espresso', className)}
    >
      <div className="section-container grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-24">
        {/* Not sticky (client, Dec 20); latte, not espresso (client: "a different color"; backup
            scroll-assets/ServiceBlocks.tsx.before-latte-menu). */}
        <div className="space-y-6">
          <h2 id="menu-heading" className="display text-[clamp(1.6rem,7.6vw,3rem)] md:text-6xl">
            Our menu
          </h2>
          <p className="text-lg">Handcrafted beverages made fresh for every event.</p>
          <div className="space-y-3 border-t border-espresso/20 pt-6">
            <h3 className="why-accent why-title text-lg md:text-xl [&::before]:ml-0">{why.quality.title}</h3>
            <p className="text-mocha">{why.quality.text}</p>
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
      <h3 className="label mb-3 text-amber-ink">{title}</h3>
      <ul
        className={cn(
          'columns-2 gap-x-6 border-t border-espresso/20',
          columns ? 'sm:gap-x-12 xl:columns-3' : 'sm:columns-1',
        )}
      >
        {items.map((item) => (
          <li key={item} className="break-inside-avoid border-b border-espresso/20 py-3 font-display text-lg sm:text-xl">
            {item}
          </li>
        ))}
        {seasonal.map((item) => (
          <li
            key={item}
            className="flex break-inside-avoid flex-wrap items-baseline justify-between gap-x-4 border-b border-espresso/20 py-3 font-display text-lg sm:text-xl"
          >
            {item}
            <span className="label text-[0.65rem] text-mocha">Seasonal</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
