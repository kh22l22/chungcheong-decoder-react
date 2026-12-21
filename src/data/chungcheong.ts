// 자동 생성: 피클 프로토타입(chungcheong-decoder-plus.html)에서 이식 → 이후 이 파일만 수정
// 규칙: 파이프 문자열·숫자 인덱스 참조 금지. 모든 연결은 id로.

export type Category = '일상·식사' | '직장·약속' | '거절·불만' | '칭찬·감정'
export const CATEGORIES: readonly ('전체' | Category)[] = ['전체', '일상·식사', '직장·약속', '거절·불만', '칭찬·감정']

export interface DecoderEntry {
  id: string
  phrase: string
  category: Category
  meaning: string
  rejection: number // 반대·거절 시그널 0~100
  sincerity: number // 진심도 0~100
  difficulty: number // 눈치 난이도 0~100
  bestReply: string
}

export interface QuizItem {
  id: string
  decoderId: string // DECODER_ENTRIES의 id
  situation: string
  options: [string, string, string]
  answerIndex: 0 | 1 | 2
  explanation: string
}

export interface TranslateEntry {
  id: string
  standard: string
  keyword: string // 정규화된 입력에 포함되면 매칭
  mild: string // 순한맛
  medium: string // 보통맛
  spicy: string // 원어민 매운맛
  nuance: string
}

