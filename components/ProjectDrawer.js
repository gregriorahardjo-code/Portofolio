"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Shot from "./Shot";
import Title from "./Title";

export default function ProjectDrawer({ projects }) {
  const [at, setAt] = useState(-1);
  const box = useRef(null);
  const panel = useRef(null);
  const p = projects[at];

  useEffect(() => {
    const onOpen = (e) => {
      setAt(projects.findIndex((x) => x.num === e.detail));
      const d = box.current;
      if (d && !d.open) d.showModal();
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, [projects]);

  useEffect(() => {
    panel.current?.scrollTo(0, 0);
  }, [at]);

  const close = () => {
    const d = box.current;
    if (!d?.open) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("leaving");
    setTimeout(() => {
      d.classList.remove("leaving");
      d.close();
    }, 220);
  };
  const step = (by) => setAt((i) => (i + by + projects.length) % projects.length);

  return (
    <dialog
      ref={box}
      className="drawer"
      aria-label={p ? `${p.title} preview` : "Project preview"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <div className="drawer-panel" ref={panel}>
        <div className="drawer-bar meta">
          <span>
            {p?.num} / {projects.length}
          </span>
          <button type="button" onClick={() => step(-1)}>
            Previous
          </button>
          <button type="button" onClick={() => step(1)}>
            Next
          </button>
          <button type="button" onClick={close}>
            Close
          </button>
        </div>
        {p && (
          <article key={p.num}>
            <p className="meta">
              {p.org}, {p.date}
            </p>
            <h2>
              <Title>{p.title}</Title>
            </h2>
            <div className="drawer-shot">
              <Shot p={p} />
            </div>
            <p className="drawer-lead">{p.inShort}</p>
            {p.stats.length > 0 && (
              <dl>
                {p.stats.map((s) => (
                  <div key={s.label}>
                    <dt>{s.value}</dt>
                    <dd>
                      <b>{s.label}</b>
                      {s.note}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
            <p className="meta">{p.tags.join(", ")}</p>
            <Link href={p.href} className="btn primary">
              Read the full story
            </Link>
          </article>
        )}
      </div>
    </dialog>
  );
}
