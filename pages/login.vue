<template>
  <div>
    <NuxtLayout name="auth">
      <div>
        <h1>Masuk</h1>
        <p class="isi">Lihat portofolio dan transaksi reksa dana Anda.</p>

        <p v-if="error" class="salah" role="alert">{{ error }} <NuxtLink v-if="needActivation" to="/register" class="taut">Daftar ulang</NuxtLink></p>

        <form ref="formEl" novalidate @submit.prevent="submit">
          <label><span>Email</span><input name="email" type="email" autocomplete="username" required class="kolom-isian" /></label>
          <label>
            <span>Kata sandi</span>
            <span class="sandi">
              <input name="password" :type="show ? 'text' : 'password'" autocomplete="current-password" required class="kolom-isian" />
              <button type="button" :aria-pressed="show" @click="show = !show">{{ show ? 'Sembunyikan' : 'Lihat' }}</button>
            </span>
          </label>
          <button type="submit" class="tombol" :disabled="authStore.loading">{{ authStore.loading ? 'Memeriksa…' : 'Masuk' }}</button>
        </form>

        <p class="lanjut"><a href="/lupa-sandi" class="taut" @click.prevent="lupa">Lupa kata sandi?</a></p>
        <p class="lanjut">Belum punya rekening? <NuxtLink to="/register" class="taut">Buka rekening</NuxtLink></p>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest', layout: false })

const authStore = useAuthStore()
const router = useRouter()

// Isian tanpa v-model dan dibaca saat dikirim (lihat register.vue)
const emailAwal = String(useRoute().query.email || '')
const form = ref({ email: emailAwal, password: '' })
// Diisi sekali lewat DOM: :value akan menghapus ketikan setiap kali halaman digambar ulang (mis. sandi salah)
onMounted(() => {
  const el = formEl.value?.elements.namedItem('email') as HTMLInputElement | null
  if (el && emailAwal && !el.value) el.value = emailAwal
})
const formEl = ref<HTMLFormElement | null>(null)
const show = ref(false)
const error = ref('')
const needActivation = ref(false)

const lupa = () => {
  const email = formEl.value ? String(new FormData(formEl.value).get('email') || '').trim() : ''
  navigateTo({ path: '/lupa-sandi', query: email ? { email } : {} })
}

const submit = async () => {
  // Isian autofill browser kadang belum masuk ke v-model
  if (formEl.value) {
    const fd = new FormData(formEl.value)
    form.value.email = String(fd.get('email') ?? form.value.email).trim()
    form.value.password = String(fd.get('password') ?? form.value.password)
  }
  error.value = ''
  needActivation.value = false
  if (!form.value.email || !form.value.password) { error.value = 'Isi email dan kata sandi.'; return }
  try {
    await authStore.loginEmail(form.value.email, form.value.password)
    // Datang dari link promo → catat pendaftaran event
    if (process.client) {
      const promoRef = localStorage.getItem('promo_ref')
      if (promoRef) {
        try { await useApi().post('/events/register', { code: promoRef }) } catch {}
        localStorage.removeItem('promo_ref')
      }
    }
    // KYC belum approved → pilih metode verifikasi / lihat status; sudah → dashboard
    const approved = authStore.user?.kyc_status === 'approved'
    router.push(approved ? '/dashboard' : '/kyc')
  } catch (e: any) {
    error.value = e?.data?.message || 'Email atau kata sandi salah.'
    needActivation.value = !!e?.data?.need_activation
  }
}

useHead({ title: 'Masuk | Demo LiF' })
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
