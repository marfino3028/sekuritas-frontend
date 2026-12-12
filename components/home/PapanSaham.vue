<template>
  <section id="saham" class="papan-bagian">
    <div class="kepala">
      <h2 class="poster" data-masuk>Cari kode saham</h2>
      <p data-masuk>Ketik empat huruf kode emiten, atau ketuk salah satu di papan. Laporan keuangan dan riwayat dividennya dibuka di Stock Info Lotus.</p>
    </div>

    <div class="alat" data-ui>
      <form class="ketik" @submit.prevent="cari">
        <label for="kode" class="sr-only">Kode saham</label>
        <input id="kode" ref="kotak" v-model="isian" class="poster" maxlength="4" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="BBCA" @input="bersihkan" @focus="($event.target as HTMLInputElement).select()" />
        <button type="submit" class="tombol">Cari</button>
      </form>

      <div class="hasil" aria-live="polite">
        <template v-if="terpilih">
          <p class="nama">{{ terpilih.nama }}</p>
          <p class="harga poster">{{ angka(terpilih.akhir) }}</p>
          <p class="gerak" :class="arah(terpilih)">{{ ubahTeks(terpilih) }}</p>
          <dl>
            <div><dt>Pembukaan</dt><dd>{{ terpilih.volume ? angka(terpilih.buka) : 'tidak ada transaksi' }}</dd></div>
            <div><dt>Tertinggi</dt><dd>{{ terpilih.volume ? angka(terpilih.tinggi) : '-' }}</dd></div>
            <div><dt>Terendah</dt><dd>{{ terpilih.volume ? angka(terpilih.rendah) : '-' }}</dd></div>
            <div><dt>Volume</dt><dd>{{ ringkas(terpilih.volume) }}</dd></div>
            <div><dt>PER</dt><dd>{{ angka(terpilih.per) }}</dd></div>
            <div><dt>PBV</dt><dd>{{ angka(terpilih.pbv) }}</dd></div>
          </dl>
          <a :href="tautanSaham(terpilih.kode)" target="_blank" rel="noopener" class="lanjut">Buka laporan keuangan {{ terpilih.kode }}</a>
        </template>
        <template v-else>
          <p class="nama">{{ dicari.length === 4 ? `${dicari} tidak ada di cuplikan demo ini` : 'Kode saham terdiri dari empat huruf' }}</p>
          <p class="lain">{{ dicari.length === 4 ? 'Halaman Stock Info Lotus memuat seluruh emiten di bursa.' : 'Contohnya TLKM untuk Telkom Indonesia.' }}</p>
          <a v-if="dicari.length === 4" :href="tautanSaham(dicari)" target="_blank" rel="noopener" class="lanjut">Cari {{ dicari }} di Stock Info Lotus</a>
        </template>
      </div>
    </div>

    <ul class="papan" data-ui>
      <li v-for="s in saham" :key="s.kode" data-masuk>
        <button type="button" :class="[arah(s), { aktif: terpilih?.kode === s.kode }]" :aria-pressed="terpilih?.kode === s.kode" :aria-label="`${s.nama}, ${angka(s.akhir)}, ${ubahTeks(s)}`" @click="pilih(s.kode)">
          <span class="poster">{{ s.kode }}</span><span>{{ angka(s.akhir) }}</span><span>{{ persen(s) }}</span>
        </button>
      </li>
    </ul>
    <p class="sumber">Harga penutupan {{ TANGGAL_DATA }} dari lotussekuritas.com, bukan harga berjalan. Petak hijau naik, petak biru turun.</p>
  </section>
</template>

<script setup lang="ts">
import { saham, tautanSaham, TANGGAL_DATA, type Saham } from '~/data/saham'

const isian = ref('BBCA')
const dicari = ref('BBCA')
const kotak = ref<HTMLInputElement | null>(null)
const terpilih = computed(() => saham.find((s) => s.kode === dicari.value))

const bersihkan = () => {
  isian.value = isian.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4)
  if (isian.value.length === 4) dicari.value = isian.value
}
const cari = () => { dicari.value = isian.value; kotak.value?.blur() }
const pilih = (kode: string) => {
  isian.value = dicari.value = kode
  // Di HP hasilnya ada di atas papan, jadi bawa pengunjung ke sana
  const alat = kotak.value?.closest('.alat')
  if (alat && alat.getBoundingClientRect().top < 0) alat.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' })
}

