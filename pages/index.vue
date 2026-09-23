<template>
  <div>
    <!-- ================= HERO CAROUSEL (gaya LiF: banner penuh, panah bulat, titik) ================= -->
    <section class="relative bg-primary-900 overflow-hidden h-[660px] sm:h-[520px] lg:h-auto lg:aspect-[2.9/1] lg:max-h-[600px]">
      <div v-for="(s, i) in slides" :key="s.key" class="absolute inset-0 transition-opacity duration-700"
        :class="i === slide ? 'opacity-100 z-10' : 'opacity-0 z-0'">
        <!-- Slide brand: foto + teks HTML + CTA buka rekening -->
        <template v-if="s.key === 'brand'">
          <img src="/images/lif/banner/about-us.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-hero-tint"></div>
          <div class="relative h-full max-w-container mx-auto px-6 lg:px-16 pb-14 lg:pb-0 flex items-center">
            <div class="max-w-2xl text-white">
              <p class="text-sm lg:text-base font-bold uppercase tracking-brand text-accent-500 mb-4">PT LiF Manajemen Investasi</p>
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-[1.5px] mb-5">Invest for Your Future LiFe</h1>
              <p class="text-base lg:text-lg leading-relaxed tracking-brand text-white/85 mb-8 max-w-xl">
                Manajer Investasi pengelola reksa dana yang berkomitmen membangun masa depan finansial yang optimal sesuai
                dengan tujuan dan kebutuhan Anda. Kini buka rekening reksa dana cukup dari ponsel — verifikasi e-KTP &amp;
                wajah otomatis, tanpa datang ke kantor.
              </p>
              <div class="flex flex-col sm:flex-row gap-3">
                <NuxtLink to="/register" class="btn-primary">Buka Rekening Online</NuxtLink>
                <NuxtLink to="/produk" class="btn-secondary">Lihat Produk</NuxtLink>
              </div>
            </div>
          </div>
        </template>
        <!-- Slide gambar asli situs LiF -->
        <a v-else :href="s.href" class="block w-full h-full bg-[#EAF1FB]">
          <img :src="s.image" :alt="s.alt" class="w-full h-full object-contain lg:object-cover" />
        </a>
      </div>

      <button class="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/40 hover:bg-white/60 hidden sm:grid place-items-center text-white"
        aria-label="Sebelumnya" @click="go(-1)">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button class="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/40 hover:bg-white/60 hidden sm:grid place-items-center text-white"
        aria-label="Berikutnya" @click="go(1)">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 6l6 6-6 6" /></svg>
      </button>
      <div class="absolute bottom-16 lg:bottom-14 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        <button v-for="(s, i) in slides" :key="s.key" class="w-2.5 h-2.5 rounded-full transition-colors"
          :class="i === slide ? 'bg-white' : 'bg-white/50'" :aria-label="`Slide ${i + 1}`" @click="slide = i" />
      </div>
    </section>

    <!-- ================= WIDGET NAB (menumpuk ke hero) ================= -->
    <section class="relative z-20 -mt-11 px-4">
      <div class="max-w-screen-lg mx-auto bg-white rounded-strip shadow-strip border border-surface-soft pt-3 pb-8 relative">
        <p class="text-center text-xs text-ink-muted mb-3">As of {{ navDate }}</p>
        <div class="grid grid-cols-2 md:grid-cols-4">
          <NuxtLink v-for="(f, i) in funds" :key="f.id" :to="`/produk/${f.id}`"
            class="px-3 py-3 text-center hover:bg-surface-soft transition-colors"
            :class="i > 0 ? 'md:border-l border-gray-200' : ''">
            <p class="flex items-center justify-center gap-3 text-sm font-semibold">
              <span class="text-primary-500">Rp{{ formatNab(f.nav_per_unit) }}</span>
              <span v-if="f.nav_change_pct !== null" class="flex items-center gap-0.5" :class="f.nav_change_pct >= 0 ? 'text-up' : 'text-[#E51E1E]'">
                <svg class="w-3 h-3" :class="f.nav_change_pct >= 0 ? '' : 'rotate-180'" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19V5m-6 6l6-6 6 6" /></svg>
                {{ f.nav_change_pct.toFixed(2) }}%
              </span>
            </p>
            <p class="mt-2 text-sm lg:text-base text-black tracking-brand">{{ shortName(f.name) }}</p>
          </NuxtLink>
        </div>
        <NuxtLink to="/produk" aria-label="Lihat semua NAB"
          class="absolute left-1/2 -translate-x-1/2 -bottom-6 w-12 h-12 rounded-full bg-primary-500 hover:bg-primary-600 text-white grid place-items-center">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6" /></svg>
        </NuxtLink>
      </div>
    </section>

    <!-- ================= WHY CHOOSE US ================= -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6 text-center">
        <h2 class="eyebrow">Why Choose Us</h2>
        <p class="h-section mt-2.5 mb-10 lg:mb-14">Layanan Kami Yang Luar Biasa</p>
        <div class="grid md:grid-cols-3 gap-10">
          <div v-for="v in values" :key="v.title">
            <img :src="v.icon" :alt="v.title" class="w-20 h-20 mx-auto mb-5 object-contain" />
            <h3 class="text-base lg:text-xl font-bold text-black mb-3">{{ v.title }}</h3>
            <p class="leading-relaxed tracking-brand text-ink">{{ v.text }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= OUR PRODUCTS ================= -->
    <section class="py-16 lg:py-20 bg-surface-soft">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center mb-10 lg:mb-12">
          <h2 class="eyebrow">Our Products</h2>
          <p class="h-section mt-2.5">Produk Unggulan Kami</p>
        </div>
        <div class="grid md:grid-cols-2 gap-5 lg:gap-6">
          <NuxtLink v-for="f in funds" :key="f.id" :to="`/produk/${f.id}`"
            class="group relative h-48 lg:h-64 rounded-card overflow-hidden">
            <img :src="fundImage(f.fund_code)" :alt="f.name" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105" />
            <div class="absolute inset-0 bg-black/30"></div>
            <div class="relative h-full p-6 lg:p-8 flex flex-col justify-between text-white">
              <div>
                <p class="text-xs lg:text-sm font-bold uppercase tracking-brand text-accent-500 mb-1">{{ f.fund_type_label }}</p>
                <h3 class="text-xl lg:text-3xl font-bold uppercase tracking-[0.75px]">{{ f.name }}</h3>
              </div>
              <div class="flex items-end justify-between gap-4">
                <span class="inline-flex items-center gap-2 text-xs lg:text-sm font-bold uppercase">
                  View Detail
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path stroke-linecap="round" stroke-linejoin="round" d="M11 9l3 3-3 3" /></svg>
                </span>
                <span class="text-right">
                  <span class="block text-[11px] text-white/75">NAB/Unit</span>
                  <span class="font-bold">Rp{{ formatNab(f.nav_per_unit) }}</span>
                </span>
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ================= BUKA REKENING ONLINE (eKYC AI) ================= -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="grid lg:grid-cols-12 gap-10 items-center">
          <div class="lg:col-span-5">
            <h2 class="eyebrow">Pembukaan Rekening Online</h2>
            <p class="h-section mt-2.5 mb-5">Cukup 10 Menit, Tanpa Tatap Muka</p>
            <p class="p-section mb-8">
              Data e-KTP terbaca otomatis, wajah Anda dicocokkan dengan foto KTP, dan dokumen ditandatangani
              secara digital. Tim kami memverifikasi, lalu rekening reksa dana LiF Anda aktif dan siap bertransaksi.
            </p>
            <NuxtLink to="/register" class="btn-primary">Mulai Buka Rekening</NuxtLink>
          </div>
          <div class="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div v-for="(s, i) in openSteps" :key="s.title" class="bg-white rounded-card border border-gray-200 shadow-card p-6">
              <div class="flex items-center gap-3 mb-4">
                <span class="w-10 h-10 rounded-full bg-primary-500 text-white font-bold grid place-items-center">{{ i + 1 }}</span>
                <span class="text-xs font-bold uppercase tracking-brand text-accent-500">{{ s.tag }}</span>
              </div>
              <h3 class="text-lg font-bold text-black mb-1.5">{{ s.title }}</h3>
              <p class="text-sm leading-relaxed text-ink">{{ s.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= SIMULASI INVESTASI ================= -->
    <section id="simulasi" class="py-16 lg:py-20 bg-surface-soft scroll-mt-40">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center mb-10">
          <h2 class="eyebrow">Simulasi Investasi</h2>
          <p class="h-section mt-2.5">Hitung Potensi Hasil Investasi Anda</p>
        </div>
        <div class="grid lg:grid-cols-12 bg-white rounded-panel border border-gray-200 shadow-card overflow-hidden">
          <div class="lg:col-span-4 relative text-white p-8 lg:p-10 overflow-hidden">
            <img src="/images/lif/banner/calculator.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute inset-0 bg-primary-600/85"></div>
            <div class="relative">
              <p class="text-xs font-bold uppercase tracking-brand text-accent-200">Simulasi Investasi</p>
              <p class="text-2xl lg:text-3xl font-bold leading-tight tracking-brand mt-3 mb-4">Nilai Investasi di Masa Depan</p>
              <p class="text-sm leading-relaxed text-white/80">
                *Hasil perhitungan ini merupakan estimasi berdasarkan kinerja masa lalu dan tidak dapat dijadikan jaminan
                untuk kinerja di masa depan.
              </p>
            </div>
          </div>
          <div class="lg:col-span-4 p-8 lg:p-10 space-y-5">
            <div class="flex gap-2 p-1 bg-surface-muted rounded-btn">
              <button v-for="m in simModes" :key="m.key" class="flex-1 py-2.5 rounded-lg text-sm font-semibold transition-colors"
                :class="sim.mode === m.key ? 'bg-primary-500 text-white shadow-strip' : 'text-ink-nav'" @click="sim.mode = m.key">{{ m.label }}</button>
            </div>
            <div>
              <span class="text-sm font-semibold text-black">Reksa Dana <span class="text-red-500">*</span></span>
              <div class="mt-2 flex flex-wrap gap-2">
                <button v-for="f in funds" :key="f.id" class="px-4 py-1 rounded-card text-white text-sm transition-colors"
                  :class="sim.fundId === f.id ? 'bg-primary-500' : 'bg-primary-100 hover:bg-primary-500'" @click="sim.fundId = f.id">
                  {{ shortName(f.name) }}
                </button>
              </div>
            </div>
            <label class="block">
              <span class="text-sm font-semibold text-black">{{ sim.mode === 'rutin' ? 'Investasi per bulan' : 'Nominal investasi' }} (Rp) <span class="text-red-500">*</span></span>
              <input v-model.number="sim.amount" type="number" min="10000" step="100000" class="mt-2 w-full rounded-input border-gray-300 text-sm text-black focus:border-primary-300 focus:ring-primary-300" />
              <span class="mt-2 flex flex-wrap gap-2">
                <button v-for="n in quickAmounts" :key="n" type="button" class="px-4 py-1 rounded-full bg-[#D5F7C9] text-[#318A14] text-sm hover:bg-green-200"
                  @click="sim.amount = n">{{ formatShort(n) }}</button>
              </span>
            </label>
            <label class="block">
              <span class="text-sm font-semibold text-black">Jangka waktu: {{ sim.years }} tahun</span>
              <input v-model.number="sim.years" type="range" min="1" max="20" class="mt-3 w-full accent-primary-500" />
            </label>
          </div>
          <div class="lg:col-span-4 p-8 lg:p-10 bg-surface-result flex flex-col justify-center">
            <p class="text-sm text-ink">Total modal</p>
            <p class="text-2xl font-bold text-black mb-5">{{ formatRp(simResult.principal) }}</p>
            <p class="text-sm text-ink">Nilai Investasi di Masa Depan</p>
            <p class="text-3xl lg:text-4xl font-bold text-primary-500 mb-2">{{ formatRp(simResult.final) }}</p>
            <p class="text-sm font-semibold text-up mb-6">+ {{ formatRp(simResult.profit) }} potensi keuntungan</p>
            <NuxtLink to="/register" class="btn-primary w-full">Mulai Investasi</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= AWARDS ================= -->
    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center mb-10 lg:mb-12">
          <h2 class="eyebrow">Our Achievement</h2>
          <p class="h-section mt-2.5">Awards</p>
        </div>
        <div class="flex items-center gap-4 lg:gap-10">
          <button class="shrink-0 w-12 h-12 rounded-full bg-primary-500 hover:bg-primary-600 text-white grid place-items-center" aria-label="Award sebelumnya" @click="award = (award + awards.length - 1) % awards.length">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m6-6l-6 6 6 6" /></svg>
          </button>
          <div class="flex-1 grid md:grid-cols-12 gap-6 lg:gap-10 items-center">
            <img :src="awards[award].image" :alt="awards[award].title" class="md:col-span-5 w-full aspect-[4/3] object-cover rounded" />
            <div class="md:col-span-7">
              <h3 class="text-xl lg:text-3xl font-semibold uppercase text-black mb-4">{{ awards[award].title }}</h3>
              <p class="leading-relaxed tracking-brand text-ink text-justify">{{ awards[award].text }}</p>
            </div>
          </div>
          <button class="shrink-0 w-12 h-12 rounded-full bg-primary-500 hover:bg-primary-600 text-white grid place-items-center" aria-label="Award berikutnya" @click="award = (award + 1) % awards.length">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14m-6-6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>

    <!-- ================= MITRA PENJUALAN ================= -->
    <section class="pb-16 lg:pb-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="text-center mb-8">
          <h2 class="eyebrow">Our Partners</h2>
          <p class="h-section mt-2.5">Mitra Penjualan Kami</p>
        </div>
        <div class="flex items-center justify-around gap-8 mb-10">
          <a v-for="p in partners" :key="p.name" :href="p.url" target="_blank" rel="noopener" :title="p.name">
            <img :src="p.logo" :alt="p.name" class="h-10 lg:h-12 w-auto grayscale hover:grayscale-0 transition" />
          </a>
        </div>
        <div class="relative rounded-card overflow-hidden">
          <img src="/images/lif/banner/sfast.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
          <div class="relative p-8 lg:p-16 text-white max-w-xl">
            <p class="text-sm tracking-brand mb-2">MITRA PENJUALAN (Agen Penjual Efek Reksa Dana)</p>
            <p class="text-2xl lg:text-4xl tracking-brand mb-4">Smart App Untuk Investasi (SFAST)</p>
            <p class="text-sm tracking-brand mb-6">Beli produk Reksa Dana LiF di Aplikasi SFAST</p>
            <a href="https://www.sfsekuritas.co.id/" target="_blank" rel="noopener"
              class="inline-flex items-center h-11 px-12 rounded-btn bg-white text-primary-500 text-sm font-semibold hover:bg-surface-soft">Investasi Sekarang</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= VIDEO ================= -->
    <section class="bg-black">
      <div class="max-w-container mx-auto aspect-video">
        <iframe :src="`https://www.youtube.com/embed/${LIF.youtubeId}`" title="PT LiF Manajemen Investasi" loading="lazy"
          class="w-full h-full" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
    </section>

    <!-- ================= BLOG ================= -->
    <section v-if="articles.length" class="pt-16 lg:pt-20">
      <div class="text-center mb-10 px-4">
        <h2 class="eyebrow">Blog</h2>
        <p class="h-section mt-2.5">Artikel Investasi</p>
      </div>
      <div class="relative h-[460px] lg:h-[600px] overflow-hidden">
        <NuxtLink v-for="(a, i) in articles" :key="a.id" :to="`/artikel/${a.slug}`"
          class="absolute inset-0 transition-opacity duration-700" :class="i === post ? 'opacity-100 z-10' : 'opacity-0 z-0'">
          <img v-if="a.image_url" :src="a.image_url" :alt="a.title" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-hero-tint"></div>
          <div class="relative h-full max-w-container mx-auto px-6 lg:px-16 flex flex-col justify-center text-white">
            <p v-if="a.category" class="text-sm font-bold uppercase tracking-brand text-accent-500 mb-3">{{ a.category }}</p>
            <h3 class="text-3xl lg:text-5xl font-bold leading-normal max-w-3xl mb-4">{{ a.title }}</h3>
            <span class="inline-flex items-center gap-2 text-sm font-bold uppercase">
              Baca Artikel
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" /><path stroke-linecap="round" stroke-linejoin="round" d="M11 9l3 3-3 3" /></svg>
            </span>
          </div>
        </NuxtLink>
        <div class="absolute bottom-8 left-6 lg:left-16 z-20 flex gap-2">
          <button v-for="(a, i) in articles" :key="a.id" class="w-3 h-3 rounded-full transition-colors"
            :class="i === post ? 'bg-white' : 'bg-white/50'" :aria-label="`Artikel ${i + 1}`" @click="post = i" />
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'PT LiF Manajemen Investasi — Investasi Reksa Dana Online' })

interface Article {
  id: number | string
  title: string
  slug: string
  category: string | null
  excerpt: string | null
  image_url: string | null
  published_at: string | null
}

const { get } = useApi()
const { funds, load } = useLifFunds()
const articles = ref<Article[]>([])

await load()

try {
  const res = await get<{ data: Article[] }>('/articles', { per_page: 5 })
  articles.value = res?.data ?? []
} catch { articles.value = [] }

const navDate = computed(() => {
  const d = funds.value[0]?.nav_date
  return d ? new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : ''
})

const shortName = (name: string) => name.replace(/^LiF\s+/i, '')
const formatNab = (n: number) => n.toLocaleString('id-ID', { minimumFractionDigits: 4, maximumFractionDigits: 4 })
const formatRp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID')
const formatShort = (n: number) => (n >= 1_000_000 ? `${n / 1_000_000} Jt` : `${n / 1_000} Rb`)

// ---------- Carousel hero & blog ----------
const slides = [
  { key: 'brand' },
  { key: 'senior', image: '/images/lif/hero/lowongan-senior-sales.jpg', alt: 'Lowongan Kerja Senior Sales', href: `mailto:${LIF.email}` },
  { key: 'junior', image: '/images/lif/hero/lowongan-junior-sales.jpg', alt: 'Lowongan Kerja Junior Sales', href: `mailto:${LIF.email}` },
]
const slide = ref(0)
const post = ref(0)
const go = (step: number) => { slide.value = (slide.value + step + slides.length) % slides.length }
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  // Interval 5 detik seperti carousel situs LiF
  timer = setInterval(() => {
    go(1)
    if (articles.value.length) post.value = (post.value + 1) % articles.value.length
  }, 5000)
})
onBeforeUnmount(() => clearInterval(timer))

