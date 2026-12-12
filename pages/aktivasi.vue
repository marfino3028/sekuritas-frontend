<template>
  <div>
    <NuxtLayout name="auth">
      <div aria-live="polite">
        <template v-if="state === 'loading'"><h1>Mengaktifkan akun…</h1></template>
        <template v-else-if="state === 'success'">
          <h1>Akun sudah aktif</h1>
          <p class="isi">Masuk untuk melanjutkan pembukaan rekening.</p>
          <NuxtLink to="/login" class="tombol" style="margin-top: 28px">Masuk</NuxtLink>
        </template>
        <template v-else>
          <h1>Aktivasi belum berhasil</h1>
          <p class="isi">{{ message }}</p>
          <NuxtLink to="/register" class="tombol" style="margin-top: 28px">Daftar ulang</NuxtLink>
        </template>
      </div>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: false })

const authStore = useAuthStore()
const route = useRoute()

const state = ref<'loading' | 'success' | 'error'>('loading')
const message = ref('')

onMounted(async () => {
  const token = route.query.token as string
  if (!token) { state.value = 'error'; message.value = 'Token aktivasi tidak ada.'; return }
  try {
    await authStore.activate(token)
    state.value = 'success'
  } catch (e: any) {
    state.value = 'error'
    message.value = e?.data?.message || 'Token tidak valid atau sudah digunakan.'
  }
})

useHead({ title: 'Aktivasi akun | Demo LiF' })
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
