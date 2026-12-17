import { createFileRoute, redirect } from '@tanstack/react-router'

/** The old /contact URL now lives at /bookevent (quote form + contact details). */
export const Route = createFileRoute('/contact')({
  beforeLoad: () => {
    throw redirect({ to: '/bookevent', replace: true })
  },
})
