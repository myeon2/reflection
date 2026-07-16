"use client";

import type { ReportData } from "@/lib/types";
import { calculateScores } from "@/lib/scoring";

function safe(value: string, fallback = "입력해 주세요") {
  return value.trim() || fallback;
}

export default function ReportPreview({ data, id = "report-preview" }: { data: ReportData; id?: string }) {
  const scores = calculateScores(data);
  const items = Object.values(data.diagnosis);
  const circumference = 2 * Math.PI * 47;
  const progress = circumference * (1 - scores.total / 30);

  return (
    <article className="report-sheet" id={id}>
      <header className="report-header">
        <div className="report-watermark">AI COOP</div>
        <div className="report-badge">✦ 교사 전문성 신장 역량 종합 성찰 리포트</div>
        <h1>나의 수업 성찰 기록장</h1>
        <div className="info-grid">
          <div><span>소속</span><strong>{safe(data.basicInfo.schoolName)}</strong></div>
          <div><span>적용 대상</span><strong>{safe(data.basicInfo.targetClass)}</strong></div>
          <div><span>수업자</span><strong>{safe(data.basicInfo.teacherName)}</strong></div>
          <div><span>작성일</span><strong>{safe(data.basicInfo.reflectionDate)}</strong></div>
        </div>
        <div className="topic-label">본시 수업 주제</div>
        <h2 className="lesson-topic">{safe(data.basicInfo.lessonTopic)}</h2>
      </header>

      <section className="diagnosis-overview report-section">
        <div className="overview-card">
          <div className="section-eyebrow">행동지표별 성취 다이어그램</div>
          <div className="competency-tags">D3 · E3 · F3</div>
          <div className="score-ring-wrap">
            <svg className="score-ring" viewBox="0 0 110 110" aria-label={`총점 ${scores.total}점`}>
              <circle className="ring-bg" cx="55" cy="55" r="47" />
              <circle className="ring-progress" cx="55" cy="55" r="47" strokeDasharray={circumference} strokeDashoffset={progress} />
            </svg>
            <div className="score-center"><strong>{scores.total}</strong><span>/ 30점 만점</span><em>{scores.grade}</em></div>
          </div>
          <div className="ai-summary"><span>● AI 역량 진단 분과별 판정</span><b>{scores.grade}</b><p>{scores.summary}</p></div>
          {[['D3 교수·학습 설계 역량', scores.d3, 'blue'], ['E3 수업 실천 및 Scaffolding', scores.e3, 'green'], ['F3 평가 환류 및 보완 지도', scores.f3, 'purple']].map(([label, score, cls]) => (
            <div className="score-bar-row" key={String(label)}><div><span>{label}</span><strong>{score}점</strong></div><div className="score-bar"><i className={String(cls)} style={{ width: `${Number(score) * 10}%` }} /></div></div>
          ))}
        </div>
      </section>

      <section className="report-section narrative-section">
        <h3>핵심 6대 자가 검증 항목별 서술 데이터</h3>
        {items.map((item, index) => (
          <div className="narrative-item" key={`${item.code}-${index}`}>
            <div className="narrative-title"><span>{item.code}</span><strong>{item.title}</strong><b>{item.score}점</b></div>
            <p>{safe(item.evidence, "작성한 성찰 근거가 이곳에 표시됩니다.")}</p>
          </div>
        ))}
      </section>

      <section className="report-section evidence-section">
        <h3>주요 교육 활동 증거 자료 아카이빙</h3>
        <Evidence title="수업 설계안(PPT / 캡처본 / PDF)" asset={data.evidenceImages.lessonPlan} />
        <Evidence title="수업 분석 대시보드 시각화" asset={data.evidenceImages.dashboard} />
      </section>

      <section className="report-section kpt-output">
        <KptCard className="keep" tag="KEEP 잘된 점" letter="K" text={data.kpt.keep} />
        <KptCard className="problem" tag="PROBLEM 아쉬운 점" letter="P" text={data.kpt.problem} />
        <KptCard className="try" tag="TRY 실행 개선안" letter="T" text={data.kpt.try} />
      </section>

      <footer className="report-footer"><span>© 2026 교원 대상 AI 디지털 활용 교육 연수 전문 성찰 리포트 양식</span><span>AI 디지털 활용 선도교사 양성 연수</span></footer>
    </article>
  );
}

function Evidence({ title, asset }: { title: string; asset: ReportData['evidenceImages']['lessonPlan'] }) {
  return (
    <div className="evidence-block">
      <h4>{title}</h4>
      {asset?.url ? <img src={asset.url} alt={title} crossOrigin="anonymous" /> : <div className="evidence-placeholder">업로드한 자료가 이곳에 표시됩니다.</div>}
    </div>
  );
}

function KptCard({ className, tag, letter, text }: { className: string; tag: string; letter: string; text: string }) {
  return <div className={`kpt-card ${className}`}><span className="kpt-tag">{tag}</span><b className="kpt-letter">{letter}</b><p>{safe(text, "작성한 성찰 내용이 이곳에 표시됩니다.")}</p></div>;
}
