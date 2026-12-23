import PdfEmbed from "../../../components/PdfEmbed";
import BackLink from "../../../components/BackLink";
import StatRow from "../../../components/StatRow";
import Gallery from "../../../components/Gallery";
import VideoGallery from "../../../components/VideoGallery";
import Reveal from "../../../components/Reveal";
import { getCaseStudy } from "../../../lib/caseStudies";

const study = getCaseStudy("iris");

export default function Iris() {
  return (
    <section className="detail">
      <div className="wrap" style={{ maxWidth: "900px" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <BackLink />
        </div>
        <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.5rem" }}>
          {study.category}
        </Reveal>
        <Reveal as="h1" style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          {study.title}
        </Reveal>
        <Reveal as="p" className="muted" style={{ marginBottom: "2.5rem", maxWidth: "65ch", transitionDelay: "0.08s" }}>
          {study.purpose}
        </Reveal>

        <StatRow stats={study.stats} />

        <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.75rem" }}>
          demo
        </Reveal>
        <div style={{ marginBottom: "1rem" }}>
          <video
            controls
            width="100%"
            style={{
              border: "1px solid var(--line)",
              borderRadius: "var(--radius)",
              background: "#000",
            }}
          >
            <source src="/Updated%20demo.mp4" type="video/mp4" />
          </video>
        </div>
        <VideoGallery slug={study.slug} videos={study.videos} />

        <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.75rem" }}>
          gallery
        </Reveal>
        <Gallery slug={study.slug} images={study.gallery} />

        <PdfEmbed
          title="IRIS presentation — workshop slides"
          src="/Copy%20of%20IRIS%20Presentation%20Workshop%20Slides.pdf"
        />

        {study.learned && study.learned.length > 0 && (
          <div style={{ marginBottom: "1rem" }}>
            <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              what was learned
            </Reveal>
            <Reveal as="ul" style={{ paddingLeft: "1.2rem", color: "var(--muted)", lineHeight: 1.7 }}>
              {study.learned.map((l, i) => (
                <li key={i} style={{ marginBottom: "0.5rem" }}>
                  {l}
                </li>
              ))}
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}
