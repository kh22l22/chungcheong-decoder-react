import { DECODER_ENTRIES, TRANSLATE_ENTRIES, type DecoderEntry } from '../data/chungcheong'
import type { DecodeResult, TranslateResult } from './types'

export const norm = (x: string) => x.replace(/[^가-힣a-z0-9]/gi, '').toLowerCase()

const byId = new Map(DECODER_ENTRIES.map((e) => [e.id, e]))
export const getDecoderEntry = (id: string) => byId.get(id)

// 키워드 → 사전 항목 id (숫자 인덱스 금지)
const KEYWORD_HINTS: [string, string][] = [
  ['애매', 'd03'], ['굳이', 'd20'], ['담에', 'd02'], ['알아서', 'd01'], ['대단', 'd04'],
  ['괜찮', 'd05'], ['힘들', 'd21'], ['볼만', 'd06'], ['나중', 'd50'], ['바빠', 'd21'],
  ['좋기는', 'd38'], ['좋아', 'd24'], ['싫어', 'd20'], ['싱겁', 'd29'], ['배불', 'd30'], ['성심당', 'd33'],
  ['줄이', 'd33'], ['대전', 'd34'], ['노잼', 'd34'], ['검토', 'd37'], ['보류', 'd37'],
  ['신기', 'd49'], ['급할', 'd51'], ['급한', 'd44'], ['먹을만', 'd53'], ['연락', 'd36'],
  ['생각해', 'd15'], ['이번주', 'd40'], ['고생', 'd19'], ['수고', 'd19'], ['재미지', 'd42'],
  ['고집', 'd43'], ['맘대로', 'd23'], ['마음대로', 'd23'], ['아무거나', 'd08'], ['밥한번', 'd02'],
]

const ENDINGS: Record<string, { tone: string; meaning: string }> = {
  쥬: { tone: '동의를 구하는 듯한', meaning: '나도 그렇게 생각하는데, 당신 생각은 어때?' },
  유: { tone: '말끝을 부드럽게 흐리는', meaning: '내 생각은 이래. 부담 없이 들어 줘.' },
  셔: { tone: '상대에게 행동을 권하는', meaning: '괜찮으면 그렇게 해 봐.' },
  슈: { tone: '상대를 높여 말하는', meaning: '예의를 갖춰 말할 테니 내 뜻도 좀 헤아려 줘.' },
}

const fromEntry = (e: DecoderEntry, note: string, matchType: DecodeResult['matchType']): DecodeResult => ({
  meaning: e.meaning, rejection: e.rejection, sincerity: e.sincerity, difficulty: e.difficulty,
  bestReply: e.bestReply, note, matchedId: e.id, matchType, source: 'local',
})

export function findExactDecoder(text: string) {
  const key = norm(text)
  return DECODER_ENTRIES.find((e) => norm(e.phrase) === key)
}

// 글자 두 개 단위 겹침 비율(0~1). 띄어쓰기·어미가 조금 달라도 같은 문장으로 본다.
const bigrams = (s: string) => Array.from({ length: Math.max(0, s.length - 1) }, (_, i) => s.slice(i, i + 2))
export function similarity(a: string, b: string) {
  const A = bigrams(a), B = bigrams(b)
  if (!A.length || !B.length) return 0
  const left = new Map<string, number>()
  A.forEach((x) => left.set(x, (left.get(x) ?? 0) + 1))
  let common = 0
  B.forEach((x) => { const n = left.get(x); if (n) { common++; left.set(x, n - 1) } })
  return (2 * common) / (A.length + B.length)
}
// 2026-12-22 예시 입력으로 잰 값: 같은 뜻 변형 0.62~0.94, 다른 문장 0.20 이하
export const SIMILAR_MIN = 0.6

function bestBy<T>(key: string, list: T[], text: (t: T) => string) {
  let best: T | undefined, score = 0
  for (const t of list) { const s = similarity(key, norm(text(t))); if (s > score) { score = s; best = t } }
  return score >= SIMILAR_MIN ? best : undefined
}

/** 사전에서 같은 문장이나 비슷한 문장을 찾는다. 없으면 undefined(그때만 AI를 부른다). */
export function findSimilarDecoder(text: string): { entry: DecoderEntry; exact: boolean } | undefined {
  const exact = findExactDecoder(text)
  if (exact) return { entry: exact, exact: true }
  const key = norm(text)
  if (key.length < 3) return undefined
  const contained = DECODER_ENTRIES.find((e) => { const p = norm(e.phrase); return p.includes(key) || key.includes(p) })
  const entry = contained ?? bestBy(key, DECODER_ENTRIES, (e) => e.phrase)
  return entry ? { entry, exact: false } : undefined
}

