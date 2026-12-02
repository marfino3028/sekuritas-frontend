<template>
  <div>
    <section class="relative h-[360px] lg:h-[480px] overflow-hidden">
      <img src="/images/hamztech/banner/contact-us.jpg" alt="" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-hero-fade"></div>
      <div class="relative h-full flex flex-col items-center justify-center text-center px-4 text-white">
        <p class="text-sm lg:text-base font-bold uppercase tracking-brand text-accent-500 mb-3">Get In Touch</p>
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold tracking-[1.5px]">Hubungi Kami</h1>
      </div>
    </section>

    <section class="py-16 lg:py-20">
      <div class="max-w-container mx-auto px-4 md:px-5 lg:px-6">
        <!-- Panel form (biru + input berbayang biru) -->
        <div class="bg-primary-50 rounded-card p-3 lg:p-4 grid lg:grid-cols-2 gap-4">
          <div class="bg-primary-600 rounded-card text-white p-8 lg:p-12 flex flex-col justify-center">
            <p class="text-sm font-bold uppercase tracking-brand mb-2">Contact</p>
            <h2 class="text-3xl font-bold tracking-brand mb-4">Get In Touch</h2>
            <p class="leading-relaxed text-white/85">
              Silakan isi form berikut untuk menghubungi customer service perusahaan kami. Staff kami akan menghubungi
              Anda segera, terima kasih.
            </p>
          </div>
          <form class="p-4 lg:p-8 space-y-5" @submit.prevent="send">
            <input v-for="f in fields" :key="f.key" v-model="form[f.key]" :type="f.type" :placeholder="f.label" required
              class="w-full rounded-input border-0 bg-white shadow-input px-4 py-3 text-sm focus:ring-2 focus:ring-primary-300" />
            <textarea v-model="form.message" rows="4" placeholder="Pesan*" required
              class="w-full rounded-input border-0 bg-white shadow-input px-4 py-3 text-sm focus:ring-2 focus:ring-primary-300"></textarea>
            <button type="submit" class="btn-primary w-full sm:w-auto px-12">KIRIM</button>
            <p v-if="sent" class="text-sm text-up font-semibold">
              Terima kasih, pesan Anda sudah kami terima. Customer service kami akan segera menghubungi Anda.
            </p>
          </form>
        </div>

        <!-- Info kantor -->
        <div class="mt-14 grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div class="md:pr-8 md:border-r border-gray-200">
            <p class="text-sm font-bold uppercase text-primary-500 mb-2">Open Hours</p>
            <p class="text-ink">Senin - Jumat 08:30 - 17:00</p>
          </div>
          <div class="md:px-8 md:border-r border-gray-200">
            <p class="text-sm font-bold uppercase text-primary-500 mb-2">Address</p>
            <p class="text-ink leading-relaxed">{{ BRAND.address }}</p>
          </div>
          <div class="md:pl-8">
            <p class="text-sm font-bold uppercase text-primary-500 mb-2">Email &amp; Telepon</p>
            <p class="text-ink"><a :href="`mailto:${BRAND.email}`" class="hover:text-primary-500">{{ BRAND.email }}</a></p>
            <p class="text-ink"><a :href="BRAND.website" target="_blank" rel="noopener" class="hover:text-primary-500">{{ BRAND.emailMarketing }}</a></p>
            <p class="text-ink"><a :href="BRAND.phoneTel" class="hover:text-primary-500">{{ BRAND.phone }}</a></p>
          </div>
        </div>

        <div class="mt-12 rounded-card overflow-hidden border border-gray-200 aspect-[16/7]">
          <div class="w-full h-full grid place-items-center bg-[url('/images/hamztech/banner/calculator.jpg')] bg-cover bg-center p-8 text-center text-white">
            <div>
              <img src="/logo-white.png" :alt="BRAND.name" class="h-14 w-auto mx-auto mb-4" />
              <p class="text-sm text-white/85 max-w-xs mx-auto">Ini aplikasi demo. Untuk diskusi kebutuhan platform Manajer Investasi Anda, hubungi HamzTech.</p>
              <a :href="BRAND.website" target="_blank" rel="noopener" class="inline-flex mt-5 h-11 px-8 items-center rounded-btn bg-white text-primary-600 text-sm font-semibold">hamztech.my.id</a>
            </div>
          </div>
        </div>

        <!-- Pengaduan nasabah -->
        <div class="mt-16 text-center">
          <h2 class="eyebrow">Customer Complaint Step</h2>
          <p class="h-section mt-2.5 mb-10">Proses Penanganan Pengaduan</p>
          <div class="grid md:grid-cols-3 gap-6 text-left">
            <div v-for="s in complaintSteps" :key="s.no" class="bg-white rounded-card border border-gray-200 shadow-card p-6">
              <span class="w-10 h-10 rounded-full bg-primary-200 text-white font-bold grid place-items-center mb-4">{{ s.no }}</span>
              <p class="text-lg font-bold text-black mb-2">{{ s.title }}</p>
              <p class="text-sm leading-relaxed text-ink">{{ s.text }}</p>
            </div>
          </div>
          <p class="mt-8 text-sm text-ink">
            Pengaduan juga dapat disampaikan ke Kontak OJK 157 · WhatsApp +62 811-5715-7157 · waspadainvestasi@ojk.go.id
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'public' })
useHead({ title: 'Hubungi Kami — HamzTech Manajer Investasi (Demo)' })

const fields = [
  { key: 'name', label: 'Nama*', type: 'text' },
  { key: 'email', label: 'Alamat Email*', type: 'email' },
  { key: 'phone', label: 'No. Telepon*', type: 'tel' },
  { key: 'subject', label: 'Subyek*', type: 'text' },
] as const

const form = reactive<Record<string, string>>({ name: '', email: '', phone: '', subject: '', message: '' })
const sent = ref(false)

// Demo: belum ada endpoint kontak di API — pesan hanya dikonfirmasi di layar.
const send = () => {
  sent.value = true
  Object.keys(form).forEach((k) => (form[k] = ''))
}

const complaintSteps = [
  { no: 1, title: 'Penerimaan Pengaduan', text: 'Tahapan awal di mana perusahaan menerima dan mencatat pengaduan dari nasabah.' },
  { no: 2, title: 'Penanganan Pengaduan', text: 'Perusahaan menindaklanjuti pengaduan melalui proses pemeriksaan dan analisis internal.' },
  { no: 3, title: 'Penyelesaian Pengaduan', text: 'Tahap akhir dari proses pengaduan, di mana perusahaan memberikan tanggapan resmi kepada nasabah.' },
]
</script>
