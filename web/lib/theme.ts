/** Site theme ids (match `data-theme` / ThemeSwitcher). */
export const THEME_IDS = [
  'savanna',
  'obsidian-gold',
  'cream',
  'sapphire',
  'obsidian',
  'dawn',
  'forest',
  'amethyst',
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

/** Brand default when nothing is saved and device has no preference. */
export const DEFAULT_THEME: ThemeId = 'savanna';

/** Device light → readable light paper theme */
export const SYSTEM_LIGHT_THEME: ThemeId = 'cream';

/** Device dark → brand warm dark (Savanna Earth) */
export const SYSTEM_DARK_THEME: ThemeId = 'savanna';

export const THEME_STORAGE_KEY = 'kso-theme';

export function isThemeId(value: string | null | undefined): value is ThemeId {
  return !!value && (THEME_IDS as readonly string[]).includes(value);
}

/**
 * Resolve which theme to apply:
 * 1. Explicit user choice in localStorage
 * 2. System color-scheme (light / dark)
 * 3. Brand default (Savanna Earth)
 */
export function resolveTheme(options?: {
  stored?: string | null;
  prefersDark?: boolean | null;
  prefersLight?: boolean | null;
}): ThemeId {
  const stored = options?.stored;
  if (isThemeId(stored)) return stored;

  // Device preference (only when no stored choice)
  if (options?.prefersLight === true) return SYSTEM_LIGHT_THEME;
  if (options?.prefersDark === true) return SYSTEM_DARK_THEME;

  return DEFAULT_THEME;
}

/** Client-only: read storage + matchMedia and resolve. */
export function resolveThemeClient(): ThemeId {
  if (typeof window === 'undefined') return DEFAULT_THEME;

  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }

  if (isThemeId(stored)) return stored;

  const darkMq = window.matchMedia('(prefers-color-scheme: dark)');
  const lightMq = window.matchMedia('(prefers-color-scheme: light)');

  // Only treat as preference when the media query actually matches.
  // (Browsers with no preference typically match neither as true exclusivity —
  // most still match one; if neither, fall through to default.)
  if (lightMq.matches && !darkMq.matches) return SYSTEM_LIGHT_THEME;
  if (darkMq.matches) return SYSTEM_DARK_THEME;

  return DEFAULT_THEME;
}

export function applyThemeToDocument(theme: ThemeId) {
  if (typeof document === 'undefined') return;
  document.documentElement.setAttribute('data-theme', theme);
}

/** Inline boot script body (no imports) — keep in sync with resolveThemeClient. */
export const THEME_BOOT_SCRIPT = `(function(){try{var k='kso-theme';var ids=['savanna','obsidian-gold','cream','sapphire','obsidian','dawn','forest','amethyst'];var s=null;try{s=localStorage.getItem(k)}catch(e){}var t;if(s&&ids.indexOf(s)!==-1){t=s}else{var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var l=window.matchMedia('(prefers-color-scheme: light)').matches;if(l&&!d)t='cream';else if(d)t='savanna';else t='savanna'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','savanna')}})();`;
