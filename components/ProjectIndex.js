"use client";

import Link from "next/link";
import { useState } from "react";
import { tones } from "../lib/tones";

const KINDS = ["All", "Design", "Simulation", "Testing", "Manufacturing", "Code"];

// Every project on one screen: number, name, headline result. Hover shows the picture.
export default function ProjectIndex({ projects }) {
  const [kind, setKind] = useState("All");
  const [at, setAt] = useState(0);
  const fits = (p) => kind === "All" || p.kinds.includes(kind);
  const pick = (k) => {
    setKind(k);
    const i = projects.findIndex((p) => k === "All" || p.kinds.includes(k));
    setAt(Math.max(0, i));
  };
  return (
    <div className="pindex">
      <div className="pi-filter" role="group" aria-label="Filter projects">
        {KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => pick(k)}>
            {k}
          </button>
        ))}
      </div>
      <div className="pi-body">
        <ul>
          {projects.map((p, i) => (
            <li key={p.num} style={{ "--tone": tones[p.num] }} className={`${fits(p) ? "" : "dim"}${at === i ? " on" : ""}`}>
              <Link href={p.href} onMouseEnter={() => setAt(i)} onFocus={() => setAt(i)}>
                <span className="n">{p.num}</span>
                <span className="t">{p.title}</span>
                <span className="r">{p.result}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="pi-view" aria-hidden="true">
          {projects.map((p, i) => (
            <div key={p.num} className={at === i ? "on" : ""}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="bg" src={p.cover} alt="" loading="lazy" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fg" src={p.cover} alt="" loading="lazy" />
            </div>
          ))}
          <p>{projects[at].org}</p>
        </div>
      </div>
    </div>
  );
}
