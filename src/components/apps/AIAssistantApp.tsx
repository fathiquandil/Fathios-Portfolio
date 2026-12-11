"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Bot,
  Code2,
  ExternalLink,
  Loader2,
  Send,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useOS } from "@/context/OSContext";
import { OWNER_PROFILE, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolio";
import { AppId } from "@/types/os";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: "internal" | "ai" | "system";
  actionLabel?: string;
  actionAppId?: AppId;
  externalUrl?: string;
}

const SUGGESTED_PROMPTS = [
  "Show my projects.",
  "What technologies do I use?",
  "Tell me about ShopSprint.",
  "Open my resume.",
  "How can I contact Fathi?",
  "Activate Developer Mode.",
];

export function AIAssistantApp() {
  const { openApp, setDeveloperMode } = useOS();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      mode: "internal",
      content:
        "FATHI AI online. I combine an internal Portfolio OS command engine with cloud AI integration. Ask me about Fathi Quandil's profile, skills, ShopSprint, or trigger OS actions directly.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiNotice, setApiNotice] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const appendAssistantMessage = (msg: Omit<ChatMessage, "id" | "role">) => {
    setMessages((prev) => [
      ...prev,
      {
        id: `ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: "assistant",
        ...msg,
      },
    ]);
  };

  // Hybrid Layer A: Deterministic internal OS command & verified-data matcher
  const tryInternalCommand = (rawQuery: string): boolean => {
    const q = rawQuery.toLowerCase().trim();

    if (
      q.includes("developer mode") ||
      q.includes("code editor") ||
      q.includes("open ide")
    ) {
      setDeveloperMode(true);
      appendAssistantMessage({
        mode: "internal",
        content:
          "Activating Developer Mode — transitioning into the interactive Monaco Editor and isolated live preview workspace.",
      });
      return true;
    }

    if (
      q === "show my profile" ||
      q === "open profile" ||
      q.includes("show profile") ||
      q.includes("who is fathi")
    ) {
      openApp("core-profile");
      appendAssistantMessage({
        mode: "internal",
        content: `Opened CORE PROFILE for ${OWNER_PROFILE.fullName} (${OWNER_PROFILE.title}, ${OWNER_PROFILE.location}).`,
        actionLabel: "Focus Core Profile",
        actionAppId: "core-profile",
      });
      return true;
    }

    if (
      q === "show my projects" ||
      q.includes("show projects") ||
      q.includes("open projects")
    ) {
      openApp("projects-explorer");
      appendAssistantMessage({
        mode: "internal",
        content: `Opened EXECUTABLE PROJECTS. Primary featured project: ShopSprint (${PROJECTS[0].category}) — Live Demo available at ${PROJECTS[0].liveDemoUrl}.`,
        actionLabel: "Focus Projects Explorer",
        actionAppId: "projects-explorer",
      });
      return true;
    }

    if (q.includes("shopsprint")) {
      const shop = PROJECTS[0];
      openApp("projects-explorer", { projectId: shop.id });
      appendAssistantMessage({
        mode: "internal",
        content: `ShopSprint is an ${shop.category}: ${shop.shortDescription}\n\nTech Stack: ${shop.technologies.join(
          ", "
        )}.\nLive Demo: ${shop.liveDemoUrl}`,
        actionLabel: "Open ShopSprint Details",
        actionAppId: "projects-explorer",
        externalUrl: shop.liveDemoUrl,
      });
      return true;
    }

    if (
      q === "open my resume" ||
      q.includes("open resume") ||
      q.includes("show resume") ||
      q.includes("experience")
    ) {
      openApp("resume-experience");
      appendAssistantMessage({
        mode: "internal",
        content:
          "Opened EMPLOYMENT HISTORY LEDGER with Fathi's Freelance Software Development profile and 2026 Education record.",
        actionLabel: "Focus Resume",
        actionAppId: "resume-experience",
      });
      return true;
    }

    if (
      q === "show my skills" ||
      q.includes("what technologies") ||
      q.includes("tech stack") ||
      q.includes("open skills")
    ) {
      openApp("skills-center");
      const summary = SKILL_CATEGORIES.map(
        (cat) => `• ${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`
      ).join("\n");
      appendAssistantMessage({
        mode: "internal",
        content: `Opened TECHNOLOGY CONSTELLATIONS.\n\n${summary}`,
        actionLabel: "Focus Skills Center",
        actionAppId: "skills-center",
      });
      return true;
    }

    if (
      q.includes("contact") ||
      q.includes("email") ||
      q.includes("hire") ||
      q.includes("reach fathi")
    ) {
      openApp("contact-center");
      appendAssistantMessage({
        mode: "internal",
        content: `Opened ESTABLISH UPLINKS.\nEmail: ${OWNER_PROFILE.email}\nLocation: ${OWNER_PROFILE.location}\nGitHub: ${OWNER_PROFILE.github}\nLinkedIn: ${OWNER_PROFILE.linkedin}`,
        actionLabel: "Focus Contact Center",
        actionAppId: "contact-center",
      });
      return true;
    }

    if (q === "open github" || q === "github") {
      window.open(OWNER_PROFILE.github, "_blank", "noopener,noreferrer");
      appendAssistantMessage({
        mode: "internal",
        content: `Launching Fathi Quandil's GitHub profile: ${OWNER_PROFILE.github}`,
        externalUrl: OWNER_PROFILE.github,
      });
      return true;
    }

    if (q === "open linkedin" || q === "linkedin") {
      window.open(OWNER_PROFILE.linkedin, "_blank", "noopener,noreferrer");
      appendAssistantMessage({
        mode: "internal",
        content: `Launching Fathi Quandil's LinkedIn profile: ${OWNER_PROFILE.linkedin}`,
        externalUrl: OWNER_PROFILE.linkedin,
      });
      return true;
    }

    return false;
  };

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setApiNotice(null);

    // First evaluate deterministic OS commands
    if (tryInternalCommand(query)) {
      return;
    }

    // Hybrid Layer B: Real backend AI endpoint
    setIsLoading(true);
    try {
      const history = messages.slice(-8).map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, history }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        configured?: boolean;
      };

      if (!res.ok) {
        if (res.status === 503 && data.configured === false) {
          setApiNotice(
            "Cloud AI key is not configured on the server. Internal Portfolio OS commands still work."
          );
          appendAssistantMessage({
            mode: "system",
            content:
              "Cloud AI API is currently unconfigured (missing server GEMINI_API_KEY or OPENAI_API_KEY). You can still use all internal OS commands such as 'Show my projects', 'What technologies do I use?', 'Open my resume', 'How can I contact Fathi?', or 'Activate Developer Mode'.",
          });
        } else {
          appendAssistantMessage({
            mode: "system",
            content: data.error || "Unable to reach AI endpoint right now.",
          });
        }
        return;
      }

      appendAssistantMessage({
        mode: "ai",
        content: data.reply || "No response received.",
      });
    } catch {
      appendAssistantMessage({
        mode: "system",
        content:
          "Network error reaching /api/ai. Internal Portfolio OS commands remain available.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearConversation = () => {
    setApiNotice(null);
    setMessages([
      {
        id: "reset",
        role: "assistant",
        mode: "internal",
        content: "Conversation cleared. Ready for commands or questions about Fathi Quandil.",
      },
    ]);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-purple-400/20 bg-slate-900/75 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-purple-200">
          <Bot className="h-4 w-4 text-purple-300" />
          <span>HYBRID ENGINE: INTERNAL COMMANDS + CLOUD AI</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDeveloperMode(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/20 cursor-pointer"
          >
            <Code2 className="h-3.5 w-3.5" />
            Dev Mode
          </button>
          <button
            type="button"
            onClick={clearConversation}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-slate-300 hover:border-rose-400/40 hover:text-rose-200 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      {apiNotice && (
        <div className="flex items-center gap-2 border-b border-amber-400/25 bg-amber-500/10 px-4 py-2 font-mono text-[11px] text-amber-200">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          <span>{apiNotice}</span>
        </div>
      )}

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-800/80 bg-slate-950/60 px-4 py-2.5">
        {SUGGESTED_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendMessage(prompt)}
            className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/20 cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-purple-300" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Log */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl border px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                msg.role === "user"
                  ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-50"
                  : msg.mode === "system"
                  ? "border-amber-400/35 bg-amber-500/10 text-amber-100"
                  : "border-purple-400/30 bg-slate-900/85 text-slate-200"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-purple-300">
                  <span>FATHI AI</span>
                  {msg.mode && (
                    <span className="rounded border border-purple-400/30 px-1.5 py-0.2 text-[9px]">
                      {msg.mode === "internal"
                        ? "OS COMMAND"
                        : msg.mode === "ai"
                        ? "CLOUD AI"
                        : "SYSTEM"}
                    </span>
                  )}
                </div>
              )}

              <p className="whitespace-pre-wrap">{msg.content}</p>

              {(msg.actionAppId || msg.externalUrl) && (
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {msg.actionAppId && (
                    <button
                      type="button"
                      onClick={() => openApp(msg.actionAppId!)}
                      className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                    >
                      {msg.actionLabel || "Open Window"}
                    </button>
                  )}
                  {msg.externalUrl && (
                    <a
                      href={msg.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-200 hover:bg-emerald-500/25"
                    >
                      Open Link
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-purple-400/30 bg-slate-900/85 px-3.5 py-2.5 font-mono text-xs text-purple-200">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              <span>Processing neural query...</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage();
        }}
        className="flex items-center gap-2 border-t border-slate-800 bg-slate-950/90 p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Fathi, ShopSprint, skills, or type an OS command..."
          className="h-10 flex-1 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 font-mono text-xs text-slate-100 placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-purple-400/50 bg-purple-500/20 px-4 font-mono text-xs font-semibold text-purple-100 transition hover:bg-purple-500/30 disabled:opacity-45 cursor-pointer"
        >
          <Send className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}
