"use client";

import { useEffect, useState } from "react";
import PostCard, { type PostSummary } from "@/components/PostCard";

type Cat = { id: string; name: string };
const PAGE = 12;

export default function BlogList({ posts, categories, readLabel, emptyLabel, allLabel, moreLabel }: { posts: PostSummary[]; categories: Cat[]; readLabel: string; emptyLabel: string; allLabel: string; moreLabel: string }) {
  const [cat, setCat] = useState("all");
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h && categories.some((c) => c.id === h)) setCat(h);
  }, [categories]);

  const select = (id: string) => {
    setCat(id);
    setLimit(PAGE);
    history.replaceState(null, "", id === "all" ? location.pathname : `#${id}`);
  };
  const count = (id: string) => posts.filter((p) => p.category === id).length;
  const filtered = cat === "all" ? posts : posts.filter((p) => p.category === cat);
  const shown = filtered.slice(0, limit);
  const names = Object.fromEntries(categories.map((c) => [c.id, c.name]));

  return (
    <>
      <div className="filters" role="group" aria-label="Category">
        <button aria-pressed={cat === "all"} onClick={() => select("all")}>{allLabel}<span className="n">{posts.length}</span></button>
        {categories.filter((c) => count(c.id) > 0).map((c) => (
          <button key={c.id} aria-pressed={cat === c.id} onClick={() => select(c.id)}>
            {c.name}<span className="n">{count(c.id)}</span>
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="post-grid">
          {shown.map((p) => (
            <PostCard key={p.slug} p={p} readLabel={readLabel} catName={names[p.category]} />
          ))}
        </div>
      ) : (
        <p className="empty">{emptyLabel}</p>
      )}
      {filtered.length > limit && (
        <div style={{ display: "flex", justifyContent: "center", marginTop: 28 }}>
          <button className="btn line" onClick={() => setLimit((l) => l + PAGE)}>
            {moreLabel} ({filtered.length - limit})
          </button>
        </div>
      )}
    </>
  );
}
