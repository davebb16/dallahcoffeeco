import { createRouter, type RouterHistory } from '@tanstack/react-router'
import { QueryClient } from '@tanstack/react-query'
import { routeTree } from './routeTree.gen'

/** One router for the browser (main.tsx) and the build-time prerender (entry-server.tsx, which passes a memory
 * history). Scroll restoration is browser-only: on the server it writes an inline script the browser render does not
 * have, which broke hydration. */
export function createAppRouter(history?: RouterHistory) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 10,
        gcTime: 1000 * 60 * 5,
      },
    },
  })
  const router = createRouter({
    routeTree,
    history,
    defaultPreload: 'intent',
    scrollRestoration: !history,
    context: { queryClient },
  })
  return { router, queryClient }
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof createAppRouter>['router']
  }
}
