"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import type { editor } from "monaco-editor";
import {
  AlertCircle,
  Check,
  Code2,
  Eye,
  FileCode2,
  FolderOpen,
  LogOut,
  RefreshCw,
  RotateCcw,
  Save,
  Sparkles,
  X,
} from "lucide-react";
import { useOS } from "@/context/OSContext";
import { INITIAL_DEV_FILES } from "@/data/devWorkspace";
import { DevFile } from "@/types/os";
import { LivePreview } from "@/components/dev/LivePreview";

const DEV_STORAGE_KEY = "fathios_dev_workspace_v1";

export function DeveloperMode() {
  const { setDeveloperMode, isMobileViewport } = useOS();

  const [files, setFiles] = useState<DevFile[]>(INITIAL_DEV_FILES);
  const [savedSnapshot, setSavedSnapshot] = useState<Record<string, string>>(() =>
    Object.fromEntries(INITIAL_DEV_FILES.map((f) => [f.path, f.content]))
  );
  const [openTabs, setOpenTabs] = useState<string[]>([
    "src/Portfolio.tsx",
    "src/components/About.tsx",
    "src/styles/theme.css",
  ]);
  const [activePath, setActivePath] = useState<string>("src/Portfolio.tsx");
  const [compileError, setCompileError] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [mobilePane, setMobilePane] = useState<"files" | "editor" | "preview">("editor");
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);

  // Restore saved workspace edits if any
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DEV_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, string>;
        setFiles((prev) =>
          prev.map((f) =>
            typeof parsed[f.path] === "string" ? { ...f, content: parsed[f.path] } : f
          )
        );
        setSavedSnapshot((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const activeFile = useMemo(
    () => files.find((f) => f.path === activePath) ?? files[0],
    [files, activePath]
  );

  const folders = useMemo(() => {
    const groups = new Map<string, DevFile[]>();
    for (const file of files) {
      const list = groups.get(file.folder) ?? [];
      list.push(file);
      groups.set(file.folder, list);
    }
    return Array.from(groups.entries());
  }, [files]);

  const handleSelectFile = (path: string) => {
    if (!openTabs.includes(path)) {
      setOpenTabs((prev) => [...prev, path]);
    }
    setActivePath(path);
    if (isMobileViewport) setMobilePane("editor");
  };

  const handleCloseTab = (path: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenTabs((prev) => {
      const next = prev.filter((p) => p !== path);
      if (activePath === path && next.length > 0) {
        setActivePath(next[next.length - 1]);
      }
      return next;
    });
  };

  const handleCodeChange = (value: string | undefined) => {
    if (value === undefined || !activeFile) return;
    setFiles((prev) =>
      prev.map((f) => (f.path === activeFile.path ? { ...f, content: value } : f))
    );
  };

  const handleSaveWorkspace = useCallback(() => {
    const map = Object.fromEntries(files.map((f) => [f.path, f.content]));
    try {
      localStorage.setItem(DEV_STORAGE_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
    setSavedSnapshot(map);
    setRefreshKey((k) => k + 1);
    setSaveFeedback("Saved to workspace");
    setTimeout(() => setSaveFeedback(null), 1800);
  }, [files]);

  const handleFormatCode = () => {
    editorRef.current?.getAction("editor.action.formatDocument")?.run();
  };

  const handleResetWorkspace = () => {
    setFiles(INITIAL_DEV_FILES);
    const defaults = Object.fromEntries(INITIAL_DEV_FILES.map((f) => [f.path, f.content]));
    setSavedSnapshot(defaults);
    try {
      localStorage.removeItem(DEV_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setRefreshKey((k) => k + 1);
    setSaveFeedback("Workspace reset");
    setTimeout(() => setSaveFeedback(null), 1800);
  };

  const handleEditorMount: OnMount = (editorInstance, monaco) => {
    editorRef.current = editorInstance;

    // Configure TypeScript diagnostics cleanly for virtual workspace
    monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
      jsx: monaco.languages.typescript.JsxEmit.React,
      target: monaco.languages.typescript.ScriptTarget.ES2020,
      allowNonTsExtensions: true,
      noEmit: true,
    });
    monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
      noSemanticValidation: true,
      noSyntaxValidation: false,
    });

    editorInstance.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      handleSaveWorkspace();
    });
  };

  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#030712] text-slate-100">
      {/* Top IDE Bar */}
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-cyan-400/25 bg-slate-950 px-3 py-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
            <Code2 className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs sm:text-sm font-bold text-white">
                FATHI OS // DEVELOPER MODE
              </span>
              <span className="hidden sm:inline-block rounded border border-cyan-400/30 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                MONACO IDE
              </span>
            </div>
            <p className="hidden md:block font-mono text-[10px] text-slate-400">
              Edit React/TypeScript & CSS workspace files with real-time isolated sandbox preview
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {saveFeedback && (
            <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-1 font-mono text-[11px] text-emerald-200">
              <Check className="h-3 w-3" />
              {saveFeedback}
            </span>
          )}

          <button
            type="button"
            onClick={handleFormatCode}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-200 hover:border-cyan-400/50 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-purple-300" />
            Format
          </button>

          <button
            type="button"
            onClick={handleSaveWorkspace}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/45 bg-cyan-500/15 px-2.5 py-1.5 font-mono text-xs font-semibold text-cyan-100 hover:bg-cyan-500/25 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            Save
          </button>

          <button
            type="button"
            onClick={() => setRefreshKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-200 hover:border-emerald-400/50 cursor-pointer"
            title="Refresh Isolated Live Preview"
          >
            <RefreshCw className="h-3.5 w-3.5 text-emerald-300" />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleResetWorkspace}
            className="hidden md:inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:border-amber-400/50 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>

          <button
            type="button"
            onClick={() => setDeveloperMode(false)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/45 bg-rose-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-rose-100 hover:bg-rose-500/25 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            Exit Dev Mode
          </button>
        </div>
      </header>

      {/* Mobile Pane Switcher */}
      {isMobileViewport && (
        <div className="grid grid-cols-3 border-b border-slate-800 bg-slate-950 font-mono text-xs">
          {(
            [
              { id: "files", label: "Explorer", icon: FolderOpen },
              { id: "editor", label: "Editor", icon: FileCode2 },
              { id: "preview", label: "Preview", icon: Eye },
            ] as const
          ).map((pane) => {
            const Icon = pane.icon;
            return (
              <button
                key={pane.id}
                type="button"
                onClick={() => setMobilePane(pane.id)}
                className={`flex items-center justify-center gap-1.5 py-2.5 border-b-2 transition cursor-pointer ${
                  mobilePane === pane.id
                    ? "border-cyan-400 bg-cyan-500/10 text-cyan-200"
                    : "border-transparent text-slate-400"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {pane.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Main 3-Pane IDE Body */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Sidebar: File Explorer */}
        {(!isMobileViewport || mobilePane === "files") && (
          <aside
            aria-label="Workspace File Explorer"
            className={`${
              isMobileViewport ? "w-full" : "w-60 shrink-0"
            } overflow-y-auto border-r border-slate-800 bg-[#050a18] p-3 font-mono text-xs`}
          >
            <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-wider text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FolderOpen className="h-3.5 w-3.5 text-cyan-400" />
                EXPLORER
              </span>
              <span className="text-[10px] text-slate-500">portfolio-os</span>
            </div>

            <div className="space-y-3">
              {folders.map(([folder, folderFiles]) => (
                <div key={folder}>
                  <p className="mb-1 px-1.5 text-[11px] font-semibold text-slate-400">
                    {folder}/
                  </p>
                  <div className="space-y-0.5">
                    {folderFiles.map((file) => {
                      const isActive = activeFile?.path === file.path;
                      const isDirty = savedSnapshot[file.path] !== file.content;
                      return (
                        <button
                          key={file.path}
                          type="button"
                          onClick={() => handleSelectFile(file.path)}
                          className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition cursor-pointer ${
                            isActive
                              ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/35"
                              : "text-slate-300 hover:bg-slate-900 border border-transparent"
                          }`}
                        >
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <FileCode2
                              className={`h-3.5 w-3.5 shrink-0 ${
                                file.language === "css"
                                  ? "text-purple-300"
                                  : "text-cyan-300"
                              }`}
                            />
                            <span className="truncate">{file.name}</span>
                          </span>
                          {isDirty && (
                            <span
                              title="Unsaved changes"
                              className="h-2 w-2 shrink-0 rounded-full bg-amber-400"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </aside>
        )}

        {/* Center: Monaco Editor */}
        {(!isMobileViewport || mobilePane === "editor") && (
          <div className="flex min-w-0 flex-1 flex-col border-r border-slate-800 bg-[#0b1020]">
            {/* Open Tabs */}
            <div className="flex items-center overflow-x-auto border-b border-slate-800 bg-slate-950/90">
              {openTabs.map((tabPath) => {
                const file = files.find((f) => f.path === tabPath);
                if (!file) return null;
                const isActive = activeFile?.path === tabPath;
                const isDirty = savedSnapshot[file.path] !== file.content;
                return (
                  <div
                    key={tabPath}
                    onClick={() => setActivePath(tabPath)}
                    className={`group flex shrink-0 cursor-pointer items-center gap-2 border-r border-slate-800 px-3 py-2 font-mono text-xs transition ${
                      isActive
                        ? "border-t-2 border-t-cyan-400 bg-[#0b1020] text-cyan-100"
                        : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                    }`}
                  >
                    <span>{file.name}</span>
                    {isDirty && <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />}
                    {openTabs.length > 1 && (
                      <button
                        type="button"
                        aria-label={`Close ${file.name}`}
                        onClick={(e) => handleCloseTab(tabPath, e)}
                        className="rounded p-0.5 text-slate-500 hover:bg-slate-800 hover:text-slate-200 cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Editor Surface */}
            <div className="min-h-0 flex-1">
              {activeFile && (
                <Editor
                  height="100%"
                  path={activeFile.path}
                  language={activeFile.language}
                  value={activeFile.content}
                  onChange={handleCodeChange}
                  onMount={handleEditorMount}
                  theme="vs-dark"
                  options={{
                    minimap: { enabled: false },
                    fontSize: 13,
                    fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
                    lineNumbers: "on",
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: "on",
                    padding: { top: 12 },
                  }}
                />
              )}
            </div>
          </div>
        )}

        {/* Right: Isolated Live Preview */}
        {(!isMobileViewport || mobilePane === "preview") && (
          <div
            className={`${
              isMobileViewport ? "w-full" : "w-[42%] min-w-[340px]"
            } flex flex-col`}
          >
            <LivePreview
              files={files}
              refreshKey={refreshKey}
              onCompileError={setCompileError}
            />
          </div>
        )}
      </div>

      {/* Status Bar */}
      <footer className="flex items-center justify-between border-t border-slate-800 bg-slate-950 px-3 py-1 font-mono text-[11px]">
        <div className="flex items-center gap-3">
          {compileError ? (
            <span className="inline-flex items-center gap-1.5 text-rose-400">
              <AlertCircle className="h-3.5 w-3.5" />
              Compile error detected
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-emerald-300">
              <Check className="h-3.5 w-3.5" />
              0 Errors · Preview Synced
            </span>
          )}
          <span className="hidden sm:inline text-slate-500">{activeFile?.path}</span>
        </div>

        <span className="text-slate-500">
          Ctrl/Cmd + S to Save · Isolated Sandbox Enabled
        </span>
      </footer>
    </div>
  );
}
