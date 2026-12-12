<template>
  <div>
    <KepalaHalaman judul="Artikel LiF" keterangan="Kegiatan literasi keuangan, kabar pasar, dan promo reksa dana LiF." />

    <div class="wadah isi-halaman">
      <div class="saring">
        <label><span class="sr-only">Cari artikel</span><input v-model="search" type="search" placeholder="Cari artikel" class="kolom-isian" /></label>
        <div v-if="categories.length" class="deret" role="group" aria-label="Kategori">
          <button type="button" class="pil" :aria-pressed="!activeCategory" @click="setCategory('')">Semua</button>
          <button v-for="cat in categories" :key="cat" type="button" class="pil" :aria-pressed="activeCategory === cat" @click="setCategory(cat)">{{ namaKategori(cat) }}</button>
        </div>
      </div>

      <div v-if="loading" class="kisi" aria-busy="true"><div v-for="i in 5" :key="i" class="kosong"></div></div>

      <div v-else-if="error" class="pesan">
        <h2 class="judul-kecil">Artikel belum bisa dimuat</h2>
        <p class="isi">Periksa sambungan internet, lalu coba lagi.</p>
        <button type="button" class="tombol" @click="fetchArticles">Coba lagi</button>
      </div>

      <div v-else-if="!articles.length" class="pesan">
        <h2 class="judul-kecil">Tidak ada artikel yang cocok</h2>
        <button type="button" class="tombol" @click="resetFilters">Tampilkan semua</button>
      </div>

      <ul v-else class="kisi">
        <li v-for="(a, i) in articles" :key="a.id" v-tumbuh="(i % 3) * 70">
          <NuxtLink :to="`/artikel/${a.slug}`">
            <img v-if="a.image_url" :src="a.image_url" alt="" loading="lazy" @error="a.image_url = null" />
            <span v-else class="tanpa"></span>
            <h2>{{ a.title }}</h2>
            <p>{{ tanggal(a.published_at) }}</p>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })

interface Article {
  id: number
  title: string
  slug: string
  category: string
  excerpt: string
  content?: string
  image_url: string | null
  author: string
  source?: string
  is_published?: boolean
  published_at: string
  created_at?: string
}

const { get } = useApi()

const loading = ref(true)
const error = ref(false)
const articles = ref<Article[]>([])
const categories = ref<string[]>([])
const activeCategory = ref('')
const search = ref('')

const namaKategori = (c: string) => c.replace('Event & Promo', 'Acara dan promo')

const setCategory = (cat: string) => {
  activeCategory.value = cat
}

const resetFilters = () => {
  search.value = ''
  activeCategory.value = ''
}

// --- Data ---
const fetchArticles = async () => {
  loading.value = true
  error.value = false
  try {
    const params: Record<string, any> = { per_page: 30 }
    if (activeCategory.value) params.category = activeCategory.value
    if (search.value.trim()) params.search = search.value.trim()

    const res = await get<{
      success: boolean
      data: Article[]
      categories: string[]
      meta: any
    }>('/articles', params)

    articles.value = res.data || []
    if (res.categories?.length) categories.value = res.categories
  } catch {
    error.value = true
  } finally {
    loading.value = false
  }
}

// Debounced search; category change refetches immediately
let searchTimer: ReturnType<typeof setTimeout> | null = null
watch(search, () => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(fetchArticles, 350)
})
watch(activeCategory, fetchArticles)

onMounted(fetchArticles)

useHead({ title: 'Artikel | Demo LiF' })
</script>

<style scoped>
.isi-halaman { padding-block: clamp(32px, 4vw, 64px) var(--jeda); }
.saring { display: grid; grid-template-columns: minmax(240px, 420px) 1fr; gap: 12px 20px; align-items: center; margin-bottom: 40px; }
.deret { display: flex; flex-wrap: wrap; gap: 6px; }
.kisi { display: grid; grid-template-columns: repeat(3, 1fr); gap: 56px clamp(20px, 2.6vw, 44px); }
.kisi li:first-child { grid-column: span 2; grid-row: span 2; }
.kisi a { display: block; }
.kisi img, .tanpa { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 6px; background: var(--langit); transition: opacity 0.2s; }
.kisi li:first-child img { aspect-ratio: 16 / 11; object-position: 50% 40%; }
.kisi a:hover img { opacity: 0.86; }
.kisi h2 { margin-top: 16px; font-weight: 500; font-size: 22px; line-height: 1.2; text-decoration: underline; text-decoration-color: transparent; text-underline-offset: 5px; transition: text-decoration-color 0.2s; }
.kisi a:hover h2 { text-decoration-color: var(--biji); }
.kisi li:first-child h2 { font-size: clamp(28px, 3.2vw, 52px); line-height: 1.04; letter-spacing: -0.025em; }
.kisi p { margin-top: 8px; font-size: 16px; color: var(--teks-2); }
.kosong { aspect-ratio: 16 / 13; background: var(--langit); border-radius: 6px; }
.kosong:first-child { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; }
.pesan { min-height: 320px; display: grid; gap: 12px; align-content: center; justify-items: start; }
@media (max-width: 900px) { .kisi { grid-template-columns: 1fr 1fr; } .saring { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .kisi { grid-template-columns: 1fr; gap: 36px; } .kisi li:first-child, .kosong:first-child { grid-column: auto; } }
</style>
