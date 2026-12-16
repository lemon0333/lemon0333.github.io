import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "@/components/Icons";
import { getPosts, categoryLabel } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  const posts = getPosts();
  // output: export 는 파라미터가 하나도 없으면 빌드가 실패하므로 자리표시자를 둡니다
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPosts().find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, openGraph: { type: "article", title: p.title, description: p.summary } } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const posts = getPosts();
  const i = posts.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];

  return (
    <div className="wrap">
      <article className="article">
        <header className="article-head">
          <Link href="/blog/" className="back"><ArrowLeft /> Blog</Link>
          <div className="tags">
            <Link className="tag sm green" href={`/blog/#${p.category}`}>{categoryLabel(p.category)}</Link>
          </div>
          <h1>{p.title}</h1>
          {p.summary && <p className="desc">{p.summary}</p>}
          <div className="meta-line">
            <span>{p.date}</span>
            <span>·</span>
            <span>{p.readingMinutes} min read</span>
          </div>
        </header>
        {p.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={p.cover} alt="" style={{ borderRadius: 22, marginTop: 32, width: "100%" }} />
        )}
        <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
        {p.source && (
          <p className="source-note">
            네이버 블로그에서 옮겨온 글이에요.{" "}
            <a href={p.source} target="_blank" rel="noopener noreferrer">원문 보기 ↗</a>
          </p>
        )}
        {p.tags.length > 0 && (
          <div className="tags" style={{ paddingBottom: 28 }}>
            {p.tags.map((t) => (
              <span className="tag sm" key={t}>#{t}</span>
            ))}
          </div>
        )}
        {(newer || older) && (
          <nav className="pager" aria-label="이전/다음 글">
            {older && (
              <Link href={`/blog/${older.slug}/`}>
                <span className="k">← 이전 글</span>
                {older.title}
              </Link>
            )}
            {newer && (
              <Link href={`/blog/${newer.slug}/`} className="next">
                <span className="k">다음 글 →</span>
                {newer.title}
              </Link>
            )}
          </nav>
        )}
      </article>
    </div>
  );
}
