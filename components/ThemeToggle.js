"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");
  useEffect(() => setTheme(document.documentElement.dataset.theme || "light"), []);
  const next = theme === "light" ? "dark" : "light";
  const flip = () => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button type="button" className="theme-toggle" onClick={flip} aria-label={next === "dark" ? "Dark colors" : "Bright colors"}>
      <i aria-hidden="true" />
      <span>{next === "dark" ? "Dark" : "Bright"}</span>
    </button>
  );
}
