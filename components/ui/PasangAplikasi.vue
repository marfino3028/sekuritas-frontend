<template>
  <Transition name="kartu">
    <div v-if="tampil" class="kartu" role="dialog" aria-label="Pasang demo Lotus di perangkat ini">
      <img src="/icons/ikon-192.png" alt="" width="60" height="60" />
      <div class="teks">
        <p class="judul">{{ petunjuk ? 'Dua ketukan di Safari' : 'Pasang Lotus Demo' }}</p>
        <p v-if="petunjuk">Ketuk tombol Bagikan, lalu pilih Tambah ke Layar Utama.</p>
        <p v-else>Papan saham dan formulir rekening terbuka langsung dari layar utama.</p>
      </div>
      <div class="tindakan">
        <button v-if="!petunjuk" ref="tombolUtama" type="button" class="pasang" @click="pasang">{{ ios ? 'Cara pasang' : 'Pasang' }}</button>
        <button type="button" class="nanti" @click="tutup">{{ petunjuk ? 'Mengerti' : 'Nanti saja' }}</button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
// Kartu ajakan pasang. Dipasang hanya di layout publik, jadi tidak pernah muncul di alur daftar, masuk, atau eKYC.
const KUNCI = 'lotus_pasang_nanti'
const TUNDA = 14 * 24 * 3600 * 1000
const tampil = ref(false)
const petunjuk = ref(false)
const ios = ref(false)
const pemicu = usePemicuPasang()
let waktu = false
let jam: ReturnType<typeof setTimeout> | undefined

const baca = () => { try { return Number(localStorage.getItem(KUNCI)) || 0 } catch { return 0 } }
const simpan = (n: number) => { try { localStorage.setItem(KUNCI, String(n)) } catch { /* penyimpanan diblokir */ } }
const terpasang = () => matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true

function periksa() {
  if (waktu && !tampil.value && !terpasang() && Date.now() > baca() && (pemicu.value || ios.value)) tampil.value = true
}
function siap() { if (waktu) return; waktu = true; clearTimeout(jam); window.removeEventListener('scroll', gulir); periksa() }
function gulir() { if (window.scrollY > 500) siap() }
function tutup() { tampil.value = false; petunjuk.value = false; simpan(Date.now() + TUNDA) }
function esc(e: KeyboardEvent) { if (e.key === 'Escape' && tampil.value) tutup() }
function beres() { tampil.value = false; simpan(Number.MAX_SAFE_INTEGER) }
async function pasang() {
  if (ios.value) { petunjuk.value = true; return }
  const e = pemicu.value
  if (!e) return
  pemicu.value = null
  await e.prompt()
  const hasil = await e.userChoice.catch(() => null)
  if (hasil?.outcome === 'accepted') beres()
  else tutup()
}

watch(pemicu, periksa)
onMounted(() => {
  const ua = navigator.userAgent
  const perangkatApple = /iPhone|iPad|iPod/.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1)
  ios.value = perangkatApple && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
  jam = setTimeout(siap, 8000)
  window.addEventListener('scroll', gulir, { passive: true })
  window.addEventListener('keydown', esc)
  window.addEventListener('appinstalled', beres)
})
onBeforeUnmount(() => {
  clearTimeout(jam)
  window.removeEventListener('scroll', gulir)
  window.removeEventListener('keydown', esc)
  window.removeEventListener('appinstalled', beres)
})
</script>

<style scoped>
.kartu { position: fixed; z-index: 50; right: var(--tepi); bottom: calc(var(--tepi) + env(safe-area-inset-bottom, 0px)); width: min(27rem, calc(100vw - 2 * var(--tepi))); display: grid; grid-template-columns: 60px minmax(0, 1fr); gap: 0.9rem 1rem; padding: 1.1rem; background: #fff; color: #1c2150; box-shadow: 0 18px 50px rgba(28, 33, 80, 0.35); }
.kartu img { width: 60px; height: 60px; } .judul { font-size: 1.25rem; font-weight: 600; line-height: 1.2; } .teks p + p { margin-top: 0.25rem; font-size: 1rem; line-height: 1.4; }
.tindakan { grid-column: 1 / -1; display: flex; gap: 0.5rem; } .tindakan button { min-height: 48px; font-weight: 600; padding-inline: 1.25rem; transition: background-color 0.2s; }
.pasang { flex: 1; background: #252b61; color: #fff; } .pasang:hover { background: #3a4485; } .nanti { background: #e9f5d0; } .nanti:hover { background: #c9e58f; }
.kartu-enter-active { transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s; } .kartu-leave-active { transition: transform 0.2s ease-in, opacity 0.2s; } .kartu-enter-from, .kartu-leave-to { transform: translateY(40px); opacity: 0; }
@media (prefers-reduced-motion: reduce) { .kartu-enter-active, .kartu-leave-active { transition: none; } }
</style>
