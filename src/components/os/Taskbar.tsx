



"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Cpu,
  HardDrive,
  LayoutGrid,
} from "lucide-react";
import { useOS } from "@/context/OSContext";
import { APPS } from "@/data/portfolio";
import { AppIconGraphic } from "@/components/os/AppIconGraphic";

export function Taskbar() {
  const {
    windows,
    activeWindowId,
    handleTaskbarClick,
    isStartMenuOpen,
    toggleStartMenu,
    isDeveloperMode,
    setDeveloperMode,
    isMobileViewport,
  } = useOS();

  const [now, setNow] = useState<Date | null>(null);
  const [cpuLoad, setCpuLoad] = useState(18);
  const [memLoad, setMemLoad] = useState(42);

  // System Clock & Simulated Telemetry
  useEffect(() => {
    setNow(new Date());

    const timer = setInterval(() => {
      setNow(new Date());
      setCpuLoad(14 + Math.floor(Math.random() * 14));
      setMemLoad(38 + Math.floor(Math.random() * 10));
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const formattedTime = now
    ? now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "--:--";

  const formattedDate = now
    ? now.toLocaleDateString([], {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "---";

  return (
    <footer
      aria-label="OS Taskbar"
      className="fixed inset-x-0 bottom-0 z-[70] flex h-[52px] items-center justify-between gap-2 border-t border-cyan-400/20 bg-slate-950/90 px-2.5 backdrop-blur-2xl shadow-[0_-8px_35px_rgba(0,0,0,0.3)] sm:px-4"
    >
      {/* LEFT: START MENU & DEVELOPER MODE */}
      <div className="flex shrink-0 items-center gap-2">

        {/* FQ Start Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleStartMenu}
          aria-expanded={isStartMenuOpen}
          aria-label="Toggle Start Menu"
          className={`group inline-flex h-9 items-center gap-2 rounded-xl border px-2.5 transition-all duration-300 cursor-pointer ${
            isStartMenuOpen
              ? "border-cyan-300/70 bg-cyan-400/15 shadow-[0_0_18px_rgba(34,211,238,0.2)]"
              : "border-cyan-400/20 bg-slate-900/80 hover:border-cyan-400/60 hover:bg-cyan-500/10"
          }`}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg border border-cyan-400/50 bg-cyan-400/10 font-mono text-[11px] font-bold tracking-tight text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.2)]">
            FQ
          </span>

          <span className="font-mono text-xs font-bold tracking-wide text-slate-100 group-hover:text-cyan-200">
            FathiOS
          </span>

          <LayoutGrid className="h-3.5 w-3.5 text-cyan-400/70" />
        </motion.button>

        {/* Developer Mode Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setDeveloperMode(!isDeveloperMode)}
          aria-pressed={isDeveloperMode}
          className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-2.5 sm:px-3 font-mono text-xs font-semibold transition-all duration-300 cursor-pointer ${
            isDeveloperMode
              ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]"
              : "border-purple-400/20 bg-purple-500/10 text-purple-200 hover:border-purple-400/60 hover:bg-purple-500/20"
          }`}
          title="Toggle Developer Mode"
        >
          <Code2 className="h-4 w-4 text-emerald-300" />

          <span className="hidden sm:inline">
            Developer Mode
          </span>

          <span className="sm:hidden">
            Dev
          </span>
        </motion.button>
      </div>

      {/* CENTER: RUNNING APPLICATIONS */}
      <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 overflow-x-auto px-1 py-1 scrollbar-none">
        {windows.length === 0 ? (
          <span className="hidden lg:inline-block truncate font-mono text-[10px] tracking-wide text-slate-600">
            SYSTEM READY · ALL SERVICES STANDBY
          </span>
        ) : (
          <div className="flex items-center gap-1.5">
            {windows.map((win) => {
              const isActive =
                activeWindowId === win.id && !win.isMinimized;

              const appName =
                APPS[win.appId]?.name ?? win.title;

              return (
                <motion.button
                  key={win.id}
                  type="button"
                  layout
                  onClick={() => handleTaskbarClick(win.id)}
                  aria-label={`${appName}${win.isMinimized ? " (minimized)" : ""}`}
                  title={appName}
                  className={`group relative flex h-9 max-w-[150px] shrink-0 items-center gap-2 rounded-xl border px-2.5 font-mono text-xs transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-100 shadow-[0_0_14px_rgba(34,211,238,0.12)]"
                      : win.isMinimized
                      ? "border-slate-800 bg-slate-900/50 text-slate-500 hover:border-slate-600 hover:text-slate-300"
                      : "border-slate-700/70 bg-slate-900/75 text-slate-300 hover:border-cyan-400/40 hover:bg-slate-800"
                  }`}
                >
                  <AppIconGraphic
                    appId={win.appId}
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                      isActive ? "text-cyan-300" : ""
                    }`}
                  />

                  {!isMobileViewport && (
                    <span className="truncate">
                      {appName}
                    </span>
                  )}

                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isActive
                        ? "bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
                        : win.isMinimized
                        ? "bg-slate-600"
                        : "bg-emerald-400"
                    }`}
                  />

                  {/* Active Window Indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="taskbar-active-indicator"
                      className="absolute -bottom-[1px] left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        )}
      </div>

      {/* RIGHT: SYSTEM TELEMETRY & CLOCK */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">

        {/* System Telemetry */}
        <div
          className="hidden xl:flex items-center gap-3 rounded-xl border border-slate-800/80 bg-slate-900/65 px-3 py-1.5 font-mono text-[10px] text-slate-300"
          title="Simulated OS telemetry indicators"
        >
          <span className="inline-flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-cyan-400" />
            <span>CPU {cpuLoad}%</span>
          </span>

          <span className="h-3 w-px bg-slate-700" />

          <span className="inline-flex items-center gap-1.5">
            <HardDrive className="h-3.5 w-3.5 text-emerald-400" />
            <span>MEM {memLoad}%</span>
          </span>
        </div>

        {/* System Clock */}
        <div className="flex flex-col items-end justify-center border-l border-slate-800/80 pl-2 sm:pl-3 font-mono leading-tight">
          <span className="text-xs font-bold tracking-wide text-slate-100 tabular-nums">
            {formattedTime}
          </span>

          <span className="hidden sm:block text-[10px] text-slate-500">
            {formattedDate}
          </span>
        </div>
      </div>
    </footer>
  );
}
