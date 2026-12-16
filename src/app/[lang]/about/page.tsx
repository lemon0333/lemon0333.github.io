import AboutView from "@/views/AboutView";
import type { Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }, { lang: "ja" }];
export const metadata = { title: "About" };

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <AboutView lang={lang as Lang} />;
}
