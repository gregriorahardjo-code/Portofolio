"use client";

import { useEffect, useState } from "react";

// Right-edge slide indicator. Click a dot to jump to that slide.
export default function SlideDots({ slides }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    // Slides are sticky and stack on top of each other, so intersection never changes
    // when scrolling back up. Work out the active slide from the scroll position instead.
    const compute = () => {
      const els = slides.map((s) => document.getElementById(s.id)).filter(Boolean);
      let acc = 0;
      let best = 0;
      let bestDist = Infinity;
      els.forEach((el, i) => {
        const d = Math.abs(window.scrollY - acc);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
        acc += el.offsetHeight; // cumulative: sticky offsetTop is unreliable
      });
      setActive(best);
    };
    compute();
    window.addEventListener("scroll", compute, { passive: true });
    window.addEventListener("resize", compute);
    return () => {
      window.removeEventListener("scroll", compute);
      window.removeEventListener("resize", compute);
    };
  }, [slides]);

  return (
    <nav className={`slide-dots${slides[active]?.field ? " on-field" : ""}`} aria-label="Slides">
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