export const DECODER_ENTRIES: DecoderEntry[] = [
  { id: 'd01', phrase: "그려유, 알아서 하슈", category: "거절·불만", meaning: "이미 할 말은 다 했어. 더 말해 봐야 뭐 해.", rejection: 85, sincerity: 25, difficulty: 80, bestReply: "잠깐만요, 어떤 점이 제일 걸리세요?" },
  { id: 'd02', phrase: "담에 밥 한번 먹쥬", category: "직장·약속", meaning: "반가웠어. 날짜까지 잡자는 건 아직 아니야.", rejection: 65, sincerity: 45, difficulty: 60, bestReply: "좋아요. 시간 되실 때 연락 주세요." },
  { id: 'd03', phrase: "그게 좀 애매하네유", category: "거절·불만", meaning: "그 조건으로는 곤란해. 다른 방법 없을까?", rejection: 88, sincerity: 80, difficulty: 45, bestReply: "어떤 조건을 바꾸면 괜찮을까요?" },
  { id: 'd04', phrase: "참 대단하슈", category: "칭찬·감정", meaning: "그렇게 당당한 것도 재주다.", rejection: 70, sincerity: 15, difficulty: 94, bestReply: "제가 놓친 게 있나요?" },
  { id: 'd05', phrase: "아녀유, 괜찮어유", category: "일상·식사", meaning: "마음은 고맙지만 지금은 충분해.", rejection: 90, sincerity: 90, difficulty: 55, bestReply: "알겠어요. 필요하면 말씀하세요." },
  { id: 'd06', phrase: "볼 만하네유", category: "칭찬·감정", meaning: "기대보다 꽤 좋았어. 한 번 더 봐도 좋겠다.", rejection: 8, sincerity: 88, difficulty: 62, bestReply: "어느 부분이 제일 좋았어요?" },
  { id: 'd07', phrase: "거 뭐 꼭 그래야 되나유?", category: "거절·불만", meaning: "나는 반대야. 생략하면 안 될까?", rejection: 95, sincerity: 85, difficulty: 30, bestReply: "그럼 꼭 필요한 것만 남길까요?" },
  { id: 'd08', phrase: "그냥 아무거나 먹쥬", category: "일상·식사", meaning: "딱히 떠오르진 않아. 후보를 좀 줘 봐.", rejection: 35, sincerity: 62, difficulty: 73, bestReply: "칼국수랑 두부두루치기 중에 어때요?" },
  { id: 'd09', phrase: "밥은 잡쉈어유?", category: "일상·식사", meaning: "잘 지냈어? 끼니는 챙겼나 궁금해.", rejection: 5, sincerity: 90, difficulty: 20, bestReply: "네, 어르신도 드셨어요?" },
  { id: 'd10', phrase: "한술 더 뜨셔", category: "일상·식사", meaning: "좀 더 먹고 가. 넉넉히 해 놨어.", rejection: 2, sincerity: 96, difficulty: 15, bestReply: "그럼 한 숟갈만 더 주세요." },
  { id: 'd11', phrase: "입에 맞으려나 몰러유", category: "일상·식사", meaning: "맛이 어떤지 듣고 싶어.", rejection: 10, sincerity: 82, difficulty: 45, bestReply: "간이 딱 좋아요." },
  { id: 'd12', phrase: "찬찬히 드셔유", category: "일상·식사", meaning: "급하게 먹다 체할까 걱정돼.", rejection: 5, sincerity: 95, difficulty: 20, bestReply: "네, 천천히 먹을게요." },
  { id: 'd13', phrase: "배가 부른가 벼", category: "일상·식사", meaning: "많이 남겼네. 혹시 입에 안 맞아?", rejection: 33, sincerity: 55, difficulty: 76, bestReply: "맛있는데 양이 많네요." },
  { id: 'd14', phrase: "시간 봐서유", category: "직장·약속", meaning: "확답하기 어려워. 나를 빼고 계획해도 돼.", rejection: 74, sincerity: 68, difficulty: 60, bestReply: "그럼 일단 저희끼리 정할게요." },
  { id: 'd15', phrase: "한번 생각해 볼게유", category: "직장·약속", meaning: "지금 당장은 동의하기 어려워.", rejection: 68, sincerity: 56, difficulty: 71, bestReply: "언제쯤 다시 여쭤볼까요?" },
  { id: 'd16', phrase: "내일 봐도 되쥬?", category: "직장·약속", meaning: "오늘은 여기서 마무리하고 싶어.", rejection: 75, sincerity: 90, difficulty: 35, bestReply: "내일 오전에 이어가요." },
  { id: 'd17', phrase: "슬슬 가야겄네유", category: "직장·약속", meaning: "이제 자리에서 일어나자.", rejection: 82, sincerity: 94, difficulty: 22, bestReply: "같이 나갈까요?" },
  { id: 'd18', phrase: "금방 간다니께유", category: "직장·약속", meaning: "가고 있으니 조금만 기다려 줘.", rejection: 15, sincerity: 75, difficulty: 52, bestReply: "도착할 때 알려 주세요." },
  { id: 'd19', phrase: "고생 좀 하셨네유", category: "직장·약속", meaning: "일이 꽤 어려웠을 텐데 수고했어.", rejection: 5, sincerity: 91, difficulty: 30, bestReply: "덕분에 잘 마쳤어요." },
  { id: 'd20', phrase: "굳이유?", category: "거절·불만", meaning: "안 해도 될 일 같은데 이유가 있어?", rejection: 92, sincerity: 88, difficulty: 30, bestReply: "필요한지 다시 볼게요." },
  { id: 'd21', phrase: "쪼까 힘들겄는디유", category: "거절·불만", meaning: "사실상 어렵다고 봐 줘.", rejection: 96, sincerity: 95, difficulty: 25, bestReply: "무리하지 마세요. 다른 길을 찾을게요." },
  { id: 'd22', phrase: "거시기하네유", category: "거절·불만", meaning: "딱 집어 말하긴 불편하지만 뭔가 걸려.", rejection: 69, sincerity: 70, difficulty: 92, bestReply: "편할 때 살짝 알려 주세요." },
  { id: 'd23', phrase: "맘대로 하셔", category: "거절·불만", meaning: "더 설득할 기운이 없어.", rejection: 85, sincerity: 30, difficulty: 78, bestReply: "먼저 의견을 들을게요." },
  { id: 'd24', phrase: "워메 잘했네유", category: "칭찬·감정", meaning: "제법인데? 정말 기특하다.", rejection: 3, sincerity: 95, difficulty: 15, bestReply: "감사해요. 뿌듯하네요." },
  { id: 'd25', phrase: "보통이 아니네유", category: "칭찬·감정", meaning: "생각보다 실력이 대단해.", rejection: 12, sincerity: 85, difficulty: 56, bestReply: "좋게 봐 주셔서 감사해요." },
  { id: 'd26', phrase: "인자 사람 됐네유", category: "칭찬·감정", meaning: "많이 늘었네. 장난 반 칭찬 반이야.", rejection: 14, sincerity: 78, difficulty: 77, bestReply: "이제 좀 봐줄 만하죠?" },
  { id: 'd27', phrase: "허허 그러게유", category: "칭찬·감정", meaning: "딱히 덧붙일 말이 없네.", rejection: 40, sincerity: 48, difficulty: 82, bestReply: "다른 얘기 할까요?" },
  { id: 'd28', phrase: "여기 맛은 괜찮네유", category: "일상·식사", meaning: "맛없진 않은데 또 올 정도는 아니야.", rejection: 72, sincerity: 60, difficulty: 76, bestReply: "다음엔 다른 데 가 볼까요?" },
  { id: 'd29', phrase: "좀 싱겁네유", category: "일상·식사", meaning: "소금이나 양념 좀 더 주면 좋겠어.", rejection: 10, sincerity: 88, difficulty: 35, bestReply: "소금통 바로 드릴게요!" },
  { id: 'd30', phrase: "배불러유", category: "일상·식사", meaning: "진짜 배부르거나, 한 번 더 권해 주면 먹을 수도 있어.", rejection: 55, sincerity: 70, difficulty: 58, bestReply: "조금만 더 덜어 드릴까요?" },
  { id: 'd31', phrase: "따뜻할 때 드셔유", category: "일상·식사", meaning: "식으면 맛없으니 얼른 먹어 줘.", rejection: 10, sincerity: 92, difficulty: 28, bestReply: "감사해요, 바로 먹을게요!" },
  { id: 'd32', phrase: "반찬이 입에 맞으려나", category: "일상·식사", meaning: "맛있다고 한마디 해 주면 좋겠다.", rejection: 5, sincerity: 86, difficulty: 42, bestReply: "어머, 간이 딱 맞고 진짜 맛있어요!" },
  { id: 'd33', phrase: "이 집 줄은 왜 이리 길대유", category: "일상·식사", meaning: "성심당 수준이면 인정, 아니면 딴 데 가고 싶어.", rejection: 65, sincerity: 75, difficulty: 52, bestReply: "포장만 빠르게 하고 옆으로 빠질까요?" },
  { id: 'd34', phrase: "대전이 뭐 볼 게 있나유", category: "칭찬·감정", meaning: "사실 은근 좋은 데 많은데 내가 먼저 자랑하긴 쑥스러워.", rejection: 15, sincerity: 78, difficulty: 68, bestReply: "오히려 조용해서 살기 진짜 좋더라구요!" },
  { id: 'd35', phrase: "그 돈 주고 이걸 샀어유?", category: "거절·불만", meaning: "솔직히 좀 호구 잡힌 것 같아.", rejection: 82, sincerity: 65, difficulty: 64, bestReply: "에고, 다음엔 먼저 물어보고 살게요!" },
  { id: 'd36', phrase: "제가 내일 연락드릴게유", category: "직장·약속", meaning: "먼저 안 줄 확률이 절반 이상이야.", rejection: 62, sincerity: 42, difficulty: 74, bestReply: "그럼 내일 오후에 제가 먼저 여쭤볼까요?" },
  { id: 'd37', phrase: "아직 검토 중이어유", category: "직장·약속", meaning: "사실상 보류 중이거나 우선순위가 밀렸어.", rejection: 78, sincerity: 55, difficulty: 79, bestReply: "언제쯤 방향이 정해질까요?" },
  { id: 'd38', phrase: "좋기는 좋은디유", category: "거절·불만", meaning: "가격이나 조건 때문에 안 할 확률 90%야.", rejection: 86, sincerity: 82, difficulty: 66, bestReply: "어느 조건이 제일 부담되세요?" },
  { id: 'd39', phrase: "그건 좀 지켜봐야겄네유", category: "직장·약속", meaning: "지금 찬성도 반대도 안 하겠어.", rejection: 58, sincerity: 62, difficulty: 63, bestReply: "확인 필요한 기준을 같이 정할까요?" },
  { id: 'd40', phrase: "이번 주는 좀 그렇고유", category: "직장·약속", meaning: "이번 주 절대 안 됨. 다음 주도 미정.", rejection: 89, sincerity: 70, difficulty: 54, bestReply: "다음 달쯤 편하신 날 있으세요?" },
  { id: 'd41', phrase: "무슨 일 있었어유?", category: "칭찬·감정", meaning: "표정 다 티 나. 털어놓아도 돼.", rejection: 5, sincerity: 95, difficulty: 22, bestReply: "좀 지치긴 했어요, 들어주셔서 감사해요." },
  { id: 'd42', phrase: "그 사람 참 재미지네유", category: "칭찬·감정", meaning: "말이 좀 이상하거나 특이한 사람이야.", rejection: 60, sincerity: 40, difficulty: 84, bestReply: "저만 그렇게 느낀 게 아니었군요." },
  { id: 'd43', phrase: "고집이 보통이 아니네유", category: "거절·불만", meaning: "내 말 좀 들어 줬으면 좋겠어.", rejection: 70, sincerity: 60, difficulty: 70, bestReply: "한 발만 물러서서 다시 볼까요?" },
  { id: 'd44', phrase: "천천히 가유, 급한 거 아녀유", category: "직장·약속", meaning: "사실 조금만 서둘러 주면 좋겠어.", rejection: 30, sincerity: 64, difficulty: 72, bestReply: "지금 바로 출발하면 맞출게요!" },
  { id: 'd45', phrase: "바쁘신데 뭘 오셨어유", category: "직장·약속", meaning: "고맙긴 한데 솔직히 좀 부담스러워.", rejection: 42, sincerity: 74, difficulty: 68, bestReply: "잠깐 얼굴만 뵙고 바로 일어날게요." },
  { id: 'd46', phrase: "아이고, 뭘 이런 걸 다", category: "칭찬·감정", meaning: "진심으로 고맙고 기분 진짜 좋아.", rejection: 8, sincerity: 97, difficulty: 30, bestReply: "별거 아니에요, 맛있게 드세요!" },
  { id: 'd47', phrase: "요즘 다들 힘들쥬", category: "칭찬·감정", meaning: "네 얘기만 힘든 거 아님 / 나도 빠듯해.", rejection: 35, sincerity: 66, difficulty: 50, bestReply: "다들 고생이 많네요, 힘내요." },
  { id: 'd48', phrase: "이 정도면 됐쥬?", category: "직장·약속", meaning: "여기서 마무리하자. 더 시키지 마.", rejection: 84, sincerity: 88, difficulty: 38, bestReply: "네, 여기서 깔끔하게 정리할게요!" },
  { id: 'd49', phrase: "그거 참 신기하네유", category: "칭찬·감정", meaning: "좋은 뜻인지 어이없다는 뜻인지 억양 확인 필수!", rejection: 55, sincerity: 38, difficulty: 88, bestReply: "어떻게 하면 더 나아질까요?" },
  { id: 'd50', phrase: "나중에 천천히 얘기하쥬", category: "직장·약속", meaning: "지금은 기분이 상해서 말 섞기 싫어.", rejection: 82, sincerity: 60, difficulty: 76, bestReply: "시간 두고 편하실 때 다시 말씀 나눌게요." },
  { id: 'd51', phrase: "그렇게 급할 거 있나유", category: "거절·불만", meaning: "나는 반대하거나 아직 준비가 안 됐어.", rejection: 78, sincerity: 72, difficulty: 65, bestReply: "여유 있게 일정부터 다시 맞출까요?" },
  { id: 'd52', phrase: "별일 없쥬?", category: "칭찬·감정", meaning: "진짜 걱정되거나 네 근황이 궁금해.", rejection: 5, sincerity: 90, difficulty: 18, bestReply: "잘 지내요! 덕분에 챙겨 먹어요." },
  { id: 'd53', phrase: "먹을 만하네유", category: "일상·식사", meaning: "충청도 상위 5% 인생 맛집 극찬.", rejection: 3, sincerity: 96, difficulty: 75, bestReply: "와, 여기 진짜 인정하시는군요!" },
  { id: 'd54', phrase: "집에 가서 쉬셔유", category: "직장·약속", meaning: "오늘 수고했으니 이만 헤어지자.", rejection: 68, sincerity: 94, difficulty: 25, bestReply: "네, 조심히 들어가세요!" },
]

