
"use client";

import React, { Suspense, lazy, useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  Bot,
  Code2,
  FolderGit2,
  Loader2,
  MapPin,
  Terminal,
  UserCheck,
  Sparkles,
  Clock3,
  ArrowUpRight,
  Layers3,
  X,
} from "lucide-react";

import { useOS } from "@/context/OSContext";
import {
  DESKTOP_APP_ORDER,
  OWNER_PROFILE,
  PROJECTS,
} from "@/data/portfolio";

import { MatrixRain } from "@/components/os/MatrixRain";
import { CursorGlow } from "@/components/os/CursorGlow";
import { DesktopIcon } from "@/components/os/DesktopIcon";
import { WindowManager } from "@/components/os/WindowManager";
import { Taskbar } from "@/components/os/Taskbar";
import { StartMenu } from "@/components/os/StartMenu";

const DeveloperMode = lazy(() =>
  import("@/components/dev/DeveloperMode").then((m) => ({
    default: m.DeveloperMode,
  }))
);

// Currently building project
const currentProject = PROJECTS.find((project) => project.isCurrent);

// Featured project
const featuredProject = PROJECTS.find((project) => project.isFeatured);

// Latest completed project
const latestProject = [...PROJECTS]
  .filter((project) => !project.isCurrent)
  .sort(
    (a, b) =>
      new Date(b.createdAt).getTime() -
      new Date(a.createdAt).getTime()
  )[0];

const workspaceCards = [
  {
    id: "current",
    title: "CURRENTLY BUILDING",
    subtitle: "ACTIVE DEVELOPMENT",
    project: currentProject,
    icon: Sparkles,
    badge: "IN PROGRESS",
    size: "large",
  },
  {
    id: "featured",
    title: "PRO PROJECT",
    subtitle: "FEATURED WORK",
    project: featuredProject,
    icon: Layers3,
    badge: "FEATURED",
    size: "small",
  },
  {
    id: "latest",
    title: "LATEST PROJECT",
    subtitle: "LATEST COMPLETED WORK",
    project: latestProject,
    icon: Clock3,
    badge: "LATEST",
    size: "small",
  },
];

