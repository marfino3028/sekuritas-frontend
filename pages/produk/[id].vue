<template>
  <div>
    <div v-if="loading" class="wadah tunggu" aria-busy="true"><span></span><span></span><span></span></div>

    <div v-else-if="error || !fund" class="wadah pesan">
      <h1 class="judul">{{ error ? 'Produk belum bisa dimuat' : 'Produk tidak ditemukan' }}</h1>
      <p class="isi">{{ error || 'Produk ini mungkin sudah tidak dijual.' }}</p>
      <div class="deret">
        <button v-if="error" type="button" class="tombol" @click="loadFund">Coba lagi</button>
        <NuxtLink to="/produk" class="tombol tombol-garis">Lihat semua produk</NuxtLink>
      </div>
    </div>

    <template v-else>
      <header class="kepala">
        <div class="wadah kepala-isi">
          <div>
            <NuxtLink to="/produk" class="taut kembali">Semua reksa dana</NuxtLink>
            <h1>{{ fund.name }}</h1>
            <p class="isi">{{ fund.fund_type_label }}, risiko {{ fund.risk_label.toLowerCase().replace(' - ', ' ke ') }}. Pembelian mulai {{ rupiah(fund.min_subscription) }}.</p>
            <div class="deret">
              <button type="button" class="tombol besar" @click="handleBuy">{{ authStore.token ? 'Beli reksa dana ini' : 'Masuk untuk membeli' }}</button>
              <NuxtLink v-if="!authStore.token" to="/register" class="taut">Belum punya rekening</NuxtLink>
            </div>
          </div>
          <div v-tumbuh class="bulat">
            <p>
              <b class="angka">{{ nab(fund.nav_per_unit) }}</b>
              <span>NAB per unit, {{ tanggal(fund.nav_date) }}</span>
              <span v-if="fund.nav_change_pct != null" class="angka">{{ persen(fund.nav_change_pct) }} dari hari sebelumnya</span>
            </p>
          </div>
        </div>
      </header>

      <div class="wadah">
        <section class="kinerja" aria-labelledby="judul-kinerja">
          <h2 id="judul-kinerja" v-tumbuh class="h-section">Imbal hasil</h2>
          <dl class="angka">
            <div v-for="(perf, i) in performanceData" :key="perf.label" v-tumbuh="i * 70"><dt>{{ perf.label }}</dt><dd :class="perf.value == null ? 'kosong' : Number(perf.value) >= 0 ? 'naik' : 'turun'">{{ persen(perf.value) }}</dd></div>
            <div v-tumbuh="210"><dt>Dana kelolaan</dt><dd>{{ miliar(Number(fund.total_aum)) }}</dd></div>
          </dl>
        </section>

        <section class="grafik" aria-labelledby="judul-grafik">
          <div v-tumbuh class="grafik-kepala">
            <div>
              <h2 id="judul-grafik" class="h-section">Grafik NAB</h2>
              <p class="isi">Riwayat harian pada demo ini data simulasi. Hanya NAB terakhir, imbal hasil, dan dana kelolaan yang diambil dari data LiF.</p>
            </div>
            <div class="deret" role="group" aria-label="Rentang grafik">
              <button v-for="p in chartPeriods" :key="p.value" type="button" class="pil" :aria-pressed="selectedPeriod === p.value" @click="selectPeriod(p.value)">{{ p.label }}</button>
            </div>
          </div>
          <div v-tumbuh="80" class="kanvas" :class="{ muat: navLoading }">
            <template v-if="svgPoints.length > 1">
              <svg viewBox="0 0 1000 300" preserveAspectRatio="none" role="img" :aria-label="`Grafik simulasi NAB dari ${chartStartDate} sampai ${chartEndDate}`"
                @pointermove="tunjuk" @pointerleave="titik = null">
                <path :d="chartAreaPath" fill="#dde7f2" />
                <path :d="chartLinePath" fill="none" stroke="#1D5191" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
              </svg>
              <span class="ujung" :style="{ left: `${titikTampil.x / 10}%`, top: `${titikTampil.y / 3}%` }"></span>
              <p class="baca angka" :style="{ left: `clamp(0px, calc(${titikTampil.x / 10}% - 90px), calc(100% - 180px))` }"><b>{{ nab(titikTampil.nilai) }}</b> {{ formatDate(titikTampil.tanggal) }}</p>
            </template>
            <p v-else class="isi kosong-grafik">Belum ada riwayat pada rentang ini. Pilih rentang yang lebih panjang.</p>
          </div>
          <div v-if="svgPoints.length > 1" class="sumbu angka"><span>{{ chartStartDate }}</span><span>{{ chartEndDate }}</span></div>
        </section>

        <section class="rincian">
          <div>
            <h2 v-tumbuh class="h-section">Tentang produk ini</h2>
            <p v-tumbuh="70" class="isi">{{ fund.description }}</p>
          </div>
          <dl>
            <div v-for="(info, i) in fundInfo" :key="info.label" v-tumbuh="i * 40"><dt>{{ info.label }}</dt><dd class="angka">{{ info.value }}</dd></div>
          </dl>
        </section>
      </div>

      <div class="bilah"><button type="button" class="tombol" @click="handleBuy">{{ authStore.token ? 'Beli reksa dana ini' : 'Masuk untuk membeli' }}</button></div>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })

