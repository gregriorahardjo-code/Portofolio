import ProjectDrawer from "../../components/ProjectDrawer";
import ProjectIndex from "../../components/ProjectIndex";
import { previews } from "../../lib/previews";
import { projectsIndex } from "../../lib/projectsIndex";

export const metadata = { title: "Projects" };

export default function Projects() {
  return (
    <section className="work-index page">
      <div className="wrap ed-page">
        <h1>Projects</h1>
        <ProjectIndex projects={projectsIndex} />
      </div>
      <ProjectDrawer projects={previews} />
    </section>
  );
}
