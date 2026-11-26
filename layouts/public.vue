<template>
  <div class="min-h-screen bg-white flex flex-col font-sans text-[#4D4D4D]">
    <!-- Penanda demo: situs ini prototipe untuk Lotus Andalan Sekuritas, bukan situs resmi -->
    <div class="bg-primary-900 text-white text-[11px] sm:text-xs text-center px-4 py-1.5">
      Demo pembukaan rekening online untuk PT Lotus Andalan Sekuritas oleh HamzTech — bukan situs resmi. Situs resmi:
      <a href="https://lotussekuritas.com" target="_blank" rel="noopener" class="underline underline-offset-2 font-semibold">lotussekuritas.com</a>
    </div>

    <header class="sticky top-0 z-40 bg-white shadow-[0_2px_16px_rgba(37,43,97,0.06)]">
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6 h-[72px] lg:h-[96px] flex items-center justify-between gap-6">
        <NuxtLink to="/" class="flex items-center shrink-0" aria-label="Lotus Andalan Sekuritas">
          <img src="/logo.png" alt="Lotus Andalan Sekuritas" class="h-10 lg:h-[54px] w-auto object-contain" />
        </NuxtLink>

        <nav class="hidden lg:flex items-center gap-6 text-[15px] text-[#1A1A1A]">
          <NuxtLink to="/" aria-label="Beranda" class="hover:text-accent-600 transition-colors" :class="route.path === '/' ? 'text-primary-800' : ''">
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 11.5h3V21h5.5v-6h3v6H19v-9.5h3L12 3z"/></svg>
          </NuxtLink>
          <NuxtLink v-for="item in navItems" :key="item.label" :to="item.to" class="hover:text-accent-600 transition-colors" :class="isActive(item.to) ? 'text-accent-600 font-semibold' : ''">
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3">
          <template v-if="authStore.token">
            <NuxtLink to="/dashboard" class="px-5 py-2.5 rounded-full bg-primary-800 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">Portal Nasabah</NuxtLink>
          </template>
          <template v-else>
            <NuxtLink to="/login" class="hidden sm:inline-flex px-5 py-2.5 rounded-full bg-primary-800 text-white text-sm font-semibold hover:bg-primary-700 transition-colors">User Login</NuxtLink>
            <NuxtLink to="/register" class="px-5 py-2.5 rounded-full bg-accent-500 text-white text-sm font-semibold hover:bg-accent-600 transition-colors">Open Account</NuxtLink>
          </template>
          <button class="lg:hidden p-2 -mr-2 text-primary-800" :aria-expanded="open" aria-label="Menu" @click="open = !open">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" :d="open ? 'M6 6l12 12M18 6 6 18' : 'M4 7h16M4 12h16M4 17h16'"/></svg>
          </button>
        </div>
      </div>
      <nav v-if="open" class="lg:hidden border-t border-slate-100 px-4 py-2 flex flex-col">
        <NuxtLink v-for="item in [{ to: '/', label: 'Home' }, ...navItems]" :key="item.label" :to="item.to" class="py-3 border-b border-slate-100 text-[15px] text-[#1A1A1A]" @click="open = false">{{ item.label }}</NuxtLink>
        <NuxtLink v-if="!authStore.token" to="/login" class="py-3 text-[15px] font-semibold text-primary-800" @click="open = false">User Login</NuxtLink>
      </nav>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <footer class="bg-[#F5F7FB] mt-20">
      <div class="max-w-[1200px] mx-auto px-4 sm:px-6 pt-12">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <img src="/logo.png" alt="Lotus Andalan Sekuritas" class="h-12 w-auto self-start" />
          <a href="tel:+622123951010" class="flex items-center gap-3 text-primary-800 font-bold text-lg">
            <span class="w-12 h-12 rounded-full bg-white grid place-items-center shadow-sm">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 13v-1a8 8 0 0116 0v1M4 13a2 2 0 012-2h1v6H6a2 2 0 01-2-2v-2zm16 0a2 2 0 00-2-2h-1v6h1a2 2 0 002-2v-2z"/></svg>
            </span>
            +6221 2395 1010
          </a>
        </div>
        <div class="grid gap-10 md:grid-cols-12 py-10 text-[15px]">
          <div class="md:col-span-4 leading-relaxed">
            <p>The City Tower Lantai 7. Jl. MH. Thamrin No. 81. Jakarta Pusat 10310</p>
            <p>+6221 2395 1000</p>
            <p class="mt-4">Customer Service</p>
            <p>cs@lotussekuritas.com</p>
          </div>
          <ul class="md:col-span-3 space-y-4 font-semibold text-primary-900">
            <li><NuxtLink to="/artikel" class="hover:text-accent-600">FAQ</NuxtLink></li>
            <li><NuxtLink to="/promo" class="hover:text-accent-600">Pengumuman</NuxtLink></li>
            <li><a href="#" class="hover:text-accent-600">Term and Condition</a></li>
            <li><a href="#" class="hover:text-accent-600">Contact</a></li>
          </ul>
          <div class="md:col-span-5">
            <p class="font-semibold text-primary-900 mb-4">Berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK)</p>
            <div class="flex flex-wrap gap-2 text-[11px] font-bold">
              <span v-for="o in ['IDX', 'KSEI', 'KPEI / IDClear', 'SIPF', 'LAPS SJK']" :key="o" class="px-3 py-2 rounded-lg bg-white border border-slate-200 text-primary-800">{{ o }}</span>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-x-8 gap-y-4 pb-8 text-sm">
          <span v-for="s in socials" :key="s.label" class="flex items-center gap-2.5">
            <span class="w-10 h-10 rounded-full bg-primary-800 text-white grid place-items-center text-xs font-bold">{{ s.icon }}</span>{{ s.label }}
          </span>
        </div>
        <p class="text-center text-xs text-slate-500 border-t border-slate-200 py-6">
          ©{{ new Date().getFullYear() }} PT LOTUS ANDALAN SEKURITAS · Demo oleh HamzTech
        </p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const authStore = useAuthStore()
const route = useRoute()
const open = ref(false)

// Menu mengikuti lotussekuritas.com; halaman demo yang tersedia dipetakan ke masing-masing menu
const navItems = [
  { to: '/#tentang', label: 'Tentang Kami' },
  { to: '/produk', label: 'Layanan' },
  { to: '/artikel', label: 'Research' },
  { to: '/promo', label: 'Aktivitas' },
  { to: '/bandingkan', label: 'Edukasi' },
  { to: '/#platform', label: 'Download' },
]
const socials = [
  { icon: 'IG', label: '@lotus_sekuritas' },
  { icon: 'f', label: 'Lotus Andalan Sekuritas' },
  { icon: 'X', label: '@lotus_sekuritas' },
  { icon: 'YT', label: 'Lotus Andalan Sekuritas' },
  { icon: 'in', label: 'Lotus Andalan Sekuritas' },
]
const isActive = (path: string) => !path.includes('#') && route.path.startsWith(path)
</script>
