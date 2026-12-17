import { QuoteButton } from '@/components/CtaButtons'

/** Sticky bottom quote bar, phones only. */
export function MobileCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-espresso px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <QuoteButton size="default" className="w-full" />
    </div>
  )
}
