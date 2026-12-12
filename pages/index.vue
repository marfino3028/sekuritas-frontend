<template>
  <div class="beranda">
    <!-- ===== Layar pertama: biji sesawi (titik "i" logo) yang tumbuh ===== -->
    <section class="depan">
      <div class="wadah depan-isi">
        <div class="depan-teks">
          <h1><span class="baris-judul"><span>Reksa dana,</span></span> <span class="baris-judul"><span>mulai {{ rupiah(minimal) }}</span></span></h1>
          <p class="pengantar">
            PT LiF Manajemen Investasi mengelola empat reksa dana. Buka rekening dari ponsel dengan e-KTP dan swafoto,
            tanpa datang ke kantor.
          </p>
          <div class="depan-aksi">
            <NuxtLink to="/register" class="tombol besar">Buka rekening</NuxtLink>
            <a href="#nab" class="taut">Lihat NAB keempat produk</a>
          </div>
          <dl v-if="daftar.length" class="ringkas angka">
            <div v-for="f in daftar" :key="f.id"><dt>{{ f.name.replace(/^LiF /, '') }}</dt><dd>{{ nab(f.nav_per_unit) }}</dd></div>
          </dl>
        </div>
      </div>
      <figure class="biji">
        <span class="bulat" aria-hidden="true"></span>
        <img src="/images/sesawi/sesawi-hitam.webp" width="1100" height="1817" fetchpriority="high"
          alt="Gambar botani tanaman sesawi hitam dari tahun 1828: batang, daun, dan bunga kuning di pucuknya" />
        <figcaption>Sesawi hitam. Saat berdiri pada 1994, perusahaan ini bernama PT&nbsp;Biji&nbsp;Sesawi.</figcaption>
      </figure>
    </section>

    <!-- ===== NAB ===== -->
    <section id="nab" class="nab">
      <div class="wadah">
        <div class="kepala-bagian">
          <h2 v-tumbuh class="judul">NAB keempat reksa dana</h2>
          <p v-tumbuh="80" class="isi">Per unit, {{ tanggalNab || 'memuat tanggal' }}. Luas lingkaran sebanding dengan dana kelolaan.</p>
        </div>

        <div v-if="gagal" class="isi gagal">
          Data NAB belum bisa dimuat. <button type="button" class="taut" @click="muat">Coba lagi</button>
        </div>
        <div v-else class="nab-isi">
          <ul class="produk" @mouseleave="sorot = null">
            <li v-for="(f, i) in daftar" :key="f.id" v-tumbuh="i * 80">
              <NuxtLink :to="`/produk/${f.id}`" :class="{ aktif: f.id === terpilih?.id }" @mouseenter="sorot = f.id" @focus="sorot = f.id">
                <span class="titik"><i :style="{ width: `${garisTengah(f.total_aum, aumTerbesar) * 100}%` }"></i></span>
                <span class="nama"><b>{{ f.name }}</b><small>{{ f.fund_type_label }}, risiko {{ f.risk_label.toLowerCase().replace(' - ', ' ke ') }}</small></span>
                <span class="nilai angka"><b>{{ nab(f.nav_per_unit) }}</b><small>{{ persen(f.performance_1yr) }} dalam 1 tahun</small></span>
              </NuxtLink>
            </li>
            <template v-if="!daftar.length"><li v-for="i in 4" :key="`k${i}`" class="kosong" aria-hidden="true"></li></template>
          </ul>

          <div v-if="terpilih" class="lensa" aria-hidden="true">
            <Transition name="ganti" mode="out-in">
              <div :key="terpilih.id">
                <p class="lensa-nama">{{ terpilih.name }}</p>
                <p class="lensa-angka angka">{{ miliar(terpilih.total_aum) }}</p>
                <p>dana kelolaan</p>
                <dl class="angka">
                  <div><dt>Perubahan harian</dt><dd>{{ persen(terpilih.nav_change_pct) }}</dd></div>
                  <div><dt>Sejak awal tahun</dt><dd>{{ persen(terpilih.performance_ytd) }}</dd></div>
                  <div><dt>Pembelian minimal</dt><dd>{{ rupiah(terpilih.min_subscription) }}</dd></div>
                </dl>
                <p class="lensa-bank">Disimpan di {{ bank(terpilih.custodian_bank) }}</p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== Simulasi ===== -->
    <section id="simulasi" class="simulasi">
      <div class="wadah sim-isi">
        <div class="sim-kiri">
          <h2 v-tumbuh class="judul">Hitung perkiraan hasilnya</h2>

          <div v-tumbuh="80" class="sim-baris" role="group" aria-label="Cara menabung">
            <button v-for="m in cara" :key="m.kunci" type="button" class="pil" :aria-pressed="sim.cara === m.kunci" @click="sim.cara = m.kunci">{{ m.label }}</button>
          </div>

          <div v-tumbuh="140" class="sim-dua">
            <label>
              <span>{{ sim.cara === 'rutin' ? 'Setoran tiap bulan' : 'Uang yang ditanam' }}</span>
              <span class="rp"><em>Rp</em><input :value="ketik" type="text" inputmode="numeric" autocomplete="off" class="angka" @input="ubahNominal" /></span>
            </label>
            <label>
              <span>Reksa dana</span>
              <select v-model.number="sim.fund">
                <option v-for="f in daftar" :key="f.id" :value="f.id">{{ f.name }}</option>
              </select>
            </label>
          </div>

          <label v-tumbuh="200" class="geser">
            <span>Lama menanam <b class="angka">{{ sim.tahun }} tahun</b></span>
            <input v-model.number="sim.tahun" type="range" min="1" max="20" :style="{ '--isi': `${((sim.tahun - 1) / 19) * 100}%` }" />
          </label>

          <p v-if="fundSim" class="sim-catatan">
            Memakai imbal hasil {{ fundSim.name }} selama satu tahun terakhir, {{ persen(fundSim.performance_1yr, false) }}, seolah
            berulang setiap tahun. Kenyataannya naik turun. Angka ini belum dikurangi biaya pembelian dan bukan janji hasil.
          </p>
        </div>

        <div class="sim-kanan" aria-live="polite">
          <p class="sim-hasil">
            <b class="angka">{{ rupiah(hasil.akhir) }}</b>
            <span>perkiraan nilai setelah {{ sim.tahun }} tahun</span>
          </p>
          <div class="sim-bulat" aria-hidden="true">
            <i class="akhir" :style="{ transform: `scale(${skala.akhir})` }"></i>
            <i class="modal" :style="{ transform: `scale(${skala.modal})` }"></i>
          </div>
          <dl class="angka">
            <div><dt><i class="modal"></i>Uang Anda</dt><dd>{{ rupiah(hasil.modal) }}</dd></div>
            <div><dt><i class="akhir"></i>{{ hasil.selisih < 0 ? 'Penurunan' : 'Pertumbuhan' }}</dt><dd>{{ rupiah(Math.abs(hasil.selisih)) }}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <!-- ===== Bandingkan ===== -->
    <section class="banding">
      <div class="wadah">
        <div class="kepala-bagian">
          <h2 v-tumbuh class="judul">Bandingkan sebelum membeli</h2>
          <NuxtLink v-tumbuh="80" to="/bandingkan" class="taut">Bandingkan sampai tiga produk</NuxtLink>
        </div>
        <table v-if="kiri && kanan" v-tumbuh="100" class="angka">
          <thead>
            <tr>
              <td></td>
              <th v-for="sisi in (['a', 'b'] as const)" :key="sisi" scope="col">
                <label class="pemilih">
                  <span class="sr-only">Produk {{ sisi === 'a' ? 'pertama' : 'kedua' }}</span>
                  <span aria-hidden="true">{{ (sisi === 'a' ? kiri : kanan).name }}</span>
                  <select v-model.number="pilih[sisi]">
                    <option v-for="f in daftar" :key="f.id" :value="f.id" :disabled="pilih[sisi === 'a' ? 'b' : 'a'] === f.id">{{ f.name }}</option>
                  </select>
                </label>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Tingkat risiko</th>
              <td v-for="(f, i) in [kiri, kanan]" :key="i">
                <span class="risiko" :aria-label="`${f.risk_level} dari 5`"><i v-for="n in 5" :key="n" :class="{ isi: n <= f.risk_level }"></i></span>
                {{ f.risk_label.replace(' - ', ' ke ').toLowerCase() }}
              </td>
            </tr>
            <tr v-for="b in barisBanding" :key="b.label">
              <th scope="row">{{ b.label }}</th>
              <td>{{ b.isi(kiri) }}</td>
              <td>{{ b.isi(kanan) }}</td>
            </tr>
          </tbody>
        </table>
        <p class="kecil catatan">Biaya adalah batas tertinggi menurut prospektus. Imbal hasil masa lalu tidak menjamin hasil di masa depan.</p>
      </div>
    </section>

    <!-- ===== Buka rekening ===== -->
    <section id="buka-rekening" class="buka">
      <div class="wadah buka-judul">
        <h2 v-tumbuh class="judul">Rekening dibuka dari ponsel</h2>
        <p v-tumbuh="80" class="isi">
          e-KTP dibaca otomatis, wajah dicocokkan dengan foto KTP. Bila semua skor lolos, identitas disetujui saat itu
          juga. Bila tidak, tim Operasional memeriksanya paling lama satu hari kerja.
        </p>
      </div>
      <ol class="layar">
        <li v-for="(l, i) in layar" :key="l.gambar" :class="`warna-${i + 1}`">
          <div v-tumbuh="i * 90" class="hp" data-ui>
            <img :src="`/images/lif/layar/${l.gambar}.webp`" :alt="l.alt" width="640" height="1000" loading="lazy" />
          </div>
          <p>{{ l.teks }}</p>
        </li>
      </ol>
    </section>

    <!-- ===== Sejak 1994 ===== -->
    <section class="sejak">
      <div class="wadah sejak-isi">
        <img v-tumbuh src="/images/sesawi/sesawi-akar.webp" alt="Gambar botani sesawi hitam lengkap dengan akarnya, dari buku Flora Batava" width="900" height="1403" loading="lazy" class="akar" />
        <div>
          <h2 v-tumbuh class="judul">Berakar sejak 1994</h2>
          <ol class="riwayat">
            <li v-for="(r, i) in riwayat" :key="r.tahun" v-tumbuh="i * 80"><b class="angka">{{ r.tahun }}</b><p>{{ r.teks }}</p></li>
          </ol>
          <ul class="pengurus">
            <li v-for="(p, i) in pengurus" :key="p.nama" v-tumbuh="i * 60">
              <img :src="`/images/lif/manajemen/${p.foto}.png`" :alt="p.nama" width="326" height="349" loading="lazy" />
              <b>{{ p.nama }}</b><span>{{ p.jabatan }}</span>
            </li>
          </ul>
          <NuxtLink to="/tentang-kami" class="tombol tombol-terang">Kenali pengurus LiF</NuxtLink>
        </div>
      </div>
    </section>

    <!-- ===== Penghargaan & mitra ===== -->
    <section class="bukti">
      <div class="wadah">
        <div class="kepala-bagian">
          <h2 v-tumbuh class="judul">Penghargaan LiF Theologia</h2>
          <p v-tumbuh="80" class="isi">Ketiganya untuk produk yang sama: LiF Theologia Fixed Income, reksa dana pendapatan tetap.</p>
        </div>
        <div class="piagam">
          <figure v-for="(a, i) in piagam" :key="a.gambar" v-tumbuh="i * 90">
            <img :src="`/images/lif/awards/${a.gambar}.jpg`" :alt="`Piagam ${a.nama}`" :width="a.w" :height="a.h" loading="lazy" />
            <figcaption><b>{{ a.nama }}</b> {{ a.teks }}</figcaption>
          </figure>
        </div>
        <div class="mitra">
          <p v-tumbuh class="judul-kecil">Juga dijual lewat aplikasi agen penjual</p>
          <a v-tumbuh="60" href="https://www.sfsekuritas.co.id/" target="_blank" rel="noopener"><img src="/images/lif/mitra/sfast.png" alt="SF Sekuritas" width="166" height="48" loading="lazy" /><span>SFAST, SF Sekuritas</span></a>
          <a v-tumbuh="120" href="https://ajaib.co.id" target="_blank" rel="noopener"><img src="/images/lif/mitra/ajaib.png" alt="Ajaib" width="600" height="193" loading="lazy" /><span>Ajaib</span></a>
        </div>
      </div>
    </section>

    <!-- ===== Artikel ===== -->
    <section v-if="artikel.length" class="kabar">
      <div class="wadah">
        <div class="kepala-bagian">
          <h2 v-tumbuh class="judul">Belajar bersama LiF</h2>
          <NuxtLink v-tumbuh="80" to="/artikel" class="taut">Semua artikel</NuxtLink>
        </div>
        <div class="kabar-isi">
          <div v-tumbuh class="video">
            <iframe v-if="putar" :src="`https://www.youtube-nocookie.com/embed/${LIF.youtubeId}?autoplay=1&rel=0`" title="Tips menabung dari praktisi keuangan" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
            <button v-else type="button" @click="putar = true">
              <img :src="`https://i.ytimg.com/vi/${LIF.youtubeId}/hqdefault.jpg`" alt="" width="480" height="360" loading="lazy" @error="($event.target as HTMLImageElement).style.visibility = 'hidden'" />
              <span class="main" aria-hidden="true"></span>
              <span class="video-teks"><b>Tips menabung</b>Praktisi keuangan, video detikcom di YouTube</span>
            </button>
          </div>
          <ul>
            <li v-for="(a, i) in artikel" :key="a.id" v-tumbuh="i * 70">
              <NuxtLink :to="`/artikel/${a.slug}`">
                <img v-if="a.image_url" :src="a.image_url" alt="" width="500" height="320" loading="lazy" />
                <span><b>{{ a.title }}</b><small>{{ tanggal(a.published_at) }}</small></span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ===== Penutup ===== -->
    <section class="ladang">
      <img src="/images/sesawi/ladang-sesawi.webp" alt="Ladang sesawi berbunga kuning sampai ke cakrawala" width="1920" height="970" loading="lazy" />
      <div class="wadah">
        <h2 v-tumbuh class="judul">Tanam yang pertama</h2>
        <NuxtLink v-tumbuh="80" to="/register" class="tombol besar">Buka rekening</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { LifFund } from '~/composables/useLif'

