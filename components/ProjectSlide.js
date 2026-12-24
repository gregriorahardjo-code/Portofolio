import Link from "next/link";
import Reveal from "./Reveal";
import { tones } from "../lib/tones";
import Title from "./Title";
import LoopClip from "./LoopClip";

export default function ProjectSlide({ p }) {
  return (
    <section className="slide project-slide" id={`project-${p.num}`} style={{ "--tone": tones[p.num] }}>
      <span className="ghost-num" aria-hidden="true">
        {p.num}
      </span>
      <div className="wrap">
        <Reveal className="ps-grid">
          <Link href={p.href} className={`ps-cover ${p.cover ? "" : "blank"}`}>
            {p.cover ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="bg" src={p.clipPoster || p.cover} alt="" aria-hidden="true" loading="lazy" />
                {p.clip ? (
                  <LoopClip src={p.clip} poster={p.clipPoster} label={p.title} />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className="fg" src={p.cover} alt={p.title} loading="lazy" />
                )}
              </>
            ) : (
              <span>{p.short}</span>
            )}
          </Link>
          <div className="ps-info">
            <p className="eyebrow">
              {p.org} · {p.date}
            </p>
            <h2>
              <Title>{p.title}</Title>
            </h2>
            <p className="ps-blurb">{p.blurb}</p>
            <div className="chips">
              {p.tags.map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <Link href={p.href} className="btn primary" style={{ marginTop: "1.8rem", alignSelf: "flex-start" }}>
              View case study →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
