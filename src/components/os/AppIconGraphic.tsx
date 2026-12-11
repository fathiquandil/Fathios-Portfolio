"use client";

import React from "react";
import {
  Bot,
  Cpu,
  FolderGit2,
  Mail,
  SlidersHorizontal,
  Terminal,
  Trash2,
  UserCheck,
  FileText,
} from "lucide-react";
import { AppId } from "@/types/os";

interface AppIconGraphicProps {
  appId: AppId;
  className?: string;
}

export function AppIconGraphic({ appId, className = "w-6 h-6" }: AppIconGraphicProps) {
  switch (appId) {
    case "core-profile":
      return <UserCheck className={`${className} text-cyan-300`} />;
    case "ai-assistant":
      return <Bot className={`${className} text-purple-300`} />;
    case "projects-explorer":
      return <FolderGit2 className={`${className} text-emerald-300`} />;
    case "diagnostics-terminal":
      return <Terminal className={`${className} text-green-300`} />;
    case "skills-center":
      return <Cpu className={`${className} text-cyan-300`} />;
    case "resume-experience":
      return <FileText className={`${className} text-purple-300`} />;
    case "contact-center":
      return <Mail className={`${className} text-cyan-300`} />;
    case "os-settings":
      return <SlidersHorizontal className={`${className} text-purple-300`} />;
    case "recycle-bin":
      return <Trash2 className={`${className} text-emerald-300`} />;
    default:
      return <Cpu className={className} />;
  }
}
