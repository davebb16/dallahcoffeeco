import { createFileRoute } from '@tanstack/react-router'
import { ServicePage } from '@/components/ServiceBlocks'
import { seo } from '@/lib/seo'
import { serviceBySlug } from '@/lib/services'

/** /services/weddings: one of the three service pages (client, Dec 20); data in src/lib/services.ts. */
const service = serviceBySlug('weddings')

export const Route = createFileRoute('/services_/weddings')({
  head: () => seo({ title: service.seoTitle, description: service.seoDescription, path: service.path }),
  component: WeddingsPage,
})

function WeddingsPage() {
  return (
    <ServicePage service={service} />
  )
}
