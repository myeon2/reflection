"use client";

import type { ReportData } from "@/lib/types";
import ReportPreview from "./ReportPreview";
import { exportLongPdf } from "@/lib/export-pdf";

export default function SharedReport({ data }: { data: ReportData }) {
  return (
    <main className="shared-page">
      <div className="shared-toolbar" data-hide-on-pdf="true">
        <div><strong>나의 수업 성찰 기록장</strong><span>읽기 전용 공유 리포트</span></div>
        <button className="button primary" onClick={() => exportLongPdf("shared-report")}>긴 PDF 저장</button>
      </div>
      <div className="shared-report-wrap">
        <ReportPreview data={data} id="shared-report" />
      </div>
    </main>
  );
}
