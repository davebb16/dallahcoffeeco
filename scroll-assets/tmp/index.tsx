import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { QuoteButton } from '@/components/CtaButtons'
import { CtaBand } from '@/components/CtaBand'
import { FaqAccordion } from '@/components/FaqAccordion'
import { ReviewGrid, VenueStrip } from '@/components/Proof'
import { Kicker } from '@/components/Section'
import { homeFaqs } from '@/lib/faqs'
import { faqSchema, seo } from '@/lib/seo'
import { menu, reviews, serviceAreas, startingPriceLabel, venuesServed } from '@/lib/site'
import team600 from '@/assets/images/team-600.webp'
import team1000 from '@/assets/images/team-1000.webp'
// TEMP preview of the scroll-animation stills (see scroll-assets/). Remove once the scroll section is built.
import cartPremium from '@/assets/images/scroll/cart-premium.webp'
import streamsImg from '@/assets/images/scroll/streams.webp'
import latteLogo from '@/assets/images/scroll/latte-logo.webp'

export const Route = createFileRoute('/')({
  head: () =>
    seo(
      {
        title: 'Coffee Cart Catering Kansas City | Dallah Coffee Co.',
        description:
          'Family-owned mobile espresso bar for weddings, corporate and private events in Kansas City. Packages from $850. Get a quote within one hour.',
        path: '/',
      },
      [faqSchema(homeFaqs)],
    ),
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

const lower = (s: string) => (s === 'Biscoff' ? s : s.toLowerCase())

function HomePage() {
  return (
    <>
      {/* HERO: fills exactly the first screen (the header floats over it; minus the phone quote bar below md) */}
      <section className="bg-cream-glow flex h-[calc(100svh-4.25rem)] flex-col overflow-hidden text-espresso md:h-svh">
        <div className="section-container grid min-h-0 w-full flex-1 grid-rows-[auto_minmax(0,1fr)] gap-6 pb-8 pt-28 md:pb-12 md:pt-32 lg:grid-cols-[1.2fr_1fr] lg:grid-rows-1 lg:items-center lg:gap-12">
          <div className="flex flex-col space-y-6 md:space-y-8">
            <h1 className="label text-espresso">Kansas City Mobile Coffee Catering · Family Owned</h1>
            <p className="display text-[clamp(2.9rem,min(12vw,11.5svh),7.5rem)] text-espresso">
              Your event deserves something special
            </p>
            <p className="max-w-lg text-lg leading-snug md:text-xl">
              With handcrafted espresso, top-notch service, and personalized touches, level up your event with a premium
              coffee experience.
            </p>
            <div>
              <QuoteButton />
            </div>
          </div>
          <img
            src={cartPremium}
            width={784}
            height={690}
            alt="The Dallah Coffee Co. espresso cart with its black and gold logo panel"
            className="h-full max-h-full min-h-0 w-full max-w-xl self-center justify-self-center object-contain max-lg:[@media(max-height:760px)]:hidden"
          />
        </div>
      </section>

      {/* TEMP: scroll-animation stills preview (on terracotta, under the cream hero) */}
      <section aria-label="Scroll animation preview" className="section pattern bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.1]">
        <div className="section-container grid items-center justify-items-center gap-16 md:grid-cols-2">
          <img src={streamsImg} width={308} height={1248} alt="Espresso and cream twisting together as they pour" className="h-[70vh] max-h-[44rem] w-auto" />
          <img src={latteLogo} width={1033} height={1025} alt="Latte with the Dallah Coffee Co. logo printed in the foam, seen from above" className="w-full max-w-lg" />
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
            <Kicker num="02" className="mb-6 text-espresso">The service</Kicker>
            <h2 id="intro-heading" className="mb-8 text-4xl md:text-5xl">
              A full espresso bar, brought to your event.
            </h2>
            <div className="prose-copy text-mocha">
              <p>
                Dallah Coffee Co. brings a staffed espresso bar to events across the Kansas City
                metro. Our baristas pull every shot and steam every pitcher of milk on site, so your
                guests get a real latte made the way they like it.
              </p>
              <p>
                You book one package. We bring the rest, and your guests never reach for a wallet.
              </p>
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

      {/* EVENT TYPES */}
      <section aria-labelledby="events-heading" className="section bg-latte-soft">
        <div className="section-container">
          <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker num="03" className="mb-6 text-espresso">Events</Kicker>
              <h2 id="events-heading" className="text-4xl md:text-5xl">What we pour for</h2>
            </div>
            <Link to="/services" className="label inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
              All services <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <ul className="border-t border-espresso/25">
            {eventTypes.map(({ hash, title, text }, i) => (
              <li key={hash} className="border-b border-espresso/25">
                <Link
                  to="/services"
                  hash={hash}
                  className="group grid items-baseline gap-2 py-8 transition-colors hover:text-amber-ink md:grid-cols-[4rem_1fr_1.2fr_auto] md:gap-8"
                >
                  <span className="label text-espresso">0{i + 1}</span>
                  <span className="display text-4xl md:text-5xl">{title}</span>
                  <span className="text-mocha group-hover:text-amber-ink">{text}</span>
                  <ArrowUpRight aria-hidden className="hidden size-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section aria-labelledby="how-heading" className="section">
        <div className="section-container">
          <Kicker num="04" className="mb-6 text-espresso">Booking</Kicker>
          <h2 id="how-heading" className="mb-14 max-w-2xl text-4xl md:text-5xl">How it works</h2>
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
      <section aria-labelledby="story-heading" className="section bg-espresso text-cream">
        <div className="section-container grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-24">
          <p className="font-display text-4xl italic leading-[1.15] md:text-6xl">
            Crafted with care. Served with hospitality. Built with family in mind.
          </p>
          <div className="space-y-6">
            <Kicker num="05" className="text-amber">Our story</Kicker>
            <h2 id="story-heading" className="text-3xl md:text-4xl">Named for the coffee pot that welcomes guests</h2>
            <p className="text-cream/85">
              A dallah is the traditional Arabic coffee pot, a symbol of hospitality. Ahmad and
              Hajar, husband and wife, started Dallah Coffee Co. while preparing for their first
              child. They run it the way they’d host you at home.
            </p>
            <Link to="/about" className="label inline-flex items-center gap-2 border-b border-cream pb-1 hover:text-amber">
              Read our story <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* MENU TEASER */}
      <section aria-labelledby="menu-heading" className="section">
        <div className="section-container">
          <Kicker num="06" className="mb-6 text-espresso">The menu</Kicker>
          <h2 id="menu-heading" className="mb-14 text-4xl md:text-5xl">On the menu</h2>
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <h3 className="label mb-4">Espresso bar</h3>
              <ul className="rule-list font-display text-2xl">
                {menu.espresso.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="label mb-4">Specialty &amp; milk</h3>
              <ul className="rule-list font-display text-2xl">
                {menu.specialty.map((d) => <li key={d}>{d}</li>)}
                <li>Whole or oat milk</li>
              </ul>
            </div>
            <div>
              <h3 className="label mb-4">Flavors</h3>
              <p className="font-display text-2xl italic leading-snug">
                {menu.syrups.map(lower).join(', ')}. Pumpkin pie in season.
              </p>
              <p className="mt-6 text-mocha">
                Make it personal with branded cups and sleeves, a cart wrap, latte-art printing or a
                custom menu board.
              </p>
            </div>
          </div>
          <Link to="/services" hash="menu" className="label mt-12 inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
            Full menu &amp; add-ons <ArrowRight aria-hidden className="size-4" />
          </Link>
        </div>
      </section>

      {/* REVIEWS + VENUES */}
      <section aria-labelledby="reviews-heading" className="section bg-latte-soft">
        <div className="section-container">
          <Kicker num="07" className="mb-6 text-espresso">Kind words</Kicker>
          <h2 id="reviews-heading" className="mb-14 text-4xl md:text-5xl">What our clients say</h2>
          <ReviewGrid reviews={reviews.home} />
          <div className="mt-20 border-t border-espresso/25 pt-10">
            <h3 className="label mb-6">Venues we’ve served</h3>
            <VenueStrip venues={venuesServed} />
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section aria-labelledby="areas-heading" className="section">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div>
            <Kicker num="08" className="mb-6 text-espresso">Where we serve</Kicker>
            <h2 id="areas-heading" className="text-4xl md:text-5xl">Both sides of State Line Road</h2>
          </div>
          <div className="space-y-6 self-end">
            <p className="text-lg text-mocha">
              In Missouri: {serviceAreas.missouri.join(', ')}. In Kansas: {serviceAreas.kansas.join(', ')}.
              Somewhere else? Ask us.
            </p>
            <Link to="/locations-we-serve" className="label inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
              Areas we serve <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="section border-t border-espresso/15">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div className="space-y-6">
            <Kicker num="09" className="text-espresso">FAQ</Kicker>
            <h2 id="faq-heading" className="text-4xl md:text-5xl">Before you ask</h2>
            <Link to="/faq" className="label inline-flex items-center gap-2 border-b border-espresso pb-1 hover:text-amber-ink">
              All questions <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
          <FaqAccordion items={homeFaqs} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
