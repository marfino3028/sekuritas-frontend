<template>
  <div>
    <header class="kepala-halaman">
      <h1>Syarat dan privasi</h1>
      <p>Berlaku untuk situs demo ini. Pada produk nyata, isinya mengikuti ketentuan manajer investasi yang memakainya.</p>
    </header>
    <div class="teks px-[var(--tepi)] py-12 lg:py-20">
      <section>
        <h2>Syarat memakai demo</h2>
        <p>HamzTech Reksa Dana adalah aplikasi demo. Perusahaan, produk, NAB, kinerja, dan promo di dalamnya fiktif. Tidak ada efek yang ditawarkan dan tidak ada uang yang berpindah.</p>
        <p>Pembelian, penjualan, pembayaran, SID, dan pengiriman ke S-INVEST disimulasikan. Status yang tampil hanya contoh alur kerja.</p>
        <p>Akun contoh dipakai bergantian saat presentasi, jadi data yang Anda masukkan bisa terlihat oleh penonton demo lain.</p>
      </section>
      <section id="privasi">
        <h2>Privasi di demo ini</h2>
        <p>Sebaiknya pakai kartu spesimen dan data karangan. Kalau Anda mencoba verifikasi dengan e-KTP sendiri, fotonya ikut tersimpan seperti data lain di demo ini.</p>
        <p>Email, isian formulir, dan foto yang Anda kirim tersimpan di server demo HamzTech supaya alur verifikasi dan CMS bisa diperagakan.</p>
        <p>Foto eKYC yang belum dikirim disimpan sementara di peramban Anda dan dihapus setelah pengajuan terkirim. Nama dan warna yang Anda coba di beranda juga hanya tersimpan di peramban.</p>
        <p>Untuk meminta data demo dihapus, kirim email ke <a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a>.</p>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Syarat dan privasi | HamzTech Reksa Dana (Demo)' })
</script>

<style scoped>
.teks { display: grid; gap: 48px clamp(24px, 5vw, 80px); }
section { scroll-margin-top: 96px; }
h2 { font-weight: 900; font-size: clamp(1.75rem, 3vw, 2.75rem); letter-spacing: -.035em; margin-bottom: 18px; }
p { font-size: 1.125rem; line-height: 1.6; margin-bottom: 16px; max-width: 36em; }
a { font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
@media (min-width: 900px) { .teks { grid-template-columns: 1fr 1fr; } }
</style>
