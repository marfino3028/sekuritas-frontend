<template>
  <div class="min-h-screen bg-surface-page flex flex-col font-sans">
    <a href="#isi" class="lompat">Langsung ke isi</a>
    <p class="penanda" role="note">Situs demo buatan HamzTech. Nama, produk, dan angka di sini fiktif dan bukan penawaran efek.</p>

    <header class="kepala">
      <NuxtLink to="/" class="logo"><img src="/logo.png" :alt="BRAND.name" width="672" height="192" /></NuxtLink>
      <nav aria-label="Menu utama" class="tautan">
        <NuxtLink v-for="i in MENU" :key="i.to" :to="i.to" :class="{ aktif: aktif(i.to) }">{{ i.label }}</NuxtLink>
      </nav>
      <div class="masuk">
        <NuxtLink v-if="authStore.token" to="/dashboard" class="btn-cta">Portal investor</NuxtLink>
        <template v-else>
          <NuxtLink to="/login" class="teks">Masuk</NuxtLink>
          <NuxtLink to="/register" class="btn-cta">Buka rekening</NuxtLink>
        </template>
        <button ref="tombolMenu" type="button" class="buka-menu" :aria-expanded="menu" aria-controls="menu-hp" @click="menu = !menu">
          <span class="sr-only">{{ menu ? 'Tutup menu' : 'Buka menu' }}</span>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path :d="menu ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 17h18'" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" /></svg>
        </button>
      </div>
      <nav v-if="menu" id="menu-hp" aria-label="Menu" class="menu-hp">
        <NuxtLink v-for="i in MENU" :key="i.to" :to="i.to" @click="menu = false">{{ i.label }}</NuxtLink>
        <NuxtLink v-if="!authStore.token" to="/login" @click="menu = false">Masuk</NuxtLink>
      </nav>
    </header>

    <main id="isi" class="flex-1" tabindex="-1">
      <slot />
    </main>

    <footer class="kaki">
      <div class="atas">
        <div>
          <h2>Pakai platform ini untuk perusahaan Anda</h2>
          <p>
            Aplikasi investor, CMS operasional, dan verifikasi e-KTP di demo ini dibuat HamzTech untuk manajer investasi.
            Logo, warna, produk, dan alurnya mengikuti perusahaan Anda.
          </p>
        </div>
        <a :href="BRAND.website" target="_blank" rel="noopener" class="btn-cta">Bicara dengan HamzTech</a>
      </div>

      <div class="kolom">
        <div>
          <h3>Reksa dana</h3>
          <NuxtLink v-for="d in dana" :key="d.id" :to="`/produk/${d.id}`">{{ namaDana(d.name) }}</NuxtLink>
          <NuxtLink to="/bandingkan">Bandingkan produk</NuxtLink>
        </div>
        <div>
          <h3>Layanan</h3>
          <NuxtLink to="/register">Buka rekening</NuxtLink>
          <NuxtLink to="/login">Portal investor</NuxtLink>
          <NuxtLink to="/#simulasi">Simulasi investasi</NuxtLink>
          <NuxtLink to="/promo">Promo dan acara</NuxtLink>
        </div>
        <div>
          <h3>Informasi</h3>
          <NuxtLink to="/tentang-kami">Tentang demo ini</NuxtLink>
          <NuxtLink to="/artikel">Artikel</NuxtLink>
          <NuxtLink to="/hubungi-kami">Kontak dan pengaduan</NuxtLink>
          <NuxtLink to="/syarat">Syarat dan privasi</NuxtLink>
        </div>
        <div>
          <h3>Kontak contoh</h3>
          <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a>
          <p>{{ BRAND.hours }}</p>
          <p>{{ BRAND.address }}</p>
        </div>
      </div>

      <div class="bawah">
        <img src="/logo-white.png" :alt="BRAND.name" width="672" height="192" loading="lazy" />
        <p>
          {{ BRAND.ojkStatement }} Pada produk nyata, investasi reksa dana mengandung risiko. Calon investor wajib membaca
          prospektus, dan kinerja masa lalu tidak mencerminkan kinerja masa depan. &copy; {{ new Date().getFullYear() }} HamzTech.
        </p>
      </div>
    </footer>

    <AjakanPasang />
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const route = useRoute()
const { dana, load } = useFunds()
onMounted(load)

