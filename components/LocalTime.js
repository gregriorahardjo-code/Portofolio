"use client";

import { useEffect, useState } from "react";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/Chicago",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

// Time in College Station. Starts blank so the server and browser agree on the first paint.
export default function LocalTime() {
  const [now, setNow] = useState("--:--");
  useEffect(() => {
    const tick = () => setNow(clock.format(new Date()).replace(/^24/, "00"));
    tick();
    const id = setInterval(tick, 10000);
    return () => clearInterval(id);
  }, []);
  return <time suppressHydrationWarning>{now}</time>;
}
