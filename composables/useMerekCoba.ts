// "Coba dengan merek Anda": nama dan warna yang dipakai potongan aplikasi di beranda.
// Hanya hidup di peramban pengunjung (localStorage), tidak pernah dikirim ke server.
export interface WarnaMerek {
  id: string
  label: string
  bidang: string
  teks: string
  /** Warna yang aman untuk teks dan garis di atas putih */
  diPutih: string
  muda: string
  aksi: string
  aksiTeks: string
}

export const WARNA_MEREK: WarnaMerek[] = [
  { id: 'biru', label: 'Biru', bidang: '#1169F0', teks: '#FFFFFF', diPutih: '#0F5FD9', muda: '#E3EEFE', aksi: '#FF6A00', aksiTeks: '#071A3D' },
  { id: 'hijau', label: 'Hijau', bidang: '#0A6B4E', teks: '#FFFFFF', diPutih: '#0A6B4E', muda: '#DDF1E9', aksi: '#FFB000', aksiTeks: '#071A3D' },
  { id: 'marun', label: 'Marun', bidang: '#96193B', teks: '#FFFFFF', diPutih: '#96193B', muda: '#F9E3E9', aksi: '#FFB000', aksiTeks: '#071A3D' },
  { id: 'arang', label: 'Arang', bidang: '#20262F', teks: '#FFFFFF', diPutih: '#20262F', muda: '#E6E9EE', aksi: '#FF6A00', aksiTeks: '#071A3D' },
  { id: 'jingga', label: 'Jingga', bidang: '#FF6A00', teks: '#071A3D', diPutih: '#B84C00', muda: '#FFEBDD', aksi: '#071A3D', aksiTeks: '#FFFFFF' },
]

const KUNCI = 'merek-coba'

export const useMerekCoba = () => {
  const nama = useState('merek-nama', () => '')
  const warnaId = useState('merek-warna', () => 'biru')

  const warna = computed(() => WARNA_MEREK.find((w) => w.id === warnaId.value) ?? WARNA_MEREK[0])
  const namaTampil = computed(() => nama.value.trim().slice(0, 24) || 'HamzTech')
  const bawaan = computed(() => !nama.value.trim())
  const diubah = computed(() => !bawaan.value || warnaId.value !== 'biru')

  const gaya = computed(() => ({
    '--merek': warna.value.bidang,
    '--merek-teks': warna.value.teks,
    '--merek-putih': warna.value.diPutih,
    '--merek-muda': warna.value.muda,
    '--aksi': warna.value.aksi,
    '--aksi-teks': warna.value.aksiTeks,
  }))

  const muat = () => {
    try {
      const s = JSON.parse(localStorage.getItem(KUNCI) || 'null')
      if (!s) return
      if (typeof s.nama === 'string') nama.value = s.nama.slice(0, 24)
      if (WARNA_MEREK.some((w) => w.id === s.warna)) warnaId.value = s.warna
    } catch { /* penyimpanan diblokir: pakai bawaan */ }
  }
  const simpan = () => {
    try { localStorage.setItem(KUNCI, JSON.stringify({ nama: nama.value, warna: warnaId.value })) } catch { /* abaikan */ }
  }
  const kembalikan = () => { nama.value = ''; warnaId.value = 'biru'; simpan() }

  return { nama, warnaId, warna, namaTampil, bawaan, diubah, gaya, muat, simpan, kembalikan }
}
