import React, { createContext, useCallback, useContext, useState } from 'react';
import { profile } from '../content/profile';
import { useTheme } from './ThemeContext';
import type { ColorTheme, ThemeMode } from '../types/portfolio';

export type SceneId = 'network' | 'schema' | 'scatter' | 'shield' | 'bloch';
export type SectionId = 'home' | 'projects' | 'about' | 'updates' | 'skills' | 'contact';
export type ProjectId = 'educational-game' | 'nutribloom' | 'air-pollution';

export const SCENE_ID_TO_INDEX: Record<SceneId, number> = {
  network: 0,
  schema: 1,
  scatter: 2,
  shield: 3,
  bloch: 4,
};

const PROJECT_TO_SCENE: Record<ProjectId, SceneId> = {
  'educational-game': 'network',
  nutribloom: 'schema',
  'air-pollution': 'scatter',
};

export interface PortfolioToolCall {
  name:
    | 'scroll_to_section'
    | 'open_project'
    | 'set_theme'
    | 'set_mode'
    | 'switch_scene'
    | 'open_resume';
  args: Record<string, string>;
}

interface PortfolioActionsContextValue {
  expandedProjectId: string | null;
  setExpandedProjectId: (id: string | null) => void;
  toggleProjectExpanded: (id: string) => void;
  pinnedScene: SceneId | null;
  setPinnedScene: (scene: SceneId | null) => void;
  executeToolCall: (call: PortfolioToolCall) => string;
}

const PortfolioActionsContext = createContext<PortfolioActionsContextValue | null>(null);

export function PortfolioActionsProvider({ children }: { children: React.ReactNode }) {
  const { setTheme, setMode } = useTheme();
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  const [pinnedScene, setPinnedScene] = useState<SceneId | null>(null);

  const toggleProjectExpanded = useCallback((id: string) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  }, []);

  const executeToolCall = useCallback(
    (call: PortfolioToolCall): string => {
      switch (call.name) {
        case 'scroll_to_section': {
          const section = call.args.section as SectionId;
          const el = document.getElementById(section);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return `Scrolled to #${section}`;
          }
          return `Section #${section} not found`;
        }
        case 'open_project': {
          const id = call.args.id as ProjectId;
          setExpandedProjectId(id);
          const mappedScene = PROJECT_TO_SCENE[id];
          if (mappedScene) {
            setPinnedScene(mappedScene);
          }
          window.setTimeout(() => {
            const el = document.getElementById(`project-${id}`) ?? document.getElementById('projects');
            el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 60);
          return `Opened ${id} case study`;
        }
        case 'set_theme': {
          const nextTheme = call.args.theme as ColorTheme;
          if (['indigo', 'emerald', 'amber', 'cyan'].includes(nextTheme)) {
            setTheme(nextTheme);
            return `Theme set to ${nextTheme}`;
          }
          return `Unknown theme: ${nextTheme}`;
        }
        case 'set_mode': {
          const nextMode = call.args.mode as ThemeMode;
          if (nextMode === 'light' || nextMode === 'dark') {
            setMode(nextMode);
            return `Mode set to ${nextMode}`;
          }
          return `Unknown mode: ${nextMode}`;
        }
        case 'switch_scene': {
          const scene = call.args.scene as SceneId;
          if (scene in SCENE_ID_TO_INDEX) {
            setPinnedScene(scene);
            return `3D scene switched to ${scene}`;
          }
          return `Unknown scene: ${scene}`;
        }
        case 'open_resume': {
          window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
          return 'Opened resume PDF';
        }
        default:
          return 'Unknown action';
      }
    },
    [setMode, setTheme]
  );

  return (
    <PortfolioActionsContext.Provider
      value={{
        expandedProjectId,
        setExpandedProjectId,
        toggleProjectExpanded,
        pinnedScene,
        setPinnedScene,
        executeToolCall,
      }}
    >
      {children}
    </PortfolioActionsContext.Provider>
  );
}

export function usePortfolioActions() {
  const ctx = useContext(PortfolioActionsContext);
  if (!ctx) {
    throw new Error('usePortfolioActions must be used inside PortfolioActionsProvider');
  }
  return ctx;
}
