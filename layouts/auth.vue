<template>
  <div class="min-h-screen flex bg-white font-sans">
    <div class="flex-1 min-w-0 flex flex-col">
      <p class="bg-[#FFB000] px-[var(--tepi)] py-2 text-sm font-semibold text-primary-900">Situs demo buatan HamzTech. Nama, produk, dan angka fiktif. Isian dan foto tersimpan di server demo.</p>
      <header class="pt-6 px-[var(--tepi)]">
        <NuxtLink to="/" class="inline-flex"><img src="/logo.png" :alt="BRAND.name" class="h-12 w-auto" /></NuxtLink>
      </header>
      <main class="flex-1 flex items-center justify-center px-[var(--tepi)] py-10">
        <div class="w-full max-w-md"><slot /></div>
      </main>
      <footer class="py-6 px-[var(--tepi)] text-sm text-ink">&copy; {{ new Date().getFullYear() }} {{ BRAND.legalName }}</footer>
    </div>

    <aside class="hidden lg:flex relative w-[46%] overflow-hidden bg-[#1169F0] text-white flex-col" :style="gaya">
      <p class="px-12 pt-14 font-display font-black text-6xl xl:text-7xl leading-[.95] tracking-[-.045em]">Nilai, hasil, dan unit di satu layar</p>
      <div class="relative flex-1 mt-12 text-[19px]" aria-hidden="true"><DepanLayarPortofolio class="absolute left-12 top-0" /></div>
    </aside>
  </div>
</template>

<script setup lang="ts">
const { gaya, muat } = useMerekCoba()
onMounted(muat)
</script>
