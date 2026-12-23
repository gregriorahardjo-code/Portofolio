import EmailButtons from "../../components/EmailButtons";
import Reveal from "../../components/Reveal";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="detail">
      <div className="wrap">
        <Reveal className="cta">
          <p className="eyebrow" style={{ justifyContent: "center" }}>
            reach out
          </p>
          <h1>
            Let&apos;s <span className="grad">connect.</span>
          </h1>
          <p>The easiest ways to reach me are email or LinkedIn.</p>
          <EmailButtons />
        </Reveal>
      </div>
    </section>
  );
}
