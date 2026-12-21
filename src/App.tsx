import { useState } from 'react'
import { ScanSearch, Timer, ArrowLeftRight } from 'lucide-react'
import DecoderTab from './components/DecoderTab'
import QuizTab from './components/QuizTab'
import TranslateTab from './components/TranslateTab'

const TABS = [
  { id: 'decoder', label: '속마음 해독기', Icon: ScanSearch },
  { id: 'quiz', label: '10초 눈치 테스트', Icon: Timer },
  { id: 'translate', label: '표준어 → 충청도', Icon: ArrowLeftRight },
] as const
type TabId = (typeof TABS)[number]['id']

export default function App() {
  // ?tab=quiz | translate 로 특정 탭 바로 열기(부스 QR·시연용)
  const [tab, setTab] = useState<TabId>(() => {
    const t = new URLSearchParams(window.location.search).get('tab')
    return TABS.some((x) => x.id === t) ? (t as TabId) : 'decoder'
  })
  return (
    <main className="mx-auto max-w-[792px] px-3 pt-5 sm:px-5 sm:pt-8 lg:max-w-[1160px] lg:px-8">
      <header className="text-center">
        <div className="mb-1 inline-flex items-center gap-2 text-[11px] font-black tracking-[0.12em] text-muted">
          <span className="relative -rotate-6 rounded-[10px] bg-[#ff762e] px-1.5 font-mono text-[14px] leading-5 tracking-normal text-white">•••</span>
          대전과 AI
        </div>
        <h1 className="text-[clamp(28px,6.5vw,44px)] font-black leading-tight tracking-[-0.07em]">
          충청도 속마음 <span className="hl text-orange">해독기</span>
        </h1>
        <p className="mt-1 text-[14px] text-muted sm:text-[15px]">말은 느려도, 눈치는 빨라야 혀유. 돌려 말한 진짜 의도를 1초 만에.</p>
      </header>

      <nav className="mt-4 flex gap-1 rounded-[19px] bg-sand p-1 sm:mt-6 sm:p-1.5" role="tablist">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`flex flex-1 flex-col items-center justify-center gap-0.5 whitespace-nowrap rounded-2xl px-1 py-2 text-[clamp(11.5px,3.4vw,15px)] font-bold transition sm:flex-row sm:gap-2 sm:py-2.5 ${
              tab === id ? 'bg-navy text-white shadow-[0_3px_5px_#11244914]' : 'text-[#566073] hover:text-navy'
            }`}
          >
            <Icon size={19} />
            {label}
          </button>
        ))}
      </nav>

      <section key={tab} className="anim-enter mt-3 rounded-[22px] border border-[#ebe5d8] bg-white p-4 shadow-[0_7px_0_#eddfc34d,0_12px_35px_#54330009] sm:mt-4 sm:rounded-[26px] sm:p-7 lg:p-9">
        {tab === 'decoder' && <DecoderTab />}
        {tab === 'quiz' && <QuizTab />}
        {tab === 'translate' && <TranslateTab />}
      </section>

      <footer className="my-6 text-center text-[12px] text-muted sm:text-[13px]">
        AI프렌즈 대전 × AI 120분 해커톤 출품작 · Claude Code 제작 · 개인정보/서버 저장 없음
      </footer>
    </main>
  )
}
