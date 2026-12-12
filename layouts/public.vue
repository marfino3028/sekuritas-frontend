<template>
  <div class="min-h-screen flex flex-col bg-white font-sans">
    <a href="#isi" class="lewati">Langsung ke isi</a>
    <PitaDemo />

    <header class="atas">
      <div class="wadah baris">
        <NuxtLink to="/" class="logo" aria-label="Beranda LiF" @click="buka = false">
          <img src="/logo.png" alt="LiF Manajemen Investasi" width="235" height="146" />
        </NuxtLink>

        <nav class="menu" aria-label="Menu utama">
          <NuxtLink v-for="m in menu" :key="m.to" :to="m.to" :aria-current="aktif(m.to) ? 'page' : undefined">{{ m.label }}</NuxtLink>
        </nav>

        <div class="aksi">
          <NuxtLink v-if="authStore.token" to="/dashboard" class="tombol">Rekening saya</NuxtLink>
          <template v-else>
            <NuxtLink to="/login" class="masuk">Masuk</NuxtLink>
            <NuxtLink to="/register" class="tombol">Buka rekening</NuxtLink>
          </template>
          <button type="button" class="buka" :aria-expanded="buka" aria-controls="menu-hp" @click="buka = !buka">
            {{ buka ? 'Tutup' : 'Menu' }}
          </button>
        </div>
      </div>

      <nav v-show="buka" id="menu-hp" class="menu-hp" aria-label="Menu utama">
        <NuxtLink v-for="m in menu" :key="m.to" :to="m.to" :aria-current="aktif(m.to) ? 'page' : undefined" @click="buka = false">{{ m.label }}</NuxtLink>
        <NuxtLink v-if="!authStore.token" to="/login" @click="buka = false">Masuk</NuxtLink>
      </nav>
    </header>

    <main id="isi" class="flex-1">
      <slot />
    </main>

    <WaspadaPenipuan />

    <footer class="kaki">
      <div class="wadah">
        <div class="kaki-atas">
          <img src="/logo-white.png" alt="LiF Manajemen Investasi" width="235" height="146" class="kaki-logo" loading="lazy" />
          <address>
            <b>{{ LIF.legalName }}</b>
            <span>Menara Batavia Lantai 6 Unit 3A, Jl. K.H. Mas Mansyur No. 126, Jakarta Pusat 10220</span>
            <span>Senin sampai Jumat, 08.30–17.00</span>
            <a :href="LIF.phoneTel">{{ LIF.phone }}</a>
            <a :href="`mailto:${LIF.email}`">{{ LIF.email }}</a>
            <a :href="`mailto:${LIF.emailMarketing}`">{{ LIF.emailMarketing }}</a>
          </address>
          <nav aria-label="Produk">
            <b>Produk</b>
            <NuxtLink v-for="f in funds" :key="f.id" :to="`/produk/${f.id}`">{{ f.name }}</NuxtLink>
            <NuxtLink to="/bandingkan">Bandingkan produk</NuxtLink>
            <NuxtLink to="/#simulasi">Simulasi</NuxtLink>
          </nav>
          <nav aria-label="Perusahaan">
            <b>Perusahaan</b>
            <NuxtLink to="/tentang-kami">Tentang LiF</NuxtLink>
            <NuxtLink to="/artikel">Artikel</NuxtLink>
            <NuxtLink to="/promo">Promo dan acara</NuxtLink>
            <NuxtLink to="/hubungi-kami">Kontak dan pengaduan</NuxtLink>
            <a :href="LIF.social.instagram" target="_blank" rel="noopener">Instagram</a>
            <a :href="LIF.social.linkedin" target="_blank" rel="noopener">LinkedIn</a>
            <a :href="LIF.social.youtube" target="_blank" rel="noopener">YouTube</a>
          </nav>
        </div>

        <p class="kaki-risiko">
          {{ LIF.ojkStatement }} Investasi melalui reksa dana mengandung risiko. Calon investor wajib membaca dan
          memahami prospektus sebelum memutuskan untuk berinvestasi. Kinerja masa lalu tidak mencerminkan kinerja di
          masa mendatang.
        </p>

        <div class="kaki-logo2">
          <img v-for="l in logoKaki" :key="l.src" :src="`/images/lif/logo-footer/${l.src}.png`" :alt="l.alt" loading="lazy" />
        </div>
      </div>

      <div class="kaki-demo">
        <div class="wadah">
          <p>
            <b>Ini situs demo, dibuat oleh <a href="https://hamztech.my.id" target="_blank" rel="noopener">HamzTech</a>.</b>
            Bukan situs resmi PT LiF Manajemen Investasi. Akun, KYC, dan transaksi di sini hanya contoh. Untuk
            berinvestasi sungguhan, kunjungi <a href="https://lif-investasi.co.id" target="_blank" rel="noopener">lif-investasi.co.id</a>.
          </p>
          <p class="kredit">
            Gambar sesawi: <a href="https://commons.wikimedia.org/wiki/File:Sinapis_nigra_Mann.jpg" target="_blank" rel="noopener">Sinapis nigra, Johann Gottlieb Mann, 1828</a> (domain publik);
            <a href="https://commons.wikimedia.org/wiki/File:Sinapis_nigra_(modern%3DBrassica_nigra)_-_Pl0250_-_FloraBatava-KB-v04.jpg" target="_blank" rel="noopener">Flora Batava, pelat 250</a> (domain publik);
            <a href="https://commons.wikimedia.org/w/index.php?curid=157715467" target="_blank" rel="noopener">ladang sesawi, মোঃ সাকিবুল হাসান</a>, dipotong, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>;
            <a href="https://commons.wikimedia.org/w/index.php?curid=44542991" target="_blank" rel="noopener">biji sesawi, Dsaikia2015</a>, dipotong, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Semuanya lewat Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>

    <AjakanPasang />
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const route = useRoute()
const { funds, load } = useLifFunds()
onMounted(load)

