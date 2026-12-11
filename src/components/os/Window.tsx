
"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Maximize2,
  Minimize2,
  Minus,
  X,
} from "lucide-react";

import { useOS } from "@/context/OSContext";
import { WindowState } from "@/types/os";
import { AppIconGraphic } from "@/components/os/AppIconGraphic";

interface WindowProps {
  win: WindowState;
  children: React.ReactNode;
}

type ResizeDir = "n" | "s" | "e" | "w" | "ne" | "nw" | "se" | "sw";

export function Window({ win, children }: WindowProps) {
  const {
    activeWindowId,
    focusWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    updateWindowBounds,
    isMobileViewport,
    effectiveReducedMotion,
  } = useOS();

  const isActive = activeWindowId === win.id;

  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Keeps track of active pointer listeners
  const pointerCleanupRef = useRef<(() => void) | null>(null);

  // Remove all active pointer listeners when the component unmounts
  useEffect(() => {
    return () => {
      pointerCleanupRef.current?.();
      pointerCleanupRef.current = null;
    };
  }, []);

  // Shared pointer listener cleanup
  const attachPointerListeners = (
    onMove: (ev: PointerEvent) => void,
    onFinish: () => void
  ) => {
    // Stop any previous drag or resize operation
    pointerCleanupRef.current?.();

    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onFinish);
      window.removeEventListener("pointercancel", onFinish);
      window.removeEventListener("blur", onFinish);
    };

    pointerCleanupRef.current = cleanup;

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onFinish);
    window.addEventListener("pointercancel", onFinish);
    window.addEventListener("blur", onFinish);
  };

  // WINDOW DRAG
  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isMobileViewport || win.isMaximized) return;

    const target = e.target;

    if (target instanceof Element && target.closest("button")) {
      return;
    }

    e.preventDefault();
    focusWindow(win.id);

    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
    };

    const onMove = (ev: PointerEvent) => {
      const state = dragStateRef.current;

      if (!state) return;

      const dx = ev.clientX - state.startX;
      const dy = ev.clientY - state.startY;

      updateWindowBounds(win.id, {
        x: state.origX + dx,
        y: state.origY + dy,
        width: win.width,
        height: win.height,
      });
    };

    const onFinish = () => {
      dragStateRef.current = null;
      pointerCleanupRef.current?.();
      pointerCleanupRef.current = null;
    };

    attachPointerListeners(onMove, onFinish);
  };

  // WINDOW RESIZE
  const startResize =
    (dir: ResizeDir) => (e: React.PointerEvent<HTMLDivElement>) => {
      if (isMobileViewport || win.isMaximized) return;

      e.preventDefault();
      e.stopPropagation();

      focusWindow(win.id);

      const startX = e.clientX;
      const startY = e.clientY;

      const orig = {
        x: win.x,
        y: win.y,
        width: win.width,
        height: win.height,
      };

      const onMove = (ev: PointerEvent) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;

        let nextX = orig.x;
        let nextY = orig.y;
        let nextW = orig.width;
        let nextH = orig.height;

        // East
        if (dir.includes("e")) {
          nextW = Math.max(win.minWidth, orig.width + dx);
        }

        // South
        if (dir.includes("s")) {
          nextH = Math.max(win.minHeight, orig.height + dy);
        }

        // West
        if (dir.includes("w")) {
          const candidateW = orig.width - dx;

          if (candidateW >= win.minWidth) {
            nextW = candidateW;
            nextX = orig.x + dx;
          }
        }

        // North
        if (dir.includes("n")) {
          const candidateH = orig.height - dy;

          if (candidateH >= win.minHeight) {
            nextH = candidateH;
            nextY = orig.y + dy;
          }
        }

        updateWindowBounds(win.id, {
          x: nextX,
          y: nextY,
          width: nextW,
          height: nextH,
        });
      };

      const onFinish = () => {
        pointerCleanupRef.current?.();
        pointerCleanupRef.current = null;
      };

      attachPointerListeners(onMove, onFinish);
    };

  const maximizedOrMobile = win.isMaximized || isMobileViewport;

  // Window positioning
  const style: React.CSSProperties = maximizedOrMobile
    ? {
        left: isMobileViewport ? 6 : 8,
        top: isMobileViewport ? 6 : 8,
        width: isMobileViewport
          ? "calc(100vw - 12px)"
          : "calc(100vw - 16px)",
        height: isMobileViewport
          ? "calc(100dvh - 68px)"
          : "calc(100dvh - 64px)",
        zIndex: win.zIndex,
      }
    : {
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex,
      };

  return (
    <motion.section
      role="dialog"
      aria-label={win.title}
      aria-modal={false}
      initial={
        effectiveReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, scale: 0.94, y: 14 }
      }
      animate={
        win.isMinimized
          ? {
              opacity: 0,
              scale: 0.88,
              y: 40,
              pointerEvents: "none",
            }
          : {
              opacity: 1,
              scale: 1,
              y: 0,
              pointerEvents: "auto",
            }
      }
      exit={
        effectiveReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, scale: 0.94, y: 12 }
      }
      transition={{
        duration: effectiveReducedMotion ? 0.08 : 0.2,
        ease: "easeOut",
      }}
      style={style}
      onPointerDown={() => focusWindow(win.id)}
      className={`fixed flex flex-col overflow-hidden rounded-xl border os-glass transition-[border-color,box-shadow] duration-200 ${
        isActive
          ? "border-cyan-400/50 shadow-[0_18px_50px_rgba(0,0,0,0.65),0_0_24px_var(--os-glow)]"
          : "border-slate-700/60 shadow-[0_12px_34px_rgba(0,0,0,0.5)] opacity-95"
      }`}
    >
      {/* ACTIVE WINDOW TOP ACCENT */}
      {isActive && (
        <div className="absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-[0_0_10px_rgba(34,211,238,0.7)]" />
      )}

      {/* TITLEBAR */}
      <div
        onPointerDown={startDrag}
        onDoubleClick={(e) => {
          const target = e.target;

          if (target instanceof Element && target.closest("button")) {
            return;
          }

          if (!isMobileViewport) {
            toggleMaximizeWindow(win.id);
          }
        }}
        className={`relative flex h-11 shrink-0 items-center justify-between gap-2 border-b px-3 pt-[2px] select-none ${
          isMobileViewport || win.isMaximized
            ? "cursor-default"
            : "cursor-grab active:cursor-grabbing"
        } ${
          isActive
            ? "border-cyan-400/25 bg-slate-900/90"
            : "border-slate-700/40 bg-slate-950/85"
        }`}
      >
        {/* WINDOW IDENTITY */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div
            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
              isActive
                ? "border-cyan-400/40 bg-cyan-500/10"
                : "border-slate-700/70 bg-slate-950/80"
            }`}
          >
            <AppIconGraphic
              appId={win.appId}
              className="h-4 w-4"
            />
          </div>

          <span className="truncate font-mono text-xs font-semibold tracking-wide text-slate-100">
            {win.title}
          </span>

          {isActive && (
            <span className="hidden sm:inline-block rounded-md border border-cyan-400/30 bg-cyan-400/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-cyan-300">
              ACTIVE
            </span>
          )}
        </div>

        {/* WINDOW CONTROLS */}
        <div className="flex shrink-0 items-center gap-1">
          {/* Minimize */}
          <button
            type="button"
            aria-label={`Minimize ${win.title}`}
            title="Minimize"
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(win.id);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-all duration-200 hover:bg-cyan-500/15 hover:text-cyan-300 active:scale-90 cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>

          {/* Maximize / Restore */}
          {!isMobileViewport && (
            <button
              type="button"
              aria-label={
                win.isMaximized
                  ? `Restore ${win.title}`
                  : `Maximize ${win.title}`
              }
              title={win.isMaximized ? "Restore" : "Maximize"}
              onClick={(e) => {
                e.stopPropagation();
                toggleMaximizeWindow(win.id);
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-all duration-200 hover:bg-emerald-500/15 hover:text-emerald-300 active:scale-90 cursor-pointer"
            >
              {win.isMaximized ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          )}

          {/* Close */}
          <button
            type="button"
            aria-label={`Close ${win.title}`}
            title="Close"
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(win.id);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-all duration-200 hover:bg-rose-500/20 hover:text-rose-300 active:scale-90 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* WINDOW CONTENT */}
      <div className="relative min-h-0 flex-1 overflow-auto overscroll-contain bg-slate-950/60">
        {children}
      </div>

      {/* RESIZE HANDLES */}
      {!maximizedOrMobile && (
        <>
          {/* North */}
          <div
            onPointerDown={startResize("n")}
            className="absolute inset-x-2 top-0 z-10 h-1.5 cursor-n-resize touch-none"
          />

          {/* South */}
          <div
            onPointerDown={startResize("s")}
            className="absolute inset-x-2 bottom-0 z-10 h-1.5 cursor-s-resize touch-none"
          />

          {/* West */}
          <div
            onPointerDown={startResize("w")}
            className="absolute inset-y-2 left-0 z-10 w-1.5 cursor-w-resize touch-none"
          />

          {/* East */}
          <div
            onPointerDown={startResize("e")}
            className="absolute inset-y-2 right-0 z-10 w-1.5 cursor-e-resize touch-none"
          />

          {/* North West */}
          <div
            onPointerDown={startResize("nw")}
            className="absolute left-0 top-0 z-20 h-3 w-3 cursor-nw-resize touch-none"
          />

          {/* North East */}
          <div
            onPointerDown={startResize("ne")}
            className="absolute right-0 top-0 z-20 h-3 w-3 cursor-ne-resize touch-none"
          />

          {/* South West */}
          <div
            onPointerDown={startResize("sw")}
            className="absolute bottom-0 left-0 z-20 h-3 w-3 cursor-sw-resize touch-none"
          />

          {/* South East */}
          <div
            onPointerDown={startResize("se")}
            className="absolute bottom-0 right-0 z-20 h-3 w-3 cursor-se-resize touch-none"
          />
        </>
      )}
    </motion.section>
  );
}
