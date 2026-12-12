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
    <svg viewBox="0 0 240 190" className="palace" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinejoin="round" strokeLinecap="round">
        {/* Base plinths */}
        <path d="M14 180 H226 V174 H14 Z" />
        <path d="M18 174 V168 H222 V174" />
        <path d="M22 168 V162 H218 V168" />

        {/* Central staircase */}
        <path d="M90 182 H150 V174 H90 Z" fill="var(--pearl)" />
        <path d="M94 174 L98 162 H142 L146 174" />
        <path d="M95 170 H145 M96 166 H144" strokeWidth="0.9" />

        {/* Left & Right Mandapam colonnade wings (5 pillars each side) */}
        <path d="M20 138 H96 M144 138 H220" />
        <path d="M16 138 L22 132 H94 M146 132 H218 L224 138" />
        <path d="M24 132 V126 H94 M146 126 H216 V132" />
        {[26, 42, 58, 74, 88].map((x) => (
          <g key={`lp-${x}`}>
            <path d={`M${x} 162 V141`} />
            <path d={`M${x - 2} 138 L${x} 141 L${x + 2} 138`} />
          </g>
        ))}
        {[152, 166, 182, 198, 214].map((x) => (
          <g key={`rp-${x}`}>
            <path d={`M${x} 162 V141`} />
            <path d={`M${x - 2} 138 L${x} 141 L${x + 2} 138`} />
          </g>
        ))}

        {/* Wing parapet kudus & corner domes */}
        {[34, 54, 74].map((x) => (
          <path key={`lk-${x}`} d={`M${x - 6} 126 Q${x} 118 ${x + 6} 126`} />
        ))}
        {[166, 186, 206].map((x) => (
          <path key={`rk-${x}`} d={`M${x - 6} 126 Q${x} 118 ${x + 6} 126`} />
        ))}
        <path d="M24 126 Q29 114 34 126 M206 126 Q211 114 216 126" />
        <path d="M29 117 V112 M211 117 V112" />

        {/* Central entrance doorway & overhanging eave */}
        <path d="M98 162 V126 H142 V162" strokeWidth="1.2" />
        <rect x="103" y="126" width="34" height="36" fill="currentColor" fillOpacity="0.16" strokeWidth="1.1" />
        <path d="M88 126 L94 116 H146 L152 126 Z" fill="var(--pearl)" />
        <path d="M92 116 V111 H148 V116" />

        {/* Gopuram Tier 1 (widest) */}
        <path d="M64 111 V94 H176 V111" />
        <path d="M62 94 L68 88 H172 L178 94 Z" />
        {[72, 82, 92, 148, 158, 168].map((x) => (
          <path key={`t1-${x}`} d={`M${x} 111 V94`} strokeOpacity="0.7" />
        ))}
        <path d="M64 94 Q68 84 74 94 M166 94 Q172 84 176 94" />
        {/* Central Tier 1 shrine niche */}
        <rect x="112" y="96" width="16" height="15" fill="currentColor" fillOpacity="0.14" />
        <path d="M106 96 L112 88 H128 L134 96" />

        {/* Gopuram Tier 2 */}
        <path d="M72 88 V74 H168 V88" />
        <path d="M70 74 L76 68 H164 L170 74 Z" />
        {[82, 92, 100, 140, 148, 158].map((x) => (
          <path key={`t2-${x}`} d={`M${x} 88 V74`} strokeOpacity="0.7" />
        ))}
        <path d="M108 74 L114 66 H126 L132 74" />
        <rect x="114" y="75" width="12" height="13" fill="currentColor" fillOpacity="0.14" />

        {/* Gopuram Tier 3 */}
        <path d="M80 68 V55 H160 V68" />
        <path d="M78 55 L84 49 H156 L162 55 Z" />
        {[90, 100, 140, 150].map((x) => (
          <path key={`t3-${x}`} d={`M${x} 68 V55`} strokeOpacity="0.7" />
        ))}
        <path d="M110 55 L116 47 H124 L130 55" />
        <rect x="115" y="56" width="10" height="12" fill="currentColor" fillOpacity="0.14" />

        {/* Gopuram Tier 4 */}
        <path d="M88 49 V38 H152 V49" />
        <path d="M86 38 L92 33 H148 L154 38 Z" />
        {[98, 106, 134, 142].map((x) => (
          <path key={`t4-${x}`} d={`M${x} 49 V38`} strokeOpacity="0.7" />
        ))}

        {/* Sala Shikhara barrel-vaulted crown with curved end-horns & central kudu */}
        <path d="M92 33 Q90 22 96 18 Q98 24 102 24 H138 Q142 24 144 18 Q150 22 148 33" strokeWidth="1.2" />
        <path d="M95 24 H145" strokeOpacity="0.75" />
        <path d="M114 33 Q120 20 126 33" />
        <circle cx="120" cy="27" r="2.2" fill="currentColor" fillOpacity="0.2" />

        {/* 7 Kalasam finials along the crest */}
        {[101, 107, 113, 120, 127, 133, 139].map((x) => (
          <g key={`kal-${x}`}>
            <path d={`M${x} 24 V16`} />
            <path d={`M${x - 1.6} 19 L${x} 14 L${x + 1.6} 19 Z`} fill="currentColor" stroke="none" />
          </g>
        ))}
      </g>
    </svg>
  );
}
