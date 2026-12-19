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
