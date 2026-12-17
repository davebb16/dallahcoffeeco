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
- **Look**: warm editorial, deliberately not template/AI-looking. Cream header and cream home hero (terracotta type), with terracotta below; inner-page heroes and CTA bands are terracotta with cream type, big uppercase Didone headlines, letter-spaced uppercase labels, hairline rules, numbered kickers ("02 — The service") and a vertical side rail in heroes. Avoid: icons in circles, checkmark lists, centered eyebrow+heading+divider stacks, feature cards with "Learn more", gradients, drop shadows.
- **Brand colors** (CSS vars in `App.css`, mapped in `@theme inline`):
  - Terracotta `#a34a19` → `bg-terracotta` / `.bg-terracotta-rich` (inner heroes, CTA band, section under the home hero) · Terracotta deep `#7c3611` (hover, dark photo slots)
  - Cream `#f6ecdf` → page background and text on terracotta · Latte `#eadbc6` → alt sections
  - Espresso `#1e1b18` (neutral warm black) → ALL text on cream/latte (headings, labels, kickers, body), footer, menu section · Mocha `#5e5853` (neutral gray) → muted text · Gold `#c89b4a` → legacy, replaced by amber
  - Amber token = gold sampled from the cart's wood (client: "more amber/gold, matching the wood"; token names `amber*`): accent `#d98a2c` (lit wood) → header logo mark (`mark-amber-*.webp`, recoloured to match), small solid accent squares (hero corners, label bullet), active/hover underlines, labels on espresso, review quote marks. Buttons use Tailwind's `amber-500` with espresso text, hover `amber-400` (client decision; white on amber-500 fails AA). As text on cream use `text-amber-ink` `#8f4f0f` (5.5:1)
  - Teal `#1f4e52` (deep `#173c3f`) → the complementary accent, used SPARINGLY (no longer in the home hero): one full `.bg-teal-soft` band (home reviews, cream text, `data-header-tone="light"`, 8:1). Never on buttons, links or headline words; amber stays the only action color.
  - Client decision: text is neutral/black, not terracotta. Terracotta is for backgrounds only; amber is the accent. On terracotta sections text stays cream (black on terracotta fails AA).
  - Contrast: cream↔terracotta 4.9:1 (AA). Never use reduced-opacity cream text on terracotta.
- **Fonts** (self-hosted via Fontsource, imported in `main.tsx`): Bodoni Moda Variable (`font-display`, headings; `.display` class = uppercase tight hero type) + Jost Variable (`font-sans`, body; `.label` class = small letter-spaced uppercase)
- **Logo**: `LogoMark` (cream pot mark) + `Wordmark` in header; `LogoFull` (cream knockout) on espresso. Original gold logo kept as `logo-400.webp`.
- **Button patterns** (`Button` variants, all pill-shaped uppercase): `default` Tailwind `bg-amber-500` with ESPRESSO semibold text, hover `amber-400` (client decision) (all quote CTAs, on cream and terracotta alike), `cream`, `outline`, `outline-cream`, `dark`. Use `<QuoteButton variant=…>`.
- **Pattern, gradients & motion** (`App.css`): `.pattern` draws overlapping concentric-ring circles, a lace / seigaiha texture taken from the client's reference video (`src/assets/patterns/rings.svg`, 72px tile: keep it small), drifting one tile every 90s (the pseudo-element is oversized by 120px; the section clips). KEEP EVERYTHING SUPER SUBTLE (client): mocha at 0.08 on the home hero, cream at 0.06 on terracotta. No fade on the pattern itself. `.bg-terracotta-rich` is a slowly shifting gradient (24s) whose every stop is terracotta or deeper, so cream text stays AA. `.bg-cream-glow` and `.bg-latte-soft` are static. Pattern is on the home hero, PageHero, CtaBand, the section under the home hero and the /bookevent header; NOT on the mobile menu (it must scroll). All motion stops under `prefers-reduced-motion`. Rejected pattern options kept: `hex`, `arches`, `stars`, `ogee`, `khatam` .svg.
- **Home hero** = the client's scene image (`hero-scene-960/1672.webp`: the cart on the right, a sunlit wall on the left; supplied by the client, a render like the cart cut-out, not a photo) as a full-bleed background above lg, with a cream scrim (left to right) behind the text. Left: label H1 ("Kansas City Mobile Coffee Catering · Family Owned", amber square bullet), the big Didone headline "Your event deserves something special" (`.hero-headline` in App.css, sized by width AND screen height so it fits one screen; a styled `<p>`), intro, quote button; left edge aligned with the header logo. Container 84rem, widening with the header to 120rem from 100rem. Below lg: copy on cream at the top, the scene filling the space under it (cream fading into it). No pattern/grain/gradient on this hero (the image replaces them), no seal (footer), no calligraphy or orbit arcs. `HeroFrame` = four small amber squares. Motion: headline words reveal, copy fades up; on scroll the headline fades. Ambience over the image (App.css, keep it barely noticeable): `.hero-sunlight` = warm glow on the wall breathing over 8s; `.hero-leaves` = blurred dappled leaf shadows (`patterns/leaf-shadows.svg`, multiply, 0.34) swaying over 11s, masked off the cart side above lg. All stops under reduced motion. The cut-out `scroll/cart-premium.webp` is no longer used in the hero.
- **Home hero**: no vertical side rail. Exactly one screen tall: `100svh` (the header floats over it), minus the bottom quote bar (4.25rem) on phones.
- **Phone / Call-Text**: client decision: the phone number appears ONLY in the footer and on the contact page (`/bookevent`). Not in the header, heroes, CTA bands or mobile bar.
- **Shapes**: `.arch` = arched-top photo frames (echoes the dallah). `.rule-list` = list separated by hairlines. `.dropcap` for story openers.
- **Section max-width**: `max-w-[84rem] mx-auto px-5 sm:px-8 lg:px-12` (also available as `.section-container` utility class in `App.css`)
- **Responsive breakpoints**: Mobile-first. `md:` for desktop nav visibility, `lg:` for layout shifts
- **CSS utility classes** (defined in `App.css` `@layer components`): `.section-container`, `.section`, `.display`, `.label`, `.arch`, `.rule-list`, `.prose-copy`, `.dropcap`

