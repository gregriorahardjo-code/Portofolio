import Link from "next/link";
import PdfEmbed from "../../../components/PdfEmbed";
import BackLink from "../../../components/BackLink";
import Reveal from "../../../components/Reveal";

export const metadata = {
  title: "Research Internship 2026",
  description: "Poster and symposium slides from a summer of ultrasonic fatigue and high-entropy alloy research.",
};

export default function ResearchInternship2026() {
  return (
    <section className="detail toned" style={{ "--tone": "#3fd6ee" }}>
      <div className="wrap" style={{ maxWidth: "980px" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <BackLink />
        </div>
        <Reveal>
          <p className="eyebrow">Project 12 · National Laboratories · Summer 2026</p>
          <h1>Research Internship 2026</h1>
          <p className="tagline">The poster and slides I presented at the UT-ORII SMaRT Symposium.</p>
        </Reveal>
        <Reveal className="in-short">
          <b>In short</b>
          <p>
            The summer had two halves: designing horns that shake metal samples 20,000 times a second, and observing
            how hydrogen changes a metal alloy as it is heated. Each one has its own page with the full story.
          </p>
        </Reveal>
        <div className="next-prev" style={{ marginBottom: "3rem" }}>
          <Link href="/projects/ultrasonic-horn">Ultrasonic horn design →</Link>
          <Link href="/projects/hea-sintering">Watching alloys form →</Link>
        </div>
        <PdfEmbed title="Research poster" src="/Poster%202026.pdf" preview="/previews/poster-2026.jpg" />
        <PdfEmbed title="Symposium slides" src="/Summer%202026.pdf" preview="/previews/summer-2026.jpg" />
      </div>
    </section>
  );
}
