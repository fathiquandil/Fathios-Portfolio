
"use client";

import React, { Suspense, lazy } from "react";
import { AnimatePresence } from "framer-motion";
import { Loader2, Cpu } from "lucide-react";

import { useOS } from "@/context/OSContext";
import { Window } from "@/components/os/Window";
import { WindowState } from "@/types/os";

// Lazy-loaded applications
const CoreProfileApp = lazy(() =>
  import("@/components/apps/CoreProfileApp").then((m) => ({
    default: m.CoreProfileApp,
  }))
);

const AIAssistantApp = lazy(() =>
  import("@/components/apps/AIAssistantApp").then((m) => ({
    default: m.AIAssistantApp,
  }))
);

const ProjectsExplorerApp = lazy(() =>
  import("@/components/apps/ProjectsExplorerApp").then((m) => ({
    default: m.ProjectsExplorerApp,
  }))
);

const DiagnosticsTerminalApp = lazy(() =>
  import("@/components/apps/DiagnosticsTerminalApp").then((m) => ({
    default: m.DiagnosticsTerminalApp,
  }))
);

const SkillsCenterApp = lazy(() =>
  import("@/components/apps/SkillsCenterApp").then((m) => ({
    default: m.SkillsCenterApp,
  }))
);

const ResumeApp = lazy(() =>
  import("@/components/apps/ResumeApp").then((m) => ({
    default: m.ResumeApp,
  }))
);

const ContactCenterApp = lazy(() =>
  import("@/components/apps/ContactCenterApp").then((m) => ({
    default: m.ContactCenterApp,
  }))
);

const SettingsApp = lazy(() =>
  import("@/components/apps/SettingsApp").then((m) => ({
    default: m.SettingsApp,
  }))
);

const RecycleBinApp = lazy(() =>
  import("@/components/apps/RecycleBinApp").then((m) => ({
    default: m.RecycleBinApp,
  }))
);

// Application Router
function AppBody({ win }: { win: WindowState }) {
  switch (win.appId) {
    case "core-profile":
      return <CoreProfileApp />;

    case "ai-assistant":
      return <AIAssistantApp />;

    case "projects-explorer":
      return <ProjectsExplorerApp windowProps={win.props} />;

    case "diagnostics-terminal":
      return <DiagnosticsTerminalApp />;

    case "skills-center":
      return <SkillsCenterApp />;

    case "resume-experience":
      return <ResumeApp />;

    case "contact-center":
      return <ContactCenterApp />;

    case "os-settings":
      return <SettingsApp />;

    case "recycle-bin":
      return <RecycleBinApp />;

    default:
      return null;
  }
}

// Application Loading Screen
function AppLoadingScreen({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex h-full min-h-[200px] flex-col items-center justify-center gap-4 bg-slate-950/40 px-4"
    >
      <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 shadow-[0_0_25px_rgba(34,211,238,0.08)]">
        <Cpu className="h-6 w-6 text-cyan-300" />

        {!reducedMotion && (
          <span className="absolute inset-0 animate-ping rounded-2xl border border-cyan-400/20" />
        )}
      </div>

      <div className="flex flex-col items-center gap-2">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300">
          {!reducedMotion && (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          )}

          INITIALIZING MODULE
        </div>

        <p className="font-mono text-[10px] text-slate-500">
          Please wait while the application loads...
        </p>
      </div>

      <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-full w-1/2 rounded-full bg-cyan-400 ${
            reducedMotion ? "" : "animate-pulse"
          }`}
        />
      </div>
    </div>
  );
}

// Main Window Manager
export function WindowManager() {
  const { windows, effectiveReducedMotion } = useOS();

  return (
    <AnimatePresence>
      {windows.map((win) => (
        <Window key={win.id} win={win}>
          <Suspense
            fallback={
              <AppLoadingScreen
                reducedMotion={effectiveReducedMotion}
              />
            }
          >
            <AppBody win={win} />
          </Suspense>
        </Window>
      ))}
    </AnimatePresence>
  );
}
