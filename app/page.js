import HeroCanvas from "../components/HeroCanvas";
import LocalTime from "../components/LocalTime";
import HeroPhoto from "../components/HeroPhoto";
import TextRotator from "../components/TextRotator";
import Counter from "../components/Counter";
import SkillMap from "../components/SkillMap";
import EmailButtons from "../components/EmailButtons";
import Spot from "../components/Spot";
import Recommendation from "../components/Recommendation";
import Reveal from "../components/Reveal";
import HomeSnap from "../components/HomeSnap";
import SlideDots from "../components/SlideDots";
import ProjectDrawer from "../components/ProjectDrawer";
import ProjectFeature from "../components/ProjectFeature";
import ProjectSpread from "../components/ProjectSpread";
import ProjectIndex from "../components/ProjectIndex";
import HornTuner from "../components/HornTuner";
import TimelineItem from "../components/TimelineItem";
import { education, experience, leadership, publications, recommendation, leadershipQuote } from "../lib/site";
import { previews } from "../lib/previews";
import { projectsIndex, heroStats, roles } from "../lib/projectsIndex";

const project = (num) => projectsIndex.find((p) => p.num === num);

const slides = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "experience-2", label: "More experience" },
  { id: "projects", label: "All projects" },
  { id: "project-01", label: "Ultrasonic horn" },
  { id: "tune", label: "Tune the horn" },
  { id: "project-02", label: "Seawater and voids" },
  { id: "project-05", label: "Hinge and satellite panel" },
  { id: "project-06", label: "IRIS surgical light", field: true },
  { id: "project-08", label: "Engine plant and alloys" },
  { id: "project-09", label: "I-beam and billboard" },
  { id: "skills", label: "Skills" },
  { id: "publications", label: "Publications" },
  { id: "contact", label: "Contact" },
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

      {/* ---------- 2. about ---------- */}
      <section className="slide" id="about">
        <div className="wrap">
          <Reveal className="about-grid">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="section-title">
                Building, testing, and <span className="grad">understanding</span> things.
              </h2>
              <p className="lead">
                Howdy! I&apos;m a Mechanical Engineering student at Texas A&amp;M University, interested in
                manufacturing optimization and material analysis. Through curiosity, hard work, and teamwork, I
                believe anything is possible. I&apos;m eager to learn and contribute in these areas.
              </p>
              <Spot className="edu">
                <div className="card-body">
                  <p className="date">{education.date}</p>
                  <h3>{education.degree}</h3>
                  <p className="org">{education.school}</p>
                  <p className="gpa">
                    GPA <b>{education.gpa}</b>
                  </p>
                </div>
              </Spot>
            </div>
            <div className="stat-grid">
              {heroStats.map((s) => (
                <div key={s.label} className="stat-card">
                  <p className="val grad">
                    <Counter {...s} />
                  </p>
                  <p className="lab">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- 3-4. experience ---------- */}
      <section className="slide" id="experience">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Experience</p>
            <h2 className="section-title">Where I&apos;ve worked</h2>
          </Reveal>
          <Reveal className="exp-grid">
            <TimelineItem {...experience[0]} />
            <TimelineItem {...experience[1]} />
          </Reveal>
        </div>
      </section>

      <section className="slide" id="experience-2">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Experience &amp; leadership</p>
            <h2 className="section-title">Industry and Corps</h2>
          </Reveal>
          <Reveal className="exp-grid">
            <TimelineItem {...experience[2]} />
            <TimelineItem {...leadership} />
          </Reveal>
          <Recommendation data={leadershipQuote} tone="#ffdb3d" />
        </div>
      </section>

      {/* ---------- selected work ---------- */}
      <section className="slide ed work-index" id="projects">
        <div className="wrap ed-page">
          <h2>Projects</h2>
          <ProjectIndex projects={projectsIndex} />
        </div>
      </section>

      <ProjectFeature p={project("01")} />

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

      <ProjectSpread major={project("02")} minor={project("03")} />
      <ProjectSpread major={project("05")} minor={project("04")} flip />
      <ProjectFeature p={project("06")} field />
      <ProjectSpread major={project("08")} minor={project("07")} />
      <ProjectSpread major={project("09")} minor={project("10")} flip />
      <ProjectDrawer projects={previews} />

      {/* ---------- skills ---------- */}
      <section className="slide" id="skills">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Skills</p>
            <h2 className="section-title">Skills, and where I used them</h2>
          </Reveal>
          <SkillMap />
        </div>
      </section>

      {/* ---------- publications ---------- */}
      <section className="slide" id="publications">
        <div className="wrap" style={{ maxWidth: "980px" }}>
          <Reveal>
            <p className="eyebrow">Publications</p>
            <h2 className="section-title">Research in progress</h2>
          </Reveal>
          <Reveal className="pub-list">
            {publications.map((p) => (
              <Spot key={p.title}>
                <div className="card-body">
                  <span className="badge">Manuscript in progress</span>
                  <h3>{p.title}</h3>
                  <p className="org">{p.authors}</p>
                </div>
              </Spot>
            ))}
          </Reveal>
          <Recommendation data={recommendation} />
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section className="slide" id="contact">
        <div className="wrap">
          <Reveal className="cta">
            <p className="eyebrow" style={{ justifyContent: "center" }}>
              Contact
            </p>
            <h2>
              Let&apos;s <span className="grad">connect.</span>
            </h2>
            <p>
              Open to internships and research opportunities in manufacturing, materials, and design. Email is the
              fastest way to reach me.
            </p>
            <EmailButtons />
          </Reveal>
        </div>
      </section>
    </>
  );
}
