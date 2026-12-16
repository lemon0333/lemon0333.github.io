import AboutResume from "@/components/AboutResume";
import { t, type Lang } from "@/lib/i18n";

export default function AboutView({ lang }: { lang: Lang }) {
  const d = t(lang).about;
  return (
    <>
      <div className="wrap page-head">
        <p className="eyebrow">{d.eyebrow}</p>
        <h1>{d.title}</h1>
      </div>
      <AboutResume lang={lang} />
    </>
  );
}
