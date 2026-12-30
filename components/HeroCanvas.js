"use client";

import { useEffect, useRef } from "react";
import { BLEND, drawHorn, solveHorn } from "../lib/horn";

// A working drawing of the titanium horn from project 01: real lengths, real mode shape,
// one ink. The motion is exaggerated so the eye can see it.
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
    let running = false;
    let lean = 0;
    let target = 0;
    let font = "";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      font = getComputedStyle(canvas).fontFamily;
    };

    // one dimension line: ticks at both ends, label sitting in a gap
    const dimension = (x1, x2, y, label, color) => {
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 1;
      const mid = (x1 + x2) / 2;
      const half = ctx.measureText(label).width / 2 + 8;
      ctx.beginPath();
      ctx.moveTo(x1, y - 5);
      ctx.lineTo(x1, y + 5);
      ctx.moveTo(x2, y - 5);
      ctx.lineTo(x2, y + 5);
      ctx.moveTo(x1, y);
      ctx.lineTo(mid - half, y);
      ctx.moveTo(mid + half, y);
      ctx.lineTo(x2, y);
      ctx.stroke();
      ctx.fillText(label, mid, y + 4);
    };

    const paint = (t) => {
      ctx.clearRect(0, 0, w, h);
      lean += (target - lean) * 0.05;
      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue("--accent").trim();
      const text = css.getPropertyValue("--ink").trim();
      const scale = (w * 0.88) / sol.length;
      const unit = Math.min(h * 0.17, w * 0.075);
      const left = w / 2 - (sol.length * scale) / 2;
      const cy = h * 0.43;
      drawHorn(ctx, {
        cx: w / 2,
        cy,
        scale,
        unit,
        back: BACK,
        ratio: 2,
        sol,
        phase: t / 420,
        amp: Math.min(16, w * 0.02),
        spin: t / 6400 + lean,
        color: ink,
        alpha: 0.85,
      });
      ctx.font = `500 12px ${font}`;
      ctx.textAlign = "center";
      const y = Math.min(h - 12, cy + unit * 2 + 30);
      dimension(left, left + BACK * scale, y, "62.45 mm", text);
      dimension(left + (BACK + BLEND) * scale, left + sol.length * scale, y, "63.00 mm", text);
    };
    const loop = (t) => {
      paint(t);
      if (running) raf = requestAnimationFrame(loop);
    };
    const redraw = () => {
      resize();
      if (reduce) paint(0);
    };
    const onMove = (e) => {
      target = (e.clientX / window.innerWidth - 0.5) * 1.4;
    };
    // draw only while the hero is on screen and the tab is visible
    const check = () => {
      const on = !reduce && window.scrollY < window.innerHeight && !document.hidden;
      if (on === running) return;
      running = on;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(loop);
    };
    const size = new ResizeObserver(redraw);
    const theme = new MutationObserver(redraw);
    size.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    redraw();
    check();
    document.fonts?.ready.then(redraw);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", check, { passive: true });
    document.addEventListener("visibilitychange", check);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      size.disconnect();
      theme.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Moving line drawing of a titanium ultrasonic horn: a 62.45 mm wide end and a 63 mm narrow end"
    />
  );
}
