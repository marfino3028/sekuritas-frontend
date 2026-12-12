export default defineNuxtConfig({
  compatibilityDate: '2026-06-07',

  // SPA mode: gunakan routeRules, bukan ssr: false (fix Nuxt 3.21+ bug)
  routeRules: {
    '/**': { ssr: false },
  },

  app: {
    head: {
      title: 'Demo platform reksa dana LiF, dibuat HamzTech',
      htmlAttrs: { lang: 'id' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        // Situs demo memakai nama perusahaan nyata: jangan masuk mesin pencari.
        { name: 'robots', content: 'noindex, nofollow' },
        { name: 'theme-color', content: '#0B203A' },
        { name: 'apple-mobile-web-app-title', content: 'LiF Demo' },
        { name: 'mobile-web-app-capable', content: 'yes' },
        { name: 'description', content: 'Situs demo buatan HamzTech untuk PT LiF Manajemen Investasi. Bukan situs resmi. Situs resmi: lif-investasi.co.id.' },
      ],
      link: [
        // Nama file baru (bukan /favicon.png) agar browser tidak memakai favicon brand lama yang ter-cache
        { rel: 'icon', type: 'image/png', sizes: '64x64', href: '/favicon-lif.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700;800&display=swap' },
      ],
      script: [
        // Dipasang sebelum aplikasi dimuat supaya ajakan pasang dari peramban tidak terlewat (lihat AjakanPasang.vue).
        { innerHTML: "addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__ajakanPasang=e;dispatchEvent(new Event('ajakan-pasang-siap'))})" },
      ],
      noscript: [{ innerHTML: 'Demo ini membutuhkan JavaScript. Situs resmi PT LiF Manajemen Investasi: lif-investasi.co.id' }],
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