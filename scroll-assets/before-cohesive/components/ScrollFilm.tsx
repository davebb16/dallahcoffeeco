import { useEffect, useRef, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * A scroll-scrubbed film: an image sequence drawn into a canvas that stays pinned (sticky, one screen tall) while its
 * tall track scrolls past, so scrolling plays the film forwards and backwards. Frames are WebP files at
 * `/{dir}/{lg,sm}/001.webp…` (an image sequence, not a video, so scrubbing backwards is smooth everywhere).
 *
 * The track gets `--film` (0…1, the scroll progress) and `data-film-started` / `data-film-ended`, so content laid over
 * the film (`children`, absolutely placed in the pinned stage) can rise in and out with plain CSS and no re-render.
 * Under reduced motion the last frame shows as a still image and the track is one screen tall.
 */
/** The frames' backdrop (sampled from their edges): fills the stage and the bands above and below on tall screens. */
const backdrop = 'rgb(228 188 152)'
const backdropClear = 'rgb(228 188 152 / 0)'

export function ScrollFilm({
  dir,
  frames,
  height = '300svh',
  label,
  className,
  children,
}: {
  /** Folder under /public holding `lg/` (1600 wide) and `sm/` (960 wide) frames. */
  dir: string
  frames: number
  /** Track height: how much scrolling the film takes. */
  height?: '250svh' | '300svh' | '350svh'
  /** What the film shows, for screen readers. */
  label: string
  className?: string
  children?: ReactNode
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const src = (size: 'lg' | 'sm', i: number) => `/${dir}/${size}/${String(i).padStart(3, '0')}.webp`

  useEffect(() => {
    const track = trackRef.current
    const canvas = canvasRef.current
    if (!track || !canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const size: 'lg' | 'sm' = window.innerWidth * Math.min(window.devicePixelRatio, 2) > 1100 ? 'lg' : 'sm'
    const images: (HTMLImageElement | null)[] = Array.from({ length: frames }, () => null)
    let cancelled = false
    let started = false
    let raf = 0
    let shown = -1
    let current = 0
    let target = 0

    const load = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image()
        img.decoding = 'async'
        img.onload = () => {
          images[i] = img
          resolve()
        }
        img.onerror = () => resolve()
        img.src = src(size, i + 1)
      })
    // Frames load only once the film is near the screen, first frame first, then in order a few at a time.
    const preload = async () => {
      if (started) return
      started = true
      await load(0)
      if (cancelled) return
      schedule()
      for (let i = 1; i < frames && !cancelled; i += 6) {
        await Promise.all(
          Array.from({ length: 6 }, (_, k) => i + k)
            .filter((n) => n < frames)
            .map(load),
        )
        schedule()
      }
    }
    const near = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && void preload(), {
      rootMargin: '150% 0px',
    })
    near.observe(track)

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

    // Cover-fit, centred (the pour and the cup sit in the middle of every frame). On tall screens (phones) a full
    // cover crop cuts the cup off at the sides, so the frame is at most `maxZoom` × the screen width; the bands left
    // above and below are the film's backdrop colour, and the frame's top and bottom edges fade into them.
    const maxZoom = 2.2
    const draw = (index: number) => {
      let i = index
      while (i > 0 && !images[i]) i--
      const img = images[i]
      if (!img) return
      const cw = canvas.width
      const ch = canvas.height
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      const cover = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
      const scale = Math.min(cover, (maxZoom * cw) / img.naturalWidth)
      const w = img.naturalWidth * scale
      const h = img.naturalHeight * scale
      const x = (cw - w) / 2
      const y = (ch - h) / 2
      if (h < ch) {
        ctx.fillStyle = backdrop
        ctx.fillRect(0, 0, cw, ch)
      }
      ctx.drawImage(img, x, y, w, h)
      if (h < ch) {
        const fade = h * 0.18
        for (const [from, to] of [
          [y, y + fade],
          [y + h, y + h - fade],
        ]) {
          const g = ctx.createLinearGradient(0, from, 0, to)
          g.addColorStop(0, backdrop)
          g.addColorStop(1, backdropClear)
          ctx.fillStyle = g
          ctx.fillRect(0, Math.min(from, to), cw, fade)
        }
      }
      shown = i
    }

    // Eases toward the scroll position, so a wheel tick glides rather than jumps between frames.
    const tick = () => {
      raf = 0
      current += (target - current) * 0.25
      if (Math.abs(target - current) < 0.05) current = target
      const index = Math.round(current)
      if (index !== shown) draw(index)
      if (current !== target) raf = requestAnimationFrame(tick)
    }
    function schedule() {
      const p = progress()
      track!.style.setProperty('--film', p.toFixed(4))
      track!.toggleAttribute('data-film-started', p > 0.02)
      track!.toggleAttribute('data-film-ended', p > 0.98)
      target = p * (frames - 1)
      if (!raf) raf = requestAnimationFrame(tick)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelled = true
      near.disconnect()
      ro.disconnect()
      window.removeEventListener('scroll', schedule)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [dir, frames]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      ref={trackRef}
      className={cn(
        'relative motion-reduce:h-svh',
        height === '250svh' && 'h-[250svh]',
        height === '300svh' && 'h-[300svh]',
        height === '350svh' && 'h-[350svh]',
        className,
      )}
    >
      {/* The stage's colour is the film's backdrop (sampled from the frames) until the first frame is drawn. */}
      <div className="sticky top-0 h-svh overflow-hidden bg-[rgb(228_188_152)]">
        {/* Still of the last frame: shown only under reduced motion (the canvas is hidden there). */}
        <img
          src={src('lg', frames)}
          srcSet={`${src('sm', frames)} 960w, ${src('lg', frames)} 1600w`}
          sizes="100vw"
          alt={label}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 hidden size-full object-cover motion-reduce:block"
        />
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 size-full motion-reduce:hidden" />
        {children}
      </div>
    </div>
  )
}
