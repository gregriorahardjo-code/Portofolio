import HeroCanvas from "../components/HeroCanvas";
import HeroPhoto from "../components/HeroPhoto";
import TextRotator from "../components/TextRotator";
import Counter from "../components/Counter";
import Marquee from "../components/Marquee";
import Spot from "../components/Spot";
import Reveal from "../components/Reveal";
import ProjectRow from "../components/ProjectRow";
import TimelineItem from "../components/TimelineItem";
import { technicalSkills, manufacturingSkills, clubs, experience, leadership } from "../lib/site";
import { projectsIndex, heroStats, roles } from "../lib/projectsIndex";

const featured = projectsIndex.slice(0, 6);

export default function Home() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <header className="hero">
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
                <a href="/#projects" className="btn primary">
                  View projects →
                </a>
                <a href="/#contact" className="btn">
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

      <Marquee items={[...technicalSkills, ...manufacturingSkills]} />

      {/* ---------- stats ---------- */}
      <section className="tight">
        <div className="wrap">
          <Reveal className="stat-strip">
            {heroStats.map((s) => (
              <div key={s.label}>
                <div className="num grad">
                  <Counter {...s} />
                </div>
                <div className="lbl">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- experience ---------- */}
      <section id="experience">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">01 / experience</p>
            <h2 className="section-title">Where I&apos;ve worked</h2>
          </Reveal>
          <div className="timeline">
            {experience.map((e) => (
              <TimelineItem key={e.role + e.org} {...e} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- projects ---------- */}
      <section id="projects">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">02 / projects</p>
            <h2 className="section-title">Selected work</h2>
          </Reveal>
          <div className="proj-list">
            {featured.map((p) => (
              <ProjectRow key={p.num} p={p} />
            ))}
          </div>
          <Reveal style={{ marginTop: "2.5rem", textAlign: "center" }}>
            <a href="/projects" className="btn">
              View all {projectsIndex.length} projects →
            </a>
          </Reveal>
        </div>
      </section>

      {/* ---------- skills ---------- */}
      <section id="skills">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">03 / skills</p>
            <h2 className="section-title">Tools &amp; methods</h2>
          </Reveal>
          <Reveal stagger className="skills-grid">
            {[
              { title: "Technical", items: technicalSkills },
              { title: "Manufacturing", items: manufacturingSkills },
              { title: "Involvement", items: clubs },
            ].map((g) => (
              <Spot key={g.title}>
                <div className="card-body">
                  <h3>{g.title}</h3>
                  <div className="chips">
                    {g.items.map((s) => (
                      <span className="chip" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </Spot>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- leadership ---------- */}
      <section className="tight">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow">04 / leadership</p>
            <h2 className="section-title">Leadership &amp; involvement</h2>
          </Reveal>
          <div className="timeline">
            {leadership.map((l) => (
              <TimelineItem key={l.role} {...l} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- contact ---------- */}
      <section id="contact">
        <div className="wrap">
          <Reveal className="cta">
            <p className="eyebrow" style={{ justifyContent: "center" }}>
              05 / contact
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
