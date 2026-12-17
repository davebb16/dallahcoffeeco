import type { Config } from 'tailwindcss'

// Tailwind v4 reads theme tokens from `@theme inline` in src/App.css.
// This file is referenced via `@config` and kept for plugin/content overrides.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
} satisfies Config
