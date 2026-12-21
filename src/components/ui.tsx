import { useState, type ReactNode } from 'react'
import { Check, Copy, Sparkles, BookOpen } from 'lucide-react'
import type { Source } from '../services/types'

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const a = document.createElement('textarea')
    a.value = text
    a.style.position = 'fixed'
    a.style.opacity = '0'
    document.body.append(a)
    a.select()
    let ok = false
    try { ok = document.execCommand('copy') } catch { ok = false }
    a.remove()
    return ok
  }
}

export function CopyButton({ text, label = '복사', className = '' }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<'idle' | 'done' | 'fail'>('idle')
  return (
    <button
      type="button"
      onClick={async () => {
        const ok = await copyToClipboard(text)
        setState(ok ? 'done' : 'fail')
        if (!ok) window.prompt('텍스트를 선택해 복사하세요', text)
        setTimeout(() => setState('idle'), 1400)
      }}
      className={`inline-flex shrink-0 items-center gap-1 rounded-full border-[1.5px] border-[#dfe3ea] bg-white px-3 py-1.5 text-[13px] font-bold transition hover:border-orange hover:text-[#be4511] ${className}`}
    >
      {state === 'done' ? <Check size={14} /> : <Copy size={14} />}
      {state === 'done' ? '복사 완료' : label}
    </button>
  )
}

export function SourceBadge({ source }: { source: Source }) {
  return source === 'ai' ? (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#e9f7ff] px-2.5 py-1 text-[12px] font-bold text-[#1c6fa8]">
      <Sparkles size={12} /> AI 실시간 분석
    </span>
  ) : (
    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#f1f3f7] px-2.5 py-1 text-[12px] font-bold text-muted">
      <BookOpen size={12} /> 로컬 사전
    </span>
  )
}

const GAUGES = [
  { key: 'rejection', label: '반대·거절 시그널', color: '#ff7532' },
  { key: 'sincerity', label: '진심도', color: '#33ab96' },
  { key: 'difficulty', label: '눈치 난이도', color: '#efb126' },
] as const

export type GaugeValues = { rejection: number; sincerity: number; difficulty?: number }

export function Gauges({ values, animKey }: { values: GaugeValues; animKey: string }) {
  return (
    <div className="mt-3 space-y-2.5">
      {GAUGES.filter((g) => values[g.key] !== undefined).map((g) => {
        const v = values[g.key] ?? 0
        return (
          <div key={g.key}>
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-muted">{g.label}</span>
              <b>{v}%</b>
            </div>
            <div className="mt-1 h-2.5 overflow-hidden rounded-full bg-[#edf0f5]" role="meter" aria-label={g.label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
              <div key={animKey} className="anim-grow h-full rounded-full" style={{ width: `${v}%`, background: g.color }} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export function Chip({ active, onClick, children }: { active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border-[1.5px] px-3 py-1.5 text-[14px] font-semibold transition ${
        active ? 'border-[#ffc940] bg-[#ffdc70]' : 'border-[#dfe3ea] bg-white hover:border-orange hover:bg-[#fff5e6] hover:text-[#be4511]'
      }`}
    >
      {children}
    </button>
  )
}

export function Mascot({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 172" fill="#ffbd50" stroke="#192841" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path fill="#ff7628" d="M35 121Q6 105 6 139L36 132Q9 136 23 157L48 135" />
      <path d="M29 177Q29 111 56 91H125Q151 124 155 177" />
      <path fill="#ff692b" d="M30 109Q82 129 149 102L143 130 91 154 34 133Z" />
      <path d="M26 78C24 45 53 21 90 20S155 40 159 75C182 110 139 127 93 127S3 115 26 78Z" />
      <path stroke="#e58b2d" strokeWidth="9" d="M62 35l-6 12m32-17-6 13m33-10-6 12" />
      <path d="m63 71 20 4m33 0 19-5M94 93q7 6 15-2" fill="none" />
      <path strokeWidth="7" d="M78 76v4m51-7v4" />
      <path stroke="#ff8653" strokeWidth="8" d="M52 91h11m75-4h9" />
      <path d="M56 148Q69 169 117 171Q134 171 127 154L111 145M137 163L123 119Q117 99 104 104Q95 109 101 122Q84 116 85 131L99 163" />
      <path fill="white" d="m29 28 4 13 12 4-12 4-4 13-4-13-12-4 12-4Z" />
      <path d="m151 34 7-14m4 23 16-8m-11 20h13" />
    </svg>
  )
}

export function Scene({ line }: { line: string }) {
  return (
    <div className="dots relative flex items-end justify-center gap-3 overflow-hidden rounded-2xl pt-3">
      <Mascot className="w-[32%] max-w-[150px] shrink-0" />
      <div className="bubble-tail relative mb-6 mr-2 rounded-[20px] border-[2.5px] border-navy bg-white px-4 py-3 text-[clamp(17px,4.4vw,24px)] font-black tracking-[-0.05em] shadow-[0_4px_0_#182846]">
        “{line}”
      </div>
    </div>
  )
}
