// Vector placeholder artwork. Swap any of these for your own PNGs later.

function sealPath() {
  const pts: string[] = [];
  const n = 72;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 46 + 2.2 * Math.sin(5 * a) + 1.4 * Math.sin(11 * a + 1) + 0.9 * Math.sin(19 * a + 2);
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join("L")}Z`;
}
const SEAL = sealPath();

export function WaxSeal({ letters }: { letters: readonly [string, string] }) {
  return (
    <svg viewBox="0 0 100 100" className="seal-svg" aria-hidden>
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="var(--champagne)" />
          <stop offset=".45" stopColor="var(--rose-gold)" />
          <stop offset="1" stopColor="#A9776B" />
        </radialGradient>
        <radialGradient id="waxIn" cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="var(--champagne)" />
          <stop offset="1" stopColor="var(--rose-gold)" />
        </radialGradient>
      </defs>
      <path d={SEAL} fill="url(#wax)" />
      <circle cx="50" cy="50" r="33" fill="url(#waxIn)" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="var(--ivory)" strokeOpacity=".7" strokeWidth="1.2" />
      <circle cx="50" cy="50" r="29" fill="none" stroke="#A9776B" strokeOpacity=".4" strokeWidth=".6" />
      <text x="43" y="58" textAnchor="middle" className="seal-letter">{letters[0]}</text>
      <text x="57" y="58" textAnchor="middle" className="seal-letter">{letters[1]}</text>
      <ellipse cx="38" cy="30" rx="12" ry="6" fill="var(--ivory)" opacity=".35" transform="rotate(-30 38 30)" />
    </svg>
  );
}

export function Bow() {
  return (
    <svg viewBox="0 0 200 140" className="bow-svg" aria-hidden>
      <defs>
        <linearGradient id="satin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--ivory)" />
          <stop offset=".5" stopColor="var(--blush)" />
          <stop offset="1" stopColor="var(--quartz)" />
        </linearGradient>
      </defs>
      <g className="bow-loop-l">
        <path d="M100 58 C70 20, 18 18, 22 52 C26 84, 72 78, 100 62Z" fill="url(#satin)" stroke="var(--rose-gold)" strokeWidth="1.2" />
        <path d="M96 60 C72 40, 40 36, 36 52" fill="none" stroke="var(--ivory)" strokeOpacity=".7" strokeWidth="2" />
      </g>
      <g className="bow-loop-r">
        <path d="M100 58 C130 20, 182 18, 178 52 C174 84, 128 78, 100 62Z" fill="url(#satin)" stroke="var(--rose-gold)" strokeWidth="1.2" />
        <path d="M104 60 C128 40, 160 36, 164 52" fill="none" stroke="var(--ivory)" strokeOpacity=".7" strokeWidth="2" />
      </g>
      <g className="bow-tail-l">
        <path d="M96 66 L64 132 L74 126 L82 136 L104 68Z" fill="url(#satin)" stroke="var(--rose-gold)" strokeWidth="1.2" />
      </g>
      <g className="bow-tail-r">
        <path d="M104 66 L136 132 L126 126 L118 136 L96 68Z" fill="url(#satin)" stroke="var(--rose-gold)" strokeWidth="1.2" />
      </g>
      <rect x="88" y="50" width="24" height="22" rx="8" fill="url(#satin)" stroke="var(--rose-gold)" strokeWidth="1.2" className="bow-knot" />
    </svg>
  );
}

export function GoldVeins() {
  return (
    <svg viewBox="0 0 100 180" preserveAspectRatio="none" className="veins" aria-hidden>
      <g fill="none" stroke="var(--gold)" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeOpacity=".55">
        <path d="M-5 40 C20 30, 30 55, 55 48 S90 30, 105 42" vectorEffect="non-scaling-stroke" />
        <path d="M-5 95 C15 88, 25 110, 45 104 S80 86, 105 98" vectorEffect="non-scaling-stroke" />
        <path d="M10 185 C20 160, 45 165, 50 140 S70 120, 105 128" vectorEffect="non-scaling-stroke" />
        <path d="M-5 150 C10 140, 30 150, 38 132" vectorEffect="non-scaling-stroke" />
      </g>
    </svg>
  );
}

export function Corner({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={`corner ${className}`} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 56 V14 Q4 4 14 4 H56" />
        <path d="M10 56 V20 Q10 10 20 10 H56" strokeOpacity=".6" />
        <path d="M14 22 C20 14, 28 16, 26 24 C24 30, 16 28, 20 22" />
        <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function Palace() {
  return (
    <svg viewBox="0 0 240 120" className="palace" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
        <path d="M10 112 H230" />
        <path d="M30 112 V62 H210 V112" />
        <path d="M55 112 V82 A15 16 0 0 1 85 82 V112" />
        <path d="M155 112 V82 A15 16 0 0 1 185 82 V112" />
        <path d="M98 112 V72 Q120 48 142 72 V112" strokeWidth="1.4" />
        <path d="M78 62 Q120 14 162 62 Z" />
        <path d="M120 26 V12 M116 16 H124" />
        <path d="M30 62 Q42 40 54 62 M186 62 Q198 40 210 62" />
        <path d="M42 46 V38 M198 46 V38" />
        <path d="M22 112 V54 H30 M210 54 H218 V112" />
      </g>
    </svg>
  );
}
