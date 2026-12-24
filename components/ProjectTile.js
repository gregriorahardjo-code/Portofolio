import Link from "next/link";
import Spot from "./Spot";
import { tones } from "../lib/tones";

export default function ProjectTile({ p }) {
  return (
    <Spot as={Link} href={p.href} className="tile" style={{ "--tone": tones[p.num] }}>
      <div className={`cover ${p.cover ? "" : "blank"}`}>
        {p.cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="bg" src={p.cover} alt="" aria-hidden="true" loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="fg" src={p.cover} alt={p.title} loading="lazy" />
          </>
        ) : (
          <span>{p.short}</span>
        )}
        <b>{p.num}</b>
      </div>
      <div className="body">
        <p className="meta">
          {p.org} · {p.date}
        </p>
        <h2>{p.title}</h2>
        <p>{p.blurb}</p>
      </div>
    </Spot>
  );
}
