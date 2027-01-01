import { useState, useEffect, useCallback } from 'react';

export type ThemeMode = 'light' | 'dark' | 'auto';

const STORAGE_KEY = 'vvf_theme_mode_v2';
const THEME_EVENT = 'vv-theme-mode-change';
const LIGHT_META_COLOR = '#065f46';
const DARK_META_COLOR = '#090c10';

export function getStoredThemeMode(): ThemeMode {
  if (typeof window === 'undefined') return 'auto';
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === 'light' || raw === 'dark' || raw === 'auto') {
      return raw;
    }
  } catch {
    // Ignore storage access errors in private contexts
  }
  return 'auto';
}

export function resolveIsDark(mode: ThemeMode): boolean {
  if (mode === 'dark') return true;
  if (mode === 'light') return false;
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function applyThemeModeToDom(mode: ThemeMode, suppressTransition = false): boolean {
  const isDark = resolveIsDark(mode);
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    if (suppressTransition) {
      root.classList.add('theme-switching');
    }
    root.classList.toggle('dark', isDark);
    root.setAttribute('data-theme-mode', mode);
    root.setAttribute('data-resolved-theme', isDark ? 'dark' : 'light');
    // 'only light' explicitly tells Chromium/Android/Safari Force-Dark NOT to invert manual Light mode
    const scheme = isDark ? 'dark' : 'only light';
    root.style.colorScheme = scheme;

    const metaScheme = document.querySelector('meta[name="color-scheme"]');
    if (metaScheme) {
      metaScheme.setAttribute('content', scheme);
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? DARK_META_COLOR : LIGHT_META_COLOR);
    }
    if (suppressTransition && typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          root.classList.remove('theme-switching');
        });
      });
    }
  }
  return isDark;
}

export function setGlobalThemeMode(mode: ThemeMode): void {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage failures
    }
  }
  applyThemeModeToDom(mode, true);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent<ThemeMode>(THEME_EVENT, { detail: mode }));
  }
}

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const systemIsDark = resolveIsDark('auto');
  if (current === 'auto') {
    return systemIsDark ? 'light' : 'dark';
  }
  if (systemIsDark) {
    return current === 'light' ? 'dark' : 'auto';
  }
  return current === 'dark' ? 'light' : 'auto';
}

export function initThemeMode(): ThemeMode {
  const initial = getStoredThemeMode();
  applyThemeModeToDom(initial);
  return initial;
}

export function useThemeMode() {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(() => getStoredThemeMode());
  const [isDark, setIsDark] = useState<boolean>(() => resolveIsDark(getStoredThemeMode()));

  useEffect(() => {
    setIsDark(applyThemeModeToDom(themeMode));

    const handleCustom = (e: Event) => {
      const next = (e as CustomEvent<ThemeMode>).detail;
      if (next === 'light' || next === 'dark' || next === 'auto') {
        setThemeModeState(next);
        setIsDark(resolveIsDark(next));
      }
    };

    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = getStoredThemeMode();
        setThemeModeState(next);
        setIsDark(applyThemeModeToDom(next));
      }
    };

    const mediaQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-color-scheme: dark)')
        : null;

    const handleMedia = () => {
      if (getStoredThemeMode() === 'auto') {
        setIsDark(applyThemeModeToDom('auto'));
      }
    };

    window.addEventListener(THEME_EVENT, handleCustom);
    window.addEventListener('storage', handleStorage);
    mediaQuery?.addEventListener?.('change', handleMedia);

    return () => {
      window.removeEventListener(THEME_EVENT, handleCustom);
      window.removeEventListener('storage', handleStorage);
      mediaQuery?.removeEventListener?.('change', handleMedia);
    };
  }, [themeMode]);

  const setThemeMode = useCallback((mode: ThemeMode) => {
    setThemeModeState(mode);
    setGlobalThemeMode(mode);
  }, []);

  const cycleThemeMode = useCallback(() => {
    const next = getNextThemeMode(getStoredThemeMode());
    setThemeModeState(next);
    setGlobalThemeMode(next);
    return next;
  }, []);

  return {
    themeMode,
    resolvedTheme: isDark ? ('dark' as const) : ('light' as const),
    isDark,
    setThemeMode,
    cycleThemeMode,
  };
}
