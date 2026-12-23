"use client";

import { useEffect } from "react";

// Turns on full-screen "slide" scrolling for the home page only.
export default function HomeSnap() {
  useEffect(() => {
    document.documentElement.classList.add("snap");
    return () => document.documentElement.classList.remove("snap");
  }, []);
  return null;
}
