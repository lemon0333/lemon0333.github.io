"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
];

export default function Header({ kr, email }: { kr: string; email: string }) {
  const pathname = usePathname() || "/";
  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href="/" className="logo" aria-label="홈으로">
          <span className="logo-mark" aria-hidden="true">HB</span>
          <span className="name">{kr}</span>
        </Link>
        <nav className="nav" aria-label="주요 메뉴">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href.slice(0, -1)) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <a className="cta" href={`mailto:${email}`}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
