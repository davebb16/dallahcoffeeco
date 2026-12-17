import { useRef } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { ReviewGrid, VenueStrip } from '@/components/Proof'
import { Kicker } from '@/components/Section'
import { useArchWalkIn } from '@/hooks/useArchWalkIn'
import { seo } from '@/lib/seo'
import { reviews, serviceAreas, startingPriceLabel, venuesServed } from '@/lib/site'
import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'
import cartScene from '@/assets/images/cart-scene-centered.webp'
import cartScene1600 from '@/assets/images/cart-scene-centered-1600.webp'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Coffee Cart Catering Kansas City | Dallah Coffee Co.',
      description:
        'Family-owned mobile espresso bar for weddings, corporate and private events in Kansas City. Packages from $850. Get a quote within one hour.',
      path: '/',
    }),
  component: HomePage,
})

const included = [
  'The cart and espresso machine',
  'Professional baristas',
  'Setup before guests arrive',
  'Cleanup when the event ends',
  'Cups, milk, syrups and coffee',
  'No paying at the cart for guests',
]

const eventTypes = [
  {
    hash: 'weddings',
    title: 'Weddings',
    text: 'Cocktail hour, the reception, or a late-night round before the last dance.',
  },
  {
    hash: 'corporate',
    title: 'Corporate',
    text: 'Staff appreciation, meetings, conferences and holiday parties, set up inside your office.',
  },
  {
    hash: 'brand-activations',
    title: 'Brand activations',
    text: 'Your logo on the cart, the cups and printed on the foam itself.',
  },
  {
    hash: 'private-events',
    title: 'Private & community',
    text: 'Birthdays, graduations, showers, church and school events, fundraisers and festivals.',
  },
] as const

const steps = [
  {
    title: 'Tell us about your event',
    text: 'Fill out the quote form, or call or text. Date, venue and a rough guest count is plenty to start.',
  },
  {
    title: 'Get your quote within an hour',
    text: 'We answer every request within one hour, seven days a week, with a clear price.',
  },
  {
    title: 'We set up, serve and clean up',
    text: 'Our baristas arrive early, make every drink to order and pack up when you’re done.',
  },
]

