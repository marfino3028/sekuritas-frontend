import type { Config } from 'tailwindcss'

// ============================================================
// Design System — Lotus Andalan Sekuritas (demo)
// Warna dari logo lotussekuritas.com: navy #252B61, hijau #9BCA41, font Inter.
// Sumber: CSS asli danapathi.co.id (lihat sekuritas-infra/DESIGN_DANAPATHI.md).
// Navy = semua teks/judul/tombol utama, hijau = aksen kecil (CTA, angka naik).
// Nama token `primary`(navy) & `accent`(hijau) dipertahankan agar kelas lama ikut.
// ============================================================

const navy = {
  50: '#EEF0F8',
  100: '#DADEEF',
  200: '#B5BCDD',
  300: '#8891C2',
  400: '#5A649F',
  500: '#3A4485', // link
  600: '#2D3577', // tombol utama / judul section
  700: '#262D68', // tab aktif
  800: '#252B61', // navy logo Lotus
  900: '#1C2150', // heading
}

const green = {
  50: '#F3F9E8',
  100: '#E3F1C9',
  200: '#CBE59A',
  300: '#B2D86C',
  400: '#9BCA41', // hijau logo Lotus
  500: '#89B935', // aksen utama (tombol Open Account)
  600: '#74A02A', // hover / teks hijau di latar putih
  700: '#5E8322',
  800: '#48651A',
  900: '#334812',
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
        primary: navy,
        accent: green,
        teal: navy, // alias pengaman kelas teal-* lama
        ink: { DEFAULT: '#617286', desc: '#5F7084', muted: '#64748B' },
        surface: { page: '#F9FAFB', soft: '#F8FAFC', hero: '#F5F7FB' },
        footer: '#252B61',
        up: '#1F8A5B',
        down: '#D84B4B',
        warn: '#EBBA45',
        // Netral lama (dipakai beberapa halaman) → netral dingin Lotus
        cream: '#F8FAFC',
        paper: '#FFFFFF',
        sand: '#E5E7EB',
        mist: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      letterSpacing: {
        heading: '-0.04em',
        eyebrow: '0.14em',
      },
      maxWidth: {
        container: '1360px',
      },
      borderRadius: {
        btnsm: '12px',
        btn: '18px',
        input: '16px',
        card: '22px',
        strip: '28px',
        panel: '30px',
        box: '34px',
        '2xl': '18px',
        '3xl': '24px',
      },
      boxShadow: {
        // sangat tipis, di-tint navy (gaya Lotus)
        card: '0 2px 10px rgba(16,47,85,0.04)',
        'card-hover': '0 14px 34px rgba(16,47,85,0.08)',
        soft: '0 4px 18px rgba(15,53,103,0.06)',
        strip: '0 12px 40px rgba(15,23,42,0.08)',
        cta: '0 8px 18px rgba(25,135,84,0.25)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(160deg, #14365F 0%, #0F2F55 100%)',
        'brand-soft': 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)',
        trust: 'linear-gradient(135deg, #0F3D75 0%, #1F4F87 100%)',
        'hero-fade': 'linear-gradient(90deg, rgba(248,249,251,.97) 0%, rgba(248,249,251,.9) 35%, rgba(248,249,251,.62) 55%, rgba(248,249,251,.2) 75%, rgba(248,249,251,0) 100%)',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
} satisfies Config
