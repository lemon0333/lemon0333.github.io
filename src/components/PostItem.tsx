import Link from "next/link";
import type { Post } from "@/lib/content";

export type PostSummary = Omit<Post, "html">;

export default function PostItem({ p }: { p: PostSummary }) {
  return (
    <Link href={`/blog/${p.slug}/`} className="post-item">
      <span className="d">{p.date}</span>
      <div>
        <h3>{p.title}</h3>
        {p.summary && <p>{p.summary}</p>}
        <div className="meta">
          <span className="cat">#{p.category}</span>
          {p.tags.slice(0, 4).map((t) => (
            <span key={t}>{t}</span>
          ))}
          <span>· {p.readingMinutes} min read</span>
        </div>
      </div>
    </Link>
  );
}
