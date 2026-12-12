export default defineNuxtConfig({
  compatibilityDate: '2026-06-07',

  // SPA mode: gunakan routeRules, bukan ssr: false (fix Nuxt 3.21+ bug)
  routeRules: {
    '/**': { ssr: false },
  },

  app: {
    head: {
      title: 'Lotus Andalan Sekuritas (demo HamzTech)',
      htmlAttrs: { lang: 'id' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#252B61' },
        { name: 'apple-mobile-web-app-title', content: 'Lotus Demo' },
        { name: 'description', content: 'Demo portal Lotus Andalan Sekuritas buatan HamzTech: cari kode saham, buka rekening efek dengan e-KTP, dan baca kabar emiten. Bukan situs resmi.' },
      ],
      link: [
        // Nama file baru (bukan /favicon.png) agar browser tidak memakai favicon Victoria yang ter-cache
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-lotus.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/big-shoulders-800.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/public-sans.woff2', crossorigin: '' },
      ],
      script: [
        // Event pemasangan bisa datang sebelum aplikasi siap, jadi ditangkap sedini mungkin
        { innerHTML: "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pemicuPasang=e})" },
      ],
    },
  },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@vueuse/nuxt'],

  // Semua gambar di template berada di /public, jadi jangan diubah menjadi import
  vite: { vue: { template: { transformAssetUrls: false } } },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:8000/api',
    },
  },

  pinia: {
    autoImports: ['defineStore', 'storeToRefs'],
  },
})