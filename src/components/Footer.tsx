import Link from "next/link";
import { profile } from "@/lib/content";

export default function Footer() {
  const gh = profile.github.replace(/^https?:\/\//, "");
  const li = profile.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <footer className="footer">
      <div className="wrap">
        <h2>Contact</h2>
        <dl className="footer-grid">
          <div>
            <dt>Email</dt>
            <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
          </div>
          <div>
            <dt>GitHub</dt>
            <dd><a href={profile.github} target="_blank" rel="noreferrer">{gh}</a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd><a href={profile.linkedin} target="_blank" rel="noreferrer">{li}</a></dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{profile.location}</dd>
          </div>
        </dl>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <nav>
            <Link href="/projects/">Projects</Link>
            <Link href="/blog/">Blog</Link>
            <a href="/rss.xml">RSS</a>
            <a href="/admin/">Admin</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
