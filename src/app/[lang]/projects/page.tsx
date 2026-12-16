import ProjectsView from "@/views/ProjectsView";
import type { Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }, { lang: "ja" }];
export const metadata = { title: "Projects" };

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <ProjectsView lang={lang as Lang} />;
}
