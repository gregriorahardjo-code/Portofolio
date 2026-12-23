"use client";

import { useEffect, useRef, useState } from "react";

const IMAGES = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/hero-${n}.jpg`);

// HUD-style photo frame that cycles through the photos every 3 seconds.
export default function HeroPhoto() {
  const [index, setIndex] = useState(0);
  const seen = useRef(new Set([0, 1]));
  // load each photo one step before it is shown, not all nine at once
  seen.current.add(index).add((index + 1) % IMAGES.length);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % IMAGES.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hud">
      {IMAGES.map((src, i) => (
        <div
          key={src}
          className="slideimg"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? "scale(1)" : "scale(1.04)",
          }}
        >
          {/* blurred fill so any photo shape fits without cropping the subject */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="bg" src={seen.current.has(i) ? src : undefined} alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fg" src={seen.current.has(i) ? src : undefined} alt={i === index ? "Gregorio Rahardjo" : ""} />
        </div>
      ))}
      <div className="scan" />
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
    </div>
  );
}
