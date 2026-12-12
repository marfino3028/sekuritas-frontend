<template>
  <div ref="akar" class="beranda">
    <HomeHeroBursa />
    <HomePapanSaham />
    <HomeLangkahRekening />

    <section id="berita" class="berita">
      <div class="kepala">
        <h2 class="poster" data-masuk>Kabar emiten terbaru</h2>
      </div>
      <div class="dua">
        <div class="sisi">
          <a v-for="b in utama" :key="b.ke" :href="b.ke" target="_blank" rel="noopener" class="utama" data-masuk>
            <span class="bingkai"><img :src="b.gambar" alt="" width="280" height="210" loading="lazy" /></span>
            <h3>{{ b.judul }}</h3>
            <p>{{ b.ringkas }}</p>
            <p class="tgl">{{ b.tanggal }}</p>
          </a>
        </div>
        <ul class="daftar">
          <li v-for="b in emiten" :key="b.kode" data-masuk>
            <a :href="b.ke" target="_blank" rel="noopener"><span class="poster">{{ b.kode }}</span><span class="judul">{{ b.judul }}</span></a>
          </li>
          <li class="sumber"><span>Berita 11 Desember 2026, dibuka di lotussekuritas.com.</span><NuxtLink to="/artikel" class="tautan">Artikel dan riset di portal ini</NuxtLink></li>
        </ul>
      </div>
    </section>

    <section id="edukasi" class="edukasi">
      <h2 class="poster" data-masuk>Belajar sebelum bel berbunyi</h2>
      <div class="kelas">
        <a class="pagi" href="https://www.instagram.com/lotus_sekuritas/" target="_blank" rel="noopener" data-masuk>
          <span class="jam poster">08.00</span>
          <span class="teks"><b class="poster">Get To Know Stocks Now</b>Siaran langsung di Instagram setiap hari bursa, satu jam sebelum Sesi I dibuka.</span>
          <img src="/images/lotus/foto/act2.webp" alt="Poster siaran Get To Know Stocks Now bersama tim riset Lotus" width="370" height="250" loading="lazy" />
        </a>
        <figure class="seminar" data-masuk>
          <span class="bingkai"><img src="/images/lotus/foto/seminar-go-public.webp" alt="Panel narasumber di panggung seminar The Gateway to Growth: Go Public Now" width="768" height="452" loading="lazy" /></span>
          <figcaption>Lotus menjadi narasumber sosialisasi go public bersama OJK, IDX, KSEI, dan KPEI, 22 Agustus 2024.</figcaption>
        </figure>
        <a class="kecil" href="https://lotussekuritas.com/activities/spm/2/Sekolah-Pasar-Modal-Level-1---Universitas-Pamulang" target="_blank" rel="noopener" data-masuk>
          <img src="/images/lotus/foto/act3.webp" alt="Mahasiswa mengikuti Sekolah Pasar Modal di ruang kuliah" width="370" height="250" loading="lazy" />
          <span class="teks"><b>Sekolah Pasar Modal</b>Level 1, bersama Universitas Pamulang.</span>
        </a>
        <a class="kecil" href="https://lotussekuritas.com/activities/webinar/10/Kekhawatiran-Resesi-Global-Mulai-Mereda,-Haruskah-Tetap-Waspada?" target="_blank" rel="noopener" data-masuk>
          <img src="/images/lotus/foto/act1.webp" alt="Poster webinar Bedah Saham Trending" width="370" height="250" loading="lazy" />
          <span class="teks"><b>Bedah Saham Trending</b>Webinar bersama analis Lotus dan narasumber tamu.</span>
        </a>
      </div>
      <NuxtLink to="/promo" class="tombol" data-masuk>Lihat acara di portal</NuxtLink>
    </section>

    <section id="platform" class="lots">
      <div class="kata">
        <h2 class="poster" data-masuk>LOTS di layar mana saja</h2>
        <p class="jelas" data-masuk>Lotus Online Trading System dipakai untuk jual beli saham, memantau portofolio, dan melihat pergerakan harga.</p>
        <ul data-masuk>
          <li v-for="u in unduhan" :key="u.nama"><a :href="u.ke" target="_blank" rel="noopener" class="poster">{{ u.nama }}</a></li>
        </ul>
      </div>
      <div class="rupa">
        <img class="alat-lots" src="/images/lotus/foto/platform.webp" alt="Aplikasi LOTS di ponsel dan tablet" width="621" height="389" loading="lazy" data-masuk />
        <div class="kutipan" data-masuk>
          <img src="/images/lotus/foto/p-sarah.webp" alt="" width="240" height="240" loading="lazy" />
          <div>
            <blockquote>“Pakai LOTS Trading pas hunting saham emang paling oke. Apps nya anti nge lag, dan user friendly banget.”</blockquote>
            <p class="asal">Sarah, Marcomm Sahamology. Dikutip dari lotussekuritas.com.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="tentang" class="tentang">
      <figure class="foto"><img src="/images/lotus/foto/tim-lotus.webp" srcset="/images/lotus/foto/tim-lotus-900.webp 900w, /images/lotus/foto/tim-lotus.webp 2000w" sizes="100vw" alt="Puluhan karyawan Lotus berfoto bersama di sebuah ruang jamuan" width="2000" height="1333" loading="lazy" /></figure>
      <div class="cerita">
        <h2 class="poster" data-masuk>Di bursa sejak 1990</h2>
        <div class="kolom">
          <p data-masuk>Perusahaan ini berdiri tahun 1990 sebagai PT Lautandhana Securindo dan memakai nama <mark>PT Lotus Andalan Sekuritas</mark> sejak 18 April 2017. Di Bursa Efek Indonesia kode brokernya <mark>YJ</mark>.</p>
          <p data-masuk>Lotus berizin sebagai <mark>perantara pedagang efek</mark> (KEP-14/PM/1992) dan <mark>penjamin emisi efek</mark> (KEP-03/PM/PEE/2005), serta diawasi Otoritas Jasa Keuangan.</p>
          <p data-masuk>Kantor pusatnya di <mark>The City Tower lantai 7</mark>, Jalan M.H. Thamrin 81, Jakarta. Cabangnya ada di Puri, Tangerang, Bandung, Surabaya, dan Medan.</p>
        </div>
        <div class="penutup" data-masuk>
          <NuxtLink to="/register" class="tombol">Buka rekening</NuxtLink>
          <a href="tel:+622123951010" class="tautan">Telepon 021 2395 1010</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { utama, emiten } from '~/data/berita'

