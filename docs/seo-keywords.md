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
