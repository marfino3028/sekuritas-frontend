<template>
  <section id="rekening" class="langkah">
    <h2 class="poster" data-masuk>Lima langkah, satu e-KTP</h2>
    <div class="isi">
      <ol>
        <li v-for="(l, i) in langkah" :key="l.nama" data-masuk>
          <h3><button type="button" class="poster" :aria-expanded="aktif === i" :aria-controls="`langkah-${i}`" @click="aktif = i">{{ l.nama }}</button></h3>
          <div :id="`langkah-${i}`" class="rinci" :class="{ buka: aktif === i }"><div><p>{{ l.isi }}</p><img class="hp" :src="l.gambar" :alt="`Formulir ${l.nama} di portal demo`" width="780" height="1180" loading="lazy" /></div></div>
        </li>
      </ol>
      <div class="layar" data-masuk>
        <img v-for="(l, i) in langkah" :key="l.gambar" :src="l.gambar" :alt="aktif === i ? `Formulir ${l.nama} di portal demo` : ''" :class="{ tampil: aktif === i }" width="780" height="1180" loading="lazy" />
      </div>
      <div class="siapkan" data-masuk>
        <h3>Siapkan dulu</h3>
        <ul><li>e-KTP, atau paspor untuk warga negara asing</li><li>Rekening tabungan atas nama sendiri</li><li>NPWP, bila sudah punya</li><li>Kamera ponsel atau laptop untuk swafoto</li></ul>
        <NuxtLink to="/register" class="tombol">Buka rekening</NuxtLink>
        <a href="https://www.youtube.com/@Lotussekuritas" target="_blank" rel="noopener" class="tautan">Tonton panduan di YouTube</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Nama dan isi langkah sama dengan formulir di /pembukaan-rekening/ekyc; gambarnya tangkapan layar formulir itu.
const langkah = [
  { nama: 'Verifikasi', isi: 'Foto e-KTP dan swafoto. Data di e-KTP terbaca otomatis, Anda tinggal memeriksa, lalu memilih saham reguler, saham syariah, atau obligasi.', gambar: '/images/lotus/langkah/1.webp' },
  { nama: 'Data pribadi', isi: 'Pilih Full Service dengan sales atau Full Online lewat LOTS. Lengkapi alamat, agama, status, dan nomor ponsel.', gambar: '/images/lotus/langkah/2.webp' },
  { nama: 'Data pekerjaan', isi: 'Pekerjaan, sumber dana, dan pendapatan per tahun, termasuk apakah Anda terafiliasi dengan Lotus.', gambar: '/images/lotus/langkah/3.webp' },
  { nama: 'Informasi tambahan', isi: 'Tujuan dan pengalaman investasi, ditambah pernyataan pajak luar negeri (FATCA).', gambar: '/images/lotus/langkah/4.webp' },
  { nama: 'Persyaratan', isi: 'Setujui ketentuan rekening dana nasabah dan Lotus, tanda tangan di layar, periksa sekali lagi, lalu kirim.', gambar: '/images/lotus/langkah/5.webp' },
]
const aktif = ref(0)
</script>

<style scoped>
.langkah { background: #e9f5d0; color: #1c2150; padding: var(--jeda) var(--tepi) 0; scroll-margin-top: 72px; overflow: hidden; }
.isi { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--sela); margin-top: clamp(1.75rem, 3.5vw, 3rem); align-items: start; }
ol { grid-column: 1 / 6; padding-bottom: var(--jeda); }
ol button { display: block; width: 100%; text-align: left; padding: 0.35rem 0; }
ol .poster { font-size: clamp(2.5rem, 4.1vw, 4.5rem); line-height: 1; white-space: nowrap; color: #5b6493; transition: color 0.25s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
ol button:hover, ol button[aria-expanded='true'] { color: #252b61; }
ol button[aria-expanded='true'] { transform: translateX(0.6rem); }
.rinci { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.rinci.buka { grid-template-rows: 1fr; } .rinci > div { overflow: hidden; visibility: hidden; transition: visibility 0.4s; } .rinci.buka > div { visibility: visible; }
.rinci p { max-width: 27rem; padding: 0.15rem 0 0.9rem 0.6rem; font-size: 1.125rem; line-height: 1.5; }
.hp { display: none; }
.layar { grid-column: 6 / 10; position: relative; aspect-ratio: 780 / 1180; align-self: end; background: #fff; overflow: hidden; }
.layar img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; opacity: 0; transform: translateY(24px); transition: opacity 0.3s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
.layar img.tampil { opacity: 1; transform: none; }
.siapkan { grid-column: 10 / 13; padding-left: 0.5rem; }
.siapkan h3 { font-size: 1.5rem; font-weight: 600; } .siapkan ul { margin: 0.75rem 0 1.5rem; font-size: 1.125rem; line-height: 1.4; } .siapkan li + li { margin-top: 0.7rem; }
.tombol { background: #252b61; color: #fff; } .tombol:hover { background: #3a4485; }
.tautan { display: flex; align-items: center; min-height: 44px; margin-top: 0.5rem; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 1023px) {
  .isi { display: flex; flex-direction: column; align-items: stretch; }
  ol { padding-bottom: 1.5rem; } ol button { min-height: 48px; } .siapkan { padding: 0 0 2.5rem; }
  .layar { display: none; } .hp { display: block; width: 100%; max-width: 420px; aspect-ratio: 780 / 700; object-fit: cover; object-position: top; margin-bottom: 1.25rem; }
}
@media (prefers-reduced-motion: reduce) { .rinci, .layar img, ol .poster { transition: none; } }
</style>
