"use client";

import { useEffect, useState } from "react";

export default function TextRotator({ items }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % items.length), 2800);
    return () => clearInterval(id);
  }, [items.length]);

  return (
    <div className="rotator" aria-live="polite">
      <span className="prompt">&gt;</span>
      <span className="word" key={i}>
        {items[i]}
      </span>
      <span className="caret" />
    </div>
  );
}
