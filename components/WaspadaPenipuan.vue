<template>
  <section id="waspada" class="waspada" aria-labelledby="judul-waspada">
    <div class="wadah dalam">
      <div>
        <h2 id="judul-waspada" class="judul-kecil">Waspada penipuan yang mengatasnamakan LiF</h2>
        <p class="isi">
          Kontak resmi hanya {{ LIF.phone }}, {{ LIF.email }}, dan {{ LIF.emailMarketing }}.
        </p>
      </div>
      <details>
        <summary>Baca lima langkah menghindarinya</summary>
        <ul>
          <li v-for="p in poin" :key="p">{{ p }}</li>
        </ul>
      </details>
    </div>
  </section>
</template>

<script setup lang="ts">
// Teks peringatan resmi dari lif-investasi.co.id. Dulu berupa modal yang menutupi layar pertama.
const poin = [
  'Jangan berikan informasi identitas pribadi, keuangan, atau perbankan Anda kepada pihak yang tidak Anda kenal pasti.',
  'Jangan sembarang klik tautan, membuka lampiran, atau mengunduh file dari pengirim yang tidak Anda kenali.',
  'Terapkan prinsip kehati-hatian sebelum berinvestasi dan bertransaksi pada alternatif investasi apa pun.',
  'Agar terhindar dari modus penipuan yang mengatasnamakan PT LiF Manajemen Investasi, kami himbau untuk mengecek dan menghubungi kontak/akun resmi PT LiF Manajemen Investasi.',
  'Apabila menemukan akun/nomor kontak tidak resmi yang mengatasnamakan PT LiF Manajemen Investasi, harap lapor ke pihak berwenang SATGAS WASPADA INVESTASI OJK dan kepolisian.',
]
</script>

<style scoped>
.waspada { background: var(--langit); scroll-margin-top: 90px; }
.dalam { display: grid; grid-template-columns: 1fr 1fr; gap: 24px clamp(24px, 5vw, 80px); padding-block: 40px; align-items: start; }
.dalam .isi { margin-top: 8px; }
summary { min-height: 44px; display: flex; align-items: center; cursor: pointer; font-weight: 500; font-size: 17px; color: var(--biru); text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 1.5px; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: ''; width: 12px; height: 12px; margin-left: 12px; border-radius: 50%; background: var(--biji); transition: transform 0.3s var(--ease); }
details[open] summary::after { transform: scale(0.5); }
summary:hover { color: var(--navy); }
ul { margin-top: 12px; display: grid; gap: 12px; list-style: disc; padding-left: 20px; font-size: 16px; line-height: 1.5; }
ul ::marker { color: var(--biji); }
@media (max-width: 820px) { .dalam { grid-template-columns: 1fr; gap: 12px; padding-block: 32px; } }
</style>
