/**
 * useEkyc — wrapper endpoint modul eKYC (/api/ekyc/*) di sekuritas-api.
 * Flow: createSession → ocr → liveness → faceMatch → sign → verify → status.
 * Proses AI berjalan di backend (provider stub/FastAPI) — frontend hanya kirim gambar.
 */
export interface EkycSession {
  id: string
  status: string
  provider: string
  score: number | null
  auto_approved: boolean
  reject_reason: string | null
}

export interface EkycVerifyResult {
  ocr_score: number
  liveness_score: number
  face_match_score: number
  final_score: number
  decision: 'approved' | 'review' | 'rejected'
  flags: string[]
}

export type LangkahAi = 'ocr' | 'liveness' | 'face_match'
export interface KeadaanAi { status: 'antre' | 'memproses' | 'selesai' | 'gagal'; posisi: number | null; berjalan: number; perkiraan: number; code: string | null; message: string | null }

/** Pengguna mengganti foto atau pindah ke verifikasi manual: hasil lama diabaikan. */
export class EkycBatal extends Error {}
const galat = (message: string, code: string) => Object.assign(new Error(message), { data: { message, code } })

export const useEkyc = () => {
  const { get, post, postFormData } = useApi()

  const createSession = () =>
    post<{ data: EkycSession }>('/ekyc/session').then((r) => r.data)

  const status = (sessionId: string) =>
    get<{ data: any }>(`/ekyc/status/${sessionId}`).then((r) => r.data)

  /**
   * Pantau pekerjaan AI sampai selesai. AI memeriksa satu foto pada satu waktu dan dipakai bersama,
   * jadi bisa mengantre. Sambungan putus sebentar (HP terkunci, pindah jaringan) tidak dianggap gagal.
   */
  const pantau = async (sessionId: string, langkah: LangkahAi, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    let putus = 0
    for (;;) {
      if (batal?.()) throw new EkycBatal()
      let d: any = null
      try { d = await status(sessionId); putus = 0 }
      catch (e: any) {
        const kode = e?.response?.status || e?.statusCode
        if (kode === 401 || kode === 404 || ++putus > 40) throw e
      }
      const ai: KeadaanAi | undefined = d?.ai?.[langkah]
      if (d && !ai) throw galat('Pemeriksaan terhenti. Silakan coba lagi.', 'hilang')
      if (ai?.status === 'selesai') return d
      if (ai?.status === 'gagal') throw galat(ai.message || 'Pemeriksaan foto gagal. Silakan coba lagi.', ai.code || 'error')
      if (ai) onAi?.(ai)
      await new Promise((r) => setTimeout(r, 2500))
    }
  }

  /**
   * Kirim foto, lalu pantau. API lama (belum mengenal async) menjawab hasilnya langsung di permintaan yang sama;
   * setelah 4 detik tanpa jawaban, layar diberi tahu bahwa AI sedang bekerja.
   */
  const kirim = async (kirimkan: () => Promise<any>, kunci: LangkahAi, sessionId: string, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    const jeda = setTimeout(() => { if (!batal?.()) onAi?.({ status: 'memproses', posisi: null, berjalan: 4, perkiraan: kunci === 'ocr' ? 60 : 15, code: null, message: null }) }, 4000)
    let jawab: any
    try { jawab = await kirimkan() } finally { clearTimeout(jeda) }
    if (jawab?.data?.[kunci]) return jawab.data[kunci]
    return (await pantau(sessionId, kunci, onAi, batal))[kunci === 'ocr' ? 'document' : 'selfie']
  }

  /** OCR KTP. */
  const ocr = async (sessionId: string, file: File, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    const fd = new FormData()
    fd.append('session_id', sessionId)
    fd.append('file', file)
    fd.append('async', '1')
    return kirim(() => postFormData('/ekyc/ocr', fd), 'ocr', sessionId, onAi, batal)
  }

  const liveness = async (sessionId: string, file: File, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    const fd = new FormData()
    fd.append('session_id', sessionId)
    fd.append('file', file)
    fd.append('async', '1')
    return kirim(() => postFormData('/ekyc/liveness', fd), 'liveness', sessionId, onAi, batal)
  }

  const faceMatch = (sessionId: string, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) =>
    kirim(() => post('/ekyc/face-match', { session_id: sessionId, async: true }), 'face_match', sessionId, onAi, batal)

  /** Tanda tangan digital (data URI base64 PNG dari canvas). */
  const sign = (sessionId: string, signature: string) =>
    post<{ data: any }>('/ekyc/signature', { session_id: sessionId, signature }).then((r) => r.data)

  /** Verifikasi NIK hasil OCR ke Dukcapil (mock/asli). */
  const verifyNik = (sessionId: string) =>
    post<{ data: { dukcapil: any } }>('/ekyc/verify-nik', { session_id: sessionId }).then((r) => r.data)

  const verify = (sessionId: string) =>
    post<{ data: { session: EkycSession; result: EkycVerifyResult } }>('/ekyc/verify', {
      session_id: sessionId,
    }).then((r) => r.data)

  return { createSession, ocr, liveness, faceMatch, sign, verify, verifyNik, status, pantau }
}
