import HeroCanvas from "../components/HeroCanvas";
import HeroPhoto from "../components/HeroPhoto";
import TextRotator from "../components/TextRotator";
import Counter from "../components/Counter";
import Marquee from "../components/Marquee";
import Spot from "../components/Spot";
import Reveal from "../components/Reveal";
import HomeSnap from "../components/HomeSnap";
import SlideDots from "../components/SlideDots";
import ProjectSlide from "../components/ProjectSlide";
import ProjectIndex from "../components/ProjectIndex";
import HornTuner from "../components/HornTuner";
import TimelineItem from "../components/TimelineItem";
import { software, labFab, ansysTypes, clubs, education, experience, leadership, publications } from "../lib/site";
import { projectsIndex, heroStats, roles } from "../lib/projectsIndex";

const mainProjects = projectsIndex.slice(0, 10);

const slides = [
  { id: "top", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "experience-2", label: "More experience" },
  { id: "projects", label: "All projects" },
  { id: "project-01", label: mainProjects[0].title },
  { id: "tune", label: "Tune the horn" },
  ...mainProjects.slice(1).map((p) => ({ id: `project-${p.num}`, label: p.title })),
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
        <HeroCanvas />
        <div className="wrap">
          <div className="hero-grid">
            <div>
              <div className="status-pill">
                <span className="dot" /> U.S. CITIZEN · TEXAS A&amp;M UNIVERSITY
              </div>
              <h1>
                Gregorio
                <br />
                <span className="grad">Rahardjo</span>
              </h1>
              <TextRotator items={roles} />
              <div className="hero-actions">
                <a href="#projects" className="btn primary">
                  View projects →
                </a>
                <a href="#contact" className="btn">
                  Let&apos;s connect
                </a>
              </div>
            </div>
            <HeroPhoto />
          </div>
        </div>
        <div className="scroll-hint">
          Scroll
          <span />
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
        </div>
      </section>

      {/* ---------- projects ---------- */}
      <section className="slide" id="projects">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Projects</p>
            <h2 className="section-title">All projects at a glance</h2>
          </Reveal>
          <ProjectIndex projects={projectsIndex} />
        </div>
      </section>

      <ProjectSlide p={mainProjects[0]} />

      <section className="slide" id="tune">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Try it</p>
            <h2 className="section-title">Tune the horn to 20,000 Hz</h2>
            <p className="lead">
              The test machine shakes 20,000 times a second. The horn only passes that on if it naturally rings at the
              same speed.
            </p>
          </Reveal>
          <HornTuner />
        </div>
      </section>

      {mainProjects.slice(1).map((p) => (
        <ProjectSlide key={p.num} p={p} />
      ))}

      {/* ---------- skills ---------- */}
      <section className="slide" id="skills">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">Skills</p>
            <h2 className="section-title">Tools &amp; methods</h2>
          </Reveal>
          <Marquee items={[...software, ...labFab]} />
          <Reveal className="skills-grid">
            <Spot>
              <div className="card-body">
                <h3>Software</h3>
                <div className="chips">
                  {software.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <p className="sub">ANSYS analyses</p>
                <div className="chips">
                  {ansysTypes.map((s) => (
                    <span className="chip alt" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Spot>
            <Spot>
              <div className="card-body">
                <h3>Lab &amp; fabrication</h3>
                <div className="chips">
                  {labFab.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Spot>
            <Spot>
              <div className="card-body">
                <h3>Clubs</h3>
                <div className="chips">
                  {clubs.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Spot>
          </Reveal>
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
            <div className="actions">
              <a href="mailto:rahardjo_1207@tamu.edu" className="btn primary">
                rahardjo_1207@tamu.edu
              </a>
              <a href="https://www.linkedin.com/in/gregorio-rahardjo" className="btn" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
