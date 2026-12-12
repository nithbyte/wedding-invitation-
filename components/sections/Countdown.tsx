"use client";

import { useEffect, useState } from "react";
import Reveal from "../Reveal";
import { wedding } from "@/data/wedding";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { v: Math.floor(s / 86400), l: "Days" },
    { v: Math.floor((s % 86400) / 3600), l: "Hours" },
    { v: Math.floor((s % 3600) / 60), l: "Minutes" },
    { v: s % 60, l: "Seconds" },
  ];
}

export default function Countdown() {
  const target = new Date(wedding.dateISO).getTime();
  const [now, setNow] = useState<number | null>(null); // null until mounted → no hydration mismatch

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const items = parts(now === null ? 0 : target - now);
  return (
    <section className="countdown">
      <Reveal><h2 className="script title">Counting down</h2></Reveal>
      <div className="cd-grid">
        {items.map((it, i) => (
          <Reveal key={it.l} delay={i * 100} variant="up">
            <div className="cd-cell">
              <span className="cd-num">{now === null ? "--" : String(it.v).padStart(2, "0")}</span>
              <span className="cd-lbl">{it.l}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
