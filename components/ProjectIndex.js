"use client";

import { useRef, useState } from "react";
import ProjectLink from "./ProjectLink";

const KINDS = ["All", "Design", "Simulation", "Testing", "Manufacturing", "Code"];

// Every project as a line of type. The picture follows the cursor; a click opens the drawer.
export default function ProjectIndex({ projects }) {
  const [kind, setKind] = useState("All");
  const [at, setAt] = useState(-1);
  const print = useRef(null);
  const fits = (p) => kind === "All" || p.kinds.includes(kind);

  const follow = (e) => {
    const el = print.current;
    if (!el || e.pointerType !== "mouse") return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    // stay beside the cursor, and flip side or lift up before touching an edge
    const x = e.clientX + 28 + w > window.innerWidth - 16 ? e.clientX - w - 28 : e.clientX + 28;
    const y = Math.min(window.innerHeight - h - 16, Math.max(76, e.clientY - h / 2));
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <div className="ledger" onPointerMove={follow} onPointerLeave={() => setAt(-1)}>
      <div className="ledger-filter meta" role="group" aria-label="Filter projects">
        {KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
            {k}
          </button>
        ))}
      </div>
      <ul>
        {projects.map((p, i) => (
          <li key={p.num} className={fits(p) ? "" : "dim"}>
            <ProjectLink p={p} onPointerEnter={(e) => e.pointerType === "mouse" && setAt(i)}>
              <span className="meta">{p.num}</span>
              <span className="t">{p.title}</span>
              <span className="meta o">{p.org}</span>
              <span className="r">{p.result}</span>
            </ProjectLink>
          </li>
        ))}
      </ul>
      <div className={`ledger-print${at >= 0 ? " on" : ""}`} ref={print} aria-hidden="true">
        {projects.map((p, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.num} className={at === i ? "on" : ""} src={p.cover} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}
