export default defineNuxtConfig({
  compatibilityDate: '2026-06-07',

  // SPA mode: gunakan routeRules, bukan ssr: false (fix Nuxt 3.21+ bug)
  routeRules: {
    '/**': { ssr: false },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'HamzTech Reksa Dana (Demo): reksa dana mulai Rp100 ribu',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        { name: 'theme-color', content: '#FFB000' },
        { name: 'apple-mobile-web-app-title', content: 'Demo Reksa' },
        { name: 'description', content: 'Demo platform reksa dana online untuk Manajer Investasi oleh HamzTech: buka rekening dengan e-KTP, verifikasi wajah otomatis, dan transaksi reksa dana.' }, { name: 'robots', content: 'noindex, nofollow' },
      ],
      link: [
        // Nama file baru (bukan /favicon.png) agar browser tidak memakai favicon brand lama yang ter-cache
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-hamztech.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/ikon/192.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/ikon/apple-180.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/red-hat-display.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/red-hat-text.woff2', crossorigin: '' },
      ],
      script: [
        // Event pemasangan bisa datang sebelum aplikasi siap, jadi ditangkap di sini (dipakai AjakanPasang.vue).
        { innerHTML: "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pasang=e;dispatchEvent(new Event('pasang-siap'))})" },
      ],
    },
  },

  modules: ['@pinia/nuxt', '@nuxtjs/tailwindcss', '@vueuse/nuxt'],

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