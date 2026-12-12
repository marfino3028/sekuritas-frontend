<template>
  <!-- Empat keadaan layar pembukaan rekening, seukuran aslinya. Data contoh, e-KTP spesimen. -->
  <div data-ui class="potong" role="img" :aria-label="LABEL[tahap]">
    <template v-if="tahap === 'ktp'">
      <p class="j">Foto e-KTP</p>
      <div class="ktp">
        <p class="prov">PROVINSI CONTOH</p>
        <div class="isi">
          <dl><dt>NIK</dt><dd>0000 1234 5678 0000</dd><dt>Nama</dt><dd>RINA WULANDARI</dd><dt>Lahir</dt><dd>BANDUNG, 14-05-1994</dd><dt>Alamat</dt><dd>JL. CONTOH NO. 10</dd></dl>
          <svg viewBox="0 0 60 78" aria-hidden="true"><rect width="60" height="78" fill="#D8413A" /><circle cx="30" cy="32" r="14" fill="#F3C9A5" /><path d="M16 30c0-12 6-19 14-19s14 7 14 19c-4-6-9-8-14-8s-10 2-14 8z" fill="#2A1C18" /><path d="M6 78c2-18 12-26 24-26s22 8 24 26z" fill="#fff" /></svg>
        </div>
        <b class="spesimen">SPESIMEN</b>
      </div>
      <p class="ok"><DepanCentang />NIK, nama, lahir, alamat terisi</p>
    </template>

    <template v-else-if="tahap === 'wajah'">
      <p class="j">Swafoto dengan e-KTP</p>
      <svg class="swafoto" viewBox="0 0 280 190" aria-hidden="true">
        <rect width="280" height="190" rx="12" fill="#CFE1FF" />
        <path d="M60 190c4-46 38-66 80-66s76 20 80 66z" fill="#071A3D" />
        <path d="M122 104h36v28c0 12-36 12-36 0z" fill="#E2AC82" />
        <path d="M92 84c0-38 20-60 48-60s48 22 48 60c0 16-4 34-10 44H102c-6-10-10-28-10-44z" fill="#2A1C18" />
        <ellipse cx="140" cy="80" rx="32" ry="38" fill="#F3C9A5" />
        <path d="M108 74c2-22 16-32 32-32s30 10 32 32c-12-4-22-12-28-20-8 10-22 18-36 20z" fill="#2A1C18" />
        <circle cx="128" cy="82" r="3.4" fill="#2A1C18" /><circle cx="152" cy="82" r="3.4" fill="#2A1C18" />
        <path d="M130 100c6 5 14 5 20 0" fill="none" stroke="#2A1C18" stroke-width="3" stroke-linecap="round" />
        <g transform="translate(150 132)"><rect width="78" height="48" rx="5" fill="#8FC0F5" /><rect x="54" y="10" width="17" height="22" fill="#D8413A" /><path d="M8 12h36M8 20h40M8 28h30M8 36h34" stroke="#0B3D91" stroke-width="3" /></g>
        <path class="bingkai" d="M88 52V30a10 10 0 0110-10h22M192 52V30a10 10 0 00-10-10h-22M88 108v14a10 10 0 0010 10h14M192 108v14" fill="none" stroke="#1169F0" stroke-width="6" stroke-linecap="round" />
      </svg>
      <div class="skor"><span>Keaslian wajah</span><b>96/100</b></div>
      <div class="skor"><span>Cocok dengan e-KTP</span><b>93/100</b></div>
    </template>

    <template v-else-if="tahap === 'ttd'">
      <p class="j">Tanda tangan</p>
      <div class="kotak">
        <svg viewBox="0 0 280 130" aria-hidden="true"><path class="tinta" pathLength="1" d="M28 92c14-30 30-66 42-64 12 3-10 58-16 58-5 0 14-32 26-32 9 0-4 26 4 27 8 0 14-24 20-24s-4 24 4 24 12-25 19-25-3 24 5 24c12 0 18-52 30-60-6 22-20 70-12 72 8 1 18-32 27-32 8 0-8 28 2 30 10 1 24-24 32-40M40 112c60-8 140-12 206-8" fill="none" stroke="#071A3D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </div>
      <p class="setuju"><DepanCentang />Saya membaca dan menyetujui syarat pembukaan rekening</p>
      <p class="kirim">Kirim pengajuan</p>
    </template>

    <template v-else>
      <p class="j">Status verifikasi</p>
      <ul>
        <li v-for="s in ['Pengajuan dikirim', 'Identitas terverifikasi', 'SID dan rekening aktif', 'Siap berinvestasi']" :key="s"><DepanCentang />{{ s }}</li>
      </ul>
      <div class="lolos"><span>Skor verifikasi</span><b>92</b></div>
    </template>
  </div>
