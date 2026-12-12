<template>
  <div ref="akar" class="depan" :style="gaya">
    <!-- ============ Pembuka: aplikasi yang bisa memakai merek siapa pun ============ -->
    <section class="hero" aria-labelledby="judul-utama">
      <div class="kiri">
        <h1 id="judul-utama">Reksa dana<br />mulai Rp100 ribu</h1>
        <div class="ajakan">
          <p>Buka rekening dengan e-KTP dan swafoto, pilih produk, lalu pantau nilainya dari satu aplikasi.</p>
          <div class="tombol-baris">
            <NuxtLink to="/register" class="aksi">Buka rekening</NuxtLink>
            <NuxtLink to="/produk" class="tautan">Lihat produk</NuxtLink>
          </div>
        </div>
        <div class="panggung" :style="{ '--geser': geser }">
          <DepanLayarProduk class="belakang" />
          <DepanLayarPortofolio class="muka" />
        </div>
      </div>
      <DepanPemilihMerek class="merek" />
    </section>

    <!-- ============ Produk ============ -->
    <section class="produk" aria-labelledby="judul-produk">
      <div class="kop">
        <h2 id="judul-produk" data-masuk>Empat produk untuk dicoba</h2>
        <p data-masuk style="--urut: 1">
          NAB per {{ tanggalNab }}. Semua bisa dibeli mulai Rp100 ribu. Ketuk satu produk untuk melihat grafik, biaya, dan risikonya.
        </p>
      </div>
      <ul>
        <li v-for="(d, i) in urutRisiko" :key="d.id" data-masuk :style="{ '--urut': i }">
          <NuxtLink :to="`/produk/${d.id}`">
            <h3>{{ namaDana(d.name) }}</h3>
            <dl>
              <div><dt>Risiko</dt><dd>{{ labelRisiko(d.risk_label) }}</dd></div>
              <div><dt>NAB per unit</dt><dd>{{ formatNab(d.nav_per_unit) }}</dd></div>
              <div><dt>1 tahun</dt><dd>{{ formatPersen(d.performance_1yr) }}</dd></div>
            </dl>
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink to="/bandingkan" class="banding">Bandingkan produk berdampingan</NuxtLink>
    </section>

    <!-- ============ Simulasi ============ -->
    <DepanSimulasi />

    <!-- ============ Buka rekening ============ -->
    <section class="rekening" aria-labelledby="judul-rekening">
      <div class="kop">
        <h2 id="judul-rekening" data-masuk>Buka rekening dari ponsel</h2>
        <p data-masuk style="--urut: 1">
          Siapkan e-KTP. Aplikasi membaca datanya, mencocokkan wajah, lalu menampilkan skor verifikasi.
          Tersedia juga jalur manual yang diperiksa petugas.
        </p>
      </div>
      <ol class="empat">
        <li v-for="(t, i) in TAHAP" :key="t.id" :class="t.id" data-masuk :style="{ '--urut': i }">
          <h3>{{ t.judul }}</h3>
          <p>{{ t.isi }}</p>
          <DepanKeadaanRekening :tahap="t.id" />
        </li>
      </ol>
    </section>

    <!-- ============ Sisi manajer investasi ============ -->
    <section class="tim" aria-labelledby="judul-tim">
      <div class="kop">
        <h2 id="judul-tim" data-masuk>Tim Anda bekerja dari CMS</h2>
        <p data-masuk style="--urut: 1">
          Yang diketuk investor di aplikasi langsung muncul di meja tim operasional.
          Potret di bawah diambil dari CMS demo ini.
          <a href="https://micms.hamztech.my.id" target="_blank" rel="noopener">Buka CMS demo</a>
        </p>
      </div>
      <div class="papan">
        <figure class="lebar" data-masuk>
          <div class="bingkai"><img src="/images/hamztech/cms/kyc.webp" alt="Daftar pengajuan KYC di CMS: nama investor, NIK tersamar, status, tombol setujui dan tolak" width="1600" height="1072" loading="lazy" /></div>
          <figcaption><h3>Periksa pengajuan rekening</h3>Petugas melihat data, dokumen, dan skor verifikasi, lalu menyetujui atau menolak.</figcaption>
        </figure>
        <figure data-masuk style="--urut: 1">
          <div class="bingkai"><img src="/images/hamztech/cms/produk.webp" alt="Daftar produk reksa dana di CMS dengan NAB per unit, kinerja 1 tahun, dan dana kelolaan" width="1200" height="1005" loading="lazy" /></div>
          <figcaption><h3>Perbarui NAB dan produk</h3>Angka yang diubah di sini langsung tampil di aplikasi investor.</figcaption>
        </figure>
        <figure data-masuk>
          <div class="bingkai"><img src="/images/hamztech/cms/transaksi.webp" alt="Daftar transaksi pembelian di CMS dengan nominal dan statusnya" width="1200" height="1005" loading="lazy" /></div>
          <figcaption><h3>Pantau transaksi</h3>Pembelian dan penjualan masuk antrean, lalu dikirim ke S-INVEST. Di demo ini pengirimannya simulasi.</figcaption>
        </figure>
        <figure class="lebar" data-masuk style="--urut: 1">
          <div class="bingkai"><img src="/images/hamztech/cms/laporan.webp" alt="Halaman laporan transaksi di CMS dengan pilihan unduh Excel dan CSV" width="1600" height="1072" loading="lazy" /></div>
          <figcaption><h3>Unduh laporan</h3>Transaksi, KYC, dana kelolaan, nasabah, dan NAB tersedia dalam Excel atau CSV.</figcaption>
        </figure>
      </div>
    </section>

    <!-- ============ Artikel ============ -->
    <section v-if="artikel.length" class="bacaan" aria-labelledby="judul-bacaan">
      <div class="kop">
        <h2 id="judul-bacaan" data-masuk>Belajar sebelum membeli</h2>
        <p data-masuk style="--urut: 1"><NuxtLink to="/artikel">Semua artikel</NuxtLink></p>
      </div>
      <div class="susun">
        <NuxtLink v-for="(a, i) in artikel" :key="a.id" :to="`/artikel/${a.slug}`" data-masuk :style="{ '--urut': i }">
          <span class="sampul"><img :src="gambarArtikel(a.image_url)" alt="" width="1600" height="900" loading="lazy" /></span>
          <h3>{{ a.title }}</h3>
          <p v-if="i === 0">{{ a.excerpt }}</p>
        </NuxtLink>
      </div>
    </section>

    <!-- ============ Penutup: formulir daftar sudah terbuka ============ -->
    <section class="tutup" aria-labelledby="judul-tutup">
      <div>
        <h2 id="judul-tutup" data-masuk>Mulai dari email Anda</h2>
        <p data-masuk style="--urut: 1">
          Setelah ini Anda membuat kata sandi, lalu memilih verifikasi otomatis atau manual.
        </p>
      </div>
      <form data-ui data-masuk style="--urut: 2" @submit.prevent="daftar">
        <DepanTandaMerek />
        <label for="email-daftar">Email</label>
        <input id="email-daftar" v-model="email" type="email" name="email" autocomplete="email" required placeholder="nama@email.com" />
        <button type="submit" class="aksi">Buka rekening</button>
        <p>Sudah punya akun? <NuxtLink to="/login">Masuk</NuxtLink></p>
      </form>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'HamzTech Reksa Dana (Demo): reksa dana mulai Rp100 ribu' })

