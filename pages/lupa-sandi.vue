<template>
  <NuxtLayout name="auth">
    <div class="bg-white rounded-card p-7">
      <template v-if="pesan">
        <h1 class="text-3xl font-bold tracking-tight text-slate-900">{{ token ? 'Password tersimpan' : 'Cek email Anda' }}</h1>
        <p class="mt-3 text-slate-700 leading-relaxed">{{ pesan }}</p>
        <p v-if="!token" class="mt-2 text-slate-700 leading-relaxed">Belum masuk setelah beberapa menit? Periksa folder spam, atau <button type="button" class="font-semibold text-primary-600 underline" @click="pesan = ''">kirim ulang</button>.</p>
        <NuxtLink to="/login" class="tombol mt-6 bg-primary-800 text-white hover:bg-primary-600">Ke halaman masuk</NuxtLink>
      </template>

      <form v-else ref="formEl" class="space-y-4" @submit.prevent="kirim">
        <h1 class="text-3xl font-bold tracking-tight text-slate-900">{{ token ? 'Buat password baru' : 'Lupa password' }}</h1>
        <p class="text-slate-700 leading-relaxed">{{ token ? 'Password lama berhenti berlaku setelah yang baru tersimpan.' : 'Tulis email yang dipakai saat mendaftar. Kami kirim tautan untuk membuat password baru.' }}</p>
        <p v-if="galat" role="alert" class="p-3 bg-red-50 border border-red-100 text-red-700 rounded-xl">{{ galat }} <NuxtLink v-if="kedaluwarsa" to="/lupa-sandi" class="font-semibold underline" @click="galat = ''; kedaluwarsa = false">Minta tautan baru</NuxtLink></p>
        <div v-if="!token">
          <label for="email" class="block text-sm font-semibold text-slate-700 mb-2">Email</label>
          <input id="email" v-model="email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" class="isian" />
        </div>
        <template v-else>
          <div>
            <label for="sandi" class="block text-sm font-semibold text-slate-700 mb-2">Password baru</label>
            <input id="sandi" v-model="sandi" name="password" type="password" autocomplete="new-password" placeholder="Minimal 8 karakter" class="isian" />
          </div>
          <div>
            <label for="ulang" class="block text-sm font-semibold text-slate-700 mb-2">Ulangi password baru</label>
            <input id="ulang" v-model="ulang" name="confirm" type="password" autocomplete="new-password" class="isian" />
          </div>
        </template>
        <button type="submit" :disabled="memuat" class="tombol w-full bg-primary-800 text-white hover:bg-primary-600 disabled:opacity-60">{{ memuat ? 'Mengirim…' : token ? 'Simpan password' : 'Kirim tautan' }}</button>
        <p class="text-center text-slate-700">Ingat password Anda? <NuxtLink to="/login" class="font-semibold text-primary-600 hover:underline">Masuk</NuxtLink></p>
      </form>
    </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Lupa password (demo Lotus)' })

const route = useRoute()
const { post } = useApi()
const token = computed(() => String(route.query.token || ''))
const formEl = ref<HTMLFormElement | null>(null)
const email = ref(String(route.query.email || ''))
const sandi = ref('')
const ulang = ref('')
const pesan = ref('')
const galat = ref('')
const kedaluwarsa = ref(false)
const memuat = ref(false)

async function kirim() {
  // Isian otomatis browser kadang tidak memicu v-model, jadi nilainya dibaca dari formulir
  const fd = new FormData(formEl.value!)
  galat.value = ''; kedaluwarsa.value = false
  const e = String(fd.get('email') ?? email.value).trim()
  const s = String(fd.get('password') ?? sandi.value)
  if (!token.value && !e) { galat.value = 'Email wajib diisi.'; return }
  if (token.value && s.length < 8) { galat.value = 'Password minimal 8 karakter.'; return }
  if (token.value && s !== String(fd.get('confirm') ?? ulang.value)) { galat.value = 'Kedua password belum sama.'; return }
  memuat.value = true
  try {
    const r: any = token.value ? await post('/auth/reset-password', { token: token.value, password: s }) : await post('/auth/forgot-password', { email: e })
    pesan.value = r?.message || 'Permintaan diterima.'
  } catch (err: any) {
    const status = err?.response?.status
    galat.value = status === 404 ? 'Pengiriman tautan belum aktif di server demo ini. Hubungi layanan nasabah di 021 2395 1010 atau cs@lotussekuritas.com untuk mengganti password.'
      : status === 429 ? 'Terlalu banyak percobaan. Tunggu satu menit, lalu coba lagi.' : err?.data?.message || 'Tidak bisa menghubungi server. Periksa koneksi Anda.'
    kedaluwarsa.value = !!token.value && status === 400
  } finally { memuat.value = false }
}
</script>

<style scoped>
.isian { @apply w-full border border-slate-300 rounded-xl px-3.5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400; }
</style>
