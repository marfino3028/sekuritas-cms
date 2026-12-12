export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',

  // SPA mode: gunakan routeRules, bukan ssr: false (fix Nuxt 3.21+ bug)
  routeRules: {
    '/**': { ssr: false },
  },

  app: {
    head: {
      title: 'CMS demo Lotus, dibuat HamzTech',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'description', content: 'Lotus Andalan Sekuritas — CMS Admin Panel platform reksa dana' }
      ],
      link: [
        // Nama file baru (bukan /favicon.png) agar browser tidak memakai favicon Victoria yang ter-cache
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-lotus.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Inter:wght@400;500;600&display=swap' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],
  // Komponen dipakai tanpa prefix folder (<StatusBadge>, <StatsCard>, <ConfirmModal>),
  // bukan <UiStatusBadge> — tanpa ini semua badge & kartu statistik tidak tampil.
  components: [{ path: '~/components', pathPrefix: false }],

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss'],

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api/cms',
      // Base URL web depan (untuk menyusun link promo/referral). Kosongkan → path relatif.
      frontendBase: process.env.NUXT_PUBLIC_FRONTEND_BASE || 'http://localhost:3000'
    }
  },

  imports: {
    dirs: ['stores']
  }
})
