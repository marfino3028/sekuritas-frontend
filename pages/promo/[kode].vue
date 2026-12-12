<template>
  <div class="wadah halaman">
    <NuxtLink to="/promo" class="taut kembali">Semua promo dan acara</NuxtLink>
    <div v-if="loading" class="tunggu" aria-busy="true"></div>
    <div v-else-if="!event" class="pesan"><h1 class="judul">Acara tidak ditemukan</h1><p class="isi">Kode promo tidak berlaku atau sudah berakhir.</p></div>
    <div v-else class="dua">
      <div>
        <h1>{{ event.name }}</h1>
        <p class="uraian">{{ event.description }}</p>
      </div>
      <div class="kotak">
        <dl>
          <div><dt>Waktu</dt><dd>{{ tgl(event.start_at) }} sampai {{ tgl(event.end_at) }}</dd></div>
          <div v-if="event.location"><dt>Tempat</dt><dd>{{ event.location }}</dd></div>
          <div v-if="event.reward_description"><dt>Hadiah</dt><dd>{{ event.reward_description }}</dd></div>
          <div v-if="event.reward_quota"><dt>Sisa kuota hadiah</dt><dd class="angka">{{ event.reward_slots_remaining }} dari {{ event.reward_quota }}</dd></div>
        </dl>
        <p v-if="message" role="status" class="balasan" :class="{ gagal: !messageOk }">{{ message }}</p>
        <button type="button" class="tombol" :disabled="submitting || event.is_full || berakhir" @click="join">{{ berakhir ? 'Acara sudah berakhir' : event.is_full ? 'Kuota penuh' : submitting ? 'Memproses…' : 'Ikuti acara ini' }}</button>
        <p v-if="!berakhir" class="kecil">Pendaftaran lewat tautan ini dicatat untuk pembagian hadiah.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
const { get, post } = useApi()
const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const code = route.params.kode as string
const loading = ref(true)
const submitting = ref(false)
const event = ref<any>(null)
const message = ref('')
const messageOk = ref(false)

// API mengirim "07 Oct 2026 16:03"
const waktu = (s?: string) => Date.parse(s || '') || 0
const tgl = (s: string) => (waktu(s) ? new Date(waktu(s)).toLocaleString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : s)
const berakhir = computed(() => !!event.value && !event.value.is_ongoing && waktu(event.value.end_at) > 0 && waktu(event.value.end_at) < Date.now())

const fetchEvent = async () => {
  loading.value = true
  try {
    const res = await get<{ data: any }>(`/events/${code}`)
    event.value = res.data
  } catch {
    event.value = null
  } finally {
    loading.value = false
  }
}
onMounted(fetchEvent)

const join = async () => {
  // Belum login → arahkan ke registrasi dengan membawa kode referral
  if (!authStore.token) {
    router.push(`/register?ref=${encodeURIComponent(code)}`)
    return
  }
  submitting.value = true
  message.value = ''
  try {
    await post('/events/register', { code })
    messageOk.value = true
    message.value = 'Anda sudah terdaftar. Hadiah diproses sesuai ketentuan acara.'
    await fetchEvent()
  } catch (e: any) {
    messageOk.value = false
    message.value = e?.data?.message || 'Pendaftaran belum berhasil. Coba lagi.'
  } finally {
    submitting.value = false
  }
}

useHead(() => ({ title: (event.value?.name || 'Promo') + ' | Demo LiF' }))
</script>

<style scoped>
.halaman { padding-block: 28px var(--jeda); }
.kembali { min-height: 44px; display: inline-flex; align-items: center; font-size: 17px; }
.tunggu { height: 420px; background: var(--langit); border-radius: 6px; }
.pesan { min-height: 50vh; display: grid; gap: 14px; align-content: center; }
.dua { display: grid; grid-template-columns: 1.3fr 1fr; gap: 40px clamp(32px, 6vw, 110px); align-items: start; margin-top: 20px; }
h1 { font-weight: 500; font-size: clamp(36px, 4.8vw, 76px); line-height: 1.02; letter-spacing: -0.03em; }
.uraian { margin-top: 24px; font-size: 20px; line-height: 1.5; max-width: 52ch; }
.kotak { background: var(--langit); border-radius: 6px; padding: clamp(22px, 2.6vw, 40px); display: grid; gap: 20px; justify-items: start; }
dl { display: grid; gap: 16px; }
dt { font-size: 15px; color: var(--teks-2); }
dd { font-size: 18px; line-height: 1.4; font-weight: 500; }
.balasan { background: #fff; border-radius: 6px; padding: 12px 16px; }
.balasan.gagal { color: #b42318; }
@media (max-width: 860px) { .dua { grid-template-columns: 1fr; } }
</style>
