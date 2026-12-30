"use client";

import { useEffect, useState } from "react";

// Typewriter: types a line letter by letter, pauses, backspaces it, then types the next.
export default function TextRotator({ items }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0); // characters showing
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(items[i].length);
      return;
    }
    const full = items[i];
    let delay = deleting ? 28 : 65;
    if (!deleting && n === full.length) delay = 1700; // hold the finished line
    if (deleting && n === 0) delay = 350;
    const id = setTimeout(() => {
      if (!deleting && n < full.length) setN(n + 1);
      else if (!deleting) setDeleting(true);
      else if (n > 0) setN(n - 1);
      else {
        setDeleting(false);
        setI((i + 1) % items.length);
      }
    }, delay);
    return () => clearTimeout(id);
  }, [n, deleting, i, items]);

  return (
    <p className="typed">
      <span className="sr-only">{items.join(", ")}</span>
      <span aria-hidden="true">
        {items[i].slice(0, n)}
        <i />
      </span>
    </p>
  );
}
