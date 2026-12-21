"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DICTIONARIES } from "@/lib/i18n/dictionaries";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { persistTheme, resolveInitialTheme } from "./storage";
import {
  DARK_THEME_COLOR,
  LIGHT_THEME_COLOR,
  type Theme,
} from "./types";

interface ThemeContextValue {
  readonly theme: Theme;
  readonly setTheme: (next: Theme) => void;
  readonly toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

interface ThemeProviderProps {
  readonly children: ReactNode;
}

function applyThemeToDocument(theme: Theme): void {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;

  const themeColor = theme === "dark" ? DARK_THEME_COLOR : LIGHT_THEME_COLOR;
  let metaTheme = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (!metaTheme) {
    metaTheme = document.createElement("meta");
    metaTheme.name = "theme-color";
    document.head.appendChild(metaTheme);
  }
  metaTheme.content = themeColor;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { locale } = useLanguage();
  const [theme, setThemeState] = useState<Theme>("light");
  const [announcement, setAnnouncement] = useState<string>("");

  useEffect(() => {
    const resolved = resolveInitialTheme();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(resolved);
    applyThemeToDocument(resolved);
  }, []);

  const setTheme = useCallback(
    (next: Theme) => {
      setThemeState(next);
      persistTheme(next);
      applyThemeToDocument(next);
      const copy = DICTIONARIES[locale].common;
      setAnnouncement(
        next === "dark"
          ? copy.switchedToDarkAnnouncement
          : copy.switchedToLightAnnouncement,
      );
    },
    [locale],
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme must be used within a ThemeProvider.");
  }
  return context;
}
