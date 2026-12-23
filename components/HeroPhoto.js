"use client";

import { useEffect, useState } from "react";

const IMAGES = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg", "/hero-4.jpg"];

// HUD-style photo frame that cycles through the 4 photos every 3 seconds.
export default function HeroPhoto() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % IMAGES.length), 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hud">
      {IMAGES.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt="Gregorio Rahardjo"
          style={{
            opacity: i === index ? 1 : 0,
            transform: i === index ? "scale(1)" : "scale(1.06)",
            transition: "opacity 0.9s var(--ease), transform 1.6s var(--ease)",
          }}
        />
      ))}
      <div className="scan" />
      <span className="corner tl" />
      <span className="corner tr" />
      <span className="corner bl" />
      <span className="corner br" />
      <div className="readout">
        <span>
          <b>●</b> img_0{index + 1}/0{IMAGES.length}
        </span>
        <span>College Station, TX</span>
      </div>
    </div>
  );
}
