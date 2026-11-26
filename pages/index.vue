<template>
  <div>
    <!-- ================= HERO: carousel banner seperti lotussekuritas.com ================= -->
    <section class="relative bg-[#EEF1F8]">
      <div class="relative overflow-hidden">
        <div class="flex transition-transform duration-700 ease-out" :style="{ transform: `translateX(-${slide * 100}%)` }">
          <img v-for="(b, i) in banners" :key="b" :src="b" :alt="`Banner ${i + 1}`" class="w-full shrink-0 aspect-[1200/502] object-cover" />
        </div>
        <div class="absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 lg:left-[11%] lg:translate-x-0 flex gap-2">
          <button v-for="(b, i) in banners" :key="b" :aria-label="`Banner ${i + 1}`" class="w-2.5 h-2.5 rounded-full transition-colors" :class="i === slide ? 'bg-accent-500' : 'bg-white/80 ring-1 ring-slate-300'" @click="slide = i" />
        </div>
      </div>

      <!-- Get Quotes -->
      <div class="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 -mt-16 sm:-mt-20">
        <div class="bg-white rounded-[28px] shadow-[0_12px_40px_rgba(37,43,97,0.10)] px-6 py-6 lg:px-12 lg:py-8 flex flex-col lg:flex-row lg:items-center gap-5">
          <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 shrink-0">
            <h2 class="text-[22px] lg:text-[26px] font-bold text-primary-800">Get Quotes</h2>
            <p class="text-[15px] text-[#4D4D4D]">Untuk melihat company profile, laporan keuangan dan berita emiten</p>
          </div>
          <form class="flex flex-1 rounded-full border border-primary-800/70 overflow-hidden" @submit.prevent="quote">
            <input v-model="code" class="flex-1 min-w-0 px-6 py-3 outline-none italic placeholder:text-slate-400 uppercase placeholder:normal-case" placeholder="Masukkan Kode Saham" aria-label="Kode saham" maxlength="6" />
            <button class="px-6 bg-primary-800 text-white font-semibold flex items-center gap-2 hover:bg-primary-700">
              Search
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path stroke-linecap="round" d="m20 20-3.5-3.5"/></svg>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- ================= MARKET UPDATE ================= -->
    <section class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-20 lg:pt-24">
      <p class="eyebrow-lotus">Market Update</p>
      <h2 class="h-lotus">Berita <b>Terkini</b></h2>

      <div class="grid lg:grid-cols-2 gap-x-12 gap-y-10 mt-10">
        <div class="space-y-10">
          <div v-for="col in leftCols" :key="col.title">
            <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
              <h3 class="font-bold tracking-wide text-primary-800 uppercase">{{ col.title }}</h3>
              <NuxtLink to="/artikel" class="text-sm font-semibold text-primary-800 flex items-center gap-1.5 hover:text-accent-600">Lihat Semua <span aria-hidden="true">→</span></NuxtLink>
            </div>
            <NuxtLink v-for="n in col.items" :key="n.title" to="/artikel" class="grid sm:grid-cols-[230px_1fr] gap-6 group" :class="col.items.length > 1 ? 'mb-6' : ''">
              <img v-if="n.img" :src="n.img" alt="" class="w-full aspect-[4/3] object-cover rounded-[24px]" loading="lazy" />
              <div :class="n.img ? '' : 'sm:col-span-2'">
                <p class="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">{{ n.date }}</p>
                <p class="mt-2 text-[18px] leading-snug text-[#1A1A1A] group-hover:text-primary-800">{{ n.title }}</p>
                <p v-if="n.excerpt" class="mt-3 text-[15px] leading-relaxed">{{ n.excerpt }}</p>
              </div>
            </NuxtLink>
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
            <h3 class="font-bold tracking-wide text-primary-800 uppercase">Berita Emiten</h3>
            <NuxtLink to="/artikel" class="text-sm font-semibold text-primary-800 flex items-center gap-1.5 hover:text-accent-600">Lihat Semua <span aria-hidden="true">→</span></NuxtLink>
          </div>
          <img :src="'/images/lotus/dailyviews.png'" alt="Daily Views" class="w-full rounded-[24px] mb-6" loading="lazy" />
          <NuxtLink v-for="n in emiten" :key="n.title" to="/artikel" class="block py-4 border-b border-slate-200 group">
            <p class="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">{{ n.date }}</p>
            <p class="mt-1.5 text-[17px] leading-snug text-[#1A1A1A] group-hover:text-primary-800">{{ n.title }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ================= ACTIVITIES ================= -->
    <section class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div>
          <p class="eyebrow-lotus">Activities</p>
          <h2 class="h-lotus">Update Pengetahuan &amp; Informasi <b>Pasar Terkini</b></h2>
        </div>
        <NuxtLink to="/promo" class="self-start sm:self-auto shrink-0 px-5 py-2.5 rounded-full border border-primary-800 text-primary-800 text-sm font-semibold hover:bg-primary-800 hover:text-white transition-colors">Lihat Semua →</NuxtLink>
      </div>
      <div class="grid md:grid-cols-3 gap-6 mt-10">
        <NuxtLink v-for="a in activities" :key="a.title" to="/promo" class="group">
          <img :src="a.img" alt="" class="w-full aspect-[37/25] object-cover rounded-[24px]" loading="lazy" />
          <p class="mt-5 text-xs uppercase tracking-wide">{{ a.kind }}</p>
          <div class="mt-2 flex items-start justify-between gap-4">
            <p class="text-[18px] leading-snug text-[#1A1A1A] group-hover:text-primary-800">{{ a.title }}</p>
            <span class="w-12 h-12 shrink-0 rounded-full border border-primary-800 grid place-items-center text-primary-800 group-hover:bg-primary-800 group-hover:text-white transition-colors" aria-hidden="true">→</span>
          </div>
        </NuxtLink>
      </div>
    </section>

    <!-- ================= ACCOUNT ONLINE ================= -->
    <section id="tentang" class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 grid lg:grid-cols-2 gap-12 items-center scroll-mt-28">
      <img :src="'/images/lotus/account.png'" alt="Platform LOTS di laptop dan tablet" class="w-full max-w-[646px]" loading="lazy" />
      <div>
        <p class="eyebrow-lotus">Account Online</p>
        <h2 class="h-lotus">Buka rekening online<br><b>mudah, ga pake ribet</b></h2>
        <p class="mt-5 text-[15px] leading-relaxed max-w-md">
          Siapkan e-KTP, NPWP (jika ada), dan rekening tabungan atas nama sendiri. Daftar dengan email, ikuti 5 langkah pengisian data, lalu
          tanda tangan digital. Semua dari ponsel atau laptop.
        </p>
        <ol class="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
          <li v-for="(s, i) in steps" :key="s" class="flex items-center gap-3 rounded-2xl bg-[#F5F7FB] px-4 py-3">
            <span class="w-7 h-7 rounded-full bg-primary-800 text-white grid place-items-center text-xs font-bold shrink-0">{{ i + 1 }}</span>{{ s }}
          </li>
        </ol>
        <div class="mt-8 flex flex-wrap items-center gap-4">
          <NuxtLink to="/register" class="px-6 py-3 rounded-full bg-primary-800 text-white font-semibold hover:bg-primary-700">Registrasi Sekarang →</NuxtLink>
          <a href="https://www.youtube.com/@Lotussekuritas" target="_blank" rel="noopener" class="flex items-center gap-3 text-sm font-semibold text-primary-800">
            <img :src="'/images/lotus/ytthumb.jpg'" alt="" class="w-28 rounded-xl" />Tutorial
          </a>
        </div>
      </div>
    </section>

    <!-- ================= PLATFORM ================= -->
    <section id="platform" class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 grid lg:grid-cols-2 gap-12 items-center scroll-mt-28">
      <div>
        <p class="eyebrow-lotus">Platform Lotus</p>
        <h2 class="h-lotus">Online trading dimanapun,<br><b>selalu terkoneksi</b></h2>
        <p class="mt-6 text-[15px] text-[#1A1A1A]">Akses cepat langsung dari website</p>
        <a href="https://trade.lots.co.id/" target="_blank" rel="noopener" class="inline-block mt-2"><img :src="'/images/lotus/Web-Based.png'" alt="LOTS Web Based" class="h-[50px]" /></a>
        <p class="mt-5 text-[15px] text-[#1A1A1A]">Unduh di berbagai platform yang kalian sukai</p>
        <div class="mt-2 grid grid-cols-2 gap-3 max-w-[340px]">
          <a v-for="d in downloads" :key="d.img" :href="d.href" target="_blank" rel="noopener"><img :src="d.img" :alt="d.alt" class="h-[50px]" /></a>
        </div>
      </div>
      <img :src="'/images/lotus/platform.png'" alt="Aplikasi LOTS di ponsel dan tablet" class="w-full max-w-[621px] justify-self-end" loading="lazy" />
    </section>

    <!-- ================= TESTIMONIAL ================= -->
    <section class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 grid lg:grid-cols-2 gap-12 items-center">
      <div class="relative mx-auto w-[300px] h-[300px] sm:w-[380px] sm:h-[380px]">
        <div class="absolute inset-0 rounded-full border-2 border-dashed border-accent-300"></div>
        <img :src="testimonials[t].img" :alt="testimonials[t].name" class="absolute inset-8 w-[calc(100%-4rem)] h-[calc(100%-4rem)] rounded-full object-cover ring-[10px] ring-white shadow-xl" />
      </div>
      <div>
        <p class="eyebrow-lotus">Testimonial</p>
        <h2 class="h-lotus">Pesan <b>testimonial</b></h2>
        <blockquote class="mt-6 text-[16px] leading-[1.9] min-h-[150px]">“{{ testimonials[t].quote }}”</blockquote>
        <p class="mt-6 font-semibold text-[#1A1A1A]">{{ testimonials[t].name }}</p>
        <p class="text-sm">{{ testimonials[t].role }}</p>
        <div class="mt-8 flex gap-3">
          <button aria-label="Sebelumnya" class="w-12 h-12 rounded-full border border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white" @click="t = (t + testimonials.length - 1) % testimonials.length">‹</button>
          <button aria-label="Berikutnya" class="w-12 h-12 rounded-full border border-primary-800 text-primary-800 hover:bg-primary-800 hover:text-white" @click="t = (t + 1) % testimonials.length">›</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Lotus Andalan Sekuritas — Online Trading Saham (Demo)' })

const banners = ['/images/lotus/banner1.png', '/images/lotus/banner2.png', '/images/lotus/banner3.png', '/images/lotus/banner4.png']
const slide = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => { timer = setInterval(() => (slide.value = (slide.value + 1) % banners.length), 5000) })
onBeforeUnmount(() => clearInterval(timer))

