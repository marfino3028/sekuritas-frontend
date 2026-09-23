// Konten brand PT LiF Manajemen Investasi (sumber: lif-investasi.co.id, lihat sekuritas-infra/DESIGN_LIF.md).
// Dipakai header/footer, beranda, dan halaman Tentang Kami / Hubungi Kami.

export const LIF = {
  legalName: 'PT LiF Manajemen Investasi',
  ojkStatement: 'PT LiF Manajemen Investasi berizin dan diawasi oleh Otoritas Jasa Keuangan (OJK).',
  address: 'Menara Batavia Lantai 6 Unit 3A Jl. K.H. Mas Mansyur No. 126 Jakarta Pusat, 10220',
  phone: '(021) 2253 5128',
  phoneTel: 'tel:02122535128',
  email: 'info@lif-investasi.co.id',
  emailMarketing: 'marketing@lif-investasi.co.id',
  hours: "08:30 - 17:00 (Senin - Jum'at)",
  mapsEmbed:
    'https://maps.google.com/maps?q=-6.2107469,106.8156457&z=16&output=embed',
  social: {
    instagram: 'https://www.instagram.com/lif.investasi/',
    linkedin: 'https://www.linkedin.com/in/pt-lif-manajemen-investasi-b161b4347/',
    youtube: 'https://www.youtube.com/@LiFManajemenInvestasi',
  },
  youtubeId: 'epHL9OzW774',
}

// Ikon SVG (path, viewBox 24) untuk top bar & footer
export const SOCIAL_ICONS = {
  instagram:
    'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2zm-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z',
  linkedin:
    'M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79zM6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z',
  youtube:
    'M10 15l5.19-3L10 9v6zm11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z',
}

// Foto kartu produk per kode reksa dana (sama dengan beranda situs LiF)
const FUND_IMAGES: Record<string, string> = {
  LMM: '/images/lif/produk/lif-mm.jpg',
  LTFI: '/images/lif/produk/lif-tfi.jpg',
  LBP: '/images/lif/produk/lif-bp.jpg',
  LBO: '/images/lif/produk/lif-bo.jpg',
}
export const fundImage = (code?: string | null) => (code && FUND_IMAGES[code]) || '/images/lif/banner/calculator.jpg'

export interface LifFund {
  id: number
  fund_code: string
  name: string
  fund_type: string
  fund_type_label: string
  nav_per_unit: number
  nav_date: string
  nav_change_pct: number | null
  performance_1yr: number
}

// Daftar reksa dana dimuat sekali lalu dibagi header, footer & beranda.
export const useLifFunds = () => {
  const funds = useState<LifFund[]>('lif-funds', () => [])
  const loaded = useState('lif-funds-loaded', () => false)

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
        // Urutan seed = urutan widget NAB situs LiF (Bond Plus, Theologia, Money Market, Balanced Optima)
        .sort((a: LifFund, b: LifFund) => a.id - b.id)
    } catch {
      loaded.value = false
    }
  }

  return { funds, load }
}
