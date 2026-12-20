import type { Faq } from '@/lib/faqs'
import type { Review } from '@/lib/site'
import { menu, serviceAreas } from '@/lib/site'

/**
 * One page per city in `serviceAreas` at /locations-we-serve/{slug}.
 *
 * RULE: never invent local facts. `venues`, `localNote` and `review` stay
 * empty until the owners supply them; empty values render as placeholders.
 * These three fields are what make each city page different from the rest,
 * so fill them before launch.
 */

export type CityName = (typeof serviceAreas.missouri)[number] | (typeof serviceAreas.kansas)[number]

type CityDetails = {
  county: string
  /** Neighbouring cities from our service list, closest first. */
  nearby: CityName[]
  /** Venues served in this city, listed only with the venue's permission. */
  venues: string[]
  /** One or two sentences in the owners' words about events here. */
  localNote: string
  /** A real review from an event in this city. */
  review: Review | null
}

const local = { venues: [], localNote: '', review: null }

const details: Record<CityName, CityDetails> = {
  // Missouri
  'Kansas City': {
    county: 'Jackson County',
    nearby: ['North Kansas City', 'Raytown', 'Independence', 'Gladstone'],
    ...local,
  },
  "Lee's Summit": { county: 'Jackson County', nearby: ['Raytown', 'Blue Springs', 'Independence'], ...local },
  'Blue Springs': { county: 'Jackson County', nearby: ['Independence', "Lee's Summit", 'Raytown'], ...local },
  Independence: { county: 'Jackson County', nearby: ['Blue Springs', 'Raytown', 'Kansas City'], ...local },
  'North Kansas City': { county: 'Clay County', nearby: ['Kansas City', 'Gladstone', 'Liberty'], ...local },
  Liberty: { county: 'Clay County', nearby: ['Gladstone', 'North Kansas City', 'Kansas City'], ...local },
  Gladstone: { county: 'Clay County', nearby: ['North Kansas City', 'Liberty', 'Kansas City'], ...local },
  Raytown: { county: 'Jackson County', nearby: ['Kansas City', 'Independence', "Lee's Summit"], ...local },
  // Kansas
  'Overland Park': { county: 'Johnson County', nearby: ['Leawood', 'Olathe', 'Lenexa', 'Prairie Village'], ...local },
  Olathe: { county: 'Johnson County', nearby: ['Lenexa', 'Overland Park', 'Shawnee'], ...local },
  Leawood: { county: 'Johnson County', nearby: ['Overland Park', 'Prairie Village', 'Kansas City'], ...local },
  Shawnee: { county: 'Johnson County', nearby: ['Lenexa', 'Mission', 'Olathe'], ...local },
  Lenexa: { county: 'Johnson County', nearby: ['Shawnee', 'Olathe', 'Overland Park'], ...local },
  'Prairie Village': {
    county: 'Johnson County',
    nearby: ['Mission', 'Leawood', 'Roeland Park', 'Overland Park'],
    ...local,
  },
  Mission: { county: 'Johnson County', nearby: ['Roeland Park', 'Prairie Village', 'Shawnee'], ...local },
  'Roeland Park': { county: 'Johnson County', nearby: ['Mission', 'Prairie Village', 'Overland Park'], ...local },
}

export type City = CityDetails & {
  name: CityName
  slug: string
  state: 'MO' | 'KS'
  stateName: 'Missouri' | 'Kansas'
}

export const citySlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export const cities: City[] = [
  ...serviceAreas.missouri.map((name) => ({ name, state: 'MO' as const, stateName: 'Missouri' as const })),
  ...serviceAreas.kansas.map((name) => ({ name, state: 'KS' as const, stateName: 'Kansas' as const })),
].map((c) => ({ ...c, slug: citySlug(c.name), ...details[c.name] }))

export const getCity = (slug: string) => cities.find((c) => c.slug === slug)
export const cityByName = (name: CityName) => cities.find((c) => c.name === name)!

/** Questions people in this city ask (asked on the competitors' city pages), answered with the old site's facts. */
export function cityFaqs(city: City): Faq[] {
  const where = `${city.name}, ${city.state}`
  return [
    {
      id: 'serve-here',
      q: `Do you bring the coffee cart to ${city.name}?`,
      a: `Yes. ${city.name} is part of our service area in ${city.county}, and we serve Kansas City and the surrounding areas in Missouri and Kansas.`,
    },
    {
      id: 'cost-here',
      q: `How much is a coffee cart in ${where}?`,
      // No number here (client, Dec 20, "option A": the price shows only on /bookevent and /faq).
      a: `Every quote is custom to your event. Send us your ${city.name} event details and we'll reply with your price within one hour, seven days a week.`,
    },
    {
      id: 'events-here',
      q: `Can I book the mobile espresso bar for a wedding or corporate event in ${city.name}?`,
      a: `Yes. We bring the coffee cart to weddings, corporate events, brand activations and private parties in ${city.name} and across the Kansas City metro.`,
    },
    {
      id: 'drinks-here',
      q: 'What drinks are on the coffee cart menu?',
      a: `Handcrafted drinks made fresh at your event: ${menu.espresso.join(', ').toLowerCase()}, matcha lattes, specialty lattes and seasonal flavors, with whole or oat milk.`,
    },
    {
      id: 'quote-speed',
      q: 'How quickly will I hear back?',
      a: 'Within one hour, seven days a week.',
    },
  ]
}