// ---------- Simulasi ----------
const simModes = [{ key: 'sekali', label: 'Sekali' }, { key: 'rutin', label: 'Rutin' }] as const
const quickAmounts = [100_000, 500_000, 1_000_000, 5_000_000, 10_000_000]
const sim = reactive<{ mode: 'sekali' | 'rutin'; fundId: number | null; amount: number; years: number }>({
  mode: 'sekali', fundId: null, amount: 10_000_000, years: 5,
})
watch(funds, (list) => { if (!sim.fundId && list.length) sim.fundId = list[0].id }, { immediate: true })

const simResult = computed(() => {
  const f = funds.value.find((x) => x.id === sim.fundId)
  const r = (f?.performance_1yr ?? 6) / 100
  const amount = Math.max(0, sim.amount || 0)
  if (sim.mode === 'sekali') {
    const final = amount * Math.pow(1 + r, sim.years)
    return { principal: amount, final, profit: final - amount }
  }
  const months = sim.years * 12
  const rm = Math.pow(1 + r, 1 / 12) - 1
  const final = rm > 0 ? amount * ((Math.pow(1 + rm, months) - 1) / rm) * (1 + rm) : amount * months
  return { principal: amount * months, final, profit: final - amount * months }
})

// ---------- Konten statis (copy asli lif-investasi.co.id) ----------
const values = [
  { title: 'Integritas', icon: '/images/lif/ikon/integritas.png', text: 'Kami berkomitmen pada kejujuran, keandalan, dan etika, dengan integritas tinggi untuk menjaga kepercayaan, memastikan transparansi, dan melindungi kepentingan Anda.' },
  { title: 'Profesional', icon: '/images/lif/ikon/profesional.png', text: 'Solusi investasi kami mengedepankan keahlian, profesionalisme, dan layanan unggul yang disesuaikan dengan kebutuhan Anda, dengan komitmen menjaga kepercayaan dan kenyamanan.' },
  { title: 'Keamanan & Kenyamanan', icon: '/images/lif/ikon/keamanan.png', text: 'Kami melindungi portofolio Anda dengan keamanan maksimal, serta menghadirkan layanan fleksibel, mudah, dan ramah untuk memastikan pengalaman investasi yang lancar dan nyaman.' },
]

