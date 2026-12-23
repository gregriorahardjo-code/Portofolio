import Link from "next/link";
import Reveal from "./Reveal";

export default function ProjectSlide({ p }) {
  return (
    <section className="slide project-slide" id={`project-${p.num}`}>
      <div className="wrap">
        <Reveal className="ps-grid">
          <Link href={p.href} className={`ps-cover ${p.cover ? "" : "blank"}`}>
            {p.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={p.cover} alt={p.title} />
            ) : (
              <span>{p.short}</span>
            )}
            <b className="ps-num">{p.num}</b>
          </Link>
          <div className="ps-info">
            <p className="eyebrow">
              {p.org} · {p.date}
            </p>
            <h2>{p.title}</h2>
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
