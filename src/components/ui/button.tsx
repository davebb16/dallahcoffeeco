import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

/** Hover (client, Dec 20: "a super cool modern hover animation"): `.btn-fx` in App.css. A slanted band of
 *  `--btn-fill` sweeps across, the label rolls up (QuoteButton renders it twice) and the arrow loops through. */
const buttonVariants = cva(
  "btn-fx inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-sans text-[0.8rem] font-medium uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** Amber pill (Tailwind amber-500, client decision): every quote CTA. Espresso text: white on amber-500 fails AA. (amber-400 was tried and reverted.) Hover: an espresso band sweeps over it, the text turns amber-400 and an inset amber hairline keeps the pill's edge on dark sections (client, Dec 20). */
        default: "bg-amber-500 font-semibold text-espresso [--btn-fill:var(--espresso)] [--btn-ring:var(--color-amber-500)] hover:text-amber-400",
        /** Cream pill: primary action on terracotta/espresso backgrounds */
        cream: "bg-cream text-terracotta [--btn-fill:var(--latte)]",
        dark: "bg-espresso text-cream [--btn-fill:var(--terracotta-deep)]",
        /** Outline on light backgrounds */
        outline: "border border-espresso text-espresso [--btn-fill:var(--espresso)] hover:text-cream",
        /** White pill, espresso text: the home hero quote button (client). */
        white: "bg-white font-semibold text-espresso [--btn-fill:var(--cream)]",
        /** The HEADER quote button (client: "only have the outline be the accent colour"): amber border, text in the
            header's own colour (it adapts to light/dark sections), fills amber on hover. */
        "outline-amber": "border-[1.5px] border-amber-500 text-current [--btn-fill:var(--color-amber-500)] hover:text-espresso",
        /** Outline on terracotta/espresso backgrounds */
        "outline-cream": "border border-cream text-cream [--btn-fill:var(--cream)] hover:text-amber-ink",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        secondary: "bg-latte text-espresso hover:bg-latte/70",
        ghost: "hover:bg-latte hover:text-espresso",
        link: "text-terracotta underline underline-offset-4 hover:text-espresso",
      },
      size: {
        default: "h-11 px-6",
        sm: "h-9 px-4",
        lg: "h-13 px-8",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
