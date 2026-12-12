<template>
  <div class="wadah halaman">
    <NuxtLink to="/artikel" class="taut kembali">Semua artikel</NuxtLink>

    <div v-if="loading" class="tunggu" aria-busy="true"></div>

    <div v-else-if="error || !article" class="pesan">
      <h1 class="judul">{{ error ? 'Artikel belum bisa dimuat' : 'Artikel tidak ditemukan' }}</h1>
      <button v-if="error" type="button" class="tombol" @click="loadArticle">Coba lagi</button>
    </div>

    <template v-else>
      <article>
        <header>
          <h1>{{ article.title }}</h1>
          <p class="isi">{{ tanggal(article.published_at) }}<template v-if="article.author">, oleh {{ article.author }}</template>.<template v-if="article.source"> Sumber: {{ article.source }}.</template></p>
        </header>
        <img v-if="article.image_url && !imgError" :src="article.image_url" :alt="article.title" class="sampul" @error="imgError = true" />
        <div class="tulisan" v-html="isi"></div>
      </article>

      <section v-if="related.length" class="lain">
        <h2 class="h-section">Artikel lain</h2>
        <ul>
          <li v-for="rel in related" :key="rel.id">
            <NuxtLink :to="`/artikel/${rel.slug}`"><img v-if="rel.image_url" :src="rel.image_url" alt="" loading="lazy" /><b>{{ rel.title }}</b><span>{{ tanggal(rel.published_at) }}</span></NuxtLink>
          </li>
        </ul>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })

interface RelatedArticle {
  id: number
  title: string
  slug: string
  category?: string | null
  excerpt?: string | null
  image_url?: string | null
  published_at?: string | null
}

interface Article {
  id: number
  title: string
  slug: string
  category?: string | null
  excerpt?: string | null
  content?: string | null
  image_url?: string | null
  author?: string | null
  source?: string | null
  is_published?: boolean
  published_at?: string | null
  created_at?: string | null
}

const { get } = useApi()
const route = useRoute()

const slug = computed(() => route.params.slug as string)

const loading = ref(true)
const error = ref<string | null>(null)
const article = ref<Article | null>(null)
const related = ref<RelatedArticle[]>([])
const imgError = ref(false)

const isi = computed(() => bersihkanHtml(article.value?.content || ''))

const loadArticle = async () => {
  loading.value = true
  error.value = null
  article.value = null
  related.value = []
  imgError.value = false
  try {
    const res = await get<{ success: boolean; data: Article; related?: RelatedArticle[] }>(
      `/articles/${slug.value}`
    )
    article.value = res.data || null
    related.value = res.related || []
  } catch (e: any) {
    if (e?.response?.status === 404 || e?.statusCode === 404) {
      // not-found ditangani oleh state article === null
      article.value = null
    } else {
      error.value = e?.data?.message || e?.message || 'Terjadi kesalahan saat memuat artikel.'
    }
  } finally {
    loading.value = false
  }
}

// reload jika slug berubah (navigasi antar artikel terkait)
watch(slug, (val) => {
  if (val) loadArticle()
})

// SEO
watchEffect(() => {
  if (article.value) {
    useHead({
      title: `${article.value.title} | Demo LiF`,
      meta: [{ name: 'description', content: article.value.excerpt || article.value.title }],
    })
  }
})

onMounted(loadArticle)
</script>

<style scoped>
.halaman { padding-block: 28px var(--jeda); }
.kembali { min-height: 44px; display: inline-flex; align-items: center; font-size: 17px; }
.tunggu { height: 70vh; margin-top: 24px; background: var(--langit); border-radius: 6px; }
.pesan { min-height: 50vh; display: grid; gap: 20px; align-content: center; justify-items: start; }
article { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 40px clamp(32px, 5vw, 88px); align-items: start; margin-top: 20px; }
header { grid-column: 1 / -1; }
h1 { font-weight: 500; font-size: clamp(36px, 5vw, 80px); line-height: 1.02; letter-spacing: -0.03em; max-width: 17em; }
header .isi { margin-top: 18px; color: var(--teks-2); }
.sampul { width: 100%; height: auto; border-radius: 6px; position: sticky; top: 108px; }
article > .tulisan:last-child:nth-child(2) { grid-column: 1 / -1; }
.tulisan { font-size: 19px; line-height: 1.6; max-width: 64ch; overflow-wrap: anywhere; }
.tulisan :deep(p), .tulisan :deep(ul), .tulisan :deep(ol), .tulisan :deep(blockquote), .tulisan :deep(img) { margin-bottom: 1.1em; }
.tulisan :deep(h2), .tulisan :deep(h3), .tulisan :deep(h4) { font-weight: 500; font-size: 26px; line-height: 1.2; margin: 1.4em 0 0.5em; }
.tulisan :deep(ul) { list-style: disc; padding-left: 1.2em; }
.tulisan :deep(ol) { list-style: decimal; padding-left: 1.4em; }
.tulisan :deep(li) { margin-bottom: 0.5em; padding-left: 0.2em; }
.tulisan :deep(li)::marker { color: var(--biji); }
.tulisan :deep(a) { color: var(--biru); text-decoration: underline; text-underline-offset: 4px; }
.tulisan :deep(img) { max-width: 100%; height: auto; border-radius: 6px; }
.lain { margin-top: var(--jeda); }
.lain ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px clamp(20px, 2.6vw, 44px); margin-top: 28px; }
.lain img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: 6px; }
.lain b { display: block; margin-top: 14px; font-weight: 500; font-size: 20px; line-height: 1.25; }
.lain a:hover b { text-decoration: underline; text-decoration-color: var(--biji); text-underline-offset: 5px; }
.lain span { display: block; margin-top: 6px; font-size: 15px; color: var(--teks-2); }
@media (max-width: 900px) { article { grid-template-columns: 1fr; gap: 28px; } .sampul { position: static; } .lain ul { grid-template-columns: 1fr; } }
</style>
