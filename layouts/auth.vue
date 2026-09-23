<template>
  <div class="min-h-screen flex bg-white font-sans">
    <div class="flex-1 flex flex-col">
      <header class="py-6 px-6 sm:px-10 flex-shrink-0">
        <NuxtLink to="/" class="inline-flex">
          <img src="/logo.png" alt="PT LiF Manajemen Investasi" class="h-12 w-auto" />
        </NuxtLink>
      </header>

      <main class="flex-1 flex items-center justify-center px-4 sm:px-10 lg:px-16 py-8">
        <div class="w-full max-w-md">
          <slot />
        </div>
      </main>

      <footer class="py-6 px-6 sm:px-10 lg:px-16 flex-shrink-0 text-xs text-ink">
        <p>Berizin dan diawasi oleh <span class="font-semibold text-primary-500">Otoritas Jasa Keuangan (OJK)</span></p>
        <p class="mt-1">&copy; {{ new Date().getFullYear() }} PT LiF Manajemen Investasi. All Rights Reserved.</p>
      </footer>
    </div>

    <!-- Foto + overlay biru LiF (pola slide blog situs LiF) -->
    <aside class="hidden lg:flex relative w-[45%] overflow-hidden">
      <img src="/images/lif/banner/about-us.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-hero-tint"></div>
      <div class="relative mt-auto p-14 text-white">
        <p class="text-sm font-bold uppercase tracking-brand text-accent-500 mb-3">PT LiF Manajemen Investasi</p>
        <p class="text-4xl font-bold leading-tight tracking-brand mb-4">Invest for Your Future LiFe</p>
        <p class="text-white/85 leading-relaxed max-w-md">
          Buka rekening reksa dana online dengan e-KTP, verifikasi wajah otomatis, dan tanda tangan digital.
        </p>
      </div>
    </aside>
  </div>
</template>
