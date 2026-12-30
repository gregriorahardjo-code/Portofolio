import { total } from "../lib/previews";
import ProjectLink from "./ProjectLink";
import Shot from "./Shot";
import Title from "./Title";

function Entry({ p, size, anchor }) {
  return (
    <article className={size} id={anchor ? `project-${p.num}` : undefined}>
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

// Two related projects on one screen, always in numerical order, never the same size.
// big: which of the two gets the large picture.
export default function ProjectSpread({ first, second, big = "first" }) {
  const flip = big === "second";
  return (
    <section className={`slide ed work-spread${flip ? " flip" : ""}`} id={`project-${first.num}`}>
      <div className="wrap ed-page">
        <Entry p={first} size={flip ? "minor" : "major"} />
        <Entry p={second} size={flip ? "major" : "minor"} anchor />
      </div>
    </section>
  );
}
