"use client";

import { useEffect, useState } from "react";

const COUNT = 9;
const src = (i) => `/hero-${i + 1}.jpg`;
const two = (n) => String(n).padStart(2, "0");

// Prints on a table: each photo keeps its own shape. Changes every 3 seconds, pauses on
// hover, and a click goes to the next one.
export default function HeroPhoto() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const next = () => setIndex((i) => (i + 1) % COUNT);

  useEffect(() => {
    // fetch only the next photo, just before it is needed
    new Image().src = src((index + 1) % COUNT);
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(next, 3000);
    return () => clearTimeout(id);
  }, [index, held]);

  return (
    <div className="prints" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)}>
      <button type="button" onClick={next} aria-label={`Photo ${index + 1} of ${COUNT}. Show the next one`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={index} src={src(index)} alt="Gregorio Rahardjo" />
      </button>
      <p className="meta" aria-hidden="true">
        {two(index + 1)} / {two(COUNT)}
      </p>
    </div>
  );
}
