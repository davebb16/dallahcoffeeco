/**
 * Section colours shared by each page's hero (PageHero) and its closing CTA band (CtaBand), which always match
 * (client, Dec 17). Each inner page has its own. Dark tones take cream text and mark the section
 * `data-header-tone="light"`; latte takes espresso text. Every pairing passes AA.
 */
export const tones = {
  terracotta: {
    section: 'bg-terracotta-rich text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  deep: {
    section: 'bg-terracotta-deep text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  espresso: {
    section: 'bg-espresso text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]',
    eyebrow: 'text-amber',
    light: true,
  },
  mocha: {
    section: 'bg-mocha text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.06]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  teal: {
    section: 'bg-teal-deep text-cream [--pattern-color:var(--cream)] [--pattern-opacity:0.05]',
    eyebrow: 'text-amber-300',
    light: true,
  },
  latte: {
    section: 'bg-latte text-espresso [--pattern-color:var(--mocha)] [--pattern-opacity:0.08]',
    eyebrow: 'text-mocha',
    light: false,
  },
} as const

export type HeroTone = keyof typeof tones

/** City pages cycle through these tones in list order (client). No teal (client, Dec 20: "get rid of all blue
 *  headers"; the `teal` tone is kept but unused). Backup scroll-assets/tones.ts.before-no-teal. */
export const cityTones: HeroTone[] = ['terracotta', 'espresso', 'deep', 'mocha', 'latte']

/** Each page's hero tone by path, so the header can start in the right colour before it measures (prerendered pages
 * paint before any script runs). Keep in step with the `tone` each route passes to PageHero. */
const pageTones: Record<string, HeroTone> = {
  '/services': 'espresso',
  // Service pages: keep in step with `tone` in src/lib/services.ts.
  '/services/weddings': 'terracotta',
  '/services/corporate-events': 'espresso',
  '/services/private-events': 'mocha',
  '/gallery': 'terracotta',
  '/about': 'latte',
  '/faq': 'mocha',
  '/locations-we-serve': 'deep',
  '/bookevent': 'terracotta',
}

/** Whether the hero at the top of `pathname` takes cream header text. `cityIndex` finds a city page's tone. */
export function heroIsLight(pathname: string, cityIndex: (slug: string) => number) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const city = path.match(/^\/locations-we-serve\/([^/]+)$/)
  if (city) {
    const i = cityIndex(city[1])
    return i >= 0 && tones[cityTones[i % cityTones.length]].light
  }
  const tone = pageTones[path]
  return tone ? tones[tone].light : false
}