</template>

<script setup lang="ts">
defineProps<{ tahap: 'ktp' | 'wajah' | 'ttd' | 'aktif' }>()
const LABEL = {
  ktp: 'Layar foto e-KTP: NIK, nama, tanggal lahir, dan alamat terisi otomatis dari kartu spesimen',
  wajah: 'Layar swafoto: keaslian wajah 96 dari 100, cocok dengan e-KTP 93 dari 100',
  ttd: 'Layar tanda tangan digital dan persetujuan syarat',
  aktif: 'Layar status verifikasi: SID dan rekening aktif, skor verifikasi 92',
}
</script>

<style scoped>
.potong { font-family: 'Red Hat Text'; background: #fff; color: var(--malam); border-radius: 22px 22px 0 0; padding: 22px 20px 26px; width: 100%; max-width: 340px; min-height: 340px; font-size: 15px; line-height: 1.4; }
.j { font-family: 'Red Hat Display'; font-weight: 800; font-size: 20px; letter-spacing: -.02em; margin-bottom: 14px; }
.ktp { position: relative; background: #8fc0f5; border-radius: 12px; padding: 12px 14px 14px; overflow: hidden; }
.prov { text-align: center; font-weight: 700; font-size: 13px; margin-bottom: 8px; }
.isi { display: flex; gap: 10px; justify-content: space-between; align-items: center; }
.isi svg { width: 62px; flex: none; }
dl { font-size: 13px; line-height: 1.25; min-width: 0; }
dt { opacity: .8; }
dd { font-weight: 700; margin-bottom: 4px; }
.spesimen { position: absolute; right: -2px; bottom: 34px; transform: rotate(-14deg); color: #a3121f; font-size: 15px; letter-spacing: .04em; background: rgba(255,255,255,.72); padding: 1px 8px; }
.ok, .setuju { display: flex; gap: 8px; align-items: flex-start; font-weight: 600; margin-top: 14px; }
.swafoto { width: 100%; display: block; margin-bottom: 12px; }
.bingkai { animation: denyut 2.6s ease-in-out infinite; }
@keyframes denyut { 50% { opacity: .35; } }
.skor { display: flex; justify-content: space-between; padding: 8px 12px; margin-top: 6px; border-radius: 10px; background: #f0f4fa; font-weight: 600; }
.skor b { color: #17703a; font-variant-numeric: tabular-nums; }
.kotak { background: #f0f4fa; border-radius: 12px; padding: 12px; }
.kotak svg { display: block; width: 100%; }
.setuju { font-size: 14px; font-weight: 500; }
.kirim { margin-top: 14px; text-align: center; padding: 13px; border-radius: 10px; font-weight: 700; background: var(--jingga); color: var(--malam); }
.tinta { stroke-dasharray: 1; stroke-dashoffset: 0; }
:global(.siap .terlihat .tinta) { animation: tulis 1.8s .35s ease-in-out both; }
@keyframes tulis { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
li { display: flex; gap: 10px; align-items: center; padding: 10px 0; font-weight: 600; font-size: 16px; }
.lolos { display: flex; justify-content: space-between; align-items: baseline; margin-top: 10px; padding: 10px 14px; border-radius: 12px; background: #dcf3e4; font-weight: 600; }
.lolos b { font-family: 'Red Hat Display'; font-weight: 900; font-size: 40px; letter-spacing: -.04em; line-height: 1; color: #17703a; }
</style>
