<template>
  <div>
    <header class="kepala-halaman">
      <h1>Hubungi kami</h1>
      <p>Formulir ini contoh layanan nasabah. Untuk membicarakan platform untuk perusahaan Anda, hubungi HamzTech di <a :href="BRAND.website" target="_blank" rel="noopener">hamztech.my.id</a>.</p>
    </header>

    <section class="dua" aria-label="Formulir dan kontak">
      <form @submit.prevent="send">
        <h2>Kirim pesan</h2>
        <div v-for="f in fields" :key="f.key">
          <label :for="`k-${f.key}`">{{ f.label }}</label>
          <input :id="`k-${f.key}`" v-model="form[f.key]" :type="f.type" :autocomplete="f.auto" required />
        </div>
        <div>
          <label for="k-pesan">Pesan</label>
          <textarea id="k-pesan" v-model="form.message" rows="5" required></textarea>
        </div>
        <button type="submit" class="btn-cta">Kirim pesan</button>
        <p v-if="sent" role="status" class="kabar">Formulirnya berfungsi, tetapi di demo ini pesannya tidak dikirim ke siapa pun. Untuk bertanya sungguhan, buka hamztech.my.id.</p>
      </form>

      <aside>
        <h2>Kontak contoh</h2>
        <dl>
          <div><dt>Email</dt><dd><a :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a></dd></div>
          <div><dt>Jam layanan</dt><dd>{{ BRAND.hours }}</dd></div>
          <div><dt>Kantor</dt><dd>{{ BRAND.address }}</dd></div>
        </dl>
      </aside>
    </section>

    <section class="aduan" aria-labelledby="judul-aduan">
      <h2 id="judul-aduan">Kalau nasabah mengadu</h2>
      <ol>
        <li v-for="s in complaintSteps" :key="s.title"><h3>{{ s.title }}</h3><p>{{ s.text }}</p></li>
      </ol>
      <p class="ojk">Pada layanan nyata, pengaduan juga dapat disampaikan ke Kontak OJK 157 atau WhatsApp 081 157 157 157.</p>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Hubungi kami | HamzTech Reksa Dana (Demo)' })

const fields = [
  { key: 'name', label: 'Nama', type: 'text', auto: 'name' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email' },
  { key: 'phone', label: 'Nomor telepon', type: 'tel', auto: 'tel' },
  { key: 'subject', label: 'Perihal', type: 'text', auto: 'off' },
] as const

const form = reactive<Record<string, string>>({ name: '', email: '', phone: '', subject: '', message: '' })
const sent = ref(false)

// Demo: API tidak punya endpoint kontak, jadi layar mengatakan apa adanya.
const send = () => {
  sent.value = true
  Object.keys(form).forEach((k) => (form[k] = ''))
}

const complaintSteps = [
  { title: 'Diterima', text: 'Pengaduan dicatat bersama waktu masuk dan data nasabah.' },
  { title: 'Diperiksa', text: 'Tim menelusuri transaksi atau dokumen yang dipersoalkan.' },
  { title: 'Dijawab', text: 'Nasabah menerima tanggapan resmi dan langkah penyelesaiannya.' },
]
</script>

<style scoped>
.kepala-halaman a { font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
h2 { font-weight: 900; font-size: clamp(1.75rem, 3vw, 2.75rem); letter-spacing: -.035em; line-height: 1; }
.dua { display: grid; grid-template-columns: 7fr 5fr; gap: 40px clamp(24px, 5vw, 80px); padding: clamp(48px, 7vw, 104px) var(--tepi); align-items: start; }
form { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
form h2, form > div:nth-of-type(5), form .btn-cta, .kabar { grid-column: 1 / -1; }
label { display: block; font-weight: 700; margin-bottom: 6px; }
input, textarea { width: 100%; border: 2px solid #8793a8; border-radius: 10px; padding: 13px 14px; font-size: 1rem; }
input:focus, textarea:focus { border-color: #0f5fd9; box-shadow: none; }
.btn-cta { justify-self: start; min-height: 56px; }
.kabar { background: var(--muda); border-radius: 10px; padding: 16px 18px; font-weight: 500; }
aside { background: var(--kuning); border-radius: 18px; padding: clamp(24px, 3vw, 44px); }
dl { margin-top: 28px; display: grid; gap: 20px; }
dt { font-size: 1rem; }
dd { font-weight: 700; font-size: 1.25rem; overflow-wrap: anywhere; }
.aduan { background: var(--muda); padding: clamp(48px, 7vw, 104px) var(--tepi); }
ol { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px clamp(24px, 4vw, 64px); margin: 36px 0; }
li h3 { font-weight: 800; font-size: 1.5rem; letter-spacing: -.03em; }
li p, .ojk { font-size: var(--langkah-isi); line-height: 1.55; margin-top: 6px; }
@media (max-width: 767px) { .dua, form, ol { grid-template-columns: 1fr; } form > * { grid-column: 1 / -1; } .btn-cta { justify-self: stretch; } }
</style>
