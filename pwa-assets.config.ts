import { defineConfig, minimal2023Preset } from '@vite-pwa/assets-generator/config'

// Generates the app icons in docs/public from docs/public/logo.svg.
// Run `npm run icons` after you change the logo.
export default defineConfig({
  preset: minimal2023Preset,
  images: ['docs/public/logo.svg'],
})
