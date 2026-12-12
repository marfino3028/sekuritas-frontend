<template>
  <div>
    <KepalaHalaman judul="Kontak dan pengaduan" :keterangan="`Kantor buka Senin sampai Jumat, 08.30–17.00. Telepon ${LIF.phone}.`" />

    <div class="wadah dua">
      <section aria-labelledby="judul-tulis">
        <h2 id="judul-tulis" class="h-section">Tulis pesan</h2>
        <form v-if="!sent" @submit.prevent="send">
          <label v-for="f in fields" :key="f.key"><span>{{ f.label }}</span><input v-model="form[f.key]" :type="f.type" :name="f.key" :autocomplete="f.auto" required class="kolom-isian" /></label>
          <label class="penuh"><span>Pesan</span><textarea v-model="form.message" name="message" rows="5" required class="kolom-isian"></textarea></label>
          <button type="submit" class="tombol">Kirim pesan</button>
          <p class="kecil">Ini situs demo: pesan tidak benar-benar dikirim ke LiF.</p>
        </form>
        <div v-else class="terkirim" role="status">
          <h3 class="judul-kecil">Pesan contoh sudah diterima</h3>
          <p class="isi">Di situs sungguhan, layanan nasabah LiF akan menghubungi Anda lewat email atau telepon. Pada demo ini pesan tidak disimpan.</p>
          <button type="button" class="tombol tombol-garis" @click="sent = false">Tulis pesan lain</button>
        </div>
      </section>

      <section class="kantor" aria-labelledby="judul-kantor">
        <h2 id="judul-kantor" class="h-section">Kantor</h2>
        <p class="isi">Menara Batavia Lantai 6 Unit 3A, Jl. K.H. Mas Mansyur No. 126, Jakarta Pusat 10220</p>
        <p class="isi surel"><a :href="LIF.phoneTel" class="taut">{{ LIF.phone }}</a><a :href="`mailto:${LIF.email}`" class="taut">{{ LIF.email }}</a><a :href="`mailto:${LIF.emailMarketing}`" class="taut">{{ LIF.emailMarketing }}</a></p>
        <iframe :src="LIF.mapsEmbed" title="Peta lokasi kantor PT LiF Manajemen Investasi" loading="lazy"></iframe>
        <a class="taut" href="https://www.google.com/maps?q=-6.2107469,106.8156457" target="_blank" rel="noopener">Buka di Google Maps</a>
      </section>
    </div>

    <section class="aduan">
      <div class="wadah">
        <h2 v-tumbuh class="judul">Bila Anda ingin mengadu</h2>
        <ol><li v-for="(s, i) in complaintSteps" :key="s.title" v-tumbuh="i * 80"><h3 class="judul-kecil">{{ s.title }}</h3><p class="isi">{{ s.text }}</p></li></ol>
        <p class="isi">Pengaduan juga bisa disampaikan ke OJK: telepon 157, WhatsApp <a href="https://wa.me/6281157157157" target="_blank" rel="noopener">0811-5715-7157</a>, atau waspadainvestasi@ojk.go.id.</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Kontak dan pengaduan | Demo LiF' })

const fields = [
  { key: 'name', label: 'Nama', type: 'text', auto: 'name' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email' },
  { key: 'phone', label: 'Nomor telepon', type: 'tel', auto: 'tel' },
  { key: 'subject', label: 'Perihal', type: 'text', auto: 'off' },
] as const

const form = reactive<Record<string, string>>({ name: '', email: '', phone: '', subject: '', message: '' })
const sent = ref(false)

// Demo: belum ada endpoint kontak di API — pesan hanya dikonfirmasi di layar.
const send = () => {
  sent.value = true
  Object.keys(form).forEach((k) => (form[k] = ''))
}

const complaintSteps = [
  { title: 'Pengaduan diterima', text: 'Perusahaan menerima dan mencatat pengaduan dari nasabah.' },
  { title: 'Pengaduan diperiksa', text: 'Perusahaan menindaklanjuti lewat pemeriksaan dan analisis internal.' },
  { title: 'Tanggapan resmi', text: 'Perusahaan memberikan tanggapan resmi kepada nasabah.' },
]
</script>

<style scoped>
.dua { display: grid; grid-template-columns: 1.15fr 1fr; gap: 64px clamp(32px, 6vw, 110px); padding-block: clamp(56px, 7vw, 104px) var(--jeda); }
form { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 28px; align-items: center; }
label span { display: block; font-size: 16px; margin-bottom: 6px; }
.penuh { grid-column: 1 / -1; }
form .tombol { justify-self: start; }
.terkirim { margin-top: 28px; background: var(--langit); border-radius: 6px; padding: 32px; display: grid; gap: 12px; justify-items: start; }
.kantor { display: grid; gap: 16px; align-content: start; justify-items: start; }
.kantor .isi { max-width: 40ch; }
.surel { display: grid; justify-items: start; }
.surel a { min-height: 40px; display: inline-flex; align-items: center; }
iframe { width: 100%; height: 340px; border: 0; border-radius: 6px; background: var(--langit); }
.aduan { background: var(--biru); color: #fff; }
.aduan .judul, .aduan .judul-kecil, .aduan .isi { color: #fff; }
.aduan .wadah { padding-block: clamp(64px, 8vw, 120px); }
.aduan ol { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 32px; margin: 44px 0 36px; }
.aduan li .isi { margin-top: 6px; max-width: 34ch; }
.aduan a { text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 900px) { .dua, .aduan ol { grid-template-columns: 1fr; } }
@media (max-width: 560px) { form { grid-template-columns: 1fr; } .penuh { grid-column: auto; } form .tombol { width: 100%; } }
</style>