export function findSimilarTranslate(text: string) {
  const key = norm(text)
  return TRANSLATE_ENTRIES.find((r) => key === norm(r.standard)) ?? (key.length >= 3 ? bestBy(key, TRANSLATE_ENTRIES, (r) => r.standard) : undefined)
}

export function localDecode(text: string): DecodeResult {
  const key = norm(text)
  const found = findSimilarDecoder(text)
  if (found?.exact) return fromEntry(found.entry, `사전 일치 · ${found.entry.category}`, 'exact')
  if (found) return fromEntry(found.entry, `비슷한 표현 “${found.entry.phrase}” 기준`, 'similar')

  const end = key.slice(-1)
  const ending = ENDINGS[end]
  const hint = KEYWORD_HINTS.find(([k]) => key.includes(k))
  const endingNote = ending ? `${ending.tone} -${end} 어미` : '말투와 표정도 같이 보세요'

  if (hint) {
    const e = byId.get(hint[1])
    if (e) {
      const r = fromEntry(e, `추정 · ‘${hint[0]}’ 단서 · ${endingNote}`, 'keyword')
      if (hint[0] === '대단') r.meaning = '감탄일 수도, 실수 직후라면 “참 당당하네”라는 핀잔일 수도 있어유.'
      if (hint[0] === '괜찮') r.meaning = '권유에 대한 답이면 사양, 걱정에 대한 답이면 안심시키는 말일 수 있어유.'
      return r
    }
  }

  if (ending) {
    return { meaning: ending.meaning, rejection: 45, sincerity: 60, difficulty: 80, bestReply: '제가 어떻게 하면 좋을까요?', note: `추정 · ${endingNote}`, matchType: 'ending', source: 'local' }
  }
  return { meaning: '확답보다는 상대 반응을 살피는 말일 수 있어유.', rejection: 45, sincerity: 60, difficulty: 85, bestReply: '제가 어떻게 하면 좋을까요?', note: `추정 · ${endingNote}`, matchType: 'guess', source: 'local' }
}

export function localTranslate(text: string): TranslateResult {
  const key = norm(text)
  const hit = findSimilarTranslate(text) ?? TRANSLATE_ENTRIES.find((r) => key.includes(norm(r.keyword)))
  if (hit) return { mild: hit.mild, medium: hit.medium, spicy: hit.spicy, nuance: hit.nuance, matchedId: hit.id, source: 'local' }

  const y = text.trim().replace(/[.!?。~]+$/, '') || text.trim()
  const ask = /(해 주세요|해주세요|해 줘|해줘|하세요)$/
  if (ask.test(y)) {
    const verb = y.replace(ask, '')
    return { mild: `${verb}해 주실래유?`, medium: `${verb}해 주시면 참 좋겄는디유.`, spicy: `${verb}해 주시려면 제가 언제쯤 다시 여쭤봐야 혀유?`, nuance: '상대에게 행동을 부탁하는 말', source: 'local' }
  }
  if (/고 싶(어|어요|습니다|다)$/.test(y)) {
    const v = y.split('고 싶')[0]
    return { mild: `${v}고 싶네유.`, medium: `${v}고 싶은 맘이 쪼까 드는디유.`, spicy: `${v}고 싶어서 목이 기린만큼 늘어났슈.`, nuance: '원하는 일을 은근히 알리는 말', source: 'local' }
  }
  const give = y.match(/^(.+?) ?주(세요|실래요|십시오|라)$/)
  if (give) {
    const v = give[1]
    return { mild: `${v} 주실 수 있슈?`, medium: `${v} 주시면 참 좋겄는디유.`, spicy: `${v} 주시려면 제가 몇 번이나 더 여쭤봐야 혀유?`, nuance: '부탁을 조심스럽게 꺼내는 말', source: 'local' }
  }
  const mild = /요$/.test(y) ? y.replace(/요$/, '유') : /니다$/.test(y) ? y.replace(/니다$/, '니께유') : `${y}유`
  return {
    mild: `${mild}.`,
    medium: `저기유, “${y}” 하면 좀 거시기할까유?`,
    spicy: `“${y}”… 이걸 꼭 제 입으로 해야 알겄슈?`,
    nuance: /주세요|부탁|해줘|해 줘/.test(y) ? '부탁을 조심스럽게 꺼내는 말' : '원문을 인용해 조심스럽게 운을 떼는 말',
    source: 'local',
  }
}
