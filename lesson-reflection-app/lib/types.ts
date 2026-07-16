export type DiagnosisKey = "D3_1" | "D3_2" | "E3_1" | "E3_2" | "F3_1" | "F3_2";

export type DiagnosisItem = {
  code: "D3" | "E3" | "F3";
  title: string;
  question: string;
  score: number;
  evidence: string;
  example: string;
};

export type EvidenceAsset = {
  name: string;
  url: string;
  type: "image" | "pdf";
};

export type ReportData = {
  basicInfo: {
    schoolName: string;
    targetClass: string;
    teacherName: string;
    lessonTopic: string;
    reflectionDate: string;
  };
  diagnosis: Record<DiagnosisKey, DiagnosisItem>;
  kpt: {
    keep: string;
    problem: string;
    try: string;
  };
  evidenceImages: {
    lessonPlan: EvidenceAsset | null;
    dashboard: EvidenceAsset | null;
  };
};
