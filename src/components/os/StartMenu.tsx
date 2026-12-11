


"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  Code2,
  ExternalLink,
  MapPin,
  RotateCcw,
  Search,
  X,
  AppWindow,
} from "lucide-react";

import { useOS } from "@/context/OSContext";
import { APPS, OWNER_PROFILE } from "@/data/portfolio";
import { AppId } from "@/types/os";
import { AppIconGraphic } from "@/components/os/AppIconGraphic";

const MENU_APPS: AppId[] = [
  "core-profile",
  "projects-explorer",
  "skills-center",
  "resume-experience",
  "contact-center",
  "ai-assistant",
  "diagnostics-terminal",
  "os-settings",
];

export function StartMenu() {
  const {
    openApp,
    setStartMenuOpen,
    setDeveloperMode,
    rebootOS,
    effectiveReducedMotion,
  } = useOS();

  const [searchQuery, setSearchQuery] = useState("");

  // Filter applications by name
  const filteredApps = MENU_APPS.filter((appId) => {
    const appName = APPS[appId].name.toLowerCase();
    return appName.includes(searchQuery.trim().toLowerCase());
  });

  const handleOpenApp = (appId: AppId) => {
    openApp(appId);
    setStartMenuOpen(false);
  };

  return (
    <motion.div
      initial={
        effectiveReducedMotion
          ? { opacity: 1 }
          : { opacity: 0, y: 16, scale: 0.97 }
      }
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={
        effectiveReducedMotion
          ? { opacity: 0 }
          : { opacity: 0, y: 12, scale: 0.97 }
      }
      transition={{
        duration: effectiveReducedMotion ? 0.08 : 0.2,
        ease: "easeOut",
      }}
      onClick={(e) => e.stopPropagation()}
      className="fixed bottom-14 left-2.5 right-2.5 sm:right-auto sm:w-[400px] z-[80] max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl os-glass border border-cyan-400/30 shadow-[0_20px_60px_rgba(0,0,0,0.75)] scrollbar-none"
    >
      {/* IDENTITY BANNER */}
      <div className="border-b border-cyan-400/20 bg-slate-900/85 p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/45 bg-gradient-to-br from-cyan-500/20 via-emerald-500/10 to-purple-500/20 font-mono text-base font-bold text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.12)]">
              FQ
            </div>

            <div className="min-w-0">
              <h2 className="truncate font-mono text-sm font-bold text-white">
                {OWNER_PROFILE.fullName}
              </h2>

              <p className="truncate font-mono text-xs text-cyan-300">
                {OWNER_PROFILE.title}
              </p>

              <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
                {OWNER_PROFILE.location}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide text-emerald-300">
            <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_7px_#34d399]" />
            ONLINE
          </span>
        </div>
      </div>

      {/* APPLICATIONS */}
      <div className="p-3">
        <div className="mb-3 flex items-center justify-between px-1">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            System Applications
          </p>

          <span className="font-mono text-[10px] text-cyan-400/70">
            {filteredApps.length} / {MENU_APPS.length}
          </span>
        </div>

        {/* SEARCH */}
        <div className="mb-3 flex h-10 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/65 px-3 transition-all focus-within:border-cyan-400/60 focus-within:shadow-[0_0_14px_rgba(34,211,238,0.08)]">
          <Search className="h-4 w-4 shrink-0 text-cyan-400" />

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search applications..."
            aria-label="Search applications"
            className="h-full min-w-0 flex-1 bg-transparent font-mono text-xs text-slate-100 outline-none placeholder:text-slate-500"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="rounded-md p-1 text-slate-500 transition hover:bg-slate-800 hover:text-cyan-300 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* APP GRID */}
        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-2 gap-1.5">
            {filteredApps.map((appId, index) => {
              const def = APPS[appId];

              return (
                <motion.button
                  key={appId}
                  type="button"
                  initial={
                    effectiveReducedMotion
                      ? false
                      : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: effectiveReducedMotion ? 0 : 0.16,
                    delay: effectiveReducedMotion ? 0 : index * 0.025,
                  }}
                  onClick={() => handleOpenApp(appId)}
                  className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-transparent bg-slate-900/55 px-2.5 py-2.5 text-left transition-all duration-200 hover:border-cyan-400/35 hover:bg-cyan-500/10 active:scale-[0.97] cursor-pointer"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/20 bg-slate-950/80 transition-all duration-200 group-hover:border-cyan-400/50 group-hover:shadow-[0_0_12px_rgba(34,211,238,0.12)]">
                    <AppIconGraphic
                      appId={appId}
                      className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="truncate font-mono text-xs font-medium text-slate-100 transition-colors group-hover:text-cyan-200">
                      {def.name}
                    </div>

                    <div className="mt-0.5 font-mono text-[9px] text-slate-500">
                      APPLICATION
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-700/80 bg-slate-900/35 px-4 py-7 text-center">
            <AppWindow className="mb-2 h-7 w-7 text-slate-600" />

            <p className="font-mono text-xs font-semibold text-slate-300">
              No applications found
            </p>

            <p className="mt-1 font-mono text-[10px] text-slate-500">
              Try another search keyword.
            </p>
          </div>
        )}

        {/* DEVELOPER MODE */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setStartMenuOpen(false);
            setDeveloperMode(true);
          }}
          className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl border border-emerald-400/30 bg-gradient-to-r from-emerald-500/10 to-cyan-500/5 px-3 py-3 font-mono text-xs font-semibold text-emerald-200 transition-all duration-200 hover:border-emerald-400/65 hover:bg-emerald-500/15 cursor-pointer"
        >
          <span className="inline-flex min-w-0 items-center gap-2">
            <Code2 className="h-4 w-4 shrink-0 text-emerald-300" />
            <span className="truncate">
              Launch Developer Mode
            </span>
          </span>

          <span className="shrink-0 text-[9px] tracking-wide text-emerald-300/70">
            IDE
          </span>
        </motion.button>
      </div>

      {/* FOOTER */}
      <div className="flex items-center justify-between gap-2 border-t border-cyan-400/15 bg-slate-950/85 px-3 py-3">
        <div className="flex min-w-0 items-center gap-2">
          {/* GitHub */}
          <a
            href={OWNER_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open GitHub profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-2 font-mono text-[10px] text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200"
          >
            <FaGithub className="h-3.5 w-3.5" />
            GitHub
            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
          </a>

          {/* LinkedIn */}
          <a
            href={OWNER_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open LinkedIn profile"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-2 font-mono text-[10px] text-slate-300 transition hover:border-cyan-400/50 hover:bg-cyan-500/10 hover:text-cyan-200"
          >
            <FaLinkedin className="h-3.5 w-3.5" />
            LinkedIn
            <ExternalLink className="h-2.5 w-2.5 opacity-60" />
          </a>
        </div>

        {/* REBOOT */}
        <button
          type="button"
          onClick={rebootOS}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-400/30 bg-rose-500/10 px-2.5 py-2 font-mono text-[10px] font-semibold text-rose-200 transition hover:border-rose-400/60 hover:bg-rose-500/20 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reboot
        </button>
      </div>
    </motion.div>
  );
}
