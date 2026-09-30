<template>
  <span
    class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold"
    :class="passed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'"
  >
    <template v-if="label">{{ label }}&nbsp;</template>{{ value }}/100 · {{ passed ? 'Lolos' : 'Tidak lolos' }} (min {{ min }})
  </span>
</template>

<script setup lang="ts">
// Skor eKYC 0–100 dibandingkan ambang lolos dari API (config ekyc.thresholds)
const props = defineProps<{ score?: number | string | null; min: number; label?: string }>()

const value = computed(() => Math.round(Number(props.score ?? 0)))
const passed = computed(() => value.value >= props.min)
</script>
