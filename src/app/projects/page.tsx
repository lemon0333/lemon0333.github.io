import Prompt from "@/components/Prompt";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/lib/content";

export const metadata = { title: "Projects" };

export default function Projects() {
  const projects = getProjects();
  return (
    <>
      <header className="page-head">
        <Prompt as="p" cwd="~/projects" cmd={`ls -l | wc -l  # ${projects.length}`} />
        <h1>Projects</h1>
        <p className="desc">문제를 어떻게 진단했고, 어떤 경계를 설계했고, 무엇이 남았는지를 기록합니다.</p>
      </header>
      <section className="section">
        <div className="grid">
          {projects.map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </>
  );
}
