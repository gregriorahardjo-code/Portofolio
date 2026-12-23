import ProjectTile from "../../components/ProjectTile";
import Reveal from "../../components/Reveal";
import { projectsIndex } from "../../lib/projectsIndex";

export const metadata = { title: "Projects — Gregorio Rahardjo" };

export default function Projects() {
  return (
    <section className="detail">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">Archive</p>
          <h1 className="section-title">All projects</h1>
        </Reveal>
        <div className="tile-grid">
          {projectsIndex.map((p) => (
            <Reveal key={p.num}>
              <ProjectTile p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
