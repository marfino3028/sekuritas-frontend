import type { Config } from 'tailwindcss'

// ============================================================
// Design System — PT LiF Manajemen Investasi
// Sumber: CSS asli lif-investasi.co.id (lihat sekuritas-infra/DESIGN_LIF.md).
// Biru LiF = judul/tombol/angka NAB, oranye (titik "i" logo) = aksen, navy = footer.
// Nama token `primary`(biru) & `accent`(oranye) dipertahankan agar kelas lama ikut.
// ============================================================

// Semua langkah ada di CSS situs (rumus situs: 50–400 campur putih, 600–900 digelapkan)
const lifBlue = {
  50: '#D1DCE9',
  100: '#A4B9D3',
  200: '#7796BD',
  300: '#4A73A7',
  400: '#33629C',
  500: '#1D5191', // biru utama: eyebrow, tombol, angka NAB
  600: '#1A4882', // hover tombol, panel biru
  700: '#174074',
  800: '#113057',
  900: '#0B203A', // navy footer & judul gelap
}

// Oranye logo. 50–300 & 800 = turunan dengan rumus yang sama
const lifOrange = {
  50: '#FAE3D5',
  100: '#F5C8AB',
  200: '#F1AC81',
  300: '#EC9157',
  400: '#EA8342',
  500: '#E8762E', // aksen utama
  600: '#D06A29', // hover
  700: '#B95E24',
  800: '#8B461B',
  900: '#5C2F12',
}

export default {
  content: [
    './components/**/*.{js,vue,ts}',
    './layouts/**/*.vue',
    './pages/**/*.vue',
    './plugins/**/*.{js,ts}',
    './app.vue',
    './error.vue',
  ],
  theme: {
    extend: {
      colors: {
        primary: lifBlue,
        accent: lifOrange,
        secondary: lifOrange,
        teal: lifBlue, // alias pengaman kelas teal-* lama
        brand: { logo: '#004AAD', navy: '#0B203A' },
        ink: { DEFAULT: '#6B7280', desc: '#6B7280', muted: '#9CA3AF', nav: '#374151', strong: '#1F2937', article: '#333333' },
        surface: { page: '#FFFFFF', soft: '#F9FAFB', muted: '#F3F4F6', hero: '#F9FAFB', result: '#EBF5FF' },
        footer: '#0B203A',
        up: '#39A117',
        down: '#D21818',
        warn: '#FCCD69',
        // Netral lama (dipakai beberapa halaman) → netral abu Tailwind ala LiF
        cream: '#F9FAFB',
        paper: '#FFFFFF',
        sand: '#E5E7EB',
        mist: '#E2E8F0',
      },
      fontFamily: {
        // Situs memakai Futura Bk BT (komersial) → Jost = pengganti bebas yang mirip
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['Jost', 'sans-serif'],
      },
      letterSpacing: {
        heading: '0.025em', // LiF: judul tracking-wide, bukan negatif
        eyebrow: '0.025em',
        brand: '0.025em',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        btnsm: '8px',
        btn: '12px',
        input: '8px',
        card: '8px',
        strip: '16px',
        panel: '16px',
        box: '16px',
      },
      boxShadow: {
        // bayangan abu standar Tailwind (gaya LiF, tidak di-tint)
        card: '0 1px 3px 0 rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1)',
        'card-hover': '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)',
        soft: '0 1px 2px 0 rgba(0,0,0,.05)',
        strip: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)',
        cta: '0 8px 18px rgba(232,118,46,0.25)',
        input: '0 20px 25px -5px #7796BD, 0 8px 10px -6px #7796BD',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #1D5191 0%, #1A4882 55%, #0B203A 100%)', // turunan
        'brand-soft': 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
        trust: 'linear-gradient(135deg, #1A4882 0%, #1D5191 100%)',
        'bank-teal': 'linear-gradient(to right, #10B981, #0694A2, #22D3EE)', // kartu rekening bank (asli)
        'bank-dark': 'linear-gradient(to right, #1F2937, #374151, #111827)',
        'hero-fade': 'linear-gradient(0deg, rgba(0,0,0,.6), rgba(0,0,0,.6))', // overlay banner subhalaman
        'hero-tint': 'linear-gradient(0deg, rgba(29,81,145,.3), rgba(29,81,145,.3)), linear-gradient(0deg, rgba(0,0,0,.3), rgba(0,0,0,.3))',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config
