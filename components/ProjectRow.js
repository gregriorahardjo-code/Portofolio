import Link from "next/link";
import Spot from "./Spot";
import Reveal from "./Reveal";

export default function ProjectRow({ p }) {
  return (
    <Reveal>
      <Spot as={Link} href={p.href} className="proj">
        <div className={`cover ${p.cover ? "" : "blank"}`}>
          {p.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={p.cover} alt={p.title} loading="lazy" />
          ) : (
            <span>{p.short}</span>
          )}
        </div>
        <div className="info">
          <div className="index">
            <span>{p.num}</span>
            <em>
              {p.org} · {p.date}
            </em>
          </div>
          <h3>{p.title}</h3>
          <p>{p.blurb}</p>
          <div className="chips">
            {p.tags.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
          <div className="go">
            View case study <i>→</i>
          </div>
        </div>
      </Spot>
    </Reveal>
  );
}
