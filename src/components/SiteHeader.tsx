import { useEffect, useRef, useState } from 'react'
import { Link, useMatchRoute, useNavigate, useRouterState } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Wordmark } from '@/components/Logo'
import { QuoteButton } from '@/components/CtaButtons'
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { cities } from '@/lib/locations'
import { services } from '@/lib/services'
import { heroIsLight } from '@/lib/tones'
import { navLinks, site } from '@/lib/site'

const AREAS = '/locations-we-serve'
const SERVICES = '/services'
// Contact is left out of the header: the quote button goes to the same page.
const headerLinks = navLinks.filter((link) => link.to !== '/bookevent')

const states = [
  {
    id: 'missouri',
    name: 'Missouri',
    cities: cities.filter((c) => c.state === 'MO'),
  },
  {
    id: 'kansas',
    name: 'Kansas',
    cities: cities.filter((c) => c.state === 'KS'),
  },
] as const

/**
 * Reads what is behind the header: `light` when the section under it is
 * marked `data-header-tone="light"` (terracotta and espresso sections), and
 * `scrolled` once the page has left the very top. Re-checks on scroll,
 * resize and route change.
 */
function useHeaderState(headerRef: React.RefObject<HTMLElement | null>) {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  // First paint (and prerendered HTML) takes the colour from the page's hero; the check below takes over after.
  const [state, setState] = useState(() => ({
    light: heroIsLight(pathname, (slug) => cities.findIndex((c) => c.slug === slug)),
    scrolled: false,
  }))

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const header = headerRef.current
      const y = header ? header.getBoundingClientRect().height / 2 : 40
      // The innermost page section (or the footer) crossing the header's midline.
      // Overlays such as portals and dev tools are ignored on purpose.
      const sections = document.querySelectorAll<HTMLElement>('main section, footer')
      let under: HTMLElement | undefined
      sections.forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top <= y && r.bottom > y) under = el
      })
      const light = under?.closest('[data-header-tone]')?.getAttribute('data-header-tone') === 'light'
      const scrolled = window.scrollY > 8
      setState((prev) => (prev.light === light && prev.scrolled === scrolled ? prev : { light, scrolled }))
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    // the new page may render a tick after the route changes
    const late = window.setTimeout(check, 60)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.clearTimeout(late)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [headerRef, pathname])

  return state
}

