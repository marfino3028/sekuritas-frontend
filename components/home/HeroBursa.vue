<template>
  <section class="hero" :class="status.buka ? 'siang' : 'malam'">
    <h1 class="poster"><span class="baris"><span>Mekar saat</span></span> <span class="baris"><span>bursa buka</span></span></h1>

    <div class="kiri">
      <p>Lotus Andalan Sekuritas, broker saham berkode YJ yang berdiri sejak 1990. Buka rekeningnya dari ponsel, siapkan saja <span class="whitespace-nowrap">e-KTP</span> dan buku tabungan.</p>
      <div class="aksi">
        <NuxtLink to="/register" class="tombol">Buka rekening</NuxtLink>
        <a href="#saham" class="tautan">Cari kode saham</a>
      </div>
    </div>

    <HomeBungaBursa class="bunga-hero" :mekar="siap ? status.mekar : 0.05" :halus="!geser" />

    <div class="kanan">
      <p class="status poster" aria-live="polite">{{ status.judul }}</p>
      <p>{{ status.ket }}</p>
      <label for="jam-bursa"><b>Pukul {{ jamTeks(menit) }} WIB.</b> Geser jamnya, bunganya ikut mekar.</label>
      <input id="jam-bursa" type="range" min="480" max="990" step="5" :value="Math.min(990, Math.max(480, menit))"
        :aria-valuetext="`Pukul ${jamTeks(menit)} WIB, ${status.judul}`" @input="pilih" @pointerdown="geser = true" @pointerup="geser = false" @change="geser = false" />
      <p class="catatan">Jadwal reguler BEI {{ hariSimulasi === 5 ? 'hari Jumat' : 'Senin sampai Kamis' }}, di luar hari libur bursa.
        <button v-if="manual" type="button" @click="kembali">Kembali ke jam sekarang</button></p>
    </div>
  </section>
</template>

<script setup lang="ts">
const kini = ref(waktuJakarta())
const manual = ref<number | null>(null)
const geser = ref(false)
const siap = ref(false)
const menit = computed(() => manual.value ?? kini.value.menit)
// Saat digeser pada akhir pekan, jadwal yang ditunjukkan adalah jadwal hari Senin
const hariSimulasi = computed(() => (kini.value.hari === 0 || kini.value.hari === 6 ? 1 : kini.value.hari))
const status = computed(() => (manual.value === null ? statusBursa(kini.value.hari, kini.value.menit) : statusBursa(hariSimulasi.value, manual.value)))
const pilih = (e: Event) => { manual.value = Number((e.target as HTMLInputElement).value) }
const kembali = () => { manual.value = null; kini.value = waktuJakarta() }

let detak: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  requestAnimationFrame(() => requestAnimationFrame(() => (siap.value = true)))
  detak = setInterval(() => { kini.value = waktuJakarta() }, 30000)
})
onBeforeUnmount(() => clearInterval(detak))
</script>

<style scoped>
.hero {
  position: relative; overflow: hidden; display: grid; padding-inline: var(--tepi);
  grid-template-columns: minmax(0, 320px) minmax(0, 1fr) minmax(0, 320px); grid-template-rows: auto 1fr;
  min-height: min(calc(100svh - 108px), 900px); transition: background-color 0.6s ease, color 0.6s ease;
}
.siang { background: #9bca41; color: #1c2150; --k1: #252b61; --k2: #3a4485; --k3: #c9e58f; --k4: #e9f5d0; --k5: #fff; --k6: #e4e8f5; --k7: #252b61; --k8: #74a02a; --aksi: #252b61; --aksi-teks: #fff; }
.malam { background: #252b61; color: #fff; --k1: #9bca41; --k2: #b9dd78; --k3: #3a4485; --k4: #5a649f; --k5: #fff; --k6: #dadeef; --k7: #9bca41; --k8: #3a4485; --aksi: #9bca41; --aksi-teks: #1c2150; }
h1 { grid-column: 1 / -1; text-align: center; font-size: min(16.4vw, 27svh, 19rem); line-height: 0.84; padding-top: clamp(1.5rem, 3.5svh, 2.5rem); transition: color 0.6s ease; }
.malam h1 { color: #9bca41; }
.baris { display: block; white-space: nowrap; overflow: hidden; padding-block: 0.03em; margin-block: -0.03em; }
.baris > span { display: block; animation: naik 0.9s cubic-bezier(0.16, 1, 0.3, 1) both; }
.baris + .baris > span { animation-delay: 0.11s; }
@keyframes naik { from { transform: translateY(102%); } }
.kiri, .kanan { align-self: end; padding-bottom: 2rem; position: relative; z-index: 2; animation: muncul 0.8s 0.35s cubic-bezier(0.16, 1, 0.3, 1) both; }
.kiri { grid-column: 1; } .kanan { grid-column: 3; }
@keyframes muncul { from { opacity: 0; transform: translateY(20px); } }
.kiri p, .kanan > p { font-size: 1.125rem; line-height: 1.45; }
.aksi { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1.5rem; margin-top: 1.25rem; }
.tombol { background: var(--aksi); color: var(--aksi-teks); }
.tombol:hover { background: #fff; color: #1c2150; }
.tautan { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.bunga-hero { grid-column: 1 / -1; grid-row: 2; position: absolute; left: 50%; bottom: -9%; width: min(43vw, 67svh, 660px); transform: translateX(-50%); z-index: 1; pointer-events: none; }
.status { font-size: 2.5rem !important; line-height: 0.95 !important; margin-bottom: 0.4rem; }
label { display: block; margin-top: 1.1rem; font-size: 1.125rem; line-height: 1.4; }
.kanan .catatan { font-size: 0.9375rem; margin-top: 0.25rem; }
.catatan button { display: inline-flex; min-height: 32px; align-items: center; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
input[type='range'] { -webkit-appearance: none; appearance: none; width: 100%; height: 44px; background: transparent; cursor: grab; touch-action: pan-y; }
input[type='range']:active { cursor: grabbing; }
input[type='range']::-webkit-slider-runnable-track { height: 10px; border-radius: 5px; background: currentColor; }
input[type='range']::-moz-range-track { height: 10px; border-radius: 5px; background: currentColor; }
input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 34px; height: 34px; margin-top: -12px; border-radius: 50% 50% 50% 4px; background: #fff; border: 6px solid #3a4485; transform: rotate(135deg); transition: transform 0.2s; }
input[type='range']:active::-webkit-slider-thumb { transform: rotate(135deg) scale(1.15); }
input[type='range']::-moz-range-thumb { width: 24px; height: 24px; border-radius: 50%; background: #fff; border: 6px solid #3a4485; }

@media (max-width: 1023px) {
  .hero { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; min-height: 0; }
  h1 { font-size: min(18.9vw, 12rem); padding-top: 1.5rem; }
  .kiri, .kanan { grid-column: 1; padding-bottom: 0; align-self: start; }
  .kiri { margin-top: 1rem; max-width: 34rem; }
  .bunga-hero { position: relative; grid-row: auto; left: auto; bottom: auto; transform: none; width: min(100%, 560px); justify-self: center; margin-top: 1.5rem; }
  .kanan { background: inherit; margin-inline: calc(var(--tepi) * -1); padding: 1rem var(--tepi) 1.5rem; margin-top: -9%; }
}
@media (prefers-reduced-motion: reduce) { .baris > span, .kiri, .kanan { animation: none; } .hero, h1 { transition: none; } }
</style>