definePageMeta({ layout: 'public' })
useHead({ title: 'Demo platform reksa dana LiF, dibuat HamzTech' })

interface Artikel { id: number | string; title: string; slug: string; image_url: string | null; published_at: string | null }

const { get } = useApi()
const { funds: daftar, load } = useLifFunds()

// ---------- Produk ----------
const gagal = ref(false)
const muat = async () => {
  await load()
  gagal.value = !daftar.value.length
}
const minimal = computed(() => (daftar.value.length ? Math.min(...daftar.value.map((f) => f.min_subscription)) : 100_000))
const tanggalNab = computed(() => tanggal(daftar.value[0]?.nav_date))
const aumTerbesar = computed(() => Math.max(1, ...daftar.value.map((f) => f.total_aum)))
const sorot = ref<number | null>(null)
const terakhir = ref<number | null>(null)
watch(sorot, (v) => { if (v) terakhir.value = v })
const terpilih = computed(() => daftar.value.find((f) => f.id === (sorot.value ?? terakhir.value)) ?? daftar.value[0])
const bank = (n: string) => n.replace(/^PT\s+/i, '').replace(/\s*\(Persero\)/i, '').replace(/\s+Tbk$/i, '')

// ---------- Simulasi ----------
const cara = [{ kunci: 'sekali', label: 'Sekali' }, { kunci: 'rutin', label: 'Tiap bulan' }] as const
const sim = reactive<{ cara: 'sekali' | 'rutin'; fund: number | null; nominal: number; tahun: number }>({ cara: 'sekali', fund: null, nominal: 10_000_000, tahun: 10 })
const fundSim = computed(() => daftar.value.find((f) => f.id === sim.fund))
const ketik = computed(() => (sim.nominal ? sim.nominal.toLocaleString('id-ID') : ''))
const ubahNominal = (e: Event) => {
  const el = e.target as HTMLInputElement
  sim.nominal = Math.min(Number(el.value.replace(/\D/g, '')) || 0, 100_000_000_000)
  el.value = ketik.value
}
const hasil = computed(() => {
  const r = (fundSim.value?.performance_1yr ?? 0) / 100
  if (sim.cara === 'sekali') {
    const akhir = sim.nominal * Math.pow(1 + r, sim.tahun)
    return { modal: sim.nominal, akhir, selisih: akhir - sim.nominal }
  }
  const n = sim.tahun * 12
  const rb = Math.pow(1 + r, 1 / 12) - 1
  const akhir = rb ? sim.nominal * ((Math.pow(1 + rb, n) - 1) / rb) * (1 + rb) : sim.nominal * n
  return { modal: sim.nominal * n, akhir, selisih: akhir - sim.nominal * n }
})
// Luas kedua lingkaran sebanding dengan nilainya
const skala = computed(() => {
  const maks = Math.max(hasil.value.akhir, hasil.value.modal, 1)
  return { akhir: garisTengah(hasil.value.akhir, maks), modal: garisTengah(hasil.value.modal, maks) }
})

