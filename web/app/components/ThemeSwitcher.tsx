'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  applyThemeToDocument,
  isThemeId,
  resolveThemeClient,
  type ThemeId,
} from '@/lib/theme';

const THEMES: { id: ThemeId; label: string; icon: string; color: string }[] = [
  { id: 'savanna', label: 'Savanna Earth', icon: '⛅', color: '#d4a017' },
  { id: 'obsidian-gold', label: 'Obsidian Gold', icon: '◐', color: '#c5a46e' },
  { id: 'cream', label: 'Cream Document', icon: '☼', color: '#9a7440' },
  { id: 'dawn', label: 'Dawn Light', icon: '◑', color: '#8c6642' },
  { id: 'sapphire', label: 'Midnight Sapphire', icon: '◆', color: '#7aa8ff' },
  { id: 'obsidian', label: 'Pure Obsidian', icon: '●', color: '#e0e0e0' },
  { id: 'forest', label: 'Forest Teal', icon: '🌲', color: '#5aa38a' },
  { id: 'amethyst', label: 'Amethyst', icon: '◇', color: '#b38be8' },
];

export default function ThemeSwitcher() {
  const [currentTheme, setCurrentTheme] = useState<ThemeId>(DEFAULT_THEME);
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  // Resolve: saved choice → system preference → Savanna Earth default
  useEffect(() => {
    const theme = resolveThemeClient();
    setCurrentTheme(theme);
    applyThemeToDocument(theme);
  }, []);

  // If user never picked a theme, follow OS light/dark changes live
  useEffect(() => {
    const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
    const lightMq = window.matchMedia('(prefers-color-scheme: light)');

    const onSystemChange = () => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        stored = null;
      }
      // Explicit user choice wins — do not override
      if (isThemeId(stored)) return;

      const theme = resolveThemeClient();
      setCurrentTheme(theme);
      applyThemeToDocument(theme);
    };

    darkMq.addEventListener('change', onSystemChange);
    lightMq.addEventListener('change', onSystemChange);
    return () => {
      darkMq.removeEventListener('change', onSystemChange);
      lightMq.removeEventListener('change', onSystemChange);
    };
  }, []);

  // Sync across tabs / other listeners
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === THEME_STORAGE_KEY && isThemeId(e.newValue)) {
        setCurrentTheme(e.newValue);
        applyThemeToDocument(e.newValue);
      }
    };
    const onCustomTheme = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (isThemeId(detail?.theme)) {
        setCurrentTheme(detail.theme);
        applyThemeToDocument(detail.theme);
      }
    };
    window.addEventListener('storage', onStorage);
    window.addEventListener('kso-theme-change', onCustomTheme as EventListener);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('kso-theme-change', onCustomTheme as EventListener);
    };
  }, []);

  // Close on outside click / Escape
  useEffect(() => {
    if (!isOpen) return;
    const onPointer = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const applyTheme = (theme: ThemeId) => {
    setCurrentTheme(theme);
    applyThemeToDocument(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* private mode */
    }
    setIsOpen(false);
    window.dispatchEvent(new CustomEvent('kso-theme-change', { detail: { theme } }));
    document.documentElement.style.transition = 'background 0.25s ease, color 0.25s ease';
    setTimeout(() => {
      document.documentElement.style.transition = '';
    }, 300);
  };

  const current = THEMES.find((t) => t.id === currentTheme) || THEMES[0];

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="glass rounded-full px-2.5 sm:px-3 py-1.5 text-xs border border-[var(--glass-border)] flex items-center gap-1.5 hover:border-[var(--accent)] transition-colors text-[var(--fg)]"
        aria-label="Change theme"
        aria-expanded={isOpen}
        title={`Theme: ${current.label}`}
      >
        <span className="text-base leading-none" aria-hidden>
          {current.icon}
        </span>
        <span className="hidden sm:inline text-[10px] tracking-widest uppercase text-[var(--muted)]">
          {current.label.split(' ')[0]}
        </span>
      </button>

      {isOpen && (
        <div
          className="absolute right-0 top-full mt-2 w-56 glass-card border border-[var(--glass-border)] rounded-2xl shadow-2xl z-[200] py-1 text-sm text-[var(--fg)]"
          role="listbox"
          aria-label="Themes"
        >
          <div className="px-3 pb-2 text-[10px] uppercase tracking-[1.5px] text-[var(--subtle)] border-b border-[var(--glass-border)] mx-3 mb-1">
            Choose theme
          </div>
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              role="option"
              aria-selected={currentTheme === theme.id}
              onClick={() => applyTheme(theme.id)}
              className={`w-full px-4 py-2.5 text-left flex items-center gap-3 hover:bg-[var(--surface)] transition-colors ${
                currentTheme === theme.id ? 'font-medium' : ''
              }`}
              style={{ color: currentTheme === theme.id ? 'var(--accent)' : 'inherit' }}
            >
              <span className="text-xl" style={{ color: theme.color }}>
                {theme.icon}
              </span>
              <span className="flex-1">{theme.label}</span>
              {currentTheme === theme.id && <span className="text-xs">✓</span>}
              <span
                className="w-3 h-3 rounded-full border border-[var(--glass-border)] flex-shrink-0"
                style={{ background: theme.color }}
              />
            </button>
          ))}
          <div className="px-4 pt-2 mt-1 border-t border-[var(--glass-border)] text-[10px] text-[var(--subtle)]">
            Default: Savanna · follows device if unset
          </div>
        </div>
      )}
    </div>
  );
}