interface Article { id: number | string; title: string; slug: string; excerpt: string | null; image_url: string | null }

const akar = ref<HTMLElement | null>(null)
useMasuk(akar)

const { get } = useApi()
const { dana, load } = useFunds()
const { gaya, muat } = useMerekCoba()
const artikel = ref<Article[]>([])
const email = ref('')

const URUT = ['HPU', 'HOP', 'HPT', 'HBO']
const urutRisiko = computed(() => [...dana.value].sort((a, b) => URUT.indexOf(a.fund_code) - URUT.indexOf(b.fund_code)))
const tanggalNab = computed(() => new Date(dana.value[0].nav_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }))

const labelRisiko = (r?: string) => (r ?? '').replace(/\s*-\s*(\w)/, (_, h) => '-' + h.toLowerCase())

const TAHAP = [
  { id: 'ktp', judul: 'Foto e-KTP', isi: 'NIK, nama, tanggal lahir, dan alamat terisi sendiri di formulir.' },
  { id: 'wajah', judul: 'Ambil swafoto', isi: 'Wajah diperiksa keasliannya dan dicocokkan dengan foto di e-KTP.' },
  { id: 'ttd', judul: 'Tanda tangan', isi: 'Goreskan dengan jari di layar. Tidak perlu mencetak dokumen.' },
  { id: 'aktif', judul: 'Rekening aktif', isi: 'Status dan nomor SID terlihat di aplikasi begitu pengajuan lolos.' },
] as const

