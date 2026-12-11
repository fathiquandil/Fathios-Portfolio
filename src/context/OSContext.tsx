
"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  APPS,
  DESKTOP_APP_ORDER,
  INITIAL_RECYCLE_BIN,
  OWNER_PROFILE,
} from "@/data/portfolio";
import {
  AppId,
  DesktopIconPosition,
  OSSettings,
  RecycleBinEntry,
  WindowBounds,
  WindowState,
} from "@/types/os";
import { playOSSound } from "@/utils/sound";

const SETTINGS_STORAGE_KEY = "fathios_settings_v1";
const ICONS_STORAGE_KEY = "fathios_desktop_icons_v1";

const DEFAULT_SETTINGS: OSSettings = {
  theme: "cosmic-slate",
  soundEnabled: false,
  animationIntensity: "full",
  reducedMotion: false,
  backgroundAnimation: true,
  cursorEffects: true,
  lightweightMode: false,
  educationDegree: OWNER_PROFILE.education.defaultDegree,
  educationSpecialization: OWNER_PROFILE.education.defaultSpecialization,
};

function computeDefaultIconPositions(): DesktopIconPosition[] {
  const startX = 20;
  const startY = 20;
  const colWidth = 108;
  const rowHeight = 104;

  return DESKTOP_APP_ORDER.map((appId, index) => {
    const col = Math.floor(index / 5);
    const row = index % 5;

    return {
      appId: appId as AppId,
      x: startX + col * colWidth,
      y: startY + row * rowHeight,
    };
  });
}

function clampWindowBounds(
  bounds: WindowBounds,
  minW = 360,
  minH = 300
): WindowBounds {
  if (typeof window === "undefined") return bounds;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const taskbarHeight = 52;

  const maxW = Math.max(300, vw - 16);
  const maxH = Math.max(260, vh - taskbarHeight - 16);

  const width = Math.min(
    Math.max(bounds.width, Math.min(minW, maxW)),
    maxW
  );

  const height = Math.min(
    Math.max(bounds.height, Math.min(minH, maxH)),
    maxH
  );

  const x = Math.min(
    Math.max(8, bounds.x),
    Math.max(8, vw - width - 8)
  );

  const y = Math.min(
    Math.max(8, bounds.y),
    Math.max(8, vh - taskbarHeight - height - 8)
  );

  return { x, y, width, height };
}

interface OSContextValue {
  windows: WindowState[];
  activeWindowId: string | null;
  openApp: (appId: AppId, props?: Record<string, unknown>) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  toggleMaximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  updateWindowBounds: (id: string, bounds: WindowBounds) => void;
  handleTaskbarClick: (id: string) => void;

  settings: OSSettings;
  updateSettings: (partial: Partial<OSSettings>) => void;
  resetSettings: () => void;

  isStartMenuOpen: boolean;
  setStartMenuOpen: (open: boolean) => void;
  toggleStartMenu: () => void;

  isDeveloperMode: boolean;
  setDeveloperMode: (enabled: boolean) => void;

  isBooted: boolean;
  skipBoot: (rememberSession?: boolean) => void;
  completeBoot: (rememberSession?: boolean) => void;
  rebootOS: () => void;

  iconPositions: DesktopIconPosition[];
  updateIconPosition: (appId: AppId, x: number, y: number) => void;
  resetIconPositions: () => void;

  selectedIcon: AppId | null;
  setSelectedIcon: (appId: AppId | null) => void;

  recycleBinItems: RecycleBinEntry[];
  restoreRecycleItem: (id: string) => void;
  emptyRecycleBin: () => void;
  resetRecycleBin: () => void;

  isMobileViewport: boolean;
  effectiveReducedMotion: boolean;
}

const OSContext = createContext<OSContextValue | null>(null);

