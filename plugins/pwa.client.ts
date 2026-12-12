// Daftarkan service worker setelah halaman selesai dimuat. Hanya pada build produksi.
export default defineNuxtPlugin(() => {
  if (!('serviceWorker' in navigator) || import.meta.dev) return
  const daftar = () => navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).catch(() => {})
  if (document.readyState === 'complete') daftar()
  else addEventListener('load', daftar, { once: true })
})
