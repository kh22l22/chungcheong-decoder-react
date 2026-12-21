import { useEffect, useState } from 'react'
import { Timer, RotateCcw, ArrowRight } from 'lucide-react'
import { QUIZ_ITEMS } from '../data/chungcheong'
import { getDecoderEntry } from '../services/localEngine'
import { CopyButton, Gauges, Scene } from './ui'

const LIMIT = 10
const RANKS = [
  { name: '서울 촌놈', line: '담에 밥 먹자는 말에 식당부터 예약하셨쥬?' },
  { name: '대전 유학생', line: '말은 알아듣는디 한숨은 아직 번역이 필요해유.' },
  { name: '성심당 VIP', line: '빵 나오는 시간만큼 눈치도 기가 막혀유.' },
  { name: '논산 토박이', line: '이젠 말 안 해도 다 아시겄네유.' },
]

export default function QuizTab() {
  const [q, setQ] = useState(0)
  const [score, setScore] = useState(0)
  const [pick, setPick] = useState<number | null>(null) // -1 = 시간 초과
  const [left, setLeft] = useState(LIMIT)
  const total = QUIZ_ITEMS.length
  const done = pick !== null
  const finished = q >= total

  useEffect(() => {
    if (done || finished) return
    if (left <= 0) {
      setPick(-1)
      return
    }
    const t = setTimeout(() => setLeft((v) => v - 1), 1000)
    return () => clearTimeout(t)
  }, [left, done, finished])

  function answer(i: number) {
    if (done) return
    setPick(i)
    if (i === QUIZ_ITEMS[q].answerIndex) setScore((s) => s + 1)
  }
  function next() {
    setQ((v) => v + 1)
    setPick(null)
    setLeft(LIMIT)
  }
  function restart() {
    setQ(0)
    setScore(0)
    setPick(null)
    setLeft(LIMIT)
  }

  if (finished) {
    const idx = score < 3 ? 0 : score < 5 ? 1 : score < 7 ? 2 : 3
    const rank = RANKS[idx]
    const pct = Math.round((score / total) * 1000) / 10
    const share = `충청도 속마음 해독기 | 눈치 레벨 ${pct}% · ${rank.name} | ${rank.line}`
    return (
      <div className="anim-enter mx-auto max-w-[560px] text-center">
        <b className="text-[15px]">나의 눈치 레벨 · {score}/{total} 정답</b>
        <div className="anim-pop text-[56px] font-black text-orange">{pct}%</div>
        <h2 className="text-[24px] font-extrabold tracking-[-0.05em]">{rank.name}</h2>
        <p className="mt-1 text-muted">{rank.line}</p>
        <div className="mt-4 flex flex-col items-center gap-2">
          <CopyButton text={share} label="결과 텍스트 복사" className="px-4 py-2 text-[14px]" />
          <button type="button" onClick={restart} className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-navy py-3 font-bold text-white">
            <RotateCcw size={18} /> 다시 도전하기
          </button>
        </div>
      </div>
    )
  }

  const item = QUIZ_ITEMS[q]
  const entry = getDecoderEntry(item.decoderId)
  const correct = pick === item.answerIndex

  return (
    <div className="mx-auto max-w-[720px]">
      <div className="flex items-center justify-between gap-2">
        <b className="shrink-0"><span className="text-[#cc500e]">Q{String(q + 1).padStart(2, '0')}</span> <small className="text-muted">/ {String(total).padStart(2, '0')}</small></b>
        <div className="flex flex-1 gap-1 sm:mx-3">
          {QUIZ_ITEMS.map((it, i) => (
            <i key={it.id} className={`h-2 flex-1 rounded-full ${i <= q ? 'bg-[#ff772f]' : 'bg-[#edf0f5]'}`} />
          ))}
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-[14px] font-bold ${left <= 3 && !done ? 'bg-[#ffe1d6] text-[#c84016]' : 'bg-[#fff4e5] text-[#b74610]'}`} aria-live="off">
          <Timer size={15} /> {left}초
        </span>
      </div>

      <div className="mt-3"><Scene line={entry?.phrase ?? ''} /></div>
      <p className="mt-3 text-[14px] text-muted sm:text-[15px]">{item.situation}</p>
      <h2 className="text-[19px] font-extrabold tracking-[-0.05em] sm:text-[21px]">이 말의 진짜 속마음은?</h2>

      <div className="mt-1">
        {item.options.map((opt, i) => {
          const state = !done ? '' : i === item.answerIndex ? 'right' : i === pick ? 'wrong' : 'dim'
          return (
            <button
              key={i}
              type="button"
              disabled={done}
              onClick={() => answer(i)}
              className={`mt-2 flex w-full items-center gap-3 rounded-2xl border-[1.5px] px-3.5 py-3 text-left text-[15px] font-bold transition sm:text-[16px] ${
                state === 'right' ? 'border-[#35a477] bg-[#ebfaf1] text-[#127454]'
                : state === 'wrong' ? 'border-[coral] bg-[#fff1eb] text-[#c84016]'
                : state === 'dim' ? 'border-[#dfe3ea] bg-white opacity-60'
                : 'border-[#dfe3ea] bg-white hover:-translate-y-px hover:border-orange hover:bg-[#fff5e6]'
              }`}
            >
              <b className={`grid size-8 shrink-0 place-items-center rounded-lg text-[14px] ${state === 'right' ? 'bg-[#35a477] text-white' : state === 'wrong' ? 'bg-[coral] text-white' : 'bg-[#f0f3f7]'}`}>{'ABC'[i]}</b>
              <span className="flex-1">{opt}</span>
              {state === 'right' && <span>✓</span>}
              {state === 'wrong' && <span>✕</span>}
            </button>
          )
        })}
      </div>

      {done && entry && (
        <div className="anim-enter mt-4 rounded-2xl bg-[#f5f7fb] p-4" role="status">
          <strong className="text-[#cc500e]">
            {correct ? '정답이유! 🎉' : `${pick === -1 ? '시간 초과' : '오답이유!'} · 정답은 ${'ABC'[item.answerIndex]}`}
          </strong>
          <p className="mt-1.5">{item.explanation}</p>
          <Gauges values={{ rejection: entry.rejection, sincerity: entry.sincerity }} animKey={item.id} />
          <button type="button" onClick={next} className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-navy py-3 font-bold text-white">
            {q === total - 1 ? '결과 보기' : '다음 문제'} <ArrowRight size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