export function OSProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [windows, setWindows] = useState<WindowState[]>([]);
  const [activeWindowId, setActiveWindowId] = useState<string | null>(null);

  const zIndexRef = useRef<number>(20);
  const windowsRef = useRef<WindowState[]>(windows);

  useEffect(() => {
    windowsRef.current = windows;
  }, [windows]);

  const [settings, setSettings] = useState<OSSettings>(DEFAULT_SETTINGS);
  const [isStartMenuOpen, setStartMenuOpen] = useState(false);
  const [isDeveloperMode, setDeveloperModeState] = useState(false);
  const [isBooted, setIsBooted] = useState(false);

  const [iconPositions, setIconPositions] = useState<DesktopIconPosition[]>(
    computeDefaultIconPositions
  );

  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);

  const [recycleBinItems, setRecycleBinItems] =
    useState<RecycleBinEntry[]>(INITIAL_RECYCLE_BIN);

  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [systemPrefersReducedMotion, setSystemPrefersReducedMotion] =
    useState(false);

  // Load saved settings and icon positions.
  // Boot state is intentionally not saved.
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem(SETTINGS_STORAGE_KEY);

      if (savedSettings) {
        const parsed = JSON.parse(savedSettings) as Partial<OSSettings>;
        setSettings((prev) => ({ ...prev, ...parsed }));
      }

      const savedIcons = localStorage.getItem(ICONS_STORAGE_KEY);

      if (savedIcons) {
        const parsed = JSON.parse(savedIcons) as DesktopIconPosition[];

        if (
          Array.isArray(parsed) &&
          parsed.length === DESKTOP_APP_ORDER.length
        ) {
          setIconPositions(parsed);
        }
      }
    } catch {
      // Ignore storage failures.
    }

    const mqMobile = window.matchMedia("(max-width: 767px)");
    const mqMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const syncViewport = () => {
      setIsMobileViewport(mqMobile.matches);
    };

    const syncMotion = () => {
      setSystemPrefersReducedMotion(mqMotion.matches);
    };

    syncViewport();
    syncMotion();

    mqMobile.addEventListener("change", syncViewport);
    mqMotion.addEventListener("change", syncMotion);

    const handleResize = () => {
      setWindows((prev) =>
        prev.map((win) => {
          if (win.isMaximized) return win;

          const clamped = clampWindowBounds(
            {
              x: win.x,
              y: win.y,
              width: win.width,
              height: win.height,
            },
            win.minWidth,
            win.minHeight
          );

          return { ...win, ...clamped };
        })
      );
    };

    window.addEventListener("resize", handleResize);

    return () => {
      mqMobile.removeEventListener("change", syncViewport);
      mqMotion.removeEventListener("change", syncMotion);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Apply active theme to the root HTML element.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", settings.theme);

    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(settings)
      );
    } catch {
      // Ignore storage errors.
    }
  }, [settings]);

  const effectiveReducedMotion =
    settings.reducedMotion ||
    settings.lightweightMode ||
    settings.animationIntensity === "minimal" ||
    systemPrefersReducedMotion;

  const updateSettings = useCallback(
    (partial: Partial<OSSettings>) => {
      setSettings((prev) => ({ ...prev, ...partial }));
    },
    []
  );

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  // Complete boot without saving its state to session storage.
  const completeBoot = useCallback(
    (_rememberSession = false) => {
      playOSSound("boot", settings.soundEnabled);
      setIsBooted(true);
    },
    [settings.soundEnabled]
  );

  const skipBoot = useCallback(
    (_rememberSession = false) => {
      completeBoot();
    },
    [completeBoot]
  );

  const rebootOS = useCallback(() => {
    setStartMenuOpen(false);
    setDeveloperModeState(false);
    setWindows([]);
    setActiveWindowId(null);
    setIsBooted(false);
  }, []);

  const setDeveloperMode = useCallback(
    (enabled: boolean) => {
      setStartMenuOpen(false);
      playOSSound(enabled ? "open" : "close", settings.soundEnabled);
      setDeveloperModeState(enabled);
    },
    [settings.soundEnabled]
  );

  const focusWindow = useCallback((id: string) => {
    const next = ++zIndexRef.current;

    setWindows((prev) =>
      prev.map((w) =>
        w.id === id
          ? { ...w, zIndex: next, isMinimized: false }
          : w
      )
    );

    setActiveWindowId(id);
    setStartMenuOpen(false);
  }, []);

  const openApp = useCallback(
    (appId: AppId, props?: Record<string, unknown>) => {
      setStartMenuOpen(false);
      setDeveloperModeState(false);

      const def = APPS[appId];
      if (!def) return;

      const z = ++zIndexRef.current;

      const existing = windowsRef.current.find(
        (w) => w.appId === appId
      );

      if (existing) {
        setWindows((prev) =>
          prev.map((w) =>
            w.id === existing.id
              ? {
                  ...w,
                  isMinimized: false,
                  zIndex: z,
                  props: props
                    ? { ...w.props, ...props }
                    : w.props,
                }
              : w
          )
        );

        setActiveWindowId(existing.id);
        playOSSound("click", settings.soundEnabled);
        return;
      }

      const offsetIndex = windowsRef.current.length % 6;

      const vw =
        typeof window !== "undefined" ? window.innerWidth : 1280;

      const vh =
        typeof window !== "undefined" ? window.innerHeight : 800;

      const rawX = Math.max(
        240,
        Math.round((vw - def.defaultWidth) / 2) +
          offsetIndex * 24
      );

      const rawY = Math.max(
        24,
        Math.round((vh - def.defaultHeight - 56) / 2) +
          offsetIndex * 22
      );

      const clamped = clampWindowBounds(
        {
          x: rawX,
          y: rawY,
          width: def.defaultWidth,
          height: def.defaultHeight,
        },
        def.minWidth,
        def.minHeight
      );

      const newId = `${appId}-${Date.now()}`;

      const newWindow: WindowState = {
        id: newId,
        appId,
        title: def.windowTitle,
        ...clamped,
        minWidth: def.minWidth,
        minHeight: def.minHeight,
        isMinimized: false,
        isMaximized: false,
        zIndex: z,
        props,
      };

      setWindows((prev) => [...prev, newWindow]);
      setActiveWindowId(newId);
      playOSSound("open", settings.soundEnabled);
    },
    [settings.soundEnabled]
  );

  const closeWindow = useCallback(
    (id: string) => {
      playOSSound("close", settings.soundEnabled);

      setWindows((prev) => {
        const filtered = prev.filter((w) => w.id !== id);

        if (activeWindowId === id) {
          const remainingVisible = filtered
            .filter((w) => !w.isMinimized)
            .sort((a, b) => b.zIndex - a.zIndex);

          setActiveWindowId(remainingVisible[0]?.id ?? null);
        }

        return filtered;
      });
    },
    [activeWindowId, settings.soundEnabled]
  );

  const minimizeWindow = useCallback(
    (id: string) => {
      playOSSound("minimize", settings.soundEnabled);

      setWindows((prev) => {
        const updated = prev.map((w) =>
          w.id === id ? { ...w, isMinimized: true } : w
        );

        if (activeWindowId === id) {
          const topVisible = updated
            .filter((w) => !w.isMinimized && w.id !== id)
            .sort((a, b) => b.zIndex - a.zIndex);

          setActiveWindowId(topVisible[0]?.id ?? null);
        }

        return updated;
      });
    },
    [activeWindowId, settings.soundEnabled]
  );

  const toggleMaximizeWindow = useCallback(
    (id: string) => {
      playOSSound("click", settings.soundEnabled);

      const next = ++zIndexRef.current;

      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;

          if (w.isMaximized && w.prevBounds) {
            const restored = clampWindowBounds(
              w.prevBounds,
              w.minWidth,
              w.minHeight
            );

            return {
              ...w,
              ...restored,
              isMaximized: false,
              prevBounds: undefined,
              zIndex: next,
            };
          }

          return {
            ...w,
            prevBounds: {
              x: w.x,
              y: w.y,
              width: w.width,
              height: w.height,
            },
            isMaximized: true,
            isMinimized: false,
            zIndex: next,
          };
        })
      );

      setActiveWindowId(id);
    },
    [settings.soundEnabled]
  );

  const updateWindowBounds = useCallback(
    (id: string, bounds: WindowBounds) => {
      setWindows((prev) =>
        prev.map((w) => {
          if (w.id !== id) return w;

          const clamped = clampWindowBounds(
            bounds,
            w.minWidth,
            w.minHeight
          );

          return { ...w, ...clamped };
        })
      );
    },
    []
  );

  const handleTaskbarClick = useCallback(
    (id: string) => {
      const target = windows.find((w) => w.id === id);
      if (!target) return;

      if (target.isMinimized) {
        focusWindow(id);
        playOSSound("open", settings.soundEnabled);
      } else if (activeWindowId === id) {
        minimizeWindow(id);
      } else {
        focusWindow(id);
        playOSSound("click", settings.soundEnabled);
      }
    },
    [
      windows,
      activeWindowId,
      focusWindow,
      minimizeWindow,
      settings.soundEnabled,
    ]
  );

  const toggleStartMenu = useCallback(() => {
    playOSSound("click", settings.soundEnabled);
    setStartMenuOpen((prev) => !prev);
  }, [settings.soundEnabled]);

  const updateIconPosition = useCallback(
    (appId: AppId, x: number, y: number) => {
      setIconPositions((prev) => {
        const next = prev.map((item) =>
          item.appId === appId ? { ...item, x, y } : item
        );

        try {
          localStorage.setItem(
            ICONS_STORAGE_KEY,
            JSON.stringify(next)
          );
        } catch {
          // Ignore storage errors.
        }

        return next;
      });
    },
    []
  );

  const resetIconPositions = useCallback(() => {
    const defaults = computeDefaultIconPositions();

    setIconPositions(defaults);

    try {
      localStorage.setItem(
        ICONS_STORAGE_KEY,
        JSON.stringify(defaults)
      );
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const restoreRecycleItem = useCallback((id: string) => {
    setRecycleBinItems((prev) =>
      prev.filter((item) => item.id !== id)
    );
  }, []);

  const emptyRecycleBin = useCallback(() => {
    setRecycleBinItems([]);
  }, []);

  const resetRecycleBin = useCallback(() => {
    setRecycleBinItems(INITIAL_RECYCLE_BIN);
  }, []);

  const value = useMemo<OSContextValue>(
    () => ({
      windows,
      activeWindowId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      updateWindowBounds,
      handleTaskbarClick,

      settings,
      updateSettings,
      resetSettings,

      isStartMenuOpen,
      setStartMenuOpen,
      toggleStartMenu,

      isDeveloperMode,
      setDeveloperMode,

      isBooted,
      skipBoot,
      completeBoot,
      rebootOS,

      iconPositions,
      updateIconPosition,
      resetIconPositions,

      selectedIcon,
      setSelectedIcon,

      recycleBinItems,
      restoreRecycleItem,
      emptyRecycleBin,
      resetRecycleBin,

      isMobileViewport,
      effectiveReducedMotion,
    }),
    [
      windows,
      activeWindowId,
      openApp,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      updateWindowBounds,
      handleTaskbarClick,
      settings,
      updateSettings,
      resetSettings,
      isStartMenuOpen,
      toggleStartMenu,
      isDeveloperMode,
      setDeveloperMode,
      isBooted,
      skipBoot,
      completeBoot,
      rebootOS,
      iconPositions,
      updateIconPosition,
      resetIconPositions,
      selectedIcon,
      recycleBinItems,
      restoreRecycleItem,
      emptyRecycleBin,
      resetRecycleBin,
      isMobileViewport,
      effectiveReducedMotion,
    ]
  );

  return (
    <OSContext.Provider value={value}>
      {children}
    </OSContext.Provider>
  );
}

export function useOS() {
  const ctx = useContext(OSContext);

  if (!ctx) {
    throw new Error("useOS must be used inside OSProvider");
  }

  return ctx;
}
