<template>
  <div class="p-4 lg:p-8 max-w-3xl mx-auto">
    <!-- Hero -->
    <div class="relative overflow-hidden bg-brand-gradient rounded-card shadow-card p-6 lg:p-8 mb-6 text-white">
      <div class="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-white/10 blur-2xl"></div>
      <div class="absolute -bottom-12 -left-6 w-36 h-36 rounded-full bg-accent-300/20 blur-2xl"></div>
      <div class="relative">
        <span class="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold tracking-wide mb-4">Pembukaan Rekening</span>
        <h1 class="text-3xl lg:text-4xl font-display font-extrabold tracking-tight">{{ showChoice ? 'Pilih Metode Verifikasi' : 'Status Verifikasi' }}</h1>
        <p class="text-white/80 text-sm mt-2 max-w-md">
          {{ showChoice ? 'Verifikasi identitas sekali untuk mulai berinvestasi reksa dana di Danapathi.' : 'Pantau proses pembukaan rekening reksa dana Anda.' }}
        </p>
      </div>
    </div>

    <div v-if="loading" class="py-16 text-center text-sm text-slate-400">Memuat…</div>

    <!-- ===== Pilih metode ===== -->
    <template v-else-if="showChoice">
      <div v-if="kyc?.status === 'rejected'" class="mb-5 p-4 rounded-card border border-red-100 bg-red-50 text-sm text-red-700">
        <p class="font-semibold">Pengajuan sebelumnya belum disetujui.</p>
        <p v-if="kyc.rejected_reason" class="mt-0.5">Catatan tim Operasional: {{ kyc.rejected_reason }}</p>
        <p class="mt-0.5">Silakan ajukan ulang dengan salah satu metode di bawah.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-4">
        <NuxtLink v-for="m in methods" :key="m.key" :to="m.to"
          class="group flex flex-col bg-white rounded-card border p-5 lg:p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover"
          :class="m.primary ? 'border-primary-200 ring-1 ring-primary-100' : 'border-slate-100'">
          <div class="flex items-start justify-between gap-3 mb-4">
            <div class="w-12 h-12 rounded-xl grid place-items-center" :class="m.primary ? 'bg-brand-gradient text-white' : 'bg-primary-50 text-primary-600'">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="m.icon" /></svg>
            </div>
            <span class="rounded-full px-2.5 py-1 text-[11px] font-semibold" :class="m.primary ? 'bg-accent-50 text-accent-700' : 'bg-slate-100 text-slate-600'">{{ m.badge }}</span>
          </div>
          <h2 class="text-lg font-display font-extrabold tracking-tight text-slate-900">{{ m.title }}</h2>
          <p class="text-sm text-slate-500 mt-1">{{ m.desc }}</p>
          <ul class="mt-4 space-y-2 flex-1">
            <li v-for="p in m.points" :key="p" class="flex items-start gap-2 text-sm text-slate-700">
              <svg class="w-4 h-4 mt-0.5 flex-shrink-0 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
              {{ p }}
            </li>
          </ul>
          <span class="mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition"
            :class="m.primary ? 'bg-brand-gradient text-white shadow-card' : 'border border-primary-200 text-primary-700 group-hover:bg-primary-50'">
            {{ m.cta }}
            <svg class="w-4 h-4 transition group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" /></svg>
          </span>
        </NuxtLink>
      </div>

      <div class="mt-5 rounded-card bg-slate-50 border border-slate-100 p-4 text-xs text-slate-500 leading-relaxed">
        <p class="font-semibold text-slate-700 mb-1">Siapkan sebelum mulai</p>
        e-KTP asli, NPWP (bila ada), dan buku tabungan / tangkapan layar m-banking atas nama sendiri.
        Data Anda hanya dipakai untuk pembukaan rekening reksa dana dan pendaftaran SID ke KSEI sesuai ketentuan OJK.
      </div>
    </template>

    <!-- ===== Status pengajuan ===== -->
    <template v-else-if="kyc">
      <div class="bg-white rounded-card border border-slate-100 shadow-card p-6 lg:p-8">
        <ol class="relative space-y-6">
          <li v-for="(s, i) in timeline" :key="s.title" class="flex gap-4">
            <div class="flex flex-col items-center">
              <span class="w-8 h-8 rounded-full grid place-items-center text-xs font-bold"
                :class="s.state === 'done' ? 'bg-emerald-500 text-white' : s.state === 'current' ? 'bg-primary-600 text-white ring-4 ring-primary-100' : 'bg-slate-100 text-slate-400'">
                <svg v-if="s.state === 'done'" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" /></svg>
                <span v-else>{{ i + 1 }}</span>
              </span>
              <span v-if="i < timeline.length - 1" class="w-px flex-1 mt-2" :class="s.state === 'done' ? 'bg-emerald-200' : 'bg-slate-200'"></span>
            </div>
            <div class="pb-1">
              <p class="text-sm font-semibold" :class="s.state === 'todo' ? 'text-slate-400' : 'text-slate-900'">{{ s.title }}</p>
              <p class="text-sm mt-0.5" :class="s.state === 'todo' ? 'text-slate-400' : 'text-slate-500'">{{ s.desc }}</p>
            </div>
          </li>
        </ol>

        <div v-if="kyc.ekyc" class="mt-8 rounded-xl border border-slate-200 overflow-hidden">
          <div class="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <span class="text-sm font-semibold text-slate-800">Skor verifikasi otomatis (eKYC)</span>
            <span class="text-2xl font-bold text-primary-700">{{ kyc.ekyc.final_score }}<span class="text-sm text-slate-400">/100</span></span>
          </div>
          <div class="p-4 space-y-2 text-sm">
            <div class="flex justify-between items-center gap-3"><span class="text-slate-500">Keterbacaan e-KTP</span><ScoreBadge :score="kyc.ekyc.ocr_score" :min="thr.ocr" /></div>
            <div class="flex justify-between items-center gap-3"><span class="text-slate-500">Keaslian wajah</span><ScoreBadge :score="kyc.ekyc.liveness_score" :min="thr.liveness" /></div>
            <div class="flex justify-between items-center gap-3"><span class="text-slate-500">Kecocokan wajah</span><ScoreBadge :score="kyc.ekyc.face_match_score" :min="thr.face_match" /></div>
            <p class="pt-2 border-t border-slate-100 text-slate-600">Hasil AI: <b>{{ decisionLabel(kyc.ekyc.decision) }}</b> (lolos otomatis bila skor ≥ {{ thr.auto_approve }}).</p>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink v-if="kyc.sid_status === 'active'" to="/produk" class="px-6 py-3 bg-brand-gradient text-white text-sm font-semibold rounded-xl shadow-card">Mulai Investasi</NuxtLink>
          <NuxtLink to="/dashboard" class="px-6 py-3 text-sm font-semibold rounded-xl"
            :class="kyc.sid_status === 'active' ? 'border border-slate-200 text-slate-700' : 'bg-brand-gradient text-white shadow-card'">Ke Dashboard</NuxtLink>
        </div>
      </div>
    </template>

    <p v-if="error" class="mt-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import ScoreBadge from '~/components/ui/ScoreBadge.vue'

