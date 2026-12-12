<template>
  <div>
    <NuxtLayout name="auth">
      <div v-if="done">
        <h1>{{ autoActivated ? 'Akun sudah aktif' : 'Periksa email Anda' }}</h1>
        <p class="isi">
          <template v-if="autoActivated">Masuk dengan <b>{{ form.email }}</b> dan kata sandi tadi untuk melanjutkan pembukaan rekening.</template>
          <template v-else>Kami mengirim tautan aktivasi ke <b>{{ form.email }}</b>. Buka tautannya, lalu masuk untuk melanjutkan pembukaan rekening.</template>
        </p>
        <NuxtLink :to="`/login?email=${encodeURIComponent(form.email)}`" class="tombol" style="margin-top: 28px">Masuk</NuxtLink>
      </div>

      <div v-else>
        <h1>Buka rekening</h1>
        <p class="isi">Mulai dengan email. Setelah itu siapkan e-KTP dan ponsel berkamera.</p>

        <p v-if="error" class="salah" role="alert">{{ error }}</p>

        <form ref="formEl" novalidate @submit.prevent="submit">
          <label><span>Email</span><input name="email" type="email" autocomplete="email" required class="kolom-isian" /></label>
          <label><span>Kata sandi, minimal 8 karakter</span><input name="password" type="password" autocomplete="new-password" required minlength="8" class="kolom-isian" /></label>
          <label><span>Ulangi kata sandi</span><input name="confirm" type="password" autocomplete="new-password" required class="kolom-isian" /></label>
          <label class="setuju"><input name="agree" type="checkbox" value="1" /><span>Saya menyetujui syarat, ketentuan, dan kebijakan privasi PT LiF Manajemen Investasi.</span></label>

          <!-- Isian sengaja tanpa v-model dan dibaca saat dikirim: isian otomatis peramban tidak memicu
               v-model, lalu terhapus lagi setiap kali Vue menggambar ulang halaman. -->
          <button type="submit" class="tombol" :disabled="authStore.loading">{{ authStore.loading ? 'Memproses…' : 'Daftar' }}</button>
        </form>

        <p class="lanjut">Sudah punya akun? <NuxtLink to="/login" class="taut">Masuk</NuxtLink></p>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest', layout: false })

const authStore = useAuthStore()
const route = useRoute()

const form = ref({ email: '', password: '', confirm: '' })
const error = ref('')
const done = ref(false)
const refCode = ref((route.query.ref as string) || '')

const formEl = ref<HTMLFormElement | null>(null)
const autoActivated = ref(false)

const submit = async () => {
  error.value = ''
  // Ambil nilai langsung dari input (isian autofill browser kadang belum masuk ke v-model)
  if (formEl.value) {
    const fd = new FormData(formEl.value)
    form.value.email = String(fd.get('email') ?? form.value.email).trim()
    form.value.password = String(fd.get('password') ?? form.value.password)
    form.value.confirm = String(fd.get('confirm') ?? form.value.confirm)
  }
  if (!/^\S+@\S+\.\S+$/.test(form.value.email)) { error.value = 'Tulis alamat email yang lengkap.'; return }
  if (form.value.password.length < 8) { error.value = 'Kata sandi minimal 8 karakter.'; return }
  if (form.value.password !== form.value.confirm) { error.value = 'Kedua kata sandi belum sama.'; return }
  if (!(formEl.value && new FormData(formEl.value).get('agree'))) { error.value = 'Centang persetujuan syarat dan ketentuan dulu.'; return }
  try {
    const res: any = await authStore.registerEmail(form.value.email, form.value.password)
    autoActivated.value = !!res?.data?.auto_activated
    if (refCode.value && process.client) localStorage.setItem('promo_ref', refCode.value)
    done.value = true
  } catch (e: any) {
    error.value = e?.data?.message || (e?.data?.errors ? Object.values(e.data.errors)[0]?.[0] : '') || 'Gagal mendaftar.'
  }
}

useHead({ title: 'Buka rekening | Demo LiF' })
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
