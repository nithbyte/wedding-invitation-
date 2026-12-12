"use client";

import { useId } from "react";

function sealPath() {
  const pts: string[] = [];
  const n = 72;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r =
      45 +
      2.3 * Math.sin(5 * a) +
      1.5 * Math.sin(11 * a + 1) +
      0.9 * Math.sin(19 * a + 2);
    pts.push(
      `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`
    );
  }
  return `M${pts.join("L")}Z`;
}

const SEAL_PATH = sealPath();

export function LinerPattern({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const patternId = `liner-damask-${uid}`;

  return (
    <svg
      className={`env-liner-svg ${className}`}
      viewBox="0 0 200 150"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="36"
          height="36"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M18 3 C21 9, 27 12, 18 18 C9 12, 15 9, 18 3 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.7"
            strokeOpacity="0.5"
          />
          <path
            d="M18 33 C21 27, 27 24, 18 18 C9 24, 15 27, 18 33 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.7"
            strokeOpacity="0.5"
          />
          <path
            d="M3 18 C9 15, 12 9, 18 18 C12 27, 9 21, 3 18 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.7"
            strokeOpacity="0.5"
          />
          <path
            d="M33 18 C27 15, 24 9, 18 18 C24 27, 27 21, 33 18 Z"
            fill="none"
            stroke="var(--gold)"
            strokeWidth="0.7"
            strokeOpacity="0.5"
          />
          <circle cx="18" cy="18" r="1.6" fill="var(--g
          old)" fillOpacity="0.55" />
          <circle cx="0" cy="0" r="1.2" fill="var(--gold)" fillOpacity="0.35" />
          <circle cx="36" cy="0" r="1.2" fill="var(--gold)" fillOpacity="0.35" />
          <circle cx="0" cy="36" r="1.2" fill="var(--gold)" fillOpacity="0.35" />
          <circle cx="36" cy="36" r="1.2" fill="var(--gold)" fillOpacity="0.35" />
        </pattern>
      </defs>
      <rect width="200" height="150" fill={`url(#${patternId})`} />
    </svg>
  );
}

function SealDisc({
  letters,
  gradPrefix,
}: {
  letters: readonly [string, string];
  gradPrefix: string;
}) {
  return (
    <svg viewBox="0 0 100 100" className="seal-svg" aria-hidden="true">
      <defs>
        <radialGradient id={`${gradPrefix}-wax`} cx="36%" cy="30%" r="75%">
          <stop offset="0" stopColor="var(--champagne)" />
          <stop offset="0.45" stopColor="var(--rose-gold)" />
          <stop offset="1" stopColor="#A9776B" />
        </radialGradient>
        <radialGradient id={`${gradPrefix}-waxIn`} cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="var(--champagne)" />
          <stop offset="1" stopColor="var(--rose-gold)" />
        </radialGradient>
      </defs>
      <path d={SEAL_PATH} fill={`url(#${gradPrefix}-wax)`} />
      <circle cx="50" cy="50" r="33" fill={`url(#${gradPrefix}-waxIn)`} />
      <circle
        cx="50"
        cy="50"
        r="33"
        fill="none"
        stroke="var(--ivory)"
        strokeOpacity="0.72"
        strokeWidth="1.2"
      />
      <circle
        cx="50"
        cy="50"
        r="29"
        fill="none"
        stroke="#A9776B"
        strokeOpacity="0.4"
        strokeWidth="0.7"
      />
      <text x="42.5" y="58" textAnchor="middle" className="seal-letter">
        {letters[0]}
      </text>
      <text x="57.5" y="58" textAnchor="middle" className="seal-letter">
        {letters[1]}
      </text>
      <ellipse
        cx="37"
        cy="29"
        rx="13"
        ry="5.5"
        fill="var(--ivory)"
        opacity="0.36"
        transform="rotate(-28 37 29)"
      />
    </svg>
  );
}

const CRUMB_SPECS = [
  { x: -18, y: 12, r: -45, s: 1.0 },
  { x: 14, y: 18, r: 65, s: 0.8 },
  { x: -8, y: 28, r: -110, s: 0.7 },
  { x: 22, y: 8, r: 95, s: 0.9 },
  { x: 4, y: 34, r: 30, s: 0.65 },
] as const;

const BURST_SPECS = [
  { angle: -140, dist: 38 },
  { angle: -90, dist: 44 },
  { angle: -40, dist: 36 },
  { angle: 15, dist: 42 },
  { angle: 165, dist: 40 },
  { angle: 55, dist: 34 },
] as const;

export function WaxSealSplit({
  letters,
  cracked,
}: {
  letters: readonly [string, string];
  cracked: boolean;
}) {
  const uid = useId().replace(/:/g, "");

  return (
    <div className={`env-seal${cracked ? " is-cracked" : ""}`}>
      <div className="seal-half seal-half--left">
        <SealDisc letters={letters} gradPrefix={`${uid}-l`} />
      </div>
      <div className="seal-half seal-half--right">
        <SealDisc letters={letters} gradPrefix={`${uid}-r`} />
      </div>

      {cracked && (
        <div className="seal-debris" aria-hidden="true">
          {CRUMB_SPECS.map((c, idx) => (
            <span
              key={`crumb-${idx}`}
              className="wax-crumb"
              style={
                {
                  "--cx": `${c.x}px`,
                  "--cy": `${c.y}px`,
                  "--cr": `${c.r}deg`,
                  "--cs": c.s,
                  animationDelay: `${idx * 25}ms`,
                } as React.CSSProperties
              }
            />
          ))}
          {BURST_SPECS.map((b, idx) => {
            const rad = (b.angle * Math.PI) / 180;
            const bx = Math.cos(rad) * b.dist;
            const by = Math.sin(rad) * b.dist;
            return (
              <span
                key={`spark-${idx}`}
                className="seal-spark"
                style={
                  {
                    "--sx": `${bx.toFixed(1)}px`,
                    "--sy": `${by.toFixed(1)}px`,
                    animationDelay: `${idx * 20}ms`,
                  } as React.CSSProperties
                }
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
