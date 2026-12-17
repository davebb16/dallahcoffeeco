import {
  HeadContent,
  Link,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router'
import type { QueryClient } from '@tanstack/react-query'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { MobileCtaBar } from '@/components/MobileCtaBar'
import { QuoteButton } from '@/components/CtaButtons'
import { jsonLdScript, localBusinessSchema } from '@/lib/seo'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

interface RouterContext {
  queryClient: QueryClient
}

export const Route = createRootRouteWithContext<RouterContext>()({
  head: () => ({
    scripts: [jsonLdScript(localBusinessSchema())],
  }),
  component: RootLayout,
  notFoundComponent: NotFound,
})

function RootLayout() {
  useSmoothScroll()
  useScrollReveal()
  return (
    <>
      <HeadContent />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader />
        <main id="main" className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <MobileCtaBar />
    </>
  )
}

function NotFound() {
  return (
    <section className="section pt-40 md:pt-48">
      <div className="section-container max-w-2xl space-y-6 text-center">
        <h1 className="display text-5xl">Page not found</h1>
        <p className="text-lg text-mocha">
          The link may be old. Head back to the home page, or ask us for a quote.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <QuoteButton />
          <Link to="/" className="label inline-flex h-12 items-center px-4 text-espresso underline underline-offset-4">
            Go to the home page
          </Link>
        </div>
      </div>
    </section>
  )
}
