import { Photo, WithAvif } from '@/components/Photo'
import { useEffect, useRef, type ReactNode } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowRight, ArrowUpRight, Star } from 'lucide-react'
import { QuoteButton } from '@/components/CtaButtons'
import { MenuSection } from '@/components/ServiceBlocks'
import { CtaBand } from '@/components/CtaBand'
import { ScrollFilm } from '@/components/ScrollFilm'
import { useArchWalkIn } from '@/hooks/useArchWalkIn'
import { useCardSettle } from '@/hooks/useCardSettle'
import { useCardPaging } from '@/hooks/useCardPaging'
import { seo } from '@/lib/seo'
import { reviews, site } from '@/lib/site'
import { why } from '@/lib/why'
import { photos } from '@/lib/photos'
import { cn } from '@/lib/utils'
import cartScene from '@/assets/images/cart-scene-centered.webp'
import cartCutout from '@/assets/images/cart-cutout.webp'
import cartCutout750 from '@/assets/images/cart-cutout-750.webp'
import cartScene1600 from '@/assets/images/cart-scene-centered-1600.webp'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      title: 'Coffee Cart Catering Kansas City | Dallah Coffee Co.',
      description:
        'Family-owned coffee cart and mobile espresso bar catering for corporate events, weddings and private events in Kansas City. Quotes within one hour.',
      path: '/',
    }),
  component: HomePage,
})

// Each card links to its service page (client, Dec 20: one page per service).
const eventTypes = [
  {
    to: '/services/corporate-events',
    photo: photos.cartIndoors,
    title: 'Corporate Events',
    text: 'Meetings, conferences, client days, and office activations. We bring the energy and the espresso.',
  },
  {
    to: '/services/weddings',
    photo: photos.cartVenue,
    title: 'Weddings & Celebrations',
    text: 'Make the coffee moment one guests actually remember. Elegant setup, handcrafted drinks, zero stress for you.',
  },
  {
    to: '/services/private-events',
    photo: photos.cartHoliday,
    title: 'Private Events',
    text: 'Birthdays, graduations, religous events, and everything in between. A premium coffee experience for the people who matter most.',
  },
] as const

