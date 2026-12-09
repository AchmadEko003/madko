// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint', '@nuxtjs/i18n'],
  css: ['~/assets/css/main.css'],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  app: {
    head: {
      title: 'MADKO — ruang aplikasi, game, & eksperimen digital',
      htmlAttrs: {
        lang: 'id',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'MADKO adalah rumah bagi berbagai aplikasi — mulai dari MadTools (Live) hingga MadExtractor (Coming Soon).',
        },
        { name: 'theme-color', content: '#1D9BF0' },
        { name: 'robots', content: 'index, follow' },
        { property: 'og:site_name', content: 'MADKO' },
        { property: 'og:type', content: 'website' },
        { property: 'og:image', content: 'https://madko.id/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'MADKO — ruang aplikasi, utilitas praktis, & eksperimen digital' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://madko.id/og-image.png' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Inter:wght@400;500;600;700&display=swap',
        },
      ],
    },
  },

  i18n: {
    locales: [
      { code: 'id', name: 'Bahasa Indonesia' },
      { code: 'en', name: 'English' },
    ],
    defaultLocale: 'id',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
})
