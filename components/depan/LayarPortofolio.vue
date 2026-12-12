<template>
  <!-- Potongan layar Portofolio aplikasi. Angka dihitung dari data produk: modal dibeli 12 bulan lalu x kinerja 1 tahun. -->
  <div data-ui class="layar" role="img" :aria-label="`Layar portofolio aplikasi ${namaTampil}: total ${formatRp(total)}, naik ${formatPersen(persen)}`">
    <div class="kepala"><DepanTandaMerek /><span class="orang">RW</span></div>
    <div class="nilai">
      <p>Nilai portofolio Rina</p>
      <p class="angka">{{ formatRp(tampil) }}</p>
      <p class="hasil">{{ '+' + formatRp(total - modal) }} <span>{{ formatPersen(persen) }} dari modal</span></p>
      <svg viewBox="0 0 340 92" preserveAspectRatio="none" aria-hidden="true">
        <path :d="jalur + ' L340,92 L0,92 Z'" fill="currentColor" opacity=".16" />
        <path class="garis" :d="jalur" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke" pathLength="1" />
      </svg>
      <div class="bulan"><span>Des 2025</span><span>Jun 2026</span><span>Des 2026</span></div>
    </div>
    <div class="aksi"><span class="beli">Beli</span><span>Jual</span><span>Riwayat</span></div>
    <p class="sub">Produk yang dimiliki</p>
    <div v-for="p in milik" :key="p.kode" class="baris">
      <i :style="{ height: `${(p.nilai / total) * 100}%` }"></i>
      <div><b>{{ p.nama }}</b><span>{{ p.unit }} unit</span></div>
      <div class="kanan"><b>{{ formatRp(p.nilai) }}</b><span>{{ formatPersen(p.kinerja) }}</span></div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { namaTampil } = useMerekCoba()
const { dana } = useFunds()

const MODAL: Record<string, number> = { HBO: 25_000_000, HPT: 10_000_000, HOP: 5_000_000 }
const milik = computed(() => Object.entries(MODAL).map(([kode, m]) => {
  const d = dana.value.find((x) => x.fund_code === kode)
  const k = d?.performance_1yr ?? 0
  const nilai = Math.round(m * (1 + k / 100))
  return { kode, nama: namaDana(d?.name ?? kode), modal: m, kinerja: k, nilai, unit: (nilai / (d?.nav_per_unit || 1)).toLocaleString('id-ID', { maximumFractionDigits: 2 }) }
}))
const total = computed(() => milik.value.reduce((a, p) => a + p.nilai, 0))
const modal = computed(() => milik.value.reduce((a, p) => a + p.modal, 0))
const persen = computed(() => ((total.value - modal.value) / modal.value) * 100)

// 13 titik bulanan dari modal ke nilai sekarang; naik turun kecil mengikuti porsi campuran
const GOYANG = [0, .05, -.03, .04, .12, .02, -.06, .03, .1, .04, -.02, .05, 0]
const jalur = computed(() => GOYANG.map((g, i) => {
  const t = i / 12
  return `${i ? 'L' : 'M'}${(t * 340).toFixed(1)},${(82 - Math.max(0, t + g) * 70).toFixed(1)}`
}).join(' '))

// Angka naik sekali saat layar pertama terlihat
const maju = ref(1)
const tampil = computed(() => Math.round(modal.value + (total.value - modal.value) * maju.value))
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const t0 = performance.now()
  maju.value = 0
  const langkah = (t: number) => {
    const x = Math.min(1, (t - t0) / 1400)
    maju.value = 1 - Math.pow(1 - x, 3)
    if (x < 1) requestAnimationFrame(langkah)
  }
  requestAnimationFrame(langkah)
})
</script>

<style scoped>
.layar { font-family: 'Red Hat Text'; width: 25em; background: #fff; color: var(--malam); border-radius: 1.75em; padding: 1.35em 1.25em 1.5em; line-height: 1.35; font-variant-numeric: tabular-nums; }
.kepala { display: flex; align-items: center; justify-content: space-between; gap: 1em; margin-bottom: 1em; }
.orang { width: 2.2em; height: 2.2em; flex: none; border-radius: 50%; display: grid; place-items: center; font-size: .88em; font-weight: 700; background: var(--merek-muda); color: var(--merek-putih); }
.nilai { background: var(--merek); color: var(--merek-teks); border-radius: 1.1em; padding: 1.1em 1.15em .9em; overflow: hidden; transition: background-color .3s, color .3s; }
.nilai p { font-size: .94em; }
.nilai .angka { font-family: 'Red Hat Display'; font-weight: 800; font-size: 2.5em; letter-spacing: -.04em; line-height: 1.15; }
.nilai .hasil { font-weight: 700; }
.nilai .hasil span { font-weight: 500; }
.nilai svg { display: block; width: calc(100% + 2.3em); margin: .5em -1.15em 0; height: 5.4em; }
.garis { stroke-dasharray: 1; animation: tarik 1.6s var(--lentur) both; }
@keyframes tarik { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
.bulan { display: flex; justify-content: space-between; font-size: .84em; margin-top: .55em; }
.aksi { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5em; margin: .8em 0 1.1em; }
.aksi span { text-align: center; padding: .7em 0; border-radius: .7em; background: var(--merek-muda); color: var(--merek-putih); font-weight: 700; font-size: .95em; }
.aksi .beli { background: var(--aksi); color: var(--aksi-teks); }
.sub { font-weight: 700; margin-bottom: .35em; }
.baris { position: relative; display: flex; justify-content: space-between; gap: .8em; padding: .6em 0 .6em 1em; font-size: .95em; }
.baris::before { content: ''; position: absolute; left: 0; top: .7em; bottom: .7em; width: .35em; border-radius: 1em; background: var(--merek-muda); }
.baris i { position: absolute; left: 0; bottom: .7em; width: .35em; max-height: calc(100% - 1.4em); border-radius: 1em; background: var(--merek); }
.baris b, .baris span { display: block; }
.baris span { font-size: .9em; color: #4a5670; }
.kanan { text-align: right; }
.kanan span { color: #17703a; font-weight: 700; }
</style>