// ---------- Bandingkan ----------
const pilih = reactive<{ a: number | null; b: number | null }>({ a: null, b: null })
const kiri = computed(() => daftar.value.find((f) => f.id === pilih.a))
const kanan = computed(() => daftar.value.find((f) => f.id === pilih.b))
const barisBanding: { label: string; isi: (f: LifFund) => string }[] = [
  { label: 'Imbal hasil 1 tahun', isi: (f) => persen(f.performance_1yr) },
  { label: 'Imbal hasil 3 tahun', isi: (f) => persen(f.performance_3yr) },
  { label: 'Biaya beli untuk Rp10 juta', isi: (f) => (f.subscription_fee ? `paling banyak ${rupiah(f.subscription_fee * 100_000)}` : 'tidak ada') },
  { label: 'Biaya jual kembali', isi: (f) => (f.redemption_fee ? `paling banyak ${persen(f.redemption_fee, false)}` : 'tidak ada') },
  { label: 'Biaya pengelolaan per tahun', isi: (f) => `paling banyak ${persen(f.management_fee, false)}` },
  { label: 'Bank kustodian', isi: (f) => bank(f.custodian_bank) },
]
watch(daftar, (l) => {
  if (!l.length) return
  const kode = (k: string, i: number) => (l.find((f) => f.fund_code === k) ?? l[Math.min(i, l.length - 1)]).id
  sim.fund ??= kode('LMM', 0)
  pilih.a ??= kode('LMM', 0)
  pilih.b ??= kode('LTFI', 1)
}, { immediate: true })

