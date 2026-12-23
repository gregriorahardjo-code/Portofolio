"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({ as: Tag = "div", stagger = false, className = "", children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const base = stagger ? "reveal-stagger" : "reveal";

  return (
    <Tag ref={ref} className={`${base} ${inView ? "in-view" : ""} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
