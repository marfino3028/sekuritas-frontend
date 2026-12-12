<template>
  <section class="kepala-halaman">
    <div class="isi">
      <h1 class="poster">{{ judul }}</h1>
      <p>{{ teks }}</p>
      <slot />
    </div>
    <HomeBungaBursa class="kelopak" :mekar="mekar" :halus="true" />
  </section>
</template>

<script setup lang="ts">
defineProps<{ judul: string; teks: string }>()
const mekar = ref(0.2)
onMounted(() => requestAnimationFrame(() => (mekar.value = 0.96)))
</script>

<style scoped>
.kepala-halaman { position: relative; overflow: hidden; background: #9bca41; color: #1c2150; padding: clamp(2rem, 4.5vw, 4rem) var(--tepi); min-height: clamp(15rem, 26vw, 23rem); display: flex; align-items: end;
  --k1: #252b61; --k2: #3a4485; --k3: #c9e58f; --k4: #e9f5d0; --k5: #fff; --k6: #e4e8f5; --k7: #252b61; --k8: #74a02a; }
.isi { position: relative; z-index: 1; max-width: min(100%, 44rem); }
h1 { font-size: clamp(3.5rem, 8.6vw, 8.5rem); line-height: 0.88; text-wrap: balance; }
p { margin-top: 1rem; font-size: 1.125rem; line-height: 1.5; max-width: 34rem; }
.kelopak { position: absolute; right: -4%; bottom: -24%; width: min(46vw, 640px); }
@media (max-width: 767px) { .kepala-halaman { padding-bottom: 46vw; } .kelopak { width: 92vw; right: 4%; bottom: -30vw; } }
</style>
