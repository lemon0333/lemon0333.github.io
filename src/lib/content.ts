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
import profileEn from "../../content/en/profile.json";
import aboutEn from "../../content/en/about.json";
import profileJa from "../../content/ja/profile.json";
import aboutJa from "../../content/ja/about.json";
import type { Lang } from "./i18n";

const ROOT = process.cwd();
const POSTS_DIR = path.join(ROOT, "content/posts");
const PROJECTS_DIR = path.join(ROOT, "content/projects");

export type Profile = typeof profileJson;
export const profile: Profile = profileJson;
const PROFILES: Record<Lang, Profile> = { ko: profileJson, en: { ...profileJson, ...profileEn }, ja: { ...profileJson, ...profileJa } };
export const getProfile = (lang: Lang = "ko") => PROFILES[lang];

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
const ABOUTS: Record<Lang, About> = { ko: aboutJson as About, en: { ...(aboutJson as About), ...(aboutEn as About) }, ja: { ...(aboutJson as About), ...(aboutJa as About) } };
export const getAbout = (lang: Lang = "ko") => ABOUTS[lang];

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
  source?: string;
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
      source: data.source ? String(data.source) : undefined,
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

/** 언어별 프로젝트: content/<lang>/projects 에 같은 slug 가 있으면 그 번역을, 없으면 한국어 원본을 씁니다. */
export function getProjects(lang: Lang = "ko"): Project[] {
  const base = readProjects(PROJECTS_DIR);
  if (lang === "ko") return base;
  const tr = new Map(readProjects(path.join(ROOT, "content", lang, "projects")).map((p) => [p.slug, p]));
  return base.map((p) => tr.get(p.slug) ?? p).sort((a, b) => a.order - b.order);
}

function readProjects(dir: string): Project[] {
  return readDir(dir)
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

/** 블로그 카테고리 (네이버 블로그 카테고리를 묶어 정리). label 은 언어별 표시 이름 */
export const categories: { id: string; label: Record<Lang, string> }[] = [
  { id: "cloud", label: { ko: "클라우드", en: "Cloud", ja: "クラウド" } },
  { id: "dev", label: { ko: "개발", en: "Dev", ja: "開発" } },
  { id: "java", label: { ko: "Java · Spring", en: "Java · Spring", ja: "Java · Spring" } },
  { id: "algorithm", label: { ko: "알고리즘 · 자료구조", en: "Algorithms", ja: "アルゴリズム" } },
  { id: "cs", label: { ko: "CS · 수학", en: "CS · Math", ja: "CS · 数学" } },
  { id: "security", label: { ko: "보안 · 해킹", en: "Security", ja: "セキュリティ" } },
  { id: "career", label: { ko: "취업 · 대외활동", en: "Career", ja: "キャリア" } },
  { id: "book", label: { ko: "독후감", en: "Books", ja: "読書" } },
  { id: "log", label: { ko: "이것저것", en: "Misc", ja: "その他" } },
];
export const categoryLabel = (id: string, lang: Lang = "ko") => categories.find((c) => c.id === id)?.label[lang] ?? id;
