<template>
  <div class="pemilih" role="group" aria-label="Coba aplikasi dengan merek Anda">
    <div class="nama">
      <label for="merek-nama">Pakai merek Anda</label>
      <input id="merek-nama" v-model="nama" type="text" maxlength="24" autocomplete="off" spellcheck="false" placeholder="Nama perusahaan" @input="simpan" />
      <button v-if="diubah" type="button" class="reset" @click="kembalikan">Kembalikan ke HamzTech</button>
      <p v-else>Ketik nama dan pilih warna, layar aplikasinya ikut berganti.</p>
    </div>
    <button v-for="w in WARNA_MEREK" :key="w.id" type="button" class="warna" :class="{ aktif: w.id === warnaId }"
      :style="{ background: w.bidang, color: w.teks }" :aria-pressed="w.id === warnaId" @click="pilih(w.id)">
      <span>{{ w.label }}</span>
      <svg v-if="w.id === warnaId" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" /></svg>
    </button>
  </div>
</template>

<script setup lang="ts">
const { nama, warnaId, diubah, simpan, kembalikan } = useMerekCoba()
const pilih = (id: string) => { warnaId.value = id; simpan() }
</script>

<style scoped>
.pemilih { display: flex; flex-direction: column; min-height: 100%; }
.nama { background: #fff; color: var(--malam); padding: 22px var(--tepi) 20px 20px; }
.nama label { display: block; font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.25rem; line-height: 1.1; letter-spacing: -.02em; margin-bottom: 12px; }
.nama input { width: 100%; height: 48px; border: 2px solid var(--malam); border-radius: 10px; padding: 0 12px; font-size: 1rem; font-weight: 600; background: #fff; color: var(--malam); }
.nama input::placeholder { color: #5b6780; font-weight: 500; }
.nama input:focus { border-color: var(--biru); box-shadow: none; /* taste-skill-ignore: menghapus ring @tailwindcss/forms */ }
.nama p { font-size: .875rem; line-height: 1.4; margin-top: 10px; min-height: 44px; }
.reset { min-height: 44px; margin-top: 10px; font-size: .875rem; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; text-align: left; }
.warna { flex: 1; min-height: 56px; display: flex; align-items: flex-start; justify-content: space-between; padding: 16px var(--tepi) 16px 20px; font-weight: 700; font-size: 1rem; text-align: left; transition: flex-grow .35s var(--lentur), padding .35s var(--lentur); }
.warna:hover { padding-left: 28px; }
.warna.aktif { flex-grow: 1.7; }
.warna:focus-visible { outline: 3px solid #fff; outline-offset: -6px; }
@media (max-width: 1023px) {
  .pemilih { display: grid; grid-template-columns: repeat(5, 1fr); min-height: 0; }
  .nama { grid-column: 1 / -1; padding: 24px var(--tepi) 20px; }
  .nama p { min-height: 0; }
  .warna, .warna:hover { flex-direction: column; justify-content: space-between; min-height: 84px; letter-spacing: -.02em; padding: 12px 2px 12px 16px; font-size: .875rem; }
}
</style>
