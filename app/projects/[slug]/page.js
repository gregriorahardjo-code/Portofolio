import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "../../../lib/caseStudies";
import BackLink from "../../../components/BackLink";
import StatRow from "../../../components/StatRow";
import Gallery from "../../../components/Gallery";
import VideoGallery from "../../../components/VideoGallery";
import Reveal from "../../../components/Reveal";

// "iris" has its own static route (app/projects/iris/page.js) which also
// embeds the uploaded workshop-slides PDF and demo video, so it's excluded
// here — the static route always takes precedence anyway.
export function generateStaticParams() {
  return caseStudies.filter((c) => c.slug !== "iris").map((c) => ({ slug: c.slug }));
}

export default function CaseStudyPage({ params }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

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

        {study.videos && study.videos.length > 0 && (
          <>
            <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              demo
            </Reveal>
            <VideoGallery slug={study.slug} videos={study.videos} />
          </>
        )}

        {study.gallery && study.gallery.length > 0 && (
          <>
            <Reveal as="p" className="eyebrow" style={{ marginBottom: "0.75rem" }}>
              gallery
            </Reveal>
            <Gallery slug={study.slug} images={study.gallery} />
          </>
        )}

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
