"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { href, splitPath, t } from "@/lib/i18n";

type Info = { name: string; email: string; github: string; linkedin: string; locations: Record<string, string> };

export default function Footer({ info }: { info: Info }) {
  const { lang } = splitPath(usePathname() || "/");
  const d = t(lang);
  const gh = info.github.replace(/^https?:\/\//, "");
  const li = info.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>{d.footer.contact}</h2>
        <dl className="footer-grid">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${info.email}`}>{info.email}</a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={info.github} target="_blank" rel="noreferrer">{gh}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd><a href={info.linkedin} target="_blank" rel="noreferrer">{li}</a></dd>
          </div>
          <div>
            <dt>{d.footer.location}</dt>
            <dd>{info.locations[lang]}</dd>
          </div>
        </dl>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {info.name}. All rights reserved.</span>
          <nav>
            <Link href={href(lang, "/projects/")}>{d.nav.projects}</Link>
            <Link href={href(lang, "/blog/")}>{d.nav.blog}</Link>
            <a href="/rss.xml">RSS</a>
            <a href="/admin/">Admin</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