## Content rules (from the client brief — strict)
- **Never invent** reviews, ratings, client/venue names, stats, awards, prices or logistics. All business facts live in `src/lib/site.ts`; empty values render as marked placeholders via `<Fill>` / `<Fact>` / `[BRACKETS]` in FAQ text (`src/lib/faqs.ts`). Fill facts there, not in page code.
- **City pages** (`src/lib/locations.ts`): county and nearby cities are set; `venues`, `localNote` and `review` per city stay empty until the owners supply them. Those are what make each page unique, so fill them before launch. Never write local claims (venues, neighbourhoods, events) that the owners haven't confirmed.
- **Gallery** (`src/lib/gallery.ts`): items without `image` render as `PhotoSlot` placeholders. Add real photos by importing them there.
- **Photos**: only real photos supplied by the owners. Missing shots use `<PhotoSlot shot="…">`. No stock photos of people. The cart image on the old site is a render, not a photo, so do not use it as the real cart.
- **Voice**: warm, confident, plain, short sentences. "Elevate"/"unforgettable" at most once site-wide (currently zero).
- **URLs** never contain city names, except the city pages at `/locations-we-serve/{city}` (client decision). Put "Kansas City" in titles, H1s and copy.
- **SEO**: every route sets `head: () => seo({ title (<60), description (<155), path }, [schemas])` from `@/lib/seo`. One H1 per page. LocalBusiness/FoodService JSON-LD is on the root route; FAQPage JSON-LD on `/` and `/faq`.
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
| `SiteHeader` | Header with NO background colour; its container is 84rem like the page, widening to 120rem from 1600px to match the home hero (client decision; the pill was rejected). It floats over the first section (negative bottom margin = 5rem), so every page's first section must add 5rem top padding (PageHero `pt-32`, /bookevent, home hero `pt-28`, 404). Once scrolled it gains a frosted `backdrop-blur-md` only. Its text and logo adapt to what is behind it: cream text + cream mark over any section marked `data-header-tone="light"`, black text + amber mark otherwise (checked on scroll/resize/route change by bounding boxes of `main section, footer`). **Mark every new terracotta or espresso section with `data-header-tone="light"`.** Nav: Services, Gallery, About, Areas We Serve (dropdown of city pages), FAQ; no Contact (the quote button goes there); no phone. Full-screen Sheet menu on mobile. Footer still lists Contact. |
| `SiteFooter` | Logo, tagline, phone/email/hours, service area, page links, Instagram/TikTok |
| `MobileCtaBar` | Phone-only sticky bottom bar: Get a quote |
| `CtaButtons` | `QuoteButton`, `PhoneLink` |
| `PageHero` | Inner-page hero with H1, intro, quote CTA, optional `aside` and `breadcrumb` |
| `CtaBand` | Closing terracotta CTA with huge display headline, bottom of every page |
| `Section` | `Kicker` (numbered label above headings), `Rail` (vertical hero rail, desktop) |
| `FaqAccordion` | shadcn Accordion of `Faq` items (renders `[PLACEHOLDERS]`) |
| `Proof` | `ReviewCard`, `ReviewGrid`, `TrustLine`, `VenueStrip` (placeholders when empty) |
| `Fill` | `Fill`, `Fact`, `RichText`: visible placeholders for missing facts |
| `PhotoSlot` | Labelled placeholder box for a needed real photo |
| `Logo` | `LogoMark`, `LogoFull`, `Wordmark` |
| `SocialIcons` | Instagram/TikTok SVGs (lucide has no brand icons) |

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
| `index.tsx` | `/` | Home: hero, what's included, event types, how it works, story, menu, reviews, areas, FAQ |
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
