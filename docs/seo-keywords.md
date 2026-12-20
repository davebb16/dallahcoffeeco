# Keyword map: Dallah Coffee Co. (Dec 17, 2026)

No paid keyword tool was used, so there are no search-volume numbers here. The terms below are the
ones that the Kansas City competitors target in their page titles, H1s and city pages (Phase 2 Coffee
Co., phase2coffeeco.com; Goodhart Coffee Catering, goodhartcoffeecatering.com, which has no Kansas
City page) and that show up on the Kansas City search results pages (The Knot, Eventective, Zola,
VisitKC). Check volumes in Google Search Console or Keyword Planner once the site is live.

## Core Kansas City terms (home page)

| Term | Where it is used |
| --- | --- |
| coffee cart catering Kansas City | home `<title>`, home H1 |
| coffee cart Kansas City | home meta description (the home H2s below were removed with the lower home sections, Dec 18) |
| mobile espresso bar Kansas City | home meta description, H2 "A mobile espresso bar for Kansas City events" |
| coffee catering Kansas City | H2 "Coffee catering across the Kansas City metro" |
| mobile coffee bar / mobile coffee catering | home copy, city pages |
| espresso bar catering | city pages, services |
| coffee cart rental | city pages |

## Event terms (services page sections)

| Term | Where it is used |
| --- | --- |
| wedding coffee bar Kansas City | services weddings copy, city event list |
| corporate coffee catering Kansas City | services corporate copy |
| brand activation coffee cart | services brand activations section |
| coffee cart for events / party coffee cart | services private and community section |

## City pages (`/locations-we-serve/{city}`)

Every city page targets the same pattern, with the city filled in:

- `<title>`: "{City} Coffee Cart Catering | Dallah Coffee Co."
- H1: "{City} Coffee Cart Catering"
- Meta: "Coffee cart catering in {City}, {ST}: a mobile espresso bar for weddings, corporate and private events…"
- H2s: "Coffee catering in {City}, {ST}", "A mobile coffee bar for {City} events", "{City} coffee cart FAQ"
- Copy: "coffee cart rental or espresso bar catering in {City}"
- FAQ: "How much is a coffee cart in {City}, {ST}?", "Do you bring the coffee cart to {City}?"

What still makes each city page unique (and what Google wants from it): the `venues`, `localNote` and
`review` per city in `src/lib/locations.ts`. Fill those from real events before launch.

## Dec 20 update: service pages and city pages

Research: live Google results for Kansas City coffee catering searches (The Knot, WeddingWire, Zola,
Eventective, VisitKC, Thumbtack, Best Food Trucks listings and the competitors). The terms those
ranking pages use: coffee cart catering, mobile coffee cart, mobile coffee bar, espresso cart, mobile
espresso bar, coffee bar rental, coffee cart rental, latte bar, coffee catering, plus event terms
("coffee cart for wedding", "coffee bar for party", "corporate coffee catering"). Still no volume
numbers: check Search Console / Keyword Planner after launch.

### Service pages (`src/lib/services.ts`)

| Page | Title | H1 | Main H2s |
| --- | --- | --- | --- |
| /services/weddings | Wedding Coffee Bar & Cart Kansas City | Wedding Coffee Bar & Cart Catering in Kansas City | A wedding coffee bar, from the shower to the reception · Wedding coffee cart pricing · Wedding coffee cart FAQ |
| /services/corporate-events | Corporate Coffee Catering Kansas City | Corporate Coffee Catering in Kansas City | Corporate coffee catering for every company event · Coffee cart brand activations · Corporate coffee catering pricing / FAQ |
| /services/private-events | Party Coffee Cart Rental Kansas City | Party & Private Event Coffee Cart in Kansas City | A coffee cart for parties and community events · Party coffee cart pricing / FAQ |

Every service page: intro names "mobile espresso bar" / "mobile coffee bar" + Kansas City; "Our espresso
bar menu"; a 4-question FAQ (`serviceFaqs`: cost, drinks, personalization, areas; answers from confirmed
facts only) with FAQPage JSON-LD; Service + BreadcrumbList JSON-LD (`src/lib/serviceSchemas.ts`).

### City pages

Title "{City}, {ST} Coffee Cart Catering | Dallah Coffee Co." (falls back to "| Dallah" past 60
characters, e.g. North Kansas City). Meta: "coffee cart catering … mobile espresso bar and coffee bar rental".
Intro adds "coffee bar rental". Event lines name the city ("A wedding coffee bar for … in {City}",
"Corporate coffee catering for {City} …", "A party coffee cart for … in {City}"). H2 "{City} coffee cart
pricing" over the price; "Coffee cart rental in {City} starts at $850". FAQ adds "Can I book the mobile
espresso bar for a wedding or corporate event in {City}?" and "What drinks are on the coffee cart menu?".

Not used, on purpose: "coffee truck" (Dallah is a cart; claiming a truck would be false) and invented
local claims. The biggest remaining win is still real local content per city (venues, a note, a review).

### Price placement (Dec 20)

Competitors checked: Phase 2 never shows a price on its home page; it repeats one range in cost FAQs
and once in a pricing section on service and city pages. Goodhart shows none on home or FAQ, one range
on /pricing, tiers in one cost FAQ on its city page. Dallah now (client chose "option A", like Goodhart): the price only on /bookevent and in the /faq cost
answer; service and city pages keep their "{…} pricing" H2 and cost FAQ question, answered with "custom
quote within one hour" and no number.
