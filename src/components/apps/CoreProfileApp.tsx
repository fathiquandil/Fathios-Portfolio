
"use client";

import React from "react";
import {
  Briefcase,
  Code,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Sparkles,
  User,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useOS } from "@/context/OSContext";
import { OWNER_PROFILE } from "@/data/portfolio";

export function CoreProfileApp() {
  const { openApp } = useOS();

  return (
    <div className="p-5 sm:p-6 space-y-6">
      {/* Header Identity Card */}
      <div className="rounded-2xl border border-cyan-400/25 bg-slate-900/75 p-5 shadow-[0_0_24px_rgba(34,211,238,0.08)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {/* Stylized Placeholder Avatar (No fabricated photo) */}
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/45 bg-gradient-to-br from-cyan-500/20 via-emerald-500/10 to-purple-500/20 shadow-inner">
            <div className="flex flex-col items-center">
              <User className="h-8 w-8 text-cyan-300" />
              <span className="mt-1 font-mono text-[10px] tracking-widest text-cyan-200/80">
                FQ // OS
              </span>
            </div>
            <span
              title="Profile avatar placeholder"
              className="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-emerald-400/60 bg-slate-950"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            </span>
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                {OWNER_PROFILE.status}
              </span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                {OWNER_PROFILE.fullName}
              </h1>
              <p className="font-mono text-sm text-cyan-300">
                {OWNER_PROFILE.title}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                {OWNER_PROFILE.location}
              </span>
              <a
                href={`mailto:${OWNER_PROFILE.email}`}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-cyan-200 underline decoration-cyan-400/40 underline-offset-4"
              >
                <Mail className="h-3.5 w-3.5" />
                {OWNER_PROFILE.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Introduction */}
      <div className="grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
            <Code className="h-4 w-4" />
            <span>Professional Overview</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {OWNER_PROFILE.introduction}
          </p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
            <Briefcase className="h-4 w-4" />
            <span>Current Professional Focus</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-300">
            {OWNER_PROFILE.currentFocus}
          </p>
        </section>
      </div>

      {/* Technical Interests */}
      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-300">
          <Sparkles className="h-4 w-4" />
          <span>Main Technical Interests</span>
        </div>
        <div className="grid gap-2 sm:grid-cols-2">
          {OWNER_PROFILE.technicalInterests.map((interest) => (
            <div
              key={interest}
              className="flex items-center gap-2.5 rounded-lg border border-slate-800/90 bg-slate-950/60 px-3 py-2 text-xs font-mono text-slate-200"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>{interest}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Social Links & Shortcuts */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-cyan-400/20 bg-slate-900/70 p-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={OWNER_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 font-mono text-xs text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <FaGithub className="h-4 w-4" />
            GitHub
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>

          <a
            href={OWNER_PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950/80 px-3 py-2 font-mono text-xs text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <FaLinkedin className="h-4 w-4" />
            LinkedIn
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => openApp("resume-experience")}
            className="inline-flex items-center gap-2 rounded-lg border border-purple-400/40 bg-purple-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-purple-200 transition hover:bg-purple-500/25 cursor-pointer"
          >
            <FileText className="h-4 w-4" />
            Open Resume
          </button>

          <button
            type="button"
            onClick={() => openApp("contact-center")}
            className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3.5 py-2 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25 cursor-pointer"
          >
            <Mail className="h-4 w-4" />
            Contact Fathi
          </button>
        </div>
      </div>
    </div>
  );
}
