import Reveal from "../../components/Reveal";

export const metadata = { title: "Contact — Gregorio Rahardjo" };

export default function Contact() {
  return (
    <section className="detail">
      <div className="wrap">
        <Reveal className="cta">
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            reach out
          </p>
          <h2>
            Let&apos;s <span className="grad">connect.</span>
          </h2>
          <p>The easiest ways to reach me are email or LinkedIn.</p>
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
  );
}
