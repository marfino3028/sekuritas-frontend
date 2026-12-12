<template>
  <div>
    <NuxtLayout name="auth">
      <div class="relative bg-white rounded-card shadow-card ring-1 ring-primary-50 border border-slate-100 p-7 overflow-hidden">

        <div class="relative">
          <!-- Sukses: cek email -->
          <div v-if="done" class="text-center py-4">
            <div class="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            </div>
            <template v-if="autoActivated">
              <h1 class="font-display text-2xl font-bold text-slate-900 mb-1.5">Akun Berhasil Dibuat</h1>
              <p class="text-sm text-slate-500 mb-1">Akun Anda sudah aktif:</p>
              <p class="text-sm font-semibold text-primary-700 mb-5">{{ form.email }}</p>
              <p class="text-xs text-slate-400 mb-6">Silakan masuk dengan email &amp; password tadi untuk melanjutkan pembukaan rekening.</p>
            </template>
            <template v-else>
              <h1 class="font-display text-2xl font-bold text-slate-900 mb-1.5">Cek Email Anda</h1>
              <p class="text-sm text-slate-500 mb-1">Kami mengirim link aktivasi ke</p>
              <p class="text-sm font-semibold text-primary-700 mb-5">{{ form.email }}</p>
              <p class="text-xs text-slate-400 mb-6">Klik link di email untuk mengaktifkan akun, lalu login untuk melanjutkan pembukaan rekening.</p>
            </template>
            <NuxtLink :to="`/login?email=${encodeURIComponent(form.email)}`" class="inline-block bg-brand-gradient text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-card">Ke Halaman Masuk</NuxtLink>
          </div>

          <!-- Form daftar -->
          <template v-else>
            <h1 class="font-display text-3xl font-extrabold tracking-tight text-slate-900 mb-1.5">Buat Akun</h1>
            <p class="text-slate-500 text-sm mb-4">Daftar dengan email untuk mendapatkan User ID Anda.</p>
            <div class="mb-5 rounded-xl bg-primary-50 border border-primary-100 p-3.5 text-xs text-primary-800 leading-relaxed">
              <b>Siapkan:</b> e-KTP (WNI) atau paspor (WNA), NPWP (jika ada), rekening tabungan atas nama sendiri, dan kamera untuk foto e-KTP &amp; swafoto.
              Untuk nasabah lama, daftar memakai email yang sudah terdaftar.
            </div>

            <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>

            <form ref="formEl" novalidate @submit.prevent="submit" class="space-y-4">
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                <input name="email" type="email" autocomplete="email" required placeholder="nama@email.com"
                  class="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
              </div>
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <input name="password" type="password" autocomplete="new-password" required placeholder="Min. 8 karakter"
                  class="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
                <p class="text-xs text-slate-400 mt-1">Minimal 8 karakter.</p>
              </div>
              <div>
                <label class="block text-sm font-semibold text-slate-700 mb-2">Konfirmasi Password</label>
                <input name="confirm" type="password" autocomplete="new-password" required placeholder="Ulangi password"
                  class="w-full border border-slate-200 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-400" />
              </div>

              <label class="flex items-start gap-3 text-sm text-slate-600">
                <input name="agree" value="1" type="checkbox" class="mt-0.5 rounded border-slate-300 text-primary-600 focus:ring-primary-500" />
                <span>Saya menyetujui <a href="https://lotussekuritas.com/services/securities/trading?code=5" target="_blank" rel="noopener" class="text-primary-600 font-semibold underline">Syarat &amp; Ketentuan</a> dan <a href="https://lotussekuritas.com/about/privacy-policy" target="_blank" rel="noopener" class="text-primary-600 font-semibold underline">Kebijakan Privasi</a> PT Lotus Andalan Sekuritas.</span>
              </label>

              <!-- Device check (seperti CGS): browser, koneksi, kamera, audio harus hijau sebelum daftar -->
              <div class="rounded-xl border border-slate-200 p-3.5">
                <div class="flex items-center justify-between gap-3">
                  <p class="text-sm font-semibold text-slate-700">Kecocokan Perangkat</p>
                  <button type="button" class="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary-50 text-primary-700 hover:bg-primary-100" :disabled="checking" @click="deviceCheck">{{ checking ? 'Memeriksa…' : deviceOk ? 'Periksa ulang' : 'Periksa perangkat' }}</button>
                </div>
                <div v-if="checks.length" class="mt-3 grid grid-cols-2 gap-2">
                  <div v-for="c in checks" :key="c.key" class="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-semibold" :class="c.ok === null ? 'bg-slate-50 text-slate-400' : c.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'">
                    <span>{{ c.ok === null ? '…' : c.ok ? '✓' : '✗' }}</span>{{ c.label }}
                  </div>
                </div>
                <p v-if="checks.length && !checking && !deviceOk" class="mt-2 text-xs text-red-600">Izinkan akses kamera di browser dan pastikan koneksi stabil, lalu periksa ulang.</p>
              </div>

              <!-- Tombol selalu aktif (kecuali loading): autofill password Chrome tidak memicu v-model,
                   jadi validasi dilakukan saat submit dengan pesan yang jelas. -->
              <button type="submit" :disabled="authStore.loading"
                class="w-full py-3.5 rounded-xl font-semibold text-sm transition-all"
                :class="!authStore.loading ? 'bg-brand-gradient text-white shadow-card hover:-translate-y-0.5' : 'bg-slate-100 text-slate-400 cursor-not-allowed'">
                {{ authStore.loading ? 'Memproses…' : 'Daftar' }}
              </button>
            </form>

            <p class="text-center text-sm text-slate-500 mt-6">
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