// ---------- Artikel & video ----------
const artikel = ref<Artikel[]>([])
const putar = ref(false)
onMounted(async () => {
  muat()
  try { artikel.value = (await get<{ data: Artikel[] }>('/articles', { per_page: 12 }))?.data?.filter((a) => !/promo/i.test(a.title)).slice(0, 4) ?? [] } catch { artikel.value = [] }
})

// ---------- Isi tetap (sumber: lif-investasi.co.id) ----------
const layar = [
  { gambar: 'daftar', teks: 'Mula-mula, daftar dengan email.', alt: 'Layar pendaftaran akun di ponsel' },
  { gambar: 'ktp', teks: 'Lalu foto e-KTP, datanya terisi sendiri.', alt: 'Layar hasil baca e-KTP dengan kartu contoh bertanda SPESIMEN' },
  { gambar: 'wajah', teks: 'Wajah dicocokkan dengan foto KTP.', alt: 'Layar hasil pemeriksaan wajah dengan skor contoh' },
  { gambar: 'tanda-tangan', teks: 'Terakhir, tanda tangan di layar.', alt: 'Layar persetujuan dan tanda tangan digital' },
]
const riwayat = [
  { tahun: '1994', teks: 'Berdiri sebagai PT Biji Sesawi Finansial dan Sekuritas, dipelopori beberapa dana pensiun dan tokoh Kristiani.' },
  { tahun: '1995', teks: 'Mendapat izin usaha Manajer Investasi, Keputusan Ketua BAPEPAM No. 02/PM-MI/1995.' },
  { tahun: '2016', teks: 'Berganti nama menjadi PT Corpus Kapital Manajemen setelah masuknya pemegang saham pengendali baru.' },
  { tahun: '2024', teks: 'Menjadi PT LiF Manajemen Investasi, setahun setelah Oki Widjaja menjadi pemegang saham pengendali.' },
]
const pengurus = [
  { nama: 'Mala Komalasari', jabatan: 'Direktur Utama', foto: 'mala' },
  { nama: 'Rofinus Pardede', jabatan: 'Direktur', foto: 'rofinus' },
  { nama: 'Oki Widjaja', jabatan: 'Komisaris Utama', foto: 'oki' },
  { nama: 'Joseph Puradi Wirakotan', jabatan: 'Komisaris Independen', foto: 'joshep' },
]
const piagam = [
  { gambar: 'awards-3', w: 666, h: 555, nama: 'Best Mutual Fund Awards 2026.', teks: 'Pendapatan Tetap IDR, kinerja 3 dan 5 tahun, dana kelolaan Rp10–100 miliar. Dari Investortrust dan Infovesta.' },
  { gambar: 'awards-2', w: 350, h: 292, nama: 'Best Mutual Fund Awards 2025.', teks: 'Pendapatan Tetap IDR, kinerja 1, 3, dan 5 tahun. Dari Investortrust dan Infovesta.' },
  { gambar: 'awards-1', w: 350, h: 292, nama: 'Predikat bintang lima, 2019.', teks: 'Dari Majalah Infobank dan Pasar Dana, saat masih bernama Corpus Theologia Fixed Income Fund.' },
]
</script>

