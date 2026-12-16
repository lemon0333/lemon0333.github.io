import HomeView from "@/views/HomeView";
import type { Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }, { lang: "ja" }];

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <HomeView lang={lang as Lang} />;
}
