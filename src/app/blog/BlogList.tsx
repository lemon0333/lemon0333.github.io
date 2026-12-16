"use client";

import { useEffect, useState } from "react";
import PostItem, { type PostSummary } from "@/components/PostItem";

export default function BlogList({ posts, categories }: { posts: PostSummary[]; categories: { id: string; desc: string }[] }) {
  const [cat, setCat] = useState<string>("all");

  // /blog/#cloud 같은 해시로 들어오면 해당 카테고리 선택
  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && categories.some((c) => c.id === h)) setCat(h);
  }, [categories]);

  const select = (id: string) => {
    setCat(id);
    history.replaceState(null, "", id === "all" ? location.pathname : `#${id}`);
  };

  const count = (id: string) => posts.filter((p) => p.category === id).length;
  const shown = cat === "all" ? posts : posts.filter((p) => p.category === cat);

  return (
    <>
      <div className="filters" role="group" aria-label="카테고리">
        <button aria-pressed={cat === "all"} onClick={() => select("all")}>
          all<span className="n">{posts.length}</span>
        </button>
        {categories.map((c) => (
          <button key={c.id} aria-pressed={cat === c.id} onClick={() => select(c.id)} title={c.desc}>
            {c.id}<span className="n">{count(c.id)}</span>
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="posts">
          {shown.map((p) => (
            <PostItem key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <p className="empty">ls: blog/{cat}: 아직 글이 없습니다</p>
      )}
    </>
  );
}
