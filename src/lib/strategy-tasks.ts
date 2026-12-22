export type Task={id:string;en:string;ko:string;start:number;end:number;done:boolean;kind:string;sourceUrl?:string;channels?:string[];steps?:string[];stepsKo?:string[];status?:"planned"|"active"|"approval"|"waiting";progressDay?:number;phase?:number;milestones?:{day:number;en:string;ko:string}[];dependsOn?:string[];repeatEvery?:number;workDays?:number};
export const roadmapPhases:string[][]=[
  [
    "Foundation",
    "기초 세팅"
  ],
  [
    "Activation",
    "활성화"
  ],
  [
    "Retention & revenue",
    "재방문 및 매출"
  ],
  [
    "Growth operations",
    "성과 관리"
  ]
];
export const initial:Task[]=[
  {
    "id": "product-preview",
    "phase": 0,
    "start": 1,
    "end": 1,
    "kind": "research",
    "en": "Walk through the app as a new user",
    "ko": "새 사용자로 앱 첫 체험",
    "channels": [
      "product",
      "docs"
    ],
    "steps": [
      "Install Thermer, connect a printer and finish one print.",
      "Install the Android and iOS builds and walk the receipt, label and OCR document flows end to end.",
      "Log every friction point between install and the first successful print in a shared doc."
    ],
    "stepsKo": [
      "Thermer 설치 후 프린터 연결과 첫 인쇄를 해본다.",
      "안드로이드·iOS 빌드를 설치하고 영수증·라벨·OCR 문서 흐름을 끝까지 따라간다.",
      "설치부터 첫 성공 인쇄까지의 마찰 지점을 공유 문서에 기록한다."
    ],
    "status": "planned",
    "done": true
  },
  {
    "id": "event-tracking-audit",
    "phase": 0,
    "start": 2,
    "end": 12,
    "kind": "analytics",
    "en": "Audit event tracking against the KPI list",
    "ko": "KPI 기준 이벤트 트래킹 점검",
    "channels": [
      "analytics",
      "product",
      "docs"
    ],
    "steps": [
      "Map each posting KPI to the events it needs.",
      "Map each KPI (first successful print conversion, time to first successful print, D7/D30, purchase conversion, ARPU, paywall and trial-to-paid) to the events and properties it needs.",
      "List missing or broken events and hand the gap list to the developers."
    ],
    "stepsKo": [
      "공고의 KPI마다 필요한 이벤트를 매핑한다.",
      "각 KPI(첫 성공 인쇄 전환율, 첫 인쇄까지 소요 시간, D7/D30, 구매 전환율, ARPU, 페이월·체험→유료 전환)에 필요한 이벤트와 속성을 매핑한다.",
      "누락되거나 깨진 이벤트를 정리해 개발자에게 전달한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ]
  },
  {
    "id": "review-support-radar",
    "phase": 0,
    "start": 3,
    "end": 17,
    "kind": "monitoring",
    "en": "Track app reviews and support questions",
    "ko": "앱 리뷰와 고객 문의 주기 점검",
    "channels": [
      "chatgpt",
      "claude",
      "docs"
    ],
    "steps": [
      "Cluster new Play, App Store and support messages by topic.",
      "Pull new Google Play and App Store reviews plus support queries; cluster into topics (first print and connection, paywall and limits, ads, subscription price, reliability).",
      "Tag with an AI tool, hand-check a sample, then publish counts per platform and country."
    ],
    "stepsKo": [
      "새 리뷰와 문의를 주제별로 묶어 본다.",
      "새 구글 플레이·앱스토어 리뷰와 고객 문의를 모아 주제(첫 인쇄·연결, 페이월·한도, 광고, 구독료, 안정성)로 묶는다.",
      "AI로 태깅한 뒤 표본을 직접 검증하고 플랫폼·국가별 건수를 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview"
    ],
    "repeatEvery": 14
  },
  {
    "id": "kpi-baseline",
    "phase": 0,
    "start": 10,
    "end": 20,
    "kind": "analytics",
    "en": "Build the KPI baseline dashboard",
    "ko": "KPI 베이스라인 대시보드 구축",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Set funnels, cohorts and segments for every KPI area.",
      "Build funnels, cohorts and user segments (platform, country, use case) for every KPI area in the posting.",
      "Publish the 8-week baseline in Confluence as the reference for every experiment."
    ],
    "stepsKo": [
      "KPI 영역별 퍼널과 코호트를 구성한다.",
      "공고의 모든 KPI 영역에 대해 퍼널·코호트·사용자 세그먼트(플랫폼·국가·용도)를 구성한다.",
      "8주 베이스라인을 Confluence에 공유해 모든 실험의 기준값으로 쓴다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "event-tracking-audit"
    ]
  },
  {
    "id": "user-interviews",
    "phase": 0,
    "start": 10,
    "end": 24,
    "kind": "research",
    "en": "Talk to users across personas and countries",
    "ko": "페르소나·국가별 사용자 인터뷰",
    "channels": [
      "gmail"
    ],
    "steps": [
      "Recruit six to eight users per round for one-to-one calls.",
      "Recruit 6–8 users per round from review responders, support threads and an in-app survey; cover receipt, label and OCR users on both platforms.",
      "Run 30-minute calls on problems, workflows, motivations and willingness to pay; write observations and interpretations separately."
    ],
    "stepsKo": [
      "라운드마다 6~8명을 모집해 1:1로 듣는다.",
      "리뷰 작성자·문의 사용자·앱 내 설문으로 라운드당 6~8명을 모집한다(영수증·라벨·OCR 사용자, 양쪽 플랫폼).",
      "문제·워크플로·동기·결제 의향에 관한 30분 통화 후 관찰과 해석을 분리해 적는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "review-support-radar"
    ],
    "repeatEvery": 14
  },
  {
    "id": "weekly-report",
    "phase": 0,
    "start": 7,
    "end": 88,
    "kind": "monitoring",
    "en": "Send the weekly performance report",
    "ko": "주간 성과 보고서 발송",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Report KPI moves, experiments and blockers each week.",
      "Report KPI movement, running experiments, user insights, learnings, blockers and upcoming priorities in a fixed template.",
      "Separate observations, assumptions and validated conclusions; flag failed hypotheses honestly."
    ],
    "stepsKo": [
      "매주 KPI 변화와 실험, 차단 요인을 보고한다.",
      "KPI 변동·진행 실험·사용자 인사이트·학습·차단 요인·차주 우선순위를 고정 템플릿으로 보고한다.",
      "관찰·가정·검증된 결론을 구분하고 실패한 가설도 투명하게 표시한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "product-preview",
      "event-tracking-audit"
    ],
    "repeatEvery": 7
  },
  {
    "id": "experiment-backlog",
    "phase": 0,
    "start": 14,
    "end": 22,
    "kind": "planning",
    "en": "Rank the AARRR experiment backlog",
    "ko": "AARRR 실험 백로그 우선순위",
    "channels": [
      "docs",
      "analytics"
    ],
    "steps": [
      "Score opportunities on evidence, user needs and impact.",
      "Score candidate opportunities on evidence, user needs and potential business impact; focus on Activation, Retention and Revenue.",
      "For each: hypothesis, metric baseline, expected improvement, success criteria, guardrail metrics and validation method."
    ],
    "stepsKo": [
      "근거와 사용자 니즈, 사업 영향으로 기회를 채점한다.",
      "후보 기회를 근거·사용자 니즈·사업 영향으로 채점한다(활성화·재방문·매출 집중).",
      "건별로 가설·지표 베이스라인·기대 개선치·성공 기준·가드레일 지표·검증 방법을 적는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "review-support-radar",
      "kpi-baseline"
    ]
  },
  {
    "id": "persona-v1",
    "phase": 0,
    "start": 16,
    "end": 28,
    "kind": "documentation",
    "en": "Publish persona v1 in Confluence",
    "ko": "Confluence에 페르소나 v1 게시",
    "channels": [
      "docs",
      "chatgpt"
    ],
    "steps": [
      "Describe each persona by job, platform and country.",
      "Draft personas by job (receipts, labels, OCR documents), platform and country with problems, workflows, motivations, jobs-to-be-done and willingness to pay.",
      "Mark each statement as observation, assumption or validated; publish and invite the founder to challenge it."
    ],
    "stepsKo": [
      "업무와 플랫폼, 국가별로 페르소나를 정리한다.",
      "업무(영수증·라벨·OCR 문서)·플랫폼·국가별로 문제·워크플로·동기·수행 과제(JTBD)·결제 의향을 담은 페르소나 초안을 쓴다.",
      "문장마다 관찰·가정·검증 여부를 표시하고 공유한 뒤 창업자에게 반박을 요청한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "review-support-radar",
      "user-interviews",
      "kpi-baseline"
    ]
  },
  {
    "id": "activation-funnel-map",
    "phase": 1,
    "start": 18,
    "end": 30,
    "kind": "analytics",
    "en": "Map the activation funnel to first print",
    "ko": "첫 인쇄까지 활성화 퍼널 정리",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Quantify install, connect and first print by segment.",
      "Quantify each step by platform, printer model and country; compute time to first successful print and the share of users with multiple prints in the first 7 days.",
      "Rank the biggest drop-offs and pair them with the review topics."
    ],
    "stepsKo": [
      "설치·연결·첫 인쇄 단계를 세그먼트별로 수치화한다.",
      "플랫폼·프린터 모델·국가별로 단계를 수치화하고 첫 성공 인쇄까지 소요 시간과 7일 내 다회 인쇄 사용자 비중을 계산한다.",
      "가장 큰 이탈 지점을 순위화하고 리뷰 주제와 대조한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "kpi-baseline",
      "event-tracking-audit"
    ]
  },
  {
    "id": "onboarding-usability-test",
    "phase": 1,
    "start": 24,
    "end": 36,
    "kind": "testing",
    "en": "Run a printer pairing usability test",
    "ko": "프린터 연결 사용성 테스트",
    "channels": [
      "product",
      "gmail"
    ],
    "steps": [
      "Watch eight to ten new installers pair a printer and print.",
      "Run 8–10 sessions with recent installers; observe the connect, template and print steps without coaching.",
      "Record where users hesitate, mis-tap or look for instructions; clip highlights for the team."
    ],
    "stepsKo": [
      "최근 설치자 8~10명이 첫 인쇄하는 모습을 지켜본다.",
      "최근 설치자 8~10명과 세션을 진행하고 연결·템플릿·인쇄 단계를 도움 없이 관찰한다.",
      "머뭇거리거나 잘못 탭하거나 설명을 찾는 지점을 기록하고 하이라이트 클립을 팀에 공유한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "activation-funnel-map",
      "review-support-radar"
    ]
  },
  {
    "id": "setup-video-walkthrough",
    "phase": 1,
    "start": 30,
    "end": 42,
    "kind": "video",
    "en": "Record a 60-second printer setup video",
    "ko": "60초 프린터 설정 영상 제작",
    "channels": [
      "youtube",
      "product"
    ],
    "steps": [
      "Film a short setup walkthrough for top printer models.",
      "Script and record a short walkthrough for the top printer models, built on the usability-test blockers.",
      "Publish to the official channel and link it from the printer-connect screen."
    ],
    "stepsKo": [
      "상위 프린터 모델용 짧은 설정 영상을 촬영한다.",
      "사용성 테스트에서 나온 차단 요인을 기반으로 상위 프린터 모델용 짧은 안내 영상을 대본 작성·촬영한다.",
      "공식 채널에 게시하고 프린터 연결 화면에서 링크한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "onboarding-usability-test",
      "activation-funnel-map"
    ]
  },
  {
    "id": "onboarding-experiment",
    "phase": 1,
    "start": 36,
    "end": 58,
    "kind": "experiment",
    "en": "Test a guided first-print checklist",
    "ko": "가이드형 첫 인쇄 체크리스트 실험",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Write the Jira ticket, QA the variant, run the A/B test.",
      "Write the Jira ticket (requirements, acceptance criteria, analytics tracking, success metrics); QA the variant with the tester.",
      "Run 50/50 on new installs for 4 weeks or 2,000 users per arm; analyse by platform and printer model, then decide ship, kill or iterate."
    ],
    "stepsKo": [
      "Jira 티켓을 쓰고 변형을 QA한 뒤 A/B 테스트를 돌린다.",
      "Jira 티켓(요구사항·인수 기준·분석 트래킹·성공 지표)을 쓰고 테스터와 변형을 QA한다.",
      "신규 설치 기준 50/50로 4주 또는 군당 2,000명까지 실행하고 플랫폼·프린터 모델별로 분석해 출시·중단·반복을 결정한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "setup-video-walkthrough",
      "experiment-backlog",
      "activation-funnel-map"
    ]
  },
  {
    "id": "paywall-journey-audit",
    "phase": 2,
    "start": 30,
    "end": 42,
    "kind": "research",
    "en": "Audit the paywall and free-limit journey",
    "ko": "페이월과 무료 한도 여정 감사",
    "channels": [
      "product",
      "analytics",
      "chatgpt"
    ],
    "steps": [
      "Map every paywall trigger from view to purchase or cancel.",
      "Map every paywall trigger (7-entry receipts, daily print limits, automatic date/time, labels) and the path paywall view, trial, purchase, cancellation.",
      "Compare with review complaints about limits appearing after 3–25 prints and with the free tier the developer describes."
    ],
    "stepsKo": [
      "페이월 노출부터 구매·해지까지 경로를 그린다.",
      "모든 페이월 트리거(영수증 7항목, 일일 인쇄 한도, 자동 날짜·시간, 라벨)와 페이월 노출 → 체험 → 구매 → 해지 경로를 매핑한다.",
      "3~25회 인쇄 후 한도가 나타난다는 리뷰 불만과 개발자가 설명한 무료 범위를 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "persona-v1",
      "activation-funnel-map"
    ]
  },
  {
    "id": "paywall-experiment",
    "phase": 2,
    "start": 44,
    "end": 66,
    "kind": "experiment",
    "en": "Test a clearer free-plan explainer",
    "ko": "무료 플랜 안내 문구 실험",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Show what the free plan includes before the upgrade prompt.",
      "Variant shows a short free-plan-includes / Pro-adds explainer before the upgrade prompt at the first limit hit; pre-register guardrails (first-print conversion, refunds, 1-star reviews).",
      "Run 4 weeks or 1,000 paywall views per arm; read paywall conversion, purchase conversion and trial-to-paid."
    ],
    "stepsKo": [
      "업그레이드 안내 전에 무료 플랜 포함 범위를 보여준다.",
      "변형은 첫 한도 도달 시 업그레이드 안내 앞에 무료 플랜 포함 / Pro 추가 안내를 보여준다. 가드레일(첫 인쇄 전환율·환불·별 1개 리뷰)을 사전 등록한다.",
      "4주 또는 군당 페이월 노출 1,000회까지 실행하고 페이월 전환율·구매 전환율·체험→유료 전환을 읽는다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "paywall-journey-audit",
      "experiment-backlog",
      "event-tracking-audit"
    ]
  },
  {
    "id": "retention-cohort-drivers",
    "phase": 2,
    "start": 30,
    "end": 45,
    "kind": "analytics",
    "en": "Find what drives D7 and D30 retention",
    "ko": "D7·D30 재방문 결정 요인 분석",
    "channels": [
      "analytics",
      "chatgpt"
    ],
    "steps": [
      "Cohort users by first-week actions and compare retention.",
      "Cohort users by first-week actions (template saved, reprint, OCR document, printer type) and compare D7 and D30 retention.",
      "Validate candidate retention drivers against interviews before adding them to the backlog."
    ],
    "stepsKo": [
      "첫 주 행동별 코호트로 재방문율을 비교한다.",
      "첫 주 행동(템플릿 저장, 재인쇄, OCR 문서, 프린터 유형)으로 코호트를 나눠 D7·D30 재방문율을 비교한다.",
      "후보 재방문 동력을 인터뷰로 검증한 뒤 백로그에 추가한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "kpi-baseline",
      "activation-funnel-map"
    ]
  },
  {
    "id": "retention-experiment",
    "phase": 2,
    "start": 48,
    "end": 72,
    "kind": "experiment",
    "en": "Test a save-and-reprint nudge",
    "ko": "저장·재인쇄 안내 실험",
    "channels": [
      "analytics",
      "product"
    ],
    "steps": [
      "Prompt users to save the template and reprint in one tap.",
      "Variant prompts users to save their template and offers one-tap reprint on the home screen; Jira ticket with tracking spec.",
      "Run 4 weeks on new users; primary metric users completing multiple prints within their first 7 days, secondary D7/D30 retention."
    ],
    "stepsKo": [
      "템플릿 저장과 원탭 재인쇄를 안내하고 측정한다.",
      "변형은 템플릿 저장을 안내하고 홈 화면에서 원탭 재인쇄를 제공한다. 트래킹 명세를 담은 Jira 티켓을 쓴다.",
      "신규 사용자 대상 4주 실행. 주지표는 7일 내 다회 인쇄 사용자 비중, 부지표는 D7/D30 재방문율."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "retention-cohort-drivers",
      "experiment-backlog"
    ]
  },
  {
    "id": "cancellation-survey",
    "phase": 2,
    "start": 44,
    "end": 60,
    "kind": "conversion",
    "en": "Add a cancellation and refund survey",
    "ko": "해지·환불 사유 설문 추가",
    "channels": [
      "product",
      "analytics",
      "docs"
    ],
    "steps": [
      "Ask one reason question at cancel and in the refund flow.",
      "Add a one-question reason survey at subscription cancellation and in the refund flow; code reasons for cohort analysis.",
      "Feed results into personas and the paywall backlog."
    ],
    "stepsKo": [
      "해지 시점과 환불 흐름에 한 문항 설문을 넣는다.",
      "구독 해지 시점과 환불 흐름에 한 문항 사유 설문을 추가하고 사유를 코딩해 코호트 분석에 쓴다.",
      "결과를 페르소나와 페이월 백로그에 반영한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "paywall-journey-audit",
      "user-interviews"
    ]
  },
  {
    "id": "knowledge-base",
    "phase": 3,
    "start": 22,
    "end": 85,
    "kind": "documentation",
    "en": "Keep a Confluence growth knowledge base",
    "ko": "Confluence 성장 지식 베이스 운영",
    "channels": [
      "docs",
      "chatgpt",
      "claude"
    ],
    "steps": [
      "Log every experiment and validated insight in one place.",
      "Log every experiment (hypothesis, baseline, result, decision) and every validated insight or failed hypothesis.",
      "Every two weeks index new entries and tag by AARRR stage, persona and platform."
    ],
    "stepsKo": [
      "모든 실험과 검증된 인사이트를 한곳에 기록한다.",
      "모든 실험(가설·베이스라인·결과·결정)과 검증된 인사이트·실패한 가설을 기록한다.",
      "격주로 신규 항목을 색인하고 AARRR 단계·페르소나·플랫폼으로 태그한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "experiment-backlog",
      "review-support-radar"
    ],
    "repeatEvery": 14
  },
  {
    "id": "monthly-experiment-review",
    "phase": 3,
    "start": 30,
    "end": 88,
    "kind": "event",
    "en": "Hold the monthly experiment review",
    "ko": "월간 실험 리뷰 미팅 진행",
    "channels": [
      "analytics",
      "docs"
    ],
    "steps": [
      "Review shipped, killed and iterated experiments monthly.",
      "Review shipped, killed and iterated experiments, KPI movement and the updated backlog; challenge assumptions with evidence.",
      "Agree next month's top three experiments and owners."
    ],
    "stepsKo": [
      "출시·중단·반복 실험과 KPI 변화를 매달 검토한다.",
      "출시·중단·반복된 실험과 KPI 변동, 갱신된 백로그를 검토하고 근거로 가정에 반박한다.",
      "차월 상위 3개 실험과 담당자를 합의한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "weekly-report",
      "kpi-baseline"
    ],
    "repeatEvery": 30
  },
  {
    "id": "referral-loop",
    "phase": 3,
    "start": 56,
    "end": 80,
    "kind": "growth",
    "en": "Pilot a product-led referral loop",
    "ko": "제품 주도 추천 루프 파일럿",
    "channels": [
      "product",
      "analytics",
      "docs"
    ],
    "steps": [
      "Design a post-print share action for template sharing.",
      "Identify where referrals are relevant (integrators, multi-store owners, template sharing); design a post-print share action.",
      "Run a 4-week pilot and measure referred installs and their activation versus organic."
    ],
    "stepsKo": [
      "인쇄 후 공유 행동으로 템플릿 공유를 설계한다.",
      "추천이 유효한 지점(연동사·다중 매장 운영자·템플릿 공유)을 찾고 인쇄 후 공유 행동을 설계한다.",
      "4주 파일럿을 실행하고 추천 설치와 그 활성화를 오가닉과 비교한다."
    ],
    "status": "planned",
    "done": false,
    "dependsOn": [
      "persona-v1",
      "retention-cohort-drivers",
      "paywall-journey-audit"
    ]
  }
];

