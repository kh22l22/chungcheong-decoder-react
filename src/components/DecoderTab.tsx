import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, MessageCircleHeart } from 'lucide-react'
import { CATEGORIES, DECODER_ENTRIES, type Category } from '../data/chungcheong'
import { decodeText } from '../services/decoder'
import type { DecodeResult } from '../services/types'
import { Chip, CopyButton, Gauges, Mascot, SourceBadge } from './ui'

type Filter = (typeof CATEGORIES)[number]

export default function DecoderTab() {
  const [text, setText] = useState('')
  const [filter, setFilter] = useState<Filter>('전체')
  const [result, setResult] = useState<{ input: string; r: DecodeResult; n: number } | null>(null)
  const [loading, setLoading] = useState(false)
  const [showAll, setShowAll] = useState(false)
  const resultRef = useRef<HTMLDivElement>(null)
  const runId = useRef(0)

  const examples = useMemo(
    () => DECODER_ENTRIES.filter((e) => filter === '전체' || e.category === (filter as Category)),
    [filter],
  )
  const visible = showAll ? examples : examples.slice(0, 12)

  async function run(input: string) {
    const value = input.trim() || examples[0]?.phrase || DECODER_ENTRIES[0].phrase
    setText(value)
    setLoading(true)
    const n = ++runId.current
    const r = await decodeText(value)
    if (n !== runId.current) return
    setResult({ input: value, r, n })
    setLoading(false)
    requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
  }

  // 공유 링크: ?q=문장 으로 열면 바로 해독
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('q')
    if (q) run(q.slice(0, 200))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const shareText = result
    ? `🗣️ “${result.input}”\n👉 속마음: ${result.r.meaning}\n반대·거절 시그널 ${result.r.rejection}% · 진심도 ${result.r.sincerity}% · 눈치 난이도 ${result.r.difficulty}%\n💬 모범 답안: ${result.r.bestReply}\n— 충청도 속마음 해독기`
    : ''

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-8">
      <div className="lg:col-start-1 lg:row-start-1">
      <h2 className="text-[20px] font-extrabold tracking-[-0.05em] sm:text-[22px]">어떤 말을 들으셨슈?</h2>
      <p className="mt-0.5 text-[14px] text-muted">들은 말 그대로 넣으면 진짜 의도와 답장까지 알려 드려유.</p>

      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          run(text)
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={200}
          aria-label="들은 말 입력"
          placeholder="예) 담에 밥 한번 먹쥬"
          className="min-w-0 flex-1 rounded-2xl border-[1.5px] border-[#dfe3ea] bg-white px-4 py-3 text-[16px] outline-none focus:border-orange"
        />
        <button className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-navy px-4 py-3 font-bold text-white shadow-[0_3px_5px_#11244914] transition hover:bg-[#24395f] sm:px-5">
          <Search size={18} /> 해독하기
        </button>
      </form>
      </div>

      <div ref={resultRef} aria-live="polite" className="lg:sticky lg:top-4 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
        {!result && (
          <div className="hidden h-full min-h-[320px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#ebe5d8] bg-[#fffdf7] p-6 text-center text-muted lg:flex">
            <Mascot className="w-32" />
            <p className="mt-3 font-bold text-navy">왼쪽에서 들은 말을 넣거나 예시를 누르면<br />여기에 속마음이 떠유.</p>
          </div>
        )}
        {loading && <div className="mt-4 lg:mt-0"><div className="mb-2 flex items-center gap-2 rounded-xl bg-[#fff4e5] px-3 py-2 text-[14px] font-bold text-[#b74610] lg:mt-0"><span className="size-3 animate-ping rounded-full bg-orange" />AI가 속마음 해독 중이유…</div></div>}
        {result && (
          <div key={result.n} className="anim-enter mt-4 lg:mt-0 rounded-2xl border border-[#ebe5d8] bg-[#f8f9fc] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] text-muted">“{result.input}”</span>
              <SourceBadge source={result.r.source} />
            </div>
            <div className="mt-2 text-[13px] font-bold text-orange">실제 속마음</div>
            <p className="mt-0.5 text-[20px] font-extrabold leading-snug tracking-[-0.05em] sm:text-[23px] lg:text-[26px]">{result.r.meaning}</p>
            <Gauges values={result.r} animKey={String(result.n)} />
            <div className="mt-4 rounded-xl bg-[#ffefb8] p-3">
              <div className="flex items-center justify-between gap-2">
                <b className="inline-flex items-center gap-1 text-[14px]"><MessageCircleHeart size={16} /> 추천 모범 답안</b>
                <CopyButton text={result.r.bestReply} label="답안 복사" />
              </div>
              <p className="mt-1 text-[16px] font-semibold">{result.r.bestReply}</p>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <small className="text-[12px] text-muted">{result.r.note}</small>
              <CopyButton text={shareText} label="결과 복사" />
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-start-1 lg:row-start-2">
      <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="상황 필터">
        {CATEGORIES.map((c) => (
          <Chip key={c} active={filter === c} onClick={() => { setFilter(c); setShowAll(false) }}>
            {c}
          </Chip>
        ))}
      </div>
      <div className="mt-3 text-[13px] font-bold text-muted">눌러서 바로 해독 · {examples.length}개</div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {visible.map((e) => (
          <Chip key={e.id} active={result?.r.matchedId === e.id && result.r.matchType === 'exact'} onClick={() => run(e.phrase)}>
            {e.phrase}
          </Chip>
        ))}
        {examples.length > 12 && (
          <button type="button" onClick={() => setShowAll((v) => !v)} className="px-2 py-1.5 text-[14px] font-bold text-orange underline-offset-2 hover:underline">
            {showAll ? '접기' : `+${examples.length - 12}개 더 보기`}
          </button>
        )}
      </div>
      <p className="mt-4 text-[12px] text-muted">말투·관계·표정에 따라 뜻은 달라져유. 수치는 재미로만 봐 주세요.</p>
      </div>
    </div>
  )
}
