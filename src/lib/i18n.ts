// 언어 설정과 화면 문구. 콘텐츠(프로필·이력·프로젝트)는 content/<lang>/ 에서 옵니다.
export const LANGS = ["ko", "en", "ja"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "ko";
export const LANG_LABEL: Record<Lang, string> = { ko: "KO", en: "EN", ja: "JA" };
export const HTML_LANG: Record<Lang, string> = { ko: "ko", en: "en", ja: "ja" };

/** 언어별 경로: ko 는 루트, 나머지는 /en, /ja 접두사 */
export function href(lang: Lang, path = "/") {
  const p = path.startsWith("/") ? path : `/${path}`;
  return lang === DEFAULT_LANG ? p : `/${lang}${p === "/" ? "/" : p}`;
}

/** 현재 경로에서 언어와 나머지 경로 분리 */
export function splitPath(pathname: string): { lang: Lang; rest: string } {
  const m = pathname.match(/^\/(en|ja)(\/.*)?$/);
  if (m) return { lang: m[1] as Lang, rest: m[2] || "/" };
  return { lang: "ko", rest: pathname || "/" };
}

const dict = {
  ko: {
    nav: { projects: "Projects", about: "About", blog: "Blog", contact: "Contact" },
    hero: { projects: "프로젝트 보기" },
    projects: { eyebrow: "Projects", homeTitle: "직접 설계하고 운영한 작업", title: "프로젝트", desc: "문제를 어떻게 진단했고, 어떤 경계를 설계했고, 무엇이 남았는지를 기록합니다.", all: "전체 보기", back: "프로젝트 목록", more: "다른 프로젝트", result: "Result", where: "Where", when: "When" },
    about: { eyebrow: "About", title: "소개", resume: "Resume", resumeTitle: "경력과 기술", experience: "Experience", oss: "Open Source", activities: "Activities · Awards", skills: "Skills", certs: "Certifications", education: "Education", prs: "PRs merged" },
    blog: { eyebrow: "Blog", homeTitle: "최근 글", title: "개발 기록", desc: "개발 기록, 트러블슈팅, 그리고 배운 것들.", all: "블로그 전체 보기", read: "읽기", empty: "아직 글이 없습니다.", emptyCat: "이 카테고리에는 아직 글이 없어요.", note: "", back: "Blog", prev: "← 이전 글", next: "다음 글 →", min: "min read", allCat: "전체", more: "더 보기", source: "네이버 블로그에서 옮겨온 글이에요. 원문 보기" },
    footer: { contact: "Contact", location: "Location" },
  },
  en: {
    nav: { projects: "Projects", about: "About", blog: "Blog", contact: "Contact" },
    hero: { projects: "View projects" },
    projects: { eyebrow: "Projects", homeTitle: "Things I designed and ran", title: "Projects", desc: "How I diagnosed the problem, which boundaries I designed, and what was left behind.", all: "View all", back: "All projects", more: "More projects", result: "Result", where: "Where", when: "When" },
    about: { eyebrow: "About", title: "About me", resume: "Resume", resumeTitle: "Experience & skills", experience: "Experience", oss: "Open Source", activities: "Activities · Awards", skills: "Skills", certs: "Certifications", education: "Education", prs: "PRs merged" },
    blog: { eyebrow: "Blog", homeTitle: "Latest posts", title: "Dev notes", desc: "Engineering notes, troubleshooting, and things I learned.", all: "All posts", read: "Read", empty: "No posts yet.", emptyCat: "No posts in this category yet.", note: "Posts are written in Korean.", back: "Blog", prev: "← Previous", next: "Next →", min: "min read", allCat: "All", more: "Load more", source: "Originally posted on Naver Blog. View original" },
    footer: { contact: "Contact", location: "Location" },
  },
  ja: {
    nav: { projects: "Projects", about: "About", blog: "Blog", contact: "Contact" },
    hero: { projects: "プロジェクトを見る" },
    projects: { eyebrow: "Projects", homeTitle: "自ら設計し運用したプロジェクト", title: "プロジェクト", desc: "課題をどう診断し、どんな境界を設計し、何が残ったのかを記録しています。", all: "すべて見る", back: "プロジェクト一覧", more: "その他のプロジェクト", result: "Result", where: "Where", when: "When" },
    about: { eyebrow: "About", title: "自己紹介", resume: "Resume", resumeTitle: "経歴とスキル", experience: "Experience", oss: "Open Source", activities: "Activities · Awards", skills: "Skills", certs: "Certifications", education: "Education", prs: "PRs merged" },
    blog: { eyebrow: "Blog", homeTitle: "最新の記事", title: "開発ノート", desc: "開発記録、トラブルシューティング、学んだこと。", all: "すべての記事", read: "読む", empty: "まだ記事がありません。", emptyCat: "このカテゴリにはまだ記事がありません。", note: "記事は韓国語で書かれています。", back: "Blog", prev: "← 前の記事", next: "次の記事 →", min: "min read", allCat: "すべて", more: "もっと見る", source: "Naver ブログから移行した記事です。元記事を見る" },
    footer: { contact: "Contact", location: "Location" },
  },
} as const;

export type Dict = (typeof dict)["ko"];
export const t = (lang: Lang): Dict => dict[lang] as unknown as Dict;
