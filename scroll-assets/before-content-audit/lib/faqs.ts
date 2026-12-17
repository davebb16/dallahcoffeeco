import { menu, site, startingPriceLabel } from '@/lib/site'

/**
 * FAQ content. Text inside [SQUARE BRACKETS] renders as a marked placeholder
 * and is stripped from FAQPage schema. Fill the matching value in site.ts.
 */
export type Faq = { id: string; q: string; a: string }

const v = (value: string, label: string) => value || `[${label}]`
const properNouns = new Set(['Biscoff'])
const lower = (s: string) => (properNouns.has(s) ? s : s.toLowerCase())
const list = (items: readonly string[]) => {
  const words = items.map(lower)
  return words.length > 1
    ? `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`
    : (words[0] ?? '')
}

const faq = {
  cost: {
    id: 'cost',
    q: 'How much does a coffee cart cost in Kansas City?',
    a: `Our packages start at ${startingPriceLabel}. That includes a fully staffed espresso bar, professional baristas, setup, cleanup, cups and all beverage ingredients. Your final price depends on your event. ${v(site.priceFactors, 'ADD WHAT RAISES THE PRICE, e.g. hours of service, guest count, travel, add-ons')} Send us your details and we'll reply with a quote within one hour.`,
  },
  included: {
    id: 'included',
    q: "What's included in a coffee cart package?",
    a: `Everything for a full espresso bar: the cart, the espresso machine, professional baristas, setup, cleanup, cups, milk, syrups and coffee. Your guests never pay at the cart. ${v(site.packageIncludes, 'ADD WHAT THE $850 PACKAGE COVERS, e.g. hours of service and guest count')}`,
  },
  leadTime: {
    id: 'lead-time',
    q: 'How far ahead should I book?',
    a: `${v(site.leadTime, 'ADD BOOKING LEAD TIME')} Popular dates fill first, so reach out as soon as you know yours. Have an event coming up soon? Ask anyway. We reply within one hour.`,
  },
  deposit: {
    id: 'deposit',
    q: 'Do you require a deposit?',
    a: `${v(site.depositTerms, 'ADD DEPOSIT TERMS')} Your quote spells out the deposit and the balance before you commit.`,
  },
  cancellation: {
    id: 'cancellation',
    q: 'What is your cancellation policy?',
    a: v(site.cancellationPolicy, 'ADD CANCELLATION POLICY'),
  },
  drinksPerHour: {
    id: 'drinks-per-hour',
    q: 'How many drinks can you serve per hour?',
    a: `One cart serves about ${v(site.drinksPerHour, 'N')} drinks per hour. Every drink is made to order by a professional barista.`,
  },
  capacity: {
    id: 'guest-capacity',
    q: 'How many guests can you serve?',
    a: `It depends on how long we serve and how many of your guests want coffee. One cart makes about ${v(site.drinksPerHour, 'N')} drinks per hour. Tell us your guest count and we'll plan the right amount of service time.`,
  },
  menu: {
    id: 'menu',
    q: 'What drinks do you serve?',
    a: `Our espresso bar serves ${list(menu.espresso)}, plus ${list(menu.specialty)}. Choose whole or oat milk. Flavors include ${list(menu.syrups)}, with pumpkin pie as a seasonal favorite.`,
  },
  dietary: {
    id: 'dietary',
    q: 'Do you have dairy-free options?',
    a: 'Yes. We offer oat milk as well as whole milk. If a guest has a food allergy, mention it in your quote request and we will go over the ingredients with you.',
  },
  pay: {
    id: 'guests-pay',
    q: 'Do guests pay for their drinks?',
    a: 'No. You book the package and your guests enjoy their drinks. No one pays at the cart.',
  },
  spacePower: {
    id: 'space-power',
    q: 'How much space and power do you need?',
    a: `The cart needs ${v(site.spaceNeeded, 'ADD SPACE NEEDED')} and ${v(site.powerNeeded, 'ADD POWER NEEDED')}. Share your venue when you request a quote and we'll confirm the setup with you.`,
  },
  indoorOutdoor: {
    id: 'indoor-outdoor',
    q: 'Can you serve indoors and outdoors?',
    a: 'Yes. We serve at indoor and outdoor events. Let us know about your space when you request a quote so we can plan the setup.',
  },
  travel: {
    id: 'travel',
    q: 'Do you travel outside Kansas City?',
    a: `We serve the Kansas City metro on both sides of the state line, from Liberty and Lee's Summit to Overland Park and Olathe. We travel beyond these areas on request. ${v(site.travelPolicy, 'ADD TRAVEL POLICY')}`,
  },
  insurance: {
    id: 'insurance',
    q: 'Are you insured?',
    a: v(site.insured, 'INSURED: YES/NO, AND WHETHER A CERTIFICATE OF INSURANCE IS AVAILABLE'),
  },
  customize: {
    id: 'customization',
    q: 'How does customization work?',
    a: `Pick from branded cups and sleeves, a custom cart wrap, latte-art printing and custom menu boards. Send us your logo, monogram or colors. We share a mockup, you approve it, and we bring it all to your event. ${v(site.brandedLeadTime, 'ADD LEAD TIME FOR BRANDED ITEMS')}`,
  },
  latteArt: {
    id: 'latte-art-printing',
    q: 'Can you print our logo on the drinks?',
    a: 'Yes. Personalized latte-art printing puts a logo, monogram or photo right on the foam. It works for wedding monograms, company logos and brand launches alike.',
  },
} satisfies Record<string, Faq>

export const faqGroups: { heading: string; id: string; items: Faq[] }[] = [
  {
    heading: 'Pricing & booking',
    id: 'pricing-booking',
    items: [faq.cost, faq.included, faq.leadTime, faq.deposit, faq.cancellation],
  },
  {
    heading: 'Drinks & guests',
    id: 'drinks-guests',
    items: [faq.drinksPerHour, faq.capacity, faq.menu, faq.dietary, faq.pay],
  },
  {
    heading: 'Setup & logistics',
    id: 'setup-logistics',
    items: [faq.spacePower, faq.indoorOutdoor, faq.travel, faq.insurance],
  },
  {
    heading: 'Customization',
    id: 'customization-faq',
    items: [faq.customize, faq.latteArt],
  },
]

export const allFaqs = faqGroups.flatMap((g) => g.items)

export const homeFaqs: Faq[] = [
  faq.cost,
  faq.included,
  faq.drinksPerHour,
  faq.spacePower,
  faq.leadTime,
]
