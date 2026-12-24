import Title from "../../../components/Title";
import { tones } from "../../../lib/tones";
import HornTuner from "../../../components/HornTuner";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies, getCaseStudy } from "../../../lib/caseStudies";
import BackLink from "../../../components/BackLink";
import StatRow from "../../../components/StatRow";
import CaseSections from "../../../components/CaseSections";
import PdfEmbed from "../../../components/PdfEmbed";
import Reveal from "../../../components/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const s = getCaseStudy(params.slug);
  return { title: s ? s.title : "Project", description: s ? s.tagline : undefined };
}

export default function CaseStudyPage({ params }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();
  const i = caseStudies.indexOf(study);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const prev = caseStudies[(i - 1 + caseStudies.length) % caseStudies.length];

  return (
    <section className="detail toned" style={{ "--tone": tones[study.num] }}>
      <div className="wrap" style={{ maxWidth: "980px" }}>
        <div style={{ marginBottom: "1.5rem" }}>
          <BackLink />
        </div>
        <Reveal>
          <p className="eyebrow">
            Project {study.num} · {study.category}
          </p>
          <h1>
            <Title>{study.title}</Title>
          </h1>
          <p className="tagline">{study.tagline}</p>
        </Reveal>

        <Reveal className="in-short">
          <b>In short</b>
          <p>{study.inShort}</p>
        </Reveal>

        <StatRow stats={study.stats} />

        {study.mainVideo && (
          <Reveal className="case-section">
            <h2>Demo</h2>
            <video controls preload="none" playsInline poster="/previews/iris-demo.jpg" className="main-video">
              <source src={study.mainVideo.src} type="video/mp4" />
            </video>
          </Reveal>
        )}

        <CaseSections slug={study.slug} sections={study.sections} />

        {study.slug === "ultrasonic-horn" && (
          <Reveal className="case-section">
            <h2>Try tuning one</h2>
            <HornTuner />
          </Reveal>
        )}

        {study.pdfs &&
          study.pdfs.map((f) => (
            <Reveal key={f.src} className="case-section">
              <PdfEmbed title={f.title} src={f.src} preview={f.preview} />
            </Reveal>
          ))}

        {study.learned && study.learned.length > 0 && (
          <Reveal className="case-section learned">
            <h2>What I took away</h2>
            <ul className="case-list">
              {study.learned.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </Reveal>
        )}

        <div className="next-prev">
          <Link href={`/projects/${prev.slug}`}>← {prev.title}</Link>
          <Link href={`/projects/${next.slug}`}>{next.title} →</Link>
        </div>
      </div>
    </section>
  );
}