export function Desktop() {
  const {
    iconPositions,
    setSelectedIcon,
    isStartMenuOpen,
    setStartMenuOpen,
    isDeveloperMode,
    setDeveloperMode,
    openApp,
    isMobileViewport,
    windows,
  } = useOS();

  const [notice, setNotice] = useState<string | null>(null);

  // Automatically dismiss the under-construction notification.
  useEffect(() => {
    if (!notice) return;

    const timeout = window.setTimeout(() => {
      setNotice(null);
    }, 4000);

    return () => window.clearTimeout(timeout);
  }, [notice]);

  // Open the selected project or show its development status.
  const handleProjectExplore = (project: (typeof PROJECTS)[number]) => {
    if (project.isCurrent) {
      setNotice(`${project.name} is currently under development. Stay tuned!`);
      return;
    }

    openApp("projects-explorer", {
      projectId: project.id,
    });
  };

  // Reusable project cards
  const renderProjectCards = (mobile = false) => (
    <div className="grid grid-cols-2 gap-3">
      {workspaceCards.map((card) => {
        const project = card.project;
        const Icon = card.icon;

        if (!project) return null;

        const isLarge = card.size === "large";

        return (
          <button
            key={card.id}
            type="button"
            onClick={() => handleProjectExplore(project)}
            className={`group relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/75 text-left shadow-xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${
              isLarge ? "col-span-2" : "col-span-1"
            }`}
          >
            {/* Project Image */}
            <div
              className={`relative overflow-hidden bg-slate-900 bg-cover bg-center ${
                isLarge
                  ? mobile
                    ? "h-36"
                    : "h-40"
                  : mobile
                    ? "h-24"
                    : "h-28"
              }`}
              style={{
                backgroundImage: project.image
                  ? `linear-gradient(90deg, rgba(2,6,23,.55), rgba(2,6,23,.15)), url("${project.image}")`
                  : "linear-gradient(135deg, rgba(8,145,178,.25), rgba(30,41,59,.9), rgba(124,58,237,.2))",
              }}
            >
              {!project.image && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span
                    className={`font-mono font-black tracking-widest text-white/20 transition duration-300 group-hover:scale-110 ${
                      isLarge ? "text-5xl" : "text-3xl"
                    }`}
                  >
                    {project.name.slice(0, 2).toUpperCase()}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/10 to-slate-950/10" />

              <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-slate-950/75 px-2 py-1 font-mono text-[9px] tracking-wider text-cyan-200">
                {card.badge}
              </span>

              <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-[0.18em] text-white/70">
                {card.title}
              </span>

              <Icon className="absolute bottom-3 right-3 h-4 w-4 text-white/70" />
            </div>

            {/* Project Details */}
            <div className={isLarge ? "p-4" : "p-3"}>
              <div className="flex items-center justify-between gap-2">
                <h3 className="truncate text-base font-bold text-white">
                  {project.name}
                </h3>

                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
              </div>

              <p className="mt-1 font-mono text-[10px] text-cyan-300/80">
                {project.category}
              </p>

              <p
                className={`mt-2 text-xs leading-relaxed text-slate-400 ${
                  isLarge ? "line-clamp-2" : "line-clamp-3"
                }`}
              >
                {project.shortDescription}
              </p>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5">
                <span className="font-mono text-[10px] text-slate-500">
                  {project.status}
                </span>

                <span className="font-mono text-[10px] font-semibold text-cyan-300 transition group-hover:text-cyan-200">
                  {project.isCurrent ? "COMING SOON" : "EXPLORE →"}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div
      className="relative h-[100dvh] w-screen select-none overflow-hidden"
      onClick={() => {
        setSelectedIcon(null);
        if (isStartMenuOpen) setStartMenuOpen(false);
      }}
    >
      {/* Background */}
      <MatrixRain />
      <CursorGlow />

      {/* Project Notification */}
      <AnimatePresence>
        {notice && (
          <div
            className="fixed right-5 top-5 z-[110] w-[min(360px,calc(100vw-40px))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3 rounded-xl border border-cyan-400/30 bg-slate-950/95 p-4 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-400/10">
                <Clock3 className="h-4 w-4 text-cyan-300" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-mono text-[10px] tracking-widest text-cyan-300">
                  PROJECT STATUS
                </p>

                <p className="mt-1 text-xs leading-relaxed text-slate-200">
                  {notice}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close notification"
                onClick={() => setNotice(null)}
                className="rounded-md p-1 text-slate-500 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Desktop Workspace */}
      <main className="relative z-20 h-[calc(100dvh-52px)] w-full overflow-y-auto md:overflow-hidden">
        {isMobileViewport ? (
          /* Mobile Experience */
          <div className="flex min-h-full flex-col gap-4 p-4 pb-8">
            <div className="os-glass rounded-2xl p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.2em] text-cyan-400">
                    PORTFOLIO OS // MOBILE SHELL
                  </p>

                  <h1 className="mt-0.5 text-lg font-bold text-white">
                    {OWNER_PROFILE.fullName}
                  </h1>

                  <p className="font-mono text-xs text-cyan-300">
                    {OWNER_PROFILE.title}
                  </p>
                </div>

                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                  ONLINE
                </span>
              </div>

              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {OWNER_PROFILE.location}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => openApp("ai-assistant")}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-purple-400/35 bg-purple-500/15 px-3 py-2 font-mono text-xs font-semibold text-purple-100"
                >
                  <Bot className="h-3.5 w-3.5" />
                  Fathi AI
                </button>

                <button
                  type="button"
                  onClick={() => setDeveloperMode(true)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-2 font-mono text-xs font-semibold text-emerald-100"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  Dev Mode
                </button>
              </div>
            </div>

            {/* Mobile App Launcher */}
            <div className="grid grid-cols-3 gap-2.5">
              {DESKTOP_APP_ORDER.map((appId) => (
                <DesktopIcon
                  key={appId}
                  appId={appId}
                  x={0}
                  y={0}
                  mobileLayout
                />
              ))}
            </div>

            {/* Mobile Developer Workspace */}
            <section className="space-y-3">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.2em] text-cyan-400">
                    DEVELOPER WORKSPACE
                  </p>

                  <h2 className="mt-1 text-sm font-bold text-white">
                    Project Overview
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => openApp("projects-explorer")}
                  className="font-mono text-[10px] text-cyan-300"
                >
                  VIEW ALL →
                </button>
              </div>

              {renderProjectCards(true)}
            </section>
          </div>
        ) : (
          /* Desktop Experience */
          <div className="relative h-full w-full">
            {/* Desktop Icons */}
            {iconPositions.map((pos) => (
              <DesktopIcon
                key={pos.appId}
                appId={pos.appId}
                x={pos.x}
                y={pos.y}
              />
            ))}

            {/* Developer Workspace */}
            {windows.filter((w) => !w.isMinimized).length === 0 && (
              <section
                onClick={(e) => e.stopPropagation()}
                className="absolute left-[190px] right-[390px] top-1/2 mx-auto max-h-[calc(100%-48px)] max-w-[820px] -translate-y-1/2 overflow-y-auto"
              >
                <div className="mb-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.24em] text-cyan-400">
                      FATHIOS WORKSPACE // PROJECTS
                    </p>

                    <h2 className="mt-1 text-xl font-bold tracking-tight text-white">
                      Developer Workspace
                    </h2>

                    <p className="mt-1 font-mono text-[11px] text-slate-500">
                      SELECTED PROJECTS & DEVELOPMENT ACTIVITY
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openApp("projects-explorer")}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-cyan-400/25 bg-cyan-400/5 px-2.5 py-2 font-mono text-[10px] text-cyan-200 transition hover:bg-cyan-400/15"
                  >
                    ALL PROJECTS
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                </div>

                {renderProjectCards(false)}
              </section>
            )}

            {/* Desktop HUD Welcome Panel */}
            {windows.filter((w) => !w.isMinimized).length === 0 && (
              <aside
                onClick={(e) => e.stopPropagation()}
                className="os-glass absolute right-6 top-6 w-[360px] rounded-2xl p-5"
              >
                {/* System Header */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-cyan-400">
                    FATHIOS WORKSPACE V1.0
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    SYSTEM ONLINE
                  </span>
                </div>

                {/* FQ Identity */}
                <div className="my-6 flex flex-col items-center gap-3">
                  <div className="flex h-[88px] w-[88px] items-center justify-center rounded-2xl border border-cyan-400/50 bg-cyan-400/10 font-mono text-3xl font-bold tracking-wider text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.3)] transition duration-300 hover:scale-110 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)]">
                    FQ
                  </div>

                  <span className="font-mono text-[10px] tracking-[0.25em] text-cyan-300">
                    PERSONAL IDENTITY
                  </span>
                </div>

                {/* Profile Information */}
                <div className="text-center">
                  <h1 className="text-2xl font-bold tracking-tight text-white">
                    {OWNER_PROFILE.fullName}
                  </h1>

                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    {OWNER_PROFILE.title}
                  </p>

                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
                    <MapPin className="h-3 w-3 text-emerald-400" />
                    {OWNER_PROFILE.location}
                  </p>
                </div>

                <p className="mt-4 line-clamp-3 text-center text-xs leading-relaxed text-slate-300">
                  {OWNER_PROFILE.introduction}
                </p>

                {/* Main Technologies */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {["React", "Next.js", "Node.js", "TypeScript"].map(
                    (skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-2.5 py-1 font-mono text-[10px] text-cyan-200"
                      >
                        {skill}
                      </span>
                    )
                  )}
                </div>

                {/* Actions */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => openApp("core-profile")}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-2 font-mono text-xs text-cyan-100 transition hover:bg-cyan-500/25"
                  >
                    <UserCheck className="h-3.5 w-3.5" />
                    Profile
                  </button>

                  <button
                    type="button"
                    onClick={() => openApp("projects-explorer")}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 font-mono text-xs text-emerald-100 transition hover:bg-emerald-500/25"
                  >
                    <FolderGit2 className="h-3.5 w-3.5" />
                    Projects
                  </button>

                  <button
                    type="button"
                    onClick={() => openApp("diagnostics-terminal")}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 font-mono text-xs text-slate-200 transition hover:border-emerald-400/50"
                  >
                    <Terminal className="h-3.5 w-3.5 text-emerald-400" />
                    Terminal
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeveloperMode(true)}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-purple-400/40 bg-purple-500/15 px-3 py-2 font-mono text-xs text-purple-100 transition hover:bg-purple-500/25"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Dev IDE
                  </button>
                </div>

                <p className="mt-4 text-center font-mono text-[10px] text-emerald-400">
                  ● AVAILABLE FOR FREELANCE COLLABORATION
                </p>
              </aside>
            )}
          </div>
        )}
      </main>

      {/* Window Manager */}
      <WindowManager />

      {/* Start Menu */}
      <AnimatePresence>
        {isStartMenuOpen && <StartMenu />}
      </AnimatePresence>

      {/* Taskbar */}
      <Taskbar />

      {/* Developer Mode */}
      <AnimatePresence>
        {isDeveloperMode && (
          <Suspense
            fallback={
              <div className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/95 font-mono text-xs text-cyan-300">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Booting Developer IDE Workspace...
              </div>
            }
          >
            <DeveloperMode />
          </Suspense>
        )}
      </AnimatePresence>
    </div>
  );
}
