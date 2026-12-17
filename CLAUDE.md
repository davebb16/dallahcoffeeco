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
  - Amber token = gold sampled from the cart's wood (client: "more amber/gold, matching the wood"; token names `amber*`): accent `#d98a2c` (lit wood; a lighter `#e69c3e` was tried and reverted) → header logo mark (`mark-amber-*.webp`, recoloured to match), small solid accent squares (hero corners, label bullet), active/hover underlines, labels on espresso, review quote marks. Buttons use Tailwind's `amber-500` with espresso text, hover `amber-400` (client decision; one shade lighter, `amber-400`, was tried and reverted; a muted brass was tried and rejected). As text on cream use `text-amber-ink` `#8f4f0f` (5.5:1)
  - Teal `#1f4e52` (deep `#173c3f`) → the complementary accent, used SPARINGLY (no longer in the home hero): one full `.bg-teal-soft` band (home reviews, cream text, `data-header-tone="light"`, 8:1). Never on buttons, links or headline words; amber stays the only action color.
  - Client decision: text is neutral/black, not terracotta. Terracotta is for backgrounds only; amber is the accent. On terracotta sections text stays cream (black on terracotta fails AA).
  - Contrast: cream↔terracotta 4.9:1 (AA). Never use reduced-opacity cream text on terracotta.
