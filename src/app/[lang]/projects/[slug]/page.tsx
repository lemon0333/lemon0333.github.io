import ProjectView from "@/views/ProjectView";
import { getProjects } from "@/lib/content";
import type { Lang } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  return (["en", "ja"] as const).flatMap((lang) => getProjects(lang).map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const p = getProjects(lang as Lang).find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function Page({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  return <ProjectView slug={slug} lang={lang as Lang} />;
}
