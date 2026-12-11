"use client";

import React from "react";
import { Monitor, Palette, RotateCcw, Sparkles, Volume2, Zap } from "lucide-react";
import { useOS } from "@/context/OSContext";
import { AnimationIntensity, OSThemeId } from "@/types/os";

const THEMES: { id: OSThemeId; label: string; desc: string; swatch: string }[] = [
  {
    id: "cosmic-slate",
    label: "Cosmic Slate",
    desc: "Deep navy darkspace with cyan & purple accents.",
    swatch: "from-cyan-400 via-slate-900 to-purple-500",
  },
  {
    id: "aurora-mint",
    label: "Aurora Mint",
    desc: "Emerald & teal nocturnal interface.",
    swatch: "from-emerald-400 via-teal-950 to-cyan-400",
  },
  {
    id: "matrix-terminal",
    label: "Matrix Terminal",
    desc: "Classic phosphor green & obsidian hacker shell.",
    swatch: "from-green-400 via-emerald-950 to-cyan-500",
  },
];

export function SettingsApp() {
  const { settings, updateSettings, resetSettings, resetIconPositions } = useOS();

  return (
    <div className="p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-[0.2em] text-purple-300">
            SYSTEM PREFERENCES
          </p>
          <h1 className="text-xl font-bold text-white">OS Customization Panel</h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetIconPositions}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400/50 cursor-pointer"
          >
            <Monitor className="h-3.5 w-3.5" />
            Reset Icons
          </button>
          <button
            type="button"
            onClick={resetSettings}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/35 bg-rose-500/10 px-3 py-1.5 font-mono text-xs text-rose-200 hover:bg-rose-500/20 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Defaults
          </button>
        </div>
      </div>

      {/* Appearance Theme */}
      <section className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/65 p-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
          <Palette className="h-4 w-4" />
          <span>Appearance Theme</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {THEMES.map((theme) => {
            const active = settings.theme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => updateSettings({ theme: theme.id })}
                className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                  active
                    ? "border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_rgba(34,211,238,0.18)]"
                    : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                }`}
              >
                <div className={`mb-2.5 h-8 w-full rounded-lg bg-gradient-to-r ${theme.swatch}`} />
                <p className="font-mono text-xs font-bold text-white">{theme.label}</p>
                <p className="mt-1 text-[11px] text-slate-400">{theme.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* System Controls */}
      <section className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/65 p-4">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
          <Sparkles className="h-4 w-4" />
          <span>System & Visual Effects</span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <ToggleCard
            icon={<Volume2 className="h-4 w-4 text-cyan-300" />}
            title="UI Sound Effects"
            description="Subtle synthesized Web Audio feedback on clicks and window events."
            checked={settings.soundEnabled}
            onChange={(checked) => updateSettings({ soundEnabled: checked })}
          />

          <ToggleCard
            icon={<Sparkles className="h-4 w-4 text-emerald-300" />}
            title="Matrix Code Rain Background"
            description="Dynamic programming-code rain animation on the desktop."
            checked={settings.backgroundAnimation}
            onChange={(checked) => updateSettings({ backgroundAnimation: checked })}
          />

          <ToggleCard
            icon={<Monitor className="h-4 w-4 text-purple-300" />}
            title="Interactive Cursor Glow"
            description="Mouse-following illumination halo and matrix proximity highlight."
            checked={settings.cursorEffects}
            onChange={(checked) => updateSettings({ cursorEffects: checked })}
          />

          <ToggleCard
            icon={<Zap className="h-4 w-4 text-amber-300" />}
            title="Reduced Motion"
            description="Minimizes transitions and disables animated canvas rain."
            checked={settings.reducedMotion}
            onChange={(checked) => updateSettings({ reducedMotion: checked })}
          />
        </div>

        <div className="pt-2">
          <p className="mb-2 font-mono text-xs text-slate-300">Animation Intensity</p>
          <div className="grid grid-cols-3 gap-2">
            {(["full", "balanced", "minimal"] as AnimationIntensity[]).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => updateSettings({ animationIntensity: level })}
                className={`rounded-lg border py-2 font-mono text-xs capitalize transition cursor-pointer ${
                  settings.animationIntensity === level
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-100"
                    : "border-slate-800 bg-slate-950/70 text-slate-400 hover:text-slate-200"
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Mode */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/65 p-4">
        <ToggleCard
          icon={<Zap className="h-4 w-4 text-emerald-300" />}
          title="Lightweight Performance Mode"
          description="Disables intensive background canvas & cursor effects for low-power devices."
          checked={settings.lightweightMode}
          onChange={(checked) => updateSettings({ lightweightMode: checked })}
        />
      </section>
    </div>
  );
}

function ToggleCard({
  icon,
  title,
  description,
  checked,
  onChange,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-start justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-left transition hover:border-cyan-400/40 cursor-pointer"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-2 font-mono text-xs font-semibold text-white">
          {icon}
          <span>{title}</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">{description}</p>
      </div>

      <span
        className={`mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full border p-0.5 transition ${
          checked
            ? "border-emerald-400 bg-emerald-500/30 justify-end"
            : "border-slate-700 bg-slate-900 justify-start"
        }`}
      >
        <span
          className={`h-3.5 w-3.5 rounded-full ${
            checked ? "bg-emerald-300" : "bg-slate-500"
          }`}
        />
      </span>
    </button>
  );
}
