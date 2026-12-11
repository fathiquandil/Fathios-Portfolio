
"use client";

import React, { useState } from "react";
import {
  Code2,
  Database,
  Server,
  Wrench,
  Sparkles,
} from "lucide-react";
import { useOS } from "@/context/OSContext";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SkillCategory } from "@/types/os";

function getCategoryIcon(id: SkillCategory["id"]) {
  switch (id) {
    case "frontend":
      return <Code2 className="h-4 w-4 text-cyan-300" />;
    case "backend":
      return <Server className="h-4 w-4 text-emerald-300" />;
    case "databases":
      return <Database className="h-4 w-4 text-purple-300" />;
    case "tools":
      return <Wrench className="h-4 w-4 text-cyan-300" />;
  }
}

export function SkillsCenterApp() {
  const { effectiveReducedMotion } = useOS();

  const [selectedFilter, setSelectedFilter] = useState<
    "all" | SkillCategory["id"]
  >("all");

  const visibleCategories =
    selectedFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedFilter);

  return (
    <div className="space-y-5 p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-cyan-400">
            TECHNICAL STACK
          </p>

          <h1 className="text-xl font-bold text-white">
            Technologies & Tools
          </h1>

          <p className="mt-1 text-xs text-slate-400">
            Technologies and tools used across my development projects.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-2">
          <Sparkles className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-[11px] text-slate-400">
            My Development Toolkit
          </span>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedFilter("all")}
          className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
            selectedFilter === "all"
              ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
              : "border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
          }`}
        >
          All Categories
        </button>

        {SKILL_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedFilter(cat.id)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition ${
              selectedFilter === cat.id
                ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                : "border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200"
            }`}
          >
            {getCategoryIcon(cat.id)}
            {cat.title}
          </button>
        ))}
      </div>

      {/* Categorized Skills */}
      <div className="space-y-6">
        {visibleCategories.map((category) => (
          <section key={category.id} className="space-y-3">
            {/* Category Header */}
            <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
              {getCategoryIcon(category.id)}

              <h2 className="font-mono text-sm font-semibold text-slate-100">
                {category.title}
              </h2>

              <span className="ml-auto font-mono text-[11px] text-slate-500">
                {category.skills.length} technologies
              </span>
            </div>

            {/* Skills Grid */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className={`group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/65 p-3.5 transition-all duration-200 hover:border-cyan-400/50 hover:bg-slate-900/95 hover:shadow-[0_10px_24px_rgba(34,211,238,0.1)] ${
                    effectiveReducedMotion
                      ? ""
                      : "hover:-translate-y-1 hover:[transform:perspective(700px)_rotateX(2deg)_rotateY(-2deg)]"
                  }`}
                >
                  {/* Subtle Hover Accent */}
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/0 to-transparent transition-all duration-300 group-hover:via-cyan-400/70" />

                  {/* Skill Header */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/80 transition-colors group-hover:border-cyan-400/30 group-hover:bg-cyan-500/10">
                        <Code2 className="h-4 w-4 text-cyan-400" />
                      </div>

                      <span className="truncate font-mono text-sm font-bold text-white transition-colors group-hover:text-cyan-200">
                        {skill.name}
                      </span>
                    </div>

                    <span className="shrink-0 rounded border border-cyan-400/25 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                      {skill.tag}
                    </span>
                  </div>

                  {/* Skill Description */}
                  <p className="mt-3 text-xs leading-relaxed text-slate-400">
                    {skill.summary}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="h-1 w-1 rounded-full bg-cyan-400" />
                    <span className="h-px flex-1 bg-gradient-to-r from-cyan-400/30 to-transparent" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
