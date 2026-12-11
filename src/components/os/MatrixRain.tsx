"use client";

import React, { useEffect, useRef } from "react";
import { useOS } from "@/context/OSContext";

const CODE_TOKENS = [
  "0",
  "1",
  "{}",
  "=>",
  "const",
  "async",
  "await",
  "TS",
  "API",
  "SQL",
  "</>",
  "npm",
  "git",
  "[]",
  "fn()",
  "::",
  "&&",
  "React",
  "Next",
  "Node",
  "Nest",
  "0x1A",
  "0xFF",
  "HTTP",
  "JSON",
];

interface RainColumn {
  x: number;
  y: number;
  speed: number;
  opacity: number;
  fontSize: number;
  colorType: "green" | "cyan" | "purple";
  tokenIndex: number;
  stepCounter: number;
}

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });
  const { settings, effectiveReducedMotion, isMobileViewport, isDeveloperMode } = useOS();

  const shouldAnimate =
    settings.backgroundAnimation && !effectiveReducedMotion && !isDeveloperMode;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    if (settings.cursorEffects) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [settings.cursorEffects]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (!shouldAnimate) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let columns: RainColumn[] = [];
    let lastFrameTime = 0;

    const targetFPS =
      settings.animationIntensity === "balanced" || isMobileViewport ? 28 : 42;
    const frameInterval = 1000 / targetFPS;

    const initColumns = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = isMobileViewport ? 26 : 16;
      const count = Math.ceil(width / spacing);
      columns = [];

      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        const colorType: RainColumn["colorType"] =
          rand < 0.56 ? "green" : rand < 0.88 ? "cyan" : "purple";
        columns.push({
          x: i * spacing + (Math.random() * 6 - 3),
          y: Math.random() * -height,
          speed: 0.9 + Math.random() * 2.1,
          opacity: 0.2 + Math.random() * 0.5,
          fontSize: Math.random() > 0.72 ? 13 : 11,
          colorType,
          tokenIndex: Math.floor(Math.random() * CODE_TOKENS.length),
          stepCounter: 0,
        });
      }
    };

    initColumns();

    const getColor = (type: RainColumn["colorType"], alpha: number) => {
      if (type === "green") return `rgba(34, 197, 94, ${alpha})`;
      if (type === "cyan") return `rgba(34, 211, 238, ${alpha})`;
      return `rgba(168, 85, 247, ${alpha})`;
    };

    const draw = (timestamp: number) => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }

      if (timestamp - lastFrameTime < frameInterval) {
        animationFrameId = requestAnimationFrame(draw);
        return;
      }
      lastFrameTime = timestamp;

      // Soft trail fade
      ctx.fillStyle = "rgba(4, 7, 18, 0.16)";
      ctx.fillRect(0, 0, width, height);

      const mouse = mouseRef.current;

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        col.stepCounter += 1;
        if (col.stepCounter % 5 === 0) {
          col.tokenIndex = (col.tokenIndex + 1 + Math.floor(Math.random() * 3)) % CODE_TOKENS.length;
        }

        const token = CODE_TOKENS[col.tokenIndex];
        let alpha = col.opacity;
        let offsetX = 0;

        // Interactive cursor illumination & subtle magnetic distortion
        if (settings.cursorEffects && mouse.active) {
          const dx = col.x - mouse.x;
          const dy = col.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 150) {
            const proximity = 1 - dist / 150;
            alpha = Math.min(0.95, alpha + proximity * 0.55);
            offsetX = (dx / (dist || 1)) * proximity * 6;
          }
        }

        ctx.font = `500 ${col.fontSize}px var(--font-jetbrains-mono), monospace`;
        ctx.fillStyle = getColor(col.colorType, alpha);
        ctx.fillText(token, col.x + offsetX, col.y);

        // Occasional bright leading glyph
        if (Math.random() > 0.94) {
          ctx.fillStyle = `rgba(224, 242, 254, ${Math.min(0.85, alpha + 0.25)})`;
          ctx.fillText(token, col.x + offsetX, col.y);
        }

        col.y += col.speed * (col.fontSize * 0.65);

        if (col.y > height + 40 && Math.random() > 0.96) {
          col.y = -20 - Math.random() * 140;
          col.speed = 0.9 + Math.random() * 2.1;
          col.opacity = 0.2 + Math.random() * 0.45;
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);

    const handleResize = () => {
      initColumns();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [shouldAnimate, settings.animationIntensity, settings.cursorEffects, isMobileViewport]);

  return (
    // <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden os-grid-backdrop">
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden os-grid-overlay">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`w-full h-full transition-opacity duration-500 ${
          shouldAnimate ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        aria-hidden="true"
        // className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-transparent to-slate-950/75"
        className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-transparent to-slate-950/55"
      />
      <div aria-hidden="true" className="absolute inset-0 os-scanline-subtle opacity-30" />
    </div>
  );
}
