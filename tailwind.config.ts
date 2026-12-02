import type { Config } from 'tailwindcss'

// ============================================================
// Design System — HamzTech Reksa Dana (demo)
// Warna merek hamztech.my.id: biru #1673FF / #0B3D91, navy #071A3D, oranye #FF6A00, kuning #FFB000.
// Nama token `primary`(biru) & `accent`(oranye) dipertahankan agar kelas lama ikut.
// ============================================================

const htBlue = {
  50: '#E8F1FF',
  100: '#CFE1FF',
  200: '#A3C6FF',
  300: '#6FA6FF',
  400: '#3F89FF',
  500: '#1673FF', // biru utama: tombol, angka NAB
  600: '#0F5FD9', // hover
  700: '#0B3D91', // biru tua merek
  800: '#0A2E6B',
  900: '#071A3D', // navy footer & judul gelap
}

const htOrange = {
  50: '#FFF1E6',
  100: '#FFDCC2',
  200: '#FFBE8A',
  300: '#FF9F52',
  400: '#FF8526',
  500: '#FF6A00', // aksen utama
  600: '#E05D00',
  700: '#B84C00',
  800: '#8A3900',
  900: '#5C2600',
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
        primary: htBlue,
        accent: htOrange,
        secondary: htOrange,
        teal: htBlue, // alias pengaman kelas teal-* lama
        brand: { logo: '#0B3D91', navy: '#071A3D' },
        ink: { DEFAULT: '#6B7280', desc: '#6B7280', muted: '#9CA3AF', nav: '#374151', strong: '#1F2937', article: '#333333' },
        surface: { page: '#FFFFFF', soft: '#F9FAFB', muted: '#F3F4F6', hero: '#F9FAFB', result: '#EBF5FF' },
        footer: '#071A3D',
        up: '#39A117',
        down: '#D21818',
        warn: '#FCCD69',
        // Netral lama (dipakai beberapa halaman)
        cream: '#F9FAFB',
        paper: '#FFFFFF',
        sand: '#E5E7EB',
        mist: '#E2E8F0',
      },
      fontFamily: {
                sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        inter: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      letterSpacing: {
        heading: '0.01em',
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
        // bayangan abu standar Tailwind
        card: '0 1px 3px 0 rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1)',
        'card-hover': '0 10px 15px -3px rgba(0,0,0,.1), 0 4px 6px -4px rgba(0,0,0,.1)',
        soft: '0 1px 2px 0 rgba(0,0,0,.05)',
        strip: '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)',
        cta: '0 8px 18px rgba(255, 106, 0,0.25)',
        input: '0 20px 25px -5px #7796BD, 0 8px 10px -6px #7796BD',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #1673FF 0%, #0F5FD9 55%, #071A3D 100%)', // turunan
        'brand-soft': 'linear-gradient(180deg, #FFFFFF 0%, #F9FAFB 100%)',
        trust: 'linear-gradient(135deg, #0F5FD9 0%, #1673FF 100%)',
        'bank-teal': 'linear-gradient(to right, #10B981, #0694A2, #22D3EE)', // kartu rekening bank (asli)
        'bank-dark': 'linear-gradient(to right, #1F2937, #374151, #111827)',
        'hero-fade': 'linear-gradient(0deg, rgba(0,0,0,.6), rgba(0,0,0,.6))', // overlay banner subhalaman
        'hero-tint': 'linear-gradient(0deg, rgba(22, 115, 255,.3), rgba(22, 115, 255,.3)), linear-gradient(0deg, rgba(0,0,0,.3), rgba(0,0,0,.3))',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config
