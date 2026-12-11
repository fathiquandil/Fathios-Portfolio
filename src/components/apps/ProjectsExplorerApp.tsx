
"use client";

import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Layers,
  MonitorPlay,
  Play,
  Terminal,
} from "lucide-react";

import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import type { ProjectCategory, ProjectItem } from "@/types/os";

interface ProjectsExplorerAppProps {
  windowProps?: Record<string, unknown>;
}

export function ProjectsExplorerApp({
  windowProps,
}: ProjectsExplorerAppProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >("All");

  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [consoleProject, setConsoleProject] = useState<ProjectItem | null>(null);
  const [visibleLogLines, setVisibleLogLines] = useState(0);

  // Open a specific project when requested from another window
  useEffect(() => {
    const requestedId = windowProps?.projectId;

    if (typeof requestedId === "string") {
      const found = PROJECTS.find((p) => p.id === requestedId);

      if (found) {
        setActiveProject(found);
        setConsoleProject(null);
      }
    }
  }, [windowProps?.projectId]);

  // Simulated execution console logs
  useEffect(() => {
    if (!consoleProject) return;

    setVisibleLogLines(1);

    const interval = setInterval(() => {
      setVisibleLogLines((prev) => {
        if (prev >= consoleProject.consoleLogs.length) {
          clearInterval(interval);
          return prev;
        }

        return prev + 1;
      });
    }, 260);

    return () => clearInterval(interval);
  }, [consoleProject]);

  // Filter projects by category
  const filteredProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  // Project Execution Console View
  if (consoleProject) {
    return (
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setConsoleProject(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-cyan-400/50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to {activeProject ? "Project Details" : "Projects Directory"}
          </button>

          <span className="rounded-full border border-amber-400/40 bg-amber-500/10 px-3 py-1 font-mono text-[11px] text-amber-200">
            SIMULATED DIAGNOSTICS CONSOLE
          </span>
        </div>

        <div className="rounded-2xl border border-emerald-400/30 bg-slate-950/90 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <p className="font-mono text-[11px] tracking-widest text-emerald-400">
                PROJECT EXECUTION CONSOLE
              </p>

              <h2 className="mt-1 text-xl font-bold text-white">
                {consoleProject.name}
              </h2>

              <p className="font-mono text-xs text-slate-400">
                Category: {consoleProject.category} · Status:{" "}
                {consoleProject.status}
              </p>
            </div>

            {consoleProject.liveDemoUrl && (
              <a
                href={consoleProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-3.5 py-2 font-mono text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30"
              >
                <Play className="h-3.5 w-3.5" />
                Launch Live Demo
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <p className="text-xs sm:text-sm text-slate-300">
            {consoleProject.shortDescription}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {consoleProject.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="rounded-xl border border-slate-800 bg-black/70 p-4 font-mono text-xs">
            <div className="mb-2 flex items-center justify-between text-[11px] text-slate-500">
              <span className="inline-flex items-center gap-1.5 text-emerald-300">
                <Terminal className="h-3.5 w-3.5" />
                DIAGNOSTIC_LOG_STREAM (SIMULATED PREVIEW)
              </span>

              <span>
                {visibleLogLines}/{consoleProject.consoleLogs.length} STEPS
              </span>
            </div>

            <div className="space-y-1.5">
              {consoleProject.consoleLogs
                .slice(0, visibleLogLines)
                .map((line, i) => (
                  <div
                    key={`${i}-${line}`}
                    className={
                      i === 0
                        ? "text-amber-300"
                        : i === consoleProject.consoleLogs.length - 1
                          ? "text-emerald-300 font-semibold"
                          : "text-slate-300"
                    }
                  >
                    &gt; {line}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Project Details View
  if (activeProject) {
    return (
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveProject(null)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-cyan-400/50 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Projects Directory
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setConsoleProject(activeProject)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/40 bg-purple-500/15 px-3 py-1.5 font-mono text-xs text-purple-200 hover:bg-purple-500/25 cursor-pointer"
            >
              <Terminal className="h-3.5 w-3.5" />
              Execution Console
            </button>

            {activeProject.liveDemoUrl && (
              <a
                href={activeProject.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/50 bg-emerald-500/20 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30"
              >
                <MonitorPlay className="h-3.5 w-3.5" />
                Live Demo
                <ExternalLink className="h-3 w-3" />
              </a>
            )}

            {activeProject.repositoryUrl && (
              <a
                href={activeProject.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-cyan-400/50"
              >
                <FaGithub className="h-3.5 w-3.5" />
                GitHub Repository
              </a>
            )}
          </div>
        </div>

        {/* Hero Summary */}
        <div className="rounded-2xl border border-cyan-400/25 bg-slate-900/75 p-5 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
              {activeProject.category}
            </span>

            <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-200">
              {activeProject.status}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-white">
            {activeProject.name}
          </h2>

          <p className="text-sm leading-relaxed text-slate-300">
            {activeProject.overview}
          </p>
        </div>

        {/* Problem & Solution */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-rose-300">
              Problem Context
            </h3>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {activeProject.problemAndSolution.problem}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
              Engineering Solution
            </h3>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {activeProject.problemAndSolution.solution}
            </p>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
          <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-300">
            Full Stack Technology Architecture
          </h3>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {activeProject.stack.map((group) => (
              <div
                key={group.group}
                className="rounded-lg border border-slate-800 bg-slate-950/70 p-3"
              >
                <p className="font-mono text-[11px] text-cyan-300">
                  {group.group}
                </p>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {group.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Features */}
        <div className="grid gap-4 md:grid-cols-2">
          {activeProject.featureGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-purple-300">
                  {group.label}
                </h3>

                <span className="rounded border border-slate-700 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                  {group.status === "implemented"
                    ? "Core Feature Scope"
                    : "Admin & Workflow"}
                </span>
              </div>

              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Architecture Overview */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
            <Layers className="h-4 w-4" />
            <span>Architecture Overview</span>
          </div>

          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
            {activeProject.architectureOverview.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Module Previews / Screenshots */}
        <div className="space-y-2.5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-slate-300">
            Application Views & Functional Modules
          </h3>

          <div className="grid gap-3 md:grid-cols-3">
            {activeProject.screenshots.map((shot) => (
              <div
                key={shot.title}
                className="rounded-xl border border-slate-800 bg-slate-950/75 p-4 space-y-2"
              >
                <p className="font-mono text-xs font-semibold text-cyan-200">
                  {shot.title}
                </p>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {shot.caption}
                </p>

                <div className="flex flex-wrap gap-1 pt-1">
                  {shot.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-emerald-300 border border-slate-800"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Projects Directory View
  return (
    <div className="p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-emerald-400">
            PROJECT DIRECTORY
          </p>

          <h1 className="text-xl font-bold text-white">
            Full Stack Projects
          </h1>
        </div>

        <span className="font-mono text-xs text-slate-400">
          {filteredProjects.length} module
          {filteredProjects.length === 1 ? "" : "s"} indexed
        </span>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-1.5">
        {(["All", ...PROJECT_CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition cursor-pointer ${
              selectedCategory === cat
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                : "border-slate-800 bg-slate-900/70 text-slate-400 hover:border-slate-700 hover:text-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-12 text-center">
          <FolderGit2 className="h-9 w-9 text-slate-500" />

          <p className="mt-3 font-mono text-sm font-semibold text-slate-200">
            No projects listed in &ldquo;{selectedCategory}&rdquo; yet
          </p>

          <p className="mt-1 max-w-md text-xs text-slate-400">
            This directory uses a reusable data registry so additional
            verified projects can be added cleanly without duplicating UI code.
          </p>

          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="mt-4 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-1.5 font-mono text-xs text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
          >
            View All Projects
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between rounded-2xl border border-cyan-400/25 bg-slate-900/70 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400/50 hover:shadow-[0_12px_30px_rgba(16,185,129,0.12)]"
            >
              <div>
               
{/* Project Thumbnail Banner */}
<div className="relative mb-4 h-40 overflow-hidden rounded-xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950/40">
  {project.image ? (
    <img
      src={project.image}
      alt={`${project.name} project preview`}
      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
  ) : (
    <div className="absolute inset-0 flex items-center justify-center">
      <FolderGit2 className="h-12 w-12 text-cyan-400/30" />
    </div>
  )}

  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-slate-950/20" />

  <div className="relative z-10 flex h-full flex-col justify-between p-3.5">
    <div className="flex items-center justify-between gap-2">
      <span className="rounded-full border border-emerald-400/40 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
        {project.category}
      </span>

      <span className="rounded-full bg-slate-950/75 px-2 py-1 font-mono text-[10px] text-cyan-300">
        {project.status}
      </span>
    </div>

    <div>
      <p className="font-mono text-lg font-bold text-white">
        {project.name}
      </p>

      <p className="font-mono text-[11px] text-slate-300">
        {project.stack.map((group) => group.group).join(" · ")}
      </p>
    </div>
  </div>
</div>


                <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                  {project.shortDescription}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-3.5">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-cyan-100 hover:bg-cyan-500/25 cursor-pointer"
                >
                  Project Details
                </button>

                <button
                  type="button"
                  onClick={() => setConsoleProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-purple-400/35 bg-purple-500/10 px-3 py-1.5 font-mono text-xs text-purple-200 hover:bg-purple-500/20 cursor-pointer"
                >
                  <Terminal className="h-3.5 w-3.5" />
                  Console
                </button>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/45 bg-emerald-500/20 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-100 hover:bg-emerald-500/30"
                  >
                    Live Demo
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}

                {project.repositoryUrl && (
                  <a
                    href={project.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-200 hover:border-cyan-400/50"
                  >
                    <FaGithub className="h-3.5 w-3.5" />
                    Code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
