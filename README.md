# 충청도 속마음 해독기

> 말은 느려도, 눈치는 빨라야 혀유.

AI프렌즈 대전 × AI 120분 해커톤 출품작 · 주제 「대전과 AI」

- **바로 쓰기:** https://chungcheong-decoder.vercel.app
- **한 줄 소개:** 대전 방문객·외지인 연구자가 충청도식 돌려 말하기 때문에 겪는 오해·눈치 불편을, AI가 1초 만에 진짜 의도와 모범 답안으로 통역해 줍니다.

## 문제
대덕특구에 온 외지인 연구자나 대전 방문객은 충청도식 완곡 화법을 문자 그대로 받아들이기 쉽습니다.
"담에 밥 한번 먹쥬"(진짜 약속?), "그게 좀 애매하네유"(사실상 거절), "참 대단하슈"(칭찬? 핀잔?) 같은 말을 놓치면 어색한 관계와 놓친 거절 신호로 이어집니다.

## 해결
| 탭 | 하는 일 |
|---|---|
| 속마음 해독기(첫 화면) | 들은 말 → 실제 속마음, 반대·거절 시그널/진심도/눈치 난이도 게이지, 추천 모범 답안, 결과 복사 |
| 10초 눈치 테스트 | 상황 퀴즈 8문항, 10초 타이머, 해설, 등급(서울 촌놈 → 논산 토박이), 결과 텍스트 복사 |
| 표준어 → 충청도 | 직설적인 말을 순한맛/보통맛/원어민 매운맛으로 돌려 말하기 |

링크 팁: `?q=문장`으로 열면 바로 해독, `?tab=quiz` / `?tab=translate`로 탭을 바로 엽니다.

## 작동 구조 (AI + 로컬 폴백)
```
입력 ─ 사전에 같은 문장? ─ 예 ─▶ 로컬 사전 즉시 ("로컬 사전" 배지)
        └ 아니오 ─▶ POST /api/decode (Vercel Serverless)
                     └▶ Google Gemini (gemini-3.5-flash-lite, JSON 스키마 강제)
                          성공 ─▶ "AI 실시간 분석" 배지
                          실패·7초 초과 ─▶ 로컬 엔진(키워드 단서·어미 -쥬/-유/-셔/-슈 추정)
```
- API 키는 Vercel 환경변수 `GEMINI_API_KEY`에만 있고, 브라우저 코드에는 없습니다.
- 입력은 200자까지만 보내며, 서버는 아무것도 저장하지 않습니다.
- 2026-12-21 실측: `gemini-3.5-flash-lite`(thinkingLevel minimal) 약 0.9~1.1초. `gemini-2.5-flash`는 신규 사용자에게 제공 종료(404)라 쓰지 않습니다. 실패하면 `gemini-flash-lite-latest`로 다시 시도합니다.

## 데이터
- `src/data/chungcheong.ts`: 직접 만든 충청도 표현 사전(피클 프로토타입에서 출발해 정리). 타입 지정 객체 배열이고, 항목끼리는 id로 참조합니다.
  - 속마음 해독 54개(일상·식사 / 직장·약속 / 거절·불만 / 칭찬·감정), 표준어→충청도 31개, 눈치 퀴즈 8문항
- 게이지 수치는 재미를 위한 참고값이며 공식 통계가 아닙니다.

## 기술
React 19 · Vite 8 · TypeScript · Tailwind CSS 4 · Lucide · Vercel(Serverless Function) · Google Gemini API

## 실행
```bash
npm install
npm run dev        # http://localhost:5173 (서버 함수 없이 로컬 사전으로 동작)
npm run build      # dist/
```
AI까지 쓰려면 Vercel에 배포하고 환경변수를 등록합니다.
```bash
npx vercel env add GEMINI_API_KEY --environment production
npx vercel deploy --prod
```
- `GET /api/decode?models=1`: 이 키로 쓸 수 있는 모델 이름을 확인합니다(키 값은 내보내지 않음).
- Windows 한글 경로에서는 Node의 재귀 삭제가 죽는 문제가 있어, `npm run build`가 `scripts/clean.mjs`로 `dist`를 먼저 지웁니다.

## AI 도구와 출처
- **Claude Code(Claude Opus 5.5):** 앱 설계·구현·배포·검수
- **Google Gemini API:** 앱 안 실시간 해석
- **Codex:** 한 장 설명 포스터
- **ElevenLabs:** 시연 영상 나레이션
- **초기 아이디어·프로토타입:** 피클

---
AI프렌즈 대전 × AI 120분 해커톤 출품작 · Claude Code 제작 · 개인정보/서버 저장 없음
