import { useEffect, useRef, useState } from 'react';
import { Moon, Palette, Sun, X } from 'lucide-react';
import { THEME_OPTIONS, useTheme } from '../context/ThemeContext';

export function ThemeFloatingControl() {
  const { mode, theme, toggleMode, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6"
    >
      {open && (
        <div
          id="theme-settings-panel"
          role="region"
          aria-label="Appearance settings"
          className="w-64 rounded-2xl border border-border bg-surface p-4 shadow-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">
              Appearance
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close appearance settings"
              className="rounded-lg p-1 text-muted hover:bg-surface-elevated hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mb-4">
            <span className="mb-2 block text-xs font-medium text-muted">Mode</span>
            <button
              type="button"
              onClick={toggleMode}
              aria-pressed={mode === 'light'}
              className="flex w-full items-center justify-between rounded-xl border border-border bg-surface-elevated px-3 py-2 text-sm font-medium text-text transition hover:border-accent"
            >
              <span className="flex items-center gap-2">
                {mode === 'dark' ? (
                  <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
                ) : (
                  <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
                )}
                <span>{mode === 'dark' ? 'Night Mode' : 'Day Mode'}</span>
              </span>
              <span className="text-xs text-muted">Switch</span>
            </button>
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-muted">Colour Theme</span>
            <div className="grid grid-cols-2 gap-2">
              {THEME_OPTIONS.map((option) => {
                const active = theme === option.id;
                const swatch = mode === 'dark' ? option.swatchDark : option.swatchLight;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setTheme(option.id)}
                    aria-pressed={active}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                      active
                        ? 'border-accent bg-accent-soft text-text'
                        : 'border-border bg-surface-elevated text-muted hover:border-accent/60 hover:text-text'
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ backgroundColor: swatch }}
                      aria-hidden="true"
                    />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface p-1.5 shadow-lg">
        <button
          type="button"
          onClick={toggleMode}
          aria-label={`Switch to ${mode === 'dark' ? 'day' : 'night'} mode`}
          title={`Switch to ${mode === 'dark' ? 'day' : 'night'} mode`}
          className="flex h-9 w-9 items-center justify-center rounded-full text-text transition hover:bg-surface-elevated"
        >
          {mode === 'dark' ? (
            <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
          ) : (
            <Sun className="h-4 w-4 text-accent" aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="theme-settings-panel"
          aria-label="Open theme settings"
          className="flex h-9 items-center gap-1.5 rounded-full bg-surface-elevated px-3 text-xs font-semibold text-text transition hover:bg-accent-soft"
        >
          <Palette className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span>{THEME_OPTIONS.find((opt) => opt.id === theme)?.label ?? theme}</span>
        </button>
      </div>
    </div>
  );
}
