import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DB } from '../utils/storage';

const ThemeContext = createContext(null);

const DEFAULT_THEME = { mode: 'system' };
const DEFAULT_SETTINGS = { notifications: true, reminders: true, compact: false, sound: true };

export function resolveThemeMode(mode) {
  if (mode === 'light' || mode === 'dark') return mode;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => DB.get('sd_theme', DEFAULT_THEME));
  const [settings, setSettings] = useState(() => DB.get('sd_settings', DEFAULT_SETTINGS));
  const [resolvedMode, setResolvedMode] = useState(() => resolveThemeMode(theme.mode));

  useEffect(() => {
    const resolved = resolveThemeMode(theme.mode);
    setResolvedMode(resolved);
    document.documentElement.setAttribute('data-theme', resolved);
    DB.set('sd_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (theme.mode !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      const resolved = resolveThemeMode('system');
      setResolvedMode(resolved);
      document.documentElement.setAttribute('data-theme', resolved);
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, [theme.mode]);

  useEffect(() => {
    document.documentElement.classList.toggle('compact', !!settings.compact);
    DB.set('sd_settings', settings);
  }, [settings]);

  const setThemeMode = useCallback((mode) => {
    setTheme((prev) => ({ ...prev, mode }));
  }, []);

  const toggleLightDark = useCallback(() => {
    setTheme((prev) => {
      const current = resolveThemeMode(prev.mode);
      return { ...prev, mode: current === 'dark' ? 'light' : 'dark' };
    });
  }, []);

  const toggleSetting = useCallback((key) => {
    let nextVal = false;
    setSettings((prev) => {
      nextVal = !prev[key];
      return { ...prev, [key]: nextVal };
    });
    return nextVal;
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedMode,
        settings,
        setThemeMode,
        toggleLightDark,
        setSettings,
        toggleSetting,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
