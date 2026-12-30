import HeroCanvas from "../components/HeroCanvas";
import LocalTime from "../components/LocalTime";
import HeroPhoto from "../components/HeroPhoto";
import TextRotator from "../components/TextRotator";
import About from "../components/About";
import Contact from "../components/Contact";
import SkillMap from "../components/SkillMap";
import Recommendation from "../components/Recommendation";
import HomeSnap from "../components/HomeSnap";
import SlideDots from "../components/SlideDots";
import ProjectDrawer from "../components/ProjectDrawer";
import ProjectFeature from "../components/ProjectFeature";
import ProjectSpread from "../components/ProjectSpread";
import ProjectIndex from "../components/ProjectIndex";
import HornTuner from "../components/HornTuner";
import Title from "../components/Title";
import TimelineItem from "../components/TimelineItem";
import { experience, leadership, publications, recommendation, leadershipQuote } from "../lib/site";
import { preview, previews } from "../lib/previews";
import { projectsIndex, roles } from "../lib/projectsIndex";

const slides = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "experience-2", label: "More experience" },
  { id: "projects", label: "All projects" },
  { id: "project-01", label: "Ultrasonic horn" },
  { id: "tune", label: "Tune the horn" },
  { id: "project-02", label: "Seawater and voids" },
  { id: "project-04", label: "Satellite panel and hinge" },
  { id: "project-06", label: "IRIS surgical light", field: true },
  { id: "project-07", label: "Alloys and engine plant" },
  { id: "project-09", label: "I-beam and billboard" },
  { id: "skills", label: "Skills" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact", field: true },
];

export default function Home() {
  return (
    <>
      <HomeSnap />
      <SlideDots slides={slides} />

      {/* ---------- 1. hero ---------- */}
      <header className="slide hero" id="top">
        <div className="wrap ed-hero">
          <div className="ed-top meta">
            <p className="live">
              <i aria-hidden="true" />
              College Station <LocalTime />
              <span>Open to internships</span>
            </p>
            <p>Texas A&amp;M University, class of 2028</p>
            <p>U.S. citizen</p>
          </div>

          <h1>
            <span>Gregorio</span> <span>Rahardjo</span>
          </h1>
          <HeroPhoto />

          <div className="ed-intro">
            <p className="ed-line">I design parts, test them, and fix whatever the test proves wrong.</p>
            <TextRotator items={roles} />
            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                See the projects
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>

          <figure className="ed-fig">
            <HeroCanvas />
            <figcaption className="meta">
              <a href="/projects/ultrasonic-horn">Titanium horn, tuned to ring at 20,000 Hz</a>
            </figcaption>
          </figure>
        </div>
      </header>

      <About />

      {/* ---------- experience ---------- */}
      <section className="slide ed work-log" id="experience">
        <div className="wrap ed-page">
          <h2>Where I&apos;ve worked</h2>
          <TimelineItem {...experience[0]} />
          <TimelineItem {...experience[1]} />
        </div>
      </section>

      <section className="slide ed work-log" id="experience-2">
        <div className="wrap ed-page">
          <h2>Factory and Corps</h2>
          <TimelineItem {...experience[2]} />
          <TimelineItem {...leadership} />
          <Recommendation data={leadershipQuote} />
        </div>
      </section>

      {/* ---------- selected work ---------- */}
      <section className="slide ed work-index" id="projects">
        <div className="wrap ed-page">
          <h2>Projects</h2>
          <ProjectIndex projects={projectsIndex} />
        </div>
      </section>

      <ProjectFeature p={preview("01")} />

      <section className="slide ed work-tune" id="tune">
        <div className="wrap ed-page">
          <h2>Tune it yourself</h2>
          <p className="wt-lead">
            The test machine shakes 20,000 times a second. The horn only passes that on if it naturally rings at the
            same speed. Get it to 20,000 Hz.
          </p>
          <HornTuner />
        </div>
      </section>

      <ProjectSpread first={preview("02")} second={preview("03")} />
      <ProjectSpread first={preview("04")} second={preview("05")} big="second" />
      <ProjectFeature p={preview("06")} field />
      <ProjectSpread first={preview("07")} second={preview("08")} big="second" />
      <ProjectSpread first={preview("09")} second={preview("10")} />
      <ProjectDrawer projects={previews} />

      {/* ---------- skills ---------- */}
      <section className="slide ed skills" id="skills">
        <div className="wrap ed-page">
          <h2>Tools, and where I used them</h2>
          <SkillMap />
        </div>
      </section>

      {/* ---------- publications ---------- */}
      <section className="slide ed papers" id="publications">
        <div className="wrap ed-page">
          <h2>Publications</h2>
          <ol>
            {publications.map((p) => (
              <li key={p.title}>
                <p className="meta">Manuscript in progress</p>
                <div>
                  <h3>
                    <Title>{p.title}</Title>
                  </h3>
                  <p>{p.authors}</p>
                </div>
              </li>
            ))}
          </ol>
          <Recommendation data={recommendation} />
        </div>
      </section>

      <Contact />
    </>
  );
}
