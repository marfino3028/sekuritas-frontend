// Gambar acak picsum.photos di data contoh tidak ada hubungannya dengan artikel, jadi dianggap kosong
export const gambarArtikel = (url?: string | null) => (url && !/picsum\.photos/.test(url) ? url : null)

export interface BlokArtikel { jenis: 'h' | 'p' | 'li'; teks: string }

// Isi artikel bisa teks biasa (paragraf dipisah baris kosong) atau HTML dari editor CMS.
// HTML diurai menjadi teks per blok, tidak pernah disisipkan mentah ke halaman.
export function blokArtikel(isi: string): BlokArtikel[] {
  if (!/<(p|h[1-6]|ul|ol|li|br|strong|em)\b/i.test(isi)) {
    return isi.split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean).map((teks) => ({ jenis: 'p', teks }))
  }
  const dok = new DOMParser().parseFromString(isi, 'text/html')
  return [...dok.body.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li')]
    .filter((el) => !(el.tagName === 'P' && el.closest('li')))
    .map((el) => ({ jenis: el.tagName === 'LI' ? 'li' : el.tagName === 'P' ? 'p' : 'h', teks: (el.textContent || '').trim() }) as BlokArtikel)
    .filter((b) => b.teks)
}
