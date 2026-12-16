import Link from "next/link";
import { notFound } from "next/navigation";
import WorkCard, { Cover } from "@/components/WorkCard";
import { ArrowLeft } from "@/components/Icons";
import { getProjects } from "@/lib/content";
import { href, t, type Lang } from "@/lib/i18n";

export default function ProjectView({ slug, lang }: { slug: string; lang: Lang }) {
  const d = t(lang).projects;
  const all = getProjects(lang);
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = all.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <div className="wrap">
      <article className="article">
        <header className="article-head">
          <Link href={href(lang, "/projects/")} className="back"><ArrowLeft /> {d.back}</Link>
          <div className="tags">
            {p.category.split("·").map((t) => (
              <span className="tag sm green" key={t}>{t.trim()}</span>
            ))}
          </div>
          <h1>{p.title}</h1>
          <p className="desc">{p.summary}</p>
          <dl className="facts">
            {p.result && <div><dt>{d.result}</dt><dd style={{ color: "var(--green)" }}>{p.result}</dd></div>}
            {p.org && <div><dt>{d.where}</dt><dd>{p.org}</dd></div>}
            {p.period && <div><dt>{d.when}</dt><dd>{p.period}</dd></div>}
          </dl>
          <div className="tags" style={{ marginTop: 18 }}>
            {p.stack.map((s) => (
              <span className="tag" key={s}>{s}</span>
            ))}
            {p.github && <a className="tag solid" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
            {p.link && <a className="tag solid" href={p.link} target="_blank" rel="noreferrer">Live ↗</a>}
          </div>
        </header>
        <Cover p={p} className="hero-cover" showResult={false} />
        <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
      </article>
      <section className="block" style={{ paddingTop: 40 }}>
        <div className="sec-head">
          <div>
            <p className="eyebrow">More</p>
            <h2 className="sec-title">{d.more}</h2>
          </div>
        </div>
        <div className="work-grid">
          {others.map((o) => (
            <WorkCard key={o.slug} p={o} lang={lang} />
          ))}
        </div>
      </section>
    </div>
  );
}
