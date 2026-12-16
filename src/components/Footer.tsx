import Link from "next/link";
import { profile } from "@/lib/content";
import { ArrowRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="contact">
      <div className="wrap">
        <p className="eyebrow" style={{ color: "rgba(255,255,255,.6)" }}>Contact</p>
        <div className="contact-row">
          <h2 className="big-title">
            Let’s build<br />
            <em>together</em>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
            <a className="mail" href={`mailto:${profile.email}`}>{profile.email}</a>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="pill-btn" href={`mailto:${profile.email}`}>메일 보내기 <ArrowRight /></a>
              <a className="pill-btn light" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="pill-btn light" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="foot">
          <span>© {new Date().getFullYear()} {profile.kr} · {profile.name}</span>
          <nav>
            <Link href="/projects/">Work</Link>
            <Link href="/about/">About</Link>
            <Link href="/blog/">Blog</Link>
            <a href="/rss.xml">RSS</a>
            <a href="/admin/">Admin</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
