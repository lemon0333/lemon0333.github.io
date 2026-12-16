import Link from "next/link";
import { notFound } from "next/navigation";
import { Cover } from "@/components/WorkCard";
import WorkCard from "@/components/WorkCard";
import { ArrowLeft } from "@/components/Icons";
import { getProjects } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProjects().find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const all = getProjects();
  const p = all.find((x) => x.slug === slug);
  if (!p) notFound();
  const others = all.filter((x) => x.slug !== slug).slice(0, 3);

  return (
    <div className="wrap">
      <article className="article">
        <header className="article-head">
          <Link href="/projects/" className="back"><ArrowLeft /> 프로젝트 목록</Link>
          <div className="tags">
            {p.category.split("·").map((t) => (
              <span className="tag sm green" key={t}>{t.trim()}</span>
            ))}
          </div>
          <h1>{p.title}</h1>
          <p className="desc">{p.summary}</p>
          <dl className="facts">
            {p.result && <div><dt>Result</dt><dd style={{ color: "var(--green)" }}>{p.result}</dd></div>}
            {p.org && <div><dt>Where</dt><dd>{p.org}</dd></div>}
            {p.period && <div><dt>When</dt><dd>{p.period}</dd></div>}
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
            <h2 className="sec-title">다른 프로젝트</h2>
          </div>
        </div>
        <div className="work-grid">
          {others.map((o) => (
            <WorkCard key={o.slug} p={o} />
          ))}
        </div>
      </section>
    </div>
  );
}
