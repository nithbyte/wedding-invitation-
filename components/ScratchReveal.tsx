"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface ScratchRevealProps {
  imageSrc: string;
  alt?: string;
  width: number;
  height: number;
  revealThreshold?: number;
  onReveal?: () => void;
}

export default function ScratchReveal({
  imageSrc,
  alt = "Couple photo",
  width,
  height,
  revealThreshold = 0.5,
  onReveal,
}: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCountRef = useRef(0);
  const triggeredRef = useRef(false);
  const removeTimerRef = useRef<number | null>(null);

  const [isFading, setIsFading] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const drawCover = useCallback(
    (canvas: HTMLCanvasElement) => {
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, width, height);

      const styles = getComputedStyle(document.documentElement);
      const v = (name: string, fallback: string) =>
        styles.getPropertyValue(name).trim() || fallback;

      const blush = v("--blush", "#F4D9DF");
      const quartz = v("--quartz", "#E9C2CC");
      const pearl = v("--pearl", "#FBEEF1");
      const gold = v("--gold", "#C9A27C");
      const mauve = v("--mauve", "#9A6473");

      // Soft pink pearl gradient base
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, blush);
      baseGrad.addColorStop(0.5, quartz);
      baseGrad.addColorStop(1, pearl);
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle pearl shimmer highlights
      const glowTop = ctx.createRadialGradient(
        width * 0.28,
        height * 0.22,
        4,
        width * 0.28,
        height * 0.22,
        width * 0.7
      );
      glowTop.addColorStop(0, "rgba(255, 250, 248, 0.55)");
      glowTop.addColorStop(1, "rgba(255, 250, 248, 0)");
      ctx.fillStyle = glowTop;
      ctx.fillRect(0, 0, width, height);

      const shimmer = ctx.createLinearGradient(0, height * 0.15, width, height * 0.85);
      shimmer.addColorStop(0, "rgba(255, 250, 248, 0)");
      shimmer.addColorStop(0.45, "rgba(255, 250, 248, 0.38)");
      shimmer.addColorStop(0.55, "rgba(251, 238, 241, 0.24)");
      shimmer.addColorStop(1, "rgba(255, 250, 248, 0)");
      ctx.fillStyle = shimmer;
      ctx.fillRect(0, 0, width, height);

      // Thin gold inner ring
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(
        width / 2,
        height / 2,
        Math.max(1, width / 2 - 11),
        Math.max(1, height / 2 - 11),
        0,
        0,
        Math.PI * 2
      );
      ctx.globalAlpha = 0.6;
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // Small gold heart icon above the prompt text
      const hx = width / 2;
      const hy = height / 2 - 16;
      const hs = 10;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(hx, hy + hs * 0.7);
      ctx.bezierCurveTo(
        hx - hs * 1.2,
        hy - hs * 0.1,
        hx - hs * 0.7,
        hy - hs * 1.1,
        hx,
        hy - hs * 0.35
      );
      ctx.bezierCurveTo(
        hx + hs * 0.7,
        hy - hs * 1.1,
        hx + hs * 1.2,
        hy - hs * 0.1,
        hx,
        hy + hs * 0.7
      );
      ctx.closePath();
      ctx.fillStyle = gold;
      ctx.fill();
      ctx.restore();

      // Script prompt text ("Scratch to reveal")
      const resolvedScript = v("--font-script", '"Great Vibes", cursive');
      ctx.save();
      ctx.font = `400 24px ${resolvedScript}`;
      ctx.fillStyle = mauve;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Scratch to reveal", width / 2, height / 2 + 16);
      ctx.restore();
    },
    [height, width]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRemoved) return;

    let cancelled = false;
    drawCover(canvas);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled && !triggeredRef.current && moveCountRef.current === 0) {
          drawCover(canvas);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [drawCover, isRemoved]);

  useEffect(() => {
    return () => {
      if (removeTimerRef.current !== null) {
        window.clearTimeout(removeTimerRef.current);
      }
    };
  }, []);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = width / (rect.width || width);
    const scaleY = height / (rect.height || height);
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  };

  const checkRevealProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || triggeredRef.current) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const { data } = ctx.getImageData(0, 0, cw, ch);

    const cx = cw / 2;
    const cy = ch / 2;
    const rx = cw / 2;
    const ry = ch / 2;

    let totalInOval = 0;
    let clearedInOval = 0;

    // Sample every 2px in each axis for fast, accurate oval coverage checks
    for (let y = 0; y < ch; y += 2) {
      const dy = (y - cy) / ry;
      const dy2 = dy * dy;
      for (let x = 0; x < cw; x += 2) {
        const dx = (x - cx) / rx;
        if (dx * dx + dy2 <= 1) {
          totalInOval++;
          const alpha = data[(y * cw + x) * 4 + 3];
          if (alpha < 128) {
            clearedInOval++;
          }
        }
      }
    }

    if (totalInOval > 0 && clearedInOval / totalInOval >= revealThreshold) {
      triggeredRef.current = true;
      isDrawingRef.current = false;
      setIsFading(true);
      removeTimerRef.current = window.setTimeout(() => {
        setIsRemoved(true);
        onReveal?.();
      }, 800);
    }
  };

  const scratchAt = (x: number, y: number, isStart: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas || triggeredRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 28;
    ctx.strokeStyle = "rgba(0, 0, 0, 1)";
    ctx.fillStyle = "rgba(0, 0, 0, 1)";

    if (isStart || !lastPointRef.current) {
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    ctx.restore();
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (triggeredRef.current || isRemoved) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || triggeredRef.current || isRemoved) return;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y, false);
    moveCountRef.current += 1;
    if (moveCountRef.current % 10 === 0) {
      checkRevealProgress();
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    checkRevealProgress();
  };

  return (
    <div className="scratch-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageSrc} alt={alt} />
      {!isRemoved && (
        <canvas
          ref={canvasRef}
          className={`scratch-canvas${isFading ? " is-fading" : ""}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          aria-label="Scratch to reveal couple photo"
        />
      )}
    </div>
  );
}
