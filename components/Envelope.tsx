"use client";

import { useEffect, useRef, useState } from "react";
import { LinerPattern, WaxSealSplit } from "./EnvelopeArt";
import { wedding } from "@/data/wedding";

/**
 * Opening sequence (ms after tap):
 *   0     press-down & spring back
 *   150   wax seal cracks into two halves + crumbs + gold sparkle burst
 *   550   flap opens in 3D (rotateX 0 -> 180deg over 0.9s)
 *   1000  flap passes 90deg -> z-index moves behind the card
 *   1450  invitation card slides UP out of the envelope (-60%)
 *   2350  envelope slides DOWN and fades out
 *   2600  card FLIP-scales to fill the invitation column/viewport
 *   3600  hero text begins (onOpened), intro fades out
 *   4500  intro unmounts (onDone)
 */
type Props = {
  onTap?: () => void;
  onOpened: () => void;
  onDone: () => void;
};

const SPARKLES = [
  { x: "14%", y: "16%", s: 3, d: "0s", dur: "3.2s" },
  { x: "84%", y: "19%", s: 4, d: "0.7s", dur: "3.8s" },
  { x: "22%", y: "38%", s: 2.5, d: "1.4s", dur: "2.9s" },
  { x: "78%", y: "42%", s: 3.5, d: "0.4s", dur: "3.5s" },
  { x: "12%", y: "72%", s: 3, d: "1.1s", dur: "3.1s" },
  { x: "88%", y: "68%", s: 2.5, d: "1.8s", dur: "3.6s" },
  { x: "32%", y: "84%", s: 3.5, d: "0.9s", dur: "3.4s" },
  { x: "68%", y: "82%", s: 3, d: "1.6s", dur: "2.8s" },
] as const;

export default function Envelope({ onTap, onOpened, onDone }: Props) {
  const [phase, setPhase] = useState(0);
  const [flipStyle, setFlipStyle] = useState<React.CSSProperties | undefined>(
    undefined
  );

  const startedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const schedule = (ms: number, fn: () => void) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const open = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    onTap?.();

    // Optional soft paper-rustle sound if /public/sounds/open.mp3 exists
    try {
      const sfx = new Audio("/sounds/open.mp3");
      sfx.volume = 0.45;
      sfx.play().catch(() => {});
    } catch {
      // Ignore if Audio is unavailable
    }

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      setPhase(8);
      onOpened();
      schedule(400, onDone);
      return;
    }

    setPhase(1); // 0.00s: press-down
    schedule(150, () => setPhase(2)); // 0.15s: wax seal cracks
    schedule(550, () => setPhase(3)); // 0.55s: flap opens in 3D
    schedule(1000, () => setPhase(4)); // 1.00s: flap passes 90deg -> behind card
    schedule(1450, () => setPhase(5)); // 1.45s: card slides up
    schedule(2350, () => setPhase(6)); // 2.35s: envelope slides down & fades
    schedule(2600, () => {
      const cardEl = cardRef.current;
      if (cardEl) {
        const rect = cardEl.getBoundingClientRect();
        const targetW = Math.min(window.innerWidth, 480);
        const targetH = window.innerHeight;
        const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
        const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);
        const sx = targetW / (rect.width || targetW);
        const sy = targetH / (rect.height || targetH);

        setFlipStyle({
          transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`,
          borderRadius: "0px",
        });
      }
      setPhase(7); // 2.60s: card expands to viewport
    });
    schedule(3600, () => {
      setPhase(8); // 3.60s: fade out intro & trigger hero
      onOpened();
    });
    schedule(4500, () => {
      onDone(); // 4.50s: unmount intro
    });
  };

  const cls = [
    "intro",
    phase >= 1 && "is-animating",
    phase >= 1 && "is-press",
    phase >= 2 && "is-crack",
    phase >= 3 && "is-flap",
    phase >= 4 && "is-flap-behind",
    phase >= 5 && "is-card-up",
    phase >= 6 && "is-env-away",
    phase >= 7 && "is-card-expand",
    phase >= 8 && "is-reveal",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cls}
      onClick={open}
      role="button"
      aria-label="Open invitation"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      }}
    >
      {/* Ambient blush blobs & gold sparkles */}
      <div className="intro-bg" aria-hidden="true">
        <span className="intro-blob intro-blob--a" />
        <span className="intro-blob intro-blob--b" />
        {SPARKLES.map((sp, i) => (
          <span
            key={i}
            className="intro-sparkle"
            style={{
              left: sp.x,
              top: sp.y,
              width: `${sp.s}px`,
              height: `${sp.s}px`,
              animationDelay: sp.d,
              animationDuration: sp.dur,
            }}
          />
        ))}
      </div>

      <div className="intro-col">
        {/* Top title */}
        <header className="intro-header">
          <p className="intro-kicker">You are invited</p>
          <p className="script intro-names">
            {wedding.groom} <span className="intro-amp">&amp;</span>{" "}
            {wedding.bride}
          </p>
        </header>

        {/* Centered 4:3 layered envelope */}
        <div className="env-float">
          <div className="env-shadow" aria-hidden="true" />
          <div className="env-stage">
            {/* Layer 1: Back */}
            <div className="env-back env-group" />

            {/* Layer 2: Liner (inside upper area) */}
            <div className="env-liner env-group">
              <LinerPattern />
            </div>

            {/* Layer 3: Invitation card (separate from env-group so it stays when envelope slides down) */}
            <div className="env-card-lift">
              <div ref={cardRef} className="env-card" style={flipStyle}>
                <div className="env-card-border">
                  <span className="env-card-mono">
                    {wedding.monogram[0]} &middot; {wedding.monogram[1]}
                  </span>
                  <p className="script env-card-names">
                    {wedding.groom} &amp; {wedding.bride}
                  </p>
                </div>
              </div>
            </div>

            {/* Layer 4: Front pocket (left, right, bottom triangular folds) */}
            <div className="env-pocket env-group">
              <div className="env-fold env-fold--left" />
              <div className="env-fold env-fold--right" />
              <div className="env-fold env-fold--bottom" />
              <svg
                className="env-pocket-edges"
                viewBox="0 0 100 75"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <line x1="0" y1="0" x2="50" y2="39" />
                <line x1="100" y1="0" x2="50" y2="39" />
                <polyline points="0,75 50,33 100,75" />
              </svg>
            </div>

            {/* Layer 5: Top flap with front pearl face & back liner face */}
            <div className="env-flap-wrap env-group">
              <div className="env-flap-face env-flap-front">
                <svg
                  className="env-flap-edge"
                  viewBox="0 0 100 58"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polyline points="0,0 50,58 100,0" />
                </svg>
              </div>
              <div className="env-flap-face env-flap-back">
                <LinerPattern />
              </div>
            </div>

            {/* Layer 6: Rose-gold wax seal */}
            <div className="env-seal-anchor env-group">
              <WaxSealSplit letters={wedding.monogram} cracked={phase >= 2} />
            </div>
          </div>
        </div>

        {/* Bottom hint */}
        <p className="tap-hint">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 11V4a2 2 0 0 1 4 0v7" />
            <path d="M16 9a2 2 0 0 1 4 0v5a6 6 0 0 1-6 6h-2a6 6 0 0 1-5.2-3l-2.3-4a1.8 1.8 0 0 1 3.1-1.8L10 14V9" />
          </svg>
          <span>Tap to open</span>
        </p>
      </div>
    </div>
  );
}
