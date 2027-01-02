"use client";

import { useEffect, useRef, useState } from "react";
import Pic from "./Pic";

// Even picture grid. Click any picture to see it full screen (arrow keys / Esc work).
export default function Gallery({ slug, images }) {
  const [at, setAt] = useState(-1);
  const box = useRef(null);
  const n = images ? images.length : 0;

  useEffect(() => {
    const d = box.current;
    if (!d) return;
    if (at >= 0 && !d.open) d.showModal();
    if (at < 0 && d.open) d.close();
  }, [at]);

  if (!n) return null;
  const go = (step) => setAt((i) => (i + step + n) % n);
  const cur = at >= 0 ? images[at] : null;

  return (
    <>
      <div className={`gallery-grid even${n === 1 ? " single" : ""}`}>
        {images.map((img, i) => (
          <figure key={img.src}>
            <button type="button" className="shot" onClick={() => setAt(i)} aria-label={`Enlarge: ${img.caption}`}>
              <Pic className="fg" src={`/projects/${slug}/${img.src}`} alt={img.caption} />
            </button>
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={box}
        className="lightbox"
        aria-label="Enlarged picture"
        onClose={() => setAt(-1)}
        onClick={(e) => e.target === e.currentTarget && setAt(-1)}
        onKeyDown={(e) => {
          if (n > 1 && e.key === "ArrowRight") go(1);
          if (n > 1 && e.key === "ArrowLeft") go(-1);
        }}
      >
        {cur && (
          <>
            <Pic key={cur.src} src={`/projects/${slug}/${cur.src}`} alt={cur.caption} loading="eager" />
            <div className="lb-bar">
              {n > 1 && <button type="button" onClick={() => go(-1)} aria-label="Previous picture">←</button>}
              <span>{cur.caption}</span>
              {n > 1 && <button type="button" onClick={() => go(1)} aria-label="Next picture">→</button>}
              <button type="button" onClick={() => setAt(-1)} aria-label="Close">✕</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
