<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="ikon"><path :d="JALUR[nama]" /></svg>
</template>

<script setup lang="ts">
const JALUR = {
  beli: 'M4 17l5-5 4 4 7-8m0 0h-5m5 0v5M4 21h16',
  portofolio: 'M12 3v9h9a9 9 0 11-9-9zM16 3.8A9 9 0 0120.2 8H16V3.8z',
  transaksi: 'M7 4v15m0 0l-3-3m3 3l3-3M17 20V5m0 0l-3 3m3-3l3 3',
  profil: 'M16 8a4 4 0 11-8 0 4 4 0 018 0zM4 21a8 8 0 0116 0',
  unggah: 'M12 16V4m0 0L7 9m5-5l5 5M4 15v5h16v-5',
  kamera: 'M4 8h3l2-3h6l2 3h3v11H4V8zm8 8a3.2 3.2 0 100-6.400 3.200 3.200 0 000 6.400z',
  surat: 'M3 6h18v12H3V6zm0 1l9 6 9-6',
  ponsel: 'M7 3h10v18H7V3zm4 15h2',
  kunci: 'M6 11h12v10H6V11zm2 0V8a4 4 0 018 0v3',
  bank: 'M3 9l9-5 9 5H3zm2 3v6m5-6v6m4-6v6m5-6v6M3 21h18',
  obrolan: 'M4 5h16v11H10l-5 4v-4H4V5z',
  dokumen: 'M6 3h8l4 4v14H6V3zm3 9h6m-6 4h6',
  tanya: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.500 9.500a2.500 2.500 0 114 2c-1 .700-1.500 1.200-1.500 2.300M12 17h.010',
} as const
defineProps<{ nama: keyof typeof JALUR }>()
</script>

<style scoped>.ikon { width: 1.5em; height: 1.5em; flex: none; display: inline-block; vertical-align: -.35em; }</style>
