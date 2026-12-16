"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV = [
  { href: "/projects/", label: "projects" },
  { href: "/blog/", label: "blog" },
  { href: "/about/", label: "about" },
];

export default function Header({ handle }: { handle: string }) {
  const pathname = usePathname() || "/";
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    setTheme(next);
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label="홈으로">
          <span className="dot" aria-hidden="true" />
          <span>
            <span className="tilde">~/</span>
            {handle}
            <span className="full tilde">.dev</span>
          </span>
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href.slice(0, -1)) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <button className="theme-btn" onClick={toggle} aria-label={theme === "dark" ? "라이트 모드로" : "다크 모드로"}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
