// Jadwal reguler BEI (berlaku sejak 3 April 2023). Hari libur bursa tidak dihitung.
export interface StatusBursa { buka: boolean; judul: string; ket: string; mekar: number }

const menit = (j: number, m: number) => j * 60 + m
export const jamTeks = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`

// hari: 0 = Minggu … 6 = Sabtu
export function statusBursa(hari: number, m: number): StatusBursa {
  const jumat = hari === 5
  const akhir1 = jumat ? menit(11, 30) : menit(12, 0)
  const awal2 = jumat ? menit(14, 0) : menit(13, 30)
  const bukaLagi = hari === 6 || hari === 0 || (hari === 5 && m >= menit(16, 0)) ? 'Senin' : 'besok'
  const tutup = { buka: false, judul: 'Bursa tutup', ket: `Buka lagi ${bukaLagi} pukul 09.00 WIB.`, mekar: 0.34 }

  if (hari === 0 || hari === 6) return tutup
  if (m < menit(8, 45)) return { buka: false, judul: 'Bursa belum buka', ket: 'Pra-pembukaan mulai pukul 08.45 WIB.', mekar: 0.34 }
  if (m < menit(9, 0)) return { buka: true, judul: 'Pra-pembukaan', ket: 'Sesi I mulai pukul 09.00 WIB.', mekar: 0.62 }
  if (m < akhir1) return { buka: true, judul: 'Sesi I berjalan', ket: `Istirahat mulai pukul ${jamTeks(akhir1)} WIB.`, mekar: 0.96 }
  if (m < awal2) return { buka: true, judul: 'Istirahat siang', ket: `Sesi II mulai pukul ${jamTeks(awal2)} WIB.`, mekar: 0.62 }
  if (m < menit(15, 50)) return { buka: true, judul: 'Sesi II berjalan', ket: 'Pra-penutupan mulai pukul 15.50 WIB.', mekar: 0.96 }
  if (m < menit(16, 0)) return { buka: true, judul: 'Pra-penutupan', ket: 'Bursa tutup pukul 16.00 WIB.', mekar: 0.62 }
  return tutup
}

export function waktuJakarta(d = new Date()) {
  const j = new Date(d.getTime() + (d.getTimezoneOffset() + 420) * 60000)
  return { hari: j.getDay(), menit: j.getHours() * 60 + j.getMinutes() }
}
