<template>
  <section id="simulasi" ref="bagian" class="simulasi" aria-labelledby="judul-simulasi">
    <div class="atas">
      <h2 id="judul-simulasi" data-masuk>Hitung hasil investasi Anda</h2>
      <p data-masuk style="--urut: 1">
        Geser tahunnya, ganti produk atau nominalnya. Hitungan memakai kinerja 1 tahun terakhir
        {{ namaDana(produk?.name ?? '') }}, {{ formatPersen(produk?.performance_1yr ?? 0) }} per tahun.
        Ini estimasi, bukan janji hasil.
      </p>
    </div>

    <output class="hasil" for="sim-tahun sim-nominal" aria-live="polite">
      <span class="besar" :style="{ '--huruf': formatRp(hasil.final).length }">{{ formatRp(hasil.final) }}</span>
      <span class="rinci">
        setelah <b>{{ sim.years }} tahun</b>. Modal {{ formatRp(hasil.principal) }},
        potensi hasil {{ formatRp(hasil.profit) }}.
      </span>
    </output>

    <div class="tangga" data-ui>
      <div class="batang" aria-hidden="true">
        <span v-for="b in batang" :key="b.tahun" :class="{ lewat: b.tahun <= sim.years, kini: b.tahun === sim.years }">
          <i class="untung" :style="{ height: b.untung + '%' }"></i>
          <i class="modal" :style="{ height: b.modal + '%' }"></i>
        </span>
      </div>
      <label class="sr-only" for="sim-tahun">Jangka waktu dalam tahun</label>
      <input id="sim-tahun" v-model.number="sim.years" type="range" min="1" max="20" step="1" :aria-valuetext="`${sim.years} tahun`" />
      <div class="skala" aria-hidden="true"><span>1 tahun</span><span class="legenda"><i></i>Modal <i class="p"></i>Potensi hasil</span><span>20 tahun</span></div>
    </div>

    <div class="kendali">
      <fieldset>
        <legend>Reksa dana</legend>
        <div class="pilihan dua">
          <label v-for="d in dana" :key="d.id"><input v-model="sim.fundId" type="radio" name="sim-dana" :value="d.id" /><span>{{ namaDana(d.name) }}</span></label>
        </div>
      </fieldset>
      <fieldset>
        <legend>Cara menyetor</legend>
        <div class="pilihan dua">
          <label v-for="m in CARA" :key="m.key"><input v-model="sim.mode" type="radio" name="sim-cara" :value="m.key" /><span>{{ m.label }}</span></label>
        </div>
      </fieldset>
      <div class="nominal">
        <label for="sim-nominal">{{ sim.mode === 'rutin' ? 'Setoran per bulan' : 'Nominal' }} (Rp)</label>
        <input id="sim-nominal" :value="sim.amount ? sim.amount.toLocaleString('id-ID') : ''" type="text" inputmode="numeric" autocomplete="off" placeholder="100.000" @input="ketik" />
        <div class="cepat">
          <button v-for="n in CEPAT" :key="n" type="button" :aria-pressed="sim.amount === n" @click="sim.amount = n">{{ n >= 1e6 ? `${n / 1e6} jt` : `${n / 1e3} rb` }}</button>
        </div>
      </div>
      <div class="lanjut">
        <NuxtLink :to="`/produk/${produk?.id ?? 1}`" class="tombol">Lihat {{ namaDana(produk?.name ?? '') }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { dana } = useFunds()
const route = useRoute()
const bagian = ref<HTMLElement | null>(null)
// Tautan /#simulasi dari halaman lain atau dari bilah alamat: gulir setelah bagian ini benar-benar ada
onMounted(() => {
  if (route.hash === '#simulasi') setTimeout(() => bagian.value?.scrollIntoView(), 80)
})
const CARA = [{ key: 'sekali', label: 'Sekali setor' }, { key: 'rutin', label: 'Tiap bulan' }] as const
const CEPAT = [100_000, 500_000, 1_000_000, 5_000_000, 10_000_000]
const sim = reactive<{ mode: 'sekali' | 'rutin'; fundId: number; amount: number; years: number }>({ mode: 'sekali', fundId: dana.value[0].id, amount: 10_000_000, years: 5 })
watch(dana, (l) => { if (!l.some((d) => d.id === sim.fundId)) sim.fundId = l[0].id })
const produk = computed(() => dana.value.find((d) => d.id === sim.fundId) ?? dana.value[0])

const ketik = (e: Event) => {
  const el = e.target as HTMLInputElement
  sim.amount = Math.min(1_000_000_000_000, Number(el.value.replace(/\D/g, '')) || 0)
  el.value = sim.amount ? sim.amount.toLocaleString('id-ID') : ''
}

// Rumus lama dipertahankan: bunga majemuk; setoran rutin dihitung di awal bulan.
const hitung = (tahun: number) => {
  const r = (produk.value?.performance_1yr ?? 6) / 100
  const a = Math.max(0, sim.amount || 0)
  if (sim.mode === 'sekali') {
    const final = a * Math.pow(1 + r, tahun)
    return { principal: a, final, profit: final - a }
  }
  const n = tahun * 12
  const rm = Math.pow(1 + r, 1 / 12) - 1
  const final = rm > 0 ? a * ((Math.pow(1 + rm, n) - 1) / rm) * (1 + rm) : a * n
  return { principal: a * n, final, profit: final - a * n }
}
const hasil = computed(() => hitung(sim.years))
const batang = computed(() => {
  const semua = Array.from({ length: 20 }, (_, i) => ({ tahun: i + 1, ...hitung(i + 1) }))
  const maks = Math.max(1, ...semua.map((s) => s.final))
  return semua.map((s) => ({ tahun: s.tahun, modal: (s.principal / maks) * 100, untung: (Math.max(0, s.profit) / maks) * 100 }))
})
</script>

<style scoped>
.simulasi { background: var(--jingga); color: var(--malam); padding: clamp(64px, 8vw, 128px) var(--tepi) clamp(56px, 6vw, 96px); scroll-margin-top: 60px; }
.atas { display: grid; gap: 20px clamp(24px, 5vw, 80px); }
.atas h2 { font-weight: 900; font-size: var(--langkah-judul); line-height: 1; letter-spacing: -.04em; }
.atas p { font-size: var(--langkah-isi); line-height: 1.55; font-weight: 500; max-width: 34em; }
.hasil { display: block; margin: clamp(28px, 4vw, 56px) 0 clamp(20px, 3vw, 40px); }
.besar { display: block; font-family: 'Red Hat Display'; font-weight: 900; letter-spacing: -.05em; line-height: .95; font-variant-numeric: tabular-nums; white-space: nowrap; font-size: min(calc((100vw - 2 * var(--tepi)) / var(--huruf) * 1.88), 13.25rem); }
.rinci { display: block; margin-top: 14px; font-size: var(--langkah-lead); line-height: 1.35; font-weight: 500; max-width: 40em; }
.batang { display: grid; grid-template-columns: repeat(20, 1fr); gap: clamp(2px, .5vw, 8px); height: clamp(150px, 24vw, 300px); align-items: end; }
.batang span { height: 100%; display: flex; flex-direction: column; justify-content: flex-end; opacity: .38; transition: opacity .2s; }
.batang .lewat { opacity: .82; }
.batang .kini { opacity: 1; }
.batang i { display: block; transition: height .45s var(--lentur); }
.modal { background: var(--malam); }
.untung { background: #fff; }
input[type='range'] { appearance: none; -webkit-appearance: none; display: block; width: 100%; height: 56px; background: transparent; cursor: grab; margin: 0; }
input[type='range']:active { cursor: grabbing; }
input[type='range']::-webkit-slider-runnable-track { height: 14px; background: var(--malam); border-radius: 0; }
input[type='range']::-moz-range-track { height: 14px; background: var(--malam); }
input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 52px; height: 52px; margin-top: -19px; border-radius: 12px; background: #fff; border: 6px solid var(--malam); transition: transform .2s var(--lentur); }
input[type='range']::-moz-range-thumb { width: 40px; height: 40px; border-radius: 12px; background: #fff; border: 6px solid var(--malam); }
input[type='range']:hover::-webkit-slider-thumb { transform: scale(1.08); }
input[type='range']:focus-visible { outline: 3px solid var(--malam); outline-offset: 4px; }
.skala { display: flex; justify-content: space-between; gap: 12px; font-size: 1rem; font-weight: 600; }
.legenda { display: inline-flex; align-items: center; gap: 8px; }
.legenda i { width: 14px; height: 14px; background: var(--malam); }
.legenda .p { background: #fff; margin-left: 10px; }
.kendali { display: grid; gap: 32px clamp(24px, 3vw, 48px); margin-top: clamp(40px, 5vw, 72px); }
.kendali > *, fieldset { min-width: 0; }
legend, .nominal > label { font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.25rem; letter-spacing: -.02em; margin-bottom: 12px; display: block; }
.pilihan { display: grid; gap: 8px; }
.dua { grid-template-columns: 1fr 1fr; }
.pilihan label { position: relative; cursor: pointer; }
.pilihan input { position: absolute; opacity: 0; inset: 0; width: 100%; height: 100%; cursor: pointer; }
/* Pilihan belum aktif: teks biru tua di atas putih (17:1). Aktif: putih di atas biru tua. */
.pilihan span { display: grid; place-items: center; text-align: center; min-height: 52px; padding: 6px 10px; border-radius: 10px; background: #fff; color: var(--malam); font-weight: 700; font-size: 1rem; line-height: 1.2; transition: background-color .18s, color .18s, transform .18s var(--lentur); }
.pilihan label:hover span { background: #ffe9d9; }
.pilihan input:checked + span { background: var(--malam); color: #fff; }
.pilihan input:focus-visible + span { outline: 3px solid var(--malam); outline-offset: 3px; }
.pilihan label:active span { transform: scale(.97); }
.nominal input { width: 100%; height: 52px; border: 0; border-radius: 10px; padding: 0 16px; font-size: 1.25rem; font-weight: 700; font-variant-numeric: tabular-nums; background: #fff; color: var(--malam); }
.nominal input:focus { outline: 3px solid var(--malam); outline-offset: 3px; box-shadow: none; /* taste-skill-ignore: menghapus ring @tailwindcss/forms */ }
.cepat { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6px; margin-top: 8px; }
.cepat button { min-height: 44px; border-radius: 10px; font-weight: 700; font-size: 1rem; background: #ffb27a; color: var(--malam); transition: background-color .18s, transform .18s var(--lentur); }
.cepat button:hover { background: #ffd0ab; }
.cepat button:active { transform: scale(.96); }
.cepat button[aria-pressed='true'] { background: var(--malam); color: #fff; }
.tombol { display: inline-flex; align-items: center; justify-content: center; width: 100%; min-height: 56px; padding: 0 28px; border-radius: 10px; background: var(--malam); color: #fff; font-weight: 700; font-size: 1.0625rem; text-align: center; transition: background-color .18s, transform .18s var(--lentur); }
.tombol:hover { background: #12305f; }
.tombol:active { transform: scale(.98); }
@media (min-width: 900px) {
  .atas { grid-template-columns: 7fr 5fr; align-items: end; }
  .kendali { grid-template-columns: 5fr 3.4fr 5fr; align-items: start; }
  .kendali fieldset:nth-child(2) .dua { grid-template-columns: 1fr; }
  .lanjut { grid-column: 1 / -1; }
  .tombol { width: auto; }
}
</style>
