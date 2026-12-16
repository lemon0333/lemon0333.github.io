"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { HTML_LANG, LANGS, LANG_LABEL, href, splitPath, t } from "@/lib/i18n";

export default function Header({ names, email }: { names: Record<string, string>; email: string }) {
  const pathname = usePathname() || "/";
  const { lang, rest } = splitPath(pathname);
  const d = t(lang).nav;

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);

  // 블로그 글 상세는 한국어만 있으므로 다른 언어로 바꿀 땐 목록으로
  const switchTo = (l: (typeof LANGS)[number]) => {
    const target = rest.startsWith("/blog/") && rest !== "/blog/" ? "/blog/" : rest;
    return href(l, target);
  };

  const NAV = [
    { path: "/projects/", label: d.projects },
    { path: "/about/", label: d.about },
    { path: "/blog/", label: d.blog },
  ];

  return (
    <header className="header">
      <div className="wrap header-inner">
        <Link href={href(lang, "/")} className="logo" aria-label="Home">
          <span className="logo-mark" aria-hidden="true">HB</span>
          <span className="name">{names[lang]}</span>
        </Link>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <Link key={n.path} href={href(lang, n.path)} aria-current={rest.startsWith(n.path.slice(0, -1)) ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <div className="lang-switch" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <Link key={l} href={switchTo(l)} aria-current={l === lang ? "true" : undefined} hrefLang={HTML_LANG[l]}>
                {LANG_LABEL[l]}
              </Link>
            ))}
          </div>
          <a className="cta" href={`mailto:${email}`}>{d.contact}</a>
        </nav>
      </div>
    </header>
  );
}
