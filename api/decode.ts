// Vercel Serverless Function (Node runtime): POST /api/decode
// 키는 process.env.GEMINI_API_KEY 에서만 읽는다. 프론트로 키·원문 오류를 내보내지 않는다.
// 실패하면 4xx/5xx만 돌려주고, 프론트(src/services/decoder.ts)가 로컬 사전으로 폴백한다.

type Req = { method?: string; body?: unknown; query?: Record<string, string | string[] | undefined> }
type Res = {
  status: (code: number) => Res
  json: (body: unknown) => void
  setHeader: (name: string, value: string) => void
}

const API = 'https://generativelanguage.googleapis.com/v1beta'
// 모델 이름은 바뀌거나 퇴역한다. GEMINI_MODEL 환경변수 > 기본값 순으로 쓰고,
// 실패하면 FALLBACK_MODEL로 다시 시도한다. 모델 목록은 GET /api/decode?models=1 로 확인.
const DEFAULT_MODEL = 'gemini-3.5-flash-lite'
const FALLBACK_MODEL = 'gemini-flash-lite-latest'
let cachedModel: string | null = null

async function listModels(key: string, signal?: AbortSignal): Promise<string[]> {
  const r = await fetch(`${API}/models?pageSize=200`, { headers: { 'x-goog-api-key': key }, signal })
  if (!r.ok) return []
  const data = (await r.json()) as { models?: { name?: string; supportedGenerationMethods?: string[] }[] }
  return (data.models ?? [])
    .filter((m) => m.name && (m.supportedGenerationMethods ?? []).includes('generateContent'))
    .map((m) => (m.name as string).replace(/^models\//, ''))
}

function pickModel(names: string[]): string | null {
  const ok = names.filter((n) => !/(image|tts|audio|live|embedding|vision|learnlm|gemma|robotics|computer)/i.test(n))
  const rank = (n: string) =>
    (/flash/i.test(n) ? 0 : 10) + (/lite/i.test(n) ? 3 : 0) + (/latest/i.test(n) ? -1 : 0) + (/(preview|exp)/i.test(n) ? 2 : 0)
  return [...ok].sort((a, b) => rank(a) - rank(b))[0] ?? null
}
const UPSTREAM_TIMEOUT_MS = 6500 // 프론트 타임아웃(7초)보다 짧게

const PERSONA = `너는 대전 토박이 "눈치 통역사"다. 충청도식 돌려 말하기(완곡 화법)에 익숙하지 않은 외지인 연구자·대전 방문객을 돕는다.
말투는 정겹고 찰진 충청도 사투리(-유, -쥬, -겄슈, 쪼까, 거시기)로 웃기게, 하지만 지역 비하나 조롱은 절대 하지 않는다. 애정 어린 톤.
욕설·혐오·개인정보·정치 이야기는 하지 않는다. 입력이 사투리와 무관하거나 부적절하면 정중하게 일반적인 해석을 준다.`

const DECODE_RULE = `[모드: 속마음 해독]
사용자가 충청도 사람에게 들은 말을 준다. 그 말의 진짜 속마음을 해석해라.
- meaning: 실제 속마음. 표준어 반말 한두 문장, 40자 안팎. (예: "반가웠어. 날짜까지 잡자는 건 아직 아니야.")
- rejection: 반대·거절 시그널 0~100 정수
- sincerity: 진심도 0~100 정수
- difficulty: 외지인이 눈치채기 어려운 정도 0~100 정수
- bestReply: 듣는 사람이 보낼 추천 모범 답안. 표준어 존댓말 한 문장, 30자 안팎.
- note: 판단 근거 한 줄을 충청도 사투리로 웃기게, 30자 안팎. (예: "‘담에’는 날짜 없는 약속이여유.")`

const TRANSLATE_RULE = `[모드: 표준어 → 충청도]
사용자가 직설적인 표준어 문장을 준다. 같은 뜻을 충청도식으로 돌려 말하는 3단계를 만들어라.
- mild: 순한맛. 부드럽고 예의 바른 충청도 말투 한 문장.
- medium: 보통맛. 직접 말하지 않고 상대가 눈치채길 바라는 한 문장.
- spicy: 원어민 매운맛. 과장·비유가 들어간 웃긴 한 문장(친한 사이용). 예: "이거 사면 이번 달은 물만 먹겄슈."
- nuance: 원문이 전하려는 뜻 요약 한 줄(표준어, 20자 안팎).
각 문장 40자 이내.`

const SCHEMAS = {
  decode: {
    type: 'OBJECT',
    properties: {
      meaning: { type: 'STRING' },
      rejection: { type: 'INTEGER' },
      sincerity: { type: 'INTEGER' },
      difficulty: { type: 'INTEGER' },
      bestReply: { type: 'STRING' },
      note: { type: 'STRING' },
    },
    required: ['meaning', 'rejection', 'sincerity', 'difficulty', 'bestReply', 'note'],
  },
  translate: {
    type: 'OBJECT',
    properties: {
      mild: { type: 'STRING' },
      medium: { type: 'STRING' },
      spicy: { type: 'STRING' },
      nuance: { type: 'STRING' },
    },
    required: ['mild', 'medium', 'spicy', 'nuance'],
  },
} as const

function parseBody(body: unknown): { mode: 'decode' | 'translate'; text: string } | null {
  let b = body
  if (typeof b === 'string') {
    try { b = JSON.parse(b) } catch { return null }
  }
  if (!b || typeof b !== 'object') return null
  const { mode, text } = b as { mode?: unknown; text?: unknown }
  if (mode !== 'decode' && mode !== 'translate') return null
  if (typeof text !== 'string') return null
  const t = text.trim().slice(0, 200)
  return t ? { mode, text: t } : null
}

export default async function handler(req: Req, res: Res) {
  res.setHeader('Cache-Control', 'no-store')
  // 진단: GET /api/decode?models=1 → 이 키로 쓸 수 있는 모델 이름과 지금 고른 모델(키 값은 내보내지 않음)
  if (req.method === 'GET' && req.query?.models === '1') {
    const k = process.env.GEMINI_API_KEY
    if (!k) return res.status(503).json({ error: 'ai_not_configured' })
    const names = await listModels(k).catch((): string[] => [])
    return res.status(200).json({ picked: pickModel(names), current: cachedModel ?? process.env.GEMINI_MODEL ?? DEFAULT_MODEL, models: names })
  }
  if (req.method === 'GET' && typeof req.query?.probe === 'string') {
    const k = process.env.GEMINI_API_KEY
    if (!k) return res.status(503).json({ error: 'ai_not_configured' })
    const model = req.query.probe
    const names = await listModels(k).catch((): string[] => [])
    if (!names.includes(model)) return res.status(400).json({ error: 'unknown_model' })
    const think = typeof req.query.think === 'string' ? req.query.think : 'none'
    const thinkingConfig = think === 'budget0' ? { thinkingBudget: 0 } : think === 'none' ? undefined : { thinkingLevel: think }
    const t0 = Date.now()
    const r = await fetch(`${API}/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': k },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: `${PERSONA}\n\n${DECODE_RULE}` }] },
        contents: [{ role: 'user', parts: [{ text: '그 시간은 좀 애매허네유' }] }],
        generationConfig: { temperature: 0.9, maxOutputTokens: 400, responseMimeType: 'application/json', responseSchema: SCHEMAS.decode, ...(thinkingConfig ? { thinkingConfig } : {}) },
      }),
    })
    const txt = await r.text()
    return res.status(200).json({ model, think, status: r.status, ms: Date.now() - t0, sample: txt.slice(0, 300) })
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' })

  const input = parseBody(req.body)
  if (!input) return res.status(400).json({ error: 'bad_request' })

  const key = process.env.GEMINI_API_KEY
  if (!key) return res.status(503).json({ error: 'ai_not_configured' })

  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), UPSTREAM_TIMEOUT_MS)
  const system = `${PERSONA}\n\n${input.mode === 'decode' ? DECODE_RULE : TRANSLATE_RULE}`
  const fields = SCHEMAS[input.mode].required.join(', ')
  // 2026-12-21 실측(같은 문장): gemini-3.5-flash-lite + thinkingLevel minimal 0.89초 / gemini-flash-lite-latest 2.46초,
  // gemini-2.5-flash 계열은 "신규 사용자 제공 종료" 404. 실패하면 다음 시도로 넘어간다.
  const thinkingFor = (model: string) => (/gemini-2\./.test(model) ? { thinkingBudget: 0 } : /lite/.test(model) ? { thinkingLevel: 'minimal' } : undefined)
  const full = (model: string, withThinking: boolean) => {
    const thinkingConfig = withThinking ? thinkingFor(model) : undefined
    return {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: input.text }] }],
      generationConfig: {
        temperature: 0.9,
        maxOutputTokens: 400,
        responseMimeType: 'application/json',
        responseSchema: SCHEMAS[input.mode],
        ...(thinkingConfig ? { thinkingConfig } : {}),
      },
    }
  }
  const minimal = {
    contents: [{ role: 'user', parts: [{ text: `${system}\n\n다음 키만 가진 JSON 객체 하나로만 답해: ${fields}\n\n입력: ${input.text}` }] }],
    generationConfig: { responseMimeType: 'application/json' },
  }
  const primary = cachedModel ?? process.env.GEMINI_MODEL ?? DEFAULT_MODEL
  const attempts: { model: string; body: unknown }[] = [
    { model: primary, body: full(primary, true) },
    { model: FALLBACK_MODEL, body: full(FALLBACK_MODEL, false) },
    { model: FALLBACK_MODEL, body: minimal },
  ]
  try {
    let upstream: Response | null = null
    for (const { model, body } of attempts) {
      upstream = await fetch(`${API}/models/${model}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        signal: ctrl.signal,
        body: JSON.stringify(body),
      })
      if (upstream.ok) {
        cachedModel = model
        break
      }
      if (upstream.status === 401 || upstream.status === 403) break // 키 문제는 재시도해도 같음
    }
    if (!upstream || !upstream.ok) return res.status(502).json({ error: 'upstream_error', status: upstream?.status ?? 0 })
    const data = (await upstream.json()) as { candidates?: { content?: { parts?: { text?: string }[] } }[] }
    const raw = data.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('') ?? ''
    const json = raw.replace(/^\s*```(?:json)?/i, '').replace(/```\s*$/, '').trim()
    const parsed = JSON.parse(json) as Record<string, unknown>
    return res.status(200).json(parsed)
  } catch (e) {
    const aborted = e instanceof Error && e.name === 'AbortError'
    return res.status(aborted ? 504 : 500).json({ error: aborted ? 'timeout' : 'ai_failed' })
  } finally {
    clearTimeout(timer)
  }
}
