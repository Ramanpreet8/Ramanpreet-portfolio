import React, { Component, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SCENE_ID_TO_INDEX, usePortfolioActions } from '../../context/PortfolioActionsContext';
import { useTheme } from '../../context/ThemeContext';
import { useSceneEnvironment } from '../../hooks/useSceneEnvironment';
import { MorphingScene } from './MorphingScene';
import { SCENE_NAMES } from './sceneLayouts';
import { StaticGradientFallback } from './StaticGradientFallback';

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

export default function HeroCanvas() {
  const { mode } = useTheme();
  const { pinnedScene, setPinnedScene } = usePortfolioActions();
  const env = useSceneEnvironment();
  const [activeScene, setActiveScene] = useState(0);
  const overrideIndex = pinnedScene ? SCENE_ID_TO_INDEX[pinnedScene] : null;

  if (!env.hasWebGL) {
    return <StaticGradientFallback />;
  }

  return (
    <WebGLErrorBoundary fallback={<StaticGradientFallback />}>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <Canvas
          dpr={env.isMobileOrLowPower ? [1, 1.25] : [1, 1.5]}
          camera={{ position: [0, 0, 6.8], fov: 48 }}
          gl={{
            antialias: !env.isMobileOrLowPower,
            alpha: true,
            powerPreference: env.isMobileOrLowPower ? 'low-power' : 'high-performance',
          }}
        >
          <MorphingScene
            particleCount={env.particleCount}
            reducedMotion={env.reducedMotion}
            accentColor={env.colors.accent}
            secondaryColor={env.colors.accentHover}
            mode={mode}
            targetSceneOverride={overrideIndex}
            onActiveSceneChange={setActiveScene}
          />
        </Canvas>

        {/* Subtle radial scrim to guarantee accessible text contrast over 3D particles */}
        <div
          className="absolute inset-0"
          style={{
            background:
              mode === 'dark'
                ? 'radial-gradient(circle at 30% 40%, rgba(11, 13, 16, 0.72) 0%, rgba(11, 13, 16, 0.35) 70%)'
                : 'radial-gradient(circle at 30% 40%, rgba(248, 250, 252, 0.78) 0%, rgba(248, 250, 252, 0.42) 70%)',
          }}
        />
      </div>

      {/* Unobtrusive scene indicator pill (desktop) */}
      <div className="fixed right-6 top-20 z-20 hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-[11px] font-medium text-muted shadow-sm md:inline-flex">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span>{SCENE_NAMES[activeScene] ?? SCENE_NAMES[0]}</span>
        {pinnedScene && (
          <button
            type="button"
            onClick={() => setPinnedScene(null)}
            className="ml-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent transition hover:opacity-80"
            title="Return to scroll-driven 3D scenes"
          >
            Auto
          </button>
        )}
      </div>
    </WebGLErrorBoundary>
  );
}