// Three booking steps: the pattern both Kansas City competitors use (lead form, custom quote, book), filled with the
// old site's facts (quote form, reply within one hour seven days a week).
function HomePage() {
  // Phones: the film sits under the intro's arch photo and rises with it until it sticks under the header (App.css,
  // `.why-film-canvas`), so it needs the intro's height (client, Dec 20).
  const whyRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const section = whyRef.current
    const intro = section?.querySelector<HTMLElement>('.why-intro')
    if (!section || !intro) return
    const ro = new ResizeObserver(() => section.style.setProperty('--intro-h', `${intro.offsetHeight}px`))
    ro.observe(intro)
    return () => ro.disconnect()
  }, [])
  // Phones: if the scroll stops mid hand-off between two cards, ease to the nearest readable one (client, Dec 20).
  useCardSettle(whyRef)
  // Phones: one swipe = one card (mandatory snap among the cards only; client, Dec 20).
  useCardPaging(whyRef)
  const archRef = useRef<HTMLDivElement>(null)
  useArchWalkIn(archRef)
  return (
    <>
      {/* HERO, "brand" layout (client screenshot, restored): label H1 and the headline ELEVATE YOUR EVENT across the
          top; the intro as one line under it; the quote button and a services link in a row; then the scene photo of
          the cart in a wide arch that starts just under them (client screenshot). On scroll the arch opens out
          until the photo fills the screen (useArchWalkIn), and the dallah callout draws in. Cream, rings pattern, grain. */}
      <section
        data-reveal-skip
        className="hero-brand-scope bg-cream pattern grain relative flow-root text-espresso [--pattern-color:var(--mocha)] [--pattern-opacity:0.08]"
      >
        <div aria-hidden className="hero-vignette pointer-events-none absolute inset-0" />
        {/* The amber corner squares were REMOVED (client, Dec 20). Backup scroll-assets/index.tsx.before-no-squares. */}
        <div className="section-container relative z-20 flex flex-col items-center pt-[5.25rem] text-center md:pt-28">
          {/* One line at every width (client): smaller, tighter-spaced type on phones. */}
          <h1 className="label fade-up whitespace-nowrap text-[min(0.8rem,2.3vw)] leading-6 tracking-[0.1em] [--d:100ms] sm:text-[0.8rem] sm:tracking-[0.2em]">
            <span aria-hidden className="mr-2 inline-block size-[0.45rem] bg-amber align-[0.05em] sm:mr-3 sm:size-2" />
            Kansas City Coffee Cart Catering · Family Owned
          </h1>
          {/* The headline sets the width of this block; the intro takes min(that width, 36rem) so it is never wider than
              the headline and wraps to two balanced lines (client). */}
          <div className="grid w-fit max-w-full justify-items-center">
            <p className="hero-brand hero-scroll-copy display mt-4 text-balance md:whitespace-nowrap">
              <span className="reveal-line">
                <span className="reveal-up [--d:150ms]">Elevate your event</span>
              </span>
            </p>
            <p className="hero-scroll-copy fade-up mt-5 w-0 min-w-[min(100%,36rem)] text-balance text-base min-[100rem]:hidden leading-relaxed [--d:450ms] md:text-lg">
              Handcrafted espresso. Top-notch service. Level up your event with a premium coffee experience.
            </p>
          </div>
          {/* The actions in a row under the intro (client screenshot): the quote button and, from md, a services link
              (phones: the quote button alone, centred; client). */}
          <div className="fade-up mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 [--d:550ms] md:mt-8 min-[100rem]:hidden">
            <QuoteButton size="default" />
            {/* Services link only in this stacked layout (md up to 1600px); not in the side layout (client). */}
            <Link
              to="/services"
              className="label hidden items-center gap-2 border-b border-espresso pb-1 transition-colors hover:text-amber-ink md:inline-flex"
            >
              See our services <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
        {/* The arch holds the scene photo (the cart centred in its sunlit setting). Two layers drift with the scroll
            separately (.hero-arch-drift) so the headline sits BETWEEN them: the arch's wall behind it (no z-index), the
            cut-out cart in front of it (z-25; client: the cart covers the headline a bit on large screens). No z-index
            and no transform on .hero-arch itself, or it would make one layer of both. */}
        {/* lg+: a subtle cream fade from the top of the page down past the headline (client: helps the headline read
            over the arch): over the arch's photo (the frame has no z-index), under the copy (z-20) and the cut-out cart
            (z-25). It leaves as the arch opens (.hero-scroll-fade). */}
        <div
          aria-hidden
          className="hero-scroll-fade pointer-events-none absolute inset-x-0 top-0 z-[15] hidden h-[min(36rem,75svh)] bg-gradient-to-b from-cream/85 via-cream/45 to-cream/0 min-[100rem]:block"
        />
        <div className="hero-arch relative mx-auto">
          <div aria-hidden className="hero-arch-sizer" />
          <div aria-hidden className="hero-vh-probe" />
          {/* The arch opens out as the page scrolls until the photo spans the screen (useArchWalkIn); the cart keeps its
              size. */}
          <div className="hero-arch-drift relative">
            <div ref={archRef} className="hero-arch-frame fade-up relative [--d:350ms]">
              <div className="hero-arch-photo-box relative">
                <WithAvif
                  srcSet={`${cartScene1600} 1600w, ${cartScene} 2720w`}
                  sizes="(min-width: 100rem) 120rem, 100vw"
                >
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
                </WithAvif>
              </div>
              <div aria-hidden className="hero-arch-line" />
            </div>
          </div>
          <div className="hero-arch-drift absolute inset-x-0 top-0 z-[25]">
            {/* The cart, cut out of the same photo, layered OVER the arch and not clipped by it (client reference: the
                cart comes out of the arch): where the cart meets the curve, the pumps and grinder stand in front of it.
                Same box and maths as the photo, so it sits exactly on the cart in it; the steam and the callout live
                here too, above the cart. Cut-out: scroll-assets/make-cart-cutout.py (from cart-scene-centered.jpg). */}
            <div aria-hidden className="hero-arch-pop fade-up [--d:350ms]">
              <div className="hero-arch-photo-box hero-arch-pop-box relative">
                <div className="settle-in absolute inset-0 [--d:400ms]">
                  <WithAvif srcSet={`${cartCutout750} 749w, ${cartCutout} 1274w`} sizes="(min-width: 48rem) 70vw, 80vw">
                    <img
                      src={cartCutout750}
                      srcSet={`${cartCutout750} 749w, ${cartCutout} 1274w`}
                      sizes="(min-width: 48rem) 70vw, 80vw"
                      width={1274}
                      height={1005}
                      alt=""
                      fetchPriority="high"
                      className="absolute left-[26.618%] top-[24.641%] h-auto w-[46.838%] max-w-none"
                    />
                  </WithAvif>
                </div>
                {/* Steam: three soft wisps rising off the espresso machine's cup tray, staggered, on a loop (subtle; off
                      under reduced motion). Placed in % of the photo: machine top ≈ 37% down, cups ≈ 45% across. */}
                <svg
                  aria-hidden
                  viewBox="0 0 60 100"
                  className="steam pointer-events-none absolute left-[45.2%] top-[21%] h-[16%] w-[5%] overflow-visible"
                >
                  <path d="M30 100 C 18 82, 42 70, 30 52 S 20 24, 32 6" />
                  <path d="M22 100 C 12 84, 34 72, 22 56 S 14 30, 24 12" />
                  <path d="M38 100 C 48 84, 26 70, 38 54 S 46 28, 36 10" />
                </svg>
                {/* Callout, "exploded view" style (client reference): when the photo is full screen (data-callout,
                      set by useArchWalkIn) a hairline draws out from the dallah in the cart's logo to the wall on the left,
                      then the label rises in. Positions are in % of the photo (the pot sits at 53.2% × 62%). Text from the client. Decorative duplicate, so aria-hidden. */}
                <div aria-hidden className="hero-callout">
                  <svg viewBox="0 0 1000 562.5" className="absolute inset-0 size-full overflow-visible">
                    {/* Up to the text above the cart (phones, portrait tablets) */}
                    <path className="hero-callout-halo hero-callout-up" d="M532 349 L500 230 L500 40" pathLength={1} />
                    <path className="hero-callout-path hero-callout-up" d="M532 349 L500 230 L500 40" pathLength={1} />
                    {/* Out to the text on the wall left of the cart (landscape, 64rem and up) */}
                    <path
                      className="hero-callout-halo hero-callout-side"
                      d="M532 349 L290 264 L135 264"
                      pathLength={1}
                    />
                    <path
                      className="hero-callout-path hero-callout-side"
                      d="M532 349 L290 264 L135 264"
                      pathLength={1}
                    />
                    <circle className="hero-callout-dot" cx="532" cy="349" r="5" />
                  </svg>
                  <div className="hero-callout-text">
                    {/* دلة (dallah) set big above the title, in the stacked (phone / portrait) callout only (client). */}
                    <span className="hero-callout-line hero-callout-arabic">
                      <span
                        lang="ar"
                        dir="rtl"
                        className="font-arabic text-[clamp(8rem,46vw,14rem)] font-bold leading-[1.1] text-amber"
                      >
                        دلة
                      </span>
                    </span>
                    <span className="hero-callout-line [--cd:100ms]">
                      <span className="font-display text-[clamp(1.5rem,2.2vw,2.25rem)] leading-none">
                        Behind the Name
                      </span>
                    </span>
                    <span className="hero-callout-line mt-4 [--cd:200ms]">
                      <span className="block text-sm leading-relaxed">
                        Dallah is the traditional Arabic coffee pot, a symbol of hospitality. We chose the name because
                        it represents the welcoming spirit behind everything we do.
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* lg+: the brand layout's bottom row at the foot of the first screen (client screenshot IMG_8951): tagline,
            intro and the quote button under them, bottom-left (client: button moved left, no gradient). It leaves as
            the arch opens (.hero-scroll-fade). Phones and tablets show the intro and button under the headline instead.
            Same 100rem box as the header; on wider screens the photo stops growing (App.css) so the cart clears it. 3rem
            from the bottom of the screen (client: lower; it used to match the side gap). No services link (client). */}
        <div className="hero-scroll-fade section-container absolute inset-x-0 top-[var(--hero-foot,100svh)] z-30 hidden w-full -translate-y-full pb-[max(3rem,calc((100vw-84rem)/2+3rem))] min-[100rem]:block min-[100rem]:pb-12">
          <div className="max-w-[20rem] space-y-6">
            <p className="fade-up display text-balance text-[2.05rem] leading-normal [--d:550ms] font-bold">
              Top-Rated KC Mobile Catering
            </p>
            <p className="fade-up text-base leading-relaxed [--d:650ms] xl:text-lg">
              Handcrafted espresso. Top-notch service. Level up your event with a premium coffee experience.
            </p>
            <div className="fade-up pt-4 [--d:750ms]">
              <QuoteButton size="lg" />
            </div>
            {/* Google rating (client-confirmed, site.googleRating). No review count until the owners give one. */}
            <p className="fade-up flex items-center gap-2.5 text-sm [--d:850ms]">
              <span className="sr-only">Rated {site.googleRating} out of 5 on Google</span>
              <span aria-hidden className="font-semibold">
                {site.googleRating}
              </span>
              <span aria-hidden className="text-base tracking-[0.12em] text-amber-500">
                ★★★★★
              </span>
              <span aria-hidden>Google rating</span>
            </p>
          </div>
        </div>
      </section>

      {/* EVENT TYPES */}
      <section
        data-header-tone="light"
        aria-labelledby="events-heading"
        className="section pattern bg-espresso text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]"
      >
        <div className="section-container">
          <SectionHead
            id="events-heading"
            label="Services"
            title="Coffee catering for every Kansas City event"
            dark
            split
            className="mb-10 md:mb-14"
          >
            {why.intro}
          </SectionHead>
          {/* Three event types as compact CARDS (client: cards, but not huge on phones). Phones: a swipeable row
              (scroll-snap), each card ~78% of the screen wide so the next one peeks in; from md, three across. Card:
              3:2 photo (zooms on hover), Didone title + arrow, text, on a faint cream panel with a hairline border that
              turns amber on hover. Each links to its section on /services; photos decorative (alt=""). */}
          <ul className="grid gap-3 sm:gap-4 md:grid-cols-3 md:gap-6 lg:gap-8">
            {eventTypes.map(({ to, title, text, photo }) => (
              <li key={to} className="flex">
                <Link
                  to={to}
                  className="group flex w-full overflow-hidden rounded-card border border-cream/15 bg-cream/[0.04] md:flex-col transition-colors duration-500 ease-[var(--ease-out)] hover:border-amber"
                >
                  <span className="relative block min-h-32 w-[38%] shrink-0 overflow-hidden md:static md:min-h-0 md:w-auto">
                    <WithAvif srcSet={photo.srcSet} sizes="(min-width: 768px) 30vw, 40vw">
                      <img
                        src={photo.src}
                        srcSet={photo.srcSet}
                        sizes="(min-width: 768px) 30vw, 40vw"
                        width={photo.width}
                        height={photo.height}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className={cn(
                          'absolute inset-0 size-full object-cover transition-transform md:static md:h-auto md:aspect-[3/2] duration-700 ease-[var(--ease-out)] group-hover:scale-[1.05]',
                          photo.position,
                        )}
                      />
                    </WithAvif>
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-4 sm:p-5 md:gap-3 lg:p-7">
                    <span className="flex items-start justify-between gap-3">
                      <span className="why-title">{title}</span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-5 shrink-0 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-amber"
                      />
                    </span>
                    <span className="text-sm leading-relaxed text-cream/75 lg:text-base">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY DALLAH over the POUR FILM (client, Dec 18; copy = the client's own words). The home page ends here: after it
          comes the footer (client: every other home section removed; backup `scroll-assets/index.tsx.before-trim-home`).
          The track is pinned; its run is 355svh (455svh tall minus the pinned screen; was 410/510: client, Dec 20, "I don't want it to stick at the bottom": the last frame (345svh) now leaves after ~10svh, not 65; svh places unchanged, fractions rescaled; backups scroll-assets/*.before-short-run), `--why-run` below. Every block
          scrolls at normal speed (`.why-scroll`, centred at track progress `--m`) and fades with its distance from its
          place (App.css), so blocks 62svh apart crossfade (client, Dec 20: one fades in as the other fades out; positions below are the
          older ones, each block now ~24svh sooner, see the `--m` values): family
          (0) → Quality ingredients, hairline to the stream (62) → Unbeatable pricing (124) → Highly rated (186), its
          Google reviews (white glass cards like /bookevent, `rounded-card` corners) growing out of the stream → "Your logo on every cup" (text from
          217svh, 254 on phones; hairline to the logo once the cup is overhead, `logoline` 323) → the closing CTA (400,
          the logo block gone by 369 / 382 on phones), which stays as the film unpins; its button only from md (phones
          have the floating quote button). The film's speed varies
          (`keys`): the pour (frames 0–190) from 15 to 215svh under the reasons and reviews, then the cup fills, turns
          overhead and shows the logo latte (190–424) by 345svh, then holds. It pours in from the top as the family text
          fades (`revealIn`). Re-time if the frames change. Reduced motion: the same content as a plain list. */}
      <section
        ref={whyRef}
        aria-labelledby="why-heading"
        data-reveal-skip
        className="relative bg-[rgb(223_193_167)] [--why-run:355]"
      >
        {/* SNAP POINTS for phones (client, Dec 20: "should we use snap scroll?"): native CSS scroll snap, proximity,
            touch + portrait only (`.why-snaps` in App.css, which places them): each card fully in place, the mug gap,
            the logo card. */}
        <div aria-hidden className="why-snaps">
          {['start', 'quality', 'family', 'rated', 'pricing', 'gap', 'logo', 'out'].map((at) => (
            <span key={at} />
          ))}
        </div>
        <div className="section-container hidden py-20 motion-reduce:block">
          <WhyStatic />
        </div>
        <ScrollFilm
          dir="scroll-pour"
          frames={425}
          fit="contain"
          height="455svh"
          canvasClassName="why-film-canvas"
          keys={[
            [0.0423, 0],
            [0.6056, 190],
            [0.9719, 424],
          ]}
          revealIn={0.0705}
          portraitTop
          portraitTopInset={5}
          portraitStartAfter=".why-intro"
          portraitRoom={17}
          portraitZoom={1.5}
          portraitStartLead={0.85}
          portraitStartFrame={0}
          marks={{ logo: 0.7437, logoline: 0.9099, logoout: 0.999 }}
          label="Coffee and milk pour into a black cup, ending in a latte with the Dallah Coffee Co. logo in the foam"
        >
          <div className="motion-reduce:hidden">
            {/* Warm terracotta glow at both side edges (client: the section felt bland). */}
            <div aria-hidden className="why-sides" />
            {/* A sand-coloured wash at the top of the section, fading into the film's backdrop (client, all sizes). It
                scrolls away with the intro. */}
            <div aria-hidden className="why-scroll why-sand [--m:0]" />

            {/* Section header + family intro: on the plain backdrop at first, then it scrolls away as the pour arrives.
                The header's paragraph is the old site's words; the family block has the team photo beside it. */}
            <div className="why-family section-container">
              <div className="why-scroll why-intro grid gap-5 md:grid-cols-[1fr_auto] md:items-start md:gap-x-14 md:gap-y-12 lg:gap-x-24 [--m:0]">
                {/* Left: the small "Why choose us" label, the header "What sets us apart" and the old site's paragraph. */}
                <SectionHead
                  id="why-heading"
                  label="Why choose us"
                  title="What sets us apart"
                  className="md:col-start-1 md:row-start-1"
                >
                  {why.apart}
                </SectionHead>
                {/* Right: the team photo in an arch (phones: under the paragraph, large and centred; client). */}
                <Photo
                  photo={photos.team}
                  arch
                  sizes="(min-width: 1600px) 24rem, (min-width: 1024px) 20rem, (min-width: 768px) 16rem, 20rem"
                  className="mx-auto aspect-[10/11] w-[min(78vw,20rem)] md:col-start-2 md:row-start-1 md:mx-0 md:w-64 lg:w-80 min-[100rem]:w-96"
                />
              </div>
            </div>

            {/* Phones / portrait: every block after the intro lives in `.why-band`, the space UNDER the film (clipped there,
                so blocks never show over the film). Landscape: `display: contents`. */}
            <div className="why-band">
              {/* The reasons, one at a time, back to back, 62svh apart, ALTERNATING SIDES (client, Dec 20): quality (left,
                  with the hairline to the stream), family owned (right), highly rated + reviews (text left, reviews
                  right), premium service (right, last). */}
              <WhyText {...why.quality} className="why-text-l why-r1">
                {/* A hairline from the words to the coffee stream (landscape only; client: it belongs with quality). */}
                <span aria-hidden className="why-pointer" />
                <WhyLink to="/" hash="menu">
                  See our menu
                </WhyLink>
              </WhyText>
              <WhyText {...why.family} className="why-text-r why-r2">
                <WhyLink to="/about">Read our story</WhyLink>
              </WhyText>

              {/* Highly rated + the Google reviews: one group (text left / reviews right of the stream on landscape,
                stacked on phones), scrolling together. */}
              <div className="why-scroll why-group why-r3">
                <div className="why-halo why-group-text">
                  <h3 className="why-accent why-title">{why.rated.title}</h3>
                  <p className="mt-2 text-sm md:mt-3 md:text-lg">{why.rated.text}</p>
                  <p className="why-rating mt-2 flex items-center gap-2 text-sm md:mt-4">
                    <span className="font-display text-xl">{site.googleRating}</span>
                    <Stars />
                    <span>Google rating</span>
                  </p>
                </div>
                <ul className="why-group-reviews" aria-label="Google reviews">
                  {reviews.home.map((review) => (
                    <li key={review.name} className="why-review glass px-4 py-2 text-xs md:px-6 md:py-5 md:text-base">
                      <span className="hidden md:block">
                        <Stars />
                      </span>
                      <p className="md:mt-2">“{review.quote}”</p>
                      <p className="mt-0.5 flex items-center gap-2 text-[0.7rem] text-mocha md:mt-1 md:text-sm">
                        <span className="md:hidden">
                          <Stars />
                        </span>
                        {review.name}, Google review
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <WhyText {...why.pricing} className="why-text-r why-pricing">
                <WhyLink to="/bookevent">Get my custom quote</WhyLink>
              </WhyText>
            </div>

            {/* Your logo on every cup: the hairline from the logo in the foam (see `.why-logo-*` in App.css). */}
            <div className="why-logo-box">
              <svg viewBox="0 0 1000 1000" aria-hidden className="absolute inset-0 size-full overflow-visible">
                <g className="why-logo-side">
                  <path className="why-logo-halo" pathLength={1} d="M470 500 L300 430 L120 430" />
                  <path className="why-logo-path" pathLength={1} d="M470 500 L300 430 L120 430" />
                </g>
                <g className="why-logo-up">
                  <path className="why-logo-halo" pathLength={1} d="M470 500 L470 240" />
                  <path className="why-logo-path" pathLength={1} d="M470 500 L470 240" />
                </g>
                <circle className="why-logo-dot" cx="470" cy="500" r="7" />
              </svg>
              <span aria-hidden className="why-logo-stem" />
              <div className="why-logo-text why-accent">
                <h3 className="why-logo-line why-title">
                  <span>{why.logo.title}</span>
                </h3>
                <p className="why-logo-line mt-2 text-sm md:text-base [--cd:120ms]">
                  {/* The link sits inside the sentence's line so it rises in with it (and the landscape rule that hangs
                      the last line under the hairline still applies). Clickable only while the text shows (App.css). */}
                  <span className="pb-2">
                    {why.logo.text}
                    <WhyLink
                      to="/services/corporate-events"
                      hash="brand-activations"
                      className="why-logo-link flex w-fit"
                    >
                      See brand activations
                    </WhyLink>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </ScrollFilm>
      </section>

      {/* THE MENU (client, Dec 20: "add the menu to the home page after the video"), the menu board shared with the
          service pages' "See the full menu" links (src/components/ServiceBlocks.tsx). */}
      <MenuSection />

      {/* The closing CTA band is back at the foot of the page (client, Dec 20), out of the video. Backup
          scroll-assets/index.tsx.before-cta-back. */}
      <CtaBand />
    </>
  )
}

/** Small text links under a reason (client, Dec 20): "See our menu" (High-quality ingredients → the menu below the film, /#menu),
 *  "Read our story" (family-owned → /about), "See brand activations" (the logo text → /services/corporate-events#brand-activations).
 *  MUTED (client: no accent colour): the same espresso as the text around it (75% looked too grey, client Dec 20), a faint underline in the text colour. */
function WhyLink({
  to,
  hash,
  className,
  children,
}: {
  to: '/' | '/about' | '/services/corporate-events' | '/bookevent'
  hash?: string
  className?: string
  children: ReactNode
}) {
  return (
    <Link
      to={to}
      hash={hash}
      className={cn(
        'label mt-3 inline-flex items-center gap-2 text-[0.75rem] text-espresso underline decoration-current/40 underline-offset-[6px] transition-colors hover:decoration-current md:mt-4',
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-3.5" />
    </Link>
  )
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-amber" aria-label="5 out of 5 stars" role="img">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className="size-3.5 fill-current" />
      ))}
    </span>
  )
}

/** A reason: plain text that scrolls through the pinned film (`.why-scroll`; its side and centre come in `className`). */
function WhyText({
  title,
  text,
  className,
  children,
}: {
  title: string
  text: string
  className?: string
  children?: ReactNode
}) {
  return (
    <div className={cn('why-scroll why-text why-halo', className)}>
      <h3 className="why-accent why-title">{title}</h3>
      <p className="mt-2 text-sm md:mt-3 md:text-lg">{text}</p>
      {children}
    </div>
  )
}

/** The ONE section header style on the home page (client, Dec 19: "the small text, title and paragraph of each
 *  should be the same"): the small label styled exactly like the hero's H1 (amber square before it), the big Didone
 *  title and a paragraph. `dark`: on an espresso section (cream text). */
function SectionHead({
  id,
  label,
  title,
  dark = false,
  split = false,
  className,
  children,
}: {
  id: string
  label: string
  title: string
  dark?: boolean
  /** From lg (client, Dec 20: at ~919px the paragraph goes under the heading): label + heading on the left, the paragraph on the right, bottoms aligned (client, Dec 20, Services). */
  split?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={cn(
        split && 'lg:grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-end lg:gap-x-24',
        className,
      )}
    >
      <div>
        {/* The small text matches the hero's H1 label exactly: size, tracking, colour and the amber square (client). */}
        <p className="label text-[min(0.8rem,2.3vw)] leading-6 tracking-[0.1em] sm:text-[0.8rem] sm:tracking-[0.2em]">
          <span aria-hidden className="mr-2 inline-block size-[0.45rem] bg-amber align-[0.05em] sm:mr-3 sm:size-2" />
          {label}
        </p>
        {/* Capped size + more line height (client, Dec 20: "way too big", "more line height"; was 0.7 × the hero headline,
          line-height 0.95; backup scroll-assets/index.tsx.before-head-size). Same size as the menu heading and CtaBand. */}
        <h2
          id={id}
          className="display mt-3 max-w-[16ch] text-balance text-[clamp(1.9rem,8.5vw,2.6rem)] leading-[1.15] md:text-[clamp(2.75rem,4.2vw,4.25rem)] md:mt-4"
        >
          {title}
        </h2>
      </div>
      <p
        className={cn(
          'mt-3 max-w-md text-sm md:mt-6 md:max-w-xl md:text-xl',
          split && 'lg:mt-0 lg:justify-self-end lg:pb-2',
          dark && 'text-cream/80',
        )}
      >
        {children}
      </p>
    </div>
  )
}

/** Reduced motion: the same Why Dallah content as a plain list. */
function WhyStatic() {
  const items = [why.quality, why.family, why.rated, why.pricing, why.logo]
  return (
    <>
      <p className="label mb-3 text-[0.7rem] text-amber-ink">Why choose us</p>
      {/* Not an <h2> tag (audit, Dec 20): this reduced-motion copy sits in the HTML next to the film's own "What sets
          us apart" H2, and two identical H2s read as duplicate content. */}
      <p
        role="heading"
        aria-level={2}
        className="display max-w-[16ch] text-balance text-[clamp(1.9rem,8.5vw,2.6rem)] leading-[1.15] md:text-[clamp(2.75rem,4.2vw,4.25rem)]"
      >
        What sets us apart
      </p>
      <p className="mb-10 mt-4 max-w-xl text-lg">{why.apart}</p>
      <Photo photo={photos.team} arch sizes="13rem" className="mb-6 aspect-[10/11] w-40" />
      <ul className="rule-list max-w-3xl">
        {items.map((item) => (
          <li key={item.title} className="py-5">
            <h3 className="font-display text-2xl">{item.title}</h3>
            <p className="mt-1 text-mocha">{item.text}</p>
            {item === why.quality && (
              <WhyLink to="/" hash="menu">
                See our menu
              </WhyLink>
            )}
            {item === why.family && <WhyLink to="/about">Read our story</WhyLink>}
            {item === why.pricing && <WhyLink to="/bookevent">Get my custom quote</WhyLink>}
            {item === why.logo && (
              <WhyLink to="/services/corporate-events" hash="brand-activations">
                See brand activations
              </WhyLink>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
