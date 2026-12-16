import BlogView from "@/views/BlogView";
import type { Lang } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }, { lang: "ja" }];
export const metadata = { title: "Blog" };

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return <BlogView lang={lang as Lang} />;
}
