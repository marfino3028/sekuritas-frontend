<template>
  <div data-ui class="layar" role="img" :aria-label="`Layar pilih produk aplikasi ${namaTampil}`">
    <div class="kepala"><b>Pilih produk</b><DepanTandaMerek /></div>
    <div class="saring"><span class="aktif">Semua</span><span>Pasar Uang</span><span>Campuran</span></div>
    <div v-for="d in dana" :key="d.id" class="kartu" :class="{ pilih: d.fund_code === 'HPU' }">
      <div><b>{{ namaDana(d.name) }}</b><span>Risiko {{ (d.risk_label || '').toLowerCase().replace(' - ', '-') }}</span></div>
      <div class="kanan"><b>{{ formatPersen(d.performance_1yr) }}</b><span>1 tahun</span></div>
      <p v-if="d.fund_code === 'HPU'">NAB Rp{{ formatNab(d.nav_per_unit) }} <em>Beli</em></p>
    </div>
  </div>
</template>

<script setup lang="ts">
const { namaTampil } = useMerekCoba()
const { dana } = useFunds()
</script>

<style scoped>
.layar { font-family: 'Red Hat Text'; width: 22.5em; background: #fff; color: var(--malam); border-radius: 1.75em; padding: 1.35em 1.2em 1.6em; line-height: 1.35; font-variant-numeric: tabular-nums; }
.kepala { display: flex; align-items: center; justify-content: space-between; gap: 1em; }
.kepala > b { font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.4em; letter-spacing: -.03em; white-space: nowrap; }
.kepala :deep(.tanda b) { display: none; }
.saring { display: flex; gap: .4em; margin: .9em 0; }
.saring span { padding: .45em .8em; border-radius: .6em; font-weight: 600; font-size: .9em; background: #eef2f8; white-space: nowrap; }
.saring .aktif { background: var(--malam); color: #fff; }
.kartu { display: grid; grid-template-columns: 1fr auto; gap: .2em 1em; padding: .85em .9em; border-radius: 1em; margin-bottom: .45em; background: #f3f6fb; }
.kartu b, .kartu span { display: block; }
.kartu span { font-size: .88em; opacity: .85; }
.kanan { text-align: right; }
.kartu.pilih { background: var(--merek); color: var(--merek-teks); transition: background-color .3s, color .3s; }
.kartu.pilih span { opacity: 1; }
.kartu p { grid-column: 1 / -1; display: flex; align-items: center; justify-content: space-between; margin-top: .5em; font-weight: 600; font-size: .95em; }
.kartu em { font-style: normal; font-weight: 700; padding: .55em 1.5em; border-radius: .65em; background: var(--aksi); color: var(--aksi-teks); }
</style>
