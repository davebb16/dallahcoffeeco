import { StrictMode, Suspense, lazy } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'
import { QueryClientProvider } from '@tanstack/react-query'

import '@fontsource-variable/bodoni-moda/wght.css'
import '@fontsource-variable/bodoni-moda/wght-italic.css'
import '@fontsource-variable/jost'
import '@fontsource/scheherazade-new/arabic-700.css'

import { createAppRouter } from './router'
import 'lenis/dist/lenis.css'
import './App.css'

// Devtools load only in development, so they never ship in the production bundle
const TanStackRouterDevtools = import.meta.env.DEV
  ? lazy(() => import('@tanstack/router-devtools').then((m) => ({ default: m.TanStackRouterDevtools })))
  : null

const { router, queryClient } = createAppRouter()

const app = (
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      {TanStackRouterDevtools && (
        <Suspense>
          <TanStackRouterDevtools router={router} position="bottom-left" />
        </Suspense>
      )}
    </QueryClientProvider>
  </StrictMode>
)

const root = document.getElementById('root')!
if (root.hasChildNodes()) {
  // A prerendered page (scripts/prerender.mjs): drop the static head tags (React renders its own and keeps them up to
  // date on navigation), load the route's code, then take over the existing HTML instead of redrawing it.
  document.querySelectorAll('head [data-prerender]').forEach((node) => node.remove())
  void router.load().then(() => hydrateRoot(root, app))
} else {
  createRoot(root).render(app)
}
