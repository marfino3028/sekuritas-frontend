<template>
  <div>
    <NuxtLayout name="auth">
      <div class="relative bg-white">

        <div class="relative">
          <!-- Sukses: cek email -->
          <div v-if="done" class="text-center py-4">
            <div class="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <template v-if="autoActivated">
              <h1 class="font-display text-2xl font-bold text-slate-900 mb-1.5">Akun Berhasil Dibuat</h1>
              <p class="text-sm text-slate-600 mb-1">Akun Anda sudah aktif:</p>
              <p class="text-sm font-semibold text-primary-700 mb-5">{{ form.email }}</p>
              <p class="text-xs text-slate-500 mb-6">Silakan masuk dengan email dan kata sandi tadi untuk melanjutkan pembukaan rekening.</p>
            </template>
            <template v-else>
              <h1 class="font-display text-2xl font-bold text-slate-900 mb-1.5">Cek Email Anda</h1>
              <p class="text-sm text-slate-600 mb-1">Kami mengirim link aktivasi ke</p>
              <p class="text-sm font-semibold text-primary-700 mb-5">{{ form.email }}</p>
              <p class="text-xs text-slate-500 mb-6">Klik link di email untuk mengaktifkan akun, lalu login untuk melanjutkan pembukaan rekening.</p>
            </template>
            <NuxtLink :to="`/login?email=${encodeURIComponent(form.email)}`" class="inline-block bg-brand-gradient text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-card">Ke Halaman Masuk</NuxtLink>
          </div>

          <!-- Form daftar -->
          <template v-else>
            <h1 class="font-display text-5xl font-black tracking-[-.045em] text-slate-900 mb-1.5">Buat Akun</h1>
            <p class="text-slate-600 text-sm mb-6">Daftar dengan email untuk mendapatkan User ID Anda.</p>

            <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>

            <form ref="formEl" @submit.prevent="submit" class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <input v-model="form.email" name="email" type="email" autocomplete="email" required placeholder="nama@email.com"
                  class="w-full border border-slate-400 rounded-[10px] px-3.5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Kata sandi</label>
                <input v-model="form.password" name="password" type="password" autocomplete="new-password" required placeholder="Minimal 8 karakter"
                  class="w-full border border-slate-400 rounded-[10px] px-3.5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Ulangi kata sandi</label>
                <input v-model="form.confirm" name="confirm" type="password" autocomplete="new-password" required placeholder="Ketik sekali lagi"
                  class="w-full border border-slate-400 rounded-[10px] px-3.5 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
              </div>

              <label class="flex items-start gap-3 text-sm text-slate-600">
                <input v-model="agree" type="checkbox" class="mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span>Saya menyetujui <NuxtLink to="/syarat" target="_blank" class="text-primary-600 font-semibold underline">Syarat dan Ketentuan</NuxtLink> serta <NuxtLink to="/syarat#privasi" target="_blank" class="text-primary-600 font-semibold underline">Kebijakan Privasi</NuxtLink> demo ini.</span>
              </label>

              <!-- Tombol selalu aktif (kecuali loading): autofill password Chrome tidak memicu v-model,
                   jadi validasi dilakukan saat submit dengan pesan yang jelas. -->
              <button type="submit" :disabled="authStore.loading"
                class="w-full py-3.5 rounded-xl font-bold text-base transition-all"
                :class="!authStore.loading ? 'bg-accent-500 text-primary-900 hover:bg-accent-400' : 'bg-slate-100 text-slate-500 cursor-not-allowed'">
                {{ authStore.loading ? 'Memproses…' : 'Daftar' }}
              </button>
            </form>

            <p class="text-center text-sm text-slate-600 mt-6">
              Sudah punya akun?
              <NuxtLink to="/login" class="text-primary-600 font-semibold hover:underline">Masuk</NuxtLink>
            </p>
          </template>
        </div>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'guest', layout: false })

const authStore = useAuthStore()
const route = useRoute()

// Email bisa dibawa dari formulir di beranda
const form = ref({ email: String(route.query.email ?? ''), password: '', confirm: '' })
const agree = ref(false)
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
  if (!form.value.email) { error.value = 'Email wajib diisi.'; return }
  if (form.value.password.length < 8) { error.value = 'Kata sandi minimal 8 karakter.'; return }
  if (form.value.password !== form.value.confirm) { error.value = 'Kedua kata sandi tidak sama.'; return }
  if (!agree.value) { error.value = 'Centang persetujuan Syarat & Ketentuan terlebih dahulu.'; return }
  try {
    const res: any = await authStore.registerEmail(form.value.email, form.value.password)
    autoActivated.value = !!res?.data?.auto_activated
    if (refCode.value && process.client) localStorage.setItem('promo_ref', refCode.value)
    done.value = true
  } catch (e: any) {
    error.value = e?.data?.message || (e?.data?.errors ? Object.values(e.data.errors)[0]?.[0] : '') || 'Gagal mendaftar.'
  }
}

useHead({ title: 'Daftar | HamzTech Reksa Dana' })
</script>
