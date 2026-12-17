import { useEffect, useRef, type RefObject } from 'react'
import { cn } from '@/lib/utils'

/**
 * Scroll-scrubbed hero film: the cart scene → push into the espresso machine → coffee and cream pour from the top →
 * the cream draws the logo in the foam. 144 WebP frames live in /public/scroll/{lg,sm}/000.webp…143.webp (an image
 * sequence, not a video, so scrubbing backwards is smooth everywhere).
 *
 * Drawn into a canvas that covers its parent. The parent `trackRef` element is the tall scroll track; its progress is
 * written to it as the CSS variable `--story` (0…1), and `data-story-started` is set once scrolling begins, so the hero
 * copy and overlays can fade with plain CSS and no React re-render. While a dark frame shows, the pinned section gets
 * `data-header-tone="light"` so the floating header switches to cream.
 */
const STORY_FRAMES = 144
/** Last frame of the push into the machine (the cart scene); later frames are framed around the centre. */
const PUSH_END = 23
/** Frames 21–25 are the dip to black. */
const DARK = [21, 25] as const
/** Share of the track spent on the still first frame, and holding the last one. */
const HOLD_START = 0.05
const HOLD_END = 0.1

const src = (size: 'lg' | 'sm', i: number) => `/scroll/${size}/${String(i).padStart(3, '0')}.webp`

export function HeroScrollStory({
  trackRef,
  toneRef,
  className,
}: {
  trackRef: RefObject<HTMLElement | null>
  toneRef: RefObject<HTMLElement | null>
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const track = trackRef.current
    const toneEl = toneRef.current
    if (!canvas || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size: 'lg' | 'sm' = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? 'lg' : 'sm'
    const frames: (HTMLImageElement | null)[] = Array.from({ length: STORY_FRAMES }, () => null)
    let cancelled = false
    let raf = 0
    let shown = -1
    let current = 0
    let target = 0

    // Load frame 0 first, then the rest in order, a few at a time.
    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          frames[i] = img
          resolve()
        }
        img.onerror = () => resolve()
        img.src = src(size, i)
      })
    void (async () => {
      await load(0)
      if (cancelled) return
      schedule()
      for (let i = 1; i < STORY_FRAMES && !cancelled; i += 4) {
        await Promise.all([i, i + 1, i + 2, i + 3].filter((n) => n < STORY_FRAMES).map(load))
        schedule()
      }
    })()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const { width, height } = canvas.getBoundingClientRect()
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      shown = -1
      schedule()
    }

    const progress = () => {
      const r = track.getBoundingClientRect()
      const run = r.height - window.innerHeight
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0
    }

    // Cover-fit with a focal point: on narrow screens the cart scene is framed on the cart (right), then eases to the
    // centre as the camera pushes in; everything after the push is centred.
    const draw = (index: number) => {
      let i = index
      while (i > 0 && !frames[i]) i--
      const img = frames[i]
      if (!img) return
      const cw = canvas.width
      const ch = canvas.height
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      const narrow = cw / ch < 1.2
      const t = Math.min(1, i / PUSH_END)
      const fx = narrow ? 0.78 + (0.5 - 0.78) * t : 0.5
      const fy = narrow ? 0.8 + (0.5 - 0.8) * t : 0.5
      ctx.drawImage(img, (cw - w) * fx, (ch - h) * fy, w, h)
      shown = i
    }

    const tick = () => {
      raf = 0
      current += (target - current) * 0.22
      if (Math.abs(target - current) < 0.05) current = target
      const index = Math.round(current)
      if (index !== shown) draw(index)
      const dark = index >= DARK[0] && index <= DARK[1]
      if (toneEl) {
        if (dark) toneEl.setAttribute('data-header-tone', 'light')
        else toneEl.removeAttribute('data-header-tone')
      }
      if (current !== target) raf = requestAnimationFrame(tick)
    }
    function schedule() {
      const p = progress()
      track!.style.setProperty('--story', p.toFixed(4))
      track!.toggleAttribute('data-story-started', p > 0.01)
      const f = Math.min(1, Math.max(0, (p - HOLD_START) / (1 - HOLD_START - HOLD_END)))
      target = f * (STORY_FRAMES - 1)
      if (!raf) raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelled = true
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      if (raf) cancelAnimationFrame(raf)
      toneEl?.removeAttribute('data-header-tone')
    }
  }, [trackRef, toneRef])

  return <canvas ref={canvasRef} aria-hidden className={cn('absolute inset-0 size-full motion-reduce:hidden', className)} />
}
