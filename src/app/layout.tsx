import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { profile } from "@/lib/content";

const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500", "600", "700"] });

const SITE = "https://lemon0333.github.io";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: `${profile.kr} · ${profile.name}`, template: `%s · ${profile.kr}` },
  description: profile.bio,
  openGraph: { title: `${profile.kr} · ${profile.name}`, description: profile.tagline, url: SITE, type: "website", locale: "ko_KR" },
  alternates: { types: { "application/rss+xml": "/rss.xml" } },
};

// 첫 페인트 전에 테마를 적용해 깜빡임 방지
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning className={mono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
      </head>
      <body>
        <a className="skip" href="#main">본문으로 건너뛰기</a>
        <Header handle={profile.handle} />
        <main id="main" className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
