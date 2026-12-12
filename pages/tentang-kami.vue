<template>
  <div>
    <KepalaHalaman judul="Tentang LiF" keterangan="Manajer investasi berizin OJK. Didirikan lembaga keuangan dan tokoh masyarakat pada 1994 dengan nama PT Biji Sesawi Finansial dan Sekuritas."
      gambar="/images/sesawi/biji-sesawi.webp" alt="Biji sesawi cokelat dalam mangkuk, dilihat dari dekat" />

    <section class="wadah riwayat" aria-labelledby="judul-riwayat">
      <h2 id="judul-riwayat" v-tumbuh class="judul">Tiga nama, satu perusahaan</h2>
      <ol>
        <li v-for="(t, i) in timeline" :key="t.year" v-tumbuh="i * 80">
          <b class="angka">{{ t.year }}</b>
          <div><h3 class="judul-kecil">{{ t.title }}</h3><p class="isi">{{ t.text }}</p></div>
        </li>
      </ol>
    </section>

    <section class="misi">
      <div class="wadah">
        <div>
          <h2 v-tumbuh class="judul">Visi</h2>
          <p v-tumbuh="80" class="besar">Menjadikan PT LiF Manajemen Investasi pengelola dana yang terpercaya dan profesional.</p>
        </div>
        <div>
          <h2 v-tumbuh class="judul">Misi</h2>
          <ul><li v-for="(m, i) in missions" :key="m" v-tumbuh="i * 60" class="isi">{{ m }}</li></ul>
        </div>
      </div>
    </section>

    <section class="wadah pengurus" aria-labelledby="judul-pengurus">
      <h2 id="judul-pengurus" v-tumbuh class="judul">Komisaris dan direksi</h2>
      <ul>
        <li v-for="(p, i) in management" :key="p.name" v-tumbuh="(i % 2) * 90">
          <img :src="p.photo" :alt="p.name" width="326" height="349" loading="lazy" />
          <div><h3 class="judul-kecil">{{ p.name }}</h3><p class="jabatan">{{ p.position }}</p><p class="isi">{{ p.bio }}</p></div>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Tentang LiF | Demo LiF' })

const timeline = [
  { year: '1994', title: 'PT Biji Sesawi Finansial dan Sekuritas', text: 'PT Biji Sesawi Finansial dan Sekuritas disingkat dengan nama PT Jisawi Finas yang didirikan pada tahun 1994. Pendirian perusahaan ini dipelopori oleh beberapa dana pensiun dan tokoh-tokoh Kristiani.' },
  { year: '1995', title: 'Izin manajer investasi', text: 'Mendapatkan izin usaha sebagai Manajer Investasi berdasarkan Surat Keputusan Ketua BAPEPAM No. 02/PM-MI/1995 tanggal 12 April 1995.' },
  { year: '2016', title: 'PT Corpus Kapital Manajemen', text: 'Pada tahun 2016, masuk pemegang saham pengendali baru, yaitu PT Corpus Prima Mandiri, sehingga perusahaan berganti nama menjadi PT Corpus Kapital Manajemen.' },
  { year: '2023', title: 'Menuju PT LiF Manajemen Investasi', text: 'Pada tahun 2023, Bapak Oki Widjaja mengambil alih saham PT Corpus Prima Mandiri sehingga menjadi Pemegang Saham Pengendali. Pada tahun 2024, nama perusahaan berubah menjadi PT LiF Manajemen Investasi.' },
]

const missions = [
  'Menjalankan fungsi Manajer Investasi secara jujur dan terhormat.',
  'Memberikan layanan jasa terbaik dan adil bagi semua nasabah.',
  'Menciptakan hubungan kerja yang harmonis dan profesional di dalam dan di luar Perusahaan.',
  'Secara proaktif memberikan pembelajaran mengenai cara berinvestasi yang benar kepada masyarakat umumnya dan nasabah khususnya.',
]