const MENU = [
  { to: '/produk', label: 'Produk' },
  { to: '/#simulasi', label: 'Simulasi' },
  { to: '/bandingkan', label: 'Bandingkan' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/tentang-kami', label: 'Tentang' },
  { to: '/hubungi-kami', label: 'Kontak' },
]
const aktif = (path: string) => !path.includes('#') && route.path.startsWith(path)

const menu = ref(false)
const tombolMenu = ref<HTMLButtonElement | null>(null)
const esc = (e: KeyboardEvent) => { if (e.key === 'Escape' && menu.value) { menu.value = false; tombolMenu.value?.focus() } }
watch(() => route.fullPath, () => { menu.value = false })
onMounted(() => addEventListener('keydown', esc))
onBeforeUnmount(() => removeEventListener('keydown', esc))
</script>

<style scoped>
.lompat { position: absolute; left: 12px; top: -60px; z-index: 60; background: var(--malam); color: #fff; padding: 12px 18px; border-radius: 10px; font-weight: 700; }
.lompat:focus { top: 8px; }
.penanda { background: var(--kuning); color: var(--malam); font-size: .875rem; font-weight: 600; line-height: 1.35; padding: 8px var(--tepi); }
.kepala { position: sticky; top: 0; z-index: 40; background: #fff; height: 72px; padding: 0 var(--tepi); display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 24px; }
.logo img { height: 46px; width: auto; }
.tautan { display: flex; justify-content: center; gap: clamp(4px, 1vw, 14px); }
.tautan a, .teks { display: inline-flex; align-items: center; min-height: 44px; padding: 0 10px; font-weight: 600; font-size: 1rem; color: var(--malam); border-radius: 8px; transition: background-color .18s; }
.tautan a:hover, .teks:hover { background: var(--muda); }
.tautan .aktif { color: #0f5fd9; font-weight: 700; }
.masuk { display: flex; align-items: center; gap: 10px; }
.buka-menu { display: none; width: 48px; height: 48px; place-items: center; border-radius: 10px; background: var(--muda); color: var(--malam); }
.menu-hp { display: none; }
.kaki { background: var(--malam); color: #fff; padding: clamp(56px, 7vw, 112px) var(--tepi) 40px; }
.atas { display: grid; grid-template-columns: 1fr auto; gap: 28px 48px; align-items: end; }
.atas h2 { font-weight: 900; font-size: var(--langkah-judul); line-height: 1; letter-spacing: -.04em; max-width: 14em; }
.atas p { margin-top: 18px; font-size: var(--langkah-isi); line-height: 1.55; max-width: 40em; }
.atas .btn-cta { min-height: 56px; }
.kolom { display: grid; grid-template-columns: repeat(4, 1fr); gap: 36px 24px; margin: clamp(48px, 6vw, 96px) 0; }
.kolom h3 { font-weight: 800; font-size: 1.25rem; margin-bottom: 8px; }
.kolom a, .kolom p { display: flex; align-items: center; min-height: 40px; font-size: 1rem; }
.kolom a:hover { text-decoration: underline; text-underline-offset: 4px; }
.bawah { display: grid; grid-template-columns: auto 1fr; gap: 24px 48px; align-items: center; }
.bawah img { height: 56px; width: auto; }
.bawah p { font-size: .875rem; line-height: 1.55; max-width: 46em; }
@media (max-width: 1099px) {
  .tautan, .teks { display: none; }
  .kepala { grid-template-columns: 1fr auto; }
  .buka-menu { display: grid; }
  .menu-hp { display: grid; position: absolute; top: 100%; left: 0; right: 0; background: #fff; padding: 8px var(--tepi) 24px; height: calc(100dvh - 72px); align-content: start; overflow-y: auto; }
  .menu-hp a { font-family: 'Red Hat Display'; font-weight: 800; font-size: 2rem; letter-spacing: -.035em; min-height: 60px; display: flex; align-items: center; color: var(--malam); }
}
@media (max-width: 1099px) { .atas { grid-template-columns: 1fr; } .atas .btn-cta { justify-self: start; } }
@media (max-width: 767px) {
  .kepala { height: 64px; gap: 10px; }
  .menu-hp { height: calc(100dvh - 64px); }
  .logo img { height: 38px; }
  .kepala .btn-cta { padding: 0 12px; font-size: 1rem; min-height: 46px; }
  .penanda { font-size: .8125rem; }
  .atas, .bawah { grid-template-columns: 1fr; }
  .kolom { grid-template-columns: 1fr 1fr; }
  .kolom > div:last-child { grid-column: 1 / -1; }
  .kolom a, .kolom p { min-height: 44px; overflow-wrap: anywhere; }
}
</style>
