// Daftarkan service worker sesudah halaman selesai dimuat. Versi = id build Nuxt.
export default defineNuxtPlugin(() => {
  if (import.meta.dev || !('serviceWorker' in navigator)) return
  const versi = useRuntimeConfig().app.buildId
  const daftar = () => navigator.serviceWorker.register(`/sw.js?v=${versi}`, { scope: '/', updateViaCache: 'none' }).catch(() => {})
  if (document.readyState === 'complete') daftar()
  else window.addEventListener('load', daftar, { once: true })
})
