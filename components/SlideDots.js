"use client";

import { useEffect, useState } from "react";

// Right-edge slide indicator. Click a dot to jump to that slide.
export default function SlideDots({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = slides.map((s) => document.getElementById(s.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(els.indexOf(e.target));
        });
      },
      { threshold: 0.55 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [slides]);

  return (
    <nav className="slide-dots" aria-label="Slides">
      {slides.map((s, i) => (
        <button
          key={s.id}
          className={i === active ? "on" : ""}
          aria-label={s.label}
          title={s.label}
          onClick={() => window.dispatchEvent(new CustomEvent("goto-slide", { detail: s.id }))}
        >
          <span>{s.label}</span>
        </button>
      ))}
    </nav>
  );
}
