import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { RichText } from '@/components/Fill'
import type { Faq } from '@/lib/faqs'

export function FaqAccordion({ items }: { items: Faq[] }) {
  return (
    <Accordion type="multiple" className="border-t border-espresso/20">
      {items.map((f) => (
        <AccordionItem key={f.id} value={f.id} id={f.id} className="border-espresso/20">
          <AccordionTrigger className="gap-6 py-6 text-left font-display text-xl font-medium hover:no-underline md:text-2xl">
            {f.q}
          </AccordionTrigger>
          <AccordionContent className="max-w-[62ch] pb-7 text-mocha">
            <RichText text={f.a} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
