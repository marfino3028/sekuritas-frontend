<template>
  <Transition name="ajakan">
    <div v-if="tampil" ref="kartu" class="ajakan" :class="{ tinggi: adaBilahBeli }" role="dialog" aria-label="Pasang aplikasi HamzTech Reksa Dana">
      <img src="/logo-mark.png" alt="" width="56" height="56" />
      <div class="teks">
        <p class="judul">Pasang Reksa Dana di {{ ponsel ? 'HP' : 'komputer ini' }}</p>
        <ol v-if="petunjuk">
          <li>Ketuk tombol Bagikan <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4l4 4M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg> di Safari.</li>
          <li>Pilih Tambah ke Layar Utama.</li>
        </ol>
        <p v-else>{{ ponsel ? 'Portofolio dan NAB terbuka langsung dari layar utama.' : 'Portofolio dan NAB terbuka di jendela sendiri, tanpa tab peramban.' }}</p>
      </div>
      <div class="tombol">
        <button v-if="!petunjuk" ref="utama" type="button" class="btn-cta" @click="pasang">{{ ios ? 'Cara pasang' : 'Pasang' }}</button>
        <button type="button" class="nanti" @click="nanti">{{ petunjuk ? 'Mengerti' : 'Nanti saja' }}</button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
// Kartu ajakan pasang (PWA). Hanya dipasang di layout publik, jadi tidak muncul di daftar, masuk, eKYC, atau transaksi.
const KUNCI = 'pasang-nanti'
const EMPAT_BELAS_HARI = 14 * 24 * 60 * 60 * 1000

const route = useRoute()
const tampil = ref(false)
const petunjuk = ref(false)
const ios = ref(false)
const ponsel = ref(true)
const adaBilahBeli = computed(() => /^\/produk\/[^/]+/.test(route.path))
const w = () => window as any

const ditunda = () => {
  try { return Number(localStorage.getItem(KUNCI) || 0) > Date.now() } catch { return false }
}
const tunda = (ms: number) => { try { localStorage.setItem(KUNCI, String(Date.now() + ms)) } catch { /* abaikan */ } }

const sudahTerpasang = () => matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true
const safariIos = () => {
  const ua = navigator.userAgent
  const perangkat = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)
  return perangkat && /Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line/.test(ua)
}

let saatnya = false
const coba = () => {
  if (tampil.value || !saatnya || ditunda() || sudahTerpasang()) return
  if (w().__pasang || ios.value) tampil.value = true
}
const tepat = () => { saatnya = true; removeEventListener('scroll', gulir); coba() }
const gulir = () => { if (scrollY > innerHeight * 0.6) tepat() }

const nanti = () => { tunda(EMPAT_BELAS_HARI); tampil.value = false; petunjuk.value = false }
const pasang = async () => {
  if (ios.value) { petunjuk.value = true; return }
  const e = w().__pasang
  if (!e) { tampil.value = false; return }
  w().__pasang = null
  tampil.value = false
  await e.prompt()
  const { outcome } = (await e.userChoice) ?? {}
  if (outcome !== 'accepted') tunda(EMPAT_BELAS_HARI)
}
const terpasang = () => { tunda(10 * 365 * 24 * 60 * 60 * 1000); tampil.value = false }
const tombol = (e: KeyboardEvent) => { if (e.key === 'Escape' && tampil.value) nanti() }

let jeda: ReturnType<typeof setTimeout> | undefined
onMounted(() => {
  ios.value = safariIos()
  ponsel.value = matchMedia('(max-width: 900px), (pointer: coarse)').matches
  jeda = setTimeout(tepat, 8000)
  addEventListener('scroll', gulir, { passive: true })
  addEventListener('pasang-siap', coba)
  addEventListener('appinstalled', terpasang)
  addEventListener('keydown', tombol)
})
onBeforeUnmount(() => {
  clearTimeout(jeda)
  removeEventListener('scroll', gulir)
  removeEventListener('pasang-siap', coba)
  removeEventListener('appinstalled', terpasang)
  removeEventListener('keydown', tombol)
})
</script>

<style scoped>
.ajakan { position: fixed; z-index: 50; right: max(20px, env(safe-area-inset-right)); bottom: max(20px, env(safe-area-inset-bottom)); width: min(420px, calc(100vw - 24px)); display: grid; grid-template-columns: 56px 1fr; gap: 14px 16px; align-items: center; background: #fff; color: var(--malam); border-radius: 18px; padding: 18px; box-shadow: 0 18px 50px -12px rgba(7, 26, 61, .45); /* taste-skill-ignore: kartu ini mengambang di atas halaman */ }
.ajakan img { border-radius: 13px; background: var(--muda); padding: 7px; }
.judul { font-family: 'Red Hat Display'; font-weight: 800; font-size: 1.1875rem; line-height: 1.15; letter-spacing: -.025em; margin-bottom: 3px; }
.teks p:not(.judul), li { font-size: 1rem; line-height: 1.4; }
ol { list-style: decimal; padding-left: 1.2em; }
li svg { display: inline; vertical-align: -4px; }
.tombol { grid-column: 1 / -1; display: flex; gap: 8px; }
.tombol .btn-cta { flex: 1; }
.nanti { min-height: 48px; padding: 0 18px; border-radius: 10px; font-weight: 700; background: var(--muda); color: var(--malam); flex: 1; transition: background-color .18s; }
.nanti:hover { background: #cfe1ff; }
.ajakan-enter-active, .ajakan-leave-active { transition: transform .45s var(--lentur), opacity .3s; }
.ajakan-enter-from, .ajakan-leave-to { transform: translateY(40px); opacity: 0; }
@media (max-width: 599px) {
  .ajakan { left: 12px; right: 12px; width: auto; bottom: calc(12px + env(safe-area-inset-bottom)); }
  .ajakan.tinggi { bottom: calc(118px + env(safe-area-inset-bottom)); }
}
@media (prefers-reduced-motion: reduce) { .ajakan-enter-active, .ajakan-leave-active { transition: none; } }
</style>
