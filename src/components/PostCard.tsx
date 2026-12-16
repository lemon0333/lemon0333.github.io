import Link from "next/link";
import type { Post } from "@/lib/content";
import { ArrowRight } from "./Icons";

export type PostSummary = Omit<Post, "html">;

export default function PostCard({ p, readLabel = "읽기", catName }: { p: PostSummary; readLabel?: string; catName?: string }) {
  return (
    <Link href={`/blog/${p.slug}/`} className="post-card">
      <div className="top">
        <span className="tag sm green">{catName ?? p.category}</span>
        <span>{p.date}</span>
      </div>
      <h3>{p.title}</h3>
      {p.summary && <p>{p.summary}</p>}
      <span className="arrow-link more">{readLabel} <ArrowRight /></span>
    </Link>
  );
}
