// Build-time prerender (runs after the client build and the SSR build of src/entry-server.tsx, see package.json).
// Writes every page in `pages` as dist/<path>/index.html with its title, description, canonical, social tags,
// JSON-LD and content already in the HTML (main.tsx then hydrates it), dist/404.html (a real "not found" page for
// the host to serve with a 404 status), dist/contact/index.html (a plain redirect to /bookevent) and dist/sitemap.xml.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const { render, pages, unlistedPages = [], origin } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const assets = readdirSync(join(dist, 'assets'))
// Preload the two fonts every first screen uses (latin subsets), so headings do not swap late.
const fontPreloads = ['bodoni-moda-latin-wght-normal-', 'jost-latin-wght-normal-']
  .map((prefix) => assets.find((f) => f.startsWith(prefix) && f.endsWith('.woff2')))
  .filter(Boolean)
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('')

// React puts the page's head tags (title, meta, canonical, image preloads) at the start of its output: move them
// into <head>. The ones React re-renders itself are marked so main.tsx can remove them before hydrating.
const HEAD_TAG = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*\/?>)/
function page(html, fallbackTitle) {
  let head = ''
  let rest = html
  for (let m; (m = rest.match(HEAD_TAG)); rest = rest.slice(m[0].length)) {
    const tag = m[0]
    const owned = !/rel="preload"/.test(tag)
    head += owned ? tag.replace(/^<(\w+)/, '<$1 data-prerender') : tag
  }
  if (!/<title/.test(head)) {
    if (!fallbackTitle) throw new Error('prerender: no <title> in the rendered page')
    head = `<title>${fallbackTitle}</title>${head}`
  }
  return template
    .replace('<html lang="en">', '<html lang="en" data-prerendered>')
    .replace('</head>', `${head}${fontPreloads}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${rest}</div>`)
}

const write = (path, html) => {
  const file = join(dist, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html)
}

for (const path of [...pages, ...unlistedPages]) {
  const { html, status } = await render(path)
  if (status !== 200) throw new Error(`prerender: ${path} rendered as ${status}`)
  write(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, page(html))
}

const missing = await render('/this-page-does-not-exist')
if (missing.status !== 404) throw new Error('prerender: the not-found page did not render as 404')
write('404.html', page(missing.html, 'Page not found | Dallah Coffee Co.').replace('<head>', '<head><meta name="robots" content="noindex">'))

write(
  'contact/index.html',
  `<!doctype html><html lang="en"><head><meta charset="UTF-8"><title>Contact | Dallah Coffee Co.</title>` +
    `<meta http-equiv="refresh" content="0; url=/bookevent"><link rel="canonical" href="${origin}/bookevent">` +
    `<meta name="robots" content="noindex"></head><body><a href="/bookevent">Get in touch</a></body></html>`,
)

const today = new Date().toISOString().slice(0, 10)
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${origin}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`,
)

rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerendered ${pages.length} pages + 404.html + contact redirect; sitemap.xml: ${pages.length} URLs`)
