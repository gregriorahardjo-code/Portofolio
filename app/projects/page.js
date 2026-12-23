import ProjectRow from "../../components/ProjectRow";
import Reveal from "../../components/Reveal";
import { projectsIndex } from "../../lib/projectsIndex";

export const metadata = { title: "Projects — Gregorio Rahardjo" };

export default function Projects() {
  return (
    <section className="detail">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">archive</p>
          <h1 className="section-title">All projects</h1>
        </Reveal>
        <div className="proj-list">
          {projectsIndex.map((p) => (
            <ProjectRow key={p.num} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