definePageMeta({ layout: 'public' })
useHead({ title: 'Lotus Andalan Sekuritas: broker saham YJ sejak 1990 (demo)' })

const unduhan = [
  { nama: 'Web', ke: 'https://trade.lots.co.id/' },
  { nama: 'Android', ke: 'https://play.google.com/store/apps/details?id=id.co.lots.mobile' },
  { nama: 'iPhone', ke: 'https://apps.apple.com/id/app/lots-lotus-online-trading/id1612377684' },
  { nama: 'Windows', ke: 'https://update.lots.co.id/api/downloads/latest/windows/x86_64' },
  { nama: 'macOS', ke: 'https://update.lots.co.id/api/downloads/latest/darwin/universal' },
]

// Bagian halaman masuk berurutan saat terlihat. Kelas `siap` baru dipasang di sini,
// jadi isi tetap tampil bila pengamat tidak tersedia.
const akar = ref<HTMLElement | null>(null)
let pengamat: IntersectionObserver | undefined
onMounted(() => {
  if (!akar.value || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  pengamat = new IntersectionObserver((isi) => {
    isi.filter((e) => e.isIntersecting).forEach((e, i) => {
      const el = e.target as HTMLElement
      el.style.transitionDelay = `${Math.min(i, 9) * 55}ms`
      el.classList.add('masuk')
      pengamat?.unobserve(el)
      setTimeout(() => { el.style.transitionDelay = ''; el.classList.add('selesai') }, 1500)
    })
  }, { rootMargin: '0px 0px -6% 0px' })
  akar.value.classList.add('siap')
  akar.value.querySelectorAll('[data-masuk]').forEach((el) => pengamat!.observe(el))
})
onBeforeUnmount(() => pengamat?.disconnect())
</script>

<style scoped>
.beranda { font-size: 1.125rem; line-height: 1.5; color: #1c2150; background: #fff; }
.beranda :deep(h2) { font-size: clamp(3.25rem, 8.6vw, 9rem); line-height: 0.88; text-wrap: balance; }
.beranda.siap :deep([data-masuk]:not(.selesai)) { opacity: 0; transform: translateY(26px); transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
.beranda.siap :deep([data-masuk].masuk) { opacity: 1; transform: none; }
.tautan { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.tautan:hover { text-decoration-thickness: 3px; }
.berita, .edukasi, .lots, .tentang { padding: var(--jeda) var(--tepi); scroll-margin-top: 72px; }

.berita { background: #fff; }
.kepala { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 0.5rem 2rem; }
.dua { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--sela); margin-top: clamp(1.75rem, 3.5vw, 3rem); }
.sisi { grid-column: 1 / 5; display: grid; gap: 2.5rem; align-content: start; }
.utama { display: block; }
.bingkai { display: block; overflow: hidden; }
.bingkai img { display: block; width: 100%; height: auto; transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); }
.utama .bingkai { width: min(100%, 340px); } a:hover .bingkai img, .seminar:hover .bingkai img { transform: scale(1.04); }
.utama h3 { font-size: 1.5rem; font-weight: 600; line-height: 1.22; margin-top: 0.9rem; text-wrap: balance; }
.utama p { margin-top: 0.4rem; } .utama .tgl { font-size: 0.9375rem; color: #3d4466; } .utama:hover h3 { text-decoration: underline; text-underline-offset: 4px; }
.daftar { grid-column: 5 / 13; display: grid; gap: 6px; align-content: start; }
.daftar li:not(.sumber) a { display: grid; grid-template-columns: minmax(8rem, 16vw) minmax(0, 1fr); align-items: center; gap: 1.5rem; background: #eef0f8; padding: 0.9rem 1.5rem; min-height: 8.1rem; transition: background-color 0.25s, color 0.25s, padding 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.daftar li:not(.sumber) a:hover, .daftar li:not(.sumber) a:focus-visible { background: #9bca41; padding-left: 2.25rem; }
.daftar .poster { font-size: clamp(3.5rem, 6.8vw, 7rem); line-height: 0.85; } .daftar .judul { font-size: 1.5rem; font-weight: 600; line-height: 1.3; }
.sumber { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 2rem; padding-top: 0.4rem; } .sumber > span { font-size: 0.9375rem; color: #3d4466; }

.edukasi { background: #252b61; color: #fff; }
.edukasi h2 { color: #9bca41; }
.kelas { display: grid; grid-template-columns: repeat(14, minmax(0, 1fr)); gap: clamp(1.5rem, 3vw, 2.5rem) var(--sela); margin: clamp(1.75rem, 3.5vw, 3rem) 0 2rem; align-items: end; }
.kelas img { display: block; width: 100%; height: auto; } .teks { display: block; margin-top: 0.8rem; } .teks b { display: block; font-size: 1.5rem; line-height: 1.25; font-weight: 600; }
.pagi { grid-column: 1 / 7; background: #9bca41; color: #1c2150; align-self: stretch; display: flex; flex-direction: column; padding: 1.5rem 1.5rem 0; overflow: hidden; }
.pagi .jam { font-size: clamp(6.5rem, 15.5vw, 16rem); line-height: 0.8; } .pagi .teks { margin: 1.5rem 0 1.75rem; } .pagi .teks b { font-size: clamp(2.75rem, 5vw, 5rem); line-height: 0.92; font-weight: 800; margin-bottom: 0.75rem; text-wrap: balance; } .pagi img { width: calc(100% + 3rem); max-width: none; margin: auto -1.5rem 0; transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1); transform-origin: bottom; } .pagi:hover img { transform: scale(1.04); }
.seminar { grid-column: 7 / 15; align-self: start; } .seminar figcaption { margin-top: 0.8rem; max-width: 38rem; }
.kelas { grid-template-rows: auto auto; } .pagi { grid-row: 1 / 3; } .kecil { grid-column: span 4; align-self: start; }
.kecil img { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); } .kecil:hover img { transform: translateY(-6px); } .kecil:hover b { text-decoration: underline; text-underline-offset: 4px; }
.edukasi .tombol { background: #fff; color: #1c2150; } .edukasi .tombol:hover { background: #9bca41; }

.lots { background: #9bca41; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--sela); }
.kata { grid-column: 1 / 7; } .jelas { margin-top: 1.25rem; max-width: 30rem; }
.kata ul { margin-top: 2rem; display: flex; flex-wrap: wrap; gap: 6px; }
.kata li a { display: flex; align-items: center; min-height: 4.5rem; padding: 0.2rem 1.4rem; background: #252b61; color: #fff; font-size: 2.5rem; line-height: 1; transition: background-color 0.2s, color 0.2s, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1); } .kata li a:hover { background: #fff; color: #1c2150; transform: translateY(-4px); } .kata li a:active { transform: none; }
.rupa { grid-column: 7 / 13; display: flex; flex-direction: column; gap: 2rem; justify-content: space-between; } .alat-lots { width: 100%; max-width: 760px; height: auto; align-self: end; }
.kutipan { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: 1.25rem; align-items: end; } .kutipan img { width: 120px; height: 120px; background: #c9e58f; } blockquote { font-size: 1.5rem; line-height: 1.35; font-weight: 600; } .asal { font-size: 0.9375rem; margin-top: 0.5rem; }

.tentang { background: #fff; padding: 0; } .foto { height: min(86svh, 62vw); overflow: hidden; } .foto img { width: 100%; height: 112%; object-fit: cover; object-position: 50% 62%; animation: geser 1s linear both; animation-timeline: view(); }
@keyframes geser { from { transform: translateY(0); } to { transform: translateY(-10.5%); } }
.cerita { padding: clamp(3rem, 6vw, 5.5rem) var(--tepi) var(--jeda); }
.kolom { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.5rem clamp(1.5rem, 4vw, 4rem); margin-top: clamp(1.75rem, 3vw, 2.75rem); font-size: clamp(1.25rem, 1.7vw, 1.5rem); line-height: 1.38; }
mark { background: #c9e58f; color: inherit; padding: 0 0.12em; box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.penutup { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.75rem; margin-top: 2.25rem; } .penutup .tombol { background: #252b61; color: #fff; } .penutup .tombol:hover { background: #3a4485; }

@media (max-width: 1023px) {
  .sisi, .daftar, .kata, .rupa { grid-column: 1 / -1; } .daftar { margin-top: 2.5rem; } .rupa { margin-top: 2.5rem; }
  .kelas { grid-template-columns: repeat(2, minmax(0, 1fr)); } .pagi, .seminar { grid-column: 1 / -1; grid-row: auto; } .kecil { grid-column: span 1; }
  .kolom { grid-template-columns: minmax(0, 1fr); max-width: 40rem; }
}
@media (max-width: 767px) {
  .beranda :deep(h2) { font-size: min(13.2vw, 6rem); }
  .utama { display: grid; grid-template-columns: 7.5rem minmax(0, 1fr); column-gap: 1rem; } .utama .bingkai { grid-row: 1 / 4; } .utama h3 { margin-top: 0; font-size: 1.25rem; } .utama p:not(.tgl) { display: none; } .sisi { gap: 1.25rem; }
  .daftar li:not(.sumber) a { grid-template-columns: minmax(0, 1fr); gap: 0.4rem; padding: 1rem 1.1rem 1.1rem; } .daftar .poster { font-size: 3.75rem; } .daftar .judul { font-size: 1.125rem; }
  .pagi .jam { font-size: 37vw; } .kecil .teks b { font-size: 1.25rem; } .kecil .teks { font-size: 1rem; }
  .kata li a { font-size: 2.125rem; min-height: 3.75rem; padding-inline: 1.1rem; }
  .kutipan { grid-template-columns: 84px minmax(0, 1fr); align-items: start; } .kutipan img { width: 84px; height: 84px; } blockquote { font-size: 1.1875rem; } .foto { height: 78vw; }
}
@media (prefers-reduced-motion: reduce) { .foto img { animation: none; height: 100%; } .bingkai img, .daftar li:not(.sumber) a { transition: none; } }
</style>
