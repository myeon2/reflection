import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "나의 수업 성찰 기록장",
  description: "AI·디지털 기반 수업 성찰 리포트 제작 도구",
  robots: { index: false, follow: false }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