const daftar = () => navigateTo({ path: '/register', query: { email: email.value.trim() } })

// Layar di belakang bergeser pelan saat halaman digulir
const geser = ref(0)
let bingkai = 0
const gulir = () => {
  if (bingkai) return
  bingkai = requestAnimationFrame(() => { bingkai = 0; geser.value = Math.min(1, scrollY / innerHeight) })
}
onMounted(async () => {
  muat()
  load()
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('scroll', gulir, { passive: true })
  try {
    const res = await get<{ data: Article[] }>('/articles', { per_page: 4 })
    artikel.value = (res?.data ?? []).slice(0, 4)
  } catch { artikel.value = [] }
})
onBeforeUnmount(() => removeEventListener('scroll', gulir))
</script>

<style scoped>
.depan { overflow-x: clip; }
.depan :is(h1, h2) { font-weight: 900; letter-spacing: -.045em; }
.aksi { display: inline-flex; align-items: center; justify-content: center; min-height: 56px; padding: 0 30px; border-radius: 10px; background: var(--aksi); color: var(--aksi-teks); font-weight: 700; font-size: 1.0625rem; transition: transform .18s var(--lentur), background-color .3s, filter .18s; }
.aksi:hover { filter: brightness(1.08); transform: translateY(-2px); }
.aksi:active { transform: scale(.97); }

