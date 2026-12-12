<template>
  <div>
    <NuxtLayout name="auth">
      <div class="relative bg-white">
        <div class="relative">
          <h1 class="font-display text-5xl font-black tracking-[-.045em] text-slate-900 mb-1.5">Selamat Datang</h1>
          <p class="text-slate-600 text-sm mb-6">Masuk ke akun HamzTech Reksa Dana Anda.</p>

          <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">
            {{ error }}
            <NuxtLink v-if="needActivation" to="/register" class="font-semibold underline ml-1">Daftar ulang</NuxtLink>
          </p>

          <form ref="formEl" @submit.prevent="submit" class="space-y-4">
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Email</label>
              <input v-model="form.email" name="email" type="email" autocomplete="username" required placeholder="nama@email.com"
                class="w-full border border-slate-400 rounded-[10px] px-3.5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
            </div>
            <div>
              <label class="block text-sm font-semibold text-slate-700 mb-2">Kata sandi</label>
              <div class="relative">
                <input v-model="form.password" name="password" :type="show ? 'text' : 'password'" autocomplete="current-password" required placeholder="Kata sandi"
                  class="w-full border border-slate-400 rounded-[10px] px-3.5 py-3 pr-11 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
                <button type="button" @click="show = !show" class="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-500 hover:text-slate-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
              </div>
            </div>

            <button type="submit" :disabled="authStore.loading"
              class="w-full py-3.5 rounded-xl font-bold text-base transition-all"
              :class="!authStore.loading ? 'bg-accent-500 text-primary-900 hover:bg-accent-400' : 'bg-slate-100 text-slate-500 cursor-not-allowed'">
              {{ authStore.loading ? 'Memproses…' : 'Masuk' }}
            </button>
          </form>

          <p class="text-center mt-4"><NuxtLink :to="{ path: '/lupa-sandi', query: form.email ? { email: form.email } : {} }" class="inline-flex items-center min-h-[44px] text-primary-600 font-semibold hover:underline">Lupa kata sandi?</NuxtLink></p>
          <p class="text-center text-base text-slate-700 mt-1">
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

const form = ref({ email: String(useRoute().query.email || ''), password: '' })
const formEl = ref<HTMLFormElement | null>(null)
const show = ref(false)
const error = ref('')
const needActivation = ref(false)

const submit = async () => {
  // Isian autofill browser kadang belum masuk ke v-model
  if (formEl.value) {
    const fd = new FormData(formEl.value)
    form.value.email = String(fd.get('email') ?? form.value.email).trim()
    form.value.password = String(fd.get('password') ?? form.value.password)
  }
  error.value = ''
  needActivation.value = false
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

useHead({ title: 'Masuk | HamzTech Reksa Dana' })
</script>
