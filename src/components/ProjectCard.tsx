import Link from "next/link";
import type { Project } from "@/lib/content";

export default function ProjectCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}/`} className="card">
      {p.cover && (
        <div className="cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.cover} alt="" loading="lazy" />
        </div>
      )}
      <div className="top">
        <span>{p.category}</span>
        <span>{p.period}</span>
      </div>
      <h3>{p.title}</h3>
      {p.result && <span className="result">{p.result}</span>}
      <p>{p.summary}</p>
      <div className="stack">
        {p.stack.slice(0, 5).map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
    </Link>
  );
}
