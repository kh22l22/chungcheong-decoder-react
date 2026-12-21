// 프론트와 2단계 /api/decode.ts가 같이 쓰는 계약(JSON 스키마)
export type Source = 'ai' | 'local'
export type MatchType = 'exact' | 'similar' | 'keyword' | 'ending' | 'guess' | 'ai'

export interface DecodeResult {
  meaning: string
  rejection: number // 반대·거절 시그널 0~100
  sincerity: number // 진심도 0~100
  difficulty: number // 눈치 난이도 0~100
  bestReply: string
  note: string // 근거 한 줄 (예: "사전 일치", "‘애매’ 단서 · -유 어미")
  matchedId?: string // 사전 항목 id
  matchType: MatchType
  source: Source
}

export interface TranslateResult {
  mild: string // 순한맛
  medium: string // 보통맛
  spicy: string // 원어민 매운맛
  nuance: string
  matchedId?: string
  source: Source
}

// 2단계 요청 본문: POST /api/decode
export type ApiRequest = { mode: 'decode'; text: string } | { mode: 'translate'; text: string }
