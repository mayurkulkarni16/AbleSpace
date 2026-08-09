'use client';

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark';
export type AccentColor = 'amber' | 'blue' | 'pink' | 'rose' | 'emerald' | 'black';

export const ACCENT_COLORS: AccentColor[] = ['amber', 'blue', 'pink', 'rose', 'emerald', 'black'];

export const THEME_MODE_STORAGE_KEY = 'ablespace-theme-mode';
export const THEME_ACCENT_STORAGE_KEY = 'ablespace-theme-accent';
export const DEFAULT_THEME_MODE: ThemeMode = 'light';
export const DEFAULT_ACCENT_COLOR: AccentColor = 'blue';

interface ThemeContextValue {
  mode: ThemeMode;
  accent: AccentColor;
  setMode: (mode: ThemeMode) => void;
  setAccent: (accent: AccentColor) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeAttributes(mode: ThemeMode, accent: AccentColor) {
  const root = document.documentElement;
  root.setAttribute('data-mode', mode);
  root.setAttribute('data-accent', accent);
}

// Lazy initializers read what the pre-hydration inline script (ThemeScript)
// already applied to <html>, so client state matches the DOM on first render
// without an extra effect-triggered re-render.
function readInitialMode(): ThemeMode {
  if (typeof document === 'undefined') return DEFAULT_THEME_MODE;
  const domMode = document.documentElement.getAttribute('data-mode');
  return domMode === 'light' || domMode === 'dark' ? domMode : DEFAULT_THEME_MODE;
}

function readInitialAccent(): AccentColor {
  if (typeof document === 'undefined') return DEFAULT_ACCENT_COLOR;
  const domAccent = document.documentElement.getAttribute('data-accent');
  return domAccent && (ACCENT_COLORS as string[]).includes(domAccent)
    ? (domAccent as AccentColor)
    : DEFAULT_ACCENT_COLOR;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(readInitialMode);
  const [accent, setAccentState] = useState<AccentColor>(readInitialAccent);

  const setMode = (next: ThemeMode) => {
    setModeState(next);
    window.localStorage.setItem(THEME_MODE_STORAGE_KEY, next);
    applyThemeAttributes(next, accent);
  };

  const setAccent = (next: AccentColor) => {
    setAccentState(next);
    window.localStorage.setItem(THEME_ACCENT_STORAGE_KEY, next);
    applyThemeAttributes(mode, next);
  };

  const toggleMode = () => setMode(mode === 'light' ? 'dark' : 'light');

  const value = useMemo(
    () => ({ mode, accent, setMode, setAccent, toggleMode }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [mode, accent],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