const buka = ref(false)
watch(() => route.fullPath, () => { buka.value = false })
onMounted(() => {
  const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') buka.value = false }
  window.addEventListener('keydown', esc)
  onBeforeUnmount(() => window.removeEventListener('keydown', esc))
})

const menu = [
  { to: '/produk', label: 'Produk' },
  { to: '/bandingkan', label: 'Bandingkan' },
  { to: '/#simulasi', label: 'Simulasi' },
  { to: '/tentang-kami', label: 'Tentang LiF' },
  { to: '/artikel', label: 'Artikel' },
  { to: '/hubungi-kami', label: 'Kontak' },
]
const aktif = (path: string) => !path.includes('#') && route.path.startsWith(path)

const logoKaki = [
  { src: 'reksadana', alt: 'Reksa Dana, pahami, nikmati' },
  { src: 'lapssjk', alt: 'LAPS SJK' },
  { src: 'inklusi', alt: 'Inklusi Keuangan' },
  { src: 'gencarkan', alt: 'Gencarkan' },
  { src: 'ksei', alt: 'KSEI' },
]
</script>

<style scoped>
.lewati { position: absolute; left: -9999px; }
.lewati:focus { left: 12px; top: 12px; z-index: 60; background: #fff; padding: 12px 18px; border-radius: 999px; }

.atas { position: sticky; top: 0; z-index: 40; background: #fff; }
.baris { display: flex; align-items: center; gap: 24px; height: 84px; }
.logo { flex: none; }
.logo img { height: 58px; width: auto; }
.menu { display: flex; gap: clamp(16px, 2vw, 34px); margin-left: auto; }
.menu a { font-size: 17px; min-height: 44px; display: inline-flex; align-items: center; white-space: nowrap; position: relative; }
.menu a::after { content: ''; position: absolute; left: 50%; bottom: 2px; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%; background: var(--biji); transform: scale(0); transition: transform 0.25s var(--ease); }
.menu a:hover::after, .menu a[aria-current='page']::after { transform: scale(1); }
.aksi { display: flex; align-items: center; gap: 18px; margin-left: clamp(12px, 2vw, 32px); }
.masuk { font-size: 17px; min-height: 44px; display: inline-flex; align-items: center; }
.masuk:hover { color: var(--biru); text-decoration: underline; text-underline-offset: 5px; }
.buka { display: none; min-height: 48px; padding: 0 4px; font-size: 17px; font-weight: 500; }
.menu-hp { display: none; }

@media (max-width: 1100px) {
  .menu, .masuk { display: none; }
  .aksi { margin-left: auto; }
  .buka { display: inline-flex; align-items: center; }
  .menu-hp { display: grid; background: #fff; padding: 8px var(--tepi) 28px; position: absolute; inset: 100% 0 auto; max-height: calc(100svh - 72px); overflow-y: auto; box-shadow: 0 24px 40px rgba(11, 32, 58, 0.16); }
  .menu-hp[style*='display: none'] { display: none !important; }
  .menu-hp a { font-size: 28px; font-weight: 500; letter-spacing: -0.02em; min-height: 54px; display: flex; align-items: center; }
  .menu-hp a[aria-current='page'] { color: var(--biru); }
}
@media (max-width: 640px) {
  .baris { height: 72px; gap: 12px; }
  .logo img { height: 48px; }
  .aksi { gap: 14px; }
  .aksi .tombol { min-height: 44px; padding: 0 18px; font-size: 16px; }
}

.kaki { background: var(--navy); color: #fff; }
.kaki-atas { display: grid; grid-template-columns: 1.1fr 1.6fr 1.3fr 1fr; gap: 40px clamp(24px, 4vw, 64px); padding-block: clamp(56px, 7vw, 104px) 48px; }
.kaki-logo { width: clamp(130px, 13vw, 200px); height: auto; }
address { font-style: normal; display: grid; align-content: start; gap: 4px; font-size: 16px; line-height: 1.5; max-width: 34ch; }
.kaki nav { display: grid; align-content: start; font-size: 16px; }
.kaki b { font-weight: 600; }
.kaki-atas b { display: block; margin-bottom: 6px; font-size: 17px; }
.kaki-atas a { min-height: 34px; display: inline-flex; align-items: center; }
.kaki a:hover { color: #f1ac81; }
.kaki-risiko { font-size: 16px; line-height: 1.55; max-width: 76ch; color: #d1dce9; }
.kaki-logo2 { display: flex; flex-wrap: wrap; align-items: center; gap: 20px 36px; padding-block: 36px 48px; }
.kaki-logo2 img { height: 34px; width: auto; }
.kaki-demo { background: var(--biji); color: var(--navy); }
.kaki-demo .wadah { display: grid; grid-template-columns: 1.2fr 1fr; gap: 20px clamp(24px, 5vw, 80px); padding-block: 28px; }
.kaki-demo p { font-size: 16px; line-height: 1.5; }
.kaki-demo a { text-decoration: underline; text-underline-offset: 3px; }
.kaki-demo a:hover { color: #fff; }
.kaki-demo .kredit { font-size: 14px; overflow-wrap: anywhere; }
@media (max-width: 1000px) {
  .kaki-atas { grid-template-columns: 1fr 1fr; }
  .kaki-demo .wadah { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .kaki-atas { grid-template-columns: 1.2fr 1fr; gap: 32px 20px; }
  .kaki-logo, address { grid-column: 1 / -1; }
  .kaki-atas a { min-height: 44px; }
}
</style>
