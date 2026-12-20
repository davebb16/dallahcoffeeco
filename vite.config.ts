import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import path from 'path'

/* The origin the SHARE IMAGE is served from (og:image must be an absolute URL). Until the real domain points at
   this build (www.dallahcoffeeco.com is still the old Squarespace site, which has no /og-image.jpg), use the host the
   build is deployed to: SITE_ORIGIN if set, else what Netlify / Vercel / Cloudflare Pages report; '' = site.url. */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL
const assetOrigin = (
  process.env.SITE_ORIGIN ||
  process.env.URL ||
  (vercel ? `https://${vercel}` : '') ||
  process.env.CF_PAGES_URL ||
  ''
).replace(/\/$/, '')

export default defineConfig({
  define: {
    'import.meta.env.VITE_ASSET_ORIGIN': JSON.stringify(assetOrigin),
  },
  plugins: [
    tailwindcss(),
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: true,
    }),
    tsconfigPaths(),
    react(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
})
