import { Link } from '@tanstack/react-router'
import { ArrowUp } from 'lucide-react'
import { LogoFull } from '@/components/Logo'
import { PhoneLink } from '@/components/CtaButtons'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/SocialIcons'
import { cities } from '@/lib/locations'
import { getLenis } from '@/lib/lenis'
import { navLinks, site } from '@/lib/site'

/**
 * Footer (cleaned up, client Dec 20; backup scroll-assets/SiteFooter.tsx.before-clean): brand column (logo, tagline in
 * plain type, plain social icons; the seal was dropped), then three columns on one top line: Pages, Contact, Service
 * area (every city, two columns). Bottom bar: © left, "Back to top" right.
 */
const socials = [
  { href: site.social.instagram, label: 'Instagram', Icon: InstagramIcon },
  { href: site.social.tiktok, label: 'TikTok', Icon: TikTokIcon },
  { href: site.social.facebook, label: 'Facebook', Icon: FacebookIcon },
] as const

function scrollToTop() {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export function SiteFooter() {
  return (
    <footer data-header-tone="light" className="bg-espresso pb-24 text-cream md:pb-0">
      <div className="section-container grid gap-12 py-16 md:py-20 lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-20">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="inline-block" aria-label={`${site.name}, home`}>
            <LogoFull className="h-28 md:h-32" />
          </Link>
          <p className="max-w-[24ch] text-cream/80">{site.tagline}</p>
          <ul className="flex gap-5" aria-label="Social media">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.name} on ${label}`}
                  className="block text-cream/80 transition-colors hover:text-amber"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Pages · Contact · Service area, all starting on one line */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[0.5fr_1fr_1.7fr] lg:gap-10">
          <nav aria-labelledby="footer-pages" className="space-y-4">
            <h2 id="footer-pages" className="label text-amber">
              Pages
            </h2>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-amber">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-amber">
                    {link.to === '/bookevent' ? 'Get a quote' : link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h2 className="label text-amber">Contact</h2>
            <div className="space-y-1.5 text-lg">
              {site.phone && (
                <p>
                  <PhoneLink className="hover:text-amber hover:no-underline" />
                </p>
              )}
              <p>
                <a href={`mailto:${site.email}`} className="[overflow-wrap:anywhere] hover:text-amber">
                  {site.email}
                </a>
              </p>
            </div>
            {site.hours && <p className="text-sm text-cream/70">{site.hours}</p>}
            <p className="text-sm text-cream/70">Quotes answered within one hour, seven days a week.</p>
          </div>

          <div className="space-y-4 sm:col-span-2 lg:col-span-1">
            <h2 className="label text-amber">Service area</h2>
            {/* Every city we serve, a column per state, each as "City, ST" linking to its page (client: no state headings). */}
            <div className="grid grid-cols-2 gap-x-6">
              {(['MO', 'KS'] as const).map((code) => (
                <ul key={code} className="space-y-2">
                  {cities
                    .filter((c) => c.state === code)
                    .map((city) => (
                      <li key={city.slug}>
                        <Link to="/locations-we-serve/$city" params={{ city: city.slug }} className="hover:text-amber">
                          {city.name}, {city.state}
                        </Link>
                      </li>
                    ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/15">
        <div className="section-container flex flex-wrap items-center justify-between gap-4 py-6">
          <p className="label text-[0.7rem] text-cream/70">
            © {new Date().getFullYear()} {site.name} · Mobile coffee cart catering, Kansas City
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="label flex items-center gap-2 text-[0.7rem] text-cream/70 transition-colors hover:text-amber"
          >
            Back to top
            <ArrowUp aria-hidden className="size-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
