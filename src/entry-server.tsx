import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { RouterProvider, createMemoryHistory } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'
import { createAppRouter } from './router'
import { cities } from './lib/locations'
import { site } from './lib/site'

/** Every page to prerender and list in the sitemap. /contact only redirects to /bookevent, so it is left out. */
export const pages = [
  '/',
  '/services',
  '/services/weddings',
  '/services/corporate-events',
  '/services/private-events',
  '/gallery',
  '/about',
  '/faq',
  '/bookevent',
  '/locations-we-serve',
  ...cities.map((c) => `/locations-we-serve/${c.slug}`),
]
/** Prerendered but NOT in the sitemap (noindex): the page the quote form sends people to after sending (the old
 *  site's /thank-you URL, kept so the form's redirect never lands on a 404 after the domain moves; audit, Dec 20). */
export const unlistedPages = ['/thank-you']
export const origin = site.url

/** Build-time prerender of one URL (scripts/prerender.mjs): the page's HTML, with its head tags first, and its HTTP status. */
export async function render(url: string) {
  const { router, queryClient } = createAppRouter(createMemoryHistory({ initialEntries: [url] }))
  await router.load()
  const html = renderToString(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    </StrictMode>,
  )
  // A not-found page (unknown path, or a loader that threw notFound()) marks the root match `_notFound` (not typed).
  const notFound = router.state.matches.some((m) => (m as { _notFound?: boolean })._notFound === true)
  return { html, status: notFound ? 404 : 200 }
}
