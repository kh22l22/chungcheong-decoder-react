// 서비스 인터페이스: UI는 이 두 함수만 부른다.
// 자유 입력은 /api/decode(Gemini) 먼저, 4초 타임아웃·실패 시 로컬 폴백.
import { findExactDecoder, localDecode, localTranslate, norm } from './localEngine'
import { TRANSLATE_ENTRIES } from '../data/chungcheong'
import type { ApiRequest, DecodeResult, TranslateResult } from './types'

// 기본은 켬: /api/decode 가 없는 곳(로컬 dev, 정적 호스팅)은 404 → 즉시 로컬 폴백. 끄려면 VITE_AI_ENABLED=false
export const AI_ENABLED = import.meta.env.VITE_AI_ENABLED !== 'false'
const TIMEOUT_MS = 4000

async function callApi<T>(body: ApiRequest): Promise<T | null> {
  if (!AI_ENABLED) return null
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS)
  try {
    const res = await fetch('/api/decode', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: ctrl.signal,
    })
    if (!res.ok) return null
    return (await res.json()) as T
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

const clamp = (n: unknown) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)))

export async function decodeText(text: string): Promise<DecodeResult> {
  // 사전에 있는 문장은 AI를 부르지 않고 바로(시연 안정성)
  if (findExactDecoder(text)) return localDecode(text)
  const ai = await callApi<Partial<DecodeResult>>({ mode: 'decode', text })
  if (ai && ai.meaning && ai.bestReply) {
    return {
      meaning: ai.meaning, bestReply: ai.bestReply,
      rejection: clamp(ai.rejection), sincerity: clamp(ai.sincerity), difficulty: clamp(ai.difficulty),
      note: ai.note || 'AI 실시간 분석', matchType: 'ai', source: 'ai',
    }
  }
  return localDecode(text)
}

export async function translateText(text: string): Promise<TranslateResult> {
  const key = norm(text)
  if (TRANSLATE_ENTRIES.some((r) => key === norm(r.standard))) return localTranslate(text)
  const ai = await callApi<Partial<TranslateResult>>({ mode: 'translate', text })
  if (ai && ai.mild && ai.medium && ai.spicy) {
    return { mild: ai.mild, medium: ai.medium, spicy: ai.spicy, nuance: ai.nuance || 'AI가 뉘앙스를 살렸어유', source: 'ai' }
  }
  return localTranslate(text)
}