const management = [
  { name: 'Oki Widjaja', position: 'Komisaris Utama', photo: '/images/lif/manajemen/oki.png', bio: 'Beliau adalah Sarjana BSc (Hons) in Computer Science of Flinders University, Adelaide, South Australia. Pengalaman kerja di beberapa perusahaan sebagai Direktur di PT Toa Electronics Pt. Ltd., di Singapura & PT Kharisma Prima Karya di Jakarta, sebagai Komisaris di PT Pembina Galindra Electric Co., PT Toa Galva Prima Karya di Jakarta, serta Komisaris Utama di PT Galindra Electric Co., di Jakarta dan saat ini menjabat sebagai Direktur Utama di PT Galva di Jakarta.' },
  { name: 'Joseph Puradi Wirakotan', position: 'Komisaris Independen', photo: '/images/lif/manajemen/joshep.png', bio: 'Beliau adalah sarjana Matematika dan Ilmu Komputer dari Swinburne University of Technology, Melbourne, Australia. Pengalaman kerja beliau mencakup berbagai Bank, seperti PT QNB Indonesia, PT HSBC Indonesia, PT Bank Bumi Putera Indonesia, PT Bank Bani Internasional Indonesia, PT ABN AMRO Bank, PT Bank Papan Sejahtera, dan Citibank N.A. di Jakarta.' },
  { name: 'Mala Komalasari', position: 'Direktur Utama', photo: '/images/lif/manajemen/mala.png', bio: 'Beliau adalah Sarjana Hukum dari Program Hukum Bisnis Universitas Katolik Parahyangan (UNPAR), dan Magister Hukum Bisnis dari Universitas Esa Unggul, serta Doktor dari Institut Kristen Borneo. Saat ini menjabat sebagai Direktur Utama di PT LiF Manajemen Investasi. Sebelumnya, beliau menjabat sebagai Senior Vice President di PT Shinhan Asset Management, PT Mega Capital Indonesia, dan memiliki pengalaman selama 19 tahun di perusahaan perbankan di Indonesia.' },
  { name: 'Rofinus Pardede', position: 'Direktur', photo: '/images/lif/manajemen/rofinus.png', bio: 'Beliau meraih gelar Sarjana Akuntansi dari Universitas Advent Indonesia (UNAI) Bandung dan MBA dari Philippine Christian University (PCU) Manila. Saat ini menjabat sebagai Direktur PT LiF Manajemen Investasi, dan sebelumnya bekerja di PT Inter Pacific Securities, PT GK Goh Ometraco, PT Mutual International Finance Corporation (MIFC).' },
]
</script>

<style scoped>
.riwayat { padding-block: var(--jeda); display: grid; grid-template-columns: 0.85fr 1.15fr; gap: 40px clamp(32px, 6vw, 110px); align-items: start; }
.riwayat .judul { position: sticky; top: 120px; max-width: 9em; }
.riwayat ol { display: grid; gap: 44px; }
.riwayat li { display: grid; grid-template-columns: clamp(96px, 11vw, 190px) 1fr; gap: 20px; }
.riwayat b { font-weight: 500; font-size: clamp(34px, 4vw, 64px); line-height: 0.9; letter-spacing: -0.03em; color: var(--biru); }
.riwayat .isi { margin-top: 8px; max-width: 58ch; }
.misi { background: var(--biru); color: #fff; }
.misi .judul { color: #fff; }
.misi .wadah { padding-block: var(--jeda); display: grid; grid-template-columns: 1fr 1.15fr; gap: 56px clamp(32px, 6vw, 110px); }
.besar { margin-top: 28px; font-size: clamp(24px, 2.2vw, 34px); line-height: 1.25; letter-spacing: -0.015em; max-width: 20em; }
.misi ul { margin-top: 28px; display: grid; gap: 18px; }
.misi li { color: #fff; font-size: 19px; display: grid; grid-template-columns: 18px 1fr; gap: 16px; }
.misi li::before { content: ''; width: 18px; height: 18px; margin-top: 5px; border-radius: 50%; background: var(--biji); }
.pengurus { padding-block: var(--jeda); }
.pengurus ul { margin-top: clamp(36px, 4.5vw, 72px); display: grid; grid-template-columns: 1fr 1fr; gap: 64px clamp(32px, 5vw, 88px); }
.pengurus li { display: grid; grid-template-columns: clamp(120px, 13vw, 200px) 1fr; gap: 28px; align-items: start; }
.pengurus img { width: 100%; height: auto; aspect-ratio: 326 / 349; object-fit: cover; object-position: top; }
.jabatan { font-size: 17px; color: var(--biru); margin: 2px 0 12px; }
.pengurus .isi { font-size: 16px; }
@media (max-width: 1000px) {
  .riwayat, .misi .wadah, .pengurus ul { grid-template-columns: 1fr; }
  .riwayat .judul { position: static; }
}
@media (max-width: 560px) {
  .riwayat li { grid-template-columns: 1fr; gap: 10px; }
  .pengurus li { grid-template-columns: 1fr; gap: 16px; }
  .pengurus img { width: 168px; }
}
</style>