export const QUIZ_ITEMS: QuizItem[] = [
  { id: 'q1', decoderId: 'd01', situation: "두 번이나 말렸는데 내가 또 같은 계획을 밀어붙이자 친구가 한숨을 쉬며 말했다.", options: ["전적으로 믿고 맡길게.", "더 말해 봐야 소용없겠네.", "계획을 더 자세히 알려 줘."], answerIndex: 1, explanation: "두 번 말린 뒤의 한숨이 단서예유. 결정권을 준다기보다 대화에서 한발 물러난 거쥬." },
  { id: 'q2', decoderId: 'd02', situation: "오랜만에 만난 동창이 날짜는 안 잡고 버스에 오르며 말했다.", options: ["반가웠다는 인사로 받아 줘.", "내일 점심을 예약해 줘.", "지금 같이 밥 먹으러 가자."], answerIndex: 0, explanation: "날짜 없이 헤어지며 한 말이라 반가움에 더 가까워유." },
  { id: 'q3', decoderId: 'd03', situation: "금요일 퇴근 직전, 월요일 아침까지 보고서를 달랬더니 동료가 달력을 보며 말했다.", options: ["주말 근무가 좋아.", "무슨 보고서인지 몰라.", "마감 시간을 조정해 줘."], answerIndex: 2, explanation: "달력을 보고 머뭇거렸으니 일정이 빠듯하단 얘기쥬." },
  { id: 'q4', decoderId: 'd04', situation: "한 시간 늦고도 내가 제일 빨리 왔다고 농담하자 선배가 눈을 가늘게 뜨며 말했다.", options: ["순발력이 부러워.", "늦고도 참 당당하네.", "다음에도 이렇게 와."], answerIndex: 1, explanation: "한 시간 기다린 사람 앞이잖유. 칭찬보단 따끔한 한마디예유." },
  { id: 'q5', decoderId: 'd05', situation: "두 그릇을 비운 손님이 배를 두드리며 세 번째 그릇을 손으로 막았다.", options: ["정말 배가 불러.", "한 그릇 더 줘.", "다른 메뉴가 먹고 싶어."], answerIndex: 0, explanation: "배도 두드리고 손까지 내저었으니 이제 그만 권해도 돼유." },
  { id: 'q6', decoderId: 'd06', situation: "영화가 끝나자마자 아버지가 다음 상영 시간을 찾아보며 말했다.", options: ["시간이 아까웠어.", "내용이 이해가 안 돼.", "꽤 마음에 들었어."], answerIndex: 2, explanation: "다음 회차까지 찾는 걸 보니 아껴 둔 칭찬이 나온 거쥬." },
  { id: 'q7', decoderId: 'd07', situation: "회의를 한 시간 더 하자니 팀원이 노트북을 덮으며 말했다.", options: ["한 시간 더 하자.", "이쯤에서 끝내자.", "회의실을 옮기자."], answerIndex: 1, explanation: "노트북은 벌써 퇴근했네유. 꼭 필요하냐는 질문에 반대가 담겼어유." },
  { id: 'q8', decoderId: 'd08', situation: "점심 메뉴를 묻자 동료가 한참 고민하다 내 휴대폰의 맛집 목록을 슬쩍 봤다.", options: ["점심은 거를게.", "매일 같은 것만 먹자.", "몇 개만 골라서 제안해 줘."], answerIndex: 2, explanation: "목록에 눈이 가는 걸 보니 선택지를 좁혀 주면 좋겠쥬." },
]

