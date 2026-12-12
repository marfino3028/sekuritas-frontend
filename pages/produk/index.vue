<template>
  <div>
    <KepalaHalaman judul="Reksa dana LiF" :keterangan="`Dikelola PT LiF Manajemen Investasi. Pembelian mulai ${rupiah(minimal)}.`" />

    <div class="wadah isi-halaman">
      <div class="saring">
        <label class="cari">
          <span class="sr-only">Cari nama reksa dana</span>
          <input v-model="searchQuery" type="search" placeholder="Cari nama reksa dana" class="kolom-isian" />
        </label>
        <div class="deret" role="group" aria-label="Jenis reksa dana">
          <button v-for="tab in fundTabs" :key="String(tab.key)" type="button" class="pil" :aria-pressed="activeType === tab.key" @click="activeType = tab.key">{{ tab.label }}</button>
        </div>
        <label class="urut">
          <span class="sr-only">Urutkan</span>
          <select v-model="sort" class="kolom-isian">
            <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
          </select>
        </label>
      </div>

      <div v-if="loading" class="daftar" aria-busy="true"><div v-for="i in 4" :key="i" class="kosong"></div></div>

      <div v-else-if="error" class="pesan">
        <h2 class="judul-kecil">Data produk belum bisa dimuat</h2>
        <p class="isi">Periksa sambungan internet, lalu coba lagi.</p>
        <button type="button" class="tombol" @click="fetchFunds">Coba lagi</button>
      </div>

      <div v-else-if="!funds.length" class="pesan">
        <h2 class="judul-kecil">Tidak ada produk yang cocok</h2>
        <p class="isi">Ubah kata kunci atau pilih jenis lain.</p>
        <button type="button" class="tombol" @click="reset">Tampilkan semua</button>
      </div>

      <ul v-else class="daftar">
        <li v-for="(fund, i) in funds" :key="fund.id" v-tumbuh="i * 60">
          <NuxtLink :to="`/produk/${fund.id}`">
            <span class="titik"><i :style="{ width: `${garisTengah(fund.total_aum, aumTerbesar) * 100}%` }"></i></span>
            <span class="nama">
              <b>{{ fund.name }}</b>
              <small>{{ fund.fund_type_label }}{{ fund.is_syariah ? ', syariah' : '' }}</small>
            </span>
            <span class="data"><small>NAB per unit</small><b>{{ nab(fund.nav_per_unit) }}</b></span>
            <span class="data"><small>1 tahun</small><b :class="Number(fund.performance_1yr) >= 0 ? 'naik' : 'turun'">{{ persen(fund.performance_1yr) }}</b></span>
            <span class="data"><small>Dana kelolaan</small><b>{{ miliar(Number(fund.total_aum)) }}</b></span>
            <span class="data"><small>Risiko</small><b>{{ fund.risk_label.replace(' - ', ' ke ') }}</b></span>
          </NuxtLink>
        </li>
      </ul>

      <p v-if="funds.length" class="kecil catatan">
        NAB per {{ tanggal(funds[0].nav_date) }}. Luas lingkaran sebanding dengan dana kelolaan. Kinerja masa lalu tidak menjamin hasil di masa depan.
        <NuxtLink to="/bandingkan" class="taut">Bandingkan produk</NuxtLink>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })

interface Fund {
  id: number
  fund_code: string
  name: string
  investment_manager: string
  fund_type: string
  fund_type_label: string
  risk_level: number
  risk_label: string
  nav_per_unit: number
  total_aum: number
  performance_1yr: number
  is_syariah: boolean
  nav_date: string
  min_subscription: number
}

const { get } = useApi()
const { funds: semua, load } = useLifFunds()
onMounted(load)

const searchQuery = ref('')
const activeType = ref<string | null>(null)
const sort = ref('aum_desc')

const loading = ref(true)
const error = ref(false)
const funds = ref<Fund[]>([])

// Hanya jenis yang benar-benar punya produk; produk baru dari CMS otomatis memunculkan tabnya
const JENIS = [
  { key: 'money_market', label: 'Pasar uang' },
  { key: 'fixed_income', label: 'Pendapatan tetap' },
  { key: 'balanced', label: 'Campuran' },
  { key: 'equity', label: 'Saham' },
  { key: 'sharia', label: 'Syariah' },
]
const fundTabs = computed<{ key: string | null; label: string }[]>(() => [
  { key: null, label: 'Semua' },
  ...JENIS.filter((j) => semua.value.some((f: any) => f.fund_type === j.key || (j.key === 'sharia' && f.is_syariah))),
])