const angka = (n: number) => n.toLocaleString('id-ID')
const ringkas = (n: number) => (n === 0 ? 'nihil' : n >= 1e9 ? `${(n / 1e9).toLocaleString('id-ID', { maximumFractionDigits: 1 })} miliar` : n >= 1e6 ? `${(n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 })} juta` : angka(n))
const arah = (s: Saham) => (s.akhir > s.sebelum ? 'naik' : s.akhir < s.sebelum ? 'turun' : 'tetap')
const persen = (s: Saham) => {
  const p = ((s.akhir - s.sebelum) / s.sebelum) * 100
  return `${p > 0 ? '+' : p < 0 ? '−' : ''}${Math.abs(p).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`
}
const ubahTeks = (s: Saham) => (s.akhir === s.sebelum ? 'tetap' : `${s.akhir > s.sebelum ? 'naik' : 'turun'} ${angka(Math.abs(s.akhir - s.sebelum))} (${persen(s)})`)
</script>

<style scoped>
.papan-bagian { padding: var(--jeda) var(--tepi); background: #fff; color: #1c2150; scroll-margin-top: 72px; }
.kepala { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--sela); align-items: end; }
.kepala h2 { grid-column: 1 / 9; } .kepala p { grid-column: 9 / 13; padding-bottom: 0.4rem; font-size: 1.125rem; line-height: 1.5; }
.alat { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); margin-top: clamp(1.75rem, 3.5vw, 3rem); background: #252b61; color: #fff; }
.ketik { position: relative; display: flex; align-items: center; padding: 1rem 1.5rem 1rem 1.75rem; gap: 1rem; }
.ketik input { flex: 1; min-width: 0; width: 100%; background: transparent; border: 0; padding: 0; color: #9bca41; font-size: clamp(7rem, 19.5vw, 21rem); line-height: 0.95; caret-color: #fff; box-shadow: none; }
.ketik input::placeholder { color: #5a649f; opacity: 1; }
.ketik input:focus { outline: none; box-shadow: none; }
.ketik:focus-within { box-shadow: inset 0 0 0 5px #9bca41; }
.ketik .tombol { align-self: end; margin-bottom: 1rem; background: #fff; color: #1c2150; }
.ketik .tombol:hover { background: #9bca41; }
.hasil { padding: 2rem 2rem 2rem 1rem; display: flex; flex-direction: column; justify-content: center; min-height: 24rem; }
.nama { font-size: 1.5rem; font-weight: 600; line-height: 1.25; }
.harga { font-size: clamp(3.5rem, 6vw, 6rem); margin-top: 0.75rem; line-height: 0.9; }
.gerak { font-size: 1.125rem; font-weight: 600; line-height: 1.4; margin-top: 0.5rem; color: #dadeef; }
.gerak.naik { color: #9bca41; }
dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.9rem 1rem; margin-top: 1.5rem; }
dt { font-size: 0.9375rem; color: #cfd4ea; } dd { font-size: 1.125rem; font-weight: 600; font-variant-numeric: tabular-nums; }
.lain { margin-top: 0.5rem; font-size: 1.125rem; color: #dadeef; }
.lanjut { align-self: start; display: inline-flex; align-items: center; min-height: 44px; margin-top: 1.25rem; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
.lanjut:hover { color: #9bca41; }
.papan { display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); gap: 6px; margin-top: 6px; }
.papan button { width: 100%; display: grid; justify-items: start; gap: 0.1rem; padding: 0.8rem 0.8rem 0.7rem; text-align: left; font-size: 0.9375rem; font-variant-numeric: tabular-nums; line-height: 1.35; transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.2s, color 0.2s; }
.papan .poster { font-size: 2.5rem; line-height: 0.95; }
.papan .naik { background: #9bca41; color: #1c2150; } .papan .turun { background: #dadeef; color: #1c2150; } .papan .tetap { background: #eef0f8; color: #1c2150; }
.papan button:hover { transform: translateY(-5px); }
.papan button:active { transform: translateY(0); }
.papan button.aktif { background: #252b61; color: #fff; }
.sumber { margin-top: 1rem; font-size: 0.9375rem; color: #3d4466; }
@media (max-width: 1199px) { .papan { grid-template-columns: repeat(5, minmax(0, 1fr)); } }
@media (max-width: 767px) {
  .kepala { display: block; } .kepala p { margin-top: 1rem; }
  .alat { grid-template-columns: minmax(0, 1fr); margin-inline: calc(var(--tepi) * -1); }
  .ketik { padding: 0.5rem var(--tepi) 0; } .ketik input { font-size: 39vw; } .ketik .tombol { position: absolute; right: var(--tepi); bottom: -3.4rem; margin: 0; }
  .hasil { padding: 1rem var(--tepi) 1.75rem; min-height: 21rem; justify-content: start; } .nama { padding-right: 5.5rem; min-height: 3.75rem; }
  .papan { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 5px; margin-top: 5px; }
  .papan button { padding: 0.6rem 0.55rem; font-size: 0.9375rem; } .papan .poster { font-size: 1.75rem; }
}
</style>
