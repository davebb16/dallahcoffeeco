# CLAUDE.md – Project Guidelines

Read this fully at the start of every session.
You are working in the **Dallah Coffee Co.** site — a React + Vite + TypeScript project. Follow these rules strictly.

## Stack & Tools
- React 19+ (hooks only)
- Vite 8+ for dev/build
- TypeScript 7 (strict, no `any`) — `baseUrl` is not supported; `paths` resolve relative to each tsconfig
- Tailwind CSS v4 (utility-first + `cn` from `@/lib/utils`)
  - Tailwind is loaded via `@tailwindcss/vite` plugin (not PostCSS)
  - `tailwind.config.ts` at project root, referenced from `App.css` via `@config`
  - Animation support via `tailwindcss-animate` + `tw-animate-css`
- **shadcn/ui is the foundation for all UI**:
  - Style: New York, base color: Neutral, icons: Lucide
  - Base every component on shadcn primitives (Button, Card, Input, Dialog, etc.)
  - Add missing shadcn components via CLI: `npx shadcn@latest add [component]`
  - Extend with `cva` for variants when needed
  - Reuse existing custom components from `/src/components/` if they fit
  - shadcn primitives in `/src/components/ui/` may be edited when default styles conflict with the brand
- **Icons**: Lucide (`lucide-react`)
- Routing: TanStack Router (file-based in `/src/routes/`)
  - Pages/layouts in `/src/routes/`
  - Use `<Link />` for internal routes, `<a href>` for external URLs
  - Use `useNavigate`, `<Outlet />`
  - Route tree auto-generates via `@tanstack/router-plugin` — don't edit `routeTree.gen.ts`
  - `npm run build` runs `tsc` before Vite; after adding a route, run `npm run dev` (or `npx vite build`) once so `routeTree.gen.ts` is regenerated before type-checking
- Data: TanStack Query for all fetching, caching, mutations
  - Prefer `useQuery` / `useMutation` / `useSuspenseQuery`
  - Co-locate queries in hooks or components

## Brand & Design System
- **Look**: warm editorial, deliberately not template/AI-looking. Cream header and cream home hero (terracotta type), with terracotta below; inner-page heroes and CTA bands are terracotta with cream type, big uppercase Didone headlines, hairline rules and a vertical side rail in inner-page heroes (text only, no number). NO numbers on labels and NO small kicker labels above section headings (client removed them all; backup in `scroll-assets/before-kicker-removal/`). Avoid: icons in circles, checkmark lists, centered eyebrow+heading+divider stacks, feature cards with "Learn more", gradients, drop shadows.
- **Brand colors** (CSS vars in `App.css`, mapped in `@theme inline`):
  - Terracotta `#a34a19` → `bg-terracotta` / `.bg-terracotta-rich` (inner heroes, CTA band) · Terracotta deep `#7c3611` (hover, dark photo slots)
  - Cream `#f6ecdf` → page background and text on terracotta · Latte `#eadbc6` → alt sections
  - Espresso `#1e1b18` (neutral warm black) → ALL text on cream/latte (headings, labels, kickers, body), footer, menu section · Mocha `#5e5853` (neutral gray) → muted text · Gold `#c89b4a` → legacy, replaced by amber
  - Amber token = gold sampled from the cart's wood (client: "more amber/gold, matching the wood"; token names `amber*`): accent `#d98a2c` (lit wood) → header logo mark (`mark-amber-*.webp`, recoloured to match), small solid accent squares (hero corners, label bullet), active/hover underlines, labels on espresso, review quote marks. Buttons use Tailwind's `amber-500` with espresso text, hover `amber-400` (client decision; white on amber-500 fails AA; a muted brass was tried and rejected). As text on cream use `text-amber-ink` `#8f4f0f` (5.5:1)
  - Teal `#1f4e52` (deep `#173c3f`) → the complementary accent, used SPARINGLY (no longer in the home hero): one full `.bg-teal-soft` band (home reviews, cream text, `data-header-tone="light"`, 8:1). Never on buttons, links or headline words; amber stays the only action color.
  - Client decision: text is neutral/black, not terracotta. Terracotta is for backgrounds only; amber is the accent. On terracotta sections text stays cream (black on terracotta fails AA).
  - Contrast: cream↔terracotta 4.9:1 (AA). Never use reduced-opacity cream text on terracotta.
