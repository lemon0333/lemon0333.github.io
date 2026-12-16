import WorkGrid from "@/components/WorkGrid";
import { getProjects } from "@/lib/content";
import { t, type Lang } from "@/lib/i18n";

export default function ProjectsView({ lang }: { lang: Lang }) {
  const d = t(lang).projects;
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="eyebrow">{d.eyebrow}</p>
        <h1>{d.title}</h1>
        <p className="sec-desc">{d.desc}</p>
      </header>
      <section className="block" style={{ paddingTop: 40 }}>
        <WorkGrid projects={getProjects(lang)} lang={lang} />
      </section>
    </div>
  );
}