const roadmapVersion = "20261221-thermer-v2";

/** Reads the saved plan only when it belongs to this roadmap revision; otherwise restores the generated defaults. */
export function readStoredStrategyTasks(): Task[] {
  try {
    const key = 'thermer-growth-strategy-v1';
    const revisionKey = 'thermer-growth-strategy-revision';
    const raw = localStorage.getItem(key);
    if (raw && localStorage.getItem(revisionKey) === roadmapVersion) {
      const saved: Task[] = JSON.parse(raw);
      if (Array.isArray(saved) && saved.every(task => task && typeof task.id === 'string' &&
        typeof task.en === 'string' && Number.isFinite(task.start) && Number.isFinite(task.end))) return saved;
    }
    localStorage.setItem(key, JSON.stringify(initial));
    localStorage.setItem(revisionKey, roadmapVersion);
  } catch { /* Use defaults if the saved plan is unreadable. */ }
  return initial;
}

export const planDetails:Record<string,{priority:string;evidence:string;evidenceKo:string;hypothesis:string;hypothesisKo:string;brief:string;briefKo:string;kpi:string;kpiKo:string;gate:string;gateKo:string;url:string}>=
{
  "product-preview": {
    "priority": "",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Orientation day: become user number one. Reproduce the moment the role is measured on (first successful print) on both platforms and note where a new user would stall.",
    "briefKo": "오리엔테이션 날: 직접 사용자가 되어본다. 이 역할의 핵심 지표인 첫 성공 인쇄를 양쪽 플랫폼에서 재현하고 새 사용자가 막힐 지점을 적어둔다.",
    "kpi": "First-hand log of install, connect and first successful print on Android and iOS",
    "kpiKo": "안드로이드·iOS에서 설치 → 연결 → 첫 성공 인쇄를 직접 수행한 기록",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "event-tracking-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Check which of the posting KPIs can be computed today from product analytics and specify the missing events (print success and failure, paywall views, trial, purchase, cancellation).",
    "briefKo": "공고의 KPI 중 오늘 기준 실제 계산 가능한 것을 확인하고 누락된 이벤트(인쇄 성공·실패, 페이월 노출, 체험, 구매, 해지)를 정의한다.",
    "kpi": "100% of the KPI areas mapped to events; gap list delivered",
    "kpiKo": "모든 KPI 영역의 이벤트 매핑 완료, 갭 리스트 전달",
    "gate": "Proceed to the baseline only when first successful print and purchase events are validated",
    "gateKo": "첫 성공 인쇄·구매 이벤트가 검증된 뒤 베이스라인 착수",
    "url": "/market-research/channels"
  },
  "review-support-radar": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recurring loop that turns app-store reviews and customer support queries into a quantified topic table; every topic links to a persona or an experiment hypothesis.",
    "briefKo": "앱스토어 리뷰와 고객 문의를 주제별 건수표로 만드는 반복 루프. 모든 주제는 페르소나 또는 실험 가설로 연결한다.",
    "kpi": "At least 90% of new reviews tagged; topic counts refreshed every 14 days",
    "kpiKo": "신규 리뷰 90% 이상 태깅, 14일마다 주제별 건수 갱신",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/competitors"
  },
  "kpi-baseline": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Create the baseline numbers every hypothesis in the backlog will be measured against, split by platform, country and use case.",
    "briefKo": "백로그의 모든 가설이 비교할 기준값을 플랫폼·국가·용도별로 만든다.",
    "kpi": "Baseline documented for all KPI areas with segment cuts",
    "kpiKo": "모든 KPI 영역의 베이스라인을 세그먼트별로 문서화",
    "gate": "Baseline signed off by the founder before the first experiment launches",
    "gateKo": "첫 실험 시작 전 창업자가 베이스라인 확인",
    "url": "/market-research/channels"
  },
  "user-interviews": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Recurring interview loop that validates or challenges persona assumptions with the posting method: one-to-one user conversations and surveys.",
    "briefKo": "공고가 제시한 방법인 1:1 대화와 설문으로 페르소나 가정을 검증·반박하는 반복 인터뷰 루프.",
    "kpi": "At least 6 conversations per round; at least 3 assumptions validated or challenged",
    "kpiKo": "라운드당 6건 이상 대화, 검증·반박된 가정 3건 이상",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/search"
  },
  "weekly-report": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting weekly cadence: one page the founder can read in five minutes, built from the KPI dashboard and the experiment log.",
    "briefKo": "공고가 요구한 주간 리듬: 창업자가 5분 안에 읽는 한 장. KPI 대시보드와 실험 로그에서 만든다.",
    "kpi": "Report shipped every week by the same weekday with 100% of live experiments covered",
    "kpiKo": "매주 같은 요일에 보고, 진행 중인 실험 100% 포함",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "experiment-backlog": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Convert review topics, funnel drop-offs and interview insights into a ranked experiment backlog with the pre-registration fields the posting requires.",
    "briefKo": "리뷰 주제·퍼널 이탈·인터뷰 인사이트를 공고가 요구한 사전 정의 항목을 갖춘 순위형 실험 백로그로 전환한다.",
    "kpi": "At least 10 opportunities scored; top 3 with full hypothesis cards",
    "kpiKo": "기회 10건 이상 채점, 상위 3건은 가설 카드 완성",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "persona-v1": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Evidence-backed personas built from the review radar, interviews and cohort data; the first responsibility in the posting.",
    "briefKo": "리뷰 레이더·인터뷰·코호트 데이터로 만든 근거 기반 페르소나. 공고의 첫 번째 책임 영역.",
    "kpi": "At least 3 personas, each with at least 5 cited evidence items",
    "kpiKo": "페르소나 3개 이상, 각 5건 이상 근거 인용",
    "gate": "Personas reviewed with the founder before experiments are prioritized against them",
    "gateKo": "페르소나를 기준으로 실험 우선순위를 정하기 전 창업자 검토",
    "url": "/market-research/search"
  },
  "activation-funnel-map": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Find where the first successful print is lost. Reviews name printer discovery and silent print failures; this quantifies them.",
    "briefKo": "첫 성공 인쇄가 어디서 무너지는지 찾는다. 리뷰는 프린터 탐색과 무반응 인쇄를 지목하는데, 이를 수치로 확인한다.",
    "kpi": "Funnel conversion per step with the top 3 drop-offs sized",
    "kpiKo": "단계별 전환율과 상위 3개 이탈 지점 규모 산출",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "onboarding-usability-test": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Watch new users try to reach the first successful print. Reviews say there are no instructions anywhere and that the print button shows an animation but nothing prints.",
    "briefKo": "새 사용자가 첫 성공 인쇄에 도달하는 과정을 지켜본다. 리뷰에는 설명이 없다, 인쇄를 눌러도 애니메이션만 지나간다는 불만이 있다.",
    "kpi": "At least 8 sessions; top 3 usability blockers documented",
    "kpiKo": "세션 8건 이상, 상위 3개 사용성 차단 요인 문서화",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "setup-video-walkthrough": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The official YouTube channel most-viewed video is a receipt-printing walkthrough (310K views) but is about five years old; a fresh version linked in-app targets the connect step.",
    "briefKo": "공식 유튜브 채널 최다 조회 영상(31만 회)이 영수증 인쇄 안내이지만 약 5년 전 영상이다. 연결 단계를 겨냥한 새 버전을 앱 내에 링크한다.",
    "kpi": "Walkthrough published and linked from the connect screen before the onboarding experiment starts",
    "kpiKo": "온보딩 실험 시작 전 안내 영상 게시 및 연결 화면 링크",
    "gate": "Video reviewed by support and the founder before it is linked in-app",
    "gateKo": "앱 내 링크 전에 고객지원·창업자 검토",
    "url": "/creator-scout"
  },
  "onboarding-experiment": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "First Activation experiment: a step-by-step connect and test-print checklist plus the walkthrough video, pre-registered with baseline, success criteria and guardrails.",
    "briefKo": "첫 활성화 실험: 연결 → 테스트 인쇄 단계별 체크리스트와 안내 영상. 베이스라인·성공 기준·가드레일을 사전 정의한다.",
    "kpi": "First successful print conversion; time to first successful print",
    "kpiKo": "첫 성공 인쇄 전환율, 첫 성공 인쇄까지 소요 시간",
    "gate": "Launch only after tracking QA passes and the KPI baseline for both arms is frozen",
    "gateKo": "트래킹 QA 통과와 양쪽 군 KPI 베이스라인 고정 후에만 시작",
    "url": "/market-research/opportunities"
  },
  "paywall-journey-audit": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Understand purchase motivations and reasons for subscription cancellation by mapping where and why users hit the paywall.",
    "briefKo": "사용자가 어디서 왜 페이월을 만나는지 매핑해 구매 동기와 구독 해지 사유를 파악한다.",
    "kpi": "Every paywall trigger documented with conversion and cancellation data",
    "kpiKo": "모든 페이월 트리거를 전환·해지 데이터와 함께 문서화",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "paywall-experiment": {
    "priority": "P0",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Revenue experiment on paywall clarity. Reviewers say limits appear without warning and they cannot see what the subscription adds.",
    "briefKo": "페이월 명확성에 관한 매출 실험. 리뷰어들은 한도가 경고 없이 나타나고 구독으로 무엇이 좋아지는지 모르겠다고 말한다.",
    "kpi": "Paywall conversion; purchase conversion; ARPU",
    "kpiKo": "페이월 전환율, 구매 전환율, ARPU",
    "gate": "Stop if first successful print conversion drops more than 2 points relative",
    "gateKo": "첫 성공 인쇄 전환율이 상대적으로 2%p 이상 하락하면 중단",
    "url": "/market-research/opportunities"
  },
  "retention-cohort-drivers": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Identify retention drivers and meaningful feature usage with cohorts and segments, as the Retention KPI in the posting requires.",
    "briefKo": "공고의 재방문 KPI에 맞춰 코호트·세그먼트로 재방문 동력과 의미 있는 기능 사용을 찾아낸다.",
    "kpi": "At least 3 behaviors with a measurable D7 or D30 lift documented",
    "kpiKo": "D7 또는 D30 상승이 측정된 행동 3개 이상 문서화",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/channels"
  },
  "retention-experiment": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Retention experiment derived from the cohort analysis; users praise templates but lose them on device change.",
    "briefKo": "코호트 분석에서 도출한 재방문 실험. 사용자들은 템플릿을 칭찬하지만 기기를 바꾸면 잃어버린다.",
    "kpi": "Users completing multiple prints within their first 7 days; D7 and D30 retention",
    "kpiKo": "7일 내 다회 인쇄 사용자 비중, D7·D30 재방문율",
    "gate": "Ship only if D7 improves without a drop in time to first successful print",
    "gateKo": "첫 성공 인쇄 소요 시간 하락 없이 D7이 개선될 때만 출시",
    "url": "/market-research/opportunities"
  },
  "cancellation-survey": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting asks for reasons for subscription cancellation; iOS reviews mention a non-working in-app refund option and price shock after an offer.",
    "briefKo": "공고는 구독 해지 사유를 요구한다. iOS 리뷰에는 앱 내 환불이 안 된다는 글과 제안 후 가격 충격이 있다.",
    "kpi": "At least 30% of cancellations carry a coded reason",
    "kpiKo": "해지의 30% 이상이 코딩된 사유 보유",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "knowledge-base": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting knowledge-management responsibility: a searchable record of what was learned, including failed hypotheses.",
    "briefKo": "공고의 지식 관리 책임: 실패한 가설까지 포함해 배운 것을 검색 가능하게 기록한다.",
    "kpi": "100% of closed experiments logged within a week; index refreshed every 14 days",
    "kpiKo": "종료된 실험 100%를 일주일 내 기록, 14일마다 색인 갱신",
    "gate": "",
    "gateKo": "",
    "url": "/"
  },
  "monthly-experiment-review": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "Monthly decision meeting with direct founder collaboration: the cycle of investigation, experimentation, validated learning and measurable improvement.",
    "briefKo": "창업자와 직접 협업하는 월간 의사결정 회의. 조사 → 실험 → 검증된 학습 → 개선의 사이클.",
    "kpi": "Every live experiment has a ship, kill or iterate decision within 4 weeks",
    "kpiKo": "진행 실험마다 4주 내 출시·중단·반복 결정",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  },
  "referral-loop": {
    "priority": "P1",
    "evidence": "",
    "evidenceKo": "",
    "hypothesis": "",
    "hypothesisKo": "",
    "brief": "The posting asks to identify product-led referral opportunities where relevant; a review shows an order-management vendor bringing its own customers.",
    "briefKo": "공고는 관련 있는 곳에서 제품 주도 추천 기회를 찾으라고 한다. 리뷰에는 자체 고객을 데려온 주문관리 솔루션 사업자가 있다.",
    "kpi": "Referred installs per 1,000 active users and their first successful print conversion",
    "kpiKo": "활성 사용자 1,000명당 추천 설치 수와 그들의 첫 성공 인쇄 전환율",
    "gate": "",
    "gateKo": "",
    "url": "/market-research/opportunities"
  }
};
