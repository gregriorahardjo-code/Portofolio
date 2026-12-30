import { total } from "../lib/previews";
import ProjectLink from "./ProjectLink";
import Shot from "./Shot";
import Title from "./Title";

function Entry({ p, size }) {
  return (
    <article className={size} id={size === "minor" ? `project-${p.num}` : undefined}>
      <ProjectLink p={p}>
        <span className="ws-shot">
          <Shot p={p} />
        </span>
        <span className="meta">
          {p.num} / {total}
          <span>{p.date}</span>
        </span>
        <h2>
          <Title>{p.title}</Title>
        </h2>
        <span className="ws-blurb">{p.hook}</span>
        <span className="inspect">
          Inspect Project <i aria-hidden="true">→</i>
        </span>
      </ProjectLink>
    </article>
  );
}

// Two related projects on one screen, never the same size.
export default function ProjectSpread({ major, minor, flip }) {
  return (
    <section className={`slide ed work-spread${flip ? " flip" : ""}`} id={`project-${major.num}`}>
      <div className="wrap ed-page">
        <Entry p={major} size="major" />
        <Entry p={minor} size="minor" />
      </div>
    </section>
  );
}
