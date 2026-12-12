<template>
  <div class="p-4 lg:p-8 max-w-xl mx-auto">
    <NuxtLink :to="isRedeem ? '/portofolio' : fundId ? `/produk/${fundId}` : '/produk'" class="inline-flex items-center gap-1.5 text-sm font-medium text-primary-600 hover:text-primary-800 mb-6 transition-colors">
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
      Kembali
    </NuxtLink>

    <!-- ================= SELESAI ================= -->
    <div v-if="step === 'done'" class="py-2">
      <div class="text-center mb-6">
        <div class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5" :class="paid || isRedeem ? 'bg-green-100' : 'bg-primary-50'">
          <svg class="w-10 h-10" :class="paid || isRedeem ? 'text-green-700' : 'text-primary-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-2xl font-display font-extrabold tracking-[-.025em] text-slate-900 mb-2">
          {{ isRedeem ? 'Permintaan Penjualan Diterima' : paid ? 'Pembayaran Diterima' : 'Pesanan Dibuat' }}
        </h2>
        <p class="text-slate-600">
          <template v-if="isRedeem">Order penjualan diteruskan ke S-INVEST oleh tim Operasional. Dana dikirim ke rekening bank Anda setelah diproses.</template>
          <template v-else-if="paid">Order diteruskan ke S-INVEST oleh tim Operasional. Unit masuk ke portofolio setelah diproses.</template>
          <template v-else>Selesaikan pembayaran sebelum batas waktu agar pesanan diproses.</template>
        </p>
      </div>

      <!-- Instruksi pembayaran (pembelian) -->
      <div v-if="!isRedeem && order" class="bg-white rounded-card border border-slate-100 shadow-card p-6 text-left mb-4 space-y-3">
        <h3 class="font-display font-extrabold tracking-[-.025em] text-slate-900">{{ paid ? 'Ringkasan Pesanan' : 'Instruksi Pembayaran' }}</h3>
        <div v-if="!paid" class="bg-brand-soft ring-1 ring-primary-100 rounded-xl p-4">
          <p class="text-xs text-primary-700 font-semibold mb-1">{{ methodLabel(order.payment?.method) }}</p>
          <div class="flex items-center gap-2">
            <p class="text-2xl font-display font-extrabold tracking-[-.025em] text-primary-800 tracking-wider break-all">{{ order.payment?.payment_code }}</p>
            <button class="text-xs text-accent-700 font-semibold hover:underline" @click="copy(order.payment?.payment_code)">Salin</button>
          </div>
        </div>
        <Row label="No. Order" :value="order.order_number" />
        <Row label="Produk" :value="order.fund_name" />
        <Row label="Nominal" :value="formatIDR(order.amount)" />
        <Row label="Biaya Pembelian" :value="formatIDR(order.fee_amount)" />
        <Row label="Total Pembayaran" :value="formatIDR(order.total_bayar)" strong />
        <Row v-if="!paid" label="Bayar Sebelum" :value="formatDate(order.payment?.expired_at)" danger />
        <ol v-if="!paid && order.payment?.instructions?.steps" class="text-xs text-slate-600 space-y-1 pt-2 border-t border-slate-100">
          <li v-for="s in order.payment.instructions.steps" :key="s">{{ s }}</li>
        </ol>

        <!-- Server demo belum tersambung payment gateway: pembayaran disimulasikan -->
        <div v-if="!paid" class="pt-2">
          <button :disabled="paying" class="w-full py-3 rounded-xl bg-accent-500 text-primary-900 text-sm font-semibold hover:bg-accent-600 disabled:opacity-60" @click="simulatePay">
            {{ paying ? 'Memproses…' : 'Saya Sudah Bayar (Simulasi Demo)' }}
          </button>
          <p class="text-xs text-slate-500 mt-2 text-center">Di produksi, status berubah otomatis dari payment gateway setelah transfer diterima.</p>
        </div>
      </div>

      <!-- Ringkasan penjualan -->
      <div v-if="isRedeem && order" class="bg-white rounded-card border border-slate-100 shadow-card p-6 text-left mb-4 space-y-3">
        <h3 class="font-display font-extrabold tracking-[-.025em] text-slate-900">Ringkasan Penjualan</h3>
        <Row label="No. Order" :value="order.order_number" />
        <Row label="Produk" :value="order.fund_name" />
        <Row label="Unit Dijual" :value="`${Number(order.units_sold).toFixed(4)} unit`" />
        <Row label="Estimasi Dana Diterima" :value="formatIDR(order.net_diterima)" strong />
        <Row label="Estimasi Waktu" :value="order.estimated_dana" />
      </div>

      <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>

      <div class="flex gap-3">
        <NuxtLink to="/transaksi" class="flex-1 border-2 border-accent-500 text-accent-700 font-semibold py-3 rounded-xl hover:bg-accent-50 transition-colors text-center text-sm">
          Lihat Transaksi
        </NuxtLink>
        <NuxtLink to="/portofolio" class="flex-1 bg-primary-600 text-white font-semibold py-3 rounded-xl hover:bg-primary-700 transition-colors text-center text-sm">
          Ke Portofolio
        </NuxtLink>
      </div>
    </div>

    <!-- ================= FORM ================= -->
    <div v-else>
      <div class="relative overflow-hidden bg-brand-gradient rounded-card shadow-card p-6 mb-6 text-white">
        <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold mb-3">
          {{ isRedeem ? 'Transaksi Penjualan' : 'Transaksi Pembelian' }}
        </span>
        <h1 class="text-2xl font-display font-extrabold tracking-[-.025em] mb-1">{{ isRedeem ? 'Jual Reksa Dana' : 'Beli Reksa Dana' }}</h1>
        <p class="text-primary-100 text-sm">{{ isRedeem ? 'Tentukan jumlah unit yang ingin dijual' : 'Isi nominal dan pilih metode pembayaran' }}</p>
      </div>

      <div v-if="fund" class="bg-white rounded-card border border-slate-100 shadow-card p-5 mb-4 flex items-center gap-3">
        <div class="w-11 h-11 rounded-xl flex items-center justify-center text-white font-display font-extrabold tracking-[-.025em] flex-shrink-0 bg-brand-gradient">{{ fund.name?.charAt(0) }}</div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-slate-900 truncate">{{ fund.name }}</p>
          <p class="text-xs text-slate-600">{{ fund.fund_type_label }} • NAB/unit {{ formatNab(fund.nav_per_unit) }}</p>
        </div>
      </div>

      <!-- Beli: nominal -->
      <div v-if="!isRedeem" class="bg-white rounded-card border border-slate-100 shadow-card p-6 mb-4">
        <label class="block text-sm font-semibold text-slate-700 mb-3">Nominal Pembelian</label>
        <div class="relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-500">Rp</span>
          <input v-model="amountInput" type="text" inputmode="numeric" placeholder="0"
            class="w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl text-lg font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 text-right"
            @input="formatAmountInput" />
        </div>
        <div class="flex gap-2 mt-3 flex-wrap">
          <button v-for="q in quickAmounts" :key="q" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all"
            :class="form.amount === q ? 'bg-primary-600 border-primary-600 text-white' : 'border-slate-200 text-slate-600 hover:border-primary-400'"
            @click="setAmount(q)">{{ formatIDR(q) }}</button>
        </div>
        <div v-if="form.amount > 0 && fund" class="mt-4 p-4 bg-brand-soft ring-1 ring-primary-100 rounded-xl text-sm space-y-1">
          <div class="flex justify-between"><span class="text-primary-700">Estimasi Unit</span><span class="font-semibold text-primary-800">{{ estimatedUnits.toFixed(4) }} unit</span></div>
          <div class="flex justify-between text-xs"><span class="text-primary-600">Biaya Pembelian ({{ fund.subscription_fee || 0 }}%)</span><span>{{ formatIDR(buyFee) }}</span></div>
          <div class="flex justify-between"><span class="text-primary-700 font-semibold">Total Pembayaran</span><span class="font-bold text-primary-800">{{ formatIDR(form.amount + buyFee) }}</span></div>
        </div>
      </div>

      <!-- Beli: metode bayar -->
      <div v-if="!isRedeem" class="bg-white rounded-card border border-slate-100 shadow-card p-6 mb-6">
        <label class="block text-sm font-semibold text-slate-700 mb-3">Metode Pembayaran</label>
        <div class="space-y-3">
          <label v-for="m in paymentMethods" :key="m.value" class="flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-all"
            :class="form.payment_method === m.value ? 'border-primary-500 bg-brand-soft ring-1 ring-primary-100' : 'border-slate-200 hover:border-primary-300'">
            <input v-model="form.payment_method" type="radio" :value="m.value" class="mt-0.5 text-primary-600 focus:ring-primary-500" />
            <div>
              <p class="text-sm font-medium text-slate-900">{{ m.label }}</p>
              <p class="text-xs text-slate-600">{{ m.desc }}</p>
            </div>
          </label>
        </div>
      </div>

      <!-- Jual: unit -->
      <div v-if="isRedeem" class="bg-white rounded-card border border-slate-100 shadow-card p-6 mb-6">
        <div class="flex justify-between text-sm mb-3">
          <label class="font-semibold text-slate-700">Jumlah Unit Dijual</label>
          <span class="text-slate-600">Dimiliki: <b>{{ ownedUnits.toFixed(4) }}</b> unit</span>
        </div>
        <input v-model.number="form.units" type="number" min="0" step="0.0001"
          class="w-full px-3 py-3 border border-slate-200 rounded-xl text-lg font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 text-right" />
        <div class="flex gap-2 mt-3">
          <button v-for="p in [25, 50, 100]" :key="p" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 text-slate-600 hover:border-primary-400"
            @click="form.units = Number((ownedUnits * p / 100).toFixed(4))">{{ p === 100 ? 'Semua' : p + '%' }}</button>
        </div>
        <div v-if="form.units > 0 && fund" class="mt-4 p-4 bg-brand-soft ring-1 ring-primary-100 rounded-xl text-sm space-y-1">
          <div class="flex justify-between"><span class="text-primary-700">Estimasi Nilai</span><span class="font-semibold text-primary-800">{{ formatIDR(sellGross) }}</span></div>
          <div class="flex justify-between text-xs"><span class="text-primary-600">Biaya Penjualan ({{ fund.redemption_fee || 0 }}%)</span><span>{{ formatIDR(sellFee) }}</span></div>
          <div class="flex justify-between"><span class="text-primary-700 font-semibold">Estimasi Diterima</span><span class="font-bold text-primary-800">{{ formatIDR(sellGross - sellFee) }}</span></div>
          <p class="text-xs text-primary-600 pt-1">Nilai akhir memakai NAB hari bursa saat order diproses.</p>
        </div>
      </div>

      <p v-if="error" class="mb-4 p-3 bg-red-50 border border-red-100 text-red-600 text-sm rounded-xl">{{ error }}</p>

      <button :disabled="loading" class="w-full py-4 rounded-xl font-bold text-sm transition-all"
        :class="!loading ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-card' : 'bg-slate-200 text-slate-500 cursor-not-allowed'"
        @click="submit">
        {{ loading ? 'Memproses…' : isRedeem ? 'Konfirmasi Penjualan' : 'Konfirmasi Pembelian' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatIDR } from '~/composables/useApi'

definePageMeta({ middleware: 'auth' })

// Baris ringkasan label–nilai
const Row = defineComponent({
  props: { label: String, value: [String, Number], strong: Boolean, danger: Boolean },
  setup: (p) => () => h('div', { class: 'flex justify-between gap-4 text-sm' }, [
    h('span', { class: 'text-slate-600' }, p.label),
    h('span', { class: ['text-right', p.strong ? 'font-bold text-slate-900' : p.danger ? 'font-semibold text-red-600' : 'font-medium text-slate-900'] }, String(p.value ?? '-')),
  ]),
})

const { get, post } = useApi()
const route = useRoute()

const fundId = computed(() => route.query.fund_id as string)
const isRedeem = computed(() => route.query.type === 'redeem')

const step = ref<'form' | 'done'>('form')
const loading = ref(false)
const paying = ref(false)
const paid = ref(false)
const error = ref('')
const fund = ref<any>(null)
const order = ref<any>(null)
const ownedUnits = ref(0)
const amountInput = ref('')

const form = reactive({ amount: 0, payment_method: 'va_bca', units: 0 })
const quickAmounts = [100000, 500000, 1000000, 5000000]
const paymentMethods = [
  { value: 'va_bca', label: 'Virtual Account BCA', desc: 'Transfer via VA BCA' },
  { value: 'va_bni', label: 'Virtual Account BNI', desc: 'Transfer via VA BNI' },
  { value: 'va_bri', label: 'Virtual Account BRI', desc: 'Transfer via VA BRI' },
  { value: 'va_mandiri', label: 'Virtual Account Mandiri', desc: 'Transfer via VA Mandiri' },
  { value: 'qris', label: 'QRIS', desc: 'Scan QR Code via aplikasi dompet digital' },
]
const methodLabel = (m?: string) => paymentMethods.find((x) => x.value === m)?.label || 'Kode Pembayaran'

const buyFee = computed(() => form.amount * ((fund.value?.subscription_fee || 0) / 100))
const estimatedUnits = computed(() => (fund.value?.nav_per_unit ? form.amount / fund.value.nav_per_unit : 0))
const sellGross = computed(() => form.units * (fund.value?.nav_per_unit || 0))
const sellFee = computed(() => sellGross.value * ((fund.value?.redemption_fee || 0) / 100))

const formatNab = (n: number) => Number(n || 0).toLocaleString('id-ID', { minimumFractionDigits: 4, maximumFractionDigits: 4 })
const formatDate = (d?: string) => (d ? new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }) : '-')
const copy = (t?: string) => t && navigator.clipboard?.writeText(t)
const errMsg = (e: any, fallback: string) => e?.data?.message || fallback

