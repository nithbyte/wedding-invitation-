"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "../Reveal";
import ScratchReveal from "../ScratchReveal";
import { wedding } from "@/data/wedding";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  isHeart: boolean;
  alpha: number;
  decay: number;
}

const CONFETTI_VARS = [
  ["--blush", "#F4D9DF"],
  ["--quartz", "#E9C2CC"],
  ["--rose", "#B9788A"],
  ["--gold", "#C9A27C"],
  ["--champagne", "#EAD7BC"],
  ["--rose-gold", "#C8958A"],
] as const;

function drawHeart(
  ctx: CanvasRenderingContext2D,
  size: number,
  color: string
) {
  ctx.beginPath();
  ctx.moveTo(0, size * 0.7);
  ctx.bezierCurveTo(
    -size * 1.2,
    -size * 0.1,
    -size * 0.7,
    -size * 1.1,
    0,
    -size * 0.35
  );
  ctx.bezierCurveTo(
    size * 0.7,
    -size * 1.1,
    size * 1.2,
    -size * 0.1,
    0,
    size * 0.7
  );
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export default function Photo() {
  const scratchEnabled = wedding.scratchPhoto;
  const [revealed, setRevealed] = useState(!scratchEnabled);
  const sectionRef = useRef<HTMLElement | null>(null);
  const ovalRef = useRef<HTMLDivElement | null>(null);
  const confettiRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const launchConfetti = useCallback(() => {
    const section = sectionRef.current;
    const oval = ovalRef.current;
    const canvas = confettiRef.current;
    if (!section || !oval || !canvas) return;

    const secRect = section.getBoundingClientRect();
    const ovalRect = oval.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = secRect.width;
    const h = secRect.height;

    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const confettiColors = CONFETTI_VARS.map(
      ([v, fb]) => styles.getPropertyValue(v).trim() || fb
    );

    const originX = ovalRect.left - secRect.left + ovalRect.width / 2;
    const originY = ovalRect.top - secRect.top + ovalRect.height / 2;

    const particles: Particle[] = Array.from({ length: 56 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 56 + (Math.random() - 0.5) * 0.35;
      const speed = 2.4 + Math.random() * 5.2;
      return {
        x: originX + (Math.random() - 0.5) * 30,
        y: originY + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 4 + Math.random() * 5,
        color: confettiColors[i % confettiColors.length],
        rotation: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.16,
        isHeart: i % 3 === 0,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.006,
      };
    });

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }

    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let alive = false;
      for (const p of particles) {
        if (p.alpha <= 0.01) continue;
        alive = true;

        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.11;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vr;
        p.alpha = Math.max(0, p.alpha - p.decay);

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.isHeart) {
          drawHeart(ctx, p.size * 0.85, p.color);
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
        }

        ctx.restore();
      }

      if (alive) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
        rafRef.current = null;
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleReveal = useCallback(() => {
    setRevealed(true);
    launchConfetti();
  }, [launchConfetti]);

  return (
    <section ref={sectionRef} className="photo pearl">
      <canvas ref={confettiRef} className="confetti-canvas" aria-hidden="true" />
      <Reveal variant="zoom">
        <div
          ref={ovalRef}
          className={`oval${scratchEnabled && revealed ? " oval--revealed" : ""}`}
        >
          {scratchEnabled ? (
            <ScratchReveal
              imageSrc={wedding.photo}
              alt={`${wedding.groom} and ${wedding.bride}`}
              width={214}
              height={284}
              onReveal={handleReveal}
            />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={wedding.photo}
              alt={`${wedding.groom} and ${wedding.bride}`}
            />
          )}
        </div>
      </Reveal>

      {scratchEnabled && !revealed ? (
        <p className="scratch-hint">
          <svg
            width="16"
            height="16"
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
          <span>Scratch the oval</span>
        </p>
      ) : scratchEnabled ? (
        <p className="script caption caption--revealed">{wedding.photoCaption}</p>
      ) : (
        <Reveal delay={200}>
          <p className="script caption">{wedding.photoCaption}</p>
        </Reveal>
      )}
    </section>
  );
}
