<template>
  <div class="luar">
    <UiPenandaDemo />
    <div class="bidang">
      <HomeBungaBursa class="bunga-masuk" :mekar="mekar" :halus="true" />
      <header><NuxtLink to="/" aria-label="Lotus Andalan Sekuritas, ke beranda"><img src="/images/lotus/logo-white.svg" alt="Lotus Andalan Sekuritas" width="190" height="64" /></NuxtLink></header>
      <main><slot /></main>
      <footer>Lotus berizin dan diawasi Otoritas Jasa Keuangan. Demo ini dibuat HamzTech.</footer>
    </div>
  </div>
</template>

<script setup lang="ts">
const mekar = ref(0.1)
onMounted(() => requestAnimationFrame(() => (mekar.value = 0.9)))
</script>

<style scoped>
.luar { min-height: 100svh; display: flex; flex-direction: column; background: #252b61; color: #fff; }
.bidang { position: relative; flex: 1; overflow: hidden; display: flex; flex-direction: column; padding: 1rem var(--tepi) 1.5rem;
  --k1: #9bca41; --k2: #b9dd78; --k3: #3a4485; --k4: #5a649f; --k5: #fff; --k6: #dadeef; --k7: #9bca41; --k8: #3a4485; }
header img { height: 56px; width: auto; }
main { position: relative; z-index: 1; flex: 1; display: flex; align-items: center; justify-content: center; width: 100%; max-width: 30rem; padding-block: 1.5rem; color: #1c2150; }
main > :deep(*) { width: 100%; }
footer { position: relative; z-index: 1; font-size: 0.9375rem; color: #dadeef; max-width: 30rem; }
.bunga-masuk { position: absolute; right: -6%; bottom: -6%; width: min(60vw, 1000px, 120svh); }
@media (min-width: 1024px) { main { margin-left: clamp(0rem, 6vw, 7rem); } }
@media (max-width: 1023px) { main { margin-inline: auto; } .bunga-masuk { width: 120vw; right: -10vw; bottom: -12vw; opacity: 1; } footer { max-width: none; color: #fff; position: static; } .bunga-masuk { display: none; } }
</style>
