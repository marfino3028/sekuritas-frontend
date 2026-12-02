<template>
  <div class="min-h-screen bg-surface-page flex flex-col font-sans text-ink">
    <!-- Header: baris kontak + navigasi putih -->
    <header class="sticky top-0 z-40 bg-white shadow-strip">
      <div class="hidden lg:block border-b border-primary-500">
        <div class="max-w-container mx-auto px-6 h-12 flex items-center justify-between text-sm text-ink-strong">
          <p class="text-xs font-semibold text-accent-600">Demo produk HamzTech · nama, produk, dan angka di situs ini fiktif</p>
          <div class="flex items-center gap-8">
            <span class="flex items-center gap-2">
              <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 110 20 10 10 0 010-20zm1 5h-2v6l5 3 1-1.7-4-2.3V7z" /></svg>
              {{ BRAND.hours }}
            </span>
            <a :href="`mailto:${BRAND.email}`" class="flex items-center gap-2 hover:text-primary-500">
              <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 7.2L4.4 7H4v.9l8 5.5 8-5.5V7h-.4L12 12.2z" /></svg>
              {{ BRAND.email }}
            </a>
            <a :href="BRAND.phoneTel" class="flex items-center gap-2 hover:text-primary-500">
              <svg class="w-4 h-4 text-primary-500" fill="currentColor" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1l-2.2 2.23z" /></svg>
              {{ BRAND.phone }}
            </a>
          </div>
        </div>
      </div>

      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6 h-[76px] lg:h-[88px] flex items-center justify-between gap-6">
        <NuxtLink to="/" class="flex items-center shrink-0">
          <img src="/logo.png" :alt="BRAND.name" class="h-11 lg:h-12 w-auto object-contain" />
        </NuxtLink>

        <nav class="hidden lg:flex items-center gap-1 xl:gap-2">
          <template v-for="item in navItems" :key="item.to">
            <!-- Produk: dropdown per kategori -->
            <div v-if="item.dropdown" class="relative group">
              <NuxtLink :to="item.to" class="flex items-center gap-1 px-3 py-2 text-base font-medium transition-colors"
                :class="isActive(item.to) ? 'text-primary-500 font-bold' : 'text-ink-nav hover:text-accent-500'">
                {{ item.label }}
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 9l6 6 6-6" /></svg>
              </NuxtLink>
              <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 top-full pt-3">
                <div class="bg-black/90 rounded-card p-6 grid grid-cols-3 gap-8 w-[680px] shadow-card-hover">
                  <div v-for="g in fundGroups" :key="g.label">
                    <p class="text-white font-semibold mb-3">{{ g.label }}</p>
                    <NuxtLink v-for="f in g.funds" :key="f.id" :to="`/produk/${f.id}`"
                      class="block text-sm font-light uppercase text-gray-300 hover:text-accent-500 py-1">{{ f.name }}</NuxtLink>
                  </div>
                  <p v-if="!fundGroups.length" class="col-span-3 text-sm text-gray-300">Memuat produk…</p>
                </div>
              </div>
            </div>
            <NuxtLink v-else :to="item.to" class="px-3 py-2 text-base font-medium transition-colors"
              :class="isActive(item.to) ? 'text-primary-500 font-bold' : 'text-ink-nav hover:text-accent-500'">
              {{ item.label }}
            </NuxtLink>
          </template>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3">
          <template v-if="authStore.token">
            <NuxtLink to="/dashboard" class="btn-cta">Portal Investor</NuxtLink>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="hidden sm:inline-flex px-3 py-2 text-base font-medium text-ink-nav hover:text-accent-500 transition-colors">
              Masuk
            </NuxtLink>
            <NuxtLink to="/register" class="btn-cta">Buka Rekening</NuxtLink>
          </template>
        </div>
      </div>

      <!-- Menu mobile -->
      <nav class="lg:hidden flex items-center gap-1.5 px-4 pb-3 overflow-x-auto">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex-shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors"
          :class="isActive(item.to) ? 'text-white bg-primary-500' : 'text-ink-nav bg-surface-soft border border-gray-200'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer navy -->
    <footer class="bg-footer text-white">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <div class="py-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 border-b border-gray-500/60 text-center">
          <p class="tracking-brand">Hitung Dana Anda Saat Ini Dengan Simulasi Investasi</p>
          <NuxtLink to="/#simulasi" class="inline-flex items-center gap-2 h-11 px-12 rounded-btn bg-white text-black text-sm font-semibold tracking-brand hover:bg-surface-soft">
            GO
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M8 7h9v9" /></svg>
          </NuxtLink>
        </div>

        <div class="py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div class="lg:col-span-2">
            <img src="/logo-white.png" :alt="BRAND.name" class="h-14 w-auto" />
          </div>
          <div class="lg:col-span-2">
            <h4 class="text-lg font-bold mb-4">Quick Link</h4>
            <ul class="space-y-2.5 text-sm font-light">
              <li v-for="l in quickLinks" :key="l.to"><NuxtLink :to="l.to" class="hover:text-accent-500 transition-colors">{{ l.label }}</NuxtLink></li>
            </ul>
          </div>
          <div class="lg:col-span-2">
            <h4 class="text-lg font-bold mb-4">Product &amp; Services</h4>
            <ul class="space-y-2.5 text-sm font-light">
              <li v-for="f in funds" :key="f.id"><NuxtLink :to="`/produk/${f.id}`" class="hover:text-accent-500 transition-colors">{{ shortName(f.name) }}</NuxtLink></li>
            </ul>
          </div>
          <div class="lg:col-span-2">
            <h4 class="text-lg font-bold mb-4">Layanan Online</h4>
            <ul class="space-y-2.5 text-sm font-light">
              <li><NuxtLink to="/register" class="hover:text-accent-500 transition-colors">Buka Rekening</NuxtLink></li>
              <li><NuxtLink to="/login" class="hover:text-accent-500 transition-colors">Portal Investor</NuxtLink></li>
              <li><NuxtLink to="/bandingkan" class="hover:text-accent-500 transition-colors">Bandingkan Produk</NuxtLink></li>
              <li><NuxtLink to="/promo" class="hover:text-accent-500 transition-colors">Promo &amp; Event</NuxtLink></li>
              <li><NuxtLink to="/hubungi-kami" class="hover:text-accent-500 transition-colors">Pengaduan Nasabah</NuxtLink></li>
            </ul>
          </div>
          <div class="lg:col-span-4">
            <h4 class="text-lg font-bold mb-4">{{ BRAND.legalName }}</h4>
            <p class="text-sm font-light leading-relaxed mb-4">{{ BRAND.address }}</p>
            <ul class="space-y-2 text-sm font-light">
              <li><a :href="BRAND.phoneTel" class="hover:text-accent-500">{{ BRAND.phone }}</a></li>
              <li><a :href="`mailto:${BRAND.email}`" class="hover:text-accent-500">{{ BRAND.email }}</a></li>
              <li><a :href="BRAND.website" target="_blank" rel="noopener" class="hover:text-accent-500">{{ BRAND.emailMarketing }}</a></li>
            </ul>
          </div>
        </div>
        <p class="pb-8 text-xs font-light text-gray-300 leading-relaxed">
          {{ BRAND.ojkStatement }} Pada produk nyata: investasi melalui reksa dana mengandung risiko, calon investor wajib membaca
          prospektus, dan kinerja masa lalu tidak mencerminkan kinerja di masa mendatang.
        </p>
      </div>
      <div class="bg-black">
        <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm font-bold">&copy; {{ new Date().getFullYear() }} {{ BRAND.legalName }}. All Rights Reserved.</p>
          <a :href="BRAND.website" target="_blank" rel="noopener" class="text-sm text-gray-300 hover:text-white">Dibuat oleh HamzTech · hamztech.my.id</a>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const route = useRoute()