- **Fonts** (self-hosted via Fontsource, imported in `main.tsx`): Bodoni Moda Variable (`font-display`, headings; `.display` class = uppercase tight hero type) + Jost Variable (`font-sans`, body; `.label` class = small letter-spaced uppercase)
- **Logo**: `LogoMark` (cream pot mark) + `Wordmark` in header; `LogoFull` (cream knockout) on espresso. Original gold logo kept as `logo-400.webp`.
- **Button patterns** (`Button` variants, all pill-shaped uppercase): `default` Tailwind `bg-amber-500` with ESPRESSO semibold text, hover `amber-400` (client decision) (all quote CTAs, on cream and terracotta alike), `cream`, `outline`, `outline-cream`, `outline-amber` (amber border, text in the current colour, fills amber on hover: the HEADER quote button, client: "not so loud"), `dark`. Use `<QuoteButton variant=…>`.
- **Pattern, gradients & motion** (`App.css`): `.pattern` draws overlapping concentric-ring circles, a lace / seigaiha texture taken from the client's reference video (`src/assets/patterns/rings.svg`, 72px tile: keep it small), drifting one tile every 90s (the pseudo-element is oversized by 120px; the section clips). KEEP EVERYTHING SUPER SUBTLE (client): mocha at 0.08 on the home hero, cream at 0.06 on terracotta. No fade on the pattern itself. `.bg-terracotta-rich` is a slowly shifting gradient (24s) whose every stop is terracotta or deeper, so cream text stays AA. `.bg-cream-glow` and `.bg-latte-soft` are static. Pattern is on the home hero, PageHero, CtaBand and the /bookevent header; NOT on the mobile menu (it must scroll). All motion stops under `prefers-reduced-motion`. Rejected pattern options kept: `hex`, `arches`, `stars`, `ogee`, `khatam` .svg.
- **Home hero** = centred layout with the scene photo in an arch (client's screenshot; earlier versions backed up in `scroll-assets/index.tsx.before-*`: `before-brand-hero` = cup, `before-centered-arch` = the "DALLAH COFFEE CO." brand layout). One section, cream `bg-cream` + rings `.pattern` (mocha 0.08) + `.grain` + `.hero-vignette`. Centred: label H1 (amber square), the uppercase Didone headline "Elevate your event" (one line; client; was "Your event deserves / something special") (`.display` + `.hero-title`), intro ("Handcrafted espresso. Top-notch service. Personalized touches. Level up…"), quote button + "See our services" link. Under them a big ARCH (`rounded-t-full`, `overflow-hidden`, hairline cream/40 inner arch) filled with the scene photo `cart-scene-centered.webp` (+ `-1600`; the cart centred in a sunlit setting, olive trees either side; `object-cover`). The arch has the PHOTO'S OWN proportions (`aspect-[2720/1530]`) and the header container's width (84rem, 120rem from 100rem screens), so almost all of the photo shows; from md up the arch rises BEHIND ALL the copy (label, headline, intro, buttons; client), copy z-20, arch z-10. How (`.hero-arch*` in App.css): the photo keeps its place (its top at 6rem − 0.138 × `--photo-w` under the buttons, so the grinder, ~24.6% down the photo, always clears the buttons by ~6.5rem), and above it the arch is extended by `--arch-extra` (= 23.5rem − 0.138W) filled with the photo's own wall colour `#ccb59d`, the photo's top edge fading into it (mask). Re-measure 0.138 and the wall colour if the photo changes. The closed ARCH is narrower than the photo (client: "way too wide"): from md up it is 83% of `--arch-w` (keep `narrow` in useArchWalkIn in step) (`--arch-frame`), while the photo is drawn at `--photo-w` = 1.3 × `--arch-w` (client: bigger cart), centred, and the arch crops its sides. All the overlap maths uses `--photo-w`; `--arch-extra` = 14rem − 0.138 × `--photo-w` sets how high the arch top reaches (about 7.5rem below the label, behind the headline's lower line; lowering it moves only the arch, the photo stays put). Below that, `--arch-drop` (= 0.138 × `--photo-w` − 3.5rem, md+: the arch top sits 3.5rem above the grinder's hopper, whatever the width; to move only the photo, change the photo's margin-top and this offset by the same amount) cuts the closed arch's top down further via the clip-path's top inset `--clip-t` (client: "move it down like a bunch"; `--arch-extra` is already ~0 at common widths, so it can't go lower on its own); it eases to 0 with `--open`, so the open photo is whole. Scroll "walk-in" (client: "like you're walking into that room"; "the cart should stay the same size, but the image within the arch should become full screen"): the frame `.hero-arch-frame` is full-bleed (100vw) with the photo centred at `--photo-w`, and the ARCH SHAPE is a `clip-path: inset(0 --clip-x 0 --clip-x round --clip-r --clip-r 0 0)`. The closed arch is a perfect semicircle (radius = half its width; client tried boxier 0.4 and 0.46 and reverted both; `--clip-r` in CSS and `r0` in the hook must match). `useArchWalkIn` (src/hooks) eases `--clip-x` and `--clip-r` to 0 (smoothstep) over the first 0.8 screen-heights of scroll and sets `--open` (0–1, fades the hairline `.hero-arch-line`), so the arch opens out until the photo spans the screen; the photo never scales. Parallax: the whole `.hero-arch` block drifts down linearly with the scroll, by exactly the amount that puts the photo's BOTTOM EDGE ON THE BOTTOM OF THE SCREEN at the moment the arch is fully open (client: the photo should then fill the screen); the hook measures it (re-measured on resize/load/ResizeObserver) and reserves the same amount as `margin-bottom` on the block so nothing is clipped. The photo never moves inside the frame (that cut off its bottom). Callout (client reference: an "exploded view" label): when the arch is most of the way open (`data-callout` on the frame, set by the hook at p ≥ 0.65; client: draw in sooner) a hairline draws from an amber dot on the dallah in the cart's logo (53.2% × 62% of the photo) up-left to the wall, and the label rises in above/below its horizontal end: "Behind the name" (Didone italic) + "Dallah is the traditional Arabic coffee pot, a symbol of hospitality. We chose the name because it represents the welcoming spirit behind everything we do." (client copy). `.hero-callout*` in App.css; SVG viewBox = the photo (1000 × 562.5); stroke widths in viewBox units (non-scaling-stroke breaks pathLength); cream halo under the espresso line keeps it visible on the black panel. md+ only, aria-hidden. Re-place it if the photo changes. The photo, SVG and label live in `.hero-arch-photo-box` (photo width/offset). CSS defaults draw the closed arch (phones, reduced motion, before JS). A scale-the-whole-arch version was rejected (it enlarged the cart). Headline `.hero-title` on md+: clamp(3.25rem, min(5.8vw, (100svh − 18rem)/6.4), 7.5rem) (client: bigger) (no `w-full` on the img: the utility overrides the width); only its top corners fall outside the curve (client: "show as much of that image as we possibly can"). No band under the arch: the moving band of event types was removed (client; `.marquee` CSS kept). No bottom padding on the hero (client: it showed a band of pattern under the photo); the photo meets the event-types section directly (plain espresso `bg-espresso`, cream text, cream cards; client: "make it black"). The hero is `flow-root` so the arch block's reserved margin-bottom (parallax) stays inside it instead of collapsing out (that clipped the photo and left a gap). On scroll the headline fades. Tried and rejected: the brand layout with the huge name, the latte-art cup, arch colours (terracotta, white, taupe), turquoise/sky glows, mouse-driven motion (motion must just happen), a spinning seal, brass buttons, image "lighting", a darker tan with a glow. Kept for later: the cut-out carts (`cart-overhead*`, `cart-front*`, `scroll/cart-premium`), `.steam`, `.hero-brand*` classes were removed.
- **Home hero**: no vertical side rail; the header floats over it (5rem padding at the top).
- **Phone / Call-Text**: client decision: the phone number appears ONLY in the footer and on the contact page (`/bookevent`). Not in the header, heroes, CTA bands or mobile bar.
- **Scroll & motion system** (client: "smooth like landonorris.com, no awkward points"): Lenis smooth scrolling (`src/hooks/useSmoothScroll.ts`, in the root layout; native scroll underneath, so sticky, CSS scroll timelines and the hero film keep working; paused while a Radix dialog/sheet locks the body; off under reduced motion). Scroll reveals on every page (`src/hooks/useScrollReveal.ts` + `.js-reveal` in App.css): headings, paragraphs, list items, images and accordion items in `main section`s rise and fade in once, staggered; images ease in from a slight zoom. Automatic, no markup needed; add `data-reveal` to reveal another element, `data-reveal-skip` on a section to opt out (the home hero). ONE easing curve site-wide: `var(--ease-out)` (cubic-bezier(0.16,1,0.3,1)); use it for any new motion. Animate only transform and opacity; no blend modes on animated layers.
- **Home hero film** (NOT on the page now; kept for later) (`HeroScrollStory`, 144 WebP frames in `public/scroll/{lg,sm}`, AI-generated video frames: the cart scene → push into the machine → pour → latte art). The push (frames 3–27) is motion-blurred and dips to black, so the film never rests there: when scrolling stops inside the track, the page eases (Lenis, via `getLenis()` from `src/lib/lenis.ts`) to the next REST frame in the direction of travel (`REST_FRAMES` = 0 cart, 48 pour, 96 cup, 126 logo, 143 end; frame 0 = back to the very top). Near each rest frame the track gets `data-chapter` (pour / cup / logo) and a caption rises in at the top left over a cream corner wash (`storyCaptions` in index.tsx; lines reuse site copy, no new claims). The film layer breathes (`.story-breathe`, slow 14s zoom) so something always moves. Frames are drawn with `imageSmoothingQuality: 'high'`. Frames are only 1600px wide: re-export from the original video at 2560px for sharper big screens.
- **Shapes**: `.arch` = arched-top photo frames (echoes the dallah). `.rule-list` = list separated by hairlines. `.dropcap` for story openers.
- **Section max-width**: `max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12` (also available as `.section-container` utility class in `App.css`)
- **Responsive breakpoints**: Mobile-first. `md:` for desktop nav visibility, `lg:` for layout shifts
- **CSS utility classes** (defined in `App.css` `@layer components`): `.section-container`, `.section`, `.display`, `.label`, `.arch`, `.rule-list`, `.prose-copy`, `.dropcap`

## Content rules (from the client brief — strict)
- **Never invent** reviews, ratings, client/venue names, stats, awards, prices or logistics. All business facts live in `src/lib/site.ts`; empty values render as marked placeholders via `<Fill>` / `<Fact>` / `[BRACKETS]` in FAQ text (`src/lib/faqs.ts`). Fill facts there, not in page code.
- **City pages** (`src/lib/locations.ts`): county and nearby cities are set; `venues`, `localNote` and `review` per city stay empty until the owners supply them. Those are what make each page unique, so fill them before launch. Never write local claims (venues, neighbourhoods, events) that the owners haven't confirmed.
- **Gallery** (`src/lib/gallery.ts`): items without `image` render as `PhotoSlot` placeholders. Add real photos by importing them there.
- **Photos**: only real photos supplied by the owners. Missing shots use `<PhotoSlot shot="…">`. No stock photos of people. The cart image on the old site is a render, not a photo, so do not use it as the real cart.
- **Voice**: warm, confident, plain, short sentences. "Elevate"/"unforgettable" at most once site-wide ("Elevate" is now used: the home hero headline, client choice; use neither anywhere else).
- **URLs** never contain city names, except the city pages at `/locations-we-serve/{city}` (client decision). Put "Kansas City" in titles, H1s and copy.
- **SEO**: every route sets `head: () => seo({ title (<60), description (<155), path }, [schemas])` from `@/lib/seo`. One H1 per page. LocalBusiness/FoodService JSON-LD is on the root route; FAQPage JSON-LD on `/faq` only (the home page has no FAQ section).
- Every page has a quote CTA at the top (`PageHero`) and bottom (`CtaBand`).

## Project Structure
```
/src
  /assets/images/       → Image & media assets (import as modules, not URL strings)
  /components/          → Custom composed components (Navbar, HeroSection, Footer, etc.)
  /components/ui/       → shadcn primitives (editable when brand requires it)
  /routes/              → TanStack Router file-based routes
  /hooks/               → Custom hooks (queries, utils) — create as needed
  /lib/                 → Utilities (utils.ts with `cn` helper)
  /types/               → Shared TypeScript types — create as needed
  App.css               → Single CSS entry point (Tailwind, theme vars, base styles)
  main.tsx              → App entry point (imports App.css, sets up Router + QueryClient)
```
- Aliases: `@/*` → `./src/*`
- `App.css` is the sole CSS entry point imported in `main.tsx`

## Existing Components

### Custom (`/src/components/`)
| Component | Purpose |
|---|---|
| `SiteHeader` | Header with NO background colour; its container is 84rem like the page, widening to 120rem from 1600px to match the home hero (client decision; the pill was rejected). It floats over the first section (negative bottom margin = 5rem), so every page's first section must add 5rem top padding (PageHero `pt-32`, /bookevent, home hero `pt-28`, 404). Once scrolled it gains a frosted `backdrop-blur-md` only. Its text and logo adapt to what is behind it: cream text + cream mark over any section marked `data-header-tone="light"`, black text + amber mark otherwise (checked on scroll/resize/route change by bounding boxes of `main section, footer`). **Mark every new terracotta or espresso section with `data-header-tone="light"`.** Nav: Services, Gallery, About, Locations (dropdown of city pages; was "Areas We Serve", client renamed; the URL stays /locations-we-serve), FAQ; no Contact (the quote button goes there); no phone. Full-screen Sheet menu on mobile. Footer still lists Contact. |
| `SiteFooter` | Logo, tagline, phone/email/hours, service area, page links, Instagram/TikTok |
| `MobileCtaBar` | Phone-only sticky bottom bar: Get a quote |
| `CtaButtons` | `QuoteButton`, `PhoneLink` |
| `PageHero` | Inner-page hero with H1, intro, quote CTA, optional `aside` and `breadcrumb` |
| `CtaBand` | Closing terracotta CTA with huge display headline, bottom of every page |
| `Section` | `Rail` (vertical hero rail, desktop; text only). `Kicker` was removed (client: no small labels above headings, no numbers) |
| `FaqAccordion` | shadcn Accordion of `Faq` items (renders `[PLACEHOLDERS]`) |
| `Proof` | `ReviewCard`, `ReviewGrid`, `TrustLine`, `VenueStrip` (placeholders when empty) |
| `Fill` | `Fill`, `Fact`, `RichText`: visible placeholders for missing facts |
| `PhotoSlot` | Labelled placeholder box for a needed real photo |
| `Logo` | `LogoMark`, `LogoFull`, `Wordmark` |
| `SocialIcons` | Instagram/TikTok SVGs (lucide has no brand icons) |
| `HeroScrollStory` | Home hero film: canvas that scrubs the 144-frame image sequence in `public/scroll/{lg,sm}/` with scroll (cart → through the espresso machine → coffee and cream pour → cream draws the logo). The hero `<section>` is sticky inside a 360svh track; the track gets `--story` (0–1) and `data-story-started`, which fade the hero copy and scrim. Off under reduced motion. |

### shadcn Primitives (`/src/components/ui/`)
<!-- List installed shadcn components, e.g.: -->
`button` · `card` · `accordion` · `sheet` · `dialog` (gallery lightbox) · `navigation-menu` (restyled: cream panel, hairline border, no shadow, right-aligned)

## Image Assets (`/src/assets/images/`)
- `mark-cream-*.webp`, `logo-cream-*.webp`: cream knockout logo for dark backgrounds
- `mark-amber-*.webp`: amber mark for cream backgrounds (header)
- `logo-400.webp`: original gold logo, transparent background (from the live site)
- `team-600.webp`, `team-1000.webp`: real photo of baristas at an event (from the live site)
- `public/logo.png` (schema/OG logo) and `public/favicon.png`
- Import images as ES modules: `import img from "@/assets/images/file.webp"`

## Routes (`/src/routes/`)
| Route file | Path | Purpose |
|---|---|---|
| `__root.tsx` | (layout) | Root layout — wraps all pages with Navbar + Footer |
| `index.tsx` | `/` | Home: hero, event types ("What we pour for", first after the hero, four cards in a row linking to /services#…), the service / what's included, how it works, story, reviews, areas, CTA. No menu and no FAQ on the home page (client) |
| `services.tsx` | `/services` | Anchors `#weddings`, `#corporate`, `#brand-activations`, `#private-events`, `#menu`, `#pricing` |
| `about.tsx` | `/about` | Founders' story, meaning of "Dallah", values |
| `locations-we-serve.tsx` | `/locations-we-serve` | Hub: cities by state (each links to its city page), travel policy, venues, map |
| `locations-we-serve_.$city.tsx` | `/locations-we-serve/{slug}` | One page per city (16), data from `src/lib/locations.ts`: hero + breadcrumb, local note + venues, events, planning facts, price + local review, city FAQ, nearby cities. JSON-LD: FAQPage, BreadcrumbList, Service. Unknown slug → 404 |
| `gallery.tsx` | `/gallery` | Filterable photo grid (data in `src/lib/gallery.ts`), lightbox for real photos, Instagram link |
| `faq.tsx` | `/faq` | Grouped FAQ (data in `src/lib/faqs.ts`) |
| `bookevent.tsx` | `/bookevent` | Flashquotes form iframe + contact details ("Contact" in nav) |
| `contact.tsx` | `/contact` | Redirects to `/bookevent` (keeps the old URL working) |

## Rules
- Always TypeScript + responsive + accessible (ARIA where needed)
- No inline styles, no `!important`, no raw div/button soup
- Use `cn` for class merging
- Handle loading/error states properly (especially with TanStack Query)
- External links use `<a href>`, internal links use TanStack Router `<Link to>`
- Always run `npm run build` after changes to verify TypeScript + Vite pass
- For new pages from images/screenshots/designs:
  1. Analyze attached image for design, content, and structure
  2. Describe layout & map to shadcn + existing/custom components
  3. Add missing/needed shadcn components via CLI: `npx shadcn@latest add [component]`

When in doubt, ask for clarification.
Update this file as conventions, component listings, and structures evolve.
