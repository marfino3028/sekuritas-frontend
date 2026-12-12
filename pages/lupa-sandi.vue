<template>
  <NuxtLayout name="auth">
    <template v-if="selesai">
      <h1 class="judul">{{ token ? 'Kata sandi tersimpan' : 'Cek email Anda' }}</h1>
      <p v-if="token" class="isi">Masuk dengan kata sandi yang baru.</p>
      <p v-else class="isi">
        Kalau email itu terdaftar, tautan untuk membuat kata sandi baru sudah dikirim dan berlaku 60 menit.
        Belum masuk setelah beberapa menit? Periksa folder spam, atau
        <button type="button" class="font-bold underline underline-offset-4" @click="selesai = false">kirim ulang</button>.
      </p>
      <NuxtLink to="/login" class="btn-cta mt-7 w-full">Ke halaman masuk</NuxtLink>
    </template>

    <form v-else ref="formEl" class="space-y-4" @submit.prevent="kirim">
      <h1 class="judul">{{ token ? 'Buat kata sandi baru' : 'Lupa kata sandi' }}</h1>
      <p class="isi">{{ token ? 'Kata sandi lama berhenti berlaku setelah yang baru tersimpan.' : 'Tulis email yang dipakai saat mendaftar. Tautannya dikirim ke sana.' }}</p>
      <p v-if="galat" role="alert" class="p-3 bg-red-50 text-red-700 rounded-[10px]">
        {{ galat }}
        <NuxtLink v-if="kedaluwarsa" to="/lupa-sandi" class="font-bold underline" @click="galat = ''; kedaluwarsa = false">Minta tautan baru</NuxtLink>
      </p>
      <div v-if="!token">
        <label for="email">Email</label>
        <input id="email" v-model="email" name="email" type="email" autocomplete="email" placeholder="nama@email.com" />
      </div>
      <template v-else>
        <div>
          <label for="sandi">Kata sandi baru</label>
          <input id="sandi" v-model="sandi" name="password" type="password" autocomplete="new-password" placeholder="Minimal 8 karakter" />
        </div>
        <div>
          <label for="ulang">Ulangi kata sandi baru</label>
          <input id="ulang" v-model="ulang" name="confirm" type="password" autocomplete="new-password" />
        </div>
      </template>
      <button type="submit" :disabled="memuat" class="btn-cta w-full disabled:opacity-60">{{ memuat ? 'Mengirim…' : token ? 'Simpan kata sandi' : 'Kirim tautan' }}</button>
      <p class="text-center text-slate-700">Ingat kata sandinya? <NuxtLink to="/login" class="font-bold text-primary-600 hover:underline">Masuk</NuxtLink></p>
    </form>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Lupa kata sandi | HamzTech Reksa Dana (Demo)' })

const route = useRoute()
const { post } = useApi()
const token = computed(() => String(route.query.token || ''))
const formEl = ref<HTMLFormElement | null>(null)
const email = ref(String(route.query.email || ''))
const sandi = ref('')
const ulang = ref('')
const selesai = ref(false)
const galat = ref('')
const kedaluwarsa = ref(false)
const memuat = ref(false)

async function kirim() {
  // Isian otomatis browser kadang tidak memicu v-model, jadi nilainya dibaca dari formulir
  const fd = new FormData(formEl.value!)
  const e = String(fd.get('email') ?? email.value).trim()
  const s = String(fd.get('password') ?? sandi.value)
  galat.value = ''
  kedaluwarsa.value = false
  if (!token.value && !e) { galat.value = 'Email wajib diisi.'; return }
  if (token.value && s.length < 8) { galat.value = 'Kata sandi minimal 8 karakter.'; return }
  if (token.value && s !== String(fd.get('confirm') ?? ulang.value)) { galat.value = 'Kedua kata sandi tidak sama.'; return }
  memuat.value = true
  try {
    if (token.value) await post('/auth/reset-password', { token: token.value, password: s })
    else await post('/auth/forgot-password', { email: e })
    selesai.value = true
  } catch (err: any) {
    const status = err?.response?.status
    kedaluwarsa.value = !!token.value && status === 400
    galat.value = status === 404 ? 'Atur ulang kata sandi belum aktif di server demo ini.'
      : status === 429 ? 'Terlalu banyak percobaan. Tunggu satu menit, lalu coba lagi.'
      : kedaluwarsa.value ? 'Tautan tidak berlaku atau sudah dipakai.'
        : err?.data?.message || 'Tidak bisa menghubungi server. Periksa koneksi Anda.'
  } finally { memuat.value = false }
}
</script>

<style scoped>
.judul { font-weight: 900; font-size: 3rem; line-height: .98; letter-spacing: -.045em; }
.isi { font-size: 1.0625rem; line-height: 1.55; margin-top: 12px; }
label { display: block; font-weight: 700; margin-bottom: 6px; }
input { width: 100%; border: 2px solid #8793a8; border-radius: 10px; padding: 12px 14px; font-size: 1rem; }
</style>