definePageMeta({ middleware: 'auth' })

const { get } = useApi()

const loading = ref(true)
const error = ref('')
const kyc = ref<any>(null)
const thr = ref({ ocr: 70, liveness: 80, face_match: 80, auto_approve: 85, min_reject: 50 })

// Belum pernah mengirim pengajuan (baris kyc bisa ada dari unggah dokumen yang belum disubmit) atau ditolak → pilih metode
const showChoice = computed(() => !kyc.value || !kyc.value.submitted_at || kyc.value.status === 'rejected')

const methods = [
  {
    key: 'otomatis', to: '/pembukaan-rekening/ekyc', primary: true, badge: 'Hasil instan',
    title: 'Verifikasi Otomatis (eKYC)',
    desc: 'Scan e-KTP, swafoto, dan tanda tangan digital. AI memeriksa identitas Anda saat itu juga.',
    points: ['Data e-KTP terisi otomatis oleh AI', 'Cek keaslian & kecocokan wajah dengan e-KTP', 'Skor langsung tampil, lolos = langsung disetujui'],
    cta: 'Mulai Verifikasi Otomatis',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    key: 'manual', to: '/pembukaan-rekening/ekyc?metode=manual', primary: false, badge: 'Maks. 1×24 jam kerja',
    title: 'Verifikasi Manual',
    desc: 'Isi data dan unggah foto e-KTP, swafoto, serta tanda tangan. Diperiksa langsung oleh tim Operasional Danapathi.',
    points: ['Isi formulir data diri sendiri', 'Dokumen dicek petugas Operasional', 'Hasil dikirim lewat email'],
    cta: 'Pilih Verifikasi Manual',
    icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  },
]

const fmtDate = (d?: string | null) => (d ? new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '')
const decisionLabel = (d: string) => ({ approved: 'lolos verifikasi otomatis', review: 'perlu dicek tim Operasional', rejected: 'belum lolos otomatis, diperiksa manual' } as Record<string, string>)[d] || d

const timeline = computed(() => {
  const k = kyc.value || {}
  const approved = k.status === 'approved'
  const sidActive = k.sid_status === 'active'
  return [
    { title: 'Pengajuan dikirim', desc: fmtDate(k.submitted_at) || 'Data pembukaan rekening diterima.', state: 'done' },
    approved
      ? { title: 'Identitas terverifikasi', desc: k.auto_approved ? `Lolos verifikasi otomatis (eKYC) · ${fmtDate(k.reviewed_at)}` : `Disetujui tim Operasional · ${fmtDate(k.reviewed_at)}`, state: 'done' }
      : { title: 'Verifikasi identitas', desc: 'Sedang diperiksa tim Operasional, maksimal 1×24 jam kerja.', state: 'current' },
    sidActive
      ? { title: 'SID & rekening reksa dana aktif', desc: `SID ${k.sid_number}`, state: 'done' }
      : { title: 'Pendaftaran SID ke KSEI', desc: 'Tim Operasional mendaftarkan data Anda ke KSEI (S-INVEST) untuk penerbitan SID & IFUA.', state: approved ? 'current' : 'todo' },
    { title: 'Siap berinvestasi', desc: sidActive ? 'Rekening siap dipakai membeli reksa dana.' : 'Anda akan menerima email saat rekening siap.', state: sidActive ? 'done' : 'todo' },
  ]
})

onMounted(async () => {
  try {
    const res = await get<any>('/kyc')
    kyc.value = res?.data ?? null
    if (res?.data?.thresholds) thr.value = { ...thr.value, ...res.data.thresholds }
  } catch (e: any) {
    error.value = e?.data?.message || 'Gagal memuat status verifikasi.'
  } finally {
    loading.value = false
  }
})

useHead({ title: 'Verifikasi Akun — Danapathi' })
</script>