const form = ref({ email: '', password: '', confirm: '' })
const error = ref('')
const done = ref(false)
const refCode = ref((route.query.ref as string) || '')

const formEl = ref<HTMLFormElement | null>(null)
const autoActivated = ref(false)

// ---- Device check: browser, konektivitas, kamera, audio ----
type Check = { key: string; label: string; ok: boolean | null }
const checks = ref<Check[]>([])
const checking = ref(false)
const deviceOk = computed(() => checks.value.length === 4 && checks.value.every((c) => c.ok))
async function deviceCheck() {
  checking.value = true
  checks.value = [
    { key: 'browser', label: 'Browser', ok: null }, { key: 'net', label: 'Konektivitas', ok: null },
    { key: 'cam', label: 'Kamera', ok: null }, { key: 'audio', label: 'Audio', ok: null },
  ]
  const set = (k: string, ok: boolean) => { const c = checks.value.find((x) => x.key === k); if (c) c.ok = ok }
  set('browser', !!(window.fetch && window.Promise && navigator.mediaDevices && 'IntersectionObserver' in window))
  try {
    const t0 = performance.now()
    await $fetch(useRuntimeConfig().public.apiBase + '/products', { query: { per_page: 1 }, timeout: 8000 })
    set('net', navigator.onLine && performance.now() - t0 < 8000)
  } catch { set('net', false) }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false })
    stream.getTracks().forEach((t) => t.stop()); set('cam', true)
  } catch { set('cam', false) }
  try { const Ctx = (window as any).AudioContext || (window as any).webkitAudioContext; const ctx = new Ctx(); set('audio', !!ctx); ctx.close?.() } catch { set('audio', false) }
  checking.value = false
}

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
  if (form.value.password.length < 8) { error.value = 'Password minimal 8 karakter.'; return }
  if (form.value.password !== form.value.confirm) { error.value = 'Konfirmasi password tidak cocok.'; return }
  if (!(formEl.value && new FormData(formEl.value).get('agree'))) { error.value = 'Centang persetujuan Syarat & Ketentuan terlebih dahulu.'; return }
  if (!deviceOk.value) await deviceCheck() // belum diperiksa: periksa sekarang, pengguna tidak perlu menekan tombol lain
  if (!deviceOk.value) { error.value = `Perangkat belum siap: ${checks.value.filter((c) => !c.ok).map((c) => c.label.toLowerCase()).join(', ')}. Izinkan akses kamera di peramban, lalu coba lagi.`; return }
  try {
    const res: any = await authStore.registerEmail(form.value.email, form.value.password)
    autoActivated.value = !!res?.data?.auto_activated
    if (refCode.value && process.client) localStorage.setItem('promo_ref', refCode.value)
    done.value = true
  } catch (e: any) {
    error.value = e?.data?.message || (e?.data?.errors ? Object.values(e.data.errors)[0]?.[0] : '') || 'Gagal mendaftar.'
  }
}

useHead({ title: 'Daftar — Lotus' })
</script>
