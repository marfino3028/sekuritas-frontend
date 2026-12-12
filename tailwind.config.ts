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
        ink: { DEFAULT: '#42526A', desc: '#42526A', muted: '#5B6B82', nav: '#0B203A', strong: '#0B203A', article: '#0B203A' },
        surface: { page: '#FFFFFF', soft: '#EEF3F9', muted: '#E3EBF4', hero: '#EEF3F9', result: '#EEF3F9' },
        footer: '#0B203A',
        up: '#1F7A0C',
        down: '#B42318',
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
        heading: '-0.015em',
        eyebrow: '0',
        brand: '-0.01em',
      },
      maxWidth: {
        container: '1280px',
      },
      borderRadius: {
        // Satu bentuk: lingkaran (titik "i" logo) untuk tombol; bidang lain nyaris siku.
        btnsm: '999px',
        btn: '999px',
        input: '6px',
        card: '6px',
        strip: '6px',
        panel: '6px',
        box: '6px',
        xl: '6px',
        '2xl': '6px',
      },
      boxShadow: {
        // Bidang diam tidak berbayang; bayangan hanya untuk yang benar-benar mengambang.
        card: '0 0 #0000',
        'card-hover': '0 10px 28px rgba(11,32,58,.12)',
        soft: '0 0 #0000',
        strip: '0 0 #0000',
        cta: '0 0 #0000',
        input: '0 0 #0000',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(#1D5191, #1D5191)', // turunan
        'brand-soft': 'linear-gradient(#EEF3F9, #EEF3F9)',
        trust: 'linear-gradient(#1D5191, #1D5191)',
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
