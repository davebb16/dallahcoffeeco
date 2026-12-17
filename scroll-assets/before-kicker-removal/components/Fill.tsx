import { Fragment, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Clearly marked placeholder for a fact the owners still need to supply.
 * Inherits text color so it reads on terracotta, espresso and cream alike.
 */
export function Fill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <mark
      className={cn(
        'rounded-sm border border-dashed border-current bg-transparent px-1 font-sans text-[0.85em] font-medium normal-case tracking-normal text-inherit',
        className,
      )}
    >
      [{children}]
    </mark>
  )
}

/** Renders a value, or a placeholder labelled `label` when the value is empty. */
export function Fact({ value, label }: { value: string; label: string }) {
  return value ? <>{value}</> : <Fill>{label}</Fill>
}

/** Renders text, turning any "[LIKE THIS]" segment into a <Fill />. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/\[([^\]]+)\]/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? <Fill key={i}>{part}</Fill> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}
