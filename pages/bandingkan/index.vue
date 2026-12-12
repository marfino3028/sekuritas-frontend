<template>
  <div>
    <KepalaHalaman judul="Bandingkan produk" keterangan="Pilih sampai tiga reksa dana. Tabel menyusun imbal hasil, biaya, dan risikonya berdampingan." />

    <div class="wadah isi-halaman">
      <div v-if="loading" class="tunggu" aria-busy="true"></div>

      <div v-else-if="gagal" class="pesan">
        <h2 class="judul-kecil">Data produk belum bisa dimuat</h2>
        <button type="button" class="tombol" @click="load">Coba lagi</button>
      </div>

      <template v-else>
        <div class="pilih" role="group" aria-label="Reksa dana yang dibandingkan">
          <button v-for="f in funds" :key="f.id" type="button" class="pil" :aria-pressed="dipilih(f)" :disabled="!dipilih(f) && selected.length >= 3" @click="toggle(f)">{{ f.name }}</button>
        </div>
        <p class="kecil jumlah" aria-live="polite">{{ selected.length }} dari 3 dipilih{{ selected.length >= 3 ? '. Lepas satu untuk menggantinya.' : '.' }}</p>

        <div v-if="!selected.length" class="pesan">
          <h2 class="judul-kecil">Belum ada yang dipilih</h2>
          <p class="isi">Ketuk nama reksa dana di atas untuk mulai membandingkan.</p>
        </div>

        <div v-else class="tabel" :style="{ '--n': selected.length }">
          <table class="angka">
            <thead>
              <tr>
                <td></td>
                <th v-for="s in selected" :key="s.id" scope="col"><NuxtLink :to="`/produk/${s.id}`">{{ s.name }}</NuxtLink></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in rows" :key="row.label">
                <th scope="row">{{ row.label }}</th>
                <td v-for="s in selected" :key="s.id + row.label">
                  <span v-if="row.bar" class="batang" aria-hidden="true"><i :class="{ minus: row.bar(s) < 0 }" :style="{ width: `${Math.abs(row.bar(s)) * 100}%` }"></i></span>
                  {{ row.value(s) }}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="kecil catatan">Biaya adalah batas tertinggi menurut prospektus. Kinerja masa lalu tidak menjamin hasil di masa depan.</p>
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
const { get } = useApi()

const loading = ref(true)
const gagal = ref(false)
const funds = ref<any[]>([])
const selected = ref<any[]>([])

const load = async () => {
  loading.value = true
  gagal.value = false
  try {
    funds.value = (await get<{ data: any[] }>('/products', { per_page: 100 })).data || []
    // Langsung terisi dua produk supaya halaman tidak terbuka kosong
    if (!selected.value.length) selected.value = ['LMM', 'LTFI'].map((k) => funds.value.find((f) => f.fund_code === k)).filter(Boolean)
    if (!selected.value.length) selected.value = funds.value.slice(0, 2)
  } catch {
    gagal.value = true
  } finally {
    loading.value = false
  }
}
onMounted(load)

const dipilih = (f: any) => selected.value.some((s) => s.id === f.id)
const toggle = (f: any) => {
  if (dipilih(f)) selected.value = selected.value.filter((s) => s.id !== f.id)
  else if (selected.value.length < 3) selected.value = [...selected.value, f]
}

const terbesar = (kunci: string) => Math.max(0.01, ...selected.value.map((s) => Math.abs(Number(s[kunci]) || 0)))
const maks = (n: number | string) => (Number(n) ? `paling banyak ${persen(n, false)}` : 'tidak ada')

const rows: { label: string; value: (s: any) => string; bar?: (s: any) => number }[] = [
  { label: 'Jenis', value: (s) => s.fund_type_label },
  { label: 'Risiko', value: (s) => s.risk_label.replace(' - ', ' ke ') },
  { label: 'NAB per unit', value: (s) => nab(s.nav_per_unit) },
  { label: 'Imbal hasil 1 tahun', value: (s) => persen(s.performance_1yr), bar: (s) => (Number(s.performance_1yr) || 0) / terbesar('performance_1yr') },
  { label: 'Sejak awal tahun', value: (s) => persen(s.performance_ytd), bar: (s) => (Number(s.performance_ytd) || 0) / terbesar('performance_ytd') },
  { label: 'Imbal hasil 3 tahun', value: (s) => persen(s.performance_3yr) },
  { label: 'Dana kelolaan', value: (s) => miliar(Number(s.total_aum)), bar: (s) => Number(s.total_aum) / terbesar('total_aum') },
  { label: 'Pembelian minimal', value: (s) => rupiah(Number(s.min_subscription)) },
  { label: 'Biaya pembelian', value: (s) => maks(s.subscription_fee) },
  { label: 'Biaya jual kembali', value: (s) => maks(s.redemption_fee) },
  { label: 'Biaya pengelolaan per tahun', value: (s) => maks(s.management_fee) },
  { label: 'Bank kustodian', value: (s) => s.custodian_bank },
]

useHead({ title: 'Bandingkan produk | Demo LiF' })
</script>

<style scoped>
.isi-halaman { padding-block: clamp(32px, 4vw, 64px) var(--jeda); }
.tunggu { height: 620px; background: var(--langit); border-radius: 6px; }
.pilih { display: flex; flex-wrap: wrap; gap: 8px; }
.pilih .pil { min-height: 52px; padding: 0 24px; font-size: 18px; }
.pilih .pil:disabled { opacity: 0.5; cursor: not-allowed; }
.jumlah { margin: 12px 0 24px; color: var(--teks-2); }
.pesan { min-height: 260px; display: grid; gap: 12px; align-content: center; justify-items: start; }
.tabel { overflow-x: auto; }
table { width: 100%; table-layout: fixed; border-collapse: separate; border-spacing: 0 6px; min-width: calc(220px + var(--n) * 170px); }
th, td { text-align: left; font-weight: 400; padding: 16px 24px; font-size: 19px; line-height: 1.3; vertical-align: middle; }
thead td, tbody th { width: 260px; }
thead th { font-weight: 500; font-size: clamp(22px, 2.2vw, 34px); letter-spacing: -0.02em; line-height: 1.1; vertical-align: bottom; padding-bottom: 18px; }
thead a:hover { color: var(--biru); text-decoration: underline; text-underline-offset: 6px; text-decoration-thickness: 2px; }
tbody tr > * { background: var(--langit); }
tbody th { font-size: 17px; border-radius: 6px 0 0 6px; }
tbody tr > :last-child { border-radius: 0 6px 6px 0; }
tbody td { font-weight: 500; }
.batang { display: block; height: 10px; margin-bottom: 8px; border-radius: 999px; background: #d3dfec; }
.batang i { display: block; height: 100%; min-width: 10px; border-radius: 999px; background: var(--biru); transition: width 0.5s var(--ease); }
.batang i.minus { background: #b42318; }
.catatan { margin-top: 14px; color: var(--teks-2); }
@media (max-width: 760px) {
  .pilih .pil { width: 100%; justify-content: flex-start; }
  table { min-width: 0; display: block; }
  thead, tbody { display: block; }
  thead tr, tbody tr { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 2px 12px; }
  thead td { display: none; }
  thead th { padding: 0 0 8px; font-size: 18px; }
  tbody tr { background: var(--langit); border-radius: 6px; padding: 12px; margin-top: 6px; }
  tbody tr > * { background: none; padding: 0; }
  tbody th { grid-column: 1 / -1; width: auto; font-size: 15px; color: var(--teks-2); }
  tbody td { font-size: 16px; align-self: end; overflow-wrap: anywhere; }
}
</style>
