import Link from "next/link";
import type { Project } from "@/lib/content";
import { href, type Lang } from "@/lib/i18n";

/** 밝은 배경색이면 글자를 검정으로 */
export function isLight(hex: string) {
  const h = hex.replace("#", "");
  if (h.length < 6) return false;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return (r * 299 + g * 587 + b * 114) / 1000 > 165;
}

export function Cover({ p, className = "", showResult = true }: { p: Project; className?: string; showResult?: boolean }) {
  const light = isLight(p.color);
  return (
    <div className={`work-cover ${light ? "light" : ""} ${p.color.toLowerCase() === "#ffd84d" ? "lemonbg" : ""} ${className}`} style={{ background: p.color }}>
      {p.cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.cover} alt="" loading="lazy" />
      ) : (
        <span className="wm">{p.mark}</span>
      )}
      {showResult && p.result && <span className="result">{p.result}</span>}
    </div>
  );
}

export default function WorkCard({ p, lang = "ko" }: { p: Project; lang?: Lang }) {
  return (
    <Link href={href(lang, `/projects/${p.slug}/`)} className="work">
      <Cover p={p} />
      <div className="work-body">
        <span className="cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.summary}</p>
        <span className="when">{[p.period, p.org].filter(Boolean).join(" · ")}</span>
      </div>
    </Link>
  );
}
