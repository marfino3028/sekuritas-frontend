<template>
  <div class="min-h-screen bg-white flex flex-col font-sans text-[#3D4466]">
    <UiPenandaDemo />

    <header class="kepala" @keydown.esc="open = false">
      <div class="baris">
        <NuxtLink to="/" class="logo" aria-label="Lotus Andalan Sekuritas, ke beranda" @click="open = false">
          <img src="/images/lotus/logo.svg" alt="Lotus Andalan Sekuritas" width="190" height="64" />
        </NuxtLink>

        <nav class="menu" aria-label="Menu utama">
          <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" :class="{ kini: isActive(item.to) }">{{ item.label }}</NuxtLink>
        </nav>

        <div class="aksi">
          <NuxtLink v-if="authStore.token" to="/dashboard" class="tombol utama">Portal nasabah</NuxtLink>
          <template v-else>
            <NuxtLink to="/login" class="masuk">Masuk</NuxtLink>
            <NuxtLink to="/register" class="tombol utama">Buka rekening</NuxtLink>
          </template>
          <button class="buka-menu" :aria-expanded="open" aria-controls="menu-hp" @click="open = !open">{{ open ? 'Tutup' : 'Menu' }}</button>
        </div>
      </div>
      <nav v-if="open" id="menu-hp" class="menu-hp" aria-label="Menu">
        <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" class="poster" @click="open = false">{{ item.label }}</NuxtLink>
        <NuxtLink v-if="!authStore.token" to="/login" class="poster" @click="open = false">Masuk</NuxtLink>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="kaki">
      <div class="kolom">
        <div>
          <h2>Kantor pusat</h2>
          <p>The City Tower lantai 7<br>Jalan M.H. Thamrin 81<br>Jakarta Pusat 10310</p>
          <a href="https://lotussekuritas.com/contact" target="_blank" rel="noopener">Alamat kantor cabang</a>
        </div>
        <div>
          <h2>Layanan nasabah</h2>
          <a href="tel:+622123951010">021 2395 1010</a>
          <a href="mailto:cs@lotussekuritas.com">cs@lotussekuritas.com</a>
          <a href="https://lotussekuritas.com/about/announcement" target="_blank" rel="noopener">Pengumuman</a>
          <a href="https://lotussekuritas.com/about/faq" target="_blank" rel="noopener">Tanya jawab</a>
          <a href="https://lotussekuritas.com/services/securities/trading?code=5" target="_blank" rel="noopener">Syarat dan ketentuan</a>
        </div>
        <div>
          <h2>Di portal ini</h2>
          <NuxtLink v-for="l in portal" :key="l.to" :to="l.to">{{ l.label }}</NuxtLink>
        </div>
        <div>
          <h2>Ikuti Lotus</h2>
          <a v-for="s in sosial" :key="s.ke" :href="s.ke" target="_blank" rel="noopener">{{ s.label }}</a>
        </div>
      </div>

      <p class="izin">Lotus berizin dan diawasi Otoritas Jasa Keuangan. Lembaga terkait:
        <a v-for="(r, i) in regulator" :key="r.ke" :href="r.ke" target="_blank" rel="noopener">{{ r.label }}{{ i < regulator.length - 1 ? ', ' : '.' }}</a>
      </p>

      <img class="nama" src="/images/lotus/logo-kaki.svg" alt="Lotus Andalan Sekuritas" width="1400" height="392" loading="lazy" />

      <p class="hak">© {{ new Date().getFullYear() }} PT Lotus Andalan Sekuritas. Demo ini dibuat HamzTech; foto, berita, dan harga saham diambil dari lotussekuritas.com.</p>
    </footer>

    <UiPasangAplikasi />
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const route = useRoute()
const open = ref(false)