const { funds, load } = useFunds()
onMounted(load)

const navItems = [
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/produk', label: 'Produk', dropdown: true },
  { to: '/bandingkan', label: 'Bandingkan' },
  { to: '/#simulasi', label: 'Simulasi Investasi' },
  { to: '/artikel', label: 'Blog' },
  { to: '/hubungi-kami', label: 'Hubungi Kami' },
]

const quickLinks = [
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/produk', label: 'Reksa Dana' },
  { to: '/#simulasi', label: 'Simulasi Investasi' },
  { to: '/artikel', label: 'Blog' },
  { to: '/hubungi-kami', label: 'Hubungi Kami' },
]




// Kelompok mega-menu Produk
const fundGroups = computed(() => {
  const groups = [
    { label: 'Reksa Dana Pendapatan Tetap', type: 'fixed_income' },
    { label: 'Reksa Dana Campuran', type: 'balanced' },
    { label: 'Reksa Dana Pasar Uang', type: 'money_market' },
  ]
  return groups
    .map((g) => ({ label: g.label, funds: funds.value.filter((f) => f.fund_type === g.type) }))
    .filter((g) => g.funds.length)
})

const shortName = (name: string) => name.replace(/^HamzTech\s+/i, '')

const isActive = (path: string) => !path.includes('#') && route.path.startsWith(path)
</script>