const { get } = useApi()
const route = useRoute()
const authStore = useAuthStore()

const productId = computed(() => route.params.id as string)

const loading = ref(true)
const error = ref<string | null>(null)
const fund = ref<any>(null)

// ---- Formatting helpers ----
const formatDate = (d?: string) => {
  if (!d) return '-'
  const date = new Date(d)
  if (isNaN(date.getTime())) return d
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}

// ---- Performance ----
const performanceData = computed(() => [
  { label: 'Sejak awal tahun', value: fund.value?.performance_ytd ?? null },
  { label: '1 tahun', value: fund.value?.performance_1yr ?? null },
  { label: '3 tahun', value: fund.value?.performance_3yr ?? null },
])

// ---- Fund info table ----
const fundInfo = computed(() => {
  const f = fund.value || {}
  return [
    { label: 'Kode', value: f.fund_code || 'Belum ada' },
    { label: 'Manajer investasi', value: f.investment_manager || 'Belum ada' },
    { label: 'Bank kustodian', value: f.custodian_bank || 'Belum ada' },
    { label: 'Pembelian minimal', value: rupiah(f.min_subscription || 0) },
    { label: 'Biaya pembelian, paling banyak', value: biaya(f.subscription_fee) },
    { label: 'Biaya jual kembali, paling banyak', value: biaya(f.redemption_fee) },
    { label: 'Biaya pengelolaan per tahun, paling banyak', value: biaya(f.management_fee) },
  ]
})

// ============================================================
// NAV chart
// ============================================================
const chartPeriods = [
  { value: '1m', label: '1 bulan' },
  { value: '3m', label: '3 bulan' },
  { value: '6m', label: '6 bulan' },
  { value: '1y', label: '1 tahun' },
]
const selectedPeriod = ref('1y')
const navLoading = ref(false)
const navHistory = ref<any[]>([])

// recent_nav comes ordered newest-first from API; normalize oldest->newest for the chart
const recentNavList = computed<any[]>(() => fund.value?.recent_nav ?? [])

// series of {date, value} oldest -> newest
const navSeries = computed(() => {
  const source = navHistory.value.length ? navHistory.value : recentNavList.value
  const mapped = source.map((n: any) => ({
    date: n.nav_date,
    value: Number(n.nav_per_unit),
  })).filter((n: any) => !isNaN(n.value))
  // detect order; ensure ascending by date
  if (mapped.length > 1) {
    const first = new Date(mapped[0].date).getTime()
    const last = new Date(mapped[mapped.length - 1].date).getTime()
    if (first > last) mapped.reverse()
  }
  return mapped
})

