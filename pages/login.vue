<template>
  <div>
    <NuxtLayout name="auth">
      <div class="relative bg-white rounded-card shadow-card ring-1 ring-primary-50 border border-slate-100 p-7 overflow-hidden">
        <div class="relative">
          <h1 class="font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-1.5">Selamat Datang</h1>
          <p class="text-slate-500 text-sm mb-6">Masuk ke akun Lotus Anda.</p>

          <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
            {{ error }}
            <NuxtLink v-if="needActivation" to="/register" class="font-semibold underline ml-1">Daftar ulang</NuxtLink>
          </p>

          <form ref="formEl" novalidate @submit.prevent="submit" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input :value="emailAwal" name="email" type="email" autocomplete="username" required placeholder="nama@email.com"
                class="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Password</label>
              <div class="relative">
                <input name="password" :type="show ? 'text' : 'password'" autocomplete="current-password" required placeholder="Password"
                  class="w-full border border-slate-200 rounded-xl px-3.5 py-3 pr-11 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
                <button type="button" :aria-label="show ? 'Sembunyikan password' : 'Lihat password'" :aria-pressed="show" @click="show = !show" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>

            <button type="submit" :disabled="authStore.loading"
              class="w-full py-3.5 rounded-xl font-semibold text-sm transition-all"
              :class="!authStore.loading ? 'bg-brand-gradient text-white shadow-card hover:-translate-y-0.5' : 'bg-slate-100 text-slate-400 cursor-not-allowed'">
              {{ authStore.loading ? 'Memproses…' : 'Masuk' }}
            </button>
          </form>

          <p class="text-center mt-4"><NuxtLink to="/lupa-sandi" @click.prevent="lupa" class="inline-flex items-center min-h-[44px] text-sm text-primary-600 font-semibold hover:underline">Lupa password?</NuxtLink></p>
          <p class="text-center text-sm text-slate-500 mt-1">
            Belum punya akun?
            <NuxtLink to="/register" class="text-primary-600 font-semibold hover:underline">Daftar</NuxtLink>
          </p>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest', layout: false })

const authStore = useAuthStore()
const router = useRouter()

// Isian tanpa v-model dan dibaca saat dikirim: isian otomatis peramban tidak memicu v-model,
// lalu terhapus lagi setiap kali Vue menggambar ulang halaman
const emailAwal = String(useRoute().query.email || '')
const form = ref({ email: emailAwal, password: '' })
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
  if (!form.value.email || !form.value.password) { error.value = 'Isi email dan password.'; return }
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
    error.value = e?.data?.message || 'Email atau password salah.'
    needActivation.value = !!e?.data?.need_activation
  }
}

useHead({ title: 'Masuk — Lotus' })
</script>