/* ---------- Pembuka ---------- */
.hero { display: grid; grid-template-columns: minmax(0, 1fr) 248px; background: var(--merek); color: var(--merek-teks); transition: background-color .35s, color .35s; min-height: min(calc(100svh - 108px), 980px); }
.kiri { position: relative; padding: clamp(28px, 3.4vw, 52px) 0 0 var(--tepi); display: grid; grid-template-columns: minmax(260px, 4.4fr) minmax(0, 7fr); grid-template-rows: auto 1fr; overflow: hidden; }
h1 { grid-column: 1 / -1; font-size: min(8.1vw, 15.5svh, 8.5rem); line-height: .9; position: relative; z-index: 2; }
.ajakan { padding: clamp(28px, 2.9vw, 44px) 0 40px; max-width: 30em; }
.ajakan p { font-size: clamp(1.1875rem, .85rem + 1.15vw, 1.5rem); line-height: 1.34; font-weight: 500; max-width: 17em; }
.tombol-baris { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 26px; margin-top: 26px; }
.tautan { display: inline-flex; align-items: center; min-height: 48px; font-weight: 700; font-size: 1.0625rem; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.tautan:hover { text-decoration-thickness: 4px; }
.panggung { position: relative; min-height: 540px; margin-top: 28px; font-size: clamp(14px, 1.22vw, 18px); }
.panggung > * { position: absolute; will-change: transform; }
.muka { top: 0; left: 2.2em; z-index: 1; animation: naik .9s var(--lentur) both; }
.belakang { left: 26.2em; top: 2.6em; transform: translateY(calc(var(--geser) * -70px)); animation: naik 1.1s .12s var(--lentur) backwards; }
@keyframes naik { from { transform: translateY(90px); opacity: 0; } }

/* ---------- Kop bagian ---------- */
.kop { display: grid; gap: 16px clamp(24px, 5vw, 80px); padding: 0 var(--tepi); }
.kop h2 { font-size: var(--langkah-judul); line-height: 1; }
.kop p { font-size: var(--langkah-isi); line-height: 1.55; max-width: 34em; }
.kop a { font-weight: 700; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; display: inline-block; padding: 4px 0; }
.kop a:hover { color: var(--merek-putih); }

/* ---------- Produk: satu nama per baris poster ---------- */
.produk { background: #fff; padding: clamp(72px, 9vw, 144px) 0 clamp(56px, 7vw, 112px); }
.produk ul { margin-top: clamp(28px, 4vw, 56px); }
.produk li > a { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 8px 32px; padding: clamp(14px, 1.5vw, 24px) var(--tepi); transition: background-color .22s, color .22s, padding .35s var(--lentur); }
.produk h3 { font-weight: 900; font-size: clamp(2.35rem, 7.1vw, 7.25rem); line-height: .96; letter-spacing: -.05em; }
.produk dl { display: grid; grid-template-columns: 9.5em 7em 5em; gap: 20px; font-size: 1.0625rem; font-variant-numeric: tabular-nums; }
.produk dt { font-size: .875rem; }
.produk dd { font-weight: 700; }
.produk li > a:hover, .produk li > a:focus-visible { background: var(--merek); color: var(--merek-teks); padding-left: calc(var(--tepi) * 1.8); }


.banding { display: inline-flex; align-items: center; min-height: 56px; margin: clamp(24px, 3vw, 40px) var(--tepi) 0; padding: 0 26px; border-radius: 10px; background: var(--malam); color: #fff; font-weight: 700; font-size: 1.0625rem; transition: background-color .18s, transform .18s var(--lentur); }
.banding:hover { background: #12305f; }
.banding:active { transform: scale(.98); }

/* ---------- Rekening: empat bidang ---------- */
.rekening { background: #fff; padding-top: clamp(72px, 9vw, 144px); }
.empat { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin-top: clamp(36px, 4.5vw, 64px); }
.empat li { padding: clamp(24px, 2.4vw, 36px) clamp(16px, 1.9vw, 28px) 0; display: flex; flex-direction: column; overflow: hidden; }
.empat h3 { font-weight: 800; font-size: clamp(1.6rem, 2.3vw, 2.25rem); line-height: 1.05; letter-spacing: -.035em; }
.empat p { font-size: 1.0625rem; line-height: 1.45; margin: 10px 0 32px; min-height: 4.4em; }
.empat :deep(.potong) { margin: auto auto 0; transition: transform .4s var(--lentur); }
.empat li:hover :deep(.potong) { transform: translateY(-8px); }
.empat .ktp { background: var(--malam); color: #fff; }
.empat .wajah { background: var(--kuning); }
.empat .ttd { background: var(--biru-bidang); color: #fff; }
.empat .aktif { background: #bfe6cd; }

/* ---------- CMS ---------- */
.tim { background: var(--muda); padding: clamp(72px, 9vw, 144px) 0; }
.papan { display: grid; grid-template-columns: repeat(12, 1fr); gap: clamp(32px, 4vw, 64px) clamp(16px, 2vw, 32px); padding: 0 var(--tepi); margin-top: clamp(36px, 4.5vw, 64px); }
.papan figure { grid-column: span 5; }
.papan .lebar { grid-column: span 7; }
.bingkai { overflow: hidden; border-radius: 12px; background: #fff; height: clamp(230px, 31vw, 470px); }
.bingkai img { width: 100%; height: 100%; object-fit: cover; object-position: left top; transition: transform .8s var(--lentur); }
.papan figure:hover img { transform: scale(1.03); }
figcaption { font-size: var(--langkah-isi); line-height: 1.5; margin-top: 18px; max-width: 36em; }
figcaption h3 { font-weight: 800; font-size: 1.5rem; letter-spacing: -.03em; margin-bottom: 4px; }

/* ---------- Bacaan ---------- */
.bacaan { background: #fff; padding: clamp(72px, 9vw, 144px) 0; }
.susun { display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(3, auto); gap: clamp(20px, 2vw, 32px); padding: 0 var(--tepi); margin-top: clamp(32px, 4vw, 56px); }
.susun a { grid-column: 8 / -1; display: grid; grid-template-columns: 42% 1fr; gap: 20px; align-items: center; }
.susun a:first-child { grid-column: 1 / 8; grid-row: 1 / 4; display: block; }
.sampul { display: block; overflow: hidden; border-radius: 12px; aspect-ratio: 16 / 9; }
.sampul img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s var(--lentur); }
.susun a:hover img { transform: scale(1.04); }
.susun h3 { font-weight: 800; font-size: clamp(1.125rem, 1.6vw, 1.5rem); line-height: 1.15; }
.susun a:hover h3 { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; }
.susun a:first-child h3 { font-size: clamp(1.6rem, 3vw, 2.75rem); margin-top: 20px; letter-spacing: -.035em; line-height: 1.05; }
.susun a p { font-size: var(--langkah-isi); line-height: 1.5; margin-top: 10px; max-width: 38em; }

/* ---------- Penutup ---------- */
.tutup { background: var(--merek); color: var(--merek-teks); display: grid; grid-template-columns: 7fr 5fr; gap: 40px clamp(24px, 5vw, 80px); align-items: end; padding: clamp(72px, 9vw, 144px) var(--tepi); transition: background-color .35s, color .35s; }
.tutup h2 { font-size: min(8.1vw, 8.5rem); line-height: .92; max-width: 6.4em; }
.tutup > div > p { font-size: var(--langkah-lead); line-height: 1.38; font-weight: 500; margin-top: 24px; max-width: 26em; }
.tutup form { background: #fff; color: var(--malam); border-radius: 20px; padding: clamp(22px, 2.6vw, 36px); display: grid; gap: 10px; }
.tutup form :deep(.tanda) { font-size: 1.15rem; margin-bottom: 12px; }
.tutup form label { font-weight: 700; }
.tutup form input { height: 56px; border: 2px solid var(--malam); border-radius: 10px; font-size: 1.0625rem; padding: 0 16px; width: 100%; }
.tutup form input::placeholder { color: #5b6780; }
.tutup form .aksi { width: 100%; margin-top: 6px; }
.tutup form p { font-size: 1rem; margin-top: 6px; }
.tutup form a { font-weight: 700; text-decoration: underline; text-underline-offset: 4px; padding: 12px 0; }

@media (min-width: 900px) {
  .kop { grid-template-columns: 7fr 5fr; align-items: end; }
}
@media (max-width: 1199px) {
  .produk li > a { grid-template-columns: 1fr; padding-top: 28px; padding-bottom: 36px; }
  .produk dl { font-size: 1rem; }
  .empat { grid-template-columns: 1fr 1fr; }
  .empat p { min-height: 0; }
}
@media (max-width: 1023px) {
  .hero { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .kiri { padding-right: var(--tepi); display: block; }
  h1 { font-size: min(10.4vw, 7rem); line-height: .94; }
  .ajakan { padding-bottom: 0; max-width: 32em; }
  .panggung { height: clamp(430px, 74vw, 620px); min-height: 0; margin-top: 32px; font-size: clamp(14.5px, 2vw, 17px); }
  .muka { left: 0; }
}
@media (max-width: 767px) {
  .muka { left: 50%; margin-left: -12.5em; }
  .belakang { display: none; }
  .tombol-baris .aksi { flex: 1 1 auto; }
  .produk dl { grid-template-columns: 1.5fr 1.2fr 1fr; gap: 12px; }
  .produk li > a { padding-top: 18px; padding-bottom: 26px; }
  .produk h3 { font-size: 10.6vw; }
  .papan figure, .papan .lebar { grid-column: 1 / -1; }
  .bingkai { height: 78vw; }
  /* Di HP potret dipotong lebih dekat supaya isinya terbaca */
  .bingkai img { width: 205%; max-width: none; height: auto; }
  .susun { display: grid; grid-template-columns: 1fr; grid-template-rows: none; gap: 24px; }
  .susun a, .susun a:first-child { grid-column: 1; grid-row: auto; }
  .susun a { grid-template-columns: 38% 1fr; gap: 14px; }
  .tutup { grid-template-columns: 1fr; }
  .tutup h2 { font-size: 13vw; }
}
@media (max-width: 599px) {
  .empat { grid-template-columns: 1fr; }
  .empat li { padding: 32px var(--tepi) 0; }
}
@media (prefers-reduced-motion: reduce) {
  .belakang { transform: none; }
}
</style>
