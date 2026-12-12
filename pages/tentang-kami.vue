<template>
  <div ref="akar">
    <header class="kepala-halaman">
      <h1>Platform reksa dana untuk manajer investasi</h1>
      <p>
        HamzTech Reksa Dana adalah contoh. Perusahaan, produk, dan angkanya fiktif, tetapi aplikasi, CMS, dan verifikasinya
        berjalan sungguhan dan siap memakai merek Anda.
      </p>
    </header>

    <section class="alur" aria-labelledby="judul-alur">
      <h2 id="judul-alur" data-masuk>Satu pengajuan, dari ponsel ke CMS</h2>
      <ol>
        <li v-for="(a, i) in ALUR" :key="a.judul" data-masuk :style="{ '--urut': i, background: a.warna, color: a.teks }">
          <h3>{{ a.judul }}</h3>
          <p>{{ a.isi }}</p>
          <b>{{ a.siapa }}</b>
        </li>
      </ol>
    </section>

    <section class="isi" aria-labelledby="judul-isi">
      <div>
        <h2 id="judul-isi" data-masuk>Yang ada di platform ini</h2>
        <dl>
          <div v-for="f in FITUR" :key="f.judul" data-masuk><dt>{{ f.judul }}</dt><dd>{{ f.isi }}</dd></div>
        </dl>
      </div>
      <figure data-masuk>
        <img src="/images/hamztech/cms/transaksi.webp" alt="Halaman pemantauan transaksi di CMS demo" width="1200" height="1005" loading="lazy" />
        <figcaption>Halaman transaksi di CMS demo.</figcaption>
      </figure>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Tentang demo ini | HamzTech Reksa Dana (Demo)' })
const akar = ref<HTMLElement | null>(null)
useMasuk(akar)

const ALUR = [
  { judul: 'Daftar dan verifikasi', siapa: 'Investor', isi: 'Daftar dengan email, foto e-KTP terbaca otomatis, wajah dicocokkan dengan foto di kartu.', warna: '#071A3D', teks: '#FFFFFF' },
  { judul: 'Profil risiko', siapa: 'Investor', isi: 'Kuesioner singkat menentukan produk yang sesuai untuk investor itu.', warna: '#FFB000', teks: '#071A3D' },
  { judul: 'Beli dan jual', siapa: 'Investor', isi: 'Pesanan dibuat dari web atau aplikasi ponsel, lalu menunggu diproses.', warna: '#BFE6CD', teks: '#071A3D' },
  { judul: 'Periksa dan kirim', siapa: 'Tim Anda', isi: 'Ops dan Finance memeriksa KYC serta transaksi, lalu mengirimnya ke S-INVEST dari CMS.', warna: '#FF6A00', teks: '#071A3D' },
]
const FITUR = [
  { judul: 'Web dan aplikasi investor', isi: 'Pendaftaran, eKYC, profil risiko, beli dan jual, portofolio, serta riwayat transaksi. Versi Android dan iOS dibuat dengan Flutter.' },
  { judul: 'CMS manajer investasi', isi: 'Verifikasi KYC, transaksi, produk, NAB harian, promo, artikel, dan laporan. Aksesnya dibagi untuk Admin, Ops, dan Finance.' },
  { judul: 'S-INVEST dan pembayaran', isi: 'Alur pengiriman transaksi dan pembayaran online dengan pemberitahuan email di tiap langkah. Di demo ini keduanya simulasi.' },
  { judul: 'Verifikasi otomatis', isi: 'Pembacaan e-KTP, pencocokan wajah, dan pemeriksaan keaslian swafoto. Ambang lolosnya bisa diatur.' },
  { judul: 'Merek Anda sendiri', isi: 'Logo, warna, produk, dan urutan langkah disesuaikan dengan ketentuan perusahaan Anda.' },
]
</script>

<style scoped>
h1 { max-width: 15em; }
.alur { padding: clamp(64px, 8vw, 128px) 0 0; }
h2 { font-weight: 900; font-size: var(--langkah-judul); line-height: 1; letter-spacing: -.04em; }
.alur h2 { padding: 0 var(--tepi); }
ol { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: clamp(32px, 4vw, 56px); }
li { padding: clamp(24px, 2.4vw, 36px) clamp(20px, 2vw, 32px); min-height: 340px; display: flex; flex-direction: column; }
li h3 { font-weight: 800; font-size: clamp(1.5rem, 2.2vw, 2.125rem); line-height: 1.05; letter-spacing: -.035em; }
li p { font-size: 1.0625rem; line-height: 1.5; margin-top: 12px; }
li b { margin-top: auto; padding-top: 24px; }
.isi { display: grid; grid-template-columns: 6fr 6fr; gap: 48px clamp(24px, 5vw, 80px); padding: clamp(64px, 8vw, 128px) var(--tepi); align-items: start; }
dl { margin-top: 36px; display: grid; gap: 28px; }
dt { font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.5rem; letter-spacing: -.03em; }
dd { font-size: var(--langkah-isi); line-height: 1.55; max-width: 36em; margin-top: 4px; }
figure { background: var(--muda); border-radius: 18px; padding: clamp(16px, 2.4vw, 36px); position: sticky; top: 96px; }
figure img { width: 100%; height: auto; border-radius: 10px; }
figcaption { margin-top: 14px; font-size: 1rem; font-weight: 600; }
@media (max-width: 1023px) { ol { grid-template-columns: 1fr 1fr; } .isi { grid-template-columns: 1fr; } figure { position: static; } li { min-height: 260px; } }
@media (max-width: 599px) { ol { grid-template-columns: 1fr; } li { min-height: 0; } }
</style>
