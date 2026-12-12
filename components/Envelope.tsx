"use client";

import { useEffect, useRef, useState } from "react";
import { Bow, GoldVeins, WaxSeal } from "./Art";
import { wedding } from "@/data/wedding";

/**
 * Opening sequence (ms after tap):
 *   0     seal pops off
 *   450   flap folds open in 3D
 *   1650  envelope slides down → inner pocket with ribbon
 *   2900  ribbon unties
 *   4000  pocket fades away → invitation revealed (onOpened)
 *   4900  intro unmounts (onDone)
 */
const STEPS = [0, 450, 1650, 2900, 4000, 4900];

type Props = { onTap?: () => void; onOpened: () => void; onDone: () => void };

export default function Envelope({ onTap, onOpened, onDone }: Props) {
  const [phase, setPhase] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase > 0) return;
    onTap?.();
    STEPS.forEach((t, i) => {
      timers.current.push(
        window.setTimeout(() => {
          setPhase(i + 1);
          if (i === 4) onOpened();
          if (i === 5) onDone();
        }, t)
      );
    });
  };

  const cls = ["intro", phase >= 1 && "is-seal", phase >= 2 && "is-flap", phase >= 3 && "is-slide", phase >= 4 && "is-untie", phase >= 5 && "is-reveal"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={cls} onClick={open} role="button" aria-label="Open invitation" tabIndex={0}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && open()}>
      {/* Layer 1 — inner pocket with satin ribbon (revealed after the envelope slides away) */}
      <div className="pocket pearl pearl--light">
        <div className="pocket-frame" />
        <div className="band band-l" />
        <div className="band band-r" />
        <div className="bow"><Bow /></div>
      </div>

      {/* Layer 2 — the envelope */}
      <div className="env">
        <div className="env-body pearl">
          <GoldVeins />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="env-folds" aria-hidden>
            <path d="M0 100 L50 58 L100 100" />
          </svg>
        </div>
        <div className="flap-wrap">
          <div className="flap pearl pearl--deep" />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="flap-edge" aria-hidden>
            <polyline points="0,0 50,100 100,0" />
          </svg>
        </div>
        <div className="seal"><WaxSeal letters={wedding.monogram} /></div>
        <p className="tap-hint">Tap to open</p>
      </div>
    </div>
  );
}
