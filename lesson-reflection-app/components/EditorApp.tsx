"use client";

import { useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Copy, FileUp, Link2, Loader2, Trash2 } from "lucide-react";
import { defaultReportData } from "@/lib/default-data";
import type { DiagnosisKey, EvidenceAsset, ReportData } from "@/lib/types";
import { calculateScores } from "@/lib/scoring";
import { renderSinglePagePdf } from "@/lib/pdf";
import { exportLongPdf } from "@/lib/export-pdf";
import ReportPreview from "./ReportPreview";

const stepNames = ["1. 기본 정보 입력", "2. 자가 성찰 진단", "3. 증거자료 업로드"];
const scoreLabels: Record<number, string> = { 5: "매우 우수", 4: "우수", 3: "보통", 2: "미흡", 1: "매우 미흡" };

export default function EditorApp() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<ReportData>(defaultReportData);
  const [busy, setBusy] = useState<string | null>(null);
  const [shareUrl, setShareUrl] = useState("");
  const scores = useMemo(() => calculateScores(data), [data]);

  const updateBasic = (key: keyof ReportData["basicInfo"], value: string) => {
    setData((prev) => ({ ...prev, basicInfo: { ...prev.basicInfo, [key]: value } }));
  };

  const updateDiagnosis = (key: DiagnosisKey, patch: Partial<ReportData["diagnosis"][DiagnosisKey]>) => {
    setData((prev) => ({ ...prev, diagnosis: { ...prev.diagnosis, [key]: { ...prev.diagnosis[key], ...patch } } }));
  };

  const handleUpload = async (slot: "lessonPlan" | "dashboard", selected: File | null) => {
    if (!selected) return;
    setBusy(slot);
    try {
      let uploadFile = selected;
      const originalType: EvidenceAsset["type"] = selected.type === "application/pdf" ? "pdf" : "image";
      if (originalType === "pdf") uploadFile = await renderSinglePagePdf(selected);

      const form = new FormData();
      form.append("file", uploadFile);
      const response = await fetch("/api/upload", { method: "POST", body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "업로드 실패");

      setData((prev) => ({
        ...prev,
        evidenceImages: {
          ...prev.evidenceImages,
          [slot]: { name: selected.name, url: result.url, type: originalType }
        }
      }));
    } catch (error) {
      alert(error instanceof Error ? error.message : "파일 업로드에 실패했습니다.");
    } finally {
      setBusy(null);
    }
  };

  const createShare = async () => {
    setBusy("share");
    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportData: data })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "공유 링크 생성 실패");
      setShareUrl(result.shareUrl);
      await navigator.clipboard.writeText(result.shareUrl).catch(() => undefined);
    } catch (error) {
      alert(error instanceof Error ? error.message : "공유 링크를 만들지 못했습니다.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <main className="app-shell">
      <section className="editor-column">
        <nav className="step-nav">
          {stepNames.map((name, index) => (
            <button key={name} onClick={() => setStep(index + 1)} className={step === index + 1 ? "active" : ""}>
              {name}{index < 2 && <span>›</span>}
            </button>
          ))}
        </nav>

        {step === 1 && <BasicStep data={data} update={updateBasic} next={() => setStep(2)} />}
        {step === 2 && <DiagnosisStep data={data} scores={scores} update={updateDiagnosis} setData={setData} back={() => setStep(1)} next={() => setStep(3)} />}
        {step === 3 && <EvidenceStep data={data} busy={busy} upload={handleUpload} remove={(slot) => setData((prev) => ({ ...prev, evidenceImages: { ...prev.evidenceImages, [slot]: null } }))} back={() => setStep(2)} />}

        <div className="editor-actions">
          <button className="button secondary" onClick={() => exportLongPdf("report-preview")}>긴 PDF 저장</button>
          <button className="button primary" onClick={createShare} disabled={busy === "share"}>
            {busy === "share" ? <Loader2 className="spin" size={17} /> : <Link2 size={17} />} 공유 링크 만들기
          </button>
        </div>
        {shareUrl && (
          <div className="share-result">
            <div><strong>읽기 전용 링크가 생성되었습니다.</strong><a href={shareUrl} target="_blank" rel="noreferrer">{shareUrl}</a></div>
            <button onClick={() => navigator.clipboard.writeText(shareUrl)} aria-label="링크 복사"><Copy size={18} /></button>
          </div>
        )}
      </section>

      <section className="preview-column">
        <div className="preview-toolbar"><div><i /> 실시간 성찰 기록 포스터 미리보기</div><button className="button pdf-button" onClick={() => exportLongPdf("report-preview")}>긴 PDF 저장</button></div>
        <div className="preview-scroll"><ReportPreview data={data} /></div>
      </section>
    </main>
  );
}

function CardHeader({ icon, title, sub, step }: { icon: string; title: string; sub: string; step: string }) {
  return <header className="form-card-header"><div className="header-icon">{icon}</div><div><h2>{title}</h2><p>{sub}</p></div><span>{step}</span></header>;
}

