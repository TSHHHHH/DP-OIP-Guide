import { defineConfig } from 'vitepress'

const redmondSidebar = [
  {
    text: 'Redmond, USA',
    items: [
      { text: 'Overview', link: '/redmond/' },
      { text: 'Pre-Departure Preparation', link: '/redmond/pre-departure' },
      { text: 'Arrival in the USA', link: '/redmond/arrival' },
      { text: 'Life in Redmond & DigiPen', link: '/redmond/daily-life' },
      { text: 'Points of Interest & Groceries', link: '/redmond/groceries' },
      { text: 'Academic & Career Planning', link: '/redmond/academics' },
      { text: 'Renting or Buying a Car', link: '/redmond/cars' },
      { text: 'Traffic Rules', link: '/redmond/traffic-rules' },
      { text: 'Current Affairs', link: '/redmond/current-affairs' },
      { text: 'Imperial Measurements', link: '/redmond/measurements' },
    ],
  },
]

export default defineConfig({
  // The site is served from https://<user>.github.io/DP-OIP-Guide/
  base: '/DP-OIP-Guide/',
  lang: 'en-SG',
  title: 'DigiPen SG OIP Guide',
  description:
    'Unofficial guide for DigiPen Singapore students on the Overseas Immersion Program.',
  cleanUrls: true,
  lastUpdated: true,
  head: [['meta', { name: 'theme-color', content: '#c8102e' }]],

  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Redmond', link: '/redmond/' },
      { text: 'Bilbao', link: '/bilbao/' },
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
})
