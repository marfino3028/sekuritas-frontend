// Cuplikan harga penutupan 11 Desember 2026 dari halaman Stock Info lotussekuritas.com.
// Data diam untuk demo, bukan harga berjalan. Halaman lengkap tiap emiten dibuka di situs resmi.
export interface Saham { kode: string; nama: string; akhir: number; sebelum: number; buka: number; tinggi: number; rendah: number; volume: number; per: number; pbv: number }

export const TANGGAL_DATA = '11 Desember 2026'
export const tautanSaham = (kode: string) => `https://lotussekuritas.com/research/stock-info/quotes?code=${encodeURIComponent(kode)}`

export const saham: Saham[] = [
  { kode: 'BBCA', nama: 'Bank Central Asia', akhir: 5900, sebelum: 6025, buka: 6000, tinggi: 6000, rendah: 5875, volume: 73108000, per: 12.06, pbv: 2.57 },
  { kode: 'BBRI', nama: 'Bank Rakyat Indonesia', akhir: 2900, sebelum: 3010, buka: 2980, tinggi: 3000, rendah: 2900, volume: 218008700, per: 6.91, pbv: 1.3 },
  { kode: 'TLKM', nama: 'Telkom Indonesia', akhir: 2090, sebelum: 2110, buka: 2090, tinggi: 2110, rendah: 2060, volume: 53033200, per: 10.75, pbv: 1.69 },
  { kode: 'UNTR', nama: 'United Tractors', akhir: 25625, sebelum: 25575, buka: 25550, tinggi: 25700, rendah: 25425, volume: 1444500, per: 16.05, pbv: 0.97 },
  { kode: 'ASII', nama: 'Astra International', akhir: 5525, sebelum: 5675, buka: 5650, tinggi: 5650, rendah: 5500, volume: 24931100, per: 7.77, pbv: 0.94 },
  { kode: 'KLBF', nama: 'Kalbe Farma', akhir: 790, sebelum: 780, buka: 780, tinggi: 800, rendah: 775, volume: 24238300, per: 10.15, pbv: 1.47 },
  { kode: 'BMRI', nama: 'Bank Mandiri', akhir: 3780, sebelum: 3900, buka: 3860, tinggi: 3870, rendah: 3770, volume: 148528200, per: 5.81, pbv: 1.2 },
  { kode: 'ADRO', nama: 'Alamtri Resources Indonesia', akhir: 2360, sebelum: 2370, buka: 2360, tinggi: 2380, rendah: 2350, volume: 16840800, per: 6.09, pbv: 0.84 },
  { kode: 'ICBP', nama: 'Indofood CBP Sukses Makmur', akhir: 7200, sebelum: 7275, buka: 7200, tinggi: 7300, rendah: 7125, volume: 1739200, per: 10.21, pbv: 1.52 },
  { kode: 'HUMI', nama: 'Humpuss Maritim Internasional', akhir: 81, sebelum: 80, buka: 80, tinggi: 82, rendah: 79, volume: 12004500, per: 21.17, pbv: 0.45 },
  { kode: 'ANTM', nama: 'Aneka Tambang', akhir: 2710, sebelum: 2740, buka: 2700, tinggi: 2730, rendah: 2690, volume: 25888800, per: 5.53, pbv: 1.64 },
  { kode: 'GOTO', nama: 'GoTo Gojek Tokopedia', akhir: 25, sebelum: 26, buka: 26, tinggi: 26, rendah: 25, volume: 2103947300, per: 19.13, pbv: 0.9 },
  { kode: 'AKRA', nama: 'AKR Corporindo', akhir: 1245, sebelum: 1250, buka: 1240, tinggi: 1255, rendah: 1225, volume: 19643800, per: 8.48, pbv: 1.96 },
  { kode: 'BBNI', nama: 'Bank Negara Indonesia', akhir: 3400, sebelum: 3550, buka: 3520, tinggi: 3520, rendah: 3400, volume: 36791600, per: 5.9, pbv: 0.75 },
  { kode: 'UNVR', nama: 'Unilever Indonesia', akhir: 1565, sebelum: 1605, buka: 1600, tinggi: 1600, rendah: 1560, volume: 26729300, per: 10.66, pbv: 14.2 },
  { kode: 'PGAS', nama: 'Perusahaan Gas Negara', akhir: 1575, sebelum: 1605, buka: 1605, tinggi: 1615, rendah: 1575, volume: 16443200, per: 5.47, pbv: 0.75 },
  { kode: 'INDF', nama: 'Indofood Sukses Makmur', akhir: 7550, sebelum: 7600, buka: 7575, tinggi: 7650, rendah: 7475, volume: 4512700, per: 6.32, pbv: 0.83 },
  { kode: 'ADMF', nama: 'Adira Dinamika Multi Finance', akhir: 7775, sebelum: 7800, buka: 7800, tinggi: 7800, rendah: 7775, volume: 59700, per: 3.44, pbv: 0.49 },
  { kode: 'AGII', nama: 'Samator Indo Gas', akhir: 3420, sebelum: 3470, buka: 3470, tinggi: 3470, rendah: 3400, volume: 83100, per: 71.33, pbv: 2.74 },
  { kode: 'SOUL', nama: 'Mitra Tirta Buwana', akhir: 37, sebelum: 37, buka: 0, tinggi: 0, rendah: 37, volume: 0, per: -24.67, pbv: 1.16 },
]
