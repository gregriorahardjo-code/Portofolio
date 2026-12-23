"use client";

import { useEffect, useState } from "react";

const IMAGES = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `/hero-${n}.jpg`);

// HUD-style photo frame that cycles through the photos every 3 seconds.
export default function HeroPhoto() {
  const [index, setIndex] = useState(0);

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
          <img className="bg" src={src} alt="" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="fg" src={src} alt="Gregorio Rahardjo" />
        </div>
      ))}
      <div className="scan" />
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
      <div className="readout">
        <span>
          <b>●</b> img_{String(index + 1).padStart(2, "0")}/{String(IMAGES.length).padStart(2, "0")}
        </span>
        <span>College Station, TX</span>
      </div>
    </div>
  );
}