<style scoped>
section { scroll-margin-top: 84px; }
.besar { min-height: 60px; padding: 0 36px; font-size: 21px; }
.kepala-bagian { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 16px 48px; margin-bottom: clamp(36px, 4.5vw, 72px); }
.kepala-bagian .isi { max-width: 40ch; }
.kepala-bagian .taut { font-size: 17px; min-height: 44px; display: inline-flex; align-items: center; }

/* ---------- layar pertama ---------- */
.depan { position: relative; overflow: hidden; min-height: min(calc(100svh - 124px), 940px, 66vw); display: flex; }
.depan-isi { width: 100%; display: flex; align-items: stretch; }
.depan-teks { position: relative; z-index: 2; width: min(58%, 900px); padding-block: 32px 110px; display: flex; flex-direction: column; justify-content: center; }
h1 { font-weight: 500; font-size: clamp(42px, 6.5vw, 116px); line-height: 0.98; letter-spacing: -0.035em; color: var(--navy); }
.baris-judul { display: block; overflow: hidden; padding-bottom: 0.12em; margin-bottom: -0.12em; white-space: nowrap; }
.baris-judul > span { display: block; animation: naik 0.95s var(--ease) both; }
.baris-judul + .baris-judul > span { animation-delay: 0.11s; }
.pengantar { margin-top: 30px; font-size: clamp(17px, 1.46vw, 25px); line-height: 1.45; max-width: 34em; animation: hadir 0.8s 0.5s var(--ease) both; }
.depan-aksi { margin-top: 36px; display: flex; flex-wrap: wrap; align-items: center; gap: 16px 32px; animation: hadir 0.8s 0.62s var(--ease) both; }
.depan-aksi .taut { font-size: 17px; min-height: 44px; display: inline-flex; align-items: center; }
.ringkas { position: absolute; left: 0; bottom: 30px; display: flex; gap: clamp(20px, 2.6vw, 44px); font-size: 16px; line-height: 1.35; animation: hadir 0.8s 0.8s var(--ease) both; }
.ringkas dd { font-weight: 500; font-size: 17px; }
.biji { position: absolute; inset: 0; pointer-events: none; }
.bulat { position: absolute; right: -9vw; bottom: calc(-26vw); width: 56vw; aspect-ratio: 1; border-radius: 50%; background: var(--biji); transform-origin: 46% 88%; animation: membesar 1.2s var(--ease) both; }
.biji img { position: absolute; right: 8.5vw; bottom: -5%; height: min(103%, 67vw); width: auto; max-width: none; animation: tumbuh 1.7s 0.35s cubic-bezier(0.3, 0.6, 0.2, 1) both; }
.biji figcaption { position: absolute; right: var(--tepi); bottom: 26px; width: 210px; font-size: 16px; line-height: 1.4; color: var(--navy); animation: hadir 0.8s 1.3s var(--ease) both; }
@keyframes naik { from { transform: translateY(105%); } }
@keyframes hadir { from { opacity: 0; transform: translateY(16px); } }
@keyframes membesar { from { transform: scale(0.03); } }
@keyframes tumbuh { from { clip-path: inset(100% 0 0 0); transform: translateY(4%); } to { clip-path: inset(0 0 0 0); } }

