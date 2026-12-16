"use client";

import { useState } from "react";
import WorkCard from "./WorkCard";
import type { Project } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

const split = (c: string) => c.split("·").map((x) => x.trim()).filter(Boolean);

export default function WorkGrid({ projects, lang = "ko" }: { projects: Project[]; lang?: Lang }) {
  const cats = Array.from(new Set(projects.flatMap((p) => split(p.category))));
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => split(p.category).includes(cat));
  return (
    <>
      <div className="filters" role="group" aria-label="분류">
        {["All", ...cats].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}<span className="n">{c === "All" ? projects.length : projects.filter((p) => split(p.category).includes(c)).length}</span>
          </button>
        ))}
      </div>
      <div className="work-grid">
        {shown.map((p) => (
          <WorkCard key={p.slug} p={p} lang={lang} />
        ))}
      </div>
    </>
  );
}
