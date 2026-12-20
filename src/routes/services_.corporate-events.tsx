import { createFileRoute } from '@tanstack/react-router'
import { BrandActivations, ServicePage } from '@/components/ServiceBlocks'
import { seo } from '@/lib/seo'
import { serviceBySlug } from '@/lib/services'
import { serviceSchemas } from '@/lib/serviceSchemas'

/** /services/corporate-events: one of the three service pages (client, Dec 20); data in src/lib/services.ts. */
const service = serviceBySlug('corporate-events')

export const Route = createFileRoute('/services_/corporate-events')({
  head: () =>
    seo({ title: service.seoTitle, description: service.seoDescription, path: service.path }, serviceSchemas(service)),
  component: CorporateEventsPage,
})

function CorporateEventsPage() {
  return (
    <ServicePage service={service}>
      <BrandActivations />
    </ServicePage>
  )
}
