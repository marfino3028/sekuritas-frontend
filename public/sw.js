// Service worker kecil untuk demo Lotus.
// Hanya menyentuh GET ke domain sendiri: aset berversi (cache dulu) dan halaman (jaringan dulu).
// Draf eKYC ada di IndexedDB dan tidak pernah disentuh di sini; halaman alur rekening dibiarkan lewat.
const VERSI = '__VERSI__'
const ASET = `lotus-aset-${VERSI}`
const DASAR = `lotus-dasar-${VERSI}`
const CADANGAN = '/offline.html'
const LEWATI = /^\/(api|uploads|storage|pembukaan-rekening|kyc|register|login|aktivasi|lupa-sandi)(\/|$)/

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(DASAR).then((c) => c.addAll([CADANGAN, '/fonts/big-shoulders-800.woff2', '/fonts/public-sans.woff2'])).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((n) => Promise.all(n.filter((k) => k.startsWith('lotus-') && k !== ASET && k !== DASAR).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || r.headers.has('authorization')) return
  const u = new URL(r.url)
  if (u.origin !== self.location.origin || LEWATI.test(u.pathname)) return

  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).catch(() => caches.match(CADANGAN)))
    return
  }
  if (u.pathname.startsWith('/_nuxt/')) {
    e.respondWith(caches.open(ASET).then(async (c) => {
      const ada = await c.match(r)
      if (ada) return ada
      const baru = await fetch(r)
      // Nginx mengembalikan index.html untuk berkas yang tidak ada; jangan simpan itu sebagai aset
      if (baru.ok && !(baru.headers.get('content-type') || '').includes('text/html')) c.put(r, baru.clone())
      return baru
    }))
    return
  }
  if (u.pathname.startsWith('/fonts/')) e.respondWith(caches.match(r).then((ada) => ada || fetch(r)))
})