const navItems = [
  { to: '/#saham', label: 'Saham' },
  { to: '/artikel', label: 'Riset' },
  { to: '/#edukasi', label: 'Edukasi' },
  { to: '/produk', label: 'Reksa dana' },
  { to: '/#platform', label: 'LOTS' },
  { to: '/#tentang', label: 'Tentang' },
]
const portal = [
  { to: '/artikel', label: 'Artikel dan riset' },
  { to: '/promo', label: 'Promo dan acara' },
  { to: '/produk', label: 'Reksa dana' },
  { to: '/bandingkan', label: 'Bandingkan produk' },
  { to: '/manajer-investasi', label: 'Manajer investasi' },
]
const sosial = [
  { label: 'Instagram', ke: 'https://www.instagram.com/lotus_sekuritas/' },
  { label: 'YouTube', ke: 'https://www.youtube.com/@Lotussekuritas' },
  { label: 'Facebook', ke: 'https://www.facebook.com/profile.php?id=100066979584345' },
  { label: 'X', ke: 'https://twitter.com/lotus_sekuritas' },
  { label: 'LinkedIn', ke: 'https://www.linkedin.com/company/lotussekuritas/' },
]
const regulator = [
  { label: 'Bursa Efek Indonesia', ke: 'https://idx.co.id/id/anggota-bursa-dan-partisipan/profil-anggota-bursa/YJ' },
  { label: 'KSEI', ke: 'https://www.ksei.co.id/' },
  { label: 'IDClear', ke: 'https://www.idclear.co.id/' },
  { label: 'Indonesia SIPF', ke: 'https://www.indonesiasipf.co.id/' },
  { label: 'LAPS SJK', ke: 'https://lapssjk.id/' },
]
const isActive = (path: string) => !path.includes('#') && route.path.startsWith(path)
</script>

<style scoped>
.kepala { position: sticky; top: 0; z-index: 40; background: #fff; color: #1c2150; }
.baris { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem; height: 72px; padding-inline: var(--tepi); }
.logo { display: flex; align-items: center; min-height: 44px; } .logo img { height: 52px; width: auto; margin-top: -8px; }
.menu { display: none; gap: 0.25rem; font-weight: 600; } .menu a { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 0.85rem; transition: background-color 0.2s; } .menu a:hover { background: #e9f5d0; } .menu a.kini { background: #252b61; color: #fff; }
.aksi { display: flex; align-items: center; gap: 0.5rem; } .masuk, .buka-menu { display: inline-flex; align-items: center; min-height: 44px; padding-inline: 0.75rem; font-weight: 600; } .masuk { display: none; } .masuk:hover, .buka-menu:hover { text-decoration: underline; text-underline-offset: 4px; }
.utama { min-height: 44px; padding-inline: 1.25rem; font-size: 1rem; background: #252b61; color: #fff; } .utama:hover { background: #9bca41; color: #1c2150; }
.menu-hp { background: #9bca41; padding: 0.75rem var(--tepi) 1.5rem; display: grid; animation: turun 0.35s cubic-bezier(0.16, 1, 0.3, 1); } .menu-hp a { font-size: 3rem; padding: 0.3rem 0; min-height: 48px; }
@keyframes turun { from { opacity: 0; transform: translateY(-12px); } }
@media (min-width: 1024px) { .menu { display: flex; } .masuk { display: inline-flex; } .buka-menu, .menu-hp { display: none; } }

.kaki { background: #252b61; color: #dadeef; padding: clamp(3rem, 6vw, 5rem) var(--tepi) 1.5rem; line-height: 1.5; }
.kolom { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 2.5rem var(--sela); }
.kaki h2 { font-size: 1.125rem; font-weight: 600; color: #fff; margin-bottom: 0.35rem; }
.kolom a { display: flex; align-items: center; width: fit-content; max-width: 100%; min-height: 36px; overflow-wrap: anywhere; transition: color 0.2s; } .kolom a:hover { color: #9bca41; }
.izin { margin-top: 2.5rem; max-width: 46rem; } .izin a:hover { color: #9bca41; }
.nama { display: block; width: 100%; height: auto; margin: clamp(2.5rem, 6vw, 5rem) 0 1.5rem; }
.hak { font-size: 0.9375rem; }
@media (max-width: 767px) { .kolom { grid-template-columns: repeat(2, minmax(0, 1fr)); } .kolom a { min-height: 44px; } .logo img { height: 46px; } .utama { padding-inline: 0.9rem; font-size: 0.9375rem; } .aksi { gap: 0.15rem; } .baris { gap: 0.5rem; height: 64px; } .kolom p { font-size: 0.9375rem; } .kolom { font-size: 0.9375rem; } }
@media (prefers-reduced-motion: reduce) { .menu-hp { animation: none; } }
</style>
