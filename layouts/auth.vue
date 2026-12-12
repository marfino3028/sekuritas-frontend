<template>
  <div class="min-h-screen flex flex-col bg-white font-sans">
    <PitaDemo />
    <div class="bagi">
      <div class="kiri">
        <NuxtLink to="/" class="logo" aria-label="Kembali ke beranda LiF">
          <img src="/logo.png" alt="LiF Manajemen Investasi" width="235" height="146" />
        </NuxtLink>
        <main class="isi-auth"><slot /></main>
        <p class="catatan">Berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).</p>
      </div>
      <aside class="kanan" aria-hidden="true">
        <img src="/images/sesawi/sesawi-hitam.webp" alt="" width="1100" height="1817" />
      </aside>
    </div>
  </div>
</template>

<style scoped>
.bagi { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) 44%; }
.kiri { display: flex; flex-direction: column; padding: 28px var(--tepi); }
.logo img { height: 58px; width: auto; }
.isi-auth { flex: 1; display: flex; align-items: center; padding-block: 32px; }
.isi-auth > * { width: 100%; max-width: 440px; }
.catatan { font-size: 14px; color: var(--teks-2); }
.kanan { position: relative; overflow: hidden; background: var(--langit); }
.kanan::before { content: ''; position: absolute; width: 150%; aspect-ratio: 1; left: 12%; top: 46%; border-radius: 50%; background: var(--biji); }
.kanan img { position: absolute; left: 14%; bottom: -6%; height: 100%; width: auto; max-width: none; }
@media (max-width: 900px) { .bagi { grid-template-columns: 1fr; } .kanan { display: none; } }
</style>
