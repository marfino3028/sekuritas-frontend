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

  /** OCR KTP. */
  const ocr = async (sessionId: string, file: File, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    const fd = new FormData()
    fd.append('session_id', sessionId)
    fd.append('file', file)
    fd.append('async', '1')
    await postFormData('/ekyc/ocr', fd)
    return (await pantau(sessionId, 'ocr', onAi, batal)).document
  }

  const liveness = async (sessionId: string, file: File, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    const fd = new FormData()
    fd.append('session_id', sessionId)
    fd.append('file', file)
    fd.append('async', '1')
    await postFormData('/ekyc/liveness', fd)
    return (await pantau(sessionId, 'liveness', onAi, batal)).selfie
  }

  const faceMatch = async (sessionId: string, onAi?: (ai: KeadaanAi) => void, batal?: () => boolean) => {
    await post('/ekyc/face-match', { session_id: sessionId, async: true })
    return (await pantau(sessionId, 'face_match', onAi, batal)).selfie
  }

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
