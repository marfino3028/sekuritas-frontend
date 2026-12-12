<template>
  <div class="mt-4 rounded-xl bg-surface-soft p-4" role="status" aria-live="polite">
    <p class="text-base font-semibold text-primary-900 flex items-center gap-3">
      <span class="titik" :class="{ kerja: ai?.status === 'memproses' }" aria-hidden="true"></span>{{ judul }}
    </p>
    <div v-if="ai?.status === 'memproses'" class="mt-3 h-2 bg-white rounded-full overflow-hidden">
      <div class="h-full bg-primary-500 rounded-full transition-all duration-1000" :style="{ width: Math.min(95, Math.round((detik / ai.perkiraan) * 95)) + '%' }"></div>
    </div>
    <p class="mt-2 text-sm text-ink">{{ keterangan }}</p>
    <button type="button" class="mt-1 min-h-[44px] text-sm font-semibold text-primary-700 underline underline-offset-4 hover:text-primary-900" @click="$emit('manual')">Pindah ke verifikasi manual</button>
  </div>
</template>

<script setup lang="ts">
import type { KeadaanAi } from '~/composables/useEkyc'

// Keadaan antrean AI. Satu foto diperiksa pada satu waktu, jadi giliran perlu terlihat.
const props = defineProps<{ ai: KeadaanAi | null; detik: number; kerja: string }>()
defineEmits<{ manual: [] }>()

const lama = (s: number) => (s < 60 ? `${s} detik` : `${Math.floor(s / 60)} menit${s % 60 ? ` ${s % 60} detik` : ''}`)
const judul = computed(() => {
  if (!props.ai) return 'Mengirim foto…'
  if (props.ai.status === 'antre') return props.ai.posisi ? `Menunggu giliran, ${props.ai.posisi} foto di depan Anda` : 'Menunggu giliran'
  return `${props.kerja} ${lama(props.detik)}`
})
const keterangan = computed(() => {
  const a = props.ai
  if (!a) return 'Jangan tutup halaman sampai foto terkirim.'
  const aman = 'Halaman boleh ditutup atau HP dikunci, hasilnya tetap tersimpan.'
  if (a.status === 'antre') return `AI sedang memeriksa foto lain. Sudah menunggu ${lama(props.detik)}. ${aman}`
  if (props.detik > a.perkiraan * 1.6) return `Lebih lama dari biasanya, tetapi masih berjalan. ${aman}`
  return `Biasanya sekitar ${lama(a.perkiraan)}. ${aman}`
})
</script>

<style scoped>
.titik { width: 14px; height: 14px; flex: none; border-radius: 50%; background: #c3d1e1; }
.titik.kerja { background: var(--biru); animation: denyut 1.2s ease-in-out infinite alternate; }
@keyframes denyut { from { transform: scale(0.6); } to { transform: scale(1.1); } }
</style>
