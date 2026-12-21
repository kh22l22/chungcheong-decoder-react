import { useRef, useState } from 'react'
import { Wand2 } from 'lucide-react'
import { TRANSLATE_ENTRIES } from '../data/chungcheong'
import { translateText } from '../services/decoder'
import type { TranslateResult } from '../services/types'
import { Chip, CopyButton, Mascot, SourceBadge } from './ui'

const LEVELS = [
  { key: 'mild', icon: '🌱', label: '순한맛', desc: '부드럽게 전달해요.' },
  { key: 'medium', icon: '🌶️', label: '보통맛', desc: '상대가 눈치채길 바라요.' },
  { key: 'spicy', icon: '🔥', label: '원어민 매운맛', desc: '친한 사이에서만! 비꼬는 말로 들릴 수 있어요.' },
] as const

export default function TranslateTab() {
  const [text, setText] = useState('')
  const [result, setResult] = useState<{ input: string; r: TranslateResult; n: number } | null>(null)
  const [showAll, setShowAll] = useState(false)
  const [loading, setLoading] = useState(false)
  const runId = useRef(0)
  const resultRef = useRef<HTMLDivElement>(null)

  async function run(input: string) {
    const value = input.trim() || TRANSLATE_ENTRIES[0].standard
    setText(value)
    const n = ++runId.current
    setLoading(true)
    const r = await translateText(value)
    if (n !== runId.current) return
    setResult({ input: value, r, n })
    setLoading(false)
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  }

  const visible = showAll ? TRANSLATE_ENTRIES : TRANSLATE_ENTRIES.slice(0, 12)

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-8">
      <div className="lg:col-start-1 lg:row-start-1">
      <h2 className="text-[20px] font-extrabold tracking-[-0.05em] sm:text-[22px]">어떤 말을 돌려 볼까유?</h2>
      <p className="mt-0.5 text-[14px] text-muted">직설적인 표준어를 넣으면 충청도식으로 3단계 돌려 드려유.</p>
      <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); run(text) }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          aria-label="표준어 문장 입력"
          placeholder="예) 지금 바빠서 못 가"
          className="min-w-0 flex-1 rounded-2xl border-[1.5px] border-[#dfe3ea] bg-white px-4 py-3 text-[16px] outline-none focus:border-orange"
        />
        <button className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-navy px-4 py-3 font-bold text-white transition hover:bg-[#24395f] sm:px-5">
          <Wand2 size={18} /> 바꿔보기
        </button>
      </form>
      </div>

      <div ref={resultRef} aria-live="polite" className="lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        {loading && <div className="mt-4 lg:mt-0"><div className="mb-2 flex items-center gap-2 rounded-xl bg-[#fff4e5] px-3 py-2 text-[14px] font-bold text-[#b74610] lg:mt-0"><span className="size-3 animate-ping rounded-full bg-orange" />AI가 충청도 말로 돌리는 중이유…</div></div>}
        {!result && !loading && (
          <div className="hidden h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ebe5d8] bg-[#fffdf7] p-6 text-center text-muted lg:flex">
            <Mascot className="w-32" />
            <p className="mt-3 font-bold text-navy">왼쪽에서 직설적인 말을 넣으면<br />순한맛부터 매운맛까지 돌려 드려유.</p>
          </div>
        )}
        {result && (
          <div key={result.n} className="anim-enter mt-4 space-y-2.5 lg:mt-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] text-muted">“{result.input}” · {result.r.nuance}</span>
              <SourceBadge source={result.r.source} />
            </div>
            {LEVELS.map((l) => (
              <div key={l.key} className="rounded-2xl bg-[#f5f7fb] p-3.5 sm:p-4">
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-[14px] text-[#cc500e]">{l.icon} {l.label}</strong>
                  <CopyButton text={result.r[l.key]} />
                </div>
                <p className="mt-1 text-[19px] font-extrabold leading-snug tracking-[-0.05em] sm:text-[21px]">{result.r[l.key]}</p>
                <small className="text-[12px] text-muted">{l.desc}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="lg:col-start-1 lg:row-start-2">
      <div className="mt-4 text-[13px] font-bold text-muted">눌러서 바로 변환 · {TRANSLATE_ENTRIES.length}개</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {visible.map((e) => (
          <Chip key={e.id} active={result?.r.matchedId === e.id} onClick={() => run(e.standard)}>
            {e.standard}
          </Chip>
        ))}
        <button type="button" onClick={() => setShowAll((v) => !v)} className="px-2 py-1.5 text-[14px] font-bold text-orange underline-offset-2 hover:underline">
          {showAll ? '접기' : `+${TRANSLATE_ENTRIES.length - 12}개 더 보기`}
        </button>
      </div>
      </div>
    </div>
  )
}
