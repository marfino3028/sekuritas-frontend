<template>
  <div>
    <!-- Banner + overlay -->
    <section class="relative h-[360px] lg:h-[480px] overflow-hidden">
      <img src="/images/hamztech/banner/about-us.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-hero-fade"></div>
      <div class="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
        <p class="text-sm lg:text-base font-bold uppercase tracking-brand text-accent-500 mb-3">{{ BRAND.name }}</p>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[1.5px]">Tentang Kami</h1>
      </div>
    </section>

    <!-- Sejarah singkat + timeline -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="h-section !text-primary-500 mb-4">Sejarah Singkat</h2>
          <p class="p-section">
            HamzTech Reksa Dana adalah contoh platform reksa dana online untuk Manajer Investasi, dibangun oleh HamzTech.
            Nama perusahaan, produk, dan angka di situs ini fiktif; alurnya siap disesuaikan dengan merek dan produk Anda.
          </p>
        </div>
        <div class="relative grid md:grid-cols-4 gap-8">
          <div class="hidden md:block absolute top-[7px] left-0 right-0 h-0.5 bg-accent-200"></div>
          <div v-for="t in timeline" :key="t.year" class="relative">
            <span class="relative block w-4 h-4 rounded-full bg-accent-500 mb-5"></span>
            <p class="text-xl font-bold text-accent-500">{{ t.year }}</p>
            <p class="font-semibold uppercase text-accent-500 mb-2">{{ t.title }}</p>
            <p class="text-sm leading-relaxed text-ink">{{ t.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Visi & Misi -->
    <section class="py-16 lg:py-20 bg-surface-soft">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6 space-y-16">
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 class="h-section mb-4">Visi Kami</h2>
            <p class="p-section">Membuat investasi reksa dana mudah dijangkau siapa saja, dengan layanan digital yang aman dan transparan.</p>
          </div>
          <img src="/images/hamztech/banner/vision.jpg" alt="Visi" class="w-full rounded-card object-cover" />
        </div>
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <img src="/images/hamztech/banner/mission.jpg" alt="Misi" class="w-full rounded-card object-cover md:order-first order-last" />
          <div>
            <h2 class="h-section mb-6">Misi Kami</h2>
            <ul class="grid sm:grid-cols-2 gap-5">
              <li v-for="m in missions" :key="m" class="flex gap-3 text-ink leading-relaxed">
                <svg class="w-6 h-6 shrink-0 text-primary-500" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path stroke-linecap="round" stroke-linejoin="round" d="M8 12l3 3 5-6" /></svg>
                {{ m }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Fitur platform (untuk calon klien Manajer Investasi) -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="h-section mb-4">Yang Ada di Platform Ini</h2>
          <p class="p-section">Satu paket untuk investor dan tim internal Manajer Investasi: web investor, CMS operasional, dan aplikasi mobile.</p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div v-for="f in fitur" :key="f.judul" class="bg-white rounded-card border border-gray-200 shadow-card p-6">
            <p class="text-xs font-bold uppercase tracking-brand text-accent-500 mb-2">{{ f.tag }}</p>
            <h3 class="text-lg font-bold text-black mb-1.5">{{ f.judul }}</h3>
            <p class="text-sm leading-relaxed text-ink">{{ f.isi }}</p>
          </div>
        </div>
        <div class="text-center mt-10">
          <a :href="BRAND.website" target="_blank" rel="noopener" class="btn-primary">Diskusikan dengan HamzTech</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Tentang Kami — HamzTech Reksa Dana (Demo)' })

const timeline = [
  { year: 'Langkah 1', title: 'Daftar & eKYC', text: 'Investor daftar dengan email, foto e-KTP terbaca otomatis, dan wajah diverifikasi AI.' },
  { year: 'Langkah 2', title: 'Profil Risiko', text: 'Kuesioner profil risiko menentukan produk yang sesuai untuk investor.' },
  { year: 'Langkah 3', title: 'Transaksi', text: 'Beli, jual, dan pantau portofolio reksa dana dari web maupun aplikasi.' },
  { year: 'Langkah 4', title: 'Operasional', text: 'Tim Ops & Finance memverifikasi KYC, transaksi, dan mengirim ke S-INVEST dari CMS.' },
]

const missions = [
  'Pembukaan rekening sepenuhnya online, tanpa tatap muka.',
  'Informasi produk dan NAB yang jelas dan selalu terbaru.',
  'Proses operasional yang tercatat dan mudah diaudit.',
  'Keamanan data investor sebagai prioritas.',
]

const fitur = [
  { tag: 'Investor', judul: 'Web & Aplikasi Investor', isi: 'Registrasi, eKYC dengan OCR e-KTP dan face match, profil risiko, beli/jual reksa dana, portofolio, dan riwayat transaksi.' },
  { tag: 'Operasional', judul: 'CMS Manajer Investasi', isi: 'Verifikasi KYC, persetujuan transaksi, pengelolaan produk dan NAB harian, promo, artikel, serta peran Admin, Ops, dan Finance.' },
  { tag: 'Integrasi', judul: 'S-INVEST & Pembayaran', isi: 'Alur pengiriman transaksi ke S-INVEST dan pembayaran online, dengan notifikasi email di setiap langkah.' },
  { tag: 'AI', judul: 'eKYC Otomatis', isi: 'Pembacaan e-KTP, pencocokan wajah, dan liveness untuk persetujuan rekening yang lebih cepat.' },
  { tag: 'Mobile', judul: 'Aplikasi Android & iOS', isi: 'Aplikasi Flutter dengan fitur yang sama dengan web investor.' },
  { tag: 'Kustom', judul: 'Merek Anda Sendiri', isi: 'Logo, warna, produk, dan alur disesuaikan dengan kebutuhan dan ketentuan Manajer Investasi Anda.' },
]
</script>
