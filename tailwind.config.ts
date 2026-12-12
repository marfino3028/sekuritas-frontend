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
        ink: { DEFAULT: '#3B475F', desc: '#3B475F', muted: '#5B6780', nav: '#1B2A4A', strong: '#071A3D', article: '#1B2A4A' },
        surface: { page: '#FFFFFF', soft: '#F2F6FD', muted: '#E8EEF8', hero: '#F2F6FD', result: '#E8F1FF' },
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
        sans: ['"Red Hat Text"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Red Hat Display"', '"Red Hat Text"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        heading: '-0.02em',
        eyebrow: '0',
        brand: '-0.01em',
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
      // Permukaan diam tidak berbayang; bayangan hanya untuk yang benar-benar mengambang (menu, dialog).
      boxShadow: {
        card: '0 0 0 1px rgba(7,26,61,.08)',
        'card-hover': '0 0 0 1px rgba(17,105,240,.45)',
        soft: 'none',
        strip: 'none',
        cta: 'none',
        input: '0 0 0 1px rgba(7,26,61,.18)',
        melayang: '0 18px 50px -12px rgba(7,26,61,.35)',
      },
      // Nama lama dipertahankan agar kelas di halaman aplikasi ikut; isinya warna rata, bukan gradasi.
      backgroundImage: {
        'brand-gradient': 'linear-gradient(#0B3D91, #0B3D91)',
        'brand-soft': 'linear-gradient(#F2F6FD, #F2F6FD)',
        'hero-fade': 'linear-gradient(#071A3D, #071A3D)',
        'hero-tint': 'linear-gradient(#0B3D91, #0B3D91)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config
