"use client";

import { useEffect, useRef } from "react";
import { drawHorn, solveHorn } from "../lib/horn";

// The titanium horn from project 01, vibrating in its real mode shape (motion exaggerated).
const BACK = 62.45;
const TIP = 63;

export default function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sol = solveHorn(BACK, TIP, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    let lean = 0;
    let target = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const paint = (t) => {
      ctx.clearRect(0, 0, w, h);
      lean += (target - lean) * 0.05;
      const small = w < 860;
      const bright = document.documentElement.dataset.theme !== "dark";
      const len = small ? w * 1.25 : w * 0.76;
      drawHorn(ctx, {
        cx: small ? w * 0.42 : w * 0.185,
        cy: small ? h * 0.3 : h * 0.62,
        scale: len / sol.length,
        unit: small ? 46 : Math.min(h * 0.17, w * 0.085),
        back: BACK,
        ratio: 2,
        sol,
        phase: t / 420,
        amp: small ? 14 : 26,
        spin: t / 5200 + lean,
        tilt: -0.2,
        alpha: bright ? (small ? 0.5 : 0.95) : small ? 0.26 : 0.46,
        shade: bright ? 0.9 : 1,
      });
    };
    const loop = (t) => {
      paint(t);
      if (running) raf = requestAnimationFrame(loop);
    };
    const onResize = () => {
      resize();
      if (reduce) paint(0);
    };
    const onMove = (e) => {
      target = (e.clientX / window.innerWidth - 0.5) * 1.4;
    };
    resize();
    if (reduce) paint(0);
    else raf = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onMove, { passive: true });

    // stop drawing once the hero is covered or the tab is hidden
    const check = () => {
      const on = !reduce && window.scrollY < h && !document.hidden;
      if (on && !running) {
        running = true;
        raf = requestAnimationFrame(loop);
      } else if (!on && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    };
    window.addEventListener("scroll", check, { passive: true });
    document.addEventListener("visibilitychange", check);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
