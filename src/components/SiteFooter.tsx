import { Link } from '@tanstack/react-router'
import { LogoFull } from '@/components/Logo'
import { Seal } from '@/components/HeroDetails'
import { PhoneLink } from '@/components/CtaButtons'
import { FacebookIcon, InstagramIcon, TikTokIcon } from '@/components/SocialIcons'
import { cities } from '@/lib/locations'
import { navLinks, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer data-header-tone="light" className="bg-espresso pb-24 text-cream md:pb-0">
      <div className="section-container grid gap-12 py-20 md:grid-cols-[auto_1fr] md:gap-20">
        <div className="space-y-6">
          <Link to="/" className="inline-block" aria-label={`${site.name}, home`}>
            <LogoFull className="h-36" />
          </Link>
          <p className="max-w-[22ch] font-display text-xl italic leading-snug">{site.tagline}</p>
          <Seal className="w-28" />
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_0.8fr]">
          <div className="space-y-3">
            <h2 className="label text-amber">Contact</h2>
            {site.phone && (
              <p>
                Call or text: <PhoneLink />
              </p>
            )}
            <p>
              <a href={`mailto:${site.email}`} className="break-all underline-offset-4 hover:underline">
                {site.email}
              </a>
            </p>
            {site.hours && <p>{site.hours}</p>}
            <p className="text-cream/80">Quotes answered within one hour, Monday to Sunday.</p>
          </div>

          <div className="space-y-3">
            <h2 className="label text-amber">Service area</h2>
            {/* Every city we serve, a column per state, each as "City, ST" linking to its page (client: no state headings). */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-6">
              {(['MO', 'KS'] as const).map((code) => (
                <div key={code}>
                  <ul className="space-y-1.5">
                    {cities
                      .filter((c) => c.state === code)
                      .map((city) => (
                        <li key={city.slug}>
                          <Link to="/locations-we-serve/$city" params={{ city: city.slug }} className="hover:underline">
                            {city.name}, {city.state}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-sm text-cream/80">Travel is available for cities not listed.</p>
          </div>

          <div className="space-y-3">
            <h2 className="label text-amber">Pages</h2>
            <ul className="space-y-1.5">
              <li>
                <Link to="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:underline">
                    {link.to === '/bookevent' ? 'Get a quote' : link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-3 pt-3">
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dallah Coffee Co. on Instagram"
                className="grid size-11 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-cream hover:text-espresso"
              >
                <InstagramIcon className="size-5" />
              </a>
              <a
                href={site.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dallah Coffee Co. on TikTok"
                className="grid size-11 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-cream hover:text-espresso"
              >
                <TikTokIcon className="size-5" />
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dallah Coffee Co. on Facebook"
                className="grid size-11 place-items-center rounded-full border border-cream/40 transition-colors hover:bg-cream hover:text-espresso"
              >
                <FacebookIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-cream/15">
        <p className="section-container label py-6 text-[0.7rem] text-cream/70">
          © {new Date().getFullYear()} {site.name} · Mobile coffee cart catering, Kansas City
        </p>
      </div>
    </footer>
  )
}