const sortOptions = [
  { value: 'aum_desc', label: 'Dana kelolaan terbesar' },
  { value: 'performance_desc', label: 'Imbal hasil tertinggi' },
  { value: 'performance_asc', label: 'Imbal hasil terendah' },
  { value: 'nav_desc', label: 'NAB tertinggi' },
  { value: 'nav_asc', label: 'NAB terendah' },
  { value: 'name_asc', label: 'Nama A–Z' },
]

const aumTerbesar = computed(() => Math.max(1, ...funds.value.map((f) => Number(f.total_aum))))
const minimal = computed(() => (semua.value.length ? Math.min(...semua.value.map((f) => f.min_subscription)) : 100_000))

// --- server-side fetch ---
const fetchFunds = async () => {
  loading.value = true
  error.value = false
  try {
    const params: Record<string, any> = {
      sort: sort.value,
      per_page: 60,
    }
    if (activeType.value) params.type = activeType.value
    if (searchQuery.value.trim()) params.search = searchQuery.value.trim()

    const res = await get<{ success: boolean; data: Fund[] }>('/products', params)
    funds.value = res.data ?? []
  } catch {
    error.value = true
    funds.value = []
  } finally {
    loading.value = false
  }
}

// Debounced search
let searchTimer: ReturnType<typeof setTimeout> | null = null
watch(searchQuery, () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchFunds, 350)
})

// Instant refetch on filter/sort change
watch([activeType, sort], fetchFunds)

onMounted(fetchFunds)

const reset = () => { searchQuery.value = ''; activeType.value = null }

useHead({ title: 'Reksa dana LiF | Demo LiF' })
</script>

<style scoped>
.isi-halaman { padding-block: clamp(32px, 4vw, 64px) var(--jeda); }
.saring { display: grid; grid-template-columns: minmax(220px, 1fr) auto minmax(220px, 280px); gap: 12px; align-items: center; margin-bottom: 28px; }
.deret { display: flex; flex-wrap: wrap; gap: 6px; }
.urut select { padding-right: 40px; }
.daftar { display: grid; gap: 8px; }
.daftar a { display: grid; grid-template-columns: 84px minmax(210px, 1.6fr) repeat(4, minmax(0, 1fr)); gap: 24px; align-items: center; padding: 24px 28px 24px 20px; background: var(--langit); border-radius: 6px; transition: background-color 0.2s; }
.daftar a:hover { background: var(--langit-2); }
.titik { width: 84px; height: 84px; display: grid; place-items: center; }
.titik i { display: block; aspect-ratio: 1; border-radius: 50%; background: var(--biji); transition: transform 0.4s var(--ease); }
.daftar a:hover .titik i { transform: scale(1.1); }
.nama b { display: block; font-weight: 500; font-size: clamp(22px, 1.8vw, 28px); line-height: 1.15; letter-spacing: -0.02em; }
small { display: block; font-size: 15px; color: var(--teks-2); }
.nama small { margin-top: 4px; font-size: 16px; }
.data b { font-weight: 500; font-size: 19px; line-height: 1.25; font-variant-numeric: tabular-nums; }
.kosong { height: 132px; background: var(--langit); border-radius: 6px; }
.pesan { padding: 48px 0; display: grid; gap: 12px; justify-items: start; min-height: 320px; align-content: center; }
.catatan { margin-top: 24px; color: var(--teks-2); }
@media (max-width: 1100px) {
  .saring { grid-template-columns: 1fr 260px; }
  .deret { grid-column: 1 / -1; grid-row: 2; }
  .daftar a { grid-template-columns: 64px 1fr 1fr; gap: 16px 20px; }
  .titik { width: 64px; height: 64px; }
  .nama { grid-column: 2 / -1; }
  .data { grid-column: span 1; }
  .data:nth-of-type(odd) { grid-column: 2; }
  .data:nth-of-type(even) { grid-column: 3; }
}
@media (max-width: 640px) {
  .saring { grid-template-columns: 1fr; }
  .deret { grid-row: auto; }
  .daftar a { grid-template-columns: 1fr 1fr; padding: 18px; }
  .titik { position: absolute; display: none; }
  .nama { grid-column: 1 / -1; }
  .data:nth-of-type(odd) { grid-column: 1; }
  .data:nth-of-type(even) { grid-column: 2; }
  .data b { font-size: 18px; }
}
</style>
