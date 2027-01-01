"use client";

import { useEffect, useState } from "react";

export function LocalTime({ title }: { title: string }) {
  const [value, setValue] = useState("--:--");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("cs-CZ", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Prague",
    });
    const tick = () => setValue(formatter.format(new Date()));
    const initial = requestAnimationFrame(tick);
    const interval = window.setInterval(tick, 5000);
    return () => {
      cancelAnimationFrame(initial);
      window.clearInterval(interval);
    };
  }, []);
  return <time title={title}>{value}</time>;
}