const setAmount = (a: number) => { form.amount = a; amountInput.value = a.toLocaleString('id-ID') }
const formatAmountInput = () => {
  form.amount = parseInt(amountInput.value.replace(/\D/g, '')) || 0
  amountInput.value = form.amount > 0 ? form.amount.toLocaleString('id-ID') : ''
}

const submit = async () => {
  error.value = ''
  if (!fund.value) { error.value = 'Produk tidak ditemukan.'; return }
  if (isRedeem.value) {
    if (!(form.units > 0)) { error.value = 'Isi jumlah unit yang ingin dijual.'; return }
    if (form.units > ownedUnits.value + 1e-9) { error.value = 'Unit melebihi kepemilikan Anda.'; return }
  } else if (form.amount < (fund.value.min_subscription || 10000)) {
    error.value = `Minimal pembelian ${formatIDR(fund.value.min_subscription || 10000)}.`; return
  }

  loading.value = true
  try {
    const res: any = isRedeem.value
      ? await post('/transactions/redeem', { fund_id: Number(fundId.value), units: form.units })
      : await post('/transactions/subscribe', { fund_id: Number(fundId.value), amount: form.amount, payment_method: form.payment_method })
    order.value = res.data
    step.value = 'done'
  } catch (e: any) {
    // Contoh: KYC belum disetujui / SID belum aktif / unit tidak cukup
    error.value = errMsg(e, 'Transaksi gagal dibuat.')
  } finally {
    loading.value = false
  }
}

const simulatePay = async () => {
  error.value = ''
  paying.value = true
  try {
    await post('/payment/confirm', { transaction_id: order.value.transaction_id })
    paid.value = true
  } catch (e: any) {
    error.value = errMsg(e, 'Konfirmasi pembayaran gagal.')
  } finally {
    paying.value = false
  }
}

onMounted(async () => {
  if (!fundId.value) return
  try {
    fund.value = (await get<{ data: any }>(`/products/${fundId.value}`)).data
  } catch { fund.value = null }
  if (isRedeem.value) {
    try {
      const pf = await get<{ data: any[] }>('/portfolio')
      const h = (pf.data ?? []).find((p: any) => String(p.fund_id) === String(fundId.value))
      ownedUnits.value = Number(h?.total_units) || 0
    } catch { ownedUnits.value = 0 }
  }
})
</script>