function HomePage() {
  const archRef = useRef<HTMLDivElement>(null)
  useArchWalkIn(archRef)
  return (
    <>
      {/* HERO, centred layout: label H1, the big uppercase Didone headline, intro and two actions centred on cream; the
          scene photo of the cart (in its sunlit setting) fills an arch right under them, which stands on a full-width
          floor band where the event types drift past. Flat cream,
          rings pattern, grain, soft edge shading. */}
      <section
        data-reveal-skip
        className="bg-cream pattern grain relative flow-root text-espresso [--pattern-color:var(--mocha)] [--pattern-opacity:0.08]"
      >
        <div aria-hidden className="hero-vignette pointer-events-none absolute inset-0" />
        <div className="section-container relative z-20 flex flex-col items-center pt-28 text-center">
          <h1 className="label fade-up leading-6 [--d:100ms]">
            <span aria-hidden className="mr-3 inline-block size-2 bg-amber align-[0.05em]" />
            Kansas City Mobile Coffee Catering · Family Owned
          </h1>
          <p className="hero-title hero-scroll-copy display mt-5 leading-[0.9]">
            <span className="reveal-line">
              <span className="reveal-up [--d:150ms]">Your event deserves</span>
            </span>{' '}
            <br className="hidden md:inline" />
            <span className="reveal-line">
              <span className="reveal-up [--d:260ms]">something special</span>
            </span>
          </p>
          <p className="fade-up mt-6 max-w-xl text-base leading-relaxed [--d:450ms] md:text-lg">
            Handcrafted espresso. Top-notch service. Personalized touches. Level up your event with a premium coffee
            experience.
          </p>
          <div className="fade-up mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 [--d:600ms]">
            <QuoteButton />
            <Link
              to="/services"
              className="label inline-flex items-center gap-2 border-b border-espresso pb-1 transition-colors hover:text-amber-ink"
            >
              See our services <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
        {/* The arch holds the scene photo (the cart centred in its sunlit setting). It has the photo's own proportions
            and is as wide as the header container, so almost all of the photo shows (only the top corners fall outside
            the curve). From md up it rises far up behind the headline, intro and buttons (they sit on the plain sunlit wall
            of the photo; the copy is z-20, the arch z-10). */}
        <div className="hero-arch relative z-10 mx-auto">
          {/* The arch opens out as the page scrolls until the photo spans the screen (useArchWalkIn); the cart keeps its
              size. */}
          <div>
            <div ref={archRef} className="hero-arch-frame fade-up relative [--d:350ms]">
              <div className="hero-arch-photo-box relative">
                <img
                  src={cartScene1600}
                  srcSet={`${cartScene1600} 1600w, ${cartScene} 2720w`}
                  sizes="(min-width: 100rem) 120rem, 100vw"
                  width={2720}
                  height={1530}
                  fetchPriority="high"
                  alt="The Dallah Coffee Co. espresso cart in warm afternoon light: espresso machine, grinder, cups and syrups on the wooden counter, the gold Dallah logo on its black panel, olive trees to either side"
                  className="hero-arch-photo settle-in block h-auto w-full [--d:400ms]"
                />
                {/* Callout, "exploded view" style (client reference): when the photo is full screen (data-callout,
                    set by useArchWalkIn) a hairline draws out from the dallah in the cart's logo to the wall on the left,
                    then the label rises in. Positions are in % of the photo (the pot sits at 53.2% × 62%). Text from the client. Decorative duplicate, so aria-hidden. */}
                <div aria-hidden className="hero-callout">
                  <svg viewBox="0 0 1000 562.5" className="absolute inset-0 size-full overflow-visible">
                    <path className="hero-callout-halo" d="M532 349 L290 264 L135 264" pathLength={1} />
                    <path className="hero-callout-path" d="M532 349 L290 264 L135 264" pathLength={1} />
                    <circle className="hero-callout-dot" cx="532" cy="349" r="5" />
                  </svg>
                  <div className="hero-callout-text">
                    <span className="hero-callout-line">
                      <span className="font-display text-[clamp(1.5rem,2.2vw,2.25rem)] italic leading-none">
                        Behind the name
                      </span>
                    </span>
                    <span className="hero-callout-line mt-4 [--cd:120ms]">
                      <span className="block text-sm leading-relaxed">
                        Dallah is the traditional Arabic coffee pot, a symbol of hospitality. We chose the name because
                        it represents the welcoming spirit behind everything we do.
                      </span>
                    </span>
                  </div>
                </div>
              </div>
              <div aria-hidden className="hero-arch-line" />
            </div>
          </div>
        </div>
      </section>

      {/* EVENT TYPES */}
      <section
        data-header-tone="light"
        aria-labelledby="events-heading"
        className="section pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]"
      >
        <div className="section-container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker num="02" className="mb-6 text-cream">
                Events
              </Kicker>
              <h2 id="events-heading" className="text-4xl md:text-5xl">
                What we pour for
              </h2>
            </div>
            <Link
              to="/services"
              className="label inline-flex items-center gap-2 border-b border-cream pb-1 hover:text-amber"
            >
              All services <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          {/* Four cards in a row (client): number, title, line, arrow; each links to its section on /services. Cream
              cards with espresso text on the terracotta band, hairline border, no shadow. */}
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {eventTypes.map(({ hash, title, text }, i) => (
              <li key={hash} className="flex">
                <Link
                  to="/services"
                  hash={hash}
                  className="group flex w-full flex-col border border-espresso/15 bg-cream p-7 text-espresso transition-colors duration-500 ease-[var(--ease-out)] hover:border-amber hover:bg-cream-glow md:p-8"
                >
                  <span className="flex items-center justify-between">
                    <span className="label text-mocha">0{i + 1}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-6 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber-ink"
                    />
                  </span>
                  <span className="display mt-16 text-[clamp(1.6rem,6vw,2.2rem)] leading-[0.95] sm:text-[clamp(1.5rem,3.4vw,2.2rem)] md:mt-24 lg:text-[clamp(1.4rem,1.9vw,2.3rem)]">
                    {title}
                  </span>
                  <span className="mt-5 border-t border-espresso/15 pt-5 text-mocha">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section aria-labelledby="intro-heading" className="section">
        <div className="section-container grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-24">
          <img
            src={team600}
            srcSet={`${team600} 600w, ${team1000} 1000w`}
            sizes="(min-width: 1024px) 38vw, 90vw"
            width={1000}
            height={1333}
            loading="lazy"
            decoding="async"
            alt="Dallah Coffee Co. baristas pulling espresso shots and pouring drinks at an indoor event"
            className="arch aspect-[3/4] w-full max-w-md rounded-b-md object-cover"
          />
          <div className="self-center">
            <Kicker num="03" className="mb-6 text-espresso">
              The service
            </Kicker>
            <h2 id="intro-heading" className="mb-8 text-4xl md:text-5xl">
              A full espresso bar, brought to your event.
            </h2>
            <div className="prose-copy text-mocha">
              <p>
                Dallah Coffee Co. brings a staffed espresso bar to events across the Kansas City metro. Our baristas
                pull every shot and steam every pitcher of milk on site, so your guests get a real latte made the way
                they like it.
              </p>
              <p>You book one package. We bring the rest, and your guests never reach for a wallet.</p>
            </div>
            <ul className="rule-list mt-10 grid sm:grid-cols-2 sm:gap-x-10 [&>*:nth-last-child(2)]:sm:border-b">
              {included.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-10 font-display text-3xl">
              Packages from <span className="italic text-espresso">{startingPriceLabel}</span>
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how-heading" className="section bg-latte-soft">
        <div className="section-container">
          <Kicker num="04" className="mb-6 text-espresso">
            Booking
          </Kicker>
          <h2 id="how-heading" className="mb-14 max-w-2xl text-4xl md:text-5xl">
            How it works
          </h2>
          <ol className="grid gap-12 md:grid-cols-3 md:gap-10">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t border-espresso pt-6">
                <span aria-hidden className="font-display text-7xl italic leading-none text-espresso">
                  {i + 1}
                </span>
                <h3 className="mb-3 mt-6 text-2xl">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="text-mocha">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <QuoteButton>Start my quote</QuoteButton>
          </div>
        </div>
      </section>

      {/* STORY TEASER */}
      <section data-header-tone="light" aria-labelledby="story-heading" className="section bg-espresso text-cream">
        <div className="section-container grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-24">
          <p className="font-display text-4xl italic leading-[1.15] md:text-6xl">
            Crafted with care. Served with hospitality. Built with family in mind.
          </p>
          <div className="space-y-6">
            <Kicker num="05" className="text-amber">
              Our story
            </Kicker>
            <h2 id="story-heading" className="text-3xl md:text-4xl">
              Named for the coffee pot that welcomes guests
            </h2>
            <p className="text-cream/85">
              A dallah is the traditional Arabic coffee pot, a symbol of hospitality. Ahmad and Hajar, husband and wife,
              started Dallah Coffee Co. while preparing for their first child. They run it the way they’d host you at
              home.
            </p>
            <Link
              to="/about"
              className="label inline-flex items-center gap-2 border-b border-cream pb-1 hover:text-amber"
            >
              Read our story <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* REVIEWS + VENUES */}
      <section data-header-tone="light" aria-labelledby="reviews-heading" className="section bg-teal-soft text-cream">
        <div className="section-container">
          <Kicker num="06" className="mb-6">
            Kind words
          </Kicker>
          <h2 id="reviews-heading" className="mb-14 text-4xl md:text-5xl">
            What our clients say
          </h2>
          <ReviewGrid reviews={reviews.home} />
          <div className="mt-20 border-t border-cream/30 pt-10">
            <h3 className="label mb-6">Venues we’ve served</h3>
            <VenueStrip venues={venuesServed} />
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section aria-labelledby="areas-heading" className="section">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div>
            <Kicker num="07" className="mb-6 text-espresso">
              Where we serve
            </Kicker>
            <h2 id="areas-heading" className="text-4xl md:text-5xl">
              Both sides of State Line Road
            </h2>
          </div>
          <div className="space-y-6 self-end">
            <p className="text-lg text-mocha">
              In Missouri: {serviceAreas.missouri.join(', ')}. In Kansas: {serviceAreas.kansas.join(', ')}. Somewhere
              else? Ask us.
            </p>
            <Link
              to="/locations-we-serve"
              className="label inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink"
            >
              Locations <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
