"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { drawHorn, solveHorn } from "../lib/horn";

const TARGET = 20000;
const START = { back: 70, tip: 74, ratio: 1.6 };
const BEST = { back: 61.3, tip: 61.9, ratio: 2 };

export default function HornTuner() {
  const [v, setV] = useState(START);
  const sol = useMemo(() => solveHorn(v.back, v.tip, v.ratio), [v]);
  const off = Math.round((sol.freq - TARGET) / 10) * 10;
  const tuned = Math.abs(sol.freq - TARGET) <= 100;
  const live = useRef({ v, sol, off });
  live.current = { v, sol, off };
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let amp = 0;
    let on = false;
    const paint = (t) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const c = live.current;
      const css = getComputedStyle(document.documentElement);
      const accent = css.getPropertyValue("--accent").trim();
      const rest = css.getPropertyValue("--rest").trim();
      // illustrative: motion fades as the horn moves away from the machine's 20 kHz
      const want = (w * 0.045) / Math.sqrt(1 + (c.off / 350) ** 2);
      amp += (want - amp) * 0.08;
      drawHorn(ctx, {
        cx: w / 2,
        cy: h / 2,
        scale: (w * 0.8) / 175,
        unit: Math.min(h * 0.14, w * 0.075),
        back: c.v.back,
        ratio: c.v.ratio,
        sol: c.sol,
        phase: t / 170,
        amp: reduce ? 0 : amp,
        spin: reduce ? 0.4 : t / 4200,
        alpha: 1,
        color: (d) => `color-mix(in srgb, ${accent} ${Math.round(d * 100)}%, ${rest})`,
      });
      if (on) raf = requestAnimationFrame(paint);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (on) raf = requestAnimationFrame(paint);
    });
    io.observe(canvas);
    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const slider = (key, label, min, max, step, show) => (
    <label className="tuner-row">
      <span>
        {label} <b>{show(v[key])}</b>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={v[key]}
        onChange={(e) => setV({ ...v, [key]: Number(e.target.value) })}
      />
    </label>
  );

  return (
    <div className="tuner">
      <div className={`tuner-view${tuned ? " ok" : ""}`}>
        <canvas ref={ref} role="img" aria-label="Animated horn, darker where it moves more" />
        <div className="legend">
          <span>Still</span>
          <i />
          <span>Moves most</span>
        </div>
      </div>
      <div className="tuner-panel">
        <div className="tuner-read">
          <div>
            <p className="lab">Rings at</p>
            <p className="big">{(Math.round(sol.freq / 10) * 10).toLocaleString("en-US")} Hz</p>
          </div>
          <div>
            <p className="lab">Makes motion</p>
            <p className="big">{sol.gain.toFixed(2)}× bigger</p>
          </div>
        </div>
        <p className={`tuner-msg${tuned ? " ok" : ""}`} aria-live="polite">
          {tuned
            ? "Tuned. Now the motion reaches the sample."
            : off < 0
              ? `${Math.abs(off).toLocaleString("en-US")} Hz too low. Make it shorter.`
              : `${off.toLocaleString("en-US")} Hz too high. Make it longer.`}
        </p>
        {slider("back", "Wide end length", 45, 85, 0.1, (x) => `${x.toFixed(1)} mm`)}
        {slider("tip", "Narrow end length", 45, 85, 0.1, (x) => `${x.toFixed(1)} mm`)}
        {slider("ratio", "Wide-to-narrow diameter", 1, 3, 0.05, (x) => `${x.toFixed(2)} : 1`)}
        <div className="tuner-actions">
          <button type="button" className="btn primary" onClick={() => setV(BEST)}>
            Show a tuned horn
          </button>
          <button type="button" className="btn" onClick={() => setV(START)}>
            Reset
          </button>
        </div>
        <p className="tuner-note">
          Simplified titanium model without mounting holes, so lengths differ slightly from my final design. Motion is
          exaggerated.
        </p>
      </div>
    </div>
  );
}
