<template>
  <aside class="pita" aria-label="Keterangan situs demo">
    <p class="wadah">
      <b>Situs demo buatan HamzTech.</b>
      Bukan situs resmi PT LiF Manajemen Investasi, yang beralamat di
      <a href="https://lif-investasi.co.id" target="_blank" rel="noopener">lif-investasi.co.id</a>.
    </p>
  </aside>
</template>

<style scoped>
.pita { background: var(--biji); color: var(--navy); font-size: 16px; line-height: 1.35; }
.pita p { padding-block: 9px; }
.pita b { font-weight: 600; }
.pita a { text-decoration: underline; text-underline-offset: 3px; }
@media (max-width: 640px) { .pita { font-size: 14px; } }
</style>
