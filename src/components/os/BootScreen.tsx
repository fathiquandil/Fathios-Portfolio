
"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Cpu,
  FastForward,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { useOS } from "@/context/OSContext";

const BOOT_SEQUENCE = [
  { text: "Initializing Portfolio OS...", module: "KERNEL" },
  { text: "Loading software development environment...", module: "RUNTIME" },
  { text: "Initializing graphical interface...", module: "UI_SHELL" },
  { text: "Loading application modules...", module: "APPS" },
  { text: "Establishing secure connections...", module: "UPLINK" },
  { text: "Compiling interface components...", module: "RENDER" },
  { text: "System verification completed.", module: "VERIFY" },
  { text: "Welcome to FathiOS.", module: "READY" },
];

// Time between each boot message
const MESSAGE_INTERVAL = 250;

// Time to wait after the boot sequence is complete
const FINAL_DELAY = 800;

export function BootScreen() {
  const { completeBoot, skipBoot, effectiveReducedMotion } = useOS();

  const [visibleCount, setVisibleCount] = useState(1);
  const [rememberSession, setRememberSession] = useState(true);
  const [online, setOnline] = useState(false);

  useEffect(() => {
    if (effectiveReducedMotion) {
      setVisibleCount(BOOT_SEQUENCE.length);
      setOnline(true);

      const timer = setTimeout(() => {
        completeBoot(rememberSession);
      }, 1200);

      return () => clearTimeout(timer);
    }

    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= BOOT_SEQUENCE.length) {
          clearInterval(interval);
          setOnline(true);
          return prev;
        }

        return prev + 1;
      });
    }, MESSAGE_INTERVAL);

    return () => clearInterval(interval);
  }, [effectiveReducedMotion, completeBoot, rememberSession]);

  useEffect(() => {
    if (!online || effectiveReducedMotion) return;

    const timer = setTimeout(() => {
      completeBoot(rememberSession);
    }, FINAL_DELAY);

    return () => clearTimeout(timer);
  }, [online, effectiveReducedMotion, completeBoot, rememberSession]);

  const progress = Math.round(
    (visibleCount / BOOT_SEQUENCE.length) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030611] p-4 font-mono text-slate-100"
    >
      <div className="absolute inset-0 os-grid-backdrop opacity-80 pointer-events-none" />

      <div className="relative w-full max-w-2xl rounded-2xl border border-cyan-400/30 bg-slate-950/90 p-6 sm:p-8 shadow-[0_0_60px_rgba(34,211,238,0.12)] backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-cyan-500/20 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
              <Cpu className="h-6 w-6" />
            </div>

            <div>
              <p className="text-xs tracking-[0.22em] text-cyan-400">
                FATHI QUANDIL
              </p>

              <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-white">
                PORTFOLIO OS
              </h1>

              <p className="text-[11px] text-slate-400">
                SYSTEM VERSION V1.0 · SOFTWARE DEVELOPER WORKSPACE
              </p>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold tracking-wider ${
              online
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                : "border-cyan-400/40 bg-cyan-500/10 text-cyan-300"
            }`}
          >
            {online ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                SYSTEM ONLINE
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                SYSTEM STATUS: INITIALIZING
              </>
            )}
          </div>
        </div>

        <div className="mt-5 min-h-[220px] rounded-xl border border-slate-800/90 bg-black/55 p-4">
          <div className="mb-3 flex items-center justify-between text-[11px] text-slate-500">
            <span className="inline-flex items-center gap-1.5 text-emerald-400">
              <Terminal className="h-3.5 w-3.5" />
              BOOT_SEQUENCE.LOG
            </span>

            <span>MANSOURA_NODE · 0xFATHI</span>
          </div>

          <div className="space-y-1.5 text-xs sm:text-sm">
            {BOOT_SEQUENCE.slice(0, visibleCount).map((entry, idx) => (
              <motion.div
                key={entry.text}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-2.5"
              >
                <span className="shrink-0 text-[11px] text-purple-400/90">
                  [{entry.module}]
                </span>

                <span
                  className={
                    idx === BOOT_SEQUENCE.length - 1
                      ? "font-semibold text-emerald-300"
                      : "text-slate-300"
                  }
                >
                  {entry.text}
                </span>
              </motion.div>
            ))}

            {!online && (
              <div className="flex items-center gap-2 pt-1 text-cyan-300/80">
                <span>_</span>
                <span className="h-4 w-2 bg-cyan-400 animate-pulse" />
              </div>
            )}
          </div>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="text-slate-400">
              COMPILATION PROGRESS
            </span>

            <span className="font-semibold text-cyan-300">
              {progress}%
            </span>
          </div>

          <div className="h-2.5 w-full overflow-hidden rounded-full border border-cyan-500/25 bg-slate-900">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500"
              initial={{ width: "0%" }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-slate-400 hover:text-slate-200">
            <input
              type="checkbox"
              checked={rememberSession}
              onChange={(e) => setRememberSession(e.target.checked)}
              className="h-3.5 w-3.5 rounded border-cyan-500/50 bg-slate-900 accent-cyan-400"
            />

            <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />

            Skip boot intro on reload this session
          </label>

          <button
            type="button"
            onClick={() => skipBoot(rememberSession)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300 hover:bg-cyan-500/25"
          >
            <FastForward className="h-3.5 w-3.5" />
            Skip Intro & Enter Desktop
          </button>
        </div>
      </div>
    </motion.div>
  );
}
