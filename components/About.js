import { capabilities, education } from "../lib/site";
import { preview } from "../lib/previews";
import ProjectLink from "./ProjectLink";

export default function About() {
  return (
    <section className="slide ed about" id="about">
      <div className="wrap ed-page">
        <h2>I break things to make them better.</h2>

        <div className="bio">
          <p>
            Howdy! I&apos;m a mechanical engineering student at Texas A&amp;M. I work on composites testing,
            fabrication, manufacturing, and structural analysis.
          </p>
          <p>
            My favorite part is the test. I like loading a sample until it breaks, collecting the data, and figuring
            out what the numbers actually mean. Then I use that to improve the design, or the way it gets made.
          </p>
          <dl className="edu-lines">
            <div>
              <dt>School</dt>
              <dd>{education.school}</dd>
            </div>
            <div>
              <dt>Degree</dt>
              <dd>{education.degree}</dd>
            </div>
            <div>
              <dt>Graduation</dt>
              <dd>{education.date}</dd>
            </div>
            <div>
              <dt>GPA</dt>
              <dd>{education.gpa}</dd>
            </div>
          </dl>
        </div>

        <div className="caps">
          <h3 className="meta">Capabilities / Focus Areas</h3>
          <ul>
            {capabilities.map((c) => (
              <li key={c.title}>
                <h4>{c.title}</h4>
                <p>{c.what}</p>
                <p className="meta">{c.fact}</p>
                <ProjectLink p={preview(c.project)} className="meta">
                  See project {c.project}
                </ProjectLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
