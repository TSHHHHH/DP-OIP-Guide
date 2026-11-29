import { defineConfig } from 'vitepress'
import { withPwa } from '@vite-pwa/vitepress'

const base = '/DP-OIP-Guide/'

const redmondSidebar = [
  {
    text: 'Redmond, USA',
    items: [
      { text: 'Overview', link: '/redmond/' },
      { text: 'Pre-Departure Preparation', link: '/redmond/pre-departure' },
      { text: 'Arrival in the USA', link: '/redmond/arrival' },
      { text: 'Life in Redmond & DigiPen', link: '/redmond/daily-life' },
      { text: 'Map, Places & Groceries', link: '/redmond/groceries' },
      { text: 'Academic & Career Planning', link: '/redmond/academics' },
      { text: 'Renting or Buying a Car', link: '/redmond/cars' },
      { text: 'Traffic Rules', link: '/redmond/traffic-rules' },
      { text: 'Current Affairs', link: '/redmond/current-affairs' },
      { text: 'Imperial Measurements', link: '/redmond/measurements' },
      { text: 'US vs Singapore Terms', link: '/redmond/terms' },
      { text: '🚨 Emergency', link: '/redmond/emergency' },
    ],
  },
]

const description =
  'Unofficial guide for DigiPen Singapore students on the Overseas Immersion Program.'

export default withPwa(
  defineConfig({
    // The site is served from https://<user>.github.io/DP-OIP-Guide/
    base,
    lang: 'en-SG',
    title: 'DigiPen SG OIP Guide',
    description,
    cleanUrls: true,
    lastUpdated: true,
    head: [
      ['meta', { name: 'theme-color', content: '#c8102e' }],
      ['link', { rel: 'icon', href: `${base}favicon.ico`, sizes: '48x48' }],
      ['link', { rel: 'icon', href: `${base}logo.svg`, type: 'image/svg+xml' }],
      ['link', { rel: 'apple-touch-icon', href: `${base}apple-touch-icon-180x180.png` }],
    ],

    themeConfig: {
      logo: '/logo.svg',

      nav: [
        { text: 'Home', link: '/' },
        { text: 'Redmond', link: '/redmond/' },
        { text: 'Bilbao', link: '/bilbao/' },
        { text: '🚨 Emergency', link: '/redmond/emergency' },
      ],

      sidebar: {
        '/redmond/': redmondSidebar,
        '/bilbao/': [
          { text: 'Bilbao, Spain', items: [{ text: 'Overview', link: '/bilbao/' }] },
        ],
      },

      search: { provider: 'local' },

      outline: { level: [2, 3], label: 'On this page' },

      editLink: {
        pattern: 'https://github.com/TSHHHHH/DP-OIP-Guide/edit/main/docs/:path',
        text: 'Suggest a change to this page',
      },

      socialLinks: [{ icon: 'github', link: 'https://github.com/TSHHHHH/DP-OIP-Guide' }],

      footer: {
        message: 'Unofficial guide, managed by the DigiPen Singapore SMC team.',
      },
    },

    // Offline mode: students can install the site and read it with no internet.
    pwa: {
      registerType: 'autoUpdate',
      manifest: {
        name: 'DigiPen SG OIP Guide',
        short_name: 'OIP Guide',
        description,
        theme_color: '#c8102e',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{css,js,html,svg,png,ico,txt,woff2}'],
        // Map tiles: keep the ones the user already saw, for use offline.
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/[abc]\.tile\.openstreetmap\.org\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'map-tiles',
              expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    },
  }),
)
