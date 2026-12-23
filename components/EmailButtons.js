"use client";

import { useState } from "react";

const EMAIL = "rahardjo_1207@tamu.edu";

export default function EmailButtons() {
  const [note, setNote] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setNote("Copied");
    } catch {
      setNote("Press and hold the address to copy");
    }
    setTimeout(() => setNote("Copy email"), 2500);
  };
  return (
    <div className="actions">
      <a href={`mailto:${EMAIL}`} className="btn primary email">
        {EMAIL}
      </a>
      <button type="button" className="btn" onClick={copy} aria-live="polite">
        {note}
      </button>
      <a href="https://www.linkedin.com/in/gregorio-rahardjo" className="btn" target="_blank" rel="noreferrer">
        LinkedIn ↗
      </a>
    </div>
  );
}
