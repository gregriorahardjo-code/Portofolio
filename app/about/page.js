import Reveal from "../../components/Reveal";
import Spot from "../../components/Spot";

export const metadata = { title: "About — Gregorio Rahardjo" };

export default function About() {
  return (
    <section className="detail">
      <div className="wrap" style={{ maxWidth: "860px" }}>
        <Reveal>
          <p className="eyebrow">background</p>
          <h1 className="section-title">
            About <span className="grad">me</span>
          </h1>
        </Reveal>
        <Reveal>
          <Spot>
            <div className="card-body" style={{ padding: "2.2rem" }}>
              <p style={{ fontSize: "1.15rem", lineHeight: 1.8, margin: 0, color: "var(--ink)" }}>
                Howdy! I am a Mechanical Engineer Student at Texas A&amp;M University. I am super interested in
                manufacturing optimization and material analysis. Through curiosity, hard work, and teamwork, I
                believe anything is possible. Feel free to reach out to me, as I am eager to learn and contribute in
                these areas!
              </p>
            </div>
          </Spot>
        </Reveal>
        <Reveal style={{ marginTop: "2rem", display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <a href="mailto:rahardjo_1207@tamu.edu" className="btn primary">
            Email me
          </a>
          <a href="/projects" className="btn">
            See my projects →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