/* ---------- NAB ---------- */
.nab { background: var(--langit); padding-block: var(--jeda); overflow: hidden; }
.nab-isi { display: grid; grid-template-columns: minmax(0, 1fr) clamp(340px, 36vw, 600px); gap: clamp(24px, 4vw, 72px); align-items: center; }
.produk { display: grid; gap: 6px; margin-inline: -20px 0; }
.produk a { display: grid; grid-template-columns: 76px minmax(0, 1fr) auto; align-items: center; gap: 22px; padding: 20px; border-radius: 6px; transition: background-color 0.24s; }
.produk a:hover, .produk a.aktif { background: #fff; }
.titik { width: 76px; height: 76px; display: grid; place-items: center; }
.titik i { display: block; aspect-ratio: 1; border-radius: 50%; background: var(--biji); transition: transform 0.4s var(--ease); }
.produk a:hover .titik i { transform: scale(1.1); }
.produk b { display: block; font-weight: 500; font-size: clamp(21px, 1.95vw, 32px); line-height: 1.15; letter-spacing: -0.02em; }
.produk small { display: block; margin-top: 5px; font-size: 16px; }
.nilai { text-align: right; }
.kosong { height: 116px; border-radius: 6px; background: var(--langit-2); opacity: 0.6; }
.lensa { aspect-ratio: 1; border-radius: 50%; background: var(--biru); color: #fff; display: grid; place-items: center; text-align: center; font-size: 17px; margin-right: calc(var(--tepi) * -0.5); }
.lensa-nama { font-weight: 500; font-size: 21px; }
.lensa-angka { font-weight: 500; font-size: clamp(38px, 4.5vw, 68px); line-height: 1.1; letter-spacing: -0.03em; margin-top: 4px; }
.lensa dl { margin: 26px auto 22px; display: grid; gap: 6px; width: 270px; }
.lensa dl div { display: flex; justify-content: space-between; }
.lensa dd { font-weight: 500; }
.lensa-bank { font-size: 16px; max-width: 24ch; margin-inline: auto; }
.ganti-enter-active, .ganti-leave-active { transition: opacity 0.14s, transform 0.2s var(--ease); }
.ganti-enter-from { opacity: 0; transform: translateY(10px); }
.ganti-leave-to { opacity: 0; }
.gagal { min-height: 200px; }

/* ---------- simulasi ---------- */
.simulasi { background: var(--biru); color: #fff; padding-block: var(--jeda); overflow: hidden; }
.simulasi .judul { color: #fff; }
.sim-isi { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 0.95fr); gap: clamp(40px, 7vw, 130px); align-items: center; }
.sim-baris { display: flex; gap: 8px; margin: 40px 0 28px; }
.simulasi .pil { background: var(--biru-tua); color: #fff; min-height: 48px; padding: 0 24px; }
.simulasi .pil:hover { background: var(--navy); }
.simulasi .pil[aria-pressed='true'] { background: #fff; color: var(--navy); }
.sim-dua { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.sim-kiri label > span:first-child { display: block; font-size: 16px; margin-bottom: 8px; }
.rp { display: flex; align-items: center; background: #fff; color: var(--navy); border-radius: 6px; padding-left: 16px; font-size: 21px; font-weight: 500; }
.rp em { font-style: normal; }
.rp input, .sim-dua select { width: 100%; min-height: 60px; border: 0; border-radius: 6px; background-color: #fff; color: var(--navy); font-size: 21px; font-weight: 500; padding: 0 12px 0 4px; }
.sim-dua select { padding: 0 40px 0 16px; text-overflow: ellipsis; font-size: 21px; }
.rp input:focus, .sim-dua select:focus { box-shadow: 0 0 0 3px var(--biji); outline: none; }
.geser { display: block; margin-top: 34px; }
.geser b { font-weight: 500; font-size: 21px; margin-left: 10px; }
.geser input { -webkit-appearance: none; appearance: none; display: block; width: 100%; height: 56px; background: transparent; cursor: pointer; }
.geser input::-webkit-slider-runnable-track { height: 10px; border-radius: 999px; background: linear-gradient(#fff, #fff) 0 / var(--isi) 100% no-repeat, var(--biru-tua); }
.geser input::-moz-range-track { height: 10px; border-radius: 999px; background: var(--biru-tua); }
.geser input::-moz-range-progress { height: 10px; border-radius: 999px; background: #fff; }
.geser input::-webkit-slider-thumb { -webkit-appearance: none; width: 48px; height: 48px; margin-top: -19px; border-radius: 50%; background: var(--biji); transition: transform 0.2s var(--ease); }
.geser input::-moz-range-thumb { width: 48px; height: 48px; border: 0; border-radius: 50%; background: var(--biji); }
.geser input:hover::-webkit-slider-thumb { transform: scale(1.12); }
.geser input:focus-visible { outline: 3px solid #fff; outline-offset: 2px; border-radius: 999px; }
.sim-catatan { margin-top: 20px; font-size: 16px; line-height: 1.5; max-width: 56ch; }
.sim-hasil span { display: block; font-size: 17px; }
.sim-hasil b { display: block; font-weight: 500; font-size: clamp(38px, 5.2vw, 88px); line-height: 1.08; letter-spacing: -0.035em; white-space: nowrap; }
.sim-bulat { position: relative; width: min(100%, 440px); aspect-ratio: 1; margin: 26px 0; }
.sim-bulat i { position: absolute; inset: 0; border-radius: 50%; transform-origin: 50% 100%; transition: transform 0.5s var(--ease); }
.akhir { background: #a4c0e0; }
.modal { background: var(--biji); }
.sim-kanan dl { display: flex; flex-wrap: wrap; gap: 16px 44px; font-size: 16px; }
.sim-kanan dt { display: flex; align-items: center; gap: 10px; }
.sim-kanan dt i { width: 14px; height: 14px; border-radius: 50%; }
.sim-kanan dd { font-size: 25px; font-weight: 500; }

/* ---------- bandingkan ---------- */
.banding { padding-block: var(--jeda); }
table { width: 100%; border-collapse: separate; border-spacing: 0 6px; table-layout: fixed; }
table td, table th { text-align: left; font-weight: 400; padding: 20px 24px; font-size: clamp(17px, 1.46vw, 25px); line-height: 1.25; vertical-align: middle; }
thead td, thead th { padding: 0 24px 10px 0; }
thead th:last-child { padding-right: 0; }
thead td, tbody th { width: 28%; }
tbody tr > * { background: var(--langit); }
tbody th { font-size: 17px; border-radius: 6px 0 0 6px; }
tbody tr > :last-child { border-radius: 0 6px 6px 0; }
tbody td { font-weight: 500; }
.pemilih { position: relative; display: flex; align-items: center; min-height: 64px; border-radius: 6px; background: var(--navy); color: #fff; font-weight: 500; font-size: clamp(17px, 1.46vw, 25px); line-height: 1.15; padding: 8px 48px 8px 22px; transition: background-color 0.2s; }
.pemilih::after { content: ''; position: absolute; right: 20px; top: 50%; width: 14px; height: 14px; margin-top: -7px; border-radius: 50%; background: var(--biji); }
.pemilih:hover { background: var(--biru); }
.pemilih:focus-within { outline: 3px solid var(--biji); outline-offset: 3px; }
.pemilih select { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; font-size: 16px; color: var(--navy); }
.risiko { display: inline-flex; gap: 5px; margin-right: 12px; vertical-align: 1px; }
.risiko i { width: 14px; height: 14px; border-radius: 50%; background: #c3d1e1; }
.risiko i.isi { background: var(--biji); }
.catatan { max-width: 70ch; margin-top: 18px; color: var(--teks-2); }

/* ---------- buka rekening ---------- */
.buka-judul { display: grid; grid-template-columns: 1.25fr 1fr; gap: 20px 64px; align-items: end; margin-bottom: clamp(36px, 4.5vw, 72px); }
.layar { display: grid; grid-template-columns: repeat(4, 1fr); }
.layar li { display: flex; flex-direction: column; justify-content: space-between; gap: 32px; padding: 56px clamp(16px, 2vw, 32px) 32px var(--tepi); min-height: 640px; }
.layar li + li { padding-left: clamp(16px, 2.2vw, 36px); }
.hp { width: min(100%, 280px); margin-inline: auto; border-radius: 22px; overflow: hidden; background: #fff; transition: transform 0.3s var(--ease); }
.layar li:hover .hp { transform: translateY(-8px); }
.hp img { width: 100%; height: auto; display: block; }
.layar p { font-size: clamp(21px, 1.95vw, 32px); line-height: 1.15; font-weight: 500; letter-spacing: -0.015em; max-width: 15em; }
.warna-1 { background: var(--langit-2); }
.warna-2 { background: var(--biji); }
.warna-3 { background: #a4c0e0; }
.warna-4 { background: var(--biru); color: #fff; }

/* ---------- sejak 1994 ---------- */
.sejak { background: var(--navy); color: #fff; overflow: hidden; }
.sejak .judul { color: #fff; }
.sejak-isi { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: clamp(32px, 6vw, 110px); padding-block: var(--jeda); align-items: center; }
.akar { width: 112%; max-width: none; height: auto; margin-left: -8%; }
.riwayat { display: grid; gap: 22px; margin-top: 44px; }
.riwayat li { display: grid; grid-template-columns: 5.2rem 1fr; gap: 16px; align-items: baseline; }
.riwayat b { font-weight: 500; font-size: 28px; color: var(--biji); letter-spacing: -0.02em; }
.riwayat p { font-size: 17px; line-height: 1.45; max-width: 46ch; }
.pengurus { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin: 56px 0 40px; }
.pengurus img { width: 100%; height: auto; aspect-ratio: 326 / 349; object-fit: cover; object-position: top; }
.pengurus b { display: block; margin-top: 12px; font-weight: 500; font-size: 17px; line-height: 1.2; }
.pengurus span { font-size: 16px; }

/* ---------- bukti ---------- */
.bukti { padding-block: var(--jeda); }
.piagam { display: grid; grid-template-columns: 1.9fr 1fr 1fr; gap: clamp(20px, 2.6vw, 44px); align-items: end; }
.piagam img { width: 100%; height: auto; }
.piagam figcaption { margin-top: 16px; font-size: 16px; line-height: 1.45; max-width: 44ch; min-height: 7.3em; }
.piagam b { display: block; font-weight: 500; font-size: 21px; line-height: 1.25; margin-bottom: 4px; }
.mitra { margin-top: clamp(48px, 5vw, 80px); display: grid; grid-template-columns: 1.1fr 1fr 1fr; gap: 8px; }
.mitra > * { background: var(--langit); border-radius: 6px; padding: 28px; min-height: 132px; display: flex; align-items: center; justify-content: space-between; gap: 20px; font-size: 17px; }
.mitra a { transition: background-color 0.2s; }
.mitra a:hover { background: var(--langit-2); }
.mitra img { height: 48px; width: auto; max-width: 60%; object-fit: contain; }

/* ---------- kabar ---------- */
.kabar { padding-bottom: var(--jeda); }
.kabar-isi { display: grid; grid-template-columns: 1.15fr 1fr; gap: clamp(28px, 4vw, 72px); align-items: stretch; }
.video { position: relative; background: var(--navy); border-radius: 6px; overflow: hidden; min-height: 340px; }
.video button, .video iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; text-align: left; color: #fff; }
.video button img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.62; transition: opacity 0.3s, transform 0.6s var(--ease); }
.video button:hover img { opacity: 0.8; transform: scale(1.03); }
.main { position: absolute; left: 50%; top: 44%; width: 104px; height: 104px; margin: -52px; border-radius: 50%; background: var(--biji); transition: transform 0.25s var(--ease); }
.main::after { content: ''; position: absolute; left: 42px; top: 34px; border-left: 30px solid var(--navy); border-block: 18px solid transparent; }
.video button:hover .main { transform: scale(1.08); }
.video-teks { position: absolute; inset: auto 0 0; padding: 22px 28px; background: var(--navy); font-size: 16px; }
.video-teks b { display: block; font-weight: 500; font-size: 21px; letter-spacing: -0.01em; }
.kabar ul { display: grid; gap: 8px; }
.kabar li a { display: grid; grid-template-columns: 168px 1fr; gap: 22px; align-items: center; border-radius: 6px; transition: background-color 0.2s; }
.kabar li a:hover { background: var(--langit); }
.kabar li img { width: 168px; height: 116px; object-fit: cover; border-radius: 6px; }
.kabar li b { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; font-weight: 500; font-size: 21px; line-height: 1.25; }
.kabar li small { display: block; margin-top: 6px; font-size: 16px; color: var(--teks-2); }

/* ---------- ladang ---------- */
.ladang { position: relative; overflow: hidden; }
.ladang > img { width: 100%; height: clamp(420px, 50vw, 760px); object-fit: cover; object-position: 50% 60%; animation: hanyut 28s ease-in-out infinite alternate; }
.ladang .wadah { position: absolute; inset: 0; display: flex; align-items: flex-start; justify-content: space-between; gap: 24px; padding-top: clamp(32px, 5vw, 76px); }
.ladang .judul { font-size: clamp(40px, 6.5vw, 116px); line-height: 0.98; }
.ladang .tombol { flex: none; }
@keyframes hanyut { from { transform: scale(1.02); } to { transform: scale(1.1) translateX(-1.5%); } }

/* ---------- layar sedang ---------- */
@media (max-width: 1240px), (max-height: 700px) { .ringkas { display: none; } .depan-teks { padding-bottom: 56px; } }
@media (max-width: 1100px) {
  .nab-isi { grid-template-columns: 1fr; }
  .lensa { width: min(78vw, 520px); margin: 12px auto 0; }
  .layar { grid-template-columns: 1fr 1fr; }
  .layar li, .layar li + li { padding: 48px var(--tepi) 32px; }
  .sejak-isi { grid-template-columns: 1fr; }
  .akar { width: 76%; margin: 0 auto -8%; }
  .piagam { grid-template-columns: 1fr 1fr; }
  .piagam figure:first-child { grid-column: 1 / -1; }
  .kabar-isi { grid-template-columns: 1fr; }
  .video { aspect-ratio: 16 / 10; }
  .sim-isi { grid-template-columns: 1fr; }
  .sim-kanan { display: grid; grid-template: 'bulat hasil' auto 'bulat rinci' 1fr / 1fr 1fr; gap: 12px 40px; }
  .sim-bulat { grid-area: bulat; margin: 0; }
  .sim-hasil { grid-area: hasil; align-self: end; }
  .sim-kanan dl { grid-area: rinci; }
  .buka-judul { grid-template-columns: 1fr; }
}

/* ---------- ponsel ---------- */
@media (max-width: 760px) {
  .depan { display: block; min-height: 0; padding-bottom: 118vw; }
  .depan-teks { width: 100%; padding-block: 28px 0; }
  h1 { font-size: 12.4vw; }
  .pengantar { margin-top: 18px; }
  .depan-aksi { margin-top: 24px; gap: 8px 20px; }
  .depan-aksi .tombol { width: 100%; }
  .biji { top: auto; height: 124vw; }
  .bulat { width: 112vw; right: -34vw; bottom: -46vw; }
  .biji img { height: 100%; right: 0; bottom: -4%; }
  .biji figcaption { right: auto; left: var(--tepi); bottom: auto; top: 14vw; width: 34vw; font-size: 14px; }

  .produk { margin-inline: -12px; }
  .produk a { grid-template-columns: 44px minmax(0, 1fr); gap: 4px 14px; padding: 14px 12px; background: #fff; }
  .titik { width: 44px; height: 44px; }
  .nilai { grid-column: 2; text-align: left; display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 0 12px; }
  .produk small { font-size: 16px; margin-top: 2px; }
  .lensa { display: none; }

  .sim-dua { grid-template-columns: 1fr; }
  .sim-baris { margin: 28px 0 20px; }
  .sim-hasil b { font-size: 11.4vw; }
  .sim-kanan { display: block; }
  .sim-bulat { width: 84%; margin: 24px auto; }

  table { border-spacing: 0 8px; }
  table, tbody, tbody tr { display: block; }
  thead, thead tr { display: grid; }
  thead tr { grid-template-columns: 1fr 1fr; gap: 8px; }
  thead td { display: none; }
  thead th { padding: 0; }
  .pemilih { font-size: 17px; padding: 8px 34px 8px 12px; height: 100%; }
  .pemilih::after { right: 12px; }
  tbody tr { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 8px; background: var(--langit); border-radius: 6px; padding: 14px 12px; margin-top: 8px; }
  tbody tr > * { background: none; padding: 0; }
  tbody th { grid-column: 1 / -1; width: auto; font-size: 16px; color: var(--teks-2); }
  tbody td { font-size: 17px; }
  .risiko { display: flex; margin: 4px 0; }

  .layar { grid-template-columns: 1fr; }
  .layar li, .layar li + li { flex-direction: column-reverse; min-height: 0; gap: 24px; padding: 36px var(--tepi) 0; }
  .layar p { font-size: 25px; }
  .hp { width: 76%; border-radius: 22px 22px 0 0; }

  .pengurus { grid-template-columns: 1fr 1fr; }
  .riwayat li { grid-template-columns: 4.4rem 1fr; }
  .piagam { grid-template-columns: 1fr; }
  .piagam figcaption { min-height: 0; }
  .mitra { grid-template-columns: 1fr; }
  .mitra > * { min-height: 92px; padding: 20px; }
  .kabar li a { grid-template-columns: 112px 1fr; gap: 14px; }
  .kabar li img { width: 112px; height: 88px; }
  .kabar li b { font-size: 17px; }
  .video { min-height: 0; aspect-ratio: 1 / 1; }
  .main { width: 84px; height: 84px; margin: -42px; }
  .main::after { left: 34px; top: 27px; border-left-width: 24px; border-block-width: 15px; }
  .ladang .wadah { flex-direction: column; justify-content: flex-start; gap: 20px; }
  .ladang > img { height: 128vw; object-position: 40% 60%; }
}
</style>
