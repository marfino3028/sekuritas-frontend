/* Service worker HamzTech Reksa Dana. __VERSI__ diganti id build oleh scripts/versi-sw.mjs. */
const VERSI = '__VERSI__'
const CACHE = 'reksadana-' + VERSI
const AWAL = ['/offline.html', '/ikon/192.png', '/fonts/red-hat-display.woff2', '/fonts/red-hat-text.woff2']
// Alur identitas dan transaksi selalu langsung ke jaringan; draf eKYC disimpan halaman itu sendiri di IndexedDB.
const LEWATI = /^\/(kyc|pembukaan-rekening|transaksi|api|uploads|storage)(\/|$)/

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(AWAL)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((semua) => Promise.all(semua.filter((k) => k.startsWith('reksadana-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET' || r.headers.has('authorization')) return
  const u = new URL(r.url)
  if (u.origin !== self.location.origin || LEWATI.test(u.pathname)) return

  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).catch(() => caches.match('/offline.html')))
    return
  }
  if ((u.pathname.startsWith('/_nuxt/') && !u.pathname.startsWith('/_nuxt/builds/')) || AWAL.includes(u.pathname)) {
    e.respondWith(
      caches.open(CACHE).then(async (c) => {
        const ada = await c.match(r)
        if (ada) return ada
        const jawab = await fetch(r)
        // Aset yang hilang dijawab nginx dengan index.html: jangan simpan HTML sebagai skrip.
        if (jawab.ok && !(jawab.headers.get('content-type') || '').includes('text/html')) c.put(r, jawab.clone())
        return jawab
      }),
    )
  }
})
