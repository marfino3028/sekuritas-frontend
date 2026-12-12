<template>
  <div>
    <KepalaHalaman judul="Promo dan acara" keterangan="Acara literasi keuangan dan hadiah bagi investor baru. Syaratnya tertulis di halaman masing-masing." />
    <div class="wadah isi-halaman">
      <div v-if="loading" class="tunggu" aria-busy="true"></div>
      <div v-else-if="!events.length" class="pesan">
        <h2 class="judul-kecil">Belum ada promo</h2>
        <NuxtLink to="/produk" class="tombol">Lihat produk</NuxtLink>
      </div>
      <ul v-else>
        <li v-for="(e, i) in events" :key="e.code" v-tumbuh="i * 60">
          <NuxtLink :to="`/promo/${e.code}`">
            <div><h2>{{ e.name }}</h2><p class="isi">{{ e.reward_description || e.description }}</p></div>
            <p class="waktu angka"><b>{{ e.is_ongoing ? 'Sedang berlangsung' : waktu(e.end_at) < Date.now() ? 'Sudah berakhir' : 'Akan datang' }}</b>{{ tgl(e.start_at) }} sampai {{ tgl(e.end_at) }}<template v-if="e.location"><br />{{ e.location }}</template></p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
const { get } = useApi()

const loading = ref(true)
const events = ref<any[]>([])

const fetchEvents = async () => {
  loading.value = true
  try {
    const res = await get<{ data: any[] }>('/events')
    events.value = res.data || []
  } catch {
    events.value = []
  } finally {
    loading.value = false
  }
}
onMounted(fetchEvents)

// API mengirim "07 Oct 2026 16:03"
const waktu = (s: string) => Date.parse(s) || 0
const tgl = (s: string) => (waktu(s) ? tanggal(new Date(waktu(s)).toISOString()) : s)

useHead({ title: 'Promo dan acara | Demo LiF' })
</script>

<style scoped>
.isi-halaman { padding-block: clamp(32px, 4vw, 64px) var(--jeda); }
.tunggu { height: 480px; background: var(--langit); border-radius: 6px; }
.pesan { min-height: 320px; display: grid; gap: 16px; align-content: center; justify-items: start; }
ul { display: grid; gap: 8px; }
li a { display: grid; grid-template-columns: 1.7fr 1fr; gap: 20px clamp(24px, 5vw, 88px); align-items: center; background: var(--langit); border-radius: 6px; padding: clamp(22px, 2.6vw, 40px); transition: background-color 0.2s; }
li a:hover { background: var(--langit-2); }
h2 { font-weight: 500; font-size: clamp(24px, 2.4vw, 38px); line-height: 1.1; letter-spacing: -0.02em; }
li .isi { margin-top: 10px; max-width: 58ch; }
.waktu { font-size: 16px; line-height: 1.5; }
.waktu b { display: block; font-weight: 500; font-size: 19px; }
@media (max-width: 800px) { li a { grid-template-columns: 1fr; } }
</style>
