/* Service worker demo LiF. Didaftarkan sebagai /sw.js?v=<id build> (plugins/pwa.client.ts),
   jadi setiap build memakai cache baru dan cache lama dihapus saat aktif. */
const VERSI = new URL(self.location.href).searchParams.get('v') || 'dev'
const ASET = `lif-aset-${VERSI}`
const DASAR = `lif-dasar-${VERSI}`
const CADANGAN = '/offline.html'

// Alur KYC menyimpan draf foto di IndexedDB dan mengunggah berkas: jangan dicampuri sama sekali.
const JANGAN = /^\/(kyc|pembukaan-rekening|api|uploads|storage)(\/|$)/

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(DASAR).then((c) => c.addAll([CADANGAN, '/logo.png', '/images/sesawi/sesawi-kecil.webp'])).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nama) => Promise.all(nama.filter((n) => n.startsWith('lif-') && n !== ASET && n !== DASAR).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const { request } = e
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.headers.has('authorization') || JANGAN.test(url.pathname)) return

  // Aset berversi: cache dulu
  if (url.pathname.startsWith('/_nuxt/') && !url.pathname.includes('/builds/')) {
    e.respondWith(
      caches.open(ASET).then(async (c) => {
        const ada = await c.match(request)
        if (ada) return ada
        const r = await fetch(request)
        if (r.ok) c.put(request, r.clone())
        return r
      }),
    )
    return
  }

  // Halaman: jaringan dulu, cadangan saat tidak ada sambungan
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).catch(() => caches.match(CADANGAN)))
    return
  }

  // Gambar yang dipakai halaman cadangan
  if (url.pathname === '/logo.png' || url.pathname === '/images/sesawi/sesawi-kecil.webp') {
    e.respondWith(fetch(request).catch(() => caches.match(request)))
  }
})
