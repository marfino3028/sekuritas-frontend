<template>
  <div>
    <!-- Banner foto + overlay 60% (pola subhalaman LiF) -->
    <section class="relative h-[360px] lg:h-[480px] overflow-hidden">
      <img src="/images/lif/banner/about-us.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-hero-fade"></div>
      <div class="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
        <p class="text-sm lg:text-base font-bold uppercase tracking-brand text-accent-500 mb-3">LiF Manajemen Investasi</p>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[1.5px]">Tentang Kami</h1>
      </div>
    </section>

    <!-- Sejarah singkat + timeline -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="h-section !text-primary-500 mb-4">Sejarah Singkat</h2>
          <p class="p-section">
            PT LiF Manajemen Investasi didirikan oleh lembaga keuangan dan tokoh masyarakat, serta mendapatkan izin dari
            Otoritas Jasa Keuangan (OJK) sebagai Manajer Investasi untuk pengelolaan produk investasi di pasar modal.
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
            <p class="p-section">Menjadikan PT LiF Manajemen Investasi Pengelola Dana yang terpercaya dan profesional.</p>
          </div>
          <img src="/images/lif/banner/vision.jpg" alt="Visi PT LiF Manajemen Investasi" class="w-full rounded-card object-cover" />
        </div>
        <div class="grid md:grid-cols-2 gap-10 items-center">
          <img src="/images/lif/banner/mission.jpg" alt="Misi PT LiF Manajemen Investasi" class="w-full rounded-card object-cover md:order-first order-last" />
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

    <!-- Manajemen -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center max-w-3xl mx-auto mb-12">
          <h2 class="h-section mb-4">Manajemen</h2>
          <p class="p-section">
            PT LiF Manajemen Investasi, sekarang dikelola oleh tim yang terdiri dari individu-individu berpengalaman dan
            berkomitmen, dengan struktur manajemen yang jelas.
          </p>
        </div>
        <div class="space-y-14">
          <div v-for="(p, i) in management" :key="p.name" class="grid md:grid-cols-12 gap-8 items-center">
            <div class="md:col-span-4 flex justify-center" :class="i % 2 ? 'md:order-last' : ''">
              <div class="w-56 h-56 rounded-full bg-primary-500 overflow-hidden flex items-end justify-center">
                <img :src="p.photo" :alt="p.name" class="w-48 object-contain" />
              </div>
            </div>
            <div class="md:col-span-8">
              <h3 class="text-2xl lg:text-4xl font-bold text-black">{{ p.name }}</h3>
              <p class="text-lg lg:text-xl font-light italic text-black mb-4">{{ p.position }}</p>
              <p class="leading-relaxed tracking-brand text-ink">{{ p.bio }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Tentang Kami — PT LiF Manajemen Investasi' })

const timeline = [
  { year: '1994', title: 'Pendirian', text: 'PT Biji Sesawi Finansial dan Sekuritas disingkat dengan nama PT Jisawi Finas yang didirikan pada tahun 1994. Pendirian perusahaan ini dipelopori oleh beberapa dana pensiun dan tokoh-tokoh Kristiani.' },
  { year: '1995', title: 'Izin Manajer Investasi', text: 'Mendapatkan izin usaha sebagai Manajer Investasi berdasarkan Surat Keputusan Ketua BAPEPAM No. 02/PM-MI/1995 tanggal 12 April 1995.' },
  { year: '2016', title: 'Perubahan Pemegang Saham', text: 'Pada tahun 2016, masuk pemegang saham pengendali baru, yaitu PT Corpus Prima Mandiri, sehingga perusahaan berganti nama menjadi PT Corpus Kapital Manajemen.' },
  { year: '2023', title: 'Perubahan Pemegang Saham', text: 'Pada tahun 2023, Bapak Oki Widjaja mengambil alih saham PT Corpus Prima Mandiri sehingga menjadi Pemegang Saham Pengendali. Pada tahun 2024, nama perusahaan berubah menjadi PT LiF Manajemen Investasi.' },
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