- **Fonts** (self-hosted via Fontsource, imported in `main.tsx`): Bodoni Moda Variable (`font-display`, headings; `.display` class = uppercase tight hero type) + Jost Variable (`font-sans`, body; `.label` class = small letter-spaced uppercase)
- **Logo**: header = `Wordmark` ONLY ("DALLAH" in Didone caps over "COFFEE CO." in small letter-spaced Didone caps, not italic; client) (client; the pot graphic is the star of the hero photo and the favicon; `LogoMark` is kept in Logo.tsx, unused); `LogoFull` (cream knockout) on espresso. Original gold logo kept as `logo-400.webp`.
- **Button patterns** (`Button` variants, all pill-shaped uppercase): `default` Tailwind `bg-amber-500` with ESPRESSO semibold text, hover `amber-400` (client decision) (all quote CTAs, on cream and terracotta alike), `cream`, `outline`, `outline-cream`, `outline-amber` (amber border, text in the current colour, fills amber on hover; was the header button, now unused), `white` (white pill, espresso text: the HOME HERO quote button, client), `dark`. The HEADER quote button is the solid amber `default` (client, after trying the outline). Use `<QuoteButton variant=…>`.
- **Pattern, gradients & motion** (`App.css`): `.pattern` draws overlapping concentric-ring circles, a lace / seigaiha texture taken from the client's reference video (`src/assets/patterns/rings.svg`, 72px tile: keep it small), drifting one tile every 90s (the pseudo-element is oversized by 120px; the section clips). KEEP EVERYTHING SUPER SUBTLE (client): mocha at 0.08 on the home hero, cream at 0.06 on terracotta. No fade on the pattern itself. `.bg-terracotta-rich` is a slowly shifting gradient (24s) whose every stop is terracotta or deeper, so cream text stays AA. `.bg-cream-glow` and `.bg-latte-soft` are static. Pattern is on the home hero, PageHero, CtaBand and the /bookevent header; NOT on the mobile menu (it must scroll). All motion stops under `prefers-reduced-motion`. Rejected pattern options kept: `hex`, `arches`, `stars`, `ogee`, `khatam` .svg.
- **Home hero** = the "brand" layout (client screenshot, restored Dec 2026; the centred "Elevate your event" headline version is backed up in `scroll-assets/index.tsx.before-brand-restore` + `App.css.before-brand-restore`). One section (`.hero-brand-scope`), cream `bg-cream` + rings `.pattern` (mocha 0.08) + `.grain` + `.hero-vignette`, small amber squares in the top corners. Top, centred: label H1 (amber square) and the headline "ELEVATE YOUR EVENT" huge (client; the screenshot had the name "DALLAH COFFEE CO.") (`.hero-brand`, `--brand-size` clamp(2rem, 6.3vw, 9.5rem), nowrap). Under it the scene photo `cart-scene-centered.webp` (+ `-1600`) in an ARCH that rises behind the name (copy z-20, arch z-10). Under the headline the intro as ONE line ("Handcrafted espresso… premium coffee experience.", nowrap from lg). The quote button (`white` variant) is centred at the foot of the first screen (lg+: absolute at `top: 100svh − 7rem`, over the cart's panel; below the photo on smaller screens) and fades out over the first 22svh of scroll (`.hero-scroll-fade`). The bottom-left tagline "Your event deserves something special" was dropped in this version (client test). Arch maths, ALL SIZES (client: "the same scroll thing on all sizes"; `.hero-arch*` in App.css, commented there): `--photo-w` = 165vw on phones, 140vw from 40rem, and from md `clamp(100vw, (100svh − 14rem) × 2.4, 140vw)` (at least a screen wide so the opened frame fills the width; bigger on tall screens so the cart reaches down the first screen); `--arch-extra` = max(0, 100lvh − photo height) adds wall colour ABOVE the photo so the opened frame is always a full screen tall (phones, portrait tablets, tall monitors), the photo's top fading into it (mask 38% below md, 14% from md); margin-top puts the grinder (0.138 × `--photo-w` down the photo) `--grinder-gap` under the copy; `--arch-drop` = arch-extra + 0.138 × photo-w − `--arch-rise` cuts the closed arch's top (phones: 1.5rem above the grinder, with `--grinder-gap` 3.25rem; to move only the photo, change both by the same amount; md+: 1.75rem + 0.85 × `--brand-size`, about 2rem under the top of the headline's capitals); `--arch-frame` = the closed arch width (phones 1.0 = the full container width, 40rem 0.75, md+ 0.6 of the container, widened from md to fit the cart: ≥ 0.56 × photo-w, ≤ 100vw − 2rem) and a perfect semicircle; useArchWalkIn measures it via the hidden `.hero-arch-sizer`. The headline wraps on phones (nowrap from md; phone size clamp(2.4rem, 11vw, 4rem), line-height 1.35 on phones). Phones: the label H1 stays ONE line (min(0.8rem, 2.3vw), tracking 0.1em), the quote button is centred under the intro (no services link), and the floating MobileCtaBar button only appears once the hero photo has scrolled off the screen (other pages: past 40px). The white quote button is md+ only (phones have the sticky MobileCtaBar), at `top: min(100svh − 7rem, 46rem)`. Tested at 390×844, 768×1024, 1024×768, 1280×800, 1440×779, 1920×1080 (scaled iframes; resizing the Chrome window does not change its viewport). iPhone performance: the walk-in DRIFT is a CSS scroll-driven animation (`.hero-arch.is-scroll-driven` in App.css: `arch-drift` transform, `animation-timeline: scroll(root)`, range 0 → `--arch-span`; the hook measures `--arch-span`, `--arch-drift`, margin-bottom and drives the drift itself only without scroll timelines; a script-driven drift lagged the iPhone's scroll and was choppy). The arch OPENING (`--open` on the frame, smoothstep) stays in the hook everywhere: animating `--open` from a scroll timeline (registered @property) broke the arch entirely in iPhone Safari. `--clip-x`/`--clip-r` are derived from `--open` in CSS. `.hero-arch` has `will-change: transform` and `.hero-arch-photo-box` its own layer (`translateZ(0)`) so the opening clip does not repaint the masked photo each frame. Re-measure 0.138 and the wall colour `#ccb59d` if the photo changes. Scroll "walk-in" (client: "like you're walking into that room"; "the cart should stay the same size, but the image within the arch should become full screen"): the frame `.hero-arch-frame` is full-bleed (100vw) with the photo centred at `--photo-w`, and the ARCH SHAPE is a `clip-path: inset(0 --clip-x 0 --clip-x round --clip-r --clip-r 0 0)`. The closed arch is a perfect semicircle (radius = half its width; client tried boxier 0.4 and 0.46 and reverted both; `--clip-r` in CSS and `r0` in the hook must match). `useArchWalkIn` (src/hooks) eases `--clip-x` and `--clip-r` to 0 (smoothstep) over the first 0.55 screen-heights of scroll (0.45 was tried; client then asked for the photo to move a bit slower); NO hold after it opens (client: no point where scrolling seems stuck; a 0.35-screen hold was tried and removed, `hold` option defaults to 0) and sets `--open` (0–1, fades the hairline `.hero-arch-line`), so the arch opens out until the photo spans the screen; the photo never scales. Parallax: the whole `.hero-arch` block drifts down linearly with the scroll, by exactly the amount that puts the photo's BOTTOM EDGE ON THE BOTTOM OF THE SCREEN at the moment the arch is fully open (client: the photo should then fill the screen); the hook measures it (re-measured on resize/load/ResizeObserver; screen height read off the hidden 100lvh `.hero-vh-probe`, never `innerHeight`, which changes while the iPhone toolbar slides and made the photo jump; it never clears the transform to measure) and reserves the same amount as `margin-bottom` on the block so nothing is clipped. The photo never moves inside the frame (that cut off its bottom). Callout (client reference: an "exploded view" label): when the arch is most of the way open (`data-callout` on the frame, set by the hook at p ≥ 0.5 (half open; client: "show up sooner"), line 0.7s then text after 0.35s; client: draw in sooner) a hairline draws from an amber dot on the dallah in the cart's logo (53.2% × 62% of the photo) up-left to the wall, and the label rises in above/below its horizontal end: "Behind the Name" (title case, Didone, upright; client) + "Dallah is the traditional Arabic coffee pot, a symbol of hospitality. We chose the name because it represents the welcoming spirit behind everything we do." (client copy). `.hero-callout*` in App.css; SVG viewBox = the photo (1000 × 562.5); stroke widths in viewBox units (non-scaling-stroke breaks pathLength); cream halo under the espresso line keeps it visible on the black panel. Two layouts: landscape screens from 64rem (`min-aspect-ratio: 5/4`) put the text on the wall LEFT of the cart (`.hero-callout-side` path); otherwise (phones, portrait tablets) the text is centred ABOVE the cart on the tall wall and the line runs straight up to it (`.hero-callout-up` path, end x 500 = screen centre). All sizes, aria-hidden. Re-place it if the photo changes. The photo, SVG and label live in `.hero-arch-photo-box` (photo width/offset). Steam: a `.steam` SVG (three blurred wisps, staggered 5.4s loop, blur 3.5px ON THE SVG, not its paths: Safari draws filters on SVG children on the CPU every frame and the hero stuttered on iPhone; peak opacity 0.4; client: "subtle") sits in the same box over the espresso machine's cup tray (left 45.2%, top 21%, 5% × 16% of the photo); off under reduced motion; re-place it if the photo changes. CSS defaults draw the closed arch (reduced motion, before JS). A scale-the-whole-arch version was rejected (it enlarged the cart). Headline `.hero-title` on md+: clamp(3.25rem, min(5.8vw, (100svh − 18rem)/6.4), 7.5rem) (client: bigger) (no `w-full` on the img: the utility overrides the width); only its top corners fall outside the curve (client: "show as much of that image as we possibly can"). No band under the arch: the moving band of event types was removed (client; `.marquee` CSS kept). No bottom padding on the hero (client: it showed a band of pattern under the photo); the photo meets the event-types section directly (plain espresso `bg-espresso`, cream text, cream cards; client: "make it black"). The hero is `flow-root` so the arch block's reserved margin-bottom (parallax) stays inside it instead of collapsing out (that clipped the photo and left a gap). On scroll the headline fades. Tried and rejected: the brand layout with the huge name, the latte-art cup, arch colours (terracotta, white, taupe), turquoise/sky glows, mouse-driven motion (motion must just happen), a spinning seal, brass buttons, image "lighting", a darker tan with a glow. Kept for later: the cut-out carts (`cart-overhead*`, `cart-front*`, `scroll/cart-premium`), `.hero-brand*` classes were removed.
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
| `SiteHeader` | Header with NO background colour; its container is 84rem like the page, widening to 120rem from 1600px to match the home hero (client decision; the pill was rejected). It floats over the first section (negative bottom margin = 5rem), so every page's first section must add 5rem top padding (PageHero `pt-32`, /bookevent, home hero `pt-[5.25rem]` on phones and `pt-28` from md, 404). Once scrolled it gains a frosted `backdrop-blur-md` only. Its text and logo adapt to what is behind it: cream text + cream mark over any section marked `data-header-tone="light"`, black text + amber mark otherwise (checked on scroll/resize/route change by bounding boxes of `main section, footer`). **Mark every new terracotta or espresso section with `data-header-tone="light"`.** Nav: Services, Gallery, About, Locations (dropdown of city pages; was "Areas We Serve", client renamed; the URL stays /locations-we-serve), FAQ; no Contact (the quote button goes there); no phone. Full-screen Sheet menu on mobile, in the SAME font as the desktop nav (Jost uppercase, 0.2em tracking, text-base, cities text-sm, small labels 0.7rem; current page = amber underline; client). Footer still lists Contact. |
| `SiteFooter` | Logo, tagline, phone/email/hours, service area, page links, Instagram/TikTok |
| `MobileCtaBar` | Phone-only FLOATING quote button at the bottom (no bar/background, client); slides up once the visitor scrolls past 40px; on the home page only once the hero photo (`.hero-arch-frame`) has scrolled fully off the screen (client) |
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
- `mark-amber-*.webp`: amber mark for cream backgrounds (no longer in the header; kept)
- `logo-400.webp`: original gold logo, transparent background (from the live site)
- `team-600.webp`, `team-1000.webp`: real photo of baristas at an event (from the live site)
- `public/logo.png` (schema/OG logo). Favicons (client): the dallah pot alone as a SOLID flat-gold silhouette (no inner texture; the handle's opening kept), turned UPRIGHT (the logo pours at ~42°), with padding (~16–20% per side), on an espresso `#1e1b18` square; cut from `scroll-assets/source/dallah-logo-gold.png`, the coffee stream cut at the spout: `favicon.ico` (16/32/48), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180, square, no transparency), `icon-192.png`, `icon-512.png`, `icon-512-maskable.png`, listed in `site.webmanifest`; all linked in `index.html`. Regenerate with `python3 scroll-assets/make-favicons.py scroll-assets/source/dallah-logo-gold.png public` (needs Pillow). Old favicon kept as `scroll-assets/favicon-old.png`.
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
