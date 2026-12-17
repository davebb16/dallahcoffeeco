import markAmber from '@/assets/images/mark-amber-200.webp'
import { cn } from '@/lib/utils'

const SEAL_TEXT = 'Handcrafted espresso · Kansas City · Family owned · '
const SEAL_R = 78

/** Engraved seal: hairline text on a circle around the dallah mark, turning slowly. `tone="dark"` (default) for
 * dark backgrounds (footer), `"light"` for light ones, `"solid"` = a black disc with cream text, like the cart's
 * black and gold panel (home hero). */
export function Seal({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' | 'solid' }) {
  const ink = tone === 'light' ? 'var(--espresso)' : 'var(--cream)'
  const circumference = 2 * Math.PI * SEAL_R
  return (
    <svg viewBox="0 0 200 200" aria-hidden className={cn('pointer-events-none', className)}>
      {tone === 'solid' && <circle cx="100" cy="100" r="100" fill="var(--espresso)" />}
      <circle cx="100" cy="100" r="94" fill="none" stroke={ink} strokeOpacity="0.3" strokeWidth="0.6" />
      <circle cx="100" cy="100" r="58" fill="none" stroke={ink} strokeOpacity="0.3" strokeWidth="0.6" />
      <g className="seal [transform-box:view-box] [transform-origin:50%_50%]">
        <defs>
          <path
            id="seal-path"
            d={`M100,100 m-${SEAL_R},0 a${SEAL_R},${SEAL_R} 0 1,1 ${SEAL_R * 2},0 a${SEAL_R},${SEAL_R} 0 1,1 -${SEAL_R * 2},0`}
          />
        </defs>
        <text fill={ink} className="font-sans text-[11.5px] font-medium uppercase" letterSpacing="2.4">
          <textPath href="#seal-path" textLength={circumference - 2} lengthAdjust="spacing">
            {SEAL_TEXT}
          </textPath>
        </text>
      </g>
      <image href={markAmber} x="72" y="68" width="56" height="63" />
    </svg>
  )
}

/** Small solid accent squares at the corners of the hero, like registration marks. Desktop only. */
export function HeroFrame() {
  const square = 'absolute size-2 bg-amber'
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-5 bottom-5 top-24 z-10 hidden md:block lg:inset-x-6"
    >
      <span className={cn(square, 'left-0 top-0')} />
      <span className={cn(square, 'right-0 top-0')} />
      <span className={cn(square, 'bottom-0 left-0')} />
      <span className={cn(square, 'bottom-0 right-0')} />
    </div>
  )
}

/** "Scroll" cue in the hero's bottom row: a hairline that draws downward on a loop. Desktop only. */
export function ScrollCue() {
  return (
    <div aria-hidden className="fade-up hidden flex-col items-center gap-2 [--d:1300ms] lg:flex">
      <span className="label text-[0.65rem] text-mocha">Scroll</span>
      <span className="block h-10 w-px overflow-hidden bg-espresso/10">
        <span className="scroll-line block h-full w-full bg-espresso/60" />
      </span>
    </div>
  )
}
