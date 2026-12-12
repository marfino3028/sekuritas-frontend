<template>
  <div>
    <NuxtLayout name="auth">
      <div v-if="selesai">
        <h1>{{ token ? 'Kata sandi tersimpan' : 'Periksa email Anda' }}</h1>
        <p class="isi">{{ token ? 'Masuk dengan kata sandi yang baru.' : `Bila ${email} terdaftar, tautan untuk membuat kata sandi baru sudah dikirim. Tautannya berlaku 60 menit.` }}</p>
        <NuxtLink to="/login" class="tombol" style="margin-top: 28px">Masuk</NuxtLink>
        <p v-if="!token" class="lanjut">Belum sampai? Periksa folder spam atau <button type="button" class="taut" @click="selesai = false">kirim ulang</button>.</p>
      </div>
      <div v-else>
        <h1>{{ token ? 'Buat kata sandi baru' : 'Lupa kata sandi' }}</h1>
        <p class="isi">{{ token ? 'Kata sandi lama berhenti berlaku setelah yang baru tersimpan.' : 'Tulis email yang dipakai saat mendaftar. Kami kirim tautan untuk membuat kata sandi baru.' }}</p>
        <p v-if="galat" class="salah" role="alert">{{ galat }} <NuxtLink v-if="hangus" to="/lupa-sandi" class="taut" @click="galat = ''; hangus = false">Minta tautan baru</NuxtLink></p>
        <form ref="formEl" novalidate @submit.prevent="kirim">
          <label v-if="!token"><span>Email</span><input v-model="email" name="email" type="email" autocomplete="email" class="kolom-isian" /></label>
          <template v-else>
            <label><span>Kata sandi baru, minimal 8 karakter</span><input name="password" type="password" autocomplete="new-password" class="kolom-isian" /></label>
            <label><span>Ulangi kata sandi baru</span><input name="confirm" type="password" autocomplete="new-password" class="kolom-isian" /></label>
          </template>
          <button type="submit" class="tombol" :disabled="memuat">{{ memuat ? 'Mengirim…' : token ? 'Simpan kata sandi' : 'Kirim tautan' }}</button>
        </form>
        <p class="lanjut">Sudah ingat? <NuxtLink to="/login" class="taut">Masuk</NuxtLink></p>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })
useHead({ title: 'Lupa kata sandi | Demo LiF' })

const route = useRoute()
const { post } = useApi()
const token = computed(() => String(route.query.token || ''))
const formEl = ref<HTMLFormElement | null>(null)
const email = ref(String(route.query.email || ''))
const selesai = ref(false)
const galat = ref('')
const hangus = ref(false)
const memuat = ref(false)

const kirim = async () => {
  // Isian otomatis peramban kadang tidak memicu v-model, jadi nilainya dibaca dari formulir
  const fd = new FormData(formEl.value!)
  const sandi = String(fd.get('password') ?? '')
  galat.value = ''; hangus.value = false
  if (!token.value) email.value = String(fd.get('email') ?? '').trim()
  if (!token.value && !/^\S+@\S+\.\S+$/.test(email.value)) { galat.value = 'Tulis alamat email yang lengkap.'; return }
  if (token.value && sandi.length < 8) { galat.value = 'Kata sandi minimal 8 karakter.'; return }
  if (token.value && sandi !== String(fd.get('confirm') ?? '')) { galat.value = 'Kedua kata sandi belum sama.'; return }
  memuat.value = true
  try {
    await (token.value ? post('/auth/reset-password', { token: token.value, password: sandi }) : post('/auth/forgot-password', { email: email.value }))
    selesai.value = true
  } catch (e: any) {
    const s = e?.response?.status
    galat.value = s === 400 ? 'Tautan ini tidak berlaku atau sudah dipakai.' : s === 429 ? 'Terlalu banyak percobaan. Tunggu satu menit, lalu coba lagi.' : e?.data?.message || 'Server tidak terhubung. Periksa sambungan internet Anda.'
    hangus.value = s === 400
  } finally { memuat.value = false }
}
</script>

<style scoped>
h1 { font-weight: 500; font-size: clamp(38px, 3.6vw, 56px); line-height: 1; letter-spacing: -0.03em; }
.isi { margin-top: 12px; }
form { display: grid; gap: 18px; margin-top: 28px; }
form label > span:first-child { display: block; font-size: 16px; margin-bottom: 6px; }
.sandi { position: relative; display: block; }
.sandi .kolom-isian { padding-right: 104px; }
.sandi button { position: absolute; right: 6px; top: 4px; min-height: 44px; padding: 0 12px; font-size: 15px; color: var(--biru); }
.sandi button:hover { color: var(--navy); text-decoration: underline; }
.tombol { width: 100%; min-height: 56px; font-size: 18px; }
.salah { margin-top: 20px; background: #fdecea; color: #8c1d13; border-radius: 6px; padding: 12px 16px; font-size: 16px; line-height: 1.4; }
.setuju { display: grid; grid-template-columns: 24px 1fr; gap: 12px; font-size: 16px; line-height: 1.4; }
.setuju input { width: 24px; height: 24px; border-radius: 6px; border: 1.5px solid #8296ad; color: var(--biru); }
.setuju span { margin: 0 !important; }
.lanjut { margin-top: 22px; font-size: 17px; }
</style>
