"use client";

import { useEffect } from "react";

// Stacked-card scrolling: each slide sticks to the top while the next one
// slides up over it, and the covered slide shrinks and dims as it is thrown back.
export default function HomeSnap() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("stack");
    const slides = [...document.querySelectorAll(".slide")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const layout = () => {
      const vh = window.innerHeight;
      slides.forEach((el) => {
        el.style.top = "0px";
        // taller than the screen: stick when its bottom edge reaches the bottom
        const h = el.offsetHeight;
        el.style.top = h > vh ? `${vh - h}px` : "0px";
      });
      update();
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      slides.forEach((el, i) => {
        const next = slides[i + 1];
        const inner = el.firstElementChild;
        if (!next || !inner || reduce) return;
        const top = next.getBoundingClientRect().top;
        // progress 0 -> 1 as the next card travels from the bottom edge to the top
        const p = Math.min(1, Math.max(0, 1 - top / vh));
        el.style.setProperty("--p", p.toFixed(3));
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    const t = setTimeout(layout, 600);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      root.classList.remove("stack");
      slides.forEach((el) => {
        el.style.top = "";
        el.style.removeProperty("--p");
      });
    };
  }, []);
  return null;
}
