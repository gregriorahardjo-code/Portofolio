"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Shot from "./Shot";
import Title from "./Title";

const TABS = [
  { id: "plain", num: "01.", label: "Plain English" },
  { id: "spec", num: "02.", label: "Engineering Spec" },
];

function Plain({ p }) {
  const blocks = [
    ["The Problem", p.plain.problem],
    ["What I Built", p.plain.built],
    ["Why It Matters", p.plain.why],
  ];
  return (
    <>
      <div className="drawer-shot">
        <Shot p={p} />
      </div>
      <div className="plain">
        {blocks.map(([head, text]) => (
          <section key={head}>
            <h3>{head}</h3>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </>
  );
}

function Spec({ p }) {
  const s = p.spec;
  return (
    <div className="spec">
      <dl className="spec-head">
        <div>
          <dt>Project</dt>
          <dd>{p.num}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>{p.org}</dd>
        </div>
        <div>
          <dt>When</dt>
          <dd>{p.date}</dd>
        </div>
        <div>
          <dt>Tools</dt>
          <dd>{p.tags.join(", ")}</dd>
        </div>
      </dl>
      {s.note && <p className="spec-note">{s.note}</p>}
      <SpecTable title="Governing Principles / Criteria" rows={s.principles} />
      <SpecTable title="Key Calculations & Analysis" rows={s.analysis} />
      <SpecTable title="Engineering Trade-offs" rows={s.tradeoffs} prose />
    </div>
  );
}

function SpecTable({ title, rows, prose }) {
  return (
    <section>
      <h3>{title}</h3>
      <ul>
        {rows.map(([label, value, note]) => (
          <li key={label}>
            <span className="k">{label}</span>
            <span className={prose ? "v prose" : "v"}>
              {value}
              {note && <small>{note}</small>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectDrawer({ projects }) {
  const [at, setAt] = useState(-1);
  const [tab, setTab] = useState("plain");
  const box = useRef(null);
  const panel = useRef(null);
  const p = projects[at];

  useEffect(() => {
    const onOpen = (e) => {
      setAt(projects.findIndex((x) => x.num === e.detail));
      setTab("plain");
      const d = box.current;
      if (d && !d.open) d.showModal();
    };
    window.addEventListener("open-project", onOpen);
    return () => window.removeEventListener("open-project", onOpen);
  }, [projects]);

  useEffect(() => {
    panel.current?.scrollTo(0, 0);
  }, [at, tab]);

  const close = () => {
    const d = box.current;
    if (!d?.open || d.classList.contains("leaving")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return d.close();
    d.classList.add("leaving");
    setTimeout(() => {
      d.classList.remove("leaving");
      d.close();
    }, 220);
  };
  const step = (by) => setAt((i) => (i + by + projects.length) % projects.length);

  // arrow keys on the toggle switch tabs; anywhere else in the drawer they switch projects
  const onKeyDown = (e) => {
    const by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!by) return;
    if (e.target.getAttribute("role") === "tab") {
      const next = tab === "plain" ? "spec" : "plain";
      setTab(next);
      document.getElementById(`tab-${next}`)?.focus();
    } else step(by);
  };

  return (
    <dialog
      ref={box}
      className="drawer"
      aria-label={p ? p.title : "Project preview"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === e.currentTarget && close()}
      onKeyDown={onKeyDown}
    >
      <div className="drawer-panel" ref={panel}>
        {p && (
          <>
            <div className="drawer-top">
              <div className="drawer-bar meta">
                <span>
                  {p.num} / {projects.length}
                </span>
                <button type="button" onClick={() => step(-1)}>
                  Previous
                </button>
                <button type="button" onClick={() => step(1)}>
                  Next
                </button>
                <button type="button" className="x" onClick={close}>
                  Close
                </button>
              </div>
              <div className="toggle" role="tablist" aria-label="Level of detail" data-at={tab}>
                {TABS.map((t) => (
                  <button
                    key={t.id}
                    id={`tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={tab === t.id}
                    aria-controls="drawer-body"
                    tabIndex={tab === t.id ? 0 : -1}
                    onClick={() => setTab(t.id)}
                  >
                    <span>{t.num}</span> {t.label}
                  </button>
                ))}
              </div>
            </div>
            <h2>
              <Title>{p.title}</Title>
            </h2>
            <div key={`${p.num}-${tab}`} id="drawer-body" role="tabpanel" aria-labelledby={`tab-${tab}`} className={`drawer-body ${tab}`}>
              {tab === "plain" ? <Plain p={p} /> : <Spec p={p} />}
            </div>
            {p.resources && (
              <ul className="drawer-files">
                {p.resources.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} target="_blank" rel="noreferrer">
                      {r.label} <span className="meta">PDF</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link href={p.href} className="btn primary">
              Read the full story
            </Link>
          </>
        )}
      </div>
    </dialog>
  );
}
