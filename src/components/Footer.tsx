import Link from "next/link";
import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          <span style={{ color: "var(--prompt)" }}>$</span> exit — © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="socials">
          <a href={profile.github} target="_blank" rel="noreferrer">github</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin</a>
          <a href={`mailto:${profile.email}`}>email</a>
          <Link href="/admin/" prefetch={false}>admin</Link>
        </span>
      </div>
    </footer>
  );
}