function BasicStep({ data, update, next }: { data: ReportData; update: (key: keyof ReportData['basicInfo'], value: string) => void; next: () => void }) {
  return (
    <section className="form-card">
      <CardHeader icon="⌂" title="성찰 기본 정보 설정" sub="나의 인성 및 교수 설계 리포트 표지 정보" step="Step 1 / 3" />
      <div className="form-grid">
        <Field label="소속 학교명" value={data.basicInfo.schoolName} onChange={(v) => update("schoolName", v)} placeholder="예: 서울미래초등학교" wide />
        <Field label="적용 대상 (학년/교과)" value={data.basicInfo.targetClass} onChange={(v) => update("targetClass", v)} placeholder="예: 초등 6학년 과학" />
        <Field label="수업자 이름 (성함)" value={data.basicInfo.teacherName} onChange={(v) => update("teacherName", v)} placeholder="예: 심아람 교사" />
        <Field label="본시 학습 단원/주제" value={data.basicInfo.lessonTopic} onChange={(v) => update("lessonTopic", v)} placeholder="수업의 핵심 주제를 입력하세요." wide />
        <label className="field wide"><span>성찰 일자</span><input type="date" value={data.basicInfo.reflectionDate} onChange={(e) => update("reflectionDate", e.target.value)} /></label>
      </div>
      <div className="step-footer"><small>💡 정확히 입력하면 완벽한 포스터가 생성됩니다.</small><button className="button primary" onClick={next}>수업 체크리스트 항목 작성 <ChevronRight size={17} /></button></div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, wide = false }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; wide?: boolean }) {
  return <label className={`field ${wide ? "wide" : ""}`}><span>{label}</span><input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} /></label>;
}

function DiagnosisStep({ data, scores, update, setData, back, next }: { data: ReportData; scores: ReturnType<typeof calculateScores>; update: (key: DiagnosisKey, patch: Partial<ReportData['diagnosis'][DiagnosisKey]>) => void; setData: React.Dispatch<React.SetStateAction<ReportData>>; back: () => void; next: () => void }) {
  return (
    <section className="form-card diagnosis-card">
      <CardHeader icon="♙" title="성찰 점수 및 근거 기술" sub="D3 설계 성찰 / E3 실행 성찰 / F3 평가 환류" step="Step 2 / 3" />
      <div className="score-summary"><div><span>자가 검증 실시간 자동 산출</span><strong>{scores.total}<small> / 30점 만점</small></strong></div><div><span>교원 역량 성취 등급</span><b>{scores.grade}</b></div></div>
      <div className="diagnosis-scroll">
        {(Object.keys(data.diagnosis) as DiagnosisKey[]).map((key) => {
          const item = data.diagnosis[key];
          return (
            <article className="diagnosis-item" key={key}>
              <div className="diagnosis-item-top"><span>{item.code} {item.code === "D3" ? "설계 성찰" : item.code === "E3" ? "실행 성찰" : "평가 환류"} ({item.title})</span><label>성찰 점수:<select value={item.score} onChange={(e) => update(key, { score: Number(e.target.value) })}>{[5,4,3,2,1].map((n) => <option value={n} key={n}>{n}점 ({scoreLabels[n]})</option>)}</select></label></div>
              <p>{item.question}</p>
              <textarea value={item.evidence} onChange={(e) => update(key, { evidence: e.target.value })} placeholder={item.example} rows={3} />
            </article>
          );
        })}
      </div>
      <div className="kpt-input">
        <h3>✧ 데이터 기반 KPT 핵심 성찰 기술</h3>
        {([['keep', 'KEEP (수업의 잘된 점 / 증명된 강점)'], ['problem', 'PROBLEM (수업의 아쉬운 점 / 인지적 병목)'], ['try', 'TRY (차기 수업 환류를 위한 행동 대안)']] as const).map(([key, label]) => (
          <label className={`kpt-input-card ${key}`} key={key}><strong>{label}</strong><textarea rows={3} value={data.kpt[key]} onChange={(e) => setData((prev) => ({ ...prev, kpt: { ...prev.kpt, [key]: e.target.value } }))} /></label>
        ))}
      </div>
      <div className="step-footer"><button className="button ghost" onClick={back}><ChevronLeft size={17} /> 이전 단계</button><button className="button primary" onClick={next}>수업 증거자료 입력 <ChevronRight size={17} /></button></div>
    </section>
  );
}

function EvidenceStep({ data, busy, upload, remove, back }: { data: ReportData; busy: string | null; upload: (slot: 'lessonPlan' | 'dashboard', file: File | null) => void; remove: (slot: 'lessonPlan' | 'dashboard') => void; back: () => void }) {
  return (
    <section className="form-card">
      <CardHeader icon="↥" title="교육 활동 증거 자료 첨부" sub="수업 설계와 실행 결과를 보여 주는 시각 자료" step="Step 3 / 3" />
      <UploadBox number="1" title="수업 설계안 PPT·캡처 이미지·PDF" asset={data.evidenceImages.lessonPlan} loading={busy === "lessonPlan"} onFile={(f) => upload("lessonPlan", f)} onRemove={() => remove("lessonPlan")} />
      <UploadBox number="2" title="수업 분석 시각화 데이터 이미지·PDF" asset={data.evidenceImages.dashboard} loading={busy === "dashboard"} onFile={(f) => upload("dashboard", f)} onRemove={() => remove("dashboard")} />
      <div className="step-footer"><button className="button ghost" onClick={back}><ChevronLeft size={17} /> 이전 단계</button><button className="button primary"><Check size={17} /> 리포트 최종 완성</button></div>
    </section>
  );
}

function UploadBox({ number, title, asset, loading, onFile, onRemove }: { number: string; title: string; asset: EvidenceAsset | null; loading: boolean; onFile: (file: File | null) => void; onRemove: () => void }) {
  return (
    <div className="upload-section">
      <h3>{number}) {title}</h3>
      <label className="drop-zone">
        <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => onFile(e.target.files?.[0] || null)} />
        {loading ? <><Loader2 className="spin" /><strong>파일을 처리하고 있습니다.</strong></> : <><FileUp /><strong>파일 찾기 또는 드래그 앤 드롭</strong><span>JPG, PNG, WEBP 또는 1쪽 PDF · 최대 20MB</span></>}
      </label>
      {asset?.url && <div className="upload-preview"><img src={asset.url} alt={title} /><button onClick={onRemove} aria-label="자료 삭제"><Trash2 size={17} /></button><span>{asset.name}</span></div>}
    </div>
  );
}
