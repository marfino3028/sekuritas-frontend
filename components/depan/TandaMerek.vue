<template>
  <span class="tanda">
    <img v-if="bawaan" src="/logo-mark.png" alt="" width="256" height="256" />
    <span v-else class="inisial" aria-hidden="true">{{ namaTampil.charAt(0).toUpperCase() }}</span>
    <b>{{ namaTampil }}</b>
  </span>
</template>

<script setup lang="ts">
const { namaTampil, bawaan } = useMerekCoba()
</script>

<style scoped>
.tanda { display: inline-flex; align-items: center; gap: .5em; min-width: 0; }
.tanda img { width: 1.9em; height: 1.9em; object-fit: contain; flex: none; }
.inisial { width: 1.9em; height: 1.9em; flex: none; display: grid; place-items: center; border-radius: .45em; background: var(--merek); color: var(--merek-teks); font-weight: 700; }
.tanda b { font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.1em; letter-spacing: -.02em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
</style>
