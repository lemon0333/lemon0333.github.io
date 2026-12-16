import type { Metadata } from "next";
import "@fontsource/archivo/500.css";
import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

// 폰트는 @fontsource 로 저장소에 포함 (빌드 중 구글 폰트 다운로드 실패 방지)
const SITE = "https://lemon0333.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${profile.kr} — ${profile.tagline}`, template: `%s · ${profile.kr}` },
  description: profile.bio,
  openGraph: { title: `${profile.kr} — ${profile.tagline}`, description: profile.bio, url: SITE, type: "website", locale: "ko_KR" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

export const viewport = { themeColor: "#f6f6f1" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body>
        <a className="skip" href="#main">본문으로 바로가기</a>
        <Header kr={profile.kr} email={profile.email} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
