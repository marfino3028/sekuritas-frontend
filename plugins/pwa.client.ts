export default defineNuxtPlugin(() => {
  const pemicu = usePemicuPasang()
  const simpan = (e: any) => { e.preventDefault(); pemicu.value = markRaw(e) }
  // Skrip kecil di <head> menyimpan event yang datang sebelum aplikasi siap
  const awal = (window as any).__pemicuPasang
  if (awal) pemicu.value = markRaw(awal)
  window.addEventListener('beforeinstallprompt', simpan)
  window.addEventListener('appinstalled', () => { pemicu.value = null })

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost') && !import.meta.dev) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
    if (document.readyState === 'complete') navigator.serviceWorker.register('/sw.js').catch(() => {})
  }
})
