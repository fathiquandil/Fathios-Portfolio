"use client";

import React, { useEffect, useState } from "react";
import { useOS } from "@/context/OSContext";

export function CursorGlow() {
  const { settings, effectiveReducedMotion, isMobileViewport } = useOS();
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -300,
    y: -300,
    visible: false,
  });
  const [isClicking, setIsClicking] = useState(false);

  const enabled = settings.cursorEffects && !effectiveReducedMotion && !isMobileViewport;

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onDown = () => setIsClicking(true);
    const onUp = () => setIsClicking(false);
    const onLeave = () => setPos((prev) => ({ ...prev, visible: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown, { passive: true });
    window.addEventListener("mouseup", onUp, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled || !pos.visible) return null;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          width: isClicking ? 220 : 280,
          height: isClicking ? 220 : 280,
          background:
            "radial-gradient(circle, rgba(34,211,238,0.14) 0%, rgba(16,185,129,0.06) 40%, rgba(168,85,247,0.03) 65%, transparent 75%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/50 transition-transform duration-100"
        style={{
          left: pos.x,
          top: pos.y,
          width: isClicking ? 18 : 26,
          height: isClicking ? 18 : 26,
          boxShadow: "0 0 12px rgba(34, 211, 238, 0.35)",
          transform: `translate(-50%, -50%) scale(${isClicking ? 0.85 : 1})`,
        }}
      />
    </>
  );
}
