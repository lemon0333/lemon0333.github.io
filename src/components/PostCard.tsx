import Link from "next/link";
import type { Post } from "@/lib/content";
import { ArrowRight } from "./Icons";

export type PostSummary = Omit<Post, "html">;

export default function PostCard({ p }: { p: PostSummary }) {
  return (
    <Link href={`/blog/${p.slug}/`} className="post-card">
      <span className="tag sm fill cat">{p.category.toUpperCase()}</span>
      <h3>{p.title}</h3>
      {p.summary && <p>{p.summary}</p>}
      <div className="d">
        <span>{p.date} · {p.readingMinutes} min</span>
        <span className="arrow-circle" style={{ width: 30, height: 30 }}><ArrowRight /></span>
      </div>
    </Link>
  );
}
