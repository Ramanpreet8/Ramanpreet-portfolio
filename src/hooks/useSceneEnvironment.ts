import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export interface SceneEnvironment {
  reducedMotion: boolean;
  isMobileOrLowPower: boolean;
  hasWebGL: boolean;
  particleCount: number;
  colors: {
    accent: string;
    accentHover: string;
    bg: string;
    text: string;
    muted: string;
  };
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

function detectLowPower(): boolean {
  if (typeof window === 'undefined') return false;
  const isSmallScreen = window.innerWidth < 768;
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  return isSmallScreen || cores <= 4 || memory <= 4;
}

function readThemeColors() {
  if (typeof window === 'undefined') {
    return {
      accent: '#818cf8',
      accentHover: '#6366f1',
      bg: '#0b0d10',
      text: '#f3f5f8',
      muted: '#9ca3af',
    };
  }
  const styles = getComputedStyle(document.documentElement);
  return {
    accent: styles.getPropertyValue('--accent').trim() || '#818cf8',
    accentHover: styles.getPropertyValue('--accent-hover').trim() || '#6366f1',
    bg: styles.getPropertyValue('--bg').trim() || '#0b0d10',
    text: styles.getPropertyValue('--text').trim() || '#f3f5f8',
    muted: styles.getPropertyValue('--muted').trim() || '#9ca3af',
  };
}

export function useSceneEnvironment(): SceneEnvironment {
  const { mode, theme } = useTheme();
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [isMobileOrLowPower, setIsMobileOrLowPower] = useState<boolean>(detectLowPower);
  const [hasWebGL] = useState<boolean>(detectWebGL);
  const [colors, setColors] = useState(readThemeColors);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onResize = () => setIsMobileOrLowPower(detectLowPower());
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    // Wait one animation frame so [data-theme] / [data-mode] CSS variables are applied
    const raf = requestAnimationFrame(() => {
      setColors(readThemeColors());
    });
    return () => cancelAnimationFrame(raf);
  }, [mode, theme]);

  return {
    reducedMotion,
    isMobileOrLowPower,
    hasWebGL,
    particleCount: isMobileOrLowPower ? 220 : 380,
    colors,
  };
}
