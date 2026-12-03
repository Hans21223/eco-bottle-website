import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const SETTINGS_STORAGE_KEY = 'eco-bottle-settings-v1';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';
export type FontScale = 'sm' | 'md' | 'lg' | 'xl';
export type AccentTheme = 'emerald' | 'teal' | 'amber';

export interface SiteSettings {
  theme: ThemeMode;
  fontScale: FontScale;
  accent: AccentTheme;
  highContrast: boolean;
  reduceMotion: boolean;
  showReadingProgress: boolean;
  soundEnabled: boolean;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  theme: 'light',
  fontScale: 'md',
  accent: 'emerald',
  highContrast: false,
  reduceMotion: false,
  showReadingProgress: true,
  soundEnabled: true,
};

function sanitizeSettings(raw: unknown): SiteSettings {
  if (!raw || typeof raw !== 'object') return DEFAULT_SETTINGS;
  const obj = raw as Record<string, unknown>;

  const theme: ThemeMode =
    obj.theme === 'light' || obj.theme === 'dark' || obj.theme === 'system'
      ? obj.theme
      : DEFAULT_SETTINGS.theme;

  const fontScale: FontScale =
    obj.fontScale === 'sm' ||
    obj.fontScale === 'md' ||
    obj.fontScale === 'lg' ||
    obj.fontScale === 'xl'
      ? obj.fontScale
      : DEFAULT_SETTINGS.fontScale;

  const accent: AccentTheme =
    obj.accent === 'emerald' || obj.accent === 'teal' || obj.accent === 'amber'
      ? obj.accent
      : DEFAULT_SETTINGS.accent;

  return {
    theme,
    fontScale,
    accent,
    highContrast:
      typeof obj.highContrast === 'boolean' ? obj.highContrast : DEFAULT_SETTINGS.highContrast,
    reduceMotion:
      typeof obj.reduceMotion === 'boolean' ? obj.reduceMotion : DEFAULT_SETTINGS.reduceMotion,
    showReadingProgress:
      typeof obj.showReadingProgress === 'boolean'
        ? obj.showReadingProgress
        : DEFAULT_SETTINGS.showReadingProgress,
    soundEnabled:
      typeof obj.soundEnabled === 'boolean' ? obj.soundEnabled : DEFAULT_SETTINGS.soundEnabled,
  };
}

function loadInitialSettings(): SiteSettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const stored = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!stored) return DEFAULT_SETTINGS;
    return sanitizeSettings(JSON.parse(stored));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export interface SettingsContextValue {
  settings: SiteSettings;
  resolvedTheme: ResolvedTheme;
  isProjectorPresetActive: boolean;
  updateSettings: (partial: Partial<SiteSettings>) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setFontScale: (fontScale: FontScale) => void;
  setAccent: (accent: AccentTheme) => void;
  setHighContrast: (enabled: boolean) => void;
  setReduceMotion: (enabled: boolean) => void;
  setShowReadingProgress: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
  applyProjectorPreset: () => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(loadInitialSettings);
  const [systemDark, setSystemDark] = useState<boolean>(getSystemPrefersDark);

  // React dynamically to OS dark-mode changes when theme === 'system'
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (event: MediaQueryListEvent) => setSystemDark(event.matches);

    setSystemDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const resolvedTheme: ResolvedTheme = useMemo(() => {
    if (settings.theme === 'system') {
      return systemDark ? 'dark' : 'light';
    }
    return settings.theme;
  }, [settings.theme, systemDark]);

  // Apply DOM attributes, .dark class, theme-color meta, and persist to localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.setAttribute('data-font-scale', settings.fontScale);
    root.setAttribute('data-accent', settings.accent);
    root.setAttribute('data-contrast', settings.highContrast ? 'high' : 'normal');
    root.setAttribute('data-motion', settings.reduceMotion ? 'reduced' : 'normal');

    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.content = resolvedTheme === 'dark' ? '#07120F' : '#0B4F3A';
    }

    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota or private-mode failures
    }
  }, [settings, resolvedTheme]);

  const updateSettings = useCallback((partial: Partial<SiteSettings>) => {
    setSettings((prev) => sanitizeSettings({ ...prev, ...partial }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setSettings((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setSettings((prev) => {
      const currentIsDark =
        prev.theme === 'dark' || (prev.theme === 'system' && getSystemPrefersDark());
      return { ...prev, theme: currentIsDark ? 'light' : 'dark' };
    });
  }, []);

  const setFontScale = useCallback((fontScale: FontScale) => {
    setSettings((prev) => ({ ...prev, fontScale }));
  }, []);

  const setAccent = useCallback((accent: AccentTheme) => {
    setSettings((prev) => ({ ...prev, accent }));
  }, []);

  const setHighContrast = useCallback((highContrast: boolean) => {
    setSettings((prev) => ({ ...prev, highContrast }));
  }, []);

  const setReduceMotion = useCallback((reduceMotion: boolean) => {
    setSettings((prev) => ({ ...prev, reduceMotion }));
  }, []);

  const setShowReadingProgress = useCallback((showReadingProgress: boolean) => {
    setSettings((prev) => ({ ...prev, showReadingProgress }));
  }, []);

  const setSoundEnabled = useCallback((soundEnabled: boolean) => {
    setSettings((prev) => ({ ...prev, soundEnabled }));
  }, []);

  const applyProjectorPreset = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      fontScale: 'lg',
      highContrast: true,
      showReadingProgress: true,
    }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
  }, []);

  const isProjectorPresetActive =
    settings.fontScale === 'lg' && settings.highContrast && settings.showReadingProgress;

  const value = useMemo<SettingsContextValue>(
    () => ({
      settings,
      resolvedTheme,
      isProjectorPresetActive,
      updateSettings,
      setTheme,
      toggleTheme,
      setFontScale,
      setAccent,
      setHighContrast,
      setReduceMotion,
      setShowReadingProgress,
      setSoundEnabled,
      applyProjectorPreset,
      resetSettings,
    }),
    [
      settings,
      resolvedTheme,
      isProjectorPresetActive,
      updateSettings,
      setTheme,
      toggleTheme,
      setFontScale,
      setAccent,
      setHighContrast,
      setReduceMotion,
      setShowReadingProgress,
      setSoundEnabled,
      applyProjectorPreset,
      resetSettings,
    ]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
};

export function useSettings(): SettingsContextValue {
  const ctx = useContext(SettingsContext);
  if (!ctx) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return ctx;
}
