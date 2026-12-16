// 빌드 시점(서버)에서만 실행: content/ 아래 JSON·마크다운을 읽어 페이지에 넘깁니다.
// 콘텐츠는 /admin (Decap CMS) 에서 편집 → 저장소 커밋 → GitHub Actions 재배포.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js";

import profileJson from "../../content/profile.json";
import aboutJson from "../../content/about.json";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "content/posts");
const PROJECTS_DIR = path.join(ROOT, "content/projects");

export type Profile = typeof profileJson;
export const profile: Profile = profileJson;

type Dated = { title: string; date: string };
export type About = {
  stats: { value: string; label: string }[];
  skills: { group: string; items: string[] }[];
  focus: { eyebrow: string; title: string; desc: string; items: { icon: string; title: string; desc: string }[] };
  experience: { org: string; role: string; period: string; note?: string; points: string[] }[];
  oss: { name: string; count: number; desc: string }[];
  awards: Dated[];
  activities: Dated[];
  education: Dated[];
  certs: string[];
};
export const about = aboutJson as About;

const md = new Marked(
  markedHighlight({
    emptyLangClass: "hljs",
    langPrefix: "hljs language-",
    highlight(code, lang) {
      const language = hljs.getLanguage(lang) ? lang : "plaintext";
      return hljs.highlight(code, { language }).value;
    },
  }),
);

function toDateString(v: unknown): string {
  if (v instanceof Date) return v.toISOString().slice(0, 10);
  return v ? String(v).slice(0, 10) : "";
}

function readDir(dir: string) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      const slug = String(data.slug || f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""));
      return { data, content, slug };
    });
}

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  tags: string[];
  summary: string;
  cover?: string;
  draft: boolean;
  readingMinutes: number;
  html: string;
};

export function getPosts(): Post[] {
  return readDir(POSTS_DIR)
    .map(({ data, content, slug }) => ({
      slug,
      title: String(data.title ?? slug),
      date: toDateString(data.date),
      category: String(data.category ?? "dev"),
      tags: (data.tags as string[]) ?? [],
      summary: String(data.summary ?? ""),
      cover: data.cover ? String(data.cover) : undefined,
      draft: Boolean(data.draft),
      readingMinutes: Math.max(1, Math.round(content.length / 700)),
      html: md.parse(content) as string,
    }))
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export type Project = {
  slug: string;
  title: string;
  category: string;
  period: string;
  org: string;
  result: string;
  summary: string;
  stack: string[];
  cover?: string;
  color: string;
  mark: string;
  github?: string;
  link?: string;
  featured: boolean;
  order: number;
  html: string;
};

export function getProjects(): Project[] {
  return readDir(PROJECTS_DIR)
    .map(({ data, content, slug }) => ({
      slug,
      title: String(data.title ?? slug),
      category: String(data.category ?? ""),
      period: String(data.period ?? ""),
      org: String(data.org ?? ""),
      result: String(data.result ?? ""),
      summary: String(data.summary ?? ""),
      stack: (data.stack as string[]) ?? [],
      cover: data.cover ? String(data.cover) : undefined,
      color: String(data.color ?? "#157347"),
      mark: String(data.mark ?? data.title ?? slug),
      github: data.github ? String(data.github) : undefined,
      link: data.link ? String(data.link) : undefined,
      featured: Boolean(data.featured),
      order: Number(data.order ?? 99),
      html: md.parse(content) as string,
    }))
    .sort((a, b) => a.order - b.order);
}

export const categories = [
  { id: "dev", desc: "개발 기록 · 트러블슈팅" },
  { id: "cloud", desc: "AWS · 인프라 · 쿠버네티스" },
  { id: "ai", desc: "LLM · 에이전트 · RAG" },
  { id: "cs", desc: "컴퓨터 사이언스 기초" },
  { id: "oss", desc: "오픈소스 기여기" },
  { id: "log", desc: "회고 · 일상 기록" },
];