const chartPoints = computed(() => navSeries.value)
const chartVals = computed(() => chartPoints.value.map(p => p.value))
const chartStartDate = computed(() => (chartPoints.value.length ? formatDate(chartPoints.value[0].date) : ''))
const chartEndDate = computed(() => (chartPoints.value.length ? formatDate(chartPoints.value[chartPoints.value.length - 1].date) : ''))

const svgPoints = computed(() => {
  const data = chartVals.value
  const w = 1000
  const h = 300
  if (data.length < 2) return []
  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  return data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - ((v - min) / range) * h * 0.62 - h * 0.08,
    nilai: v,
    tanggal: chartPoints.value[i].date,
  }))
})

const chartLinePath = computed(() =>
  svgPoints.value.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')
)
const chartAreaPath = computed(() => {
  if (!svgPoints.value.length) return ''
  const line = chartLinePath.value
  return `${line} L1000,300 L0,300 Z`
})

// Titik yang ditunjuk; bawaannya titik terakhir
const titik = ref<number | null>(null)
const titikTampil = computed(() => svgPoints.value[titik.value ?? svgPoints.value.length - 1] ?? svgPoints.value[svgPoints.value.length - 1])
const tunjuk = (e: PointerEvent) => {
  const kotak = (e.currentTarget as SVGElement).getBoundingClientRect()
  titik.value = Math.round(Math.min(1, Math.max(0, (e.clientX - kotak.left) / kotak.width)) * (svgPoints.value.length - 1))
}

const selectPeriod = async (period: string) => {
  selectedPeriod.value = period
  titik.value = null
  await loadNavHistory()
}

const loadNavHistory = async () => {
  navLoading.value = true
  try {
    const res = await get<{ data: { histories: any[]; performance_pct: number } }>(
      `/products/${productId.value}/nav-history`,
      { period: selectedPeriod.value }
    )
    navHistory.value = res.data?.histories ?? []
  } catch {
    navHistory.value = [] // memakai recent_nav yang sudah ikut di data produk
  } finally {
    navLoading.value = false
  }
}

// ============================================================
// Buy action — public-aware
// ============================================================
const handleBuy = () => {
  if (!authStore.token) {
    navigateTo('/login')
    return
  }
  navigateTo(`/transaksi/subscribe?fund_id=${fund.value.id}&fund_code=${fund.value.fund_code}`)
}

// ============================================================
// Load
// ============================================================
const loadFund = async () => {
  loading.value = true
  error.value = null
  fund.value = null
  try {
    const res = await get<{ data: any }>(`/products/${productId.value}`)
    fund.value = res.data
    // initialise NAV chart from history endpoint (falls back to recent_nav)
    await loadNavHistory()
  } catch (e: any) {
    error.value = e?.data?.message || e?.message || 'Terjadi kesalahan saat memuat data.'
  } finally {
    loading.value = false
  }
}

onMounted(loadFund)

useHead(() => ({ title: `${fund.value?.name ?? 'Reksa dana'} | Demo LiF` }))
</script>

