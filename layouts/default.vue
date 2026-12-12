<template>
  <div class="min-h-screen bg-surface-page flex font-sans">
    <!-- Sidebar (desktop) -->
    <aside class="hidden lg:flex flex-col w-64 fixed h-full z-30 bg-primary-900 overflow-hidden">

      <!-- Logo -->
      <div class="relative flex items-center px-6 py-6 border-b border-white/10">
        <NuxtLink to="/dashboard"><img src="/logo-white.png" :alt="BRAND.name" class="h-10 w-auto" /></NuxtLink>
      </div>

      <!-- Nav links -->
      <nav class="relative flex-1 px-3 py-6 space-y-1.5">
        <NuxtLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
          :class="isActive(item.to)
            ? 'text-white bg-primary-600 font-bold'
            : 'text-white hover:text-white hover:bg-white/10'"
        >
          <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- User info at bottom -->
      <div class="relative px-4 py-4 border-t border-white/10">
        <div class="flex items-center gap-3 px-2 py-2 rounded-xl ">
          <div class="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-primary-700 bg-white flex-shrink-0 shadow-soft">
            {{ userInitial }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-white truncate">{{ authStore.user?.name || 'Pengguna' }}</p>
            <p class="text-xs truncate text-white">{{ authStore.user?.phone }}</p>
          </div>
          <button type="button" class="min-h-[44px] px-2 text-sm font-semibold text-white underline underline-offset-4 hover:text-accent-300" @click="handleLogout">Keluar</button>
        </div>
      </div>
    </aside>

    <!-- Main content area -->
    <div class="flex-1 min-w-0 lg:ml-64 flex flex-col min-h-screen">
      <!-- Top bar -->
      <header class="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-card">
        <div class="flex items-center justify-between px-4 lg:px-6 h-16">
          <!-- Mobile hamburger -->
          <button
            @click="mobileMenuOpen = true"
            aria-label="Buka menu" class="lg:hidden p-3 -ml-2 rounded-xl text-primary-600 hover:bg-primary-50 transition-colors"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <!-- Page title -->
          <div class="lg:block">
            <p class="text-lg font-display font-extrabold text-slate-900">{{ pageTitle }}</p>
          </div>

          <!-- Right side actions -->
          <div class="flex items-center gap-2">
            <p class="hidden sm:block rounded-[8px] bg-accent-100 px-3 py-1.5 text-xs font-semibold text-primary-900">Aplikasi demo, data fiktif</p>

            <div class="hidden lg:flex items-center gap-2 pl-2 border-l border-slate-100">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold bg-brand-gradient shadow-soft">
                {{ userInitial }}
              </div>
              <span class="text-sm font-medium text-slate-700">{{ authStore.user?.name || 'Pengguna' }}</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 pb-20 lg:pb-6">
        <slot />
      </main>
    </div>

    <!-- Mobile nav drawer overlay -->
    <div
      v-if="mobileMenuOpen"
      class="fixed inset-0 z-40 lg:hidden"
      @click="mobileMenuOpen = false"
    >
      <div class="absolute inset-0 bg-primary-900/60 "></div>
      <aside class="absolute left-0 top-0 h-full w-72 flex flex-col bg-primary-900 overflow-hidden">
        <div class="relative flex items-center justify-between px-5 py-5 border-b border-white/10">
          <img src="/logo-white.png" :alt="BRAND.name" class="h-9 w-auto" />
          <button @click.stop="mobileMenuOpen = false"
                  aria-label="Tutup menu" class="p-3 rounded-xl text-white hover:text-white hover:bg-white/10 transition-colors">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <nav class="relative flex-1 px-3 py-5 space-y-1.5">
          <NuxtLink
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            @click="mobileMenuOpen = false"
            class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all"
            :class="isActive(item.to) ? 'text-white bg-primary-600 font-bold' : 'text-white hover:text-white hover:bg-white/10'"
          >
            <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
            {{ item.label }}
          </NuxtLink>
        </nav>
        <div class="relative px-4 py-4 border-t border-white/10">
          <button
            @click="handleLogout"
            class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white hover:text-white hover:bg-white/10 transition-all"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Keluar
          </button>
        </div>
      </aside>
    </div>

    <!-- Bottom navigation (mobile) -->
    <nav class="fixed bottom-0 left-0 right-0 z-20 lg:hidden bg-white border-t border-slate-100 shadow-card-hover">
      <div class="flex px-2 pt-2 pb-2">
        <NuxtLink
          v-for="item in bottomNavItems"
          :key="item.to"
          :to="item.to"
          class="flex-1 flex flex-col items-center gap-1 py-1.5 px-1 text-xs rounded-xl transition-all"
          :class="isActive(item.to) ? 'text-primary-700 bg-primary-50 font-semibold' : 'text-slate-500'"
        >
          <component :is="item.icon" class="w-6 h-6" />
          <span class="truncate">{{ item.label }}</span>
        </NuxtLink>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import { defineComponent, h } from 'vue'

const authStore = useAuthStore()
const route = useRoute()
const mobileMenuOpen = ref(false)

const userInitial = computed(() => {
  const name = authStore.user?.name || 'U'
  return name.charAt(0).toUpperCase()
})

const pageTitle = computed(() => {
  const titles: Record<string, string> = {
    '/dashboard': 'Beranda',
    '/portofolio': 'Portofolio',
    '/produk': 'Reksa Dana',
    '/transaksi': 'Transaksi',
    '/profil': 'Profil',
    '/kyc': 'Verifikasi Akun',
    '/transaksi/subscribe': 'Beli atau Jual',
    '/pembukaan-rekening/ekyc': 'Pembukaan Rekening',
    '/pembukaan-rekening/data': 'Lengkapi Data',
  }
  return titles[route.path] || 'HamzTech Reksa Dana'
})

const isActive = (path: string) => {
  if (path === '/dashboard') return route.path === '/dashboard'
  return route.path.startsWith(path)
}

const IconHome = defineComponent({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' })
  ])
})
const IconChart = defineComponent({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' })
  ])
})
const IconSearch = defineComponent({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' })
  ])
})
const IconList = defineComponent({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2' })
  ])
})
const IconUser = defineComponent({
  render: () => h('svg', { fill: 'none', stroke: 'currentColor', viewBox: '0 0 24 24' }, [
    h('path', { 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-width': '2', d: 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' })
  ])
})

const navItems = [
  { to: '/dashboard', label: 'Beranda', icon: IconHome },
  { to: '/portofolio', label: 'Portofolio', icon: IconChart },
  { to: '/produk', label: 'Reksa Dana', icon: IconSearch },
  { to: '/transaksi', label: 'Transaksi', icon: IconList },
  { to: '/profil', label: 'Profil', icon: IconUser },
]

const bottomNavItems = [
  { to: '/dashboard', label: 'Beranda', icon: IconHome },
  { to: '/portofolio', label: 'Portofolio', icon: IconChart },
  { to: '/produk', label: 'Reksa Dana', icon: IconSearch },
  { to: '/transaksi', label: 'Transaksi', icon: IconList },
  { to: '/profil', label: 'Profil', icon: IconUser },
]

const handleLogout = () => {
  authStore.logout()
  mobileMenuOpen.value = false
}
</script>
