import Link from "next/link";
import type { Project } from "@/lib/content";
import { ArrowRight } from "./Icons";

/** 밝은 배경색이면 글자를 검정으로 */
export function isLight(hex: string) {
  const h = hex.replace("#", "");
  if (h.length < 6) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
}

export function Cover({ p, className = "", showTags = true }: { p: Project; className?: string; showTags?: boolean }) {
  return (
    <div className={`work-cover ${isLight(p.color) ? "cover-light" : ""} ${className}`} style={{ background: p.color }}>
      {p.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.cover} alt="" loading="lazy" />
      ) : (
        <span className="mark">{p.mark}</span>
      )}
      {showTags && (
        <div className="tags">
          {p.category.split("·").map((t) => (
            <span className="tag sm white" key={t}>{t.trim().toUpperCase()}</span>
          ))}
        </div>
      )}
      {showTags && p.result && <span className="result">{p.result}</span>}
    </div>
  );
}

export default function WorkCard({ p }: { p: Project }) {
  return (
    <Link href={`/projects/${p.slug}/`} className="work">
      <Cover p={p} />
      <div className="work-meta">
        <div>
          <h3>{p.title}</h3>
          <div className="y">{[p.period, p.org].filter(Boolean).join(" · ")}</div>
        </div>
        <span className="arrow-circle"><ArrowRight /></span>
      </div>
    </Link>
  );
}