export const TRANSLATE_ENTRIES: TranslateEntry[] = [
  { id: 't01', standard: "지금 바빠서 못 가", keyword: "바빠", mild: "지금은 좀 바빠서 못 가유.", medium: "지금은 몸을 빼기가 영 어렵네유.", spicy: "몸이 두 개면 한 놈 보낼 텐디유.", nuance: "지금은 갈 여력이 없다는 거절" },
  { id: 't02', standard: "가격이 너무 비싸요", keyword: "비싸", mild: "가격이 좀 세네유.", medium: "지갑이 쪼까 얇아서유.", spicy: "이거 사면 이번 달은 물만 먹겄슈.", nuance: "예산을 넘겨서 망설이는 중" },
  { id: 't03', standard: "별로인데요", keyword: "별로", mild: "제 취향은 아니네유.", medium: "다른 것도 한번 볼까유?", spicy: "이거 말고는 다 나갔슈?", nuance: "다른 선택지를 원하는 불만" },
  { id: 't04', standard: "내일로 미룹시다", keyword: "내일로미", mild: "내일 하면 어떨까유?", medium: "하루 묵혔다 보시쥬.", spicy: "내일 해도 해는 서쪽으로 질 텐디유.", nuance: "오늘은 마무리하고 싶은 제안" },
  { id: 't05', standard: "배고파요", keyword: "배고", mild: "배가 좀 고프네유.", medium: "밥때가 지나지 않았슈?", spicy: "배 속에서 풍물패가 놀아유.", nuance: "얼른 식사하자는 신호" },
  { id: 't06', standard: "집에 가고 싶어요", keyword: "집에가", mild: "인자 집에 가고 싶네유.", medium: "슬슬 일어날 때가 됐쥬?", spicy: "집에서 내 얼굴 잊어먹겄슈.", nuance: "자리를 마치고 싶다는 뜻" },
  { id: 't07', standard: "빨리 와요", keyword: "빨리와", mild: "조금만 서둘러 주셔유.", medium: "어디쯤 오셨대유?", spicy: "오시다가 길도 닦고 오셔유?", nuance: "기다림이 길어져 재촉하는 중" },
  { id: 't08', standard: "조용히 해 주세요", keyword: "조용", mild: "소리 좀 줄여 주셔유.", medium: "벽이 쪼까 얇아서유.", spicy: "옆 동네서도 다 들리겄슈.", nuance: "소음이 거슬린다는 부탁" },
  { id: 't09', standard: "너무 추워요", keyword: "추워", mild: "쌀쌀하네유.", medium: "문 좀 닫아도 될까유?", spicy: "여기서 동태 팔아도 되겄슈.", nuance: "따뜻하게 해 달라는 신호" },
  { id: 't10', standard: "너무 더워요", keyword: "더워", mild: "좀 덥네유.", medium: "바람 좀 쐴까유?", spicy: "여가 찜질방이었슈?", nuance: "더위를 식히고 싶은 마음" },
  { id: 't11', standard: "피곤해요", keyword: "피곤", mild: "좀 고단하네유.", medium: "잠깐 쉬었다 가쥬.", spicy: "눈꺼풀에 누가 돌을 얹었슈.", nuance: "휴식이 필요하다는 뜻" },
  { id: 't12', standard: "맛있어요", keyword: "맛있", mild: "참 맛나유.", medium: "밥 한 공기 더 있나유?", spicy: "솥째로 주시면 안 돼유?", nuance: "더 먹고 싶을 만큼 큰 칭찬" },
  { id: 't13', standard: "싫어요", keyword: "싫어", mild: "저는 사양할게유.", medium: "저는 빠져도 되쥬?", spicy: "저까지 끼면 자리가 좁겄슈.", nuance: "참여하지 않겠다는 거절" },
  { id: 't14', standard: "잘했어요", keyword: "잘했", mild: "잘하셨네유.", medium: "제법인디유?", spicy: "인자 제가 배워야겄슈.", nuance: "실력을 인정하는 칭찬" },
  { id: 't15', standard: "그만합시다", keyword: "그만", mild: "인자 그만하쥬.", medium: "이만하면 됐쥬?", spicy: "오늘 안에 끝낼 생각은 있으슈?", nuance: "마무리하자는 요청" },
  { id: 't16', standard: "도와주세요", keyword: "도와", mild: "좀 도와주실래유?", medium: "손 하나만 빌려주실 수 있슈?", spicy: "손이 두 개밖에 없는 게 한이네유.", nuance: "혼자 하기 어려워 도움을 청하는 중" },
  { id: 't17', standard: "오늘 회식 안 갈래요", keyword: "회식", mild: "오늘은 좀 빠져도 될까유?", medium: "몸이 쪼까 찌뿌둥해서유.", spicy: "술자리 빠지는 것도 효도지유 뭐.", nuance: "회식 불참을 돌려서 말함" },
  { id: 't18', standard: "칼퇴하고 싶어요", keyword: "칼퇴", mild: "슬슬 퇴근할 때가 됐쥬?", medium: "오늘 해 다 지겄네유.", spicy: "회사에 주민등록 옮기겄슈.", nuance: "정시 퇴근하고 싶은 마음" },
  { id: 't19', standard: "네고 좀 해 주세요", keyword: "네고", mild: "조금만 깎아 주실 수 있슈?", medium: "이 값에 사기엔 손이 좀 떨리네유.", spicy: "택배비만 빼 주셔도 절하고 살 텐디유.", nuance: "중고거래 가격 흥정" },
  { id: 't20', standard: "답장이 왜 이렇게 늦어요", keyword: "답장", mild: "바쁘셨나 봐유?", medium: "폰이 잠깐 딴 데 갔었나 봐유.", spicy: "비둘기 편으로 답장 오고 있슈?", nuance: "읽씹·늦은 답장에 서운함" },
  { id: 't21', standard: "소개팅 거절할래요", keyword: "소개팅", mild: "지금은 때가 아닌 것 같아유.", medium: "좋은 분 만나시길 빌게유.", spicy: "내 팔자에 연애는 사치인가 봐유.", nuance: "부드럽게 소개팅 거절" },
  { id: 't22', standard: "발표 너무 떨려요", keyword: "발표", mild: "쪼까 긴장되네유.", medium: "심장이 먼저 무대 올라갔슈.", spicy: "마이크 잡으면 이름도 까먹겄네유.", nuance: "발표 전 긴장 표현" },
  { id: 't23', standard: "마감 좀 미뤄 주세요", keyword: "마감", mild: "시간을 쪼까 더 주실래유?", medium: "이대로 내면 창피해서 못 보겄슈.", spicy: "내일 아침이면 사람다운 게 나올 텐디유.", nuance: "마감 연장 요청" },
  { id: 't24', standard: "야근하기 싫어요", keyword: "야근", mild: "오늘 안에 꼭 해야 되나유?", medium: "눈이 화면이랑 뽀뽀하겄네유.", spicy: "별 보고 출근해서 해 뜨고 집에 가겄슈.", nuance: "야근 반대 표현" },
  { id: 't25', standard: "커피 내가 살게요", keyword: "커피", mild: "오늘은 제가 한 잔 쏠게유.", medium: "지갑이 오늘따라 말랑하네유.", spicy: "아아 한 잔 사 드리려고 오늘 출근했슈.", nuance: "기분 좋게 커피 한턱" },
  { id: 't26', standard: "그만 좀 잔소리하세요", keyword: "잔소리", mild: "인자 알았어유.", medium: "귀에 딱지 앉을 것 같네유.", spicy: "그 말씀 녹음해서 벨소리로 해 둘까유?", nuance: "잔소리를 유머 있게 차단" },
  { id: 't27', standard: "길 잃었어요", keyword: "길잃", mild: "여가 어디쯤인지 모르겄네유.", medium: "지도는 맞는데 내 발이 틀렸슈.", spicy: "내비게이션이 나를 대전 구경시켜 주네유.", nuance: "길 헤맨 상황 전달" },
  { id: 't28', standard: "늦어서 죄송해요", keyword: "늦었", mild: "조금 늦었네유, 죄송해유.", medium: "신호가 저를 붙잡고 안 놔줬슈.", spicy: "날아오려다 날개 두고 왔슈.", nuance: "지각 사과를 부드럽게" },
  { id: 't29', standard: "오늘 옷 잘 어울려요", keyword: "옷", mild: "오늘 좀 멋지네유.", medium: "거울 보고 나오셨나 봐유.", spicy: "오늘 대전에서 제일 반짝이슈.", nuance: "과하지 않은 충청도식 칭찬" },
  { id: 't30', standard: "대전 진짜 재밌네요", keyword: "대전", mild: "대전이 은근 볼 만하쥬?", medium: "성심당만 있는 줄 아셨쥬?", spicy: "노잼도시라던 사람들 다 여기 숨어 있슈.", nuance: "대전 호감 표현" },
  { id: 't31', standard: "다이어트 내일부터 할래요", keyword: "다이어트", mild: "오늘은 그냥 먹쥬 뭐.", medium: "내일부터 진짜 해 보쥬.", spicy: "오늘 먹은 빵은 0칼로리로 치는 거유.", nuance: "오늘만 먹겠다는 합리화" },
]
