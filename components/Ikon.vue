<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="JALUR[nama]" /></svg>
</template>

<script setup lang="ts">
// Ikon garis pengganti emoji di layar anggota
const JALUR: Record<string, string> = {
  unggah: 'M12 16V4m0 0L7 9m5-5 5 5M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4',
  kamera: 'M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Zm8 8.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  beli: 'M4 18 10 11l4 4 6-8m0 0h-5m5 0v5',
  portofolio: 'M12 3v9h9A9 9 0 1 1 12 3Zm4 .9A9 9 0 0 1 20.1 8H16V3.9Z',
  transaksi: 'M4 8h14m0 0-3-3m3 3-3 3M20 16H6m0 0 3-3m-3 3 3 3',
  profil: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 8a8 8 0 0 1 16 0',
  email: 'M3 6h18v12H3zM3 7l9 6 9-6',
  telepon: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 15h2',
  kunci: 'M6 11h12v9H6zM9 11V7a3 3 0 0 1 6 0v4',
  bank: 'M3 10 12 4l9 6H3Zm2 0v8m5-8v8m4-8v8m5-8v8M3 20h18',
  pesan: 'M4 5h16v11H9l-5 4V5Z',
  dokumen: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6m-6 4h6',
  perisai: 'M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z',
  tanya: 'M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .8-1 1.7m0 3.5v.1M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z',
}
defineProps<{ nama: string }>()
</script>
