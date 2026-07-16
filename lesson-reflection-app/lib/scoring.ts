import type { ReportData } from "./types";

export function calculateScores(data: ReportData) {
  const values = Object.values(data.diagnosis);
  const total = values.reduce((sum, item) => sum + Number(item.score || 0), 0);
  const d3 = values.filter((v) => v.code === "D3").reduce((s, v) => s + v.score, 0);
  const e3 = values.filter((v) => v.code === "E3").reduce((s, v) => s + v.score, 0);
  const f3 = values.filter((v) => v.code === "F3").reduce((s, v) => s + v.score, 0);

  let grade = "기초 등급";
  let summary = "AI·디지털 기반 수업 설계와 실행, 평가 환류의 기초 요소를 점검하고 구체적인 개선 계획을 세워 보세요.";

  if (total >= 27) {
    grade = "탁월 등급";
    summary = "수업 전 과정에서 AI·디지털 도구의 목적과 배치, 학습 데이터의 활용이 유기적으로 연결되어 있습니다.";
  } else if (total >= 23) {
    grade = "우수 등급";
    summary = "AI·디지털 도구 활용과 성찰이 안정적으로 이루어졌으며 일부 영역의 구체화를 통해 더욱 발전할 수 있습니다.";
  } else if (total >= 18) {
    grade = "성장 등급";
    summary = "핵심 요소는 갖추고 있으나 설계·실행·환류 사이의 연결을 더 구체적으로 보완할 필요가 있습니다.";
  }

  return { total, d3, e3, f3, grade, summary };
}
