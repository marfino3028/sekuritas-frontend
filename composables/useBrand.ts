// Konten merek demo HamzTech Reksa Dana (Manajer Investasi fiktif untuk presentasi).
// Dipakai header/footer, beranda, dan halaman Tentang Kami / Hubungi Kami.

export const BRAND = {
  name: 'HamzTech Reksa Dana',
  legalName: 'HamzTech Manajer Investasi (Demo)',
  // Penanda demo: nama dan produk fiktif, bukan Manajer Investasi berizin
  ojkStatement: 'HamzTech Reksa Dana adalah aplikasi demo buatan HamzTech: nama perusahaan, produk, dan angka di situs ini fiktif dan bukan penawaran efek.',
  address: 'Jakarta, Indonesia',
  phone: '(021) 0000 0000',
  phoneTel: 'tel:+622100000000',
  email: 'demo@hamztech.my.id',
  emailMarketing: 'hamztech.my.id',
  hours: 'Senin sampai Jumat, 08.30–17.00',
  website: 'https://hamztech.my.id',
}

// Gambar artikel datang dari API dengan nama berkas tetap; versi di URL melewati cache lama.
export const gambarArtikel = (url?: string | null) =>
  url && url.includes('/images/hamztech/') ? url + (url.includes('?') ? '&' : '?') + 'v=2' : url || ''

export interface FundRingkas {
  id: number
  fund_code: string
  name: string
  fund_type: string
  fund_type_label: string
  risk_label?: string
  nav_per_unit: number
  nav_date: string
  nav_change_pct: number | null
  performance_1yr: number
}

// Data produk demo yang sama dengan seed API. Dipakai sampai API menjawab, supaya beranda tidak kosong.
const DANA_AWAL: FundRingkas[] = [
  { id: 1, fund_code: 'HOP', name: 'HamzTech Obligasi Plus', fund_type: 'fixed_income', fund_type_label: 'Pendapatan Tetap', risk_label: 'Menengah - Rendah', nav_per_unit: 1845.312, nav_date: '2026-09-22', nav_change_pct: 0.03, performance_1yr: 4.12 },
  { id: 2, fund_code: 'HPT', name: 'HamzTech Pendapatan Tetap', fund_type: 'fixed_income', fund_type_label: 'Pendapatan Tetap', risk_label: 'Menengah - Rendah', nav_per_unit: 1532.8841, nav_date: '2026-09-22', nav_change_pct: 0.02, performance_1yr: 5.08 },
  { id: 3, fund_code: 'HPU', name: 'HamzTech Pasar Uang', fund_type: 'money_market', fund_type_label: 'Pasar Uang', risk_label: 'Rendah', nav_per_unit: 1064.2215, nav_date: '2026-09-22', nav_change_pct: 0.01, performance_1yr: 4.85 },
  { id: 4, fund_code: 'HBO', name: 'HamzTech Berimbang Optima', fund_type: 'balanced', fund_type_label: 'Campuran', risk_label: 'Menengah', nav_per_unit: 1186.4472, nav_date: '2026-09-22', nav_change_pct: -0.42, performance_1yr: 9.35 },
]

export const namaDana = (name: string) => name.replace(/^HamzTech\s+/i, '')
export const formatNab = (n: number) => n.toLocaleString('id-ID', { minimumFractionDigits: 4, maximumFractionDigits: 4 })
export const formatRp = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID')
export const formatPersen = (n: number) =>
  (n > 0 ? '+' : n < 0 ? '\u2212' : '') + Math.abs(n).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + '%'

// Daftar reksa dana dimuat sekali lalu dibagi header, footer & beranda.
export const useFunds = () => {
  const funds = useState<FundRingkas[]>('brand-funds', () => [])
  const loaded = useState('brand-funds-loaded', () => false)

  const load = async () => {
    if (loaded.value) return
    loaded.value = true
    try {
      const { get } = useApi()
      const res = await get<any>('/products', { per_page: 20 })
      const list = res?.data?.data ?? res?.data ?? []
      funds.value = list
        .map((f: any) => ({
          ...f,
          nav_per_unit: Number(f.nav_per_unit),
          performance_1yr: Number(f.performance_1yr),
          nav_change_pct: f.nav_change_pct === null || f.nav_change_pct === undefined ? null : Number(f.nav_change_pct),
        }))
        // Urutan = urutan seed
        .sort((a: FundRingkas, b: FundRingkas) => a.id - b.id)
    } catch {
      loaded.value = false
    }
  }

  const dana = computed(() => (funds.value.length ? funds.value : DANA_AWAL))

  return { funds, dana, load }
}
