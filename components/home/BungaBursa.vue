<template>
  <svg class="bunga" viewBox="-430 -425 860 560" aria-hidden="true">
    <g v-for="(lapis, i) in LAPIS" :key="i">
      <path v-for="k in lapis.urut" :key="k.t" :d="KELOPAK" :class="[lapis.warna[k.i % 2], { halus: halus }]"
        :style="{ transform: `rotate(${(k.t * (7 + mekar * lapis.bentang)).toFixed(2)}deg) scale(${lapis.skala})`, transitionDelay: halus ? `${Math.abs(k.t) * 90 + i * 45}ms` : '0ms' }" />
    </g>
  </svg>
</template>

<script setup lang="ts">
// Teratai mekar pagi dan menutup sore; di sini kelopaknya mengikuti jam Bursa Efek Indonesia.
defineProps<{ mekar: number; halus: boolean }>()

const KELOPAK = 'M0 0C-70 -60 -105 -170 -62 -285C-45 -330 -20 -362 0 -385C20 -362 45 -330 62 -285C105 -170 70 -60 0 0Z'
const susun = (n: number) => [...Array(n).keys()]
  .sort((a, b) => Math.abs(b - (n - 1) / 2) - Math.abs(a - (n - 1) / 2))
  .map((i) => ({ i, t: -1 + (2 * i) / (n - 1) }))
const LAPIS = [
  { urut: susun(7), skala: 1.08, bentang: 92, warna: ['k1', 'k2'] },
  { urut: susun(6), skala: 0.94, bentang: 66, warna: ['k3', 'k4'] },
  { urut: susun(5), skala: 0.84, bentang: 43, warna: ['k5', 'k6'] },
  { urut: susun(3), skala: 0.64, bentang: 21, warna: ['k7', 'k8'] },
]
</script>

<style scoped>
.bunga { display: block; width: 100%; height: auto; overflow: visible; }
.bunga path { transform-origin: 0 0; transition: fill 0.6s ease; }
.bunga path.halus { transition: transform 1s cubic-bezier(0.16, 1, 0.3, 1), fill 0.6s ease; }
.k1 { fill: var(--k1); } .k2 { fill: var(--k2); } .k3 { fill: var(--k3); } .k4 { fill: var(--k4); }
.k5 { fill: var(--k5); } .k6 { fill: var(--k6); } .k7 { fill: var(--k7); } .k8 { fill: var(--k8); }
@media (prefers-reduced-motion: reduce) { .bunga path, .bunga path.halus { transition: none; } }
</style>
