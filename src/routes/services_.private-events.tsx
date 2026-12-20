import { createFileRoute } from '@tanstack/react-router'
import { ServicePage } from '@/components/ServiceBlocks'
import { seo } from '@/lib/seo'
import { serviceBySlug } from '@/lib/services'
import { serviceSchemas } from '@/lib/serviceSchemas'

/** /services/private-events: one of the three service pages (client, Dec 20); data in src/lib/services.ts. */
const service = serviceBySlug('private-events')

export const Route = createFileRoute('/services_/private-events')({
  head: () =>
    seo({ title: service.seoTitle, description: service.seoDescription, path: service.path }, serviceSchemas(service)),
  component: PrivateEventsPage,
})

function PrivateEventsPage() {
  return (
    <ServicePage service={service} />
  )
}
