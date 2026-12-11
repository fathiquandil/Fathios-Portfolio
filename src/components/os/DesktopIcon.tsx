

"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useOS } from "@/context/OSContext";
import { APPS } from "@/data/portfolio";
import { AppId } from "@/types/os";
import { AppIconGraphic } from "@/components/os/AppIconGraphic";

interface DesktopIconProps {
  appId: AppId;
  x: number;
  y: number;
  mobileLayout?: boolean;
}

export function DesktopIcon({
  appId,
  x,
  y,
  mobileLayout = false,
}: DesktopIconProps) {
  const {
    openApp,
    selectedIcon,
    setSelectedIcon,
    updateIconPosition,
    effectiveReducedMotion,
  } = useOS();

  const app = APPS[appId];

  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
    moved: boolean;
  } | null>(null);

  if (!app) return null;

  const isSelected = selectedIcon === appId;

  // Desktop Drag & Drop
  const handlePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>
  ) => {
    if (mobileLayout || e.button !== 0) return;

    e.stopPropagation();
    setSelectedIcon(appId);

    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: x,
      origY: y,
      moved: false,
    };

    const onMove = (ev: PointerEvent) => {
      const state = dragRef.current;
      if (!state) return;

      const dx = ev.clientX - state.startX;
      const dy = ev.clientY - state.startY;

      if (Math.hypot(dx, dy) > 6) {
        state.moved = true;

        const maxX = Math.max(12, window.innerWidth - 110);
        const maxY = Math.max(12, window.innerHeight - 160);

        const clampedX = Math.min(
          Math.max(12, state.origX + dx),
          maxX
        );

        const clampedY = Math.min(
          Math.max(12, state.origY + dy),
          maxY
        );

        updateIconPosition(appId, clampedX, clampedY);
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };

    const onUp = () => {
      const moved = dragRef.current?.moved ?? false;

      dragRef.current = null;
      cleanup();

      if (!moved) {
        openApp(appId);
      }
    };

    const onCancel = () => {
      dragRef.current = null;
      cleanup();
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
  };

  // Mobile App Icon
  if (mobileLayout) {
    return (
      <motion.button
        type="button"
        whileTap={
          effectiveReducedMotion ? undefined : { scale: 0.94 }
        }
        onClick={() => openApp(appId)}
        aria-label={`Open ${app.name}`}
        className="group flex flex-col items-center justify-center gap-2 rounded-2xl border border-cyan-400/20 bg-slate-900/65 p-3.5 text-center backdrop-blur-md transition-all duration-300 hover:border-cyan-400/45 hover:bg-cyan-500/10 active:border-cyan-400/60 active:bg-cyan-500/15 cursor-pointer"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-slate-950/90 shadow-[0_0_16px_rgba(34,211,238,0.14)] transition-all duration-300 group-hover:border-cyan-300/60 group-hover:shadow-[0_0_22px_rgba(34,211,238,0.3)]">
          <AppIconGraphic
            appId={appId}
            className="h-6 w-6 text-cyan-300 transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <span className="font-mono text-xs font-medium leading-tight text-slate-100">
          {app.name}
        </span>
      </motion.button>
    );
  }

  // Desktop App Icon
  return (
    <motion.button
      type="button"
      onPointerDown={handlePointerDown}
      onClick={(e) => {
        // Support keyboard activation without opening twice on pointer clicks.
        if (e.detail === 0) {
          openApp(appId);
        }
      }}
      whileHover={
        effectiveReducedMotion
          ? undefined
          : { y: -4, scale: 1.04 }
      }
      whileTap={
        effectiveReducedMotion ? undefined : { scale: 0.96 }
      }
      style={{
        left: x,
        top: y,
        touchAction: "none",
      }}
      aria-label={`Open ${app.name}`}
      aria-pressed={isSelected}
      title={`${app.name} — Click to open or drag to rearrange`}
      className={`group absolute flex w-[96px] flex-col items-center gap-2 rounded-xl border p-2.5 text-center select-none transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
        isSelected
          ? "border-cyan-400/60 bg-cyan-500/15 shadow-[0_0_22px_rgba(34,211,238,0.25)]"
          : "border-transparent bg-slate-950/25 hover:border-cyan-400/35 hover:bg-slate-900/65 hover:shadow-[0_0_18px_rgba(34,211,238,0.12)]"
      }`}
    >
      {/* Icon Container */}
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl border bg-slate-950/90 shadow-inner transition-all duration-300 ${
          isSelected
            ? "border-cyan-300/70 shadow-[0_0_22px_rgba(34,211,238,0.3)]"
            : "border-cyan-400/25 group-hover:border-cyan-300/65 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
        }`}
      >
        <AppIconGraphic
          appId={appId}
          className={`h-6 w-6 transition-all duration-300 ${
            isSelected
              ? "scale-110 text-cyan-200"
              : "group-hover:scale-110"
          }`}
        />
      </div>

      {/* App Name */}
      <span
        className={`line-clamp-2 rounded px-1 py-0.5 font-mono text-[11px] font-medium leading-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)] transition-colors duration-300 ${
          isSelected
            ? "text-cyan-200"
            : "text-slate-100 group-hover:text-cyan-200"
        }`}
      >
        {app.name}
      </span>
    </motion.button>
  );
}
