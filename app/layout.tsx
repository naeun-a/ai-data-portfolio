import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "권나은 — AI Data Science Portfolio",
  description: "AI데이터사이언스 전공자 권나은의 데이터 분석, 머신러닝, 영상처리 프로젝트 포트폴리오입니다.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
