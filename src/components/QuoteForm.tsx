import { useEffect, useRef } from 'react'
import { site } from '@/lib/site'

const ORIGIN = 'https://app.flashquotes.com'
const MARKETING_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid']

/**
 * The Flashquotes quote form. Does what Flashquotes' own embed.js does (the embed the old site used), without loading
 * it: that script points the form at the page's own origin whenever the hostname is "localhost", which broke local
 * previews. The iframe is 316–400px wide and centred, follows the form's RESIZE messages (435–650px tall), answers its
 * context handshake, and follows its REDIRECT after the form is sent. A plain fixed-height iframe did none of this.
 */
export function QuoteForm({ className }: { className?: string }) {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const instanceId = `fq-embed-${site.quoteFormId}-${Math.random().toString(36).slice(2, 10)}`
    const context = () => {
      const params = new URL(window.location.href).searchParams
      const marketing = Object.fromEntries(
        MARKETING_PARAMS.flatMap((key) => (params.get(key) ? [[key, params.get(key)]] : [])),
      )
      return {
        embedInstanceId: instanceId,
        parentUrl: window.location.href,
        parentReferrer: document.referrer || undefined,
        parentOrigin: window.location.origin,
        ...marketing,
      }
    }
    const sendContext = () =>
      frame.current?.contentWindow?.postMessage({ type: 'FLASHQUOTES_EMBED_CONTEXT', payload: context() }, ORIGIN)

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== ORIGIN || event.source !== frame.current?.contentWindow) return
      const data: unknown = event.data
      if (!data || typeof data !== 'object' || !('type' in data)) return
      const message = data as { type: string; height?: number; url?: string }
      if (message.type === 'FLASHQUOTES_EMBED_CONTEXT_REQUEST') sendContext()
      if (message.type === 'RESIZE' && typeof message.height === 'number') {
        // Set on the element directly (no inline style prop; the height changes with each step of the form).
        if (frame.current) frame.current.style.height = `${Math.min(Math.max(message.height, 435), 650)}px`
      }
      // After the form is sent, Flashquotes sends the visitor on (e.g. a thank-you page). Only web URLs.
      if (message.type === 'REDIRECT' && typeof message.url === 'string' && /^https?:\/\//.test(message.url)) {
        window.location.href = message.url
      }
    }

    window.addEventListener('message', onMessage)
    const node = frame.current
    node?.addEventListener('load', sendContext)
    return () => {
      window.removeEventListener('message', onMessage)
      node?.removeEventListener('load', sendContext)
    }
  }, [])

  return (
    <div className={className}>
      <iframe
        ref={frame}
        src={site.quoteFormUrl}
        title="Dallah Coffee Co. quote request form"
        className="mx-auto block h-[500px] w-full min-w-[316px] max-w-[400px] border-0 bg-transparent"
      />
    </div>
  )
}