const code = ref('')
const quote = () => navigateTo({ path: '/produk', query: code.value ? { q: code.value.toUpperCase() } : {} })

// Konten contoh mengikuti susunan lotussekuritas.com (demo)
const leftCols = [
  { title: 'Hot Topic', items: [{ img: '/images/lotus/news1.png', date: '25 November 2026', title: 'MSCI Bantah Pelunakan Sikap, Bursa Saham Kembali Kelam', excerpt: 'MSCI bantah akan mempertimbangkan alternatif untuk menghindari penurunan status pasar modal Indonesia menjadi Standalone Market.' }] },
  { title: 'Market Rumor', items: [{ img: '/images/lotus/news2.jpg', date: '06 November 2026', title: 'Jelang Review MSCI, Tiga Saham Berisiko Terdepak dari Indeks', excerpt: 'Tiga saham konstituen MSCI Indonesia Standard Index, yakni UNTR, BRPT dan BRMS, disebut berpotensi dikeluarkan dari indeks.' }] },
  { title: 'Pengumuman', items: [{ img: '', date: '25 November 2026', title: 'Pemberitahuan Gangguan Layanan WhatsApp Customer Service', excerpt: '' }] },
]
const emiten = [
  { date: '26 November 2026', title: 'Kurangi Porsi, MB Investment Kini Kuasai 26,1% Saham ITSEC Asia (CYBR)' },
  { date: '26 November 2026', title: 'Akuisisi 100% Saham EDOTCO, Tower Bersama (TBIG) Pastikan Ini' },
  { date: '26 November 2026', title: 'Terima Undur Diri Direkturnya, Digital Mediatama (DMMX) Segera RUPS' },
  { date: '26 November 2026', title: 'Dividen Adaro Andalan (AADI) USD500 Juta, Cum Date 3 Desember 2026' },
]
const activities = [
  { img: '/images/lotus/act1.png', kind: 'Webinar', title: 'Kekhawatiran Resesi Global Mulai Mereda, Haruskah Tetap Waspada?' },
  { img: '/images/lotus/act2.png', kind: 'Podcast', title: 'Get To Know Stocks Now - Setiap Hari Pukul 08.00 WIB' },
  { img: '/images/lotus/act3.png', kind: 'Sekolah Pasar Modal', title: 'Sekolah Pasar Modal Level 1 - Universitas Pamulang' },
]
const steps = ['Verifikasi data & e-KTP', 'Data pribadi', 'Data pekerjaan', 'Informasi tambahan', 'Persyaratan & tanda tangan', 'Selesai, akun dikirim via email']
const downloads = [
  { img: '/images/lotus/Windows.png', alt: 'Download untuk Windows', href: 'https://update.lots.co.id/api/downloads/latest/windows/x86_64' },
  { img: '/images/lotus/MacOs.png', alt: 'Download untuk macOS', href: 'https://update.lots.co.id/api/downloads/latest/darwin/universal' },
  { img: '/images/lotus/App-Store.png', alt: 'App Store', href: 'https://apps.apple.com/id/app/lots-lotus-online-trading/id1612377684' },
  { img: '/images/lotus/Google-Play.png', alt: 'Google Play', href: 'https://play.google.com/store/apps/details?id=id.co.lots.mobile' },
]
const testimonials = [
  { img: '/images/lotus/testi1.png', name: 'Ernest Ferdian', role: 'Founder CUANZ', quote: 'Sebagai sobat lotus, kami merasa terbantu dengan aplikasi LOTS yang friendly dan regular edukasi webinar & IG Live update tentang market yang mudah dipahami dan menarik. Terima kasih Lotus Sekuritas sudah mengedukasi dan memudahkan untuk berinvestasi.' },
  { img: '/images/lotus/testi2.png', name: 'Sarah', role: 'Marcomm Sahamology', quote: 'Pakai LOTS Trading pas hunting saham emang paling oke. Apps nya anti nge-lag, dan user friendly banget. Cocok buat milenial yang baru mulai investasi.' },
  { img: '/images/lotus/testi3.png', name: 'Nasabah Lotus', role: 'Investor pemula', quote: 'Saya sangat terkesan dengan webinar dan IG live dari tim LOTUS. Materinya informatif dan mudah dimengerti untuk pemula dalam dunia trading.' },
]
const t = ref(0)
</script>

<style scoped>
.eyebrow-lotus { @apply flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.28em] text-primary-800; }
.eyebrow-lotus::before { content: ''; width: 9px; height: 11px; background: #252B61; clip-path: polygon(0 0, 100% 50%, 0 100%, 35% 50%); }
.h-lotus { @apply mt-3 text-[30px] sm:text-[38px] lg:text-[42px] leading-[1.25] font-light text-[#1A1A1A]; }
.h-lotus :deep(b), .h-lotus b { @apply font-bold text-accent-500; }
</style>
