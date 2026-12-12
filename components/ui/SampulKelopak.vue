<template>
  <div class="absolute inset-0 overflow-hidden" :style="{ background: V.dasar }" aria-hidden="true">
    <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" class="w-full h-full">
      <path v-for="(k, i) in V.kelopak" :key="i" :d="P" :fill="k[0]" :transform="`translate(${k[1]} ${k[2]}) rotate(${k[3]}) scale(${k[4]})`" />
    </svg>
  </div>
</template>

<script setup lang="ts">
// Sampul untuk isi tanpa gambar: potongan kelopak teratai dalam warna merek
const props = defineProps<{ benih?: number | string }>()
const P = 'M0 0C-70 -60 -105 -170 -62 -285C-45 -330 -20 -362 0 -385C20 -362 45 -330 62 -285C105 -170 70 -60 0 0Z'
type K = [string, number, number, number, number]
const SET: { dasar: string; kelopak: K[] }[] = [
  { dasar: '#9BCA41', kelopak: [['#252B61', 230, 260, 78, 0.9], ['#3A4485', 230, 260, 48, 0.9], ['#E9F5D0', 230, 260, 20, 0.85], ['#FFFFFF', 230, 260, -8, 0.8]] },
  { dasar: '#252B61', kelopak: [['#3A4485', 120, 250, 62, 1], ['#9BCA41', 120, 250, 30, 0.95], ['#DADEEF', 120, 250, 2, 0.8]] },
  { dasar: '#E9F5D0', kelopak: [['#9BCA41', 300, 240, -70, 1], ['#252B61', 300, 240, -38, 0.95], ['#FFFFFF', 300, 240, -8, 0.75]] },
  { dasar: '#DADEEF', kelopak: [['#252B61', 200, 290, 34, 0.95], ['#FFFFFF', 200, 290, -34, 0.95], ['#9BCA41', 200, 290, 0, 0.8]] },
]
const V = computed(() => {
  const n = typeof props.benih === 'number' ? props.benih : [...String(props.benih ?? '')].reduce((a, c) => a + c.charCodeAt(0), 0)
  return SET[n % SET.length]
})
</script>
