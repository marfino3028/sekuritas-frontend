/**
 * Draf pembukaan rekening (eKYC) di IndexedDB browser.
 *
 * Di HP, membuka kamera/galeri dari <input type="file"> sering membuat browser memuat ulang tab
 * (memori dibebaskan), dan tombol "kembali" bisa keluar dari halaman. Tanpa draf, foto e-KTP,
 * swafoto, dan hasil AI ikut hilang. Draf menyimpan foto (Blob) + hasil AI + isian form per
 * pengguna & metode, lalu dipulihkan saat halaman dibuka lagi. Dihapus setelah pengajuan terkirim.
 */
const DB_NAME = 'ekyc-draft'
const STORE = 'drafts'
/** Draf lebih tua dari ini dibuang. */
const MAX_AGE_MS = 24 * 60 * 60 * 1000

export interface EkycDraft {
  savedAt: number
  step: number
  sessionId: string
  sessionAt: number
  thr?: Record<string, number>
  ktp?: Blob | null
  ktpName?: string
  selfie?: Blob | null
  selfieName?: string
  ocrResult?: any
  dukcapil?: any
  livenessResult?: any
  faceResult?: any
  f?: Record<string, any>
  emp?: Record<string, any>
  add?: Record<string, any>
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1)
    req.onupgradeneeded = () => req.result.createObjectStore(STORE)
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}

async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  try {
    return await new Promise<T>((resolve, reject) => {
      const req = run(db.transaction(STORE, mode).objectStore(STORE))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    })
  } finally { db.close() }
}

export function useEkycDraft(key: () => string) {
  const available = () => typeof indexedDB !== 'undefined'

  async function load(): Promise<EkycDraft | null> {
    if (!available()) return null
    try {
      const d = await tx<EkycDraft | undefined>('readonly', (s) => s.get(key()))
      if (!d || Date.now() - d.savedAt > MAX_AGE_MS) return null
      return d
    } catch { return null }
  }

  async function save(d: Omit<EkycDraft, 'savedAt'>) {
    if (!available()) return
    // Objek reaktif Vue (Proxy) tidak bisa disalin IndexedDB → simpan salinan polos
    const plain = JSON.parse(JSON.stringify({ ...d, ktp: undefined, selfie: undefined }))
    try { await tx('readwrite', (s) => s.put({ ...plain, ktp: d.ktp ?? null, selfie: d.selfie ?? null, savedAt: Date.now() }, key())) } catch {}
  }

  async function clear() {
    if (!available()) return
    try { await tx('readwrite', (s) => s.delete(key())) } catch {}
  }

  return { load, save, clear }
}
