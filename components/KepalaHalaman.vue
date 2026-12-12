<template>
  <header class="kepala">
    <div class="wadah dalam" :class="{ 'ada-gambar': gambar }">
      <div>
        <h1>{{ judul }}</h1>
        <p v-if="keterangan" class="isi">{{ keterangan }}</p>
        <slot />
      </div>
      <img v-if="gambar" :src="gambar" :alt="alt" width="900" height="900" />
    </div>
  </header>
</template>

<script setup lang="ts">
defineProps<{ judul: string; keterangan?: string; gambar?: string; alt?: string }>()
</script>

<style scoped>
.kepala { background: var(--langit); overflow: hidden; }
.dalam { padding-block: clamp(40px, 6vw, 88px); }
h1 { font-weight: 500; font-size: clamp(42px, 6vw, 92px); line-height: 1; letter-spacing: -0.03em; }
.isi { margin-top: 20px; max-width: 56ch; font-size: clamp(17px, 1.4vw, 20px); }
.ada-gambar { display: grid; grid-template-columns: 1fr clamp(220px, 34vw, 520px); align-items: center; gap: 40px; }
.ada-gambar img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: 50%; margin-block: calc(clamp(40px, 6vw, 88px) * -0.4) calc(clamp(40px, 6vw, 88px) * -1.6); }
@media (max-width: 700px) {
  .ada-gambar { grid-template-columns: 1fr; }
  .ada-gambar img { width: 74vw; justify-self: end; margin: 0 -12vw -18vw 0; }
}
</style>
