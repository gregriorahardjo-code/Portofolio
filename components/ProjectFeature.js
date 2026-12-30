import { total } from "../lib/previews";
import ProjectLink from "./ProjectLink";
import Shot from "./Shot";
import Title from "./Title";

// One project with the whole screen: headline first, picture off to one side.
export default function ProjectFeature({ p, field }) {
  return (
    <section className={`slide ed work-feature${field ? " field" : ""}`} id={`project-${p.num}`}>
      <div className="wrap ed-page">
        <h2>
          <Title>{p.title}</Title>
        </h2>
        <div className="wf-text">
          <p className="meta">
            {p.num} / {total}
            <span>{p.date}</span>
          </p>
          <p className="wf-blurb">{p.hook}</p>
          <ProjectLink p={p} className="btn inspect">
            Inspect Project <i aria-hidden="true">→</i>
          </ProjectLink>
        </div>
        <ProjectLink p={p} className="wf-shot" tabIndex={-1} aria-hidden="true">
          <Shot p={p} />
        </ProjectLink>
      </div>
    </section>
  );
}
