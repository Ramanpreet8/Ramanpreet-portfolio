import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ColorTheme, ThemeMode } from '../types/portfolio';

export interface ThemeOption {
  id: ColorTheme;
  label: string;
  swatchDark: string;
  swatchLight: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  { id: 'indigo', label: 'Indigo', swatchDark: '#818cf8', swatchLight: '#4338ca' },
  { id: 'emerald', label: 'Emerald', swatchDark: '#34d399', swatchLight: '#047857' },
  { id: 'amber', label: 'Yellow', swatchDark: '#facc15', swatchLight: '#a16207' },
  { id: 'cyan', label: 'Cyan', swatchDark: '#38bdf8', swatchLight: '#0369a1' },
];

interface ThemeContextValue {
  mode: ThemeMode;
  theme: ColorTheme;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  setTheme: (theme: ColorTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const MODE_STORAGE_KEY = 'portfolio-mode';
const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialMode(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = localStorage.getItem(MODE_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

function getInitialTheme(): ColorTheme {
  if (typeof window === 'undefined') return 'indigo';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ColorTheme | null;
    if (saved && THEME_OPTIONS.some((opt) => opt.id === saved)) {
      return saved;
    }
    return 'indigo';
  } catch {
    return 'indigo';
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>(getInitialMode);
  const [theme, setThemeState] = useState<ColorTheme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-mode', mode);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', mode === 'dark' ? '#0b0d10' : '#f8fafc');
    }
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (event: MediaQueryListEvent) => {
      try {
        const saved = localStorage.getItem(MODE_STORAGE_KEY);
        if (!saved) {
          setModeState(event.matches ? 'light' : 'dark');
        }
      } catch {
        // Ignore storage errors
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const setMode = (nextMode: ThemeMode) => {
    setModeState(nextMode);
    try {
      localStorage.setItem(MODE_STORAGE_KEY, nextMode);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleMode = () => {
    setMode(mode === 'dark' ? 'light' : 'dark');
  };

  const setTheme = (nextTheme: ColorTheme) => {
    setThemeState(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <ThemeContext.Provider value={{ mode, theme, setMode, toggleMode, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside a ThemeProvider');
  }
  return ctx;
}
