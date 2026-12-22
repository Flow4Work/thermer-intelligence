type Copy = [string, string];
export type Workflow = {id:string; name:Copy; steps:Copy; measurement:Copy; channels:string[]};

export const workflows: Workflow[] = [
  {
    "id": "kpi-report-loop",
    "name": [
      "Weekly KPI report loop",
      "주간 KPI 보고 루프"
    ],
    "steps": [
      "Pull KPI movement (first successful print conversion, time to first successful print, D7/D30, purchase conversion, ARPU, paywall and trial-to-paid) from the dashboard, annotate with running experiments, user insights, learnings and blockers, and publish the structured weekly report.",
      "대시보드에서 KPI 변동(첫 성공 인쇄 전환율, 첫 인쇄까지 소요 시간, D7/D30, 구매 전환율, ARPU, 페이월·체험→유료 전환)을 가져와 진행 실험·사용자 인사이트·학습·차단 요인을 덧붙여 구조화된 주간 보고를 공유한다."
    ],
    "measurement": [
      "Report shipped every week by the same weekday; 100% of live experiments covered",
      "매주 같은 요일에 보고, 진행 중인 실험 100% 포함"
    ],
    "channels": [
      "analytics",
      "docs"
    ]
  },
  {
    "id": "review-radar-loop",
    "name": [
      "Review and support signal radar",
      "리뷰·문의 시그널 레이더"
    ],
    "steps": [
      "Every two weeks collect new Google Play and App Store reviews plus customer support queries, tag topics with an AI tool, hand-check a sample, and publish counts per platform and country.",
      "격주로 새 구글 플레이·앱스토어 리뷰와 고객 문의를 모아 AI로 주제를 태깅하고 표본을 직접 검증한 뒤 플랫폼·국가별 건수를 공유한다."
    ],
    "measurement": [
      "At least 90% of new reviews tagged; topic table refreshed every 14 days",
      "신규 리뷰 90% 이상 태깅, 14일마다 주제표 갱신"
    ],
    "channels": [
      "chatgpt",
      "claude",
      "docs"
    ]
  },
  {
    "id": "persona-loop",
    "name": [
      "Persona evidence loop",
      "페르소나 근거 루프"
    ],
    "steps": [
      "Combine review topics, interview notes and cohort behavior into persona cards (problems, workflows, motivations, jobs-to-be-done, willingness to pay), mark each statement as observation, assumption or validated, and publish in Confluence.",
      "리뷰 주제·인터뷰 노트·코호트 행동을 페르소나 카드(문제·워크플로·동기·JTBD·결제 의향)로 합치고 문장마다 관찰·가정·검증을 표시해 Confluence에 공유한다."
    ],
    "measurement": [
      "Each persona carries at least 5 cited evidence items and is refreshed after every interview round",
      "페르소나마다 근거 인용 5건 이상, 인터뷰 라운드마다 갱신"
    ],
    "channels": [
      "docs",
      "analytics",
      "chatgpt"
    ]
  },
  {
    "id": "interview-loop",
    "name": [
      "User conversation loop",
      "사용자 1:1 대화 루프"
    ],
    "steps": [
      "Recruit 6–8 users per round from review responders, support threads and an in-app survey, run 30-minute calls across personas, countries and use cases, and log insights separately from interpretations.",
      "리뷰 작성자·문의 사용자·앱 내 설문으로 라운드당 6~8명을 모집해 페르소나·국가·용도별로 30분 통화를 진행하고 인사이트와 해석을 분리해 기록한다."
    ],
    "measurement": [
      "At least 6 conversations per round; at least 3 assumptions validated or challenged",
      "라운드당 6건 이상 대화, 가정 3건 이상 검증·반박"
    ],
    "channels": [
      "video",
      "gmail",
      "docs"
    ]
  },
  {
    "id": "experiment-loop",
    "name": [
      "AARRR experiment loop",
      "AARRR 실험 루프"
    ],
    "steps": [
      "Pick from the backlog, pre-register hypothesis, baseline, expected improvement, success criteria and guardrail metrics, write the Jira ticket (requirements, acceptance criteria, analytics tracking), QA with the tester, run the A/B test, analyse with funnels and cohorts, and log the decision in Confluence.",
      "백로그에서 선정해 가설·베이스라인·기대 개선치·성공 기준·가드레일 지표를 사전 등록하고 Jira 티켓(요구사항·인수 기준·분석 트래킹)을 작성한다. 테스터와 QA 후 A/B 테스트를 실행하고 퍼널·코호트로 분석해 Confluence에 결정을 기록한다."
    ],
    "measurement": [
      "Every experiment closes with a ship, kill or iterate decision within 4 weeks and is logged in the knowledge base",
      "모든 실험은 4주 내 출시·중단·반복 결정으로 닫히고 지식 베이스에 기록"
    ],
    "channels": [
      "experiment",
      "analytics",
      "docs",
      "testing"
    ]
  }
];

const taskWorkflows: Record<string,string> = {
  "event-tracking-audit": "kpi-report-loop",
  "kpi-baseline": "kpi-report-loop",
  "weekly-report": "kpi-report-loop",
  "activation-funnel-map": "kpi-report-loop",
  "retention-cohort-drivers": "kpi-report-loop",
  "review-support-radar": "review-radar-loop",
  "cancellation-survey": "review-radar-loop",
  "user-interviews": "interview-loop",
  "onboarding-usability-test": "interview-loop",
  "persona-v1": "persona-loop",
  "paywall-journey-audit": "persona-loop",
  "experiment-backlog": "experiment-loop",
  "setup-video-walkthrough": "experiment-loop",
  "onboarding-experiment": "experiment-loop",
  "paywall-experiment": "experiment-loop",
  "retention-experiment": "experiment-loop",
  "knowledge-base": "experiment-loop",
  "monthly-experiment-review": "experiment-loop",
  "referral-loop": "experiment-loop"
};

export function workflowForTask(id:string) {
  return workflows.find(workflow => workflow.id === taskWorkflows[id]);
}
