import type { ReportData } from "./types";

export const defaultReportData: ReportData = {
  basicInfo: {
    schoolName: "",
    targetClass: "",
    teacherName: "",
    lessonTopic: "",
    reflectionDate: new Date().toISOString().slice(0, 10)
  },
  diagnosis: {
    D3_1: {
      code: "D3",
      title: "기능 배치 & 적합성",
      question: "자신의 본시 학습 성취기준 및 핵심 개념 달성을 위해 선정된 AI·디지털 도구의 배치 및 적합성은 적절한가?",
      score: 5,
      evidence: "",
      example: "예: 성취기준과 핵심 개념에 맞춰 도구를 도입·전개·정리 중 적절한 지점에 배치한 구체적 근거"
    },
    D3_2: {
      code: "D3",
      title: "기술과잉 방지 설계",
      question: "각 단계(도입-전개-정리)의 수업 방식과 AI 기능의 연계가 기술 과잉 없이 적정하게 설계되었는가?",
      score: 5,
      evidence: "",
      example: "예: 기기 설명 시간을 제한하고 토론·탐구·협력 활동에 충분한 시간을 확보한 사례"
    },
    E3_1: {
      code: "E3",
      title: "학습 참여 & 상호작용",
      question: "실제 수업 실행 중 테크놀로지 활용이 학생의 능동적인 학습 참여 및 상호작용(교사-학생-AI)을 촉진하였는가?",
      score: 5,
      evidence: "",
      example: "예: 학생이 데이터를 공유하고 동료·교사·AI의 피드백을 반영해 결과를 수정한 사례"
    },
    E3_2: {
      code: "E3",
      title: "개별화 피드백(Scaffolding)",
      question: "학습 속도 차이를 고려하여 학생 개인별로 조력과 개별화된 피드백(Scaffolding)이 실행 단계에서 이루어졌는가?",
      score: 5,
      evidence: "",
      example: "예: 수준별 힌트, 보조자료, 개별 피드백을 제공하고 학생의 수행 변화를 확인한 사례"
    },
    F3_1: {
      code: "F3",
      title: "대시보드 기반 격차진단",
      question: "교사용 대시보드를 통해 축적된 평가 결과(오답률, 진도율 등)를 읽고 개별 학습 상태의 사각지대를 분석하였는가?",
      score: 5,
      evidence: "",
      example: "예: 대시보드에서 오답률·진도율·미완료 구간을 확인해 학습 결손 학생이나 모둠을 선별한 사례"
    },
    F3_2: {
      code: "F3",
      title: "보충/심화 환류 전략",
      question: "분석된 정량적/정성적 지표를 근거로 보충·심화 환류 전략을 수립하고, 향후 차시 개선 및 지도에 연계하였는가?",
      score: 5,
      evidence: "",
      example: "예: 분석 결과에 따라 보충·심화 활동을 다르게 제공하고 다음 차시에 반영한 구체적 계획"
    }
  },
  kpt: { keep: "", problem: "", try: "" },
  evidenceImages: { lessonPlan: null, dashboard: null }
};
