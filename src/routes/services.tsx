import { createFileRoute } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { Fact, Fill } from '@/components/Fill'
import { PageHero } from '@/components/PageHero'
import { Photo } from '@/components/Photo'
import { ReviewCard, VenueStrip } from '@/components/Proof'
import { seo } from '@/lib/seo'
import { addOns, menu, reviews, site, startingPriceLabel, weddingVenuesServed } from '@/lib/site'
import { photos, type Photo as PhotoData } from '@/lib/photos'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/services')({
  head: () =>
    seo({
      title: 'Coffee Cart Services in Kansas City | Dallah Coffee Co.',
      description:
        'Mobile espresso bar catering for weddings, corporate events, brand activations and parties in Kansas City. Full menu, add-ons, packages from $850.',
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
      <PageHero kicker="Services" title="Coffee Cart & Espresso Bar Services in Kansas City">
        <p>
          Every booking comes fully staffed: professional baristas, setup, cleanup, cups and every ingredient. Packages
          start at {startingPriceLabel}.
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

      <ServiceSection id="weddings" title="The wedding coffee bar" photo={photos.cartHoliday} cta="Get a wedding quote">
        <p className="text-lg">
          A warm cup gives guests something to hold during photos and a second wind before the dancing. We match the bar
          to your day.
        </p>
        <TwoCol
          left={{
            title: 'When to serve',
            items: [
              'Cocktail hour',
              'The reception',
              'Late night, before the send-off',
              'Rehearsal dinners',
              'Bridal showers and engagement parties',
            ],
          }}
          right={{
            title: 'Make it yours',
            items: [
              'Monogram cups and sleeves',
              'Your names or monogram printed on the foam',
              'A menu board in your colors, with drinks named for you two',
            ],
          }}
        />
        <div>
          <h3 className="label mb-4">Wedding venues we’ve served</h3>
          <VenueStrip venues={weddingVenuesServed} label="WEDDING VENUE, WITH PERMISSION" className="[&_li]:text-xl" />
        </div>
        <ReviewCard review={reviews.wedding} placeholderEvent="Wedding" />
      </ServiceSection>

      <ServiceSection
        id="corporate"
        title="Coffee for the office"
        photo={photos.cartIndoors}
        cta="Get a corporate quote"
        flip
        tinted
      >
        <p className="text-lg">
          A coffee bar is a simple way to thank a team or keep a long day of meetings moving. We set up inside your
          office or venue and serve until the last cup.
        </p>
        <TwoCol
          left={{
            title: 'Good for',
            items: [
              'Employee appreciation',
              'Meetings and trainings',
              'Conferences and trade shows',
              'Open houses and grand openings',
              'Holiday parties',
            ],
          }}
          right={{
            title: 'Office details',
            items: [
              <>
                Space: <Fact value={site.spaceNeeded} label="SPACE NEEDED" />
              </>,
              <>
                Power: <Fact value={site.powerNeeded} label="POWER NEEDED" />
              </>,
              <>
                Invoicing: <Fact value={site.invoicing} label="INVOICING / PAYMENT TERMS" />
              </>,
              <>
                Insurance: <Fact value={site.insured} label="INSURED: YES/NO, COI AVAILABLE?" />
              </>,
            ],
          }}
        />
        <ReviewCard review={reviews.corporate} placeholderEvent="Corporate event" />
      </ServiceSection>

      <ServiceSection
        id="brand-activations"
        title="Your brand, in every hand"
        photo={photos.icedDrinks}
        cta="Get a brand activation quote"
      >
        <p className="text-lg">
          We can wrap the cart, print your cups and sleeves, put your logo on the foam and build a menu around your
          campaign.
        </p>
        <div>
          <h3 className="label mb-4">How it works</h3>
          <ol className="grid gap-x-10 sm:grid-cols-2">
            {[
              ['Brief', 'Send your logo, colors, event date and goals.'],
              ['Mockup', 'We show you how the cart, cups and menu will look.'],
              ['Approval', 'You sign off before anything is printed.'],
              ['Event', 'We arrive branded, set up and ready to pour.'],
            ].map(([t, d], i) => (
              <li key={t} className="border-t border-current/20 py-4">
                <p className="font-display text-xl">
                  <span className="italic text-espresso">{i + 1}.</span> {t}
                </p>
                <p className="text-mocha">{d}</p>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="label mb-3">Lead times</h3>
          <p>
            <Fact
              value={site.brandedLeadTime}
              label="LEAD TIMES FOR WRAPS, PRINTED CUPS, LATTE-ART PRINTING, MENU BOARDS"
            />
          </p>
        </div>
      </ServiceSection>

      <ServiceSection
        id="private-events"
        title="Parties and community events"
        photo={photos.cartWithBarista}
        cta="Get a private event quote"
        flip
        tinted
      >
        <p className="text-lg">Big milestone or small gathering, you host and we handle the coffee and the cleanup.</p>
        <ul className="rule-list grid font-display text-xl sm:grid-cols-2 sm:gap-x-10 [&>*:nth-last-child(2)]:sm:border-b">
          {[
            'Birthdays',
            'Graduations',
            'Baby and bridal showers',
            'Anniversaries and family gatherings',
            'Church events',
            'School events',
            'Fundraisers',
            'Festivals and farmers markets',
          ].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </ServiceSection>

      {/* MENU & ADD-ONS */}
      <section
        data-header-tone="light"
        id="menu"
        aria-labelledby="menu-heading"
        className="section bg-espresso text-cream"
      >
        <div className="section-container">
          <h2 id="menu-heading" className="mb-4 text-4xl md:text-6xl">
            The menu
          </h2>
          <p className="mb-14 text-cream/80">Every drink made to order by a professional barista.</p>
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

          <h3 className="mb-8 mt-24 text-3xl md:text-4xl">Add-ons</h3>
          <ul className="border-t border-cream/25">
            {addOns.map((a) => (
              <li
                key={a.name}
                className="grid gap-2 border-b border-cream/25 py-6 md:grid-cols-[1fr_1.3fr_auto] md:items-baseline md:gap-10"
              >
                <h4 className="font-display text-2xl">{a.name}</h4>
                <p className="text-cream/80">{a.description}</p>
                <p className="label text-amber">{a.price ? `From ${a.price}` : <Fill>ADD PRICE</Fill>}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" aria-labelledby="pricing-heading" className="section">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div>
            <h2 id="pricing-heading" className="display text-5xl md:text-7xl">
              From <span className="italic text-espresso normal-case">{startingPriceLabel}</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg">
            <p>
              Every package includes a fully staffed espresso bar, professional baristas, setup, cleanup, cups and all
              beverage ingredients. Guests never pay at the cart.
            </p>
            <dl className="rule-list">
              <div>
                <dt className="label mb-1 text-[0.72rem]">Included at {startingPriceLabel}</dt>
                <dd>
                  <Fact value={site.packageIncludes} label="HOURS, GUEST COUNT, DRINKS COVERED" />
                </dd>
              </div>
              <div>
                <dt className="label mb-1 text-[0.72rem]">What changes the price</dt>
                <dd>
                  <Fact value={site.priceFactors} label="e.g. HOURS, GUEST COUNT, TRAVEL, ADD-ONS" />
                </dd>
              </div>
            </dl>
            <QuoteButton>Get my custom quote</QuoteButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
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
      <div className="section-container grid gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-24">
        <div className={cn('lg:sticky lg:top-36 lg:self-start', flip && 'lg:order-2')}>
          <Photo arch photo={photo} sizes="(min-width: 1024px) 28rem, 90vw" className="aspect-[3/4] w-full max-w-md" />
        </div>
        <div className="space-y-10">
          <div className="space-y-6">
            <h2 id={headingId} className="display text-5xl md:text-6xl">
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

type ColList = { title: string; items: ReactNode[] }

function TwoCol({ left, right }: { left: ColList; right: ColList }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {[left, right].map((col) => (
        <div key={col.title}>
          <h3 className="label mb-3">{col.title}</h3>
          <ul className="rule-list">
            {col.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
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
