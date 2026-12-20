import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Button, type ButtonProps } from '@/components/ui/button'
import { Fill } from '@/components/Fill'
import { phoneHref, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function QuoteButton({
  children = 'Get a quote',
  size = 'lg',
  variant = 'default',
  className,
  onClick,
}: {
  children?: React.ReactNode
  size?: ButtonProps['size']
  variant?: ButtonProps['variant']
  className?: string
  onClick?: () => void
}) {
  return (
    <Button
      asChild
      size={size}
      variant={variant}
      className={cn('max-w-full text-center max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3', className)}
    >
      <Link to="/bookevent" onClick={onClick}>
        {/* The label twice and the arrow twice, for the hover roll (`.btn-fx` in App.css). */}
        <span className="btn-roll">
          <span>{children}</span>
          <span aria-hidden>{children}</span>
        </span>
        <span aria-hidden className="btn-arrow">
          <ArrowRight />
          <ArrowRight />
        </span>
      </Link>
    </Button>
  )
}

/** Plain-text phone number. Shown only in the footer and on the contact page (/bookevent). */
export function PhoneLink({ className }: { className?: string }) {
  const tel = phoneHref('tel')
  if (!tel) return <Fill className={className}>PHONE</Fill>
  return (
    <a href={tel} className={cn('underline-offset-4 hover:underline', className)}>
      {site.phone}
    </a>
  )
}
