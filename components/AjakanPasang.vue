<template>
  <Transition name="pasang">
    <div v-if="tampil" class="kartu" role="dialog" aria-label="Pasang LiF Demo di perangkat ini">
      <img src="/ikon/lif-192.png" alt="" width="64" height="64" />
      <div class="teks">
        <b>Pasang LiF Demo</b>
        <p v-if="!petunjuk">Cek NAB dan portofolio langsung dari layar utama, tanpa membuka peramban.</p>
        <ol v-else>
          <li>Ketuk Bagikan <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3m0 0L8 7m4-4 4 4M6 11H5v10h14V11h-1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg> di bilah Safari.</li>
          <li>Pilih Tambah ke Layar Utama.</li>
        </ol>
      </div>
      <div class="aksi">
        <button v-if="!petunjuk" ref="utama" type="button" class="tombol" @click="pasang">{{ ios ? 'Cara pasang' : 'Pasang' }}</button>
        <button type="button" class="nanti" @click="nanti">{{ petunjuk ? 'Tutup' : 'Nanti saja' }}</button>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
// Ajakan memasang aplikasi (PWA). Hanya dirender layout publik, jadi tidak muncul saat masuk, daftar, atau KYC.
const KUNCI = 'lif_pasang_nanti'
const JEDA = 14 * 24 * 60 * 60 * 1000

const tampil = ref(false)
const petunjuk = ref(false)
const ios = ref(false)
let ajakan: any = null
let siap = false
let jam: ReturnType<typeof setTimeout> | undefined

const baca = () => { try { return Number(localStorage.getItem(KUNCI)) || 0 } catch { return 0 } }
const tulis = (v: number) => { try { localStorage.setItem(KUNCI, String(v)) } catch { /* mode privat */ } }
const terpasang = () => window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true

const coba = () => {
  if (tampil.value || !siap || terpasang() || baca() > Date.now()) return
  if (ajakan || ios.value) tampil.value = true
}
const terima = () => { ajakan = (window as any).__ajakanPasang; coba() }
const mulai = () => { siap = true; coba() }
const gulir = () => { if (window.scrollY > 500) { window.removeEventListener('scroll', gulir); mulai() } }
const selesai = () => { tampil.value = false; ajakan = null; (window as any).__ajakanPasang = null; tulis(Date.now() + 10 * 365 * 24 * 60 * 60 * 1000) }
const tombol = (e: KeyboardEvent) => { if (e.key === 'Escape' && tampil.value) nanti() }

const nanti = () => { tampil.value = false; tulis(Date.now() + JEDA) }
const pasang = async () => {
  if (!ajakan) { petunjuk.value = true; return }
  const a = ajakan
  ajakan = null; (window as any).__ajakanPasang = null
  a.prompt()
  const pilihan = await a.userChoice?.catch(() => null)
  if (pilihan?.outcome === 'accepted') selesai()
  else nanti()
}

onMounted(() => {
  const ua = navigator.userAgent
  const iPad = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1
  ios.value = (/iPhone|iPad|iPod/.test(ua) || iPad) && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS/.test(ua)
  window.addEventListener('ajakan-pasang-siap', terima)
  window.addEventListener('appinstalled', selesai)
  window.addEventListener('keydown', tombol)
  window.addEventListener('scroll', gulir, { passive: true })
  if ((window as any).__ajakanPasang) terima()
  jam = setTimeout(mulai, 8000)
})
onBeforeUnmount(() => {
  clearTimeout(jam)
  window.removeEventListener('ajakan-pasang-siap', terima)
  window.removeEventListener('appinstalled', selesai)
  window.removeEventListener('keydown', tombol)
  window.removeEventListener('scroll', gulir)
})
</script>

<style scoped>
.kartu { position: fixed; z-index: 50; left: max(16px, env(safe-area-inset-left)); bottom: calc(16px + env(safe-area-inset-bottom)); width: min(560px, calc(100vw - 32px)); display: grid; grid-template-columns: 64px 1fr auto; align-items: center; gap: 16px; padding: 16px 20px 16px 16px; background: #fff; color: var(--navy); border-radius: 18px; box-shadow: 0 18px 50px rgba(11, 32, 58, 0.28); }
.kartu img { width: 64px; height: 64px; border-radius: 14px; }
.teks b { font-weight: 500; font-size: 21px; line-height: 1.2; }
.teks p, .teks ol { font-size: 16px; line-height: 1.4; margin-top: 2px; }
.teks ol { list-style: decimal; padding-left: 18px; }
.teks svg { display: inline; width: 18px; height: 18px; vertical-align: -3px; }
.aksi { display: grid; justify-items: center; }
.aksi .tombol { min-height: 44px; padding: 0 22px; }
.nanti { min-height: 44px; padding: 0 12px; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; white-space: nowrap; }
.nanti:hover { color: var(--biru); }
.pasang-enter-active { transition: transform 0.5s var(--ease), opacity 0.3s; }
.pasang-leave-active { transition: transform 0.2s var(--ease), opacity 0.2s; }
.pasang-enter-from, .pasang-leave-to { transform: translateY(calc(100% + 24px)); opacity: 0; }
@media (max-width: 520px) {
  .kartu { grid-template-columns: 52px 1fr; gap: 10px 14px; padding: 16px; }
  .kartu img { width: 52px; height: 52px; }
  .aksi { grid-column: 1 / -1; grid-template-columns: 1fr auto; align-items: center; gap: 8px; }
  .aksi .tombol { width: 100%; }
}
</style>
