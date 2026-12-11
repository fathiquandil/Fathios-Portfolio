export type AppId =
  | "core-profile"
  | "ai-assistant"
  | "projects-explorer"
  | "diagnostics-terminal"
  | "skills-center"
  | "resume-experience"
  | "contact-center"
  | "os-settings"
  | "recycle-bin";

export type OSThemeId = "cosmic-slate" | "aurora-mint" | "matrix-terminal";

export type AnimationIntensity = "full" | "balanced" | "minimal";

export interface WindowBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface WindowState {
  id: string;
  appId: AppId;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  minWidth: number;
  minHeight: number;
  isMinimized: boolean;
  isMaximized: boolean;
  prevBounds?: WindowBounds;
  zIndex: number;
  props?: Record<string, unknown>;
}

export interface DesktopIconPosition {
  appId: AppId;
  x: number;
  y: number;
}

export interface AppDefinition {
  id: AppId;
  name: string;
  windowTitle: string;
  description: string;
  defaultWidth: number;
  defaultHeight: number;
  minWidth: number;
  minHeight: number;
  accent: "cyan" | "green" | "purple";
}

export interface OSSettings {
  theme: OSThemeId;
  soundEnabled: boolean;
  animationIntensity: AnimationIntensity;
  reducedMotion: boolean;
  backgroundAnimation: boolean;
  cursorEffects: boolean;
  lightweightMode: boolean;
  educationDegree: string;
  educationSpecialization: string;
}

export interface SkillItem {
  name: string;
  tag: string;
  summary: string;
  illustrativeLevel: number; // Strictly illustrative visual indicator only
}

export interface SkillCategory {
  id: "frontend" | "backend" | "databases" | "tools";
  title: string;
  accent: "cyan" | "green" | "purple";
  skills: SkillItem[];
}

export type ProjectCategory =
  | "Full Applications"
  | "Web Experiences"
  | "Experiments & Personal";

export interface ProjectFeatureGroup {
  label: string;
  status: "implemented" | "architecture";
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  status: string;

  // Project display settings
  image?: string;
  isCurrent?: boolean;
  isFeatured?: boolean;
  createdAt: string;

  shortDescription: string;
  overview: string;

  problemAndSolution: {
    problem: string;
    solution: string;
  };

  architectureOverview: string[];
  stack: {
    group: string;
    technologies: string[];
  }[];
  technologies: string[];
  featureGroups: ProjectFeatureGroup[];
  liveDemoUrl?: string;
  repositoryUrl?: string;
  screenshots: {
    title: string;
    caption: string;
    highlights: string[];
  }[];
  consoleLogs: string[];
}


export interface ExperienceEntry {
  id: string;
  role: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface RecycleBinEntry {
  id: string;
  name: string;
  type: string;
  size: string;
  deletedAt: string;
  note: string;
  restorableTo?: AppId;
}

export interface DevFile {
  path: string;
  name: string;
  folder: string;
  language: "typescript" | "css" | "json";
  content: string;
  previewEntry?: boolean;
}
