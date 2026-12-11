"use client";

import React, { useEffect, useRef, useState } from "react";
import { useOS } from "@/context/OSContext";
import { OWNER_PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";

interface TerminalLine {
  id: string;
  type: "input" | "output" | "error" | "success";
  text: string;
}

const AVAILABLE_COMMANDS = [
  "help",
  "about",
  "projects",
  "skills",
  "resume",
  "contact",
  "github",
  "linkedin",
  "hire",
  "clear",
  "date",
  "whoami",
  "dev",
  "settings",
  "ai",
];

export function DiagnosticsTerminalApp() {
  const { openApp, setDeveloperMode } = useOS();
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: "init-1",
      type: "success",
      text: "Welcome to FathiOS Shell.",
    },
    {
      id: "init-2",
      type: "output",
      text: "Type 'help' to list available commands.",
    },
  ]);
  const [commandInput, setCommandInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const appendLine = (type: TerminalLine["type"], text: string) => {
    setLines((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, type, text },
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    appendLine("input", `fathi@portfolio-os:~$ ${trimmed}`);
    setHistory((prev) => [trimmed, ...prev].slice(0, 50));
    setHistoryIndex(-1);

    const cmd = trimmed.toLowerCase();

    switch (cmd) {
      case "help":
        appendLine(
          "output",
          [
            "Available commands:",
            "  help      Show available commands",
            "  about     Open Core Profile",
            "  projects  Open Projects Explorer",
            "  skills    Show technical skills",
            "  resume    Open Resume & Experience",
            "  contact   Open Contact Center",
            "  github    Open GitHub profile",
            "  linkedin  Open LinkedIn profile",
            "  hire      Open hiring & contact uplink",
            "  dev       Launch Developer Mode (IDE)",
            "  ai        Open Fathi AI Assistant",
            "  settings  Open OS Customization Panel",
            "  date      Show current date & time",
            "  whoami    Show developer identity",
            "  clear     Clear terminal",
          ].join("\n")
        );
        break;
      case "about":
        openApp("core-profile");
        appendLine("success", "Launched CORE PROFILE window.");
        break;
      case "projects":
        openApp("projects-explorer");
        appendLine(
          "success",
          `Launched EXECUTABLE PROJECTS (${PROJECTS.map((p) => p.name).join(", ")}).`
        );
        break;
      case "skills":
        openApp("skills-center");
        appendLine(
          "output",
          SKILL_CATEGORIES.map(
            (c) => `[${c.title}] ${c.skills.map((s) => s.name).join(", ")}`
          ).join("\n")
        );
        break;
      case "resume":
        openApp("resume-experience");
        appendLine("success", "Launched EMPLOYMENT HISTORY LEDGER.");
        break;
      case "contact":
      case "hire":
        openApp("contact-center");
        appendLine(
          "success",
          `Launched ESTABLISH UPLINKS · Direct email: ${OWNER_PROFILE.email}`
        );
        break;
      case "github":
        window.open(OWNER_PROFILE.github, "_blank", "noopener,noreferrer");
        appendLine("success", `Opening ${OWNER_PROFILE.github}`);
        break;
      case "linkedin":
        window.open(OWNER_PROFILE.linkedin, "_blank", "noopener,noreferrer");
        appendLine("success", `Opening ${OWNER_PROFILE.linkedin}`);
        break;
      case "dev":
        setDeveloperMode(true);
        appendLine("success", "Entering Developer Mode...");
        break;
      case "ai":
        openApp("ai-assistant");
        appendLine("success", "Launched FATHI AI ASSISTANT.");
        break;
      case "settings":
        openApp("os-settings");
        appendLine("success", "Launched OS CUSTOMIZATION PANEL.");
        break;
      case "date":
        appendLine("output", new Date().toString());
        break;
      case "whoami":
        appendLine(
          "output",
          `${OWNER_PROFILE.fullName} — ${OWNER_PROFILE.title} (${OWNER_PROFILE.location})`
        );
        break;
      case "clear":
        setLines([]);
        break;
      default:
        appendLine(
          "error",
          `Command not found: '${trimmed}'. Type 'help' to list available commands.`
        );
        break;
    }
  };

  const suggestion =
    commandInput.trim().length > 0
      ? AVAILABLE_COMMANDS.find((c) => c.startsWith(commandInput.trim().toLowerCase()))
      : undefined;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setCommandInput(history[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setCommandInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setCommandInput(history[nextIdx]);
      }
    } else if (e.key === "Tab" && suggestion) {
      e.preventDefault();
      setCommandInput(suggestion);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="flex h-full flex-col bg-black/75 p-4 font-mono text-xs sm:text-sm text-slate-200 cursor-text"
    >
      <div className="flex-1 space-y-2 overflow-y-auto pr-1">
        {lines.map((line) => (
          <pre
            key={line.id}
            className={`whitespace-pre-wrap font-mono leading-relaxed ${
              line.type === "input"
                ? "text-cyan-300"
                : line.type === "error"
                ? "text-rose-400"
                : line.type === "success"
                ? "text-emerald-300"
                : "text-slate-300"
            }`}
          >
            {line.text}
          </pre>
        ))}
        <div ref={endRef} />
      </div>

      {/* Quick suggestions */}
      {suggestion && suggestion !== commandInput.trim().toLowerCase() && (
        <div className="mt-2 text-[11px] text-slate-500">
          Tab to complete: <span className="text-emerald-300">{suggestion}</span>
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runCommand(commandInput);
          setCommandInput("");
        }}
        className="mt-2 flex items-center gap-2 border-t border-slate-800 pt-2.5"
      >
        <span className="shrink-0 text-emerald-400">fathi@portfolio-os:~$</span>
        <div className="relative flex flex-1 items-center">
          <input
            ref={inputRef}
            type="text"
            value={commandInput}
            onChange={(e) => setCommandInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            aria-label="Terminal command input"
            className="w-full bg-transparent text-slate-100 focus:outline-none caret-emerald-400"
            placeholder="type command..."
          />
          {!commandInput && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 h-4 w-2 bg-emerald-400/80 animate-pulse"
            />
          )}
        </div>
      </form>
    </div>
  );
}
