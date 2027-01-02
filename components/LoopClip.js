"use client";

import { useEffect, useRef } from "react";

// Short silent clip that only loads and plays while it is on screen.
export default function LoopClip({ src, poster, label, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} className={`shot-clip ${className}`} src={src} poster={poster} muted loop playsInline preload="none" aria-label={label} />;
}