/**
 * Full-width header with no background colour. It floats over the first
 * section (negative bottom margin = its 5rem height, so every page's first
 * section adds 5rem of top padding). Once scrolled it gains a frosted blur
 * only. Its text and logo switch to cream over any section marked
 * `data-header-tone="light"` and to black over everything else.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const { light, scrolled } = useHeaderState(headerRef)

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 -mb-20 transition-[color,backdrop-filter] duration-700 ease-[var(--ease-out)]',
        scrolled ? 'backdrop-blur-md' : 'backdrop-blur-0',
        light ? 'text-cream' : 'text-espresso',
      )}
    >
      <div className="section-container flex h-20 items-center justify-between gap-6">
        {/* Wordmark only (client): the pot graphic is the star of the hero photo and the favicon. */}
        <Link to="/" className="flex items-center" aria-label={`${site.name}, home`}>
          <Wordmark />
        </Link>

        <NavigationMenu aria-label="Main" className="hidden lg:flex">
          <NavigationMenuList className="gap-8 space-x-0">
            {headerLinks.map((link) =>
              link.to === AREAS || link.to === SERVICES ? (
                <NavigationMenuItem key={link.to}>
                  <DropTrigger to={link.to} label={link.label} light={light} />
                  <NavigationMenuContent>{link.to === AREAS ? <AreasPanel /> : <ServicesPanel />}</NavigationMenuContent>
                </NavigationMenuItem>
              ) : (
                <NavigationMenuItem key={link.to}>
                  <NavigationMenuLink asChild>
                    <Link
                      to={link.to}
                      className={cn(
                        'label border-b border-transparent pb-1 transition-colors hover:border-amber',
                        !light && 'hover:text-amber-ink',
                      )}
                      activeProps={{ className: 'border-amber' }}
                    >
                      {link.label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ),
            )}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-3">
          <QuoteButton size="default" variant="outline-amber" className="hidden sm:inline-flex" />

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button type="button" className="flex h-11 items-center gap-3 lg:hidden" aria-label="Open menu">
                <span aria-hidden className="flex w-7 flex-col gap-1.5">
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                  <span className="h-px w-full bg-current" />
                </span>
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-espresso w-full max-w-sm overflow-y-auto border-l-0 text-cream [&>button]:text-cream"
            >
              <SheetTitle className="label text-[0.7rem] text-cream">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="mt-10">
                <ul className="space-y-2">
                  {[{ to: '/', label: 'Home' } as const, ...headerLinks].map((link) =>
                    link.to === SERVICES ? (
                      <li key={link.to}>
                        <Accordion type="single" collapsible>
                          <AccordionItem value="services" className="border-0">
                            <AccordionTrigger className="py-2.5 font-sans text-base font-medium uppercase tracking-[0.2em] text-cream hover:no-underline [&>svg]:size-5 [&>svg]:text-cream">
                              {link.label}
                            </AccordionTrigger>
                            <AccordionContent className="pb-4">
                              <ul className="mt-2 space-y-2.5 text-sm">
                                {services.map((service) => (
                                  <li key={service.slug}>
                                    <Link to={service.path} onClick={() => setOpen(false)}>
                                      {service.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <Link
                                to={SERVICES}
                                onClick={() => setOpen(false)}
                                className="label mt-6 inline-flex items-center gap-2 border-b border-cream pb-1 text-[0.7rem]"
                              >
                                All services <ArrowRight className="size-4" aria-hidden />
                              </Link>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </li>
                    ) : link.to === AREAS ? (
                      <li key={link.to}>
                        <Accordion type="single" collapsible>
                          <AccordionItem value="areas" className="border-0">
                            <AccordionTrigger className="py-2.5 font-sans text-base font-medium uppercase tracking-[0.2em] text-cream hover:no-underline [&>svg]:size-5 [&>svg]:text-cream">
                              {link.label}
                            </AccordionTrigger>
                            <AccordionContent className="pb-4">
                              {states.map((state) => (
                                <div key={state.id} className="mt-4">
                                  <p className="label mb-2 text-[0.7rem]">{state.name}</p>
                                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
                                    {state.cities.map((city) => (
                                      <li key={city.slug}>
                                        <Link
                                          to="/locations-we-serve/$city"
                                          params={{ city: city.slug }}
                                          onClick={() => setOpen(false)}
                                        >
                                          {city.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                              <Link
                                to={AREAS}
                                onClick={() => setOpen(false)}
                                className="label mt-6 inline-flex items-center gap-2 border-b border-cream pb-1 text-[0.7rem]"
                              >
                                All locations <ArrowRight className="size-4" aria-hidden />
                              </Link>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </li>
                    ) : (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          onClick={() => setOpen(false)}
                          activeOptions={{ exact: link.to === '/' }}
                          className="block py-2.5 font-sans text-base font-medium uppercase tracking-[0.2em]"
                          activeProps={{ className: 'underline decoration-amber decoration-2 underline-offset-8' }}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </nav>
              <div className="mt-10 border-t border-cream/30 pt-8">
                <QuoteButton className="w-full" onClick={() => setOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

/** A dropdown trigger (Services, Locations): HOVER opens its panel, a CLICK goes to its overview page. */
function DropTrigger({ to, label, light }: { to: typeof AREAS | typeof SERVICES; label: string; light: boolean }) {
  const matchRoute = useMatchRoute()
  const navigate = useNavigate()
  const active = Boolean(matchRoute({ to, fuzzy: true }))
  return (
    <NavigationMenuTrigger
      // Hover opens the city list; a CLICK goes to the Locations page (client, Dec 20: the click used to toggle the
      // just-opened menu shut, so it opened and closed at once). preventDefault skips Radix's own toggle.
      onClick={(event) => {
        event.preventDefault()
        void navigate({ to })
      }}
      className={cn(
        'label h-auto rounded-none border-b bg-transparent p-0 pb-1 text-inherit transition-colors',
        'hover:border-amber hover:bg-transparent focus:bg-transparent focus:text-inherit',
        'data-[state=open]:border-amber data-[state=open]:bg-transparent data-[state=open]:text-inherit data-[state=open]:hover:bg-transparent data-[state=open]:focus:bg-transparent',
        light ? 'hover:text-inherit' : 'hover:text-amber-ink',
        active ? 'border-amber' : 'border-transparent',
      )}
    >
      {label}
    </NavigationMenuTrigger>
  )
}

/** The Services dropdown (client, Dec 20: "like locations"): the three service pages, each with its one line. */
function ServicesPanel() {
  return (
    <div className="w-[30rem] p-8">
      <ul className="rule-list [&>li]:py-3 [&>li:first-child]:border-t-0 [&>li:first-child]:pt-0">
        {services.map((service) => (
          <li key={service.slug}>
            <NavigationMenuLink asChild>
              <Link to={service.path} className="group block transition-colors hover:text-amber-ink">
                <span className="block font-display text-lg">{service.name}</span>
                <span className="mt-0.5 block text-sm text-mocha group-hover:text-amber-ink">{service.card}</span>
              </Link>
            </NavigationMenuLink>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex items-center justify-end gap-6">
        <NavigationMenuLink asChild>
          <Link
            to={SERVICES}
            className="label inline-flex shrink-0 items-center gap-2 text-espresso hover:text-terracotta-deep"
          >
            All services <ArrowRight className="size-4" aria-hidden />
          </Link>
        </NavigationMenuLink>
      </div>
    </div>
  )
}

function AreasPanel() {
  return (
    <div className="w-[34rem] p-8">
      <div className="grid grid-cols-2 gap-10">
        {states.map((state) => (
          <div key={state.id}>
            <p className="label mb-3 text-espresso">{state.name}</p>
            <ul className="rule-list font-display text-lg [&>li]:py-2">
              {state.cities.map((city) => (
                <li key={city.slug}>
                  <NavigationMenuLink asChild>
                    <Link
                      to="/locations-we-serve/$city"
                      params={{ city: city.slug }}
                      className="block transition-colors hover:text-amber-ink"
                    >
                      {city.name}
                    </Link>
                  </NavigationMenuLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-end gap-6">
        <NavigationMenuLink asChild>
          <Link
            to={AREAS}
            className="label inline-flex shrink-0 items-center gap-2 text-espresso hover:text-terracotta-deep"
          >
            All locations <ArrowRight className="size-4" aria-hidden />
          </Link>
        </NavigationMenuLink>
      </div>
    </div>
  )
}