const openSteps = [
  { tag: 'Akun', title: 'Daftar dengan Email', desc: 'Buat akun dan aktivasi lewat tautan yang dikirim ke email Anda.' },
  { tag: 'e-KTP', title: 'Foto e-KTP', desc: 'Data NIK, nama, dan alamat terbaca otomatis oleh AI untuk mengisi formulir.' },
  { tag: 'Verifikasi Wajah', title: 'Swafoto dengan e-KTP', desc: 'Wajah dicocokkan dengan foto KTP disertai pemeriksaan keaslian (liveness).' },
  { tag: 'Tanda Tangan', title: 'Tanda Tangan Digital', desc: 'Setujui dokumen secara digital. Setelah diverifikasi, siap berinvestasi.' },
]

const award = ref(0)
const awards = [
  { title: 'Best Mutual Fund Awards 2026', image: '/images/lif/awards/awards-3.jpg', text: 'Produk Reksa Dana LiF Theologia Fixed Income meraih penghargaan Best Mutual Fund Awards 2026 dalam kategori Pendapatan Tetap IDR untuk periode 3 tahun dan 5 tahun dengan aset kelolaan di atas Rp10 miliar hingga Rp100 miliar. Penghargaan ini diberikan oleh Investortrust bekerja sama dengan Infovesta sebagai bentuk apresiasi atas kinerja investasi yang konsisten dan terpercaya.' },
  { title: 'Best Mutual Fund Awards 2025', image: '/images/lif/awards/awards-2.jpg', text: 'PT LiF Manajemen Investasi meraih penghargaan Best Mutual Fund Awards 2025 untuk reksa dana LiF Theologia Fixed Income dalam kategori Pendapatan Tetap IDR. Penghargaan ini diberikan oleh InvestorTrust dan Infovesta atas kinerja unggul dalam mengelola dana dengan aset 10–100 miliar untuk periode 1, 3, dan 5 tahun.' },
  { title: 'Mutual Fund With A 5-Star Rating Award', image: '/images/lif/awards/awards-1.jpg', text: 'Produk Reksa Dana LiF Theologia Fixed Income (d/h Reksa Dana Corpus Theologia Fixed Income Fund) meraih penghargaan bergengsi Mutual Fund with Predicate 5 Star pada tahun 2019 dari Majalah Infobank dan Pasar Dana (Bina Investama Infonet), sebagai pengakuan atas kinerja dan kualitasnya yang unggul.' },
]

const partners = [
  { name: 'SFAST — SF Sekuritas', logo: '/images/lif/mitra/sfast.png', url: 'https://www.sfsekuritas.co.id/' },
  { name: 'Ajaib', logo: '/images/lif/mitra/ajaib.png', url: 'https://ajaib.co.id' },
]
</script>
