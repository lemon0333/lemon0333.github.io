"use client";

import { useState } from "react";
import WorkCard from "./WorkCard";
import type { Project } from "@/lib/content";

export default function WorkGrid({ projects }: { projects: Project[] }) {
  const cats = Array.from(new Set(projects.flatMap((p) => p.category.split("·").map((c) => c.trim())))).filter(Boolean);
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.category.split("·").map((c) => c.trim()).includes(cat));
  return (
    <>
      <div className="filters" role="group" aria-label="분류">
        {["All", ...cats].map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="work-grid">
        {shown.map((p) => (
          <WorkCard key={p.slug} p={p} />
        ))}
      </div>
    </>
  );
}
