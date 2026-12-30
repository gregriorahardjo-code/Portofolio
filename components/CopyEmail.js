"use client";

import { useEffect, useRef, useState } from "react";

const LABEL = { idle: "Copy email", done: "Copied", failed: "Select the address to copy" };

export default function CopyEmail({ email }) {
  const [state, setState] = useState("idle");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("done");
    } catch {
      setState("failed");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 2500);
  };

  return (
    <button type="button" className={`btn copy ${state}`} onClick={copy} aria-live="polite">
      {LABEL[state]}
    </button>
  );
}
