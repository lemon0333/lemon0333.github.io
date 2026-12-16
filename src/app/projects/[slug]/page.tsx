import Link from "next/link";
import { notFound } from "next/navigation";
import Prompt from "@/components/Prompt";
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
  const p = getProjects().find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <article>
      <header className="page-head">
        <Link href="/projects/" className="back">cd ../projects</Link>
        <Prompt as="p" cwd={`~/projects/${p.slug}`} cmd="cat README.md" />
        <h1>{p.title}</h1>
        <p className="desc">{p.summary}</p>
        <div className="meta-line">
          <span className="cat">{p.category}</span>
          {p.org && <span>@{p.org}</span>}
          {p.period && <span>{p.period}</span>}
          {p.result && <span className="chip accent">{p.result}</span>}
        </div>
        <div className="links">
          {p.github && <a className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
          {p.link && <a className="btn" href={p.link} target="_blank" rel="noreferrer">Live ↗</a>}
        </div>
      </header>
      {p.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.cover} alt="" style={{ borderRadius: 14, border: "1px solid var(--line)", marginTop: 24 }} />
      )}
      <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
      <div className="tags">
        {p.stack.map((s) => (
          <span className="chip" key={s}>{s}</span>
        ))}
      </div>
    </article>
  );
}