<style scoped>
.besar { min-height: 56px; padding: 0 32px; font-size: 18px; }
.deret { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.tunggu { padding-block: 48px 160px; display: grid; gap: 16px; }
.tunggu span { height: 180px; background: var(--langit); border-radius: 6px; }
.pesan { padding-block: 88px 160px; display: grid; gap: 18px; justify-items: start; }
.kepala { background: var(--langit); overflow: hidden; }
.kepala-isi { display: grid; grid-template-columns: 1fr clamp(320px, 36vw, 560px); gap: 40px; align-items: center; }
.kepala-isi > div:first-child { padding-block: clamp(36px, 5vw, 80px); }
.kembali { min-height: 44px; display: inline-flex; align-items: center; font-size: 17px; }
h1 { font-weight: 500; font-size: clamp(40px, 5.6vw, 88px); line-height: 1; letter-spacing: -0.03em; margin: 12px 0 18px; }
.kepala .deret { margin-top: 32px; gap: 16px 28px; }
.bulat { aspect-ratio: 1; border-radius: 50%; background: var(--biji); color: var(--navy); display: grid; place-items: center; text-align: center; margin: 24px calc(var(--tepi) * -0.4) -12% 0; padding-bottom: 8%; }
.bulat span { display: block; font-size: 17px; }
.bulat b { display: block; font-weight: 500; font-size: clamp(36px, 3.9vw, 62px); line-height: 1.15; letter-spacing: -0.03em; }
.kinerja { padding-block: clamp(56px, 7vw, 104px) 0; }
.kinerja dl { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; margin-top: 28px; }
dt { font-size: 16px; color: var(--teks-2); }
.kinerja dl div { display: flex; flex-direction: column-reverse; justify-content: flex-end; }
.kinerja dd { font-weight: 500; font-size: clamp(30px, 3.4vw, 54px); line-height: 1.15; letter-spacing: -0.03em; }
.kinerja dd.kosong { font-size: 20px; letter-spacing: 0; padding-top: 10px; }
.grafik { padding-block: clamp(56px, 7vw, 104px) 0; }
.grafik-kepala { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 20px 40px; }
.grafik-kepala .isi { margin-top: 10px; max-width: 62ch; }
.kanvas { position: relative; height: clamp(260px, 32vw, 420px); margin-top: 28px; transition: opacity 0.2s; }
.kanvas.muat { opacity: 0.45; }
.kanvas svg { width: 100%; height: 100%; display: block; touch-action: pan-y; cursor: crosshair; }
.ujung { position: absolute; width: 20px; height: 20px; margin: -10px; border-radius: 50%; background: var(--biji); pointer-events: none; }
.baca { position: absolute; top: 0; width: 180px; text-align: center; background: var(--navy); color: #fff; border-radius: 6px; padding: 8px 10px; font-size: 15px; line-height: 1.3; pointer-events: none; }
.baca b { display: block; font-weight: 500; font-size: 18px; }
.kosong-grafik { height: 100%; display: grid; place-items: center; background: var(--langit); border-radius: 6px; padding: 24px; text-align: center; }
.sumbu { display: flex; justify-content: space-between; margin-top: 10px; font-size: 15px; color: var(--teks-2); }
.rincian { display: grid; grid-template-columns: 1fr 1.15fr; gap: 40px clamp(32px, 6vw, 110px); padding-block: clamp(56px, 7vw, 104px) var(--jeda); }
.rincian .isi { margin-top: 18px; max-width: 60ch; }
.rincian dl { display: grid; gap: 6px; align-content: start; }
.rincian dl div { display: grid; grid-template-columns: 1fr 1.1fr; gap: 16px; background: var(--langit); border-radius: 6px; padding: 14px 20px; align-items: center; }
.rincian dd { font-weight: 500; font-size: 17px; }
.bilah { display: none; }
@media (max-width: 900px) {
  .kepala-isi { grid-template-columns: 1fr; gap: 0; }
  .kepala-isi > div:first-child { padding-bottom: 12px; }
  .bulat { width: 88%; justify-self: end; margin-bottom: -18%; padding-bottom: 12%; }
  .kinerja dl { grid-template-columns: 1fr 1fr; }
  .rincian { grid-template-columns: 1fr; }
}
@media (max-width: 640px) {
  .bilah { display: block; padding: 0 var(--tepi) 56px; }
  .rincian { padding-bottom: 32px; }
  .kinerja dl { gap: 20px 12px; }
  .kinerja dd { font-size: 7vw; white-space: nowrap; }
  .bilah .tombol { width: 100%; }
  .rincian dl div { grid-template-columns: 1fr; gap: 2px; }
}
</style>
