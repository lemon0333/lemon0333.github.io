import WorkGrid from "@/components/WorkGrid";
import { getProjects } from "@/lib/content";

export const metadata = { title: "Projects" };

export default function Projects() {
  const projects = getProjects();
  return (
    <div className="wrap">
      <header className="page-head">
        <p className="eyebrow">Projects</p>
        <h1>프로젝트</h1>
        <p className="sec-desc">문제를 어떻게 진단했고, 어떤 경계를 설계했고, 무엇이 남았는지를 기록합니다.</p>
      </header>
      <section className="block" style={{ paddingTop: 40 }}>
        <WorkGrid projects={projects} />
      </section>
    </div>
  );
}
